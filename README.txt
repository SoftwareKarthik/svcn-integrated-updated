SVCN College Suite = college website + SVCN ERP + FeeNest (fee software), connected.

START
  Double-click START_ALL.bat. It starts FeeNest, connects the ERP to it (first time only), then starts the ERP and the website,
  and opens http://127.0.0.1:5173 . All logins: website > Login menu (they open the ERP).
  If an old ERP or website window is still open from before, close it first. First start installs packages: 5-10 minutes. Later starts: under a minute.

NEEDS
  Python 3.12+ (python.org) and Node.js 20+ (nodejs.org). Internet the first time.

FOLDERS (keep them side by side)
  feenest\    fees, dues, receipts, reports. Runs on port 8001.
  svcn-erp\   students, faculty, attendance, exams, ... Backend 8000, screens 5174 (shown at /erp/).
  website\    public college website, port 5173.

HOW FEES WORK
  Students and parents: ERP > Fees & Receipts > tick fees > UPI QR or bank transfer > type the UTR.
  Money goes straight to the college's own UPI / bank account. FeeNest only records it.
  Accounts office: ERP > Fee Management > "Online payments to check" > Confirm (makes the receipt) or Reject.
  Students sync to FeeNest automatically when added in the ERP, or with "Send students to FeeNest".

FIRST-TIME SETUP IN FEENEST (college admin)
  Add the college UPI ID / bank account and the fee list in FeeNest (http://127.0.0.1:8001/c/svcn/login/).
  Until then the ERP says "online payment is not set up".

TESTS
  Fees, end to end (starts a throwaway FeeNest; your data is not touched):
    cd svcn-erp\backend
    venv\Scripts\python.exe -m pip install -r requirements-dev.txt -r ..\..\feenest\requirements.txt
    venv\Scripts\python.exe -m pytest
  FeeNest:  cd feenest  then  venv\Scripts\python.exe manage.py test
  Website:  cd website  then  npm test

BEFORE GOING LIVE
  Set a new JWT_SECRET in svcn-erp\backend\.env and remove or change the demo accounts (password Svcn@2026).

SECRETS
  feenest\.env and feenest\svcn_api_key.txt are made on your computer. Never share them or put them on GitHub.
  ERP demo logins: admin@svcn.ac.in and others, password Svcn@2026 - change before going live.
