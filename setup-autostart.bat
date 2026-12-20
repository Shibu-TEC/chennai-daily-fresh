@echo off
:: Self-elevate to admin
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Requesting admin privileges...
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

echo ==========================================
echo  Setting up Thavaram Auto-Start
echo ==========================================

REM Remove old tasks
schtasks /Delete /TN "AutoStartThavaram" /F 2>nul
schtasks /Delete /TN "Thavaram\StartBackend" /F 2>nul
schtasks /Delete /TN "Thavaram\StartFrontend" /F 2>nul
schtasks /Delete /TN "Thavaram\StartTunnel" /F 2>nul

REM Task 1: Backend (port 4000) — uses tsx for TypeScript
echo Creating task: Thavaram Backend (port 4000)...
schtasks /Create /TN "Thavaram\StartBackend" /TR "cmd /c cd /d D:\Projects\Thavaram-APP\server && npx tsx src/index.ts" /SC ONLOGON /RL HIGHEST /F /DELAY 0000:15

REM Task 2: Frontend (port 5174)
echo Creating task: Thavaram Frontend (port 5174)...
schtasks /Create /TN "Thavaram\StartFrontend" /TR "cmd /c cd /d D:\Projects\Thavaram-APP && npx vite --port 5174 --host" /SC ONLOGON /RL HIGHEST /F /DELAY 0000:20

REM Task 3: Cloudflare Tunnel
echo Creating task: Thavaram Tunnel...
schtasks /Create /TN "Thavaram\StartTunnel" /TR "cmd /c cloudflared tunnel --no-autoupdate --config D:\Projects\Thavaram-APP\cloudflared\config.yml run" /SC ONLOGON /RL HIGHEST /F /DELAY 0000:25

echo.
echo ==========================================
echo  SUCCESS! Tasks created:
echo    - Thavaram\StartBackend   (port 4000, 15s delay)
echo    - Thavaram\StartFrontend  (port 5174, 20s delay)
echo    - Thavaram\StartTunnel    (tunnel, 25s delay)
echo.
echo  Domain: thavaram.in
echo  All tasks auto-start on login.
echo ==========================================
pause
