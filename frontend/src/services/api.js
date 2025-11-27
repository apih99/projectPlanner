import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Generate a project plan using AI
 * @param {string} projectName - The name of the project
 * @param {string} description - The description of the project
 * @returns {Promise<{success: boolean, projectPlan: string}>}
 */
export const generateProjectPlan = async (projectName, description) => {
  try {
    const response = await api.post('/api/generate-plan', {
      projectName,
      description,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 
      error.response?.data?.error || 
      'Failed to generate project plan'
    );
  }
};

/**
 * Health check endpoint
 * @returns {Promise<{status: string, message: string}>}
 */
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend server is not available');
  }
};




