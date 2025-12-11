@echo off
REM SocialHub Selenium Test Execution Script for Windows
REM This script runs the Selenium test suite for the SocialHub application

echo ======================================
echo   SocialHub Selenium Test Suite
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js version:
node --version

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: npm is not installed
    pause
    exit /b 1
)

echo [OK] npm version:
npm --version
echo.

REM Get script directory
cd /d "%~dp0"

REM Check if package.json exists
if not exist "package.json" (
    echo Error: package.json not found
    echo Please ensure you're running this script from the tests directory
    pause
    exit /b 1
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install dependencies
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed
    echo.
) else (
    echo [OK] Dependencies already installed
    echo.
)

REM Check if .env file exists
if not exist ".env" (
    echo Warning: .env file not found
    echo Creating .env from .env.example...
    copy .env.example .env
    echo [OK] .env file created
    echo.
)

REM Check if the application is running
echo Checking if application is running...
for /f "tokens=2 delims==" %%a in ('findstr "BASE_URL" .env') do set BASE_URL=%%a

if "%BASE_URL%"=="" set BASE_URL=http://localhost:3000

curl -s -o nul -w "%%{http_code}" %BASE_URL% | findstr /r "200 301 302" >nul
if %errorlevel% equ 0 (
    echo [OK] Application is running at %BASE_URL%
) else (
    echo Warning: Application might not be running at %BASE_URL%
    echo Please ensure your application is running before tests
    echo.
    set /p continue="Do you want to continue anyway? (Y/N): "
    if /i not "%continue%"=="Y" exit /b 1
)

echo.
echo ======================================
echo   Starting Test Execution
echo ======================================
echo.

REM Create screenshots directory if it doesn't exist
if not exist "screenshots" mkdir screenshots

REM Run tests
set HEADLESS=true
call npm test

REM Store exit code
set TEST_EXIT_CODE=%errorlevel%

echo.
echo ======================================
echo   Test Execution Complete
echo ======================================
echo.

REM Display results
if %TEST_EXIT_CODE% equ 0 (
    echo [SUCCESS] All tests passed successfully!
    
    REM Count screenshots
    if exist "screenshots\*.png" (
        dir /b screenshots\*.png | find /c /v "" > temp_count.txt
        set /p SCREENSHOT_COUNT=<temp_count.txt
        del temp_count.txt
        echo [OK] Screenshots captured in: %cd%\screenshots\
    )
) else (
    echo [FAILED] Some tests failed
    echo Please check the output above for details
)

echo.
pause
exit /b %TEST_EXIT_CODE%
