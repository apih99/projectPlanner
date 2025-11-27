import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { generateProjectPlan } from './services/api';
import { exportToPDF } from './utils/pdfExport';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [projectPlan, setProjectPlan] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const handleGenerate = async () => {
    if (!projectName.trim() || !description.trim()) {
      setError('Please fill in both project name and description');
      return;
    }

    setError('');
    setIsGenerating(true);
    setProjectPlan(''); // Clear previous plan

      try {
      const response = await generateProjectPlan(projectName.trim(), description.trim());
      console.log('API Response received:', { success: response.success, planLength: response.projectPlan?.length });
      
      if (response.success && response.projectPlan) {
        // Set the plan directly without delay
        setProjectPlan(response.projectPlan);
        setIsEditing(false);
        setError(''); // Clear any previous errors
        console.log('Project plan set successfully');
      } else {
        console.error('Invalid response:', response);
        setError('Failed to generate project plan. Please try again.');
        setProjectPlan('');
      }
    } catch (err) {
      console.error('Generation error:', err);
      setError(err.message || 'An error occurred while generating the plan');
      setProjectPlan(''); // Clear on error
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!projectPlan) {
      setError('No project plan to export. Please generate a plan first.');
      return;
    }

    try {
      await exportToPDF(projectPlan, projectName || 'Project');
    } catch (err) {
      setError(err.message || 'Failed to export PDF');
    }
  };

  const handleReset = () => {
    setProjectName('');
    setDescription('');
    setProjectPlan('');
    setError('');
    setIsEditing(false);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="title">
            <span className="title-icon">🚀</span>
            AI Project Plan Generator
          </h1>
          <p className="subtitle">Transform your project ideas into comprehensive plans and PRDs</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          {!projectPlan ? (
            // Input Form
            <div className="form-container">
              <div className="card">
                <h2 className="card-title">Project Details</h2>
                <div className="form-group">
                  <label htmlFor="projectName" className="label">
                    Project Name <span className="required">*</span>
                  </label>
                  <input
                    id="projectName"
                    type="text"
                    className="input"
                    placeholder="e.g., Currency Converter API"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    disabled={isGenerating}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description" className="label">
                    Project Description <span className="required">*</span>
                  </label>
                  <textarea
                    id="description"
                    className="textarea"
                    rows="6"
                    placeholder="Describe your project in detail. For example: A simple API that allows users to convert one currency into another using real-time exchange rates..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={isGenerating}
                  />
                </div>

                {error && <div className="error-message">{error}</div>}

                <button
                  className="btn btn-primary"
                  onClick={handleGenerate}
                  disabled={isGenerating || !projectName.trim() || !description.trim()}
                >
                  {isGenerating ? (
                    <>
                      <span className="spinner"></span>
                      Generating Plan...
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      Generate Project Plan
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            // Plan Display and Editor
            <div className="plan-container">
              <div className="plan-header">
                <h2 className="plan-title">{projectName}</h2>
                <div className="plan-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? '👁️ View' : '✏️ Edit'}
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleExportPDF}
                  >
                    📄 Export PDF
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={handleReset}
                  >
                    🔄 New Project
                  </button>
                </div>
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="plan-content">
                {isEditing ? (
                  <textarea
                    className="plan-editor"
                    value={projectPlan}
                    onChange={(e) => setProjectPlan(e.target.value)}
                    placeholder="Edit your project plan here..."
                  />
                ) : (
                  <div className="plan-display">
                    <div className="plan-document">
                      {projectPlan ? (
                        <ErrorBoundary>
                          <div className="markdown-content">
                            <ReactMarkdown 
                              remarkPlugins={[remarkGfm]}
                            >
                              {projectPlan}
                            </ReactMarkdown>
                          </div>
                        </ErrorBoundary>
                      ) : (
                        <div className="loading-placeholder">
                          <span className="spinner"></span>
                          <p>Loading content...</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Powered by Google Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
