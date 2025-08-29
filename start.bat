@echo off
echo 🚀 Starting BrainMap AI...
echo 📚 AI-Powered Study Helper
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.9+ first.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Dependencies check passed
echo.

REM Start backend
echo 🔧 Starting Backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install requirements
echo 📥 Installing Python dependencies...
pip install -r requirements.txt

REM Start backend server
echo 🚀 Starting FastAPI server...
start "Backend Server" python run.py

cd ..

REM Start frontend
echo 🎨 Starting Frontend...
npm install
echo 🚀 Starting React development server...
start "Frontend Server" npm run dev

echo.
echo 🎉 BrainMap AI is starting up!
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:8000
echo 📖 API Docs: http://localhost:8000/api/docs
echo.
echo Both servers are now running in separate windows.
echo Close the windows to stop the servers.
pause

