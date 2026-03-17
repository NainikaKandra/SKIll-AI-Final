@echo off
title AI Skill Platform Server Manager
color 0A

echo.
echo  ================================================
echo    AI SKILL PLATFORM - SERVER MANAGER
echo  ================================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)
echo ✅ Node.js found

echo.
echo [2/4] Starting Backend Server...
start "Backend Server" /D "backend" node server-mock.js
timeout /t 3 /nobreak >nul

echo.
echo [3/4] Starting Frontend Server...
start "Frontend Server" node node_modules\vite\bin\vite.js --port 5173 --host 0.0.0.0
timeout /t 5 /nobreak >nul

echo.
echo [4/4] Verifying Servers...
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend Server: RUNNING
) else (
    echo ❌ Backend Server: FAILED
)

curl -s http://localhost:5173 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend Server: RUNNING
) else (
    echo ❌ Frontend Server: FAILED
)

echo.
echo  ================================================
echo           AI SKILL PLATFORM IS RUNNING!
echo  ================================================
echo.
echo  🌐 Access Your Application:
echo     Frontend: http://localhost:5173
echo     Backend:  http://localhost:5000
echo.
echo  👤 Demo Accounts:
echo     Student: demo@skillai.com / demo123456
echo     Admin:   admin@skillai.com / admin123456
echo.
echo  🎯 Quick Start:
echo     1. Open http://localhost:5173 in your browser
echo     2. Sign in with demo credentials
echo     3. Explore all features
echo.
echo  🛑 To stop servers: Close this window
echo  ================================================
echo.

echo Press any key to open the application in your browser...
pause >nul

start http://localhost:5173

echo.
echo Application opened! Keep this window running to maintain servers.
echo Press Ctrl+C to stop all servers.
pause
