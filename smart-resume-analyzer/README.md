# Smart Resume Analyzer

A full-stack AI-powered resume analysis application with a premium dark-themed dashboard UI.

## Features

- **AI-Powered Resume Analysis**: Upload your resume and get detailed insights
- **ATS Compatibility Score**: Check how well your resume performs with Applicant Tracking Systems
- **Skill Gap Analysis**: Identify missing skills compared to job requirements
- **Job Matching**: Get matched with relevant job opportunities
- **AI Suggestions**: Receive personalized improvement recommendations
- **Dark Theme UI**: Premium glassmorphism design with neon accents
- **Firebase Authentication**: Secure email/password and Google sign-in
- **Real-time Updates**: Smooth animations and interactive UI

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS with custom dark theme
- Framer Motion for animations
- Recharts for data visualization
- Firebase Auth & Firestore
- React Router DOM
- React Dropzone for file uploads

### Backend
- Node.js with Express
- Multer for file uploads
- PDF Parse for text extraction
- Anthropic Claude API for AI analysis
- Firebase Admin SDK
- CORS enabled

## Project Structure

```
smart-resume-analyzer/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ScoreCard.jsx
│   │   │   ├── SkillTags.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   └── AISuggestions.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   └── Login.jsx
│   │   ├── contexts/        # React contexts
│   │   │   └── AuthContext.jsx
│   │   ├── utils/           # Utility functions
│   │   │   └── firebase.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
├── backend/                  # Node.js backend API
│   ├── src/
│   │   └── server.js        # Express server
│   ├── uploads/             # File upload directory
│   ├── package.json
│   └── .env
│
└── .mcp.json               # MCP configuration for Firebase
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project (for auth and storage)
- Anthropic API key (for AI analysis)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-resume-analyzer
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

### Environment Setup

1. **Frontend Environment Variables**
   
   Create `frontend/.env`:
   ```
   VITE_FIREBASE_API_KEY=your-firebase-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-firebase-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

2. **Backend Environment Variables**
   
   Create `backend/.env`:
   ```
   PORT=5000
   ANTHROPIC_API_KEY=your-anthropic-api-key
   FIREBASE_PROJECT_ID=your-firebase-project-id
   FIREBASE_PRIVATE_KEY=your-firebase-private-key
   FIREBASE_CLIENT_EMAIL=your-firebase-client-email
   ```

3. **Firebase Setup**
   
   - Create a new Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Enable Storage
   - Download service account key for backend

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Application will open on http://localhost:3000

## API Endpoints

### Resume Operations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload-resume` | Upload a resume file |
| POST | `/api/analyze-resume` | Analyze uploaded resume |
| GET | `/api/analysis/:id` | Get analysis results by ID |

### Job Matching

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/job-matches` | Get job matches |
| POST | `/api/compare` | Compare resume with job description |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check server status |

## Design Features

### Dark Theme UI
- Deep navy/black gradient background
- Glassmorphism cards with blur effects
- Neon accents (blue, green, purple, pink)
- Smooth hover animations
- Rounded corners (16px+)
- Soft shadows and glowing borders

### Animations
- Framer Motion powered transitions
- Staggered entrance animations
- Card hover effects (scale + glow)
- Progress bar animations
- Circular progress indicators
- Button ripple effects

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Adaptive navigation (mobile menu)
- Flexible card layouts

## Firebase Integration

### Authentication
- Email/Password authentication
- Google OAuth integration
- Protected routes
- User profile management

### Firestore Collections

**users**
```
{
  uid: string,
  name: string,
  email: string,
  photoURL: string,
  plan: 'free' | 'pro',
  createdAt: timestamp
}
```

**analyses**
```
{
  id: string,
  userId: string,
  fileName: string,
  overallScore: number,
  breakdown: object,
  skillsFound: array,
  missingSkills: array,
  suggestions: array,
  createdAt: timestamp
}
```

## MCP Configuration

The `.mcp.json` file configures Firebase MCP server:

```json
{
  "servers": {
    "firebase": {
      "command": "npx",
      "args": ["@firebase/mcp-server"],
      "env": {
        "FIREBASE_PROJECT_ID": "your-project-id"
      }
    }
  }
}
```

## Deployment

### Frontend (Firebase Hosting)

```bash
cd frontend
npm run build
firebase deploy --only hosting
```

### Backend (Render/Railway)

1. Push code to GitHub
2. Connect repository to Render or Railway
3. Set environment variables
4. Deploy

## Customization

### Theme Colors

Update `tailwind.config.js`:
```javascript
colors: {
  'neon': {
    blue: '#00d4ff',
    green: '#00ff88',
    purple: '#a855f7',
    pink: '#ff0080',
  }
}
```

### Animation Timing

Update animation durations in component files:
```javascript
motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.1 }}
```

## Troubleshooting

### Common Issues

1. **Firebase Auth Not Working**
   - Check Firebase configuration in `.env`
   - Ensure Authentication providers are enabled

2. **File Upload Fails**
   - Check uploads directory exists
   - Verify file size limits

3. **CORS Errors**
   - Backend server must be running
   - Check CORS configuration in `server.js`

4. **PDF Parsing Errors**
   - Ensure PDF is not password protected
   - Check file format is supported

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue in the GitHub repository.
