@echo off
title Intelligent Order Assistant
color 0A
cls

echo.
echo  =====================================================
echo    INTELLIGENT ORDER ASSISTANT
echo    Starting up...
echo  =====================================================
echo.

:: ── Check Python is available ──
python --version >nul 2>&1
if errorlevel 1 (
    color 0C
    echo  [ERROR] Python is not installed or not in PATH.
    echo.
    echo  Please install Python from: https://www.python.org/downloads/
    echo  Make sure to check "Add Python to PATH" during installation.
    echo.
    pause
    exit /b 1
)

:: ── Clear any stale processes on ports 8000 and 8001 ──
echo  [1/3] Clearing old server processes...
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":8000 " ^| findstr "LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":8001 " ^| findstr "LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
)
timeout /t 1 /nobreak >nul
echo         Done.

:: ── Start Gemini AI Proxy on port 8001 (minimized background window) ──
echo  [2/3] Starting AI Proxy on port 8001...
start "Gemini Proxy" /MIN cmd /c "python proxy.py"
timeout /t 2 /nobreak >nul
echo         Done.

:: ── Start Web Server on port 8000 ──
echo  [3/3] Starting Web Server on port 8000...
timeout /t 1 /nobreak >nul
echo         Done.
echo.
echo  =====================================================
echo    App is ready at: http://localhost:8000
echo.
echo    Admin login:    admin / admin123
echo    (or use any customer email in the app)
echo.
echo    Close this window to stop the server.
echo  =====================================================
echo.

:: Open browser and start web server
start "" "http://localhost:8000"
python -m http.server 8000
