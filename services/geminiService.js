import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Generates a comprehensive project plan based on project name and description
 * @param {string} projectName - The name of the project
 * @param {string} description - The description of the project
 * @returns {Promise<string>} - The generated project plan
 */
export async function generateProjectPlan(projectName, description) {
  try {
    // Verify API key is loaded
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables');
    }

    // Reinitialize with the API key to ensure it's fresh
    const genAIInstance = new GoogleGenerativeAI(apiKey);
    
    // Get the generative model (using latest stable flash model)
    const model = genAIInstance.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Create the prompt template following the example structure
    const prompt = createPromptTemplate(projectName, description);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Failed to generate project plan: ${error.message}`);
  }
}

/**
 * Creates a prompt template that follows the example structure
 * @param {string} projectName - The name of the project
 * @param {string} description - The description of the project
 * @returns {string} - The formatted prompt
 */
function createPromptTemplate(projectName, description) {
  return `You are an expert project planner and product manager. Generate a comprehensive project plan and PRD (Product Requirements Document) for the following project.

Project Name: ${projectName}
Project Description: ${description}

Please generate a detailed project plan following this EXACT structure and format:

# Build Your Own ${projectName}

[Start with a 2-3 paragraph overview of the project, explaining what it involves, its main features, and how users will interact with it. This should be similar to the currency converter example provided.]

## Detailed Description

[Provide a comprehensive detailed description of the project. Explain the problem it solves, the target audience, and how users will interact with the application. Include sections like:
- User Registration and Preferences (if applicable)
- Core Features and Functionality
- Additional Features
- Real-World Use Cases]

## Real-World Example

[Provide a concrete, relatable example of how a user would use this project in their daily life or work. Make it specific and engaging, similar to the Sam the traveler example.]

## Table of Contents

1. Introduction
2. Objectives
3. Functional Requirements
4. Non-Functional Requirements
5. Use Cases
6. User Stories
7. Technical Requirements
8. API Endpoints
9. Security
10. Performance
11. Documentation
12. Glossary
13. Appendix

## 1. Introduction

[Provide a brief introduction to the project, its purpose, and main goals.]

## 2. Objectives

[List 4-6 clear objectives for the project. Each objective should be a single sentence describing what the project aims to achieve.]

## 3. Functional Requirements

[Organize functional requirements into logical categories. For each category, list specific requirements. Categories might include:
- User Management (if applicable)
- Core Features
- Additional Features
- Data Management
- Notifications/Alerts (if applicable)]

For each requirement, provide:
- A clear, concise description
- What users can do with this feature

## 4. Non-Functional Requirements

[Include requirements for:
- Scalability
- Performance
- Security
- Reliability
- Usability
- Compatibility]

## 5. Use Cases

[List 5-7 main use cases. Each use case should be a brief sentence describing a key user interaction or scenario.]

## 6. User Stories

[Write 7-10 user stories in the format: "As a [user type], I want to [action] so that [benefit]."]

## 7. Technical Requirements

[List technical requirements including:
- Programming Language recommendations
- Database requirements
- Third-party integrations (if applicable)
- API requirements
- Real-time communication (if applicable)
- Documentation tools]

## 8. API Endpoints

[If the project involves an API, list the main endpoints organized by category:
- User Management (if applicable)
- Core Features
- Data Retrieval
- Additional Features]

For each endpoint, include:
- HTTP Method and path
- Brief description

## 9. Security

[Describe security measures including:
- Data encryption
- Authentication methods
- Password security
- Additional security features]

## 10. Performance

[Describe performance considerations:
- Caching strategies
- Load balancing
- Response time requirements
- Optimization techniques]

## 11. Documentation

[Describe documentation requirements:
- API documentation tools
- User manuals
- Developer guides]

## 12. Glossary

[Define key terms and acronyms used in the document. Include at least 5-7 terms relevant to the project.]

## 13. Appendix

[Mention what would be included in the appendix, such as diagrams, flowcharts, or additional technical details.]

---

IMPORTANT INSTRUCTIONS:
1. Make the content specific to the project described, not generic
2. Be detailed and comprehensive in each section
3. Use clear, professional language
4. Ensure all sections are well-developed and relevant to the project
5. The structure should match the example format exactly
6. Make realistic and practical recommendations based on the project type
7. If certain sections don't apply (like user management for a simple tool), adapt accordingly but maintain the structure`;
}


