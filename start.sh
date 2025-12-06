#!/bin/bash

echo "🚀 Starting WanderWise..."

# Kill any existing processes on the ports
echo "Cleaning up old processes..."
pkill -f "uvicorn" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 1

# Start backend
echo "Starting backend server..."
source .venv/bin/activate
cd backend
nohup uvicorn main:app --reload --host 0.0.0.0 --port 8000 > backend.log 2>&1 &
cd ..

# Wait for backend to start
sleep 2

# Start frontend
echo "Starting frontend server..."
cd frontend
nohup npm run dev > frontend.log 2>&1 &
cd ..

# Wait for frontend to start
sleep 3

echo ""
echo "✅ WanderWise is running!"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo ""
echo "To view logs:"
echo "   Backend:  cat backend/backend.log"
echo "   Frontend: cat frontend/frontend.log"
echo ""
echo "To stop servers: pkill -f 'uvicorn|vite'"
