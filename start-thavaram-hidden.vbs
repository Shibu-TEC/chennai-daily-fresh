' Starts Thavaram services silently (no visible window)
' Used by Task Scheduler for auto-start on boot
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "d:\Projects\Thavaram-APP"
WshShell.Run "cmd /c start-thavaram.bat", 0, False
Set WshShell = Nothing
