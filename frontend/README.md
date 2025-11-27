# Project Planner Frontend

Modern React frontend for the AI Project Plan Generator.

## Features

- ✨ Beautiful, modern UI with gradient design
- 📝 Input form for project name and description
- 🤖 AI-powered project plan generation
- ✏️ Editable project plan content
- 📄 PDF export functionality
- 📱 Fully responsive design

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Start Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port Vite assigns).

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── services/
│   │   └── api.js       # API service for backend communication
│   ├── utils/
│   │   └── pdfExport.js # PDF export utility
│   └── main.jsx         # Application entry point
└── package.json
```

## Usage

1. Enter your project name and description
2. Click "Generate Project Plan"
3. Review the generated plan
4. Edit the plan if needed using the "Edit" button
5. Export to PDF when ready

## Technologies Used

- React 19
- Vite
- Axios (API calls)
- jsPDF & html2canvas (PDF export)
