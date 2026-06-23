# Deployment Instructions

## Quick Start Commands

### 1. Install Dependencies
```bash
# Navigate to project directory
cd task-manager-dashboard

# Install all dependencies (root, backend, frontend)
npm run install-all
```

### 2. Start Development Server
```bash
# Start both backend and frontend
npm run dev
```

**Expected Output:**
```
> concurrently "npm run server" "npm run client"

[0] 🚀 Task Manager Dashboard Backend running on http://localhost:5000
[0] 📊 Real-time updates every 3 seconds
[1] webpack compiled successfully
[1] Local:            http://localhost:3000
[1] On Your Network:  http://192.168.1.xxx:3000
```

### 3. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

---

## Production Deployment

### 1. Build for Production
```bash
# Build optimized frontend
cd frontend
npm run build

# This creates a 'build' folder with production files
```

### 2. Configure Production Server
```bash
# In backend/server.js, add static file serving:
app.use(express.static(path.join(__dirname, '../frontend/build')));

# Set environment variables
export NODE_ENV=production
export PORT=3000
```

### 3. Start Production Server
```bash
cd backend
npm start
```

---

## Git Commands for Version Control

```bash
# View current status
git status

# Add all changes
git add .

# Commit with message
git commit -m "Feature: Add real-time dashboard functionality"

# View commit history
git log --oneline

# Create and push to GitHub
git remote add origin https://github.com/your-username/task-manager-dashboard.git
git branch -M main
git push -u origin main
```

---

## Testing Checklist

### ✅ Backend Testing
```bash
# Test API endpoints
curl http://localhost:5000/health
curl http://localhost:5000/api/cpu
curl http://localhost:5000/api/memory
curl http://localhost:5000/api/all
```

### ✅ Frontend Testing
- [ ] Dashboard loads successfully
- [ ] Real-time updates work (numbers change every 3 seconds)
- [ ] All navigation sections accessible
- [ ] Charts and graphs render correctly
- [ ] Process search functionality works
- [ ] Responsive design on mobile/tablet
- [ ] No console errors in browser developer tools

### ✅ Integration Testing
- [ ] WebSocket connection established ("Connected" status)
- [ ] Data flows from backend to frontend
- [ ] Real-time updates across all sections
- [ ] Error handling works (stop backend, check frontend response)

---

## Production Environment Variables

Create `.env` files for production:

**Backend (.env)**:
```env
NODE_ENV=production
PORT=5000
CORS_ORIGIN=https://your-domain.com
UPDATE_INTERVAL=3000
```

**Frontend (.env.production)**:
```env
REACT_APP_API_URL=https://your-domain.com:5000
REACT_APP_WS_URL=https://your-domain.com:5000
```

---

## Docker Deployment (Optional)

### Create Dockerfile
```dockerfile
# Backend Dockerfile
FROM node:16-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ .
EXPOSE 5000
CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
  
  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

---

## Monitoring & Maintenance

### Log Files
```bash
# View application logs
tail -f logs/app.log

# Monitor system resources
htop # or Task Manager on Windows
```

### Performance Monitoring
```bash
# Check Node.js memory usage
node --inspect backend/server.js

# Monitor WebSocket connections
netstat -an | grep :5000
```

### Updates & Maintenance
```bash
# Update dependencies
npm update

# Security audit
npm audit
npm audit fix

# Check for outdated packages
npm outdated
```

---

## Troubleshooting Production Issues

### Common Production Problems

1. **Port conflicts**
   ```bash
   # Find process using port
   netstat -ano | findstr :5000
   # Kill process if needed
   taskkill /PID <PID> /F
   ```

2. **Memory issues**
   ```bash
   # Monitor memory usage
   node --max-old-space-size=4096 server.js
   ```

3. **CORS errors**
   ```javascript
   // Update CORS settings in server.js
   cors: {
     origin: ['https://yourdomain.com', 'http://localhost:3000'],
     credentials: true
   }
   ```

---

## Success Metrics

Your deployment is successful when you see:

### Backend Indicators
- ✅ Server starts without errors
- ✅ API endpoints return valid JSON
- ✅ WebSocket connections establish
- ✅ System data updates every 3 seconds
- ✅ Health check returns 200 OK

### Frontend Indicators  
- ✅ Application loads in < 3 seconds
- ✅ All sections display system data
- ✅ Charts render correctly
- ✅ Real-time updates visible
- ✅ "Connected" status in header
- ✅ No console errors
- ✅ Mobile responsive design works

### Performance Benchmarks
- CPU Usage: < 5%
- Memory Usage: < 200MB
- Response Time: < 100ms
- WebSocket Latency: < 50ms

---

## GitHub Repository Setup

### 1. Create Repository
```bash
# On GitHub, create new repository: task-manager-dashboard
# Then locally:
git remote add origin https://github.com/YOUR_USERNAME/task-manager-dashboard.git
git branch -M main
git push -u origin main
```

### 2. Repository Structure
```
task-manager-dashboard/
├── .github/workflows/     # CI/CD workflows (optional)
├── backend/              # Node.js server
├── frontend/             # React application  
├── docs/                 # Documentation
├── .gitignore           # Git ignore rules
├── README.md            # Project overview
├── DEPLOYMENT.md        # This file
└── package.json         # Root package file
```

### 3. GitHub Pages (Frontend Only)
```bash
# Build and deploy to GitHub Pages
cd frontend
npm run build
npm install -g gh-pages
gh-pages -d build
```

---

## Next Steps & Enhancements

### Immediate Improvements
1. **Add authentication** for security
2. **Database integration** for historical data
3. **Alert system** for high resource usage
4. **Multiple computer support**
5. **Export functionality** (CSV, JSON)

### Advanced Features
1. **Performance benchmarking**
2. **Predictive analytics**
3. **Custom dashboards**
4. **Mobile app version**
5. **Integration with monitoring tools**

---

**🎉 Your Task Manager Dashboard is ready for deployment!**

For support or questions, refer to the documentation in the `docs/` folder or create an issue on GitHub.