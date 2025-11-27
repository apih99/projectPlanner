/**
 * Test script to verify Gemini API key and find the correct model name
 */
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error('❌ GEMINI_API_KEY not found in .env file');
  process.exit(1);
}

console.log('🔑 Testing Gemini API Key...');
console.log(`Key length: ${API_KEY.length} characters`);
console.log(`Key starts with: ${API_KEY.substring(0, 10)}...\n`);

// List of model names to try
const modelsToTest = [
  'gemini-pro',
  'gemini-1.5-pro',
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-flash-latest'
];

const genAI = new GoogleGenerativeAI(API_KEY);

async function testModel(modelName) {
  try {
    console.log(`🧪 Testing model: ${modelName}...`);
    const model = genAI.getGenerativeModel({ model: modelName });
    
    const result = await model.generateContent('Say "Hello" in one word');
    const response = await result.response;
    const text = response.text();
    
    console.log(`✅ ${modelName} works! Response: ${text.trim()}\n`);
    return { model: modelName, success: true };
  } catch (error) {
    console.log(`❌ ${modelName} failed: ${error.message}\n`);
    return { model: modelName, success: false, error: error.message };
  }
}

async function runTests() {
  console.log('Testing different model names...\n');
  
  const results = [];
  for (const modelName of modelsToTest) {
    const result = await testModel(modelName);
    results.push(result);
    
    // Small delay between tests
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n📊 Test Results Summary:');
  console.log('─'.repeat(60));
  
  const workingModels = results.filter(r => r.success);
  const failedModels = results.filter(r => !r.success);
  
  if (workingModels.length > 0) {
    console.log('\n✅ Working Models:');
    workingModels.forEach(r => console.log(`   - ${r.model}`));
  }
  
  if (failedModels.length > 0) {
    console.log('\n❌ Failed Models:');
    failedModels.forEach(r => console.log(`   - ${r.model}: ${r.error}`));
  }
  
  if (workingModels.length === 0) {
    console.log('\n⚠️  No working models found. Possible issues:');
    console.log('   1. API key might be invalid or expired');
    console.log('   2. API key might have restrictions');
    console.log('   3. Billing might not be enabled');
    console.log('   4. Gemini API might not be enabled in your Google Cloud project');
    console.log('\n💡 Check: https://console.cloud.google.com/apis/credentials');
  } else {
    console.log(`\n✅ Recommended model: ${workingModels[0].model}`);
  }
}

runTests().catch(console.error);




