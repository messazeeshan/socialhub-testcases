# PowerShell script to run SocialHub Selenium tests
# This script provides a robust way to execute tests on Windows with PowerShell

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  SocialHub Selenium Test Suite" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "[OK] Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Node.js is not installed" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "[OK] npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] npm is not installed" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Navigate to script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

# Check if package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "[ERROR] package.json not found" -ForegroundColor Red
    Write-Host "Please ensure you're running this script from the tests directory" -ForegroundColor Yellow
    exit 1
}

# Install dependencies if node_modules doesn't exist
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
    Write-Host "[OK] Dependencies installed" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "[OK] Dependencies already installed" -ForegroundColor Green
    Write-Host ""
}

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "[WARNING] .env file not found" -ForegroundColor Yellow
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "[OK] .env file created" -ForegroundColor Green
    Write-Host ""
}

# Check if the application is running
Write-Host "Checking if application is running..." -ForegroundColor Yellow
$envContent = Get-Content ".env" -Raw
$baseUrl = "http://localhost:3000"
if ($envContent -match "BASE_URL=(.+)") {
    $baseUrl = $matches[1].Trim()
}

try {
    $response = Invoke-WebRequest -Uri $baseUrl -Method Head -TimeoutSec 5 -ErrorAction Stop
    Write-Host "[OK] Application is running at $baseUrl" -ForegroundColor Green
} catch {
    Write-Host "[WARNING] Application might not be running at $baseUrl" -ForegroundColor Yellow
    Write-Host "Please ensure your application is running before tests" -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Do you want to continue anyway? (Y/N)"
    if ($continue -ne "Y" -and $continue -ne "y") {
        exit 1
    }
}

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  Starting Test Execution" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Create screenshots directory if it doesn't exist
if (-not (Test-Path "screenshots")) {
    New-Item -ItemType Directory -Path "screenshots" | Out-Null
}

# Run tests
$env:HEADLESS = "true"
npm test

# Capture exit code
$testExitCode = $LASTEXITCODE

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  Test Execution Complete" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Display results
if ($testExitCode -eq 0) {
    Write-Host "[SUCCESS] All tests passed successfully!" -ForegroundColor Green
    
    # Count screenshots
    if (Test-Path "screenshots\*.png") {
        $screenshotCount = (Get-ChildItem "screenshots\*.png").Count
        Write-Host "[OK] $screenshotCount screenshot(s) captured" -ForegroundColor Green
        Write-Host "Screenshots location: $ScriptDir\screenshots\" -ForegroundColor Cyan
    }
} else {
    Write-Host "[FAILED] Some tests failed" -ForegroundColor Red
    Write-Host "Please check the output above for details" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

exit $testExitCode
