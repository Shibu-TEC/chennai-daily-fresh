@echo off
REM ============================================
REM Thavaram - Start All Services
REM Frontend: Port 5174, Backend: Reads from .env
REM ============================================

REM Read PORT from server/.env dynamically
set THAVARAM_PORT=5001
for /f "tokens=2 delims==" %%a in ('findstr /r "^PORT=" "D:\Projects\Thavaram-APP\server\.env" 2^>nul') do set THAVARAM_PORT=%%a

echo ==========================================
echo  Thavaram - thavaram.in
echo  Frontend: Port 5174
echo  Backend:  Port %THAVARAM_PORT% (from .env)
echo ==========================================

echo [1] Killing any process on port %THAVARAM_PORT%...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":%THAVARAM_PORT% " ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

echo [1] Starting backend server on port %THAVARAM_PORT%...
start "Thavaram-Backend" cmd /k "cd /d D:\Projects\Thavaram-APP\server && node src/index.js"

echo [2] Waiting 3 seconds for backend...
timeout /t 3 /nobreak

echo [3] Killing any process on port 5174...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":5174 " ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1

echo [3] Starting Vite frontend on port 5174...
start "Thavaram-Frontend" cmd /k "cd /d D:\Projects\Thavaram-APP && npx vite --port 5174 --host"

echo [4] Waiting 5 seconds for frontend...
timeout /t 5 /nobreak

echo [5] Starting Cloudflare tunnel...
set CFGPATH=D:\Projects\Thavaram-APP\cloudflared\config.yml
start "Thavaram-Tunnel" cmd /k "cloudflared tunnel --no-autoupdate --config "%CFGPATH%" run"

echo ==========================================
echo  Done! https://thavaram.in
echo  Backend: http://localhost:%THAVARAM_PORT%
echo  Frontend: http://localhost:5174
echo ==========================================
