# Setup Guide - Getting Your Gemini API Key

## Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"** or **"Get API Key"**
4. Copy the generated API key

## Step 2: Update Your .env File

Open the `.env` file in the project root and update it:

```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

**Important:** 
- Don't use quotes around the API key value
- Don't share your API key publicly
- Keep your `.env` file in `.gitignore` (already done)

## Step 3: Verify Your Setup

1. Make sure dependencies are installed:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm run dev
   ```

3. Test the API using the test script:
   ```bash
   node test-api.js
   ```

   Or test manually with curl:
   ```bash
   curl -X POST http://localhost:3000/api/generate-plan \
     -H "Content-Type: application/json" \
     -d '{
       "projectName": "Todo App",
       "description": "A simple todo application"
     }'
   ```

## Troubleshooting

### Error: "API key not valid"

- Make sure you copied the entire API key (they're usually 39 characters long)
- Verify the API key in your `.env` file has no quotes around it
- Check that the API key is active in Google AI Studio
- Try generating a new API key if the current one doesn't work

### Error: "Cannot find module"

- Run `npm install` to install dependencies

### Server won't start

- Check if port 3000 is already in use
- Verify your Node.js version is 18 or higher: `node --version`

## Testing Examples

Once your API key is set up correctly, try these test cases:

### Example 1: Simple App
```json
{
  "projectName": "Weather Dashboard",
  "description": "A web dashboard showing current weather and forecasts"
}
```

### Example 2: Complex Application
```json
{
  "projectName": "E-commerce Platform",
  "description": "A full-featured online store with shopping cart, payment processing, inventory management, and admin dashboard"
}
```

### Example 3: API Project
```json
{
  "projectName": "REST API for Blog",
  "description": "A RESTful API for a blog platform with user authentication, posts, comments, and categories"
}
```





