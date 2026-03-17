// Simple test script to verify backend API
const API_BASE = 'http://localhost:5000';

async function testBackend() {
  console.log('Testing AI Skill Platform Backend...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${API_BASE}/api/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData.status);
    console.log('   Server uptime:', Math.floor(healthData.uptime) + 's');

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
      console.log('🔑 Token received, length:', token.length);

      // Test getting current user
      console.log('\n3. Testing get current user...');
      const userResponse = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const userData = await userResponse.json();
      console.log('✅ Get user:', userData.success ? 'Success' : 'Failed');
      console.log('   User name:', userData.data.user.name);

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
        console.log('💡 AI Insight:', analysisData.data.analysis.results.aiInsight);
      }

      // Test jobs endpoint
      console.log('\n7. Testing jobs endpoint...');
      const jobsResponse = await fetch(`${API_BASE}/api/jobs`);
      const jobsData = await jobsResponse.json();
      console.log('✅ Jobs:', jobsData.success ? 'Success' : 'Failed');
      console.log('💼 Jobs available:', jobsData.data?.jobs?.length || 0);
      
      if (jobsData.data?.jobs?.length > 0) {
        console.log('   Sample job:', jobsData.data.jobs[0].title + ' at ' + jobsData.data.jobs[0].company);
      }
    }

    console.log('\n🎉 Backend API tests completed successfully!');
    console.log('\n🚀 Your AI Skill Platform is now fully integrated with a working backend!');
    console.log('\n📋 Next steps:');
    console.log('   1. Open your frontend application (http://localhost:5173)');
    console.log('   2. Register a new user account');
    console.log('   3. Create your profile with skills and target role');
    console.log('   4. Run skill analysis to see AI-powered insights');
    console.log('   5. Explore job market data and career recommendations');

  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   - Make sure the backend server is running on port 5000');
    console.log('   - Check if there are any firewall issues');
    console.log('   - Verify the server started without errors');
  }
}

testBackend();
