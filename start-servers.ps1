# Start both backend and frontend servers
Write-Host "🚀 Starting AI Skill Platform Servers..." -ForegroundColor Green

# Start Backend Server
Write-Host "📊 Starting Backend Server..." -ForegroundColor Blue
$backendProcess = Start-Process -FilePath "node" -ArgumentList "server-mock.js" -WorkingDirectory "backend" -PassThru -WindowStyle Hidden

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start Frontend Server
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Blue
$frontendProcess = Start-Process -FilePath "node" -ArgumentList "node_modules\vite\bin\vite.js", "--port", "5173" -PassThru -WindowStyle Hidden

Write-Host "✅ Servers Started Successfully!" -ForegroundColor Green
Write-Host "🌐 Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "📊 Backend: http://localhost:5000" -ForegroundColor Cyan
Write-Host "👤 Demo: demo@skillai.com / demo123456" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop all servers" -ForegroundColor White

# Wait for user to stop
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
}
finally {
    Write-Host "`n🛑 Stopping servers..." -ForegroundColor Red
    Stop-Process -Id $backendProcess.Id -Force -ErrorAction SilentlyContinue
    Stop-Process -Id $frontendProcess.Id -Force -ErrorAction SilentlyContinue
    Write-Host "✅ Servers stopped" -ForegroundColor Green
}
