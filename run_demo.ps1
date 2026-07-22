# Start FastAPI backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; uvicorn main:app --reload --port 8000"

# Start Next.js frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Starting Cyber Resilience Platform Demo..." -ForegroundColor Green
Write-Host "Backend API will run on http://localhost:8000"
Write-Host "Frontend App will run on http://localhost:3000"
