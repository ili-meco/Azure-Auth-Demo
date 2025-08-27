@echo off
echo Starting Azure Authentication Demo...
echo.

REM Set JAVA_HOME if not already set
if "%JAVA_HOME%"=="" (
    for /f "tokens=*" %%i in ('where java 2^>nul') do (
        set "JAVA_PATH=%%i"
        goto :found_java
    )
    echo Java not found. Please install Java 17 first.
    pause
    exit /b 1
    :found_java
    for %%i in ("!JAVA_PATH!") do set "JAVA_HOME=%%~dpi.."
    echo JAVA_HOME set to: %JAVA_HOME%
)

echo Starting Backend Server...
cd backend
start "Backend" cmd /k "set JAVA_HOME=%JAVA_HOME% && mvnw.cmd spring-boot:run"
cd ..

echo Waiting for backend to start...
timeout /t 10 /nobreak

echo Starting Frontend Server...
cd frontend
start "Frontend" cmd /k "npm start"
cd ..

echo.
echo Demo is starting up...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
