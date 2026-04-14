@echo off
echo Starting AI Parent-Student Platform...
start "AI Backend (Port 3000)" cmd /k "cd backend && node server.js"
start "AI Frontend (Port 5173)" cmd /k "cd frontend && npm run dev"
echo Both servers are launching in separate windows! You can access the platform at http://localhost:5173 shortly.
