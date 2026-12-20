' Starts Chennai Daily Fresh backend silently on port 4001 (no visible window)
Set WshShell = CreateObject("WScript.Shell")
WshShell.CurrentDirectory = "c:\Users\ZEKE\Downloads\Chennai Daily Fresh"
WshShell.Run "cmd /c start-chennai-daily-fresh.bat", 0, False
Set WshShell = Nothing
