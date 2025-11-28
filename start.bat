@echo off
REM Quick Start Script for Museo Virtual

echo.
echo 🎨 Museo Virtual - Memory Optimized Virtual Museum App
echo ==================================================
echo.

REM Check if Node.js is installed
where /q node
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install it first.
    exit /b 1
)

echo ✅ Node.js found: 
for /f "tokens=*" %%i in ('node --version') do echo %%i
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install --legacy-peer-deps
    echo ✅ Dependencies installed
    echo.
)

REM Start the development server
echo 🚀 Starting development server...
echo.
echo Press 'd' to open DevTools
echo Press 'a' to run on Android
echo Press 'i' to run on iOS
echo Press 'w' to run on web
echo Press 'q' to quit
echo.

call npm start
