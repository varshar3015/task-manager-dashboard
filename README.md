# Windows Task Manager Dashboard

A modern, real-time web-based system monitoring dashboard that displays Windows Task Manager information in your browser. Built with Node.js, Express, React, and Socket.IO for live updates.

![Task Manager Dashboard](./docs/dashboard-preview.png)

## 🚀 Features

### System Monitoring
- **CPU Information**: Real-time usage, temperature, cores, and specifications
- **Memory Usage**: RAM utilization, available memory, and breakdown
- **Disk Storage**: Drive usage, available space, and health status
- **Process Management**: Running processes with CPU/memory usage
- **Network Activity**: Upload/download speeds and interface status
- **System Information**: OS details, uptime, and hardware specs

### Dashboard Capabilities
- **Real-time Updates**: Data refreshes every 3 seconds via WebSocket
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Professional UI**: Dark theme with Windows Task Manager aesthetics
- **Interactive Charts**: Visual representations using Recharts
- **Search & Sort**: Filter and organize processes by various criteria
- **Health Indicators**: Color-coded status indicators and recommendations

## 🛠 Technologies Used

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **Socket.IO**: Real-time bidirectional communication
- **systeminformation**: System and hardware information library
- **node-cron**: Task scheduling for periodic updates

### Frontend
- **React.js**: User interface library
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Charting library for data visualization
- **Lucide React**: Modern icon library
- **Axios**: HTTP client for API requests

### Development Tools
- **Concurrently**: Run multiple npm scripts simultaneously
- **Nodemon**: Auto-restart server during development

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Windows OS** (for accurate system information)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/task-manager-dashboard.git
cd task-manager-dashboard
```

### 2. Install Dependencies

Install dependencies for all components:

```bash
npm run install-all
```

Or install individually:

```bash
# Root dependencies
npm install

# Backend dependencies
cd backend && npm install

# Frontend dependencies
cd ../frontend && npm install
```

## 🏃‍♂️ Running the Application

### Development Mode (Recommended)

Run both backend and frontend simultaneously:

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

### Production Mode

1. Build the frontend:
```bash
npm run build
```

2. Start the backend server:
```bash
npm start
```

3. Serve the built frontend files through a web server or configure Express to serve static files.

### Individual Components

Run backend only:
```bash
npm run server
```

Run frontend only:
```bash
npm run client
```

## 📊 API Documentation

### REST API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/cpu` | GET | CPU information and usage |
| `/api/memory` | GET | Memory usage and statistics |
| `/api/disk` | GET | Disk usage and drive information |
| `/api/processes` | GET | Running processes list |
| `/api/network` | GET | Network interfaces and statistics |
| `/api/system` | GET | System information and uptime |
| `/api/all` | GET | Complete system data |
| `/health` | GET | API health check |

### WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `connect` | Client → Server | Client connects to server |
| `disconnect` | Client → Server | Client disconnects |
| `systemData` | Server → Client | Real-time system data updates |

### Sample API Response

```json
{
  "cpu": {
    "manufacturer": "Intel",
    "brand": "Intel(R) Core(TM) i7-10700K CPU @ 3.80GHz",
    "cores": 8,
    "physicalCores": 8,
    "speed": 3.8,
    "usage": 25,
    "temperature": 45
  },
  "memory": {
    "total": 17179869184,
    "used": 8589934592,
    "free": 8589934592,
    "available": 8589934592,
    "usagePercentage": 50
  },
  "processes": {
    "count": 156,
    "running": 45,
    "sleeping": 111,
    "processes": [...]
  }
}
```

## 📱 Application Structure

```
task-manager-dashboard/
├── backend/
│   ├── server.js          # Express server with Socket.IO
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── public/
│   │   ├── index.html     # HTML template
│   │   └── manifest.json  # PWA manifest
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── CPUSection.js
│   │   │   ├── MemorySection.js
│   │   │   ├── ProcessSection.js
│   │   │   ├── DiskSection.js
│   │   │   ├── NetworkSection.js
│   │   │   ├── SystemSection.js
│   │   │   ├── Header.js
│   │   │   └── Sidebar.js
│   │   ├── App.js         # Main React component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Tailwind CSS styles
│   ├── tailwind.config.js # Tailwind configuration
│   └── package.json       # Frontend dependencies
├── docs/                  # Documentation and screenshots
├── README.md             # This file
└── package.json          # Root package.json
```

## 🎨 UI Components

### Main Dashboard
- System overview cards showing CPU, Memory, Disk, and Process counts
- Interactive charts for memory distribution and top processes
- System information summary

### Individual Sections
- **CPU Monitor**: Usage graphs, temperature, core information
- **Memory Usage**: RAM breakdown, usage history, recommendations
- **Storage**: Drive details, space utilization, health status
- **Process Manager**: Searchable/sortable process list with resource usage
- **Network**: Interface status, traffic statistics, speed monitoring
- **System Info**: Hardware specs, OS details, uptime tracking

## 🔧 Configuration

### Backend Configuration

Server configuration in `backend/server.js`:
- Port: `5000` (configurable via `PORT` environment variable)
- Update interval: `3 seconds` (configurable in cron schedule)
- CORS: Enabled for `http://localhost:3000`

### Frontend Configuration

Tailwind CSS theme in `frontend/tailwind.config.js`:
- Custom color palette matching Windows Task Manager
- Dark theme by default
- Responsive breakpoints

## 🚀 Deployment

### Local Network Access

To access the dashboard from other devices on your network:

1. Update CORS settings in `backend/server.js`:
```javascript
cors: {
  origin: ["http://localhost:3000", "http://YOUR-IP:3000"],
  methods: ["GET", "POST"]
}
```

2. Start the server with your network IP:
```bash
# Backend
cd backend && node server.js

# Frontend (in another terminal)
cd frontend && HOST=0.0.0.0 npm start
```

### Production Deployment

1. Build the frontend:
```bash
cd frontend && npm run build
```

2. Configure Express to serve static files:
```javascript
app.use(express.static(path.join(__dirname, '../frontend/build')));
```

3. Set production environment variables:
```bash
export NODE_ENV=production
export PORT=3000
```

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill processes on ports 3000 and 5000
   npx kill-port 3000 5000
   ```

2. **Permission Errors on Windows**
   - Run terminal as Administrator
   - Ensure Node.js has system access permissions

3. **Missing System Information**
   - Some features require Windows administrator privileges
   - Temperature readings may not be available on all systems

4. **WebSocket Connection Failed**
   - Check that backend is running on port 5000
   - Verify firewall settings allow local connections

### Debug Mode

Enable debug logging in backend:
```javascript
// Add to server.js
const DEBUG = process.env.DEBUG || false;
if (DEBUG) console.log('Debug info:', systemData);
```

## 🔄 Development Workflow

### Adding New Features

1. **Backend**: Add new data collection in `server.js`
2. **Frontend**: Create/update React components
3. **Styling**: Use Tailwind CSS classes for consistency
4. **Testing**: Test real-time updates and responsiveness

### Code Style

- **Backend**: Use async/await for system information calls
- **Frontend**: Functional components with hooks
- **Styling**: Tailwind utility classes, custom CSS for complex layouts

## 🎯 Future Enhancements

### Planned Features
- [ ] Historical data storage and charts
- [ ] Alert system for high resource usage
- [ ] Performance benchmarking
- [ ] Custom dashboard layouts
- [ ] Export data to CSV/JSON
- [ ] Mobile app version
- [ ] Multi-computer monitoring
- [ ] Process termination controls
- [ ] System resource recommendations
- [ ] Dark/light theme toggle

### Technical Improvements
- [ ] Database integration for historical data
- [ ] User authentication and profiles
- [ ] Configurable refresh intervals
- [ ] WebSocket reconnection handling
- [ ] Error logging and monitoring
- [ ] Performance optimization
- [ ] Docker containerization
- [ ] Automated testing suite

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For support, issues, or feature requests:
- Create an issue on GitHub
- Email: your-email@example.com

## 🙏 Acknowledgments

- [systeminformation](https://www.npmjs.com/package/systeminformation) - Comprehensive system information library
- [Recharts](https://recharts.org/) - Beautiful React charts
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide](https://lucide.dev/) - Modern icon library
- Windows Task Manager - Design inspiration

---

**Built with ❤️ for system monitoring enthusiasts**