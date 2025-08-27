Write-Host "Starting Azure Authentication Demo..." -ForegroundColor Green
Write-Host ""

# Set JAVA_HOME if not already set
if (-not $env:JAVA_HOME) {
    $javaPath = (Get-Command java -ErrorAction SilentlyContinue)?.Source
    if ($javaPath) {
        $env:JAVA_HOME = $javaPath.Replace('\bin\java.exe', '')
        Write-Host "JAVA_HOME set to: $env:JAVA_HOME" -ForegroundColor Yellow
    } else {
        Write-Host "Java not found. Please install Java 17 first." -ForegroundColor Red
        exit 1
    }
}

Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; `$env:JAVA_HOME='$env:JAVA_HOME'; .\mvnw.cmd spring-boot:run"

Write-Host "Waiting for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm start"

Write-Host ""
Write-Host "Demo is starting up..." -ForegroundColor Green
Write-Host "Backend: http://localhost:8080" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
