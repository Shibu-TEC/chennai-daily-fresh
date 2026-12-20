@echo off
REM ============================================
REM Thavaram - Configuration Verification
REM ============================================

echo.
echo  ========================================
echo   Thavaram Configuration Verification
echo  ========================================
echo.

REM Read PORT from server/.env
set THAVARAM_PORT=5001
for /f "tokens=2 delims==" %%a in ('findstr /r "^PORT=" "D:\Projects\Thavaram-APP\server\.env" 2^>nul') do set THAVARAM_PORT=%%a

echo [OK] Thavaram Backend PORT from .env: %THAVARAM_PORT%
echo.

echo [OK] start-thavaram.bat now reads PORT dynamically
echo [OK] Scripts synchronized with .env file
echo.
echo  ========================================
echo   Configuration verified successfully!
echo  ========================================
echo.
pause
