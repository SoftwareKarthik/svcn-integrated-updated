"""Real ERP API talking to a real FeeNest server. Both use throwaway copies and databases."""
import os
import re
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

import httpx
import pytest

FEENEST_SRC = Path(__file__).resolve().parents[3] / "feenest"
STUDENT_REG = "23JN1A0501"  # A. Sai Charan: student@svcn.ac.in and parent@svcn.ac.in

# Set before the app is imported, so a developer's own .env and key file are never used.
os.environ.update(MONGODB_URI="", JWT_SECRET="test-only-secret-test-only-secret", FEENEST_URL="",
                  FEENEST_API_KEY="", FEENEST_KEY_FILE=str(Path(__file__).parent / "no-such-key-file"))

SETUP = f"""
import datetime
from decimal import Decimal
from core import services
from core.models import College, Fee
c = College.objects.get(slug="svcn")
College.objects.filter(pk=c.pk).update(upi_id="svcn@sbi", upi_name="SVCN")
for name, amount in (("Tuition fee", "68000"), ("Exam fee", "1500")):
    f = Fee.objects.create(college=c, name=name, amount=Decimal(amount), applies_to="all", instalments=1,
                           first_due=datetime.date.today())
    services.make_dues(f, c.students.all())
"""


def _free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


@pytest.fixture(scope="session")
def erp(tmp_path_factory):
    from fastapi.testclient import TestClient
    from app.config import settings
    from app.database import db
    from app.main import app

    db.sqlite_path = str(tmp_path_factory.mktemp("erp") / "erp.db")
    settings.FEENEST_URL, settings.FEENEST_API_KEY = "", ""
    with TestClient(app) as client:
        yield client


@pytest.fixture(scope="session")
def login(erp):
    def _login(email, password="Svcn@2026"):
        r = erp.post("/api/auth/login", json={"email": email, "password": password})
        assert r.status_code == 200, r.text
        return {"Authorization": f"Bearer {r.json()['access_token']}"}
    return _login


@pytest.fixture(scope="session")
def feenest_server(tmp_path_factory, erp, login):
    fn = tmp_path_factory.mktemp("feenest") / "app"
    shutil.copytree(FEENEST_SRC, fn, ignore=shutil.ignore_patterns(
        "venv", ".env", "*.sqlite3", "svcn_api_key.txt", "__pycache__", ".cache", "logs", "sent_emails"))
    port = _free_port()
    env = {**os.environ, "DEBUG": "True", "DATABASE_URL": "", "EMAIL_HOST": "", "ALLOWED_HOSTS": "127.0.0.1"}

    def manage(*args):
        subprocess.run([sys.executable, "manage.py", *args], cwd=fn, env=env, check=True, capture_output=True)

    manage("migrate", "--noinput")
    manage("shell", "-c", "from core.models import Plan; Plan.objects.create(name='Big', price_month=1, max_students=5000)")
    manage("add_svcn_college")
    key = re.search(r"FEENEST_API_KEY=(\S+)", (fn / "svcn_api_key.txt").read_text()).group(1)
    url = f"http://127.0.0.1:{port}"
    proc = subprocess.Popen([sys.executable, "manage.py", "runserver", f"127.0.0.1:{port}", "--noreload"],
                            cwd=fn, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(100):
            try:
                httpx.get(url + "/", timeout=2)
                break
            except httpx.HTTPError:
                time.sleep(0.2)
        else:
            pytest.fail("FeeNest did not start")

        from app.config import settings
        settings.FEENEST_URL, settings.FEENEST_API_KEY = url, key
        r = erp.post("/api/feenest/sync", headers=login("accounts@svcn.ac.in"))
        assert r.status_code == 200 and not r.json()["failed"], r.text
        manage("shell", "-c", SETUP)
        yield url
    finally:
        proc.terminate()
        proc.wait(timeout=10)
