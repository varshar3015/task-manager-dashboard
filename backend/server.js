const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const si = require('systeminformation');
const os = require('os');
const cron = require('node-cron');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Store latest system data
let systemData = {
  cpu: {},
  memory: {},
  disk: {},
  processes: [],
  network: {},
  system: {}
};

// API Routes
app.get('/api/cpu', async (req, res) => {
  try {
    const cpuData = await getCPUInfo();
    res.json(cpuData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/memory', async (req, res) => {
  try {
    const memoryData = await getMemoryInfo();
    res.json(memoryData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/disk', async (req, res) => {
  try {
    const diskData = await getDiskInfo();
    res.json(diskData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/processes', async (req, res) => {
  try {
    const processData = await getProcessInfo();
    res.json(processData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/network', async (req, res) => {
  try {
    const networkData = await getNetworkInfo();
    res.json(networkData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/system', async (req, res) => {
  try {
    const systemInfo = await getSystemInfo();
    res.json(systemInfo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/all', async (req, res) => {
  try {
    const allData = await getAllSystemData();
    res.json(allData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// System information functions
async function getCPUInfo() {
  const cpuInfo = await si.cpu();
  const cpuCurrentSpeed = await si.cpuCurrentSpeed();
  const cpuLoad = await si.currentLoad();
  
  return {
    manufacturer: cpuInfo.manufacturer,
    brand: cpuInfo.brand,
    cores: cpuInfo.cores,
    physicalCores: cpuInfo.physicalCores,
    speed: cpuCurrentSpeed.avg,
    usage: Math.round(cpuLoad.currentLoad),
    temperature: await si.cpuTemperature().then(temp => temp.main || 0)
  };
}

async function getMemoryInfo() {
  const mem = await si.mem();
  
  return {
    total: mem.total,
    used: mem.used,
    free: mem.free,
    available: mem.available,
    usagePercentage: Math.round((mem.used / mem.total) * 100)
  };
}

async function getDiskInfo() {
  const diskLayout = await si.diskLayout();
  const fsSize = await si.fsSize();
  
  return {
    disks: diskLayout.map(disk => ({
      device: disk.device,
      type: disk.type,
      name: disk.name,
      size: disk.size
    })),
    filesystems: fsSize.map(fs => ({
      fs: fs.fs,
      type: fs.type,
      size: fs.size,
      used: fs.used,
      available: fs.available,
      usagePercentage: Math.round((fs.used / fs.size) * 100)
    }))
  };
}

async function getProcessInfo() {
  const processes = await si.processes();
  
  // Sort by CPU usage and get top 50 processes
  const sortedProcesses = processes.list
    .sort((a, b) => b.cpu - a.cpu)
    .slice(0, 50)
    .map(proc => ({
      pid: proc.pid,
      name: proc.name,
      cpu: Math.round(proc.cpu * 100) / 100,
      memory: proc.mem,
      memoryMB: Math.round(proc.memVsz / 1024 / 1024),
      state: proc.state
    }));
  
  return {
    count: processes.all,
    running: processes.running,
    sleeping: processes.sleeping,
    processes: sortedProcesses
  };
}

async function getNetworkInfo() {
  const networkStats = await si.networkStats();
  const networkInterfaces = await si.networkInterfaces();
  
  return {
    interfaces: networkInterfaces
      .filter(iface => iface.operstate === 'up')
      .map(iface => ({
        iface: iface.iface,
        ip4: iface.ip4,
        type: iface.type,
        speed: iface.speed
      })),
    stats: networkStats.map(stat => ({
      iface: stat.iface,
      rx_bytes: stat.rx_bytes,
      tx_bytes: stat.tx_bytes,
      rx_sec: stat.rx_sec,
      tx_sec: stat.tx_sec
    }))
  };
}

async function getSystemInfo() {
  const osInfo = await si.osInfo();
  const system = await si.system();
  const time = await si.time();
  
  return {
    hostname: os.hostname(),
    platform: osInfo.platform,
    distro: osInfo.distro,
    release: osInfo.release,
    arch: osInfo.arch,
    manufacturer: system.manufacturer,
    model: system.model,
    uptime: Math.floor(os.uptime()),
    timezone: time.timezone
  };
}

async function getAllSystemData() {
  const [cpu, memory, disk, processes, network, system] = await Promise.all([
    getCPUInfo(),
    getMemoryInfo(),
    getDiskInfo(),
    getProcessInfo(),
    getNetworkInfo(),
    getSystemInfo()
  ]);
  
  return { cpu, memory, disk, processes, network, system };
}

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Send initial data
  socket.emit('systemData', systemData);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Update system data every 3 seconds
async function updateSystemData() {
  try {
    systemData = await getAllSystemData();
    io.emit('systemData', systemData);
  } catch (error) {
    console.error('Error updating system data:', error);
  }
}

// Schedule data updates
cron.schedule('*/3 * * * * *', updateSystemData);

// Initial data load
updateSystemData();

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

server.listen(PORT, () => {
  console.log(`🚀 Task Manager Dashboard Backend running on http://localhost:${PORT}`);
  console.log(`📊 Real-time updates every 3 seconds`);
});