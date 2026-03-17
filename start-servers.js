// AI Skill Platform Server Manager
console.log('🚀 AI Skill Platform Server Manager\n');

import { spawn } from 'child_process';
import fetch from 'node-fetch';

const BACKEND_PORT = 5000;
const FRONTEND_PORT = 5173;

let backendProcess = null;
let frontendProcess = null;

// Function to check if a port is in use
async function isPortInUse(port) {
  try {
    const response = await fetch(`http://localhost:${port}`);
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Function to start backend server
function startBackend() {
  console.log('📊 Starting Backend Server...');
  
  backendProcess = spawn('node', ['server-mock.js'], {
    cwd: 'backend',
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true
  });

  backendProcess.stdout.on('data', (data) => {
    console.log(`[Backend] ${data.toString().trim()}`);
  });

  backendProcess.stderr.on('data', (data) => {
    console.error(`[Backend Error] ${data.toString().trim()}`);
  });

  backendProcess.on('close', (code) => {
    console.log(`[Backend] Process exited with code ${code}`);
  });

  return backendProcess;
}

// Function to start frontend server
function startFrontend() {
  console.log('🎨 Starting Frontend Server...');
  
  frontendProcess = spawn('node', ['node_modules\\vite\\bin\\vite.js', '--port', FRONTEND_PORT, '--host', '0.0.0.0'], {
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: true
  });

  frontendProcess.stdout.on('data', (data) => {
    const output = data.toString().trim();
    if (output.includes('Local:') || output.includes('ready in')) {
      console.log(`[Frontend] ${output}`);
    }
  });

  frontendProcess.stderr.on('data', (data) => {
    console.error(`[Frontend Error] ${data.toString().trim()}`);
  });

  frontendProcess.on('close', (code) => {
    console.log(`[Frontend] Process exited with code ${code}`);
  });

  return frontendProcess;
}

// Function to stop servers
function stopServers() {
  console.log('\n🛑 Stopping Servers...');
  
  if (backendProcess) {
    backendProcess.kill('SIGTERM');
    console.log('✅ Backend Server Stopped');
  }
  
  if (frontendProcess) {
    frontendProcess.kill('SIGTERM');
    console.log('✅ Frontend Server Stopped');
  }
}

// Function to verify servers are running
async function verifyServers() {
  console.log('\n🔍 Verifying Servers...');
  
  let backendOk = false;
  let frontendOk = false;
  
  // Check backend
  try {
    const response = await fetch(`http://localhost:${BACKEND_PORT}/api/health`);
    const data = await response.json();
    if (data.status === 'OK') {
      backendOk = true;
      console.log('✅ Backend Server: RUNNING');
      console.log(`   Status: ${data.status}`);
      console.log(`   Uptime: ${Math.floor(data.uptime)}s`);
    }
  } catch (error) {
    console.log('❌ Backend Server: NOT ACCESSIBLE');
  }
  
  // Check frontend
  try {
    const response = await fetch(`http://localhost:${FRONTEND_PORT}`);
    if (response.ok) {
      frontendOk = true;
      console.log('✅ Frontend Server: RUNNING');
      console.log(`   URL: http://localhost:${FRONTEND_PORT}`);
    }
  } catch (error) {
    console.log('❌ Frontend Server: NOT ACCESSIBLE');
  }
  
  return backendOk && frontendOk;
}

// Main function to start servers
async function startServers() {
  console.log('=' .repeat(50));
  
  // Check if servers are already running
  const backendInUse = await isPortInUse(BACKEND_PORT);
  const frontendInUse = await isPortInUse(FRONTEND_PORT);
  
  if (backendInUse && frontendInUse) {
    console.log('✅ Servers are already running!');
    await verifyServers();
    printAccessInfo();
    return;
  }
  
  // Start servers
  if (!backendInUse) {
    startBackend();
    await new Promise(resolve => setTimeout(resolve, 2000)); // Wait for backend to start
  }
  
  if (!frontendInUse) {
    startFrontend();
    await new Promise(resolve => setTimeout(resolve, 3000)); // Wait for frontend to start
  }
  
  // Verify servers
  const allRunning = await verifyServers();
  
  if (allRunning) {
    printAccessInfo();
  } else {
    console.log('\n❌ Some servers failed to start. Please check the logs above.');
  }
}

// Function to print access information
function printAccessInfo() {
  console.log('\n' + '=' .repeat(50));
  console.log('🎉 AI Skill Platform is RUNNING!');
  console.log('\n🌐 Access Your Application:');
  console.log(`   Frontend: http://localhost:${FRONTEND_PORT}`);
  console.log(`   Backend: http://localhost:${BACKEND_PORT}`);
  console.log(`   API Docs: http://localhost:${BACKEND_PORT}`);
  
  console.log('\n👤 Demo Accounts:');
  console.log('   Student: demo@skillai.com / demo123456');
  console.log('   Admin: admin@skillai.com / admin123456');
  
  console.log('\n✨ Features Available:');
  console.log('• User authentication & registration');
  console.log('• Profile creation & management');
  console.log('• AI-powered skill analysis');
  console.log('• Career roadmap generation');
  console.log('• Job market insights');
  console.log('• Gamification system');
  console.log('• Role-based dashboards');
  
  console.log('\n🎯 Quick Start:');
  console.log('1. Open the frontend URL in your browser');
  console.log('2. Sign in with demo credentials');
  console.log('3. Explore all features');
  
  console.log('\n🛑 To stop servers: Press Ctrl+C');
}

// Handle process termination
process.on('SIGINT', () => {
  stopServers();
  process.exit(0);
});

process.on('SIGTERM', () => {
  stopServers();
  process.exit(0);
});

// Start the servers
startServers().catch(console.error);
