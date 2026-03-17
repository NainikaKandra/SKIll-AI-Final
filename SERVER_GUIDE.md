# 🚀 AI Skill Platform - Server Guide

## 📋 Server Status

✅ **Both servers are currently running and ready to use!**

- **Frontend**: http://localhost:5173 ✅
- **Backend**: http://localhost:5000 ✅

## 🎯 Quick Start

1. **Open your browser** and go to: http://localhost:5173
2. **Sign in** with demo credentials:
   - **Student**: `demo@skillai.com` / `demo123456`
   - **Admin**: `admin@skillai.com` / `admin123456`
3. **Explore all features** of the AI Skill Platform

## 🔧 Server Management

### Option 1: Windows Batch File (Recommended)
```bash
# Double-click this file or run in terminal
start-servers.bat
```

### Option 2: Node.js Script
```bash
# Check server status
node check-servers.js

# Start servers (if needed)
node start-servers.js
```

### Option 3: Manual Start

#### Backend Server
```bash
cd backend
node server-mock.js
```

#### Frontend Server
```bash
node node_modules\vite\bin\vite.js --port 5173 --host 0.0.0.0
```

## 🌐 Access Points

### Frontend Application
- **URL**: http://localhost:5173
- **Description**: Main user interface
- **Features**: Login, profile, analysis, dashboard

### Backend API
- **URL**: http://localhost:5000
- **Description**: RESTful API server
- **Health Check**: http://localhost:5000/api/health
- **API Docs**: http://localhost:5000

## 👤 Demo Accounts

### Student Account
- **Email**: `demo@skillai.com`
- **Password**: `demo123456`
- **Role**: Student
- **Redirect**: Profile page
- **Features**: Skill analysis, career roadmap, gamification

### Admin Account
- **Email**: `admin@skillai.com`
- **Password**: `admin123456`
- **Role**: Administrator
- **Redirect**: Admin dashboard
- **Features**: User management, analytics, system health

## ✨ Available Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Role-based access control
- Password hashing and security

### 👤 Profile Management
- Create and update profiles
- Add/remove skills and certifications
- Resume upload and parsing
- Profile completion tracking

### 🤖 AI Analysis
- Skill gap analysis
- Match percentage calculation
- Readiness scoring
- AI-powered insights
- Career roadmap generation

### 💼 Job Market
- Job listings and market data
- Salary information
- Industry insights
- Trend analysis

### 🏆 Gamification
- XP points and levels
- Achievements and badges
- Streak tracking
- Progress visualization

### 📊 Analytics (Admin)
- User statistics
- System health monitoring
- Performance metrics
- Data export

## 🛠️ Troubleshooting

### Servers Not Starting
1. **Check Node.js**: Run `node --version`
2. **Clear Vite Cache**: Delete `node_modules\.vite` folder
3. **Check Ports**: Ensure 5000 and 5173 are available
4. **Restart**: Stop and restart both servers

### Connection Issues
1. **Backend**: Check http://localhost:5000/api/health
2. **Frontend**: Check http://localhost:5173
3. **CORS**: Verify backend allows frontend origin
4. **Firewall**: Check if ports are blocked

### Authentication Issues
1. **Demo Accounts**: Use provided demo credentials
2. **Token Storage**: Check browser localStorage
3. **API Response**: Check browser console for errors
4. **Backend Logs**: Check server terminal output

## 📁 Project Structure

```
ai-skill-platform/
├── backend/
│   ├── server-mock.js          # Backend server
│   ├── package.json             # Backend dependencies
│   └── .env                     # Environment variables
├── src/
│   ├── pages/                   # Frontend pages
│   ├── components/              # UI components
│   └── context/                 # App context
├── start-servers.bat            # Windows batch file
├── check-servers.js             # Server status checker
└── SERVER_GUIDE.md              # This file
```

## 🚀 Production Deployment

For production deployment:

1. **Environment Variables**: Update `.env` file
2. **Database**: Replace mock storage with MongoDB
3. **Security**: Update JWT secrets and API keys
4. **Domain**: Update CORS and frontend URL
5. **HTTPS**: Configure SSL certificates

## 📞 Support

If you encounter any issues:

1. Check the server status using `node check-servers.js`
2. Review the terminal output for error messages
3. Verify both servers are running on correct ports
4. Use the demo accounts for testing

**Your AI Skill Platform is ready to use! 🎉**
