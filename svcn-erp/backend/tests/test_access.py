"""Who can read what, now that the ERP is linked from the public website."""
import pytest

STAFF_ONLY_LISTS = ["/api/students", "/api/faculty", "/api/attendance", "/api/fees", "/api/exams",
                    "/api/exam-officer/marks", "/api/exam-officer/revaluations", "/api/library/transactions"]


@pytest.mark.parametrize("email", ["applicant@svcn.ac.in", "recruiter@techmahindra.com"])
def test_self_registered_accounts_cannot_read_college_records(erp, login, email):
    h = login(email)
    for url in STAFF_ONLY_LISTS:
        assert erp.get(url, headers=h).status_code == 403, url
    assert erp.get("/api/students/23JN1A0501", headers=h).status_code == 403
    assert erp.get("/api/reports/export?module=students", headers=h).status_code == 403
    assert erp.get("/api/notices", headers=h).status_code == 200


@pytest.mark.parametrize("email", ["student@svcn.ac.in", "parent@svcn.ac.in"])
def test_family_sees_only_its_own_student(erp, login, email):
    h = login(email)
    for url in ("/api/students", "/api/fees", "/api/attendance", "/api/exam-officer/marks"):
        rows = erp.get(url, headers=h).json()
        assert {r["student_id"] for r in rows} <= {"23JN1A0501"}, url
    assert erp.get("/api/students/23JN1A0501", headers=h).status_code == 200
    assert erp.get("/api/students/23JN1A0412", headers=h).status_code == 404
    csv = erp.get("/api/reports/export?module=students", headers=h)
    assert csv.status_code == 200 and "23JN1A0501" in csv.text and "23JN1A0412" not in csv.text
    assert erp.get("/api/reports/export?module=hr_payroll", headers=h).status_code == 403


def test_staff_still_see_everything(erp, login):
    h = login("accounts@svcn.ac.in")
    assert len(erp.get("/api/students", headers=h).json()) > 1
    assert erp.get("/api/reports/export?module=fees", headers=h).status_code == 200


def test_password_change_needs_the_current_password(erp, login):
    url = "/api/auth/reset-password"
    for current in ("", "wrong-password"):
        r = erp.post(url, json={"email": "admin@svcn.ac.in", "current_password": current, "new_password": "Hacked@123"})
        assert r.status_code == 400
    login("admin@svcn.ac.in")  # unchanged
