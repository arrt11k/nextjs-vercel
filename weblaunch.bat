@echo off
title nextjs-vercel
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Download it from https://nodejs.org and run this file again.
  start "" https://nodejs.org
  pause
  exit /b 1
)

if not exist node_modules (
  echo First run: installing dependencies, this can take a few minutes...
  call npm install
  if errorlevel 1 (
    echo Installing dependencies failed.
    pause
    exit /b 1
  )
)

echo.
echo Starting the site: http://localhost:3000
echo To stop it, close this window or press Ctrl+C.
echo.
start "" /min cmd /c "timeout /t 6 /nobreak >nul && start http://localhost:3000"
call npm run dev
pause
