import React from 'react';
import { Cpu, MemoryStick, HardDrive, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = ({ data }) => {
  if (!data) return null;

  const { cpu, memory, disk, processes, system } = data;

  // Helper function to format bytes
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Helper function to format uptime
  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  // Data for charts
  const memoryData = [
    { name: 'Used', value: memory.used, color: '#ff4444' },
    { name: 'Free', value: memory.free, color: '#00c851' }
  ];

  const topProcesses = processes.processes?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* System Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* CPU Card */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">CPU Usage</h3>
            <Cpu className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-task-accent">{cpu.usage}%</div>
            <div className="progress-bar">
              <div 
                className="progress-fill bg-task-accent" 
                style={{ width: `${cpu.usage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-400">{cpu.brand}</p>
            <p className="text-xs text-gray-500">{cpu.cores} cores @ {cpu.speed} GHz</p>
          </div>
        </div>

        {/* Memory Card */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Memory</h3>
            <MemoryStick className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-task-success">{memory.usagePercentage}%</div>
            <div className="progress-bar">
              <div 
                className="progress-fill bg-task-success" 
                style={{ width: `${memory.usagePercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-400">{formatBytes(memory.used)} / {formatBytes(memory.total)}</p>
            <p className="text-xs text-gray-500">{formatBytes(memory.available)} available</p>
          </div>
        </div>

        {/* Disk Card */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Storage</h3>
            <HardDrive className="h-6 w-6 text-task-warning" />
          </div>
          <div className="space-y-2">
            {disk.filesystems && disk.filesystems[0] && (
              <>
                <div className="text-3xl font-bold text-task-warning">
                  {disk.filesystems[0].usagePercentage}%
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill bg-task-warning" 
                    style={{ width: `${disk.filesystems[0].usagePercentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-400">
                  {formatBytes(disk.filesystems[0].used)} / {formatBytes(disk.filesystems[0].size)}
                </p>
                <p className="text-xs text-gray-500">
                  {formatBytes(disk.filesystems[0].available)} free
                </p>
              </>
            )}
          </div>
        </div>

        {/* Processes Card */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Processes</h3>
            <Activity className="h-6 w-6 text-blue-400" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-400">{processes.count}</div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Running:</span>
                <span className="text-task-success">{processes.running}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Sleeping:</span>
                <span className="text-gray-300">{processes.sleeping}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Memory Usage Chart */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Memory Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={memoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${formatBytes(value)}`}
                >
                  {memoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Processes */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Top Processes by CPU</h3>
          <div className="space-y-3">
            {topProcesses.map((proc, index) => (
              <div key={proc.pid} className="flex items-center justify-between p-3 bg-task-bg rounded">
                <div className="flex-1">
                  <div className="font-medium text-sm">{proc.name}</div>
                  <div className="text-xs text-gray-400">PID: {proc.pid}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-task-accent">{proc.cpu}%</div>
                  <div className="text-xs text-gray-400">{proc.memoryMB} MB</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <h4 className="font-medium text-task-accent mb-2">Computer</h4>
            <p className="text-sm text-gray-300">{system.hostname}</p>
            <p className="text-xs text-gray-400">{system.manufacturer} {system.model}</p>
          </div>
          <div>
            <h4 className="font-medium text-task-accent mb-2">Operating System</h4>
            <p className="text-sm text-gray-300">{system.distro}</p>
            <p className="text-xs text-gray-400">{system.platform} {system.arch}</p>
          </div>
          <div>
            <h4 className="font-medium text-task-accent mb-2">Uptime</h4>
            <p className="text-sm text-gray-300">{formatUptime(system.uptime)}</p>
            <p className="text-xs text-gray-400">Since last restart</p>
          </div>
          <div>
            <h4 className="font-medium text-task-accent mb-2">Version</h4>
            <p className="text-sm text-gray-300">{system.release}</p>
            <p className="text-xs text-gray-400">{system.timezone}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;