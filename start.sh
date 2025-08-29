#!/bin/bash

echo "🚀 Starting BrainMap AI..."
echo "📚 AI-Powered Study Helper"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.9+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Dependencies check passed"
echo ""

# Start backend
echo "🔧 Starting Backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install requirements
echo "📥 Installing Python dependencies..."
pip install -r requirements.txt

# Start backend server
echo "🚀 Starting FastAPI server..."
python run.py &
BACKEND_PID=$!

cd ..

# Start frontend
echo "🎨 Starting Frontend..."
npm install
echo "🚀 Starting React development server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "🎉 BrainMap AI is starting up!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend:  http://localhost:8000"
echo "📖 API Docs: http://localhost:8000/api/docs"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user to stop
trap "echo ''; echo '🛑 Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT

wait

