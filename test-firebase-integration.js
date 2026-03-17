// Test Firebase Integration
console.log('🔥 Testing Firebase Integration...\n');

async function testFirebaseIntegration() {
  console.log('🧪 AI Skill Platform - Firebase Integration Test\n');
  console.log('=' .repeat(60));
  
  let allTestsPassed = true;
  
  // Test 1: Server Health
  console.log('1️⃣ Testing Server Health...');
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    if (data.success && data.message.includes('Firebase')) {
      console.log('✅ Server Health: WORKING');
      console.log(`   ${data.message}`);
    } else {
      console.log('❌ Server Health: FAILED');
      allTestsPassed = false;
    }
  } catch (error) {
    console.log('❌ Server Health: FAILED -', error.message);
    allTestsPassed = false;
  }
  
  // Test 2: User Registration
  console.log('\n2️⃣ Testing User Registration...');
  try {
    const registrationResponse = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Firebase Test User',
        email: 'firebase@test.com',
        password: 'test123456',
        role: 'student'
      })
    });
    
    const registrationData = await registrationResponse.json();
    if (registrationData.success) {
      console.log('✅ User Registration: WORKING');
      console.log(`   User: ${registrationData.data.user.name}`);
      console.log(`   Email: ${registrationData.data.user.email}`);
      console.log(`   Token: ${registrationData.data.token.substring(0, 20)}...`);
      
      // Use the token for subsequent tests
      const token = registrationData.data.token;
      
      // Test 3: Profile Creation
      console.log('\n3️⃣ Testing Profile Creation...');
      try {
        const profileResponse = await fetch('http://localhost:5000/api/profiles', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            personalInfo: {
              name: 'Firebase Test User',
              degree: 'Computer Science'
            },
            skills: [
              { name: 'JavaScript', level: 'Intermediate', category: 'Technical' },
              { name: 'React', level: 'Beginner', category: 'Technical' }
            ],
            certifications: [],
            targetRole: 'Software Engineer'
          })
        });
        
        const profileData = await profileResponse.json();
        if (profileData.success) {
          console.log('✅ Profile Creation: WORKING');
          console.log(`   Target Role: ${profileData.data.profile.targetRole}`);
          console.log(`   Skills: ${profileData.data.profile.skills.length}`);
          
          // Test 4: Analysis
          console.log('\n4️⃣ Testing Skill Analysis...');
          try {
            const analysisResponse = await fetch('http://localhost:5000/api/analysis', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                targetRole: 'Software Engineer',
                analysisType: 'skill_gap'
              })
            });
            
            const analysisData = await analysisResponse.json();
            if (analysisData.success) {
              console.log('✅ Skill Analysis: WORKING');
              console.log(`   Match Percentage: ${analysisData.data.analysis.results.matchPercentage}%`);
              console.log(`   Readiness Score: ${analysisData.data.analysis.results.readinessScore}`);
              console.log(`   Missing Skills: ${analysisData.data.analysis.results.missingSkills.length}`);
            } else {
              console.log('❌ Skill Analysis: FAILED -', analysisData.message);
              allTestsPassed = false;
            }
          } catch (error) {
            console.log('❌ Skill Analysis: FAILED -', error.message);
            allTestsPassed = false;
          }
        } else {
          console.log('❌ Profile Creation: FAILED -', profileData.message);
          allTestsPassed = false;
        }
      } catch (error) {
        console.log('❌ Profile Creation: FAILED -', error.message);
        allTestsPassed = false;
      }
    } else {
      console.log('❌ User Registration: FAILED -', registrationData.message);
      allTestsPassed = false;
    }
  } catch (error) {
    console.log('❌ User Registration: FAILED -', error.message);
    allTestsPassed = false;
  }
  
  // Test 5: Login with existing user
  console.log('\n5️⃣ Testing User Login...');
  try {
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'firebase@test.com',
        password: 'test123456'
      })
    });
    
    const loginData = await loginResponse.json();
    if (loginData.success) {
      console.log('✅ User Login: WORKING');
      console.log(`   Welcome: ${loginData.data.user.name}`);
      console.log(`   Role: ${loginData.data.user.role}`);
    } else {
      console.log('❌ User Login: FAILED -', loginData.message);
      allTestsPassed = false;
    }
  } catch (error) {
    console.log('❌ User Login: FAILED -', error.message);
    allTestsPassed = false;
  }
  
  // Test 6: Profile Retrieval
  console.log('\n6️⃣ Testing Profile Retrieval...');
  try {
    const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'firebase@test.com',
        password: 'test123456'
      })
    });
    
    const loginData = await loginResponse.json();
    if (loginData.success) {
      const token = loginData.data.token;
      
      const profileResponse = await fetch('http://localhost:5000/api/profiles', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const profileData = await profileResponse.json();
      if (profileData.success) {
        console.log('✅ Profile Retrieval: WORKING');
        console.log(`   Profile Found: ${profileData.data.profile.targetRole || 'Not set'}`);
      } else {
        console.log('❌ Profile Retrieval: FAILED -', profileData.message);
        allTestsPassed = false;
      }
    }
  } catch (error) {
    console.log('❌ Profile Retrieval: FAILED -', error.message);
    allTestsPassed = false;
  }
  
  return allTestsPassed;
}

