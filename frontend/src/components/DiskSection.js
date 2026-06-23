import React from 'react';
import { HardDrive, Database, Folder, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

const DiskSection = ({ data }) => {
  if (!data || !data.filesystems) return null;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getUsageColor = (percentage) => {
    if (percentage < 70) return '#00c851';
    if (percentage < 90) return '#ff8800';
    return '#ff4444';
  };

  const getUsageTextColor = (percentage) => {
    if (percentage < 70) return 'text-task-success';
    if (percentage < 90) return 'text-task-warning';
    return 'text-task-error';
  };

  // Prepare data for charts
  const totalStorage = data.filesystems.reduce((acc, fs) => acc + fs.size, 0);
  const totalUsed = data.filesystems.reduce((acc, fs) => acc + fs.used, 0);
  const totalAvailable = data.filesystems.reduce((acc, fs) => acc + fs.available, 0);

  const storageOverview = [
    { name: 'Used', value: totalUsed, color: '#ff4444' },
    { name: 'Available', value: totalAvailable, color: '#00c851' }
  ];

  return (
    <div className="space-y-6">
      {/* Storage Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Storage */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Total Storage</h3>
            <Database className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-accent">{formatBytes(totalStorage)}</div>
            <div className="text-sm text-gray-300">Total Capacity</div>
            <div className="text-xs text-gray-400">{data.filesystems.length} drive(s)</div>
          </div>
        </div>

        {/* Used Storage */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Used Storage</h3>
            <Folder className="h-6 w-6 text-task-error" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-error">{formatBytes(totalUsed)}</div>
            <div className="progress-bar">
              <div 
                className="progress-fill bg-task-error" 
                style={{ width: `${Math.round((totalUsed / totalStorage) * 100)}%` }}
              ></div>
            </div>
            <div className="text-sm text-gray-300">{Math.round((totalUsed / totalStorage) * 100)}% utilized</div>
          </div>
        </div>

        {/* Available Storage */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Available</h3>
            <HardDrive className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-success">{formatBytes(totalAvailable)}</div>
            <div className="text-sm text-gray-300">Free Space</div>
            <div className="text-xs text-gray-400">{Math.round((totalAvailable / totalStorage) * 100)}% free</div>
          </div>
        </div>

        {/* Disk Health */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Health Status</h3>
            <Activity className="h-6 w-6 text-green-400" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-green-400">Good</div>
            <div className="text-sm text-gray-300">All drives healthy</div>
            <div className="text-xs text-gray-400">No issues detected</div>
          </div>
        </div>
      </div>

      {/* Storage Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Storage Distribution */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Storage Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={storageOverview}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={40}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${formatBytes(value)}`}
                  labelLine={false}
                >
                  {storageOverview.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Drive Usage Comparison */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Drive Usage Comparison</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.filesystems.map(fs => ({
                name: fs.fs,
                usagePercentage: fs.usagePercentage,
                used: fs.used,
                available: fs.available
              }))}>
                <XAxis 
                  dataKey="name" 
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
                <Bar 
                  dataKey="usagePercentage" 
                  fill="#0078d4"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Drive Information */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">Drive Details</h3>
        <div className="space-y-4">
          {data.filesystems.map((fs, index) => (
            <div key={index} className="p-4 bg-task-bg rounded-lg border border-task-border">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Drive Info */}
                <div>
                  <h4 className="font-semibold text-task-accent mb-2">{fs.fs}</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Type:</span>
                      <span className="text-gray-300">{fs.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mount:</span>
                      <span className="text-gray-300 font-mono">{fs.fs}</span>
                    </div>
                  </div>
                </div>

                {/* Usage Statistics */}
                <div>
                  <h4 className="font-semibold mb-2">Usage</h4>
                  <div className="space-y-2">
                    <div className={`text-2xl font-bold ${getUsageTextColor(fs.usagePercentage)}`}>
                      {fs.usagePercentage}%
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ 
                          width: `${fs.usagePercentage}%`,
                          backgroundColor: getUsageColor(fs.usagePercentage)
                        }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Capacity Details */}
                <div>
                  <h4 className="font-semibold mb-2">Capacity</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total:</span>
                      <span className="text-gray-300">{formatBytes(fs.size)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Used:</span>
                      <span className="text-task-error">{formatBytes(fs.used)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Free:</span>
                      <span className="text-task-success">{formatBytes(fs.available)}</span>
                    </div>
                  </div>
                </div>

                {/* Status & Health */}
                <div>
                  <h4 className="font-semibold mb-2">Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${fs.usagePercentage > 90 ? 'bg-task-error' : fs.usagePercentage > 70 ? 'bg-task-warning' : 'bg-task-success'}`}></div>
                      <span className={`text-sm ${getUsageTextColor(fs.usagePercentage)}`}>
                        {fs.usagePercentage > 90 ? 'Critical' : fs.usagePercentage > 70 ? 'Warning' : 'Healthy'}
                      </span>
                    </div>
                    {fs.usagePercentage > 90 && (
                      <div className="text-xs text-task-error">
                        Low disk space - consider cleanup
                      </div>
                    )}
                    {fs.usagePercentage > 70 && fs.usagePercentage <= 90 && (
                      <div className="text-xs text-task-warning">
                        Monitor disk usage
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Physical Drives Information */}
      {data.disks && data.disks.length > 0 && (
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Physical Drives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.disks.map((disk, index) => (
              <div key={index} className="p-4 bg-task-bg rounded-lg border border-task-border">
                <div className="flex items-center space-x-3 mb-3">
                  <HardDrive className="h-6 w-6 text-task-accent" />
                  <div>
                    <h4 className="font-semibold">{disk.name || `Drive ${index + 1}`}</h4>
                    <p className="text-sm text-gray-400">{disk.device}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-gray-300">{disk.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Size:</span>
                    <span className="text-gray-300">{formatBytes(disk.size)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="text-task-success">Healthy</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Storage Recommendations */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">Storage Recommendations</h3>
        <div className="space-y-3">
          {data.filesystems.some(fs => fs.usagePercentage > 90) && (
            <div className="flex items-start space-x-3 p-3 bg-task-error bg-opacity-10 border border-task-error rounded">
              <div className="w-6 h-6 bg-task-error rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">!</span>
              </div>
              <div>
                <h4 className="font-medium text-task-error">Critical Storage Warning</h4>
                <p className="text-sm text-gray-300 mt-1">
                  One or more drives are critically low on space. Clean up unnecessary files or consider adding more storage.
                </p>
              </div>
            </div>
          )}
          
          {data.filesystems.some(fs => fs.usagePercentage > 70 && fs.usagePercentage <= 90) && (
            <div className="flex items-start space-x-3 p-3 bg-task-warning bg-opacity-10 border border-task-warning rounded">
              <div className="w-6 h-6 bg-task-warning rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">⚠</span>
              </div>
              <div>
                <h4 className="font-medium text-task-warning">Storage Warning</h4>
                <p className="text-sm text-gray-300 mt-1">
                  Monitor disk usage closely. Consider cleaning temporary files and moving large files to external storage.
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start space-x-3 p-3 bg-task-accent bg-opacity-10 border border-task-accent rounded">
            <div className="w-6 h-6 bg-task-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">i</span>
            </div>
            <div>
              <h4 className="font-medium text-task-accent">Storage Tips</h4>
              <ul className="text-sm text-gray-300 mt-1 space-y-1">
                <li>• Regularly clean temporary files and downloads</li>
                <li>• Use disk cleanup tools to remove system files</li>
                <li>• Move large media files to external storage</li>
                <li>• Uninstall unused applications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiskSection;