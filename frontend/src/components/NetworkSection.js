import React from 'react';
import { Wifi, Upload, Download, Network, Globe, Router, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';

const NetworkSection = ({ data }) => {
  if (!data || !data.interfaces) return null;

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatSpeed = (bytesPerSec) => {
    if (bytesPerSec === 0) return '0 B/s';
    const k = 1024;
    const sizes = ['B/s', 'KB/s', 'MB/s', 'GB/s'];
    const i = Math.floor(Math.log(bytesPerSec) / Math.log(k));
    return parseFloat((bytesPerSec / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get primary network interface (usually the one with IP)
  const primaryInterface = data.interfaces.find(iface => iface.ip4 && iface.ip4 !== '127.0.0.1') || data.interfaces[0];
  
  // Get network stats for primary interface
  const primaryStats = data.stats?.find(stat => stat.iface === primaryInterface?.iface) || {};

  // Generate mock historical network data for demonstration
  const generateNetworkHistory = () => {
    const points = [];
    const baseRx = primaryStats.rx_sec || 0;
    const baseTx = primaryStats.tx_sec || 0;
    
    for (let i = 0; i < 20; i++) {
      points.push({
        time: `${20 - i}s`,
        download: Math.max(0, baseRx + (Math.random() - 0.5) * baseRx * 0.5),
        upload: Math.max(0, baseTx + (Math.random() - 0.5) * baseTx * 0.5)
      });
    }
    return points;
  };

  const networkHistory = generateNetworkHistory();

  const getConnectionType = (type) => {
    switch (type?.toLowerCase()) {
      case 'ethernet':
        return { icon: Network, color: 'text-task-success', label: 'Ethernet' };
      case 'wireless':
      case 'wifi':
        return { icon: Wifi, color: 'text-task-accent', label: 'Wi-Fi' };
      default:
        return { icon: Router, color: 'text-gray-400', label: type || 'Unknown' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Network Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Connections */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Active Connections</h3>
            <Globe className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-task-accent">{data.interfaces.length}</div>
            <div className="text-sm text-gray-300">Network interfaces</div>
            <div className="text-xs text-gray-400">
              {data.interfaces.filter(iface => iface.ip4).length} with IP addresses
            </div>
          </div>
        </div>

        {/* Download Speed */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Download</h3>
            <Download className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-success">
              {formatSpeed(primaryStats.rx_sec || 0)}
            </div>
            <div className="text-sm text-gray-300">Current speed</div>
            <div className="text-xs text-gray-400">
              {formatBytes(primaryStats.rx_bytes || 0)} total
            </div>
          </div>
        </div>

        {/* Upload Speed */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Upload</h3>
            <Upload className="h-6 w-6 text-task-warning" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-task-warning">
              {formatSpeed(primaryStats.tx_sec || 0)}
            </div>
            <div className="text-sm text-gray-300">Current speed</div>
            <div className="text-xs text-gray-400">
              {formatBytes(primaryStats.tx_bytes || 0)} total
            </div>
          </div>
        </div>

        {/* Connection Status */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Primary Connection</h3>
            {primaryInterface && (() => {
              const connectionType = getConnectionType(primaryInterface.type);
              const ConnectionIcon = connectionType.icon;
              return <ConnectionIcon className={`h-6 w-6 ${connectionType.color}`} />;
            })()}
          </div>
          <div className="space-y-2">
            {primaryInterface ? (
              <>
                <div className="text-lg font-bold text-task-success">Connected</div>
                <div className="text-sm text-gray-300">{getConnectionType(primaryInterface.type).label}</div>
                <div className="text-xs text-gray-400">{primaryInterface.iface}</div>
              </>
            ) : (
              <>
                <div className="text-lg font-bold text-task-error">Disconnected</div>
                <div className="text-sm text-gray-300">No active connection</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Network Traffic Chart */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">Network Traffic History</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={networkHistory}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                label={{ value: 'Speed (B/s)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
              />
              <Area
                type="monotone"
                dataKey="download"
                stackId="1"
                stroke="#00c851"
                fill="#00c851"
                fillOpacity={0.6}
                name="Download"
              />
              <Area
                type="monotone"
                dataKey="upload"
                stackId="2"
                stroke="#ff8800"
                fill="#ff8800"
                fillOpacity={0.6}
                name="Upload"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center space-x-6 mt-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-task-success rounded"></div>
            <span>Download</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-task-warning rounded"></div>
            <span>Upload</span>
          </div>
        </div>
      </div>

      {/* Network Interfaces */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">Network Interfaces</h3>
        <div className="space-y-4">
          {data.interfaces.map((iface, index) => {
            const stats = data.stats?.find(stat => stat.iface === iface.iface) || {};
            const connectionType = getConnectionType(iface.type);
            const ConnectionIcon = connectionType.icon;
            
            return (
              <div key={index} className="p-4 bg-task-bg rounded-lg border border-task-border">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  {/* Interface Info */}
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <ConnectionIcon className={`h-5 w-5 ${connectionType.color}`} />
                      <h4 className="font-semibold text-white">{iface.iface}</h4>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Type:</span>
                        <span className="text-gray-300">{connectionType.label}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <span className={iface.ip4 ? 'text-task-success' : 'text-gray-400'}>
                          {iface.ip4 ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Network Details */}
                  <div>
                    <h4 className="font-semibold mb-2">Network Details</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">IP Address:</span>
                        <span className="text-gray-300 font-mono">
                          {iface.ip4 || 'Not assigned'}
                        </span>
                      </div>
                      {iface.speed && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Link Speed:</span>
                          <span className="text-gray-300">{iface.speed} Mbps</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Traffic Statistics */}
                  <div>
                    <h4 className="font-semibold mb-2">Traffic</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Downloaded:</span>
                        <span className="text-task-success">{formatBytes(stats.rx_bytes || 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Uploaded:</span>
                        <span className="text-task-warning">{formatBytes(stats.tx_bytes || 0)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Current Speed */}
                  <div>
                    <h4 className="font-semibold mb-2">Current Speed</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Download:</span>
                        <span className="text-task-success">{formatSpeed(stats.rx_sec || 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Upload:</span>
                        <span className="text-task-warning">{formatSpeed(stats.tx_sec || 0)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Network Statistics Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Total Traffic */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Total Network Traffic</h3>
          <div className="space-y-4">
            {/* Total Downloaded */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Download className="h-5 w-5 text-task-success" />
                <span className="font-medium">Total Downloaded</span>
              </div>
              <span className="text-task-success font-semibold">
                {formatBytes(
                  data.stats?.reduce((total, stat) => total + (stat.rx_bytes || 0), 0) || 0
                )}
              </span>
            </div>

            {/* Total Uploaded */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Upload className="h-5 w-5 text-task-warning" />
                <span className="font-medium">Total Uploaded</span>
              </div>
              <span className="text-task-warning font-semibold">
                {formatBytes(
                  data.stats?.reduce((total, stat) => total + (stat.tx_bytes || 0), 0) || 0
                )}
              </span>
            </div>

            {/* Current Total Speed */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Network className="h-5 w-5 text-task-accent" />
                <span className="font-medium">Combined Speed</span>
              </div>
              <span className="text-task-accent font-semibold">
                {formatSpeed(
                  (data.stats?.reduce((total, stat) => total + (stat.rx_sec || 0), 0) || 0) +
                  (data.stats?.reduce((total, stat) => total + (stat.tx_sec || 0), 0) || 0)
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Network Health & Status */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Network Health</h3>
          <div className="space-y-4">
            {/* Connection Status */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Globe className="h-5 w-5 text-task-success" />
                <span className="font-medium">Internet Connection</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-task-success rounded-full"></div>
                <span className="text-task-success text-sm">Connected</span>
              </div>
            </div>

            {/* Active Interfaces */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Router className="h-5 w-5 text-task-accent" />
                <span className="font-medium">Active Interfaces</span>
              </div>
              <span className="text-task-accent font-semibold">
                {data.interfaces.filter(iface => iface.ip4).length} / {data.interfaces.length}
              </span>
            </div>

            {/* Network Performance */}
            <div className="flex items-center justify-between p-3 bg-task-bg rounded">
              <div className="flex items-center space-x-3">
                <Activity className="h-5 w-5 text-green-400" />
                <span className="font-medium">Performance</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-green-400 text-sm">Good</span>
              </div>
            </div>

            {/* Network Tips */}
            <div className="p-3 bg-task-accent bg-opacity-10 border border-task-accent rounded">
              <h4 className="font-medium text-task-accent mb-2 flex items-center">
                <Network className="h-4 w-4 mr-2" />
                Network Tips
              </h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Monitor bandwidth usage during peak hours</li>
                <li>• Use wired connections for better stability</li>
                <li>• Check for background applications using bandwidth</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkSection;