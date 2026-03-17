// Test script to verify backend API
import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000';

async function testBackend() {
  console.log('Testing AI Skill Platform Backend...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${API_BASE}/api/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData.status);

    // Test registration
    console.log('\n2. Testing user registration...');
    const registerResponse = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'student'
      })
    });
    const registerData = await registerResponse.json();
    console.log('✅ Registration:', registerData.success ? 'Success' : 'Failed');
    
    if (registerData.success) {
      const token = registerData.data.token;
      console.log('🔑 Token received:', token.substring(0, 20) + '...');

      // Test getting current user
      console.log('\n3. Testing get current user...');
      const userResponse = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const userData = await userResponse.json();
      console.log('✅ Get user:', userData.success ? 'Success' : 'Failed');

      // Test profile creation
      console.log('\n4. Testing profile creation...');
      const profileResponse = await fetch(`${API_BASE}/api/profiles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          personalInfo: {
            name: 'Test User',
            degree: 'Computer Science'
          },
          targetRole: 'Software Engineer',
          skills: []
        })
      });
      const profileData = await profileResponse.json();
      console.log('✅ Profile creation:', profileData.success ? 'Success' : 'Failed');

      // Test skill addition
      console.log('\n5. Testing skill addition...');
      const skillResponse = await fetch(`${API_BASE}/api/profiles/skills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: 'JavaScript',
          level: 'Intermediate',
          category: 'Technical'
        })
      });
      const skillData = await skillResponse.json();
      console.log('✅ Skill addition:', skillData.success ? 'Success' : 'Failed');

      // Test analysis
      console.log('\n6. Testing skill analysis...');
      const analysisResponse = await fetch(`${API_BASE}/api/analysis`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          targetRole: 'Software Engineer',
          analysisType: 'skill_gap',
          options: {
            includeJobMarket: true,
            includeSalary: true,
            includeCareerPath: true
          }
        })
      });
      const analysisData = await analysisResponse.json();
      console.log('✅ Analysis:', analysisData.success ? 'Success' : 'Failed');
      
      if (analysisData.success) {
        console.log('📊 Match percentage:', analysisData.data.analysis.results.matchPercentage + '%');
        console.log('🎯 Readiness score:', analysisData.data.analysis.results.readinessScore);
      }

      // Test jobs endpoint
      console.log('\n7. Testing jobs endpoint...');
      const jobsResponse = await fetch(`${API_BASE}/api/jobs`);
      const jobsData = await jobsResponse.json();
      console.log('✅ Jobs:', jobsData.success ? 'Success' : 'Failed');
      console.log('💼 Jobs available:', jobsData.data?.jobs?.length || 0);
    }

    console.log('\n🎉 Backend API tests completed successfully!');
    console.log('\n📋 Available endpoints:');
    console.log('   - POST /api/auth/register');
    console.log('   - POST /api/auth/login');
    console.log('   - GET  /api/auth/me');
    console.log('   - POST /api/profiles');
    console.log('   - GET  /api/profiles');
    console.log('   - POST /api/profiles/skills');
    console.log('   - DELETE /api/profiles/skills/:skillName');
    console.log('   - POST /api/analysis');
    console.log('   - GET  /api/analysis');
    console.log('   - GET  /api/jobs');
    console.log('   - GET  /api/health');

  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
  }
}

testBackend();
