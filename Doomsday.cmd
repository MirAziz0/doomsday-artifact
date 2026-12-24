@echo off
setlocal
cd /d "%~dp0chronos"
title Doomsday - Claude
where codex.exe >nul 2>nul
if errorlevel 1 (
  for /d %%d in ("%USERPROFILE%\.antigravity-ide\extensions\openai.chatgpt-*" "%USERPROFILE%\.vscode\extensions\openai.chatgpt-*") do if exist "%%d\bin\windows-x86_64\codex.exe" set "DOOM_CODEX=%%d\bin\windows-x86_64\codex.exe"
)
echo Doomsday - http://127.0.0.1:48561
echo Claude yoxlamasi ucun bu pencereni aciq saxla. Dayandirmaq ucun Ctrl+C.
node study-server.cjs --open
if errorlevel 1 pause
