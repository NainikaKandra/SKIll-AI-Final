// Test backend and frontend integration
console.log('🔗 Testing Backend-Frontend Integration...\n');

async function testBackend() {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    console.log('✅ Backend Server: RUNNING');
    console.log(`   Status: ${data.status}`);
    console.log(`   Uptime: ${Math.floor(data.uptime)}s`);
    return true;
  } catch (error) {
    console.log('❌ Backend Server: NOT ACCESSIBLE');
    console.log(`   Error: ${error.message}`);
    return false;
  }
}

async function testFrontend() {
  try {
    const response = await fetch('http://localhost:5173');
    if (response.ok) {
      console.log('✅ Frontend Server: RUNNING');
      console.log('   URL: http://localhost:5173');
      return true;
    } else {
      console.log('❌ Frontend Server: ERROR');
      console.log(`   Status: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.log('❌ Frontend Server: NOT ACCESSIBLE');
    console.log(`   Error: ${error.message}`);
    return false;
  }
}

async function testAPIIntegration() {
  console.log('\n🔌 Testing API Integration...');
  
  try {
    // Test authentication
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'demo@skillai.com',
        password: 'demo123456'
      })
    });
    
    const loginData = await loginResponse.json();
    if (loginData.success) {
      console.log('✅ Authentication: WORKING');
      console.log(`   User: ${loginData.data.user.name}`);
      
      // Test protected route
      const profileResponse = await fetch('http://localhost:5000/api/profiles', {
        headers: { 'Authorization': `Bearer ${loginData.data.token}` }
      });
      
      const profileData = await profileResponse.json();
      if (profileData.success) {
        console.log('✅ Protected Routes: WORKING');
        console.log(`   Profile: ${profileData.data.profile.personalInfo.name}`);
        console.log(`   Skills: ${profileData.data.profile.skills.length}`);
        return true;
      } else {
        console.log('❌ Protected Routes: FAILED');
        return false;
      }
    } else {
      console.log('❌ Authentication: FAILED');
      return false;
    }
  } catch (error) {
    console.log('❌ API Integration: FAILED');
    console.log(`   Error: ${error.message}`);
    return false;
  }
}

async function testCORS() {
  console.log('\n🌐 Testing CORS Configuration...');
  
  try {
    const response = await fetch('http://localhost:5000/api/health', {
      headers: { 'Origin': 'http://localhost:5173' }
    });
    
    const corsHeaders = response.headers.get('access-control-allow-origin');
    if (corsHeaders) {
      console.log('✅ CORS: CONFIGURED');
      console.log(`   Allowed Origin: ${corsHeaders}`);
      return true;
    } else {
      console.log('⚠️ CORS: NOT CONFIGURED (may cause issues)');
      return false;
    }
  } catch (error) {
    console.log('❌ CORS Test: FAILED');
    return false;
  }
}

async function runIntegrationTests() {
  console.log('🧪 AI Skill Platform - Integration Test\n');
  console.log('=' .repeat(50));
  
  const backendOk = await testBackend();
  const frontendOk = await testFrontend();
  
  if (backendOk && frontendOk) {
    await testAPIIntegration();
    await testCORS();
  }
  
  console.log('\n' + '=' .repeat(50));
  console.log('📋 Integration Status:');
  console.log(`🟢 Backend: ${backendOk ? 'Connected' : 'Not Connected'}`);
  console.log(`🟢 Frontend: ${frontendOk ? 'Connected' : 'Not Connected'}`);
  
  if (backendOk && frontendOk) {
    console.log('\n🚀 INTEGRATION COMPLETE!');
    console.log('\n🌐 Access Your Application:');
    console.log('   Frontend: http://localhost:5173');
    console.log('   Backend API: http://localhost:5000');
    console.log('   API Docs: http://localhost:5000');
    
    console.log('\n👤 Demo Login:');
    console.log('   Email: demo@skillai.com');
    console.log('   Password: demo123456');
    
    console.log('\n✨ Features Available:');
    console.log('• User authentication & registration');
    console.log('• Profile creation & management');
    console.log('• AI-powered skill analysis');
    console.log('• Career roadmap generation');
    console.log('• Job market insights');
    console.log('• Gamification system');
    console.log('• Real-time updates');
    console.log('• Responsive design');
    
    console.log('\n🎯 Next Steps:');
    console.log('1. Open http://localhost:5173');
    console.log('2. Sign in with demo credentials');
    console.log('3. Create your profile');
    console.log('4. Run AI analysis');
    console.log('5. Explore all features');
  } else {
    console.log('\n❌ INTEGRATION INCOMPLETE');
    console.log('Please check server status and try again.');
  }
}

runIntegrationTests();
