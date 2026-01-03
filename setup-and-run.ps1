# GlobeTrotter Setup and Run Script
Write-Host "=== GlobeTrotter Setup Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
$nodePath = Get-Command node -ErrorAction SilentlyContinue
if ($nodePath) {
    Write-Host "Node.js is installed!" -ForegroundColor Green
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Gray
    Write-Host "  npm version: $npmVersion" -ForegroundColor Gray
    Write-Host ""
    
    # Check if node_modules exists
    if (Test-Path "node_modules") {
        Write-Host "Dependencies already installed" -ForegroundColor Green
        Write-Host ""
    } else {
        Write-Host "Installing dependencies..." -ForegroundColor Yellow
        npm install
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Dependencies installed successfully!" -ForegroundColor Green
            Write-Host ""
        } else {
            Write-Host "Error installing dependencies" -ForegroundColor Red
            exit 1
        }
    }
    
    # Run the development server
    Write-Host "Starting development server..." -ForegroundColor Yellow
    Write-Host "The app will be available at: http://localhost:5173" -ForegroundColor Cyan
    Write-Host ""
    npm run dev
} else {
    Write-Host "Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js first:" -ForegroundColor Yellow
    Write-Host "1. Check if a Node.js installer window is open on your screen"
    Write-Host "2. If yes, complete the installation (click Next/Install/Finish)"
    Write-Host "3. Close and reopen this terminal/PowerShell window"
    Write-Host "4. Run this script again: .\setup-and-run.ps1"
    Write-Host ""
    Write-Host "OR manually install from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "After installation, close and reopen your terminal, then run this script again."
}
