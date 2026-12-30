"""The whole fee journey through the ERP: see dues, pay, send UTR, accounts office checks, receipt."""
import pytest

from conftest import STUDENT_REG

MINE = "/api/feenest/my-fees"


def dues(erp, headers):
    r = erp.get(MINE, headers=headers)
    assert r.status_code == 200, r.text
    assert r.json()["connected"] is True
    return {d["fee"] if "fee" in d else d["name"]: d for d in r.json()["dues"]}


def pay(erp, headers, due, amount):
    r = erp.post(f"{MINE}/pay", headers=headers, json={"method": "upi", "dues": {str(due["id"]): amount}})
    assert r.status_code == 200, r.text
    return r.json()


@pytest.fixture
def people(feenest_server, login):
    return {who: login(f"{who}@svcn.ac.in") for who in ("student", "parent", "accounts", "principal", "faculty", "admin")} | {
        "other": login("23jn1a0412@svcn.ac.in")}


def test_office_sees_connection(erp, people):
    s = erp.get("/api/feenest/status", headers=people["accounts"]).json()
    assert s["connected"] is True and s["students_in_feenest"] > 0


def test_student_and_parent_see_the_same_dues(erp, people):
    mine = dues(erp, people["student"])
    assert len(mine) == 2
    assert dues(erp, people["parent"]).keys() == mine.keys()


def test_pay_confirm_receipt(erp, people):
    student = people["student"]
    due = sorted(dues(erp, student).values(), key=lambda d: float(d.get("balance", d.get("amount", 0))))[-1]
    p = pay(erp, student, due, "68000")
    assert "upi://pay?pa=svcn@sbi" in p["upi_link"] and "<svg" in p["qr_svg"]

    assert erp.post(f"{MINE}/payments/{p['id']}", headers=student, json={"utr": "12"}).status_code == 400
    sent = erp.post(f"{MINE}/payments/{p['id']}", headers=student, json={"utr": "123456789012"})
    assert sent.json()["status"] == "submitted", sent.text
    # No receipt until the college has checked the money.
    assert erp.get(f"{MINE}/payments/{p['id']}/receipt", headers=student).status_code == 404

    waiting = erp.get("/api/feenest/waiting", headers=people["accounts"]).json()["payments"]
    assert [w["reg_no"] for w in waiting] == [STUDENT_REG]

    check = f"/api/feenest/waiting/{p['id']}"
    for who in ("student", "parent", "faculty", "principal"):
        assert erp.post(check, headers=people[who], json={"action": "confirm"}).status_code == 403, who
    r = erp.post(check, headers=people["accounts"], json={"action": "confirm"})
    assert r.json()["status"] == "paid", r.text

    receipt = erp.get(f"{MINE}/payments/{p['id']}/receipt", headers=student)
    assert receipt.status_code == 200 and receipt.content.startswith(b"%PDF")
    # Another student cannot open this payment or its receipt.
    assert erp.get(f"{MINE}/payments/{p['id']}", headers=people["other"]).status_code == 404
    assert erp.get(f"{MINE}/payments/{p['id']}/receipt", headers=people["other"]).status_code == 404


def test_rejected_payment_gives_no_receipt(erp, people):
    other = people["other"]
    due = next(iter(dues(erp, other).values()))
    amount = str(due.get("balance", due.get("amount")))
    p = pay(erp, other, due, amount)
    erp.post(f"{MINE}/payments/{p['id']}", headers=other, json={"utr": "999988887777"})
    r = erp.post(f"/api/feenest/waiting/{p['id']}", headers=people["admin"], json={"action": "reject", "reason": "Not in bank"})
    assert r.status_code == 200 and r.json()["status"] != "paid", r.text
    assert erp.get(f"{MINE}/payments/{p['id']}/receipt", headers=other).status_code == 404


def test_only_families_have_a_fee_account(erp, people):
    for who in ("accounts", "faculty"):
        assert erp.get(MINE, headers=people[who]).status_code == 403
        assert erp.post(f"{MINE}/pay", headers=people[who], json={"dues": {"1": "1"}}).status_code == 403
    assert erp.get("/api/feenest/waiting", headers=people["student"]).status_code == 403
    assert erp.post("/api/feenest/sync", headers=people["student"]).status_code == 403


def test_signed_out_gets_nothing(erp):
    assert erp.get(MINE).status_code == 401
    assert erp.get("/api/feenest/status").status_code == 401


def test_feenest_down_gives_a_clear_message(erp, people, monkeypatch):
    from app.config import settings
    monkeypatch.setattr(settings, "FEENEST_URL", "http://127.0.0.1:9")
    r = erp.get(MINE, headers=people["student"])
    assert r.status_code == 502 and "Is FeeNest running" in r.json()["detail"]
