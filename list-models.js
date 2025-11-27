/**
 * List available Gemini models for the API key
 */
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error('❌ GEMINI_API_KEY not found in .env file');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  try {
    console.log('🔍 Fetching available models...\n');
    
    // Try to list models using the API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Error fetching models:', response.status, errorText);
      return;
    }
    
    const data = await response.json();
    
    if (data.models && data.models.length > 0) {
      console.log('✅ Available Models:\n');
      console.log('─'.repeat(80));
      
      const generateContentModels = data.models
        .filter(model => model.supportedGenerationMethods?.includes('generateContent'))
        .map(model => ({
          name: model.name.replace('models/', ''),
          displayName: model.displayName,
          description: model.description
        }));
      
      generateContentModels.forEach((model, index) => {
        console.log(`\n${index + 1}. ${model.name}`);
        if (model.displayName) console.log(`   Display Name: ${model.displayName}`);
        if (model.description) console.log(`   Description: ${model.description}`);
      });
      
      console.log('\n─'.repeat(80));
      console.log(`\n📊 Total models available: ${generateContentModels.length}`);
      
      if (generateContentModels.length > 0) {
        console.log(`\n✅ Recommended model: ${generateContentModels[0].name}`);
        console.log(`\n💡 Update your geminiService.js to use: '${generateContentModels[0].name}'`);
      }
    } else {
      console.log('⚠️  No models found in response');
      console.log('Response:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\n💡 This might indicate:');
    console.error('   1. API key is invalid');
    console.error('   2. Network issue');
    console.error('   3. API restrictions on the key');
  }
}

listModels();




