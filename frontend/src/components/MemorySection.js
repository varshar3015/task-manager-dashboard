import React from 'react';
import { MemoryStick, HardDrive, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

const MemorySection = ({ data }) => {
  if (!data) return null;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const memoryBreakdown = [
    { name: 'Used', value: data.used, color: '#ff4444', percentage: data.usagePercentage },
    { name: 'Available', value: data.available, color: '#00c851', percentage: Math.round((data.available / data.total) * 100) },
    { name: 'Free', value: data.free, color: '#0078d4', percentage: Math.round((data.free / data.total) * 100) }
  ];

  // Generate mock historical memory usage
  const generateHistoricalData = () => {
    const points = [];
    for (let i = 0; i < 20; i++) {
      points.push({
        time: `${20 - i}m`,
        used: Math.max(0, data.usagePercentage + (Math.random() - 0.5) * 20),
        available: Math.max(0, 100 - (data.usagePercentage + (Math.random() - 0.5) * 20))
      });
    }
    return points;
  };

  const historicalData = generateHistoricalData();

  const getUsageColor = (percentage) => {
    if (percentage < 60) return 'text-task-success';
    if (percentage < 85) return 'text-task-warning';
    return 'text-task-error';
  };

  return (
    <div className="space-y-6">
      {/* Memory Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Memory */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Total Memory</h3>
            <MemoryStick className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-accent">{formatBytes(data.total)}</div>
            <div className="text-sm text-gray-300">Installed RAM</div>
            <div className="text-xs text-gray-400">Physical Memory</div>
          </div>
        </div>

        {/* Used Memory */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Used Memory</h3>
            <Activity className="h-6 w-6 text-task-error" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-error">{formatBytes(data.used)}</div>
            <div className="progress-bar">
              <div 
                className="progress-fill bg-task-error" 
                style={{ width: `${data.usagePercentage}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-300">{data.usagePercentage}% utilized</div>
          </div>
        </div>

        {/* Available Memory */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Available</h3>
            <HardDrive className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-success">{formatBytes(data.available)}</div>
            <div className="text-sm text-gray-300">Ready for use</div>
            <div className="text-xs text-gray-400">{Math.round((data.available / data.total) * 100)}% available</div>
          </div>
        </div>

        {/* Free Memory */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Free Memory</h3>
            <MemoryStick className="h-6 w-6 text-blue-400" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-blue-400">{formatBytes(data.free)}</div>
            <div className="text-sm text-gray-300">Unused RAM</div>
            <div className="text-xs text-gray-400">{Math.round((data.free / data.total) * 100)}% free</div>
          </div>
        </div>
      </div>

      {/* Memory Usage Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Memory Distribution Pie Chart */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Memory Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={memoryBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={40}
                  dataKey="value"
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  labelLine={false}
                >
                  {memoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Memory Usage History */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Memory Usage History</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historicalData}>
                <XAxis 
                  dataKey="time" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <YAxis 
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  label={{ value: 'Usage (%)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
                />
                <Bar dataKey="used" fill="#ff4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Memory Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Memory Statistics */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Memory Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-task-border">
              <span className="text-gray-400">Total Installed:</span>
              <span className="font-medium text-task-accent">{formatBytes(data.total)}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-task-border">
              <span className="text-gray-400">Currently Used:</span>
              <span className="font-medium text-task-error">{formatBytes(data.used)}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-task-border">
              <span className="text-gray-400">Available:</span>
              <span className="font-medium text-task-success">{formatBytes(data.available)}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-task-border">
              <span className="text-gray-400">Free:</span>
              <span className="font-medium text-blue-400">{formatBytes(data.free)}</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-gray-400">Usage Percentage:</span>
              <span className={`font-medium ${getUsageColor(data.usagePercentage)}`}>
                {data.usagePercentage}%
              </span>
            </div>
          </div>
        </div>

        {/* Memory Health Indicators */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Memory Health</h3>
          <div className="space-y-4">
            {/* Usage Level */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Memory Pressure</span>
                <span className={`font-medium ${getUsageColor(data.usagePercentage)}`}>
                  {data.usagePercentage < 60 ? 'Low' : data.usagePercentage < 85 ? 'Medium' : 'High'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className={`text-center py-2 rounded ${data.usagePercentage < 60 ? 'bg-task-success bg-opacity-20 text-task-success' : 'bg-task-border text-gray-400'}`}>
                  Low (&lt;60%)
                </div>
                <div className={`text-center py-2 rounded ${data.usagePercentage >= 60 && data.usagePercentage < 85 ? 'bg-task-warning bg-opacity-20 text-task-warning' : 'bg-task-border text-gray-400'}`}>
                  Medium (60-85%)
                </div>
                <div className={`text-center py-2 rounded ${data.usagePercentage >= 85 ? 'bg-task-error bg-opacity-20 text-task-error' : 'bg-task-border text-gray-400'}`}>
                  High (85%+)
                </div>
              </div>
            </div>

            {/* Memory Recommendations */}
            <div>
              <h4 className="text-sm font-medium mb-2 text-gray-300">Recommendations</h4>
              <div className="space-y-2 text-sm">
                {data.usagePercentage < 60 && (
                  <div className="flex items-center space-x-2 text-task-success">
                    <div className="w-2 h-2 bg-task-success rounded-full"></div>
                    <span>Memory usage is optimal</span>
                  </div>
                )}
                {data.usagePercentage >= 60 && data.usagePercentage < 85 && (
                  <div className="flex items-center space-x-2 text-task-warning">
                    <div className="w-2 h-2 bg-task-warning rounded-full"></div>
                    <span>Consider closing unused applications</span>
                  </div>
                )}
                {data.usagePercentage >= 85 && (
                  <div className="flex items-center space-x-2 text-task-error">
                    <div className="w-2 h-2 bg-task-error rounded-full"></div>
                    <span>High memory usage - close applications or add more RAM</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2 text-gray-400">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>{formatBytes(data.available)} available for new applications</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemorySection;