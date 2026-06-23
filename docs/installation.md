# Installation & Setup Guide

## Quick Start (5 minutes)

### Prerequisites Check
Before starting, ensure you have:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Windows OS** (for accurate system monitoring)
- **Git** (optional, for cloning)

### Verify Prerequisites
```bash
# Check Node.js version
node --version
# Should output: v14.0.0 or higher

# Check npm version  
npm --version
# Should output: 6.0.0 or higher
```

---

## 🚀 Installation Methods

### Method 1: Complete Installation (Recommended)

```bash
# Clone the repository
git clone https://github.com/your-username/task-manager-dashboard.git
cd task-manager-dashboard

# Install all dependencies (root, backend, frontend)
npm run install-all

# Start the complete application
npm run dev
```

✅ **Result**: Both backend and frontend will start simultaneously
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Method 2: Manual Step-by-Step Installation

```bash
# 1. Navigate to project directory
cd task-manager-dashboard

# 2. Install root dependencies
npm install

# 3. Install backend dependencies
cd backend
npm install
cd ..

# 4. Install frontend dependencies  
cd frontend
npm install
cd ..

# 5. Start development servers
npm run dev
```

### Method 3: Individual Components

**Backend Only:**
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5000
```

**Frontend Only:**
```bash
cd frontend
npm install  
npm start
# App runs on http://localhost:3000
```

---

## 🔧 Detailed Setup Instructions

### Step 1: Project Structure Verification

After installation, verify this structure exists:
```
task-manager-dashboard/
├── backend/
│   ├── node_modules/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   └── package.json
├── docs/
├── package.json
└── README.md
```

### Step 2: Environment Configuration

**Backend Configuration** (Optional):
Create `backend/.env` for custom settings:
```env
PORT=5000
NODE_ENV=development
DEBUG=false
```

**Frontend Configuration** (Optional):
Create `frontend/.env` for custom API endpoint:
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_WS_URL=http://localhost:5000
```

### Step 3: Starting the Application

**Development Mode** (Recommended):
```bash
# From project root
npm run dev
```
This command:
- Starts backend server on port 5000
- Starts React development server on port 3000  
- Opens browser automatically to http://localhost:3000
- Enables hot reloading for development

**Production Mode**:
```bash
# Build frontend
npm run build

# Start production server
npm start
```

---

## 🧪 Testing the Installation

### Automatic Verification

1. **Open Browser**: Navigate to http://localhost:3000
2. **Check Connection**: Look for "Connected" status in header
3. **Verify Real-time**: Watch CPU usage numbers change (updates every 3 seconds)
4. **Test Navigation**: Click through different sections (CPU, Memory, etc.)
5. **Check Data**: Ensure all sections show system data

### Manual Testing Checklist

**Backend API Testing**:
```bash
# Test individual endpoints
curl http://localhost:5000/health
curl http://localhost:5000/api/cpu  
curl http://localhost:5000/api/memory
curl http://localhost:5000/api/all
```

**Expected API Response**:
```json
{
  "cpu": {
    "usage": 25,
    "brand": "Intel(R) Core(TM) i7-10700K",
    "cores": 8
  },
  "memory": {
    "total": 17179869184,
    "used": 8589934592,
    "usagePercentage": 50
  }
}
```

**Frontend Testing**:
- [ ] Dashboard loads with system overview
- [ ] CPU section shows processor information
- [ ] Memory section displays RAM usage  
- [ ] Process section lists running processes
- [ ] Search functionality works in process section
- [ ] Charts and graphs render correctly
- [ ] Real-time updates work (numbers change)
- [ ] All navigation links function

**WebSocket Testing**:
- [ ] Connection status shows "Connected"
- [ ] Data updates automatically every 3 seconds
- [ ] No connection errors in browser console
- [ ] Reconnects automatically if interrupted

---

## 🚨 Troubleshooting Common Issues

### Issue 1: Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Kill processes on ports 3000 and 5000
npx kill-port 3000 5000

# Or manually find and kill processes
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Alternative: Use different ports
# In backend/server.js, change PORT to 5001
# In frontend, update API_URL to http://localhost:5001
```

### Issue 2: Permission Errors

**Error**: `EACCES: permission denied`

**Solution**:
```bash
# Run as Administrator (Windows)
# Right-click Command Prompt/PowerShell → "Run as administrator"

# Or install with different npm cache
npm install --cache=C:\temp\npm-cache

# Clear npm cache
npm cache clean --force
```

### Issue 3: Module Not Found

**Error**: `Cannot find module 'systeminformation'`

**Solution**:
```bash
# Reinstall backend dependencies
cd backend
rm -rf node_modules
rm package-lock.json
npm install

