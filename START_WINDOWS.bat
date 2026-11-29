@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js qurasdirilmayib. https://nodejs.org/ saytindan Node.js 20+ qur.
  pause
  exit /b 1
)
start "" http://localhost:3000
node server.js
pause
