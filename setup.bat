@echo off
REM Weather App – Frontend setup (run from repo root)
REM Backend: see backend\README.md

echo ========================
echo Weather App - Frontend
echo ========================
echo.

if not exist "frontend" (
    echo [ERROR] frontend not found. Run this from the weather-app repo root.
    pause
    exit /b 1
)

node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Install from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js and npm found
node --version
npm --version
echo.

echo Installing dependencies in frontend\...
cd frontend
call npm install
if errorlevel 1 (
    echo [ERROR] npm install failed
    cd ..
    pause
    exit /b 1
)

if not exist ".env.local" (
    echo.
    echo Creating .env.local from .env.example...
    copy .env.example .env.local
    echo Edit frontend\.env.local if your backend is not at http://localhost:8080
)

cd ..
echo.
echo [OK] Frontend setup done.
echo.
echo Next steps:
echo   1. Start PostgreSQL:  docker compose up -d postgres
echo   2. Start backend:    cd backend ^&^& set OPENWEATHER_API_KEY=your_key ^&^& mvn spring-boot:run
echo   3. Start frontend:   cd frontend ^&^& npm run dev
echo.
pause
