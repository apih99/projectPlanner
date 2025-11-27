/**
 * Test script for the Project Planner API
 * Run this after ensuring your .env file has a valid GEMINI_API_KEY
 */

import dotenv from 'dotenv';
dotenv.config();

const API_URL = `http://localhost:${process.env.PORT || 3000}`;

async function testAPI() {
  console.log('🧪 Testing Project Planner API...\n');
  
  // Test 1: Health Check
  console.log('1️⃣ Testing Health Endpoint...');
  try {
    const healthResponse = await fetch(`${API_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health Check:', healthData);
  } catch (error) {
    console.error('❌ Health Check Failed:', error.message);
    return;
  }

  console.log('\n2️⃣ Testing Project Plan Generation...');
  
  // Test 2: Generate Project Plan
  const testProject = {
    projectName: "Task Management App",
    description: "A web application for managing tasks and projects with team collaboration features"
  };

  try {
    console.log('📤 Sending request with:', testProject);
    const response = await fetch(`${API_URL}/api/generate-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testProject)
    });

    const data = await response.json();
    
    if (response.ok && data.success) {
      console.log('✅ Success! Project plan generated.');
      console.log('\n📄 Generated Plan Preview (first 500 chars):');
      console.log('─'.repeat(60));
      console.log(data.projectPlan.substring(0, 500) + '...');
      console.log('─'.repeat(60));
      console.log(`\n📊 Full plan length: ${data.projectPlan.length} characters`);
    } else {
      console.error('❌ Error:', data.error || data.message);
      if (data.message && data.message.includes('API key')) {
        console.log('\n⚠️  API Key Issue Detected!');
        console.log('Please check:');
        console.log('1. Your .env file has GEMINI_API_KEY set');
        console.log('2. The API key is valid (get one at: https://makersuite.google.com/app/apikey)');
        console.log('3. The API key has proper permissions');
      }
    }
  } catch (error) {
    console.error('❌ Request Failed:', error.message);
    console.log('\n💡 Make sure the server is running: npm run dev');
  }
}

testAPI();





