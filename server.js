import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateProjectPlan } from './services/geminiService.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Hello World! Project Planner API is running' });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Project Planner API is running' });
});

// Main endpoint to generate project plan
app.post('/api/generate-plan', async (req, res) => {
  try {
    const { projectName, description } = req.body;

    // Validate input
    if (!projectName || !description) {
      return res.status(400).json({
        error: 'Project name and description are required'
      });
    }

    // Generate project plan using Gemini AI
    const projectPlan = await generateProjectPlan(projectName, description);

    res.json({
      success: true,
      projectPlan
    });
  } catch (error) {
    console.error('Error generating project plan:', error);
    res.status(500).json({
      error: 'Failed to generate project plan',
      message: error.message
    });
  }
});

// Start server with error handling
const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please use a different port or stop the process using port ${PORT}.`);
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

