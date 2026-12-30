@echo off
title SVCN College Suite
cd /d "%~dp0"
echo ==================================================
echo   SVCN College Suite: website + SVCN ERP + FeeNest (fees)
echo ==================================================
echo.
echo [1/4] Starting FeeNest on http://127.0.0.1:8001 ...
start "FeeNest" /D "%~dp0feenest" cmd /k start_feenest.bat
echo       Waiting for FeeNest (first time takes 3-5 minutes)...
:waitfn
timeout /t 5 >nul
curl -s -o nul http://127.0.0.1:8001/ || goto waitfn
echo       FeeNest is up.
echo.
echo [2/4] Connecting the ERP to FeeNest ...
if exist "feenest\svcn_api_key.txt" (
  echo       Already connected.
) else (
  pushd feenest
  venv\Scripts\python.exe manage.py add_svcn_college || (echo Connect failed & popd & pause & exit /b 1)
  popd
)
echo.
echo [3/4] Starting SVCN ERP ...
call "svcn-erp\start_svcn_erp.bat"
echo.
echo [4/4] Starting the college website on http://127.0.0.1:5173 ...
pushd website
if not exist node_modules (
  echo Installing website packages - first time takes a few minutes...
  call npm install || (echo npm install failed & popd & pause & exit /b 1)
)
netstat -ano | findstr ":5173 " | findstr LISTENING >nul || start "SVCN website" cmd /k npm run dev
popd
timeout /t 8 >nul
start http://127.0.0.1:5173
echo.
echo All running. Keep the FeeNest, ERP and website windows open.
echo   Website: http://127.0.0.1:5173   (Login menu opens the ERP; students pay fees there)
echo   ERP:     http://127.0.0.1:5173/erp/
echo   FeeNest: http://127.0.0.1:8001
timeout /t 10 >nul
