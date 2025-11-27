/**
 * Test direct API call vs SDK to see the difference
 */
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

console.log('Testing direct API call...\n');

async function testDirectAPI() {
  const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;
  
  const requestBody = {
    contents: [{
      parts: [{
        text: 'Say "Hello" in one word'
      }]
    }]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Direct API call works!');
      console.log('Response:', data.candidates[0].content.parts[0].text);
    } else {
      console.log('❌ Direct API call failed:', response.status);
      console.log('Error:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testDirectAPI();