# Or install specific module
npm install systeminformation
```

### Issue 4: React App Not Starting

**Error**: `Module not found` or build errors

**Solution**:
```bash
# Reinstall frontend dependencies
cd frontend
rm -rf node_modules
rm package-lock.json
npm install

# Clear React cache
rm -rf node_modules/.cache
```

### Issue 5: WebSocket Connection Failed

**Error**: Connection shows "Disconnected"

**Solutions**:
1. **Check backend is running**: http://localhost:5000/health should return OK
2. **Verify CORS settings**: Check backend allows http://localhost:3000
3. **Firewall settings**: Ensure ports 3000 and 5000 are not blocked
4. **Browser console**: Check for specific error messages

### Issue 6: Missing System Information

**Error**: Some system data shows as "N/A" or "Unknown"

**Solutions**:
1. **Run as Administrator**: Some system info requires elevated privileges
2. **Windows version**: Ensure compatible Windows version (7+)
3. **Check permissions**: System information access may be restricted

---

## 🔧 Advanced Configuration

### Custom Port Configuration

**Backend Port** (`backend/server.js`):
```javascript
const PORT = process.env.PORT || 5000; // Change 5000 to desired port
```

**Frontend API URL** (`frontend/src/App.js`):
```javascript
const socket = io('http://localhost:5000'); // Update port if backend changed
```

### Performance Optimization

**Backend Optimization**:
```javascript
// In server.js, adjust update interval
cron.schedule('*/5 * * * * *', updateSystemData); // 5 seconds instead of 3
```

**Frontend Optimization**:
```javascript
// Reduce chart data points for better performance
const maxDataPoints = 10; // Reduce from 20 for slower systems
```

### Security Configuration

**Production CORS** (`backend/server.js`):
```javascript
const io = socketIo(server, {
  cors: {
    origin: ["http://localhost:3000", "http://your-domain.com"],
    methods: ["GET", "POST"]
  }
});
```

---

## 📊 Performance Benchmarks

### Typical Resource Usage

| Component | CPU Usage | Memory Usage | Network |
|-----------|-----------|--------------|---------|
| Backend Server | 1-3% | 50-100 MB | Minimal |
| Frontend App | 2-5% | 100-200 MB | WebSocket only |
| Total Overhead | < 8% | < 300 MB | < 1 KB/s |

### Expected Response Times

| Operation | Response Time |
|-----------|---------------|
| API Endpoints | < 100ms |
| WebSocket Updates | < 50ms |
| Page Load | < 2 seconds |
| Chart Rendering | < 500ms |

---

## 🛠️ Development Setup

### Hot Reloading Development

```bash
# Start with automatic reload
npm run dev

# Backend will restart on file changes
# Frontend will hot-reload on component changes
```

### Building for Production

```bash
# Build optimized frontend
cd frontend
npm run build

# The build folder contains production files
# Serve with a static file server or configure Express
```

### Code Quality Tools

```bash
# Install development tools (optional)
npm install --dev eslint prettier

# Run linting
npx eslint backend/server.js
npx eslint frontend/src/
```

---

## 📱 Mobile/Tablet Access

### Local Network Access

To access from other devices on your network:

1. **Find your IP address**:
   ```bash
   # Windows
   ipconfig | findstr IPv4
   # Example output: 192.168.1.100
   ```

2. **Update CORS settings** (`backend/server.js`):
   ```javascript
   cors: {
     origin: ["http://localhost:3000", "http://192.168.1.100:3000"],
     methods: ["GET", "POST"]
   }
   ```

3. **Start with network access**:
   ```bash
   # Backend (no changes needed)
   cd backend && npm run dev

   # Frontend with network binding
   cd frontend && HOST=0.0.0.0 npm start
   ```

4. **Access from mobile**: http://192.168.1.100:3000

---

## ✅ Installation Success Criteria

After successful installation, you should see:

1. **Terminal Output**:
   ```
   🚀 Task Manager Dashboard Backend running on http://localhost:5000
   📊 Real-time updates every 3 seconds
   webpack compiled successfully
   ```

2. **Browser Display**:
   - Professional dark-themed dashboard
   - Real-time system metrics
   - "Connected" status indicator
   - Responsive charts and graphs

3. **Console Logs** (F12 Developer Tools):
   - No error messages
   - WebSocket connection established
   - Periodic data updates visible

4. **Functional Features**:
   - All navigation sections work
   - Process search functions
   - Charts render and update
   - Mobile-responsive design

---

**🎉 Congratulations!** Your Task Manager Dashboard is now running successfully!

For additional help, check the [troubleshooting section](#-troubleshooting-common-issues) or create an issue on GitHub.