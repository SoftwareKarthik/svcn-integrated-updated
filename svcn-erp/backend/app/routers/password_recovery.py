import asyncio
import hashlib
import hmac
import logging
import os
import secrets
import smtplib
import ssl
from email.message import EmailMessage
from pathlib import Path
from time import time

import aiosqlite
from fastapi import APIRouter, BackgroundTasks, HTTPException, Request
from pydantic import BaseModel, EmailStr, Field, field_validator

from app.auth import hash_password
from app.database import db

router = APIRouter()
logger = logging.getLogger(__name__)
CODE_LIFETIME = 600
MAX_ATTEMPTS = 5


class RecoveryEmail(BaseModel):
    email: EmailStr


class RecoveryConfirm(RecoveryEmail):
    code: str = Field(pattern=r"^[0-9]{6}$")
    new_password: str = Field(min_length=8, max_length=72)

    @field_validator("new_password")
    @classmethod
    def validate_password_size(cls, value: str) -> str:
        if len(value.encode("utf-8")) > 72:
            raise ValueError("Password must be at most 72 UTF-8 bytes")
        return value


def mail_settings():
    host = os.getenv("ERP_SMTP_HOST", "").strip()
    sender = os.getenv("ERP_SMTP_FROM", "").strip()
    username = os.getenv("ERP_SMTP_USER", "").strip()
    password = os.getenv("ERP_SMTP_PASSWORD", "")
    secret = os.getenv("ERP_RESET_SECRET", "")
    try:
        port = int(os.getenv("ERP_SMTP_PORT", "587"))
    except ValueError:
        port = 0
    if not host or not sender or not 1 <= port <= 65535 or len(secret) < 32 or bool(username) != bool(password):
        raise HTTPException(503, "Password recovery is temporarily unavailable. Contact the ERP administrator.")
    return host, port, sender, username, password, secret


def code_digest(secret, email, code, password_hash):
    data = "\0".join((email, code, password_hash)).encode()
    return hmac.new(secret.encode(), data, hashlib.sha256).hexdigest()


def send_code(settings, recipient, code):
    host, port, sender, username, password, _ = settings
    message = EmailMessage()
    message["From"] = sender
    message["To"] = recipient
    message["Subject"] = "SVCN ERP password reset code"
    message.set_content(f"Your SVCN ERP password reset code is {code}. It expires in 10 minutes. If you did not request a reset, ignore this message.")
    context = ssl.create_default_context()
    connection = (
        smtplib.SMTP_SSL(host, port, timeout=10, context=context)
        if port == 465 else smtplib.SMTP(host, port, timeout=10)
    )
    with connection as client:
        if port != 465:
            client.starttls(context=context)
        if username:
            client.login(username, password)
        client.send_message(message)


def recovery_db():
    path = Path(db.sqlite_path).with_name("password_recovery.db")
    path.parent.mkdir(parents=True, exist_ok=True)
    return aiosqlite.connect(path, timeout=10)


async def initialize(conn):
    await conn.execute("""
        CREATE TABLE IF NOT EXISTS recovery_codes (
            email TEXT PRIMARY KEY, digest TEXT NOT NULL, expires INTEGER NOT NULL, attempts INTEGER NOT NULL
        )
    """)
    await conn.execute("""
        CREATE TABLE IF NOT EXISTS recovery_requests (
            address TEXT NOT NULL, email TEXT NOT NULL, requested INTEGER NOT NULL
        )
    """)


def queue_delivery(settings, email, code, background_tasks):
    async def deliver():
        try:
            await asyncio.to_thread(send_code, settings, email, code)
        except (OSError, ValueError, smtplib.SMTPException) as exc:
            logger.warning("ERP password reset email could not be delivered (%s)", type(exc).__name__)

    background_tasks.add_task(deliver)


@router.post("/forgot-password", status_code=202)
async def forgot_password(payload: RecoveryEmail, request: Request, background_tasks: BackgroundTasks):
    settings = mail_settings()
    email = payload.email.strip().lower()
    address = request.client.host if request.client else "unknown"
    now = int(time())
    response = {"message": "If an active account matches that email, a code will be sent. Check your inbox and spam folder."}
    async with recovery_db() as conn:
        await initialize(conn)
        await conn.execute("BEGIN IMMEDIATE")
        await conn.execute("DELETE FROM recovery_requests WHERE requested <= ?", (now - 900,))
        await conn.execute("DELETE FROM recovery_codes WHERE expires <= ?", (now,))
        async with conn.execute(
            """SELECT COUNT(CASE WHEN address = ? THEN 1 END),
                      COUNT(CASE WHEN email = ? THEN 1 END),
                      MAX(CASE WHEN email = ? THEN requested END)
                 FROM recovery_requests""", (address, email, email)
        ) as cursor:
            address_count, email_count, last_request = await cursor.fetchone()
        if address_count >= 15 or email_count >= 3 or (last_request is not None and now - last_request < 60):
            await conn.commit()
            return response
        await conn.execute("INSERT INTO recovery_requests VALUES (?, ?, ?)", (address, email, now))
        await conn.commit()

    user = await db.collection("users").find_one({"email": email})
    if user and user.get("is_active", True) and user.get("password_hash"):
        code = f"{secrets.randbelow(1_000_000):06d}"
        digest = code_digest(settings[-1], email, code, user["password_hash"])
        async with recovery_db() as conn:
            await conn.execute("INSERT OR REPLACE INTO recovery_codes VALUES (?, ?, ?, 0)", (email, digest, now + CODE_LIFETIME))
            await conn.commit()
        queue_delivery(settings, email, code, background_tasks)
    return response


@router.post("/forgot-password/confirm")
async def confirm_password_reset(payload: RecoveryConfirm):
    settings = mail_settings()
    email = payload.email.strip().lower()
    users = db.collection("users")
    user = await users.find_one({"email": email})
    password_hash = user.get("password_hash", "") if user else ""
    digest = code_digest(settings[-1], email, payload.code, password_hash)
    valid = False
    async with recovery_db() as conn:
        await initialize(conn)
        await conn.execute("BEGIN IMMEDIATE")
        async with conn.execute("SELECT digest FROM recovery_codes WHERE email = ? AND expires > ? AND attempts < ?", (email, int(time()), MAX_ATTEMPTS)) as cursor:
            record = await cursor.fetchone()
        if record:
            valid = bool(user and user.get("is_active", True) and hmac.compare_digest(record[0], digest))
            if valid:
                await conn.execute("DELETE FROM recovery_codes WHERE email = ?", (email,))
            else:
                await conn.execute("UPDATE recovery_codes SET attempts = attempts + 1 WHERE email = ?", (email,))
        await conn.commit()
    if not valid:
        raise HTTPException(400, "The code is incorrect or expired. Request a new code and try again.")
    new_hash = await asyncio.to_thread(hash_password, payload.new_password)
    if not await users.update_one({"email": email, "password_hash": password_hash, "is_active": {"$ne": False}}, {"password_hash": new_hash}):
        raise HTTPException(400, "The account changed. Request a new code and try again.")
    return {"message": "Password updated. Sign in with your new password."}