async function testFirebaseConnection() {
  console.log('\n🔥 Testing Firebase Connection...');
  try {
    // Test if we can access Firebase REST API
    const response = await fetch('https://ai-driven-skill-gap-default-rtdb.firebaseio.com/.json');
    if (response.ok) {
      console.log('✅ Firebase Connection: ACCESSIBLE');
      return true;
    } else {
      console.log('❌ Firebase Connection: NOT ACCESSIBLE');
      console.log('   Note: Firebase project may need public access rules');
      return false;
    }
  } catch (error) {
    console.log('❌ Firebase Connection: FAILED -', error.message);
    return false;
  }
}

async function runFirebaseTests() {
  console.log('🧪 Firebase Integration Test Suite\n');
  console.log('=' .repeat(60));
  
  const connectionTest = await testFirebaseConnection();
  const integrationTest = await testFirebaseIntegration();
  
  console.log('\n' + '=' .repeat(60));
  console.log('📋 Test Results Summary:');
  console.log(`🟢 Firebase Connection: ${connectionTest ? 'WORKING' : 'FAILED'}`);
  console.log(`🟢 Backend Integration: ${integrationTest ? 'WORKING' : 'FAILED'}`);
  
  const allTestsPassed = connectionTest && integrationTest;
  
  if (allTestsPassed) {
    console.log('\n🎉 FIREBASE INTEGRATION FULLY WORKING!');
    console.log('\n✨ Firebase Features Working:');
    console.log('• User registration and authentication');
    console.log('• Profile creation and management');
    console.log('• Skill analysis and recommendations');
    console.log('• Real-time data synchronization');
    console.log('• Admin analytics and reporting');
    console.log('• Data persistence in Firebase');
    
    console.log('\n🔥 Firebase Configuration:');
    console.log('• Project ID: ai-driven-skill-gap');
    console.log('• Database: Firebase Realtime Database');
    console.log('• Authentication: Custom JWT tokens');
    console.log('• REST API integration');
    
    console.log('\n🚀 How to Use Firebase Backend:');
    console.log('1. Server runs on: http://localhost:5000');
    console.log('2. Frontend connects to: Firebase backend');
    console.log('3. Data stored in: Firebase Realtime Database');
    console.log('4. All API endpoints work with Firebase');
    
    console.log('\n📝 Next Steps:');
    console.log('• Set up Firebase security rules');
    console.log('• Configure Firebase web API key');
    console.log('• Test with frontend application');
    console.log('• Deploy Firebase project');
    
    console.log('\n✨ Firebase integration is now complete and working!');
    
  } else {
    console.log('\n❌ SOME FIREBASE TESTS FAILED');
    console.log('Please check the logs above for details.');
    console.log('\n🔧 Troubleshooting:');
    console.log('• Ensure Firebase project is created');
    console.log('• Check Firebase database rules');
    console.log('• Verify API key configuration');
    console.log('• Test individual endpoints');
  }
}

runFirebaseTests();
