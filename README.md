# Project Planner - AI Project Plan Generator

An AI-powered web application that generates comprehensive project plans and PRDs (Product Requirements Documents) based on project name and description using Google's Gemini API.

## Features

- 🤖 AI-powered project plan generation using Gemini API
- 📋 Structured PRD format following industry standards
- ✏️ Editable generated content
- 📄 PDF export functionality
- 🎨 Beautiful, modern web interface
- 📱 Fully responsive design

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## Setup Instructions

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

### Step 3: Start the Server

For development (with auto-reload):
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Generate Project Plan
```
POST /api/generate-plan
```

**Request Body:**
```json
{
  "projectName": "Currency Converter API",
  "description": "A simple API to convert currencies using real-time exchange rates"
}
```

**Response:**
```json
{
  "success": true,
  "projectPlan": "Generated project plan text..."
}
```

## Testing the API

You can test the API using curl:

```bash
curl -X POST http://localhost:3000/api/generate-plan \
  -H "Content-Type: application/json" \
  -d '{
    "projectName": "Task Management App",
    "description": "A web application for managing tasks and projects with team collaboration features"
  }'
```

Or use tools like Postman or Thunder Client.

## Project Structure

```
projectPlanner/
├── server.js                 # Main Express server
├── services/
│   └── geminiService.js      # Gemini API integration
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── services/
│   │   │   └── api.js       # API service
│   │   └── utils/
│   │       └── pdfExport.js # PDF export utility
│   └── package.json
├── package.json              # Backend dependencies
├── .env                      # Environment variables (create this)
└── README.md                 # This file
```

## Running the Full Application

### Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Create `.env` file with your Gemini API key:
```env
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

3. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Create `.env` file (optional, defaults to localhost:3000):
```env
VITE_API_URL=http://localhost:3000
```

4. Start the frontend development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

### Access the Application

Open your browser and navigate to the frontend URL (usually `http://localhost:5173`)

## Next Steps

- [ ] Save/load project plans
- [ ] User authentication
- [ ] Project templates

## License

ISC


