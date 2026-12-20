# ============================================
# Thavaram - Setup Windows Task Scheduler
# Auto-starts backend + frontend + tunnel on login
# Run this script as Administrator:
#   Right-click PowerShell -> Run as Administrator
#   Then: cd d:\Projects\Thavaram-APP
#   Then: Set-ExecutionPolicy -Scope Process Bypass
#   Then: .\setup-autostart.ps1
# ============================================

Write-Host "Setting up Task Scheduler for Thavaram..." -ForegroundColor Cyan
Write-Host ""

# Get current username
$username = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name

# Remove existing tasks
@("StartBackend", "StartFrontend", "StartTunnel") | ForEach-Object {
    Unregister-ScheduledTask -TaskName $_ -TaskPath "\Thavaram\" -Confirm:$false -ErrorAction SilentlyContinue
    Write-Host "  Cleaned: Thavaram\$_" -ForegroundColor Yellow
}

# Also remove old standalone task if it exists
Unregister-ScheduledTask -TaskName "AutoStartThavaram" -Confirm:$false -ErrorAction SilentlyContinue
Write-Host "  Cleaned: AutoStartThavaram (old)" -ForegroundColor Yellow

# --- Task 1: Thavaram Backend (port 4000) ---
Write-Host ""
Write-Host "Creating task: StartBackend (Node on port 4000)..." -ForegroundColor Green

$action = New-ScheduledTaskAction `
    -Execute "cmd.exe" `
    -Argument "/c cd /d D:\Projects\Thavaram-APP\server && npx tsx src/index.ts" `
    -WorkingDirectory "D:\Projects\Thavaram-APP\server"

$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = "PT15S"

$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 1)

Register-ScheduledTask `
    -TaskName "StartBackend" `
    -TaskPath "\Thavaram\" `
    -Action $action `
    -Trigger $trigger `
    -Settings $settings `
    -User $username `
    -RunLevel Highest `
    -Force

# --- Task 2: Thavaram Vite Frontend (port 5174) ---
Write-Host "Creating task: StartFrontend (Vite on port 5174)..." -ForegroundColor Green

$action = New-ScheduledTaskAction `
    -Execute "cmd.exe" `
    -Argument "/c cd /d D:\Projects\Thavaram-APP && npx vite --port 5174 --host" `
    -WorkingDirectory "D:\Projects\Thavaram-APP"

$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = "PT20S"

$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 1)

Register-ScheduledTask `
    -TaskName "StartFrontend" `
    -TaskPath "\Thavaram\" `
    -Action $action `
    -Trigger $trigger `
    -Settings $settings `
    -User $username `
    -RunLevel Highest `
    -Force

# --- Task 3: Thavaram Cloudflare Tunnel ---
Write-Host "Creating task: StartTunnel (thavaram.in)..." -ForegroundColor Green

$action = New-ScheduledTaskAction `
    -Execute "cmd.exe" `
    -Argument "/c cloudflared tunnel --no-autoupdate --config D:\Projects\Thavaram-APP\cloudflared\config.yml run"

$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = "PT25S"

$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 1)

Register-ScheduledTask `
    -TaskName "StartTunnel" `
    -TaskPath "\Thavaram\" `
    -Action $action `
    -Trigger $trigger `
    -Settings $settings `
    -User $username `
    -RunLevel Highest `
    -Force

# --- Summary ---
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "Thavaram Task Scheduler setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Tasks created (all auto-start on login):" -ForegroundColor White
Write-Host "  - Thavaram\StartBackend   -> Node API (port 4000)" -ForegroundColor White
Write-Host "  - Thavaram\StartFrontend  -> Vite client (port 5174)" -ForegroundColor White
Write-Host "  - Thavaram\StartTunnel    -> Cloudflare tunnel" -ForegroundColor White
Write-Host ""
Write-Host "Domain: thavaram.in" -ForegroundColor White
Write-Host ""
Write-Host "To start manually: .\start-thavaram.bat" -ForegroundColor Yellow
Write-Host "============================================" -ForegroundColor Cyan
