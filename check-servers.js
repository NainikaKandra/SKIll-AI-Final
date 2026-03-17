// Simple Server Status Checker
console.log('🔍 AI Skill Platform - Server Status Check\n');

async function checkServer(url, name) {
  try {
    const response = await fetch(url);
    if (response.ok) {
      console.log(`✅ ${name}: RUNNING (${url})`);
      return true;
    } else {
      console.log(`❌ ${name}: ERROR (${response.status})`);
      return false;
    }
  } catch (error) {
    console.log(`❌ ${name}: NOT ACCESSIBLE (${url})`);
    return false;
  }
}

async function main() {
  console.log('Checking server status...\n');
  
  const backendOk = await checkServer('http://localhost:5000/api/health', 'Backend Server');
  const frontendOk = await checkServer('http://localhost:5173', 'Frontend Server');
  
  console.log('\n' + '=' .repeat(50));
  
  if (backendOk && frontendOk) {
    console.log('🎉 ALL SERVERS ARE RUNNING!');
    console.log('\n🌐 Access Your Application:');
    console.log('   Frontend: http://localhost:5173');
    console.log('   Backend:  http://localhost:5000');
    
    console.log('\n👤 Demo Accounts:');
    console.log('   Student: demo@skillai.com / demo123456');
    console.log('   Admin:   admin@skillai.com / admin123456');
    
    console.log('\n✨ Features Available:');
    console.log('• User authentication & registration');
    console.log('• Profile creation & management');
    console.log('• AI-powered skill analysis');
    console.log('• Career roadmap generation');
    console.log('• Job market insights');
    console.log('• Gamification system');
    console.log('• Role-based dashboards');
    
    console.log('\n🎯 Ready to use! Open http://localhost:5173 in your browser');
    
  } else {
    console.log('❌ SOME SERVERS ARE NOT RUNNING');
    console.log('\n🔧 To start servers:');
    console.log('1. Backend: node server-mock.js (in backend folder)');
    console.log('2. Frontend: node node_modules\\vite\\bin\\vite.js --port 5173');
    console.log('\nOr use: start-servers.bat (Windows batch file)');
  }
  
  console.log('\n' + '=' .repeat(50));
}

main().catch(console.error);
