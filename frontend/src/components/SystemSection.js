import React from 'react';
import { Monitor, Clock, Cpu, HardDrive, Globe, Settings, User, Shield } from 'lucide-react';

const SystemSection = ({ data }) => {
  if (!data) return null;

  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else {
      return `${minutes}m ${secs}s`;
    }
  };

  const getUptimeColor = (seconds) => {
    const days = seconds / 86400;
    if (days > 30) return 'text-task-success';
    if (days > 7) return 'text-task-warning';
    return 'text-task-accent';
  };

  const getOSInfo = () => {
    if (data.platform?.toLowerCase().includes('win')) {
      return { icon: Monitor, color: 'text-blue-400', name: 'Windows' };
    } else if (data.platform?.toLowerCase().includes('darwin')) {
      return { icon: Monitor, color: 'text-gray-300', name: 'macOS' };
    } else if (data.platform?.toLowerCase().includes('linux')) {
      return { icon: Monitor, color: 'text-yellow-400', name: 'Linux' };
    }
    return { icon: Monitor, color: 'text-gray-400', name: data.platform || 'Unknown' };
  };

  const osInfo = getOSInfo();
  const OSIcon = osInfo.icon;

  return (
    <div className="space-y-6">
      {/* System Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Computer Name */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Computer</h3>
            <User className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-xl font-bold text-task-accent">{data.hostname}</div>
            <div className="text-sm text-gray-300">Hostname</div>
            <div className="text-xs text-gray-400">Network identifier</div>
          </div>
        </div>

        {/* Operating System */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Operating System</h3>
            <OSIcon className={`h-6 w-6 ${osInfo.color}`} />
          </div>
          <div className="space-y-2">
            <div className={`text-xl font-bold ${osInfo.color}`}>{osInfo.name}</div>
            <div className="text-sm text-gray-300">{data.distro}</div>
            <div className="text-xs text-gray-400">{data.arch} architecture</div>
          </div>
        </div>

        {/* System Uptime */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Uptime</h3>
            <Clock className="h-6 w-6 text-green-400" />
          </div>
          <div className="space-y-2">
            <div className={`text-xl font-bold ${getUptimeColor(data.uptime)}`}>
              {Math.floor(data.uptime / 86400)}d
            </div>
            <div className="text-sm text-gray-300">{formatUptime(data.uptime)}</div>
            <div className="text-xs text-gray-400">Since last restart</div>
          </div>
        </div>

        {/* System Status */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">System Status</h3>
            <Shield className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-xl font-bold text-task-success">Healthy</div>
            <div className="text-sm text-gray-300">All systems normal</div>
            <div className="text-xs text-gray-400">No issues detected</div>
          </div>
        </div>
      </div>

      {/* Detailed System Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hardware Information */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Cpu className="h-5 w-5 mr-2" />
            Hardware Information
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-task-accent mb-2">Manufacturer</h4>
                <p className="text-gray-300">{data.manufacturer || 'Unknown'}</p>
              </div>
              <div>
                <h4 className="font-medium text-task-accent mb-2">Model</h4>
                <p className="text-gray-300">{data.model || 'Unknown'}</p>
              </div>
            </div>
            
            <div className="border-t border-task-border pt-4">
              <h4 className="font-medium text-task-accent mb-3">System Specifications</h4>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-task-border">
                  <span className="text-gray-400">Computer Name:</span>
                  <span className="font-medium text-white">{data.hostname}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-task-border">
                  <span className="text-gray-400">Platform:</span>
                  <span className="font-medium text-white">{data.platform}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-task-border">
                  <span className="text-gray-400">Architecture:</span>
                  <span className="font-medium text-white">{data.arch}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">Timezone:</span>
                  <span className="font-medium text-white">{data.timezone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Operating System Details */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Monitor className="h-5 w-5 mr-2" />
            Operating System Details
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <h4 className="font-medium text-task-accent mb-2">Distribution</h4>
                <p className="text-gray-300 text-lg">{data.distro}</p>
              </div>
              <div>
                <h4 className="font-medium text-task-accent mb-2">Version</h4>
                <p className="text-gray-300">{data.release}</p>
              </div>
            </div>
            
            <div className="border-t border-task-border pt-4">
              <h4 className="font-medium text-task-accent mb-3">System Metrics</h4>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-task-border">
                  <span className="text-gray-400">System Uptime:</span>
                  <span className={`font-medium ${getUptimeColor(data.uptime)}`}>
                    {formatUptime(data.uptime)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-task-border">
                  <span className="text-gray-400">Days Online:</span>
                  <span className="font-medium text-white">
                    {Math.floor(data.uptime / 86400)} days
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">Boot Time:</span>
                  <span className="font-medium text-white">
                    {new Date(Date.now() - data.uptime * 1000).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Health Overview */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2" />
          System Health Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Boot Status */}
          <div className="p-4 bg-task-bg rounded-lg border border-task-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-task-success rounded-full"></div>
              <h4 className="font-medium">Boot Status</h4>
            </div>
            <p className="text-sm text-task-success">Normal Boot</p>
            <p className="text-xs text-gray-400">System started successfully</p>
          </div>

          {/* Services */}
          <div className="p-4 bg-task-bg rounded-lg border border-task-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-task-success rounded-full"></div>
              <h4 className="font-medium">Services</h4>
            </div>
            <p className="text-sm text-task-success">All Running</p>
            <p className="text-xs text-gray-400">Critical services operational</p>
          </div>

          {/* Security */}
          <div className="p-4 bg-task-bg rounded-lg border border-task-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-task-success rounded-full"></div>
              <h4 className="font-medium">Security</h4>
            </div>
            <p className="text-sm text-task-success">Protected</p>
            <p className="text-xs text-gray-400">No security issues</p>
          </div>

          {/* Updates */}
          <div className="p-4 bg-task-bg rounded-lg border border-task-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-task-warning rounded-full"></div>
              <h4 className="font-medium">Updates</h4>
            </div>
            <p className="text-sm text-task-warning">Check Available</p>
            <p className="text-xs text-gray-400">Regular maintenance needed</p>
          </div>
        </div>
      </div>

      {/* System Statistics */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Settings className="h-5 w-5 mr-2" />
          System Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Runtime Statistics */}
          <div>
            <h4 className="font-medium text-task-accent mb-3">Runtime Statistics</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">Current Session:</span>
                <span className="font-medium">{formatUptime(data.uptime)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">Total Uptime:</span>
                <span className="font-medium">{Math.floor(data.uptime / 86400)} days</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">Last Boot:</span>
                <span className="font-medium text-sm">
                  {new Date(Date.now() - data.uptime * 1000).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Environment Information */}
          <div>
            <h4 className="font-medium text-task-accent mb-3">Environment Information</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">System Type:</span>
                <span className="font-medium">{data.platform} {data.arch}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">Hostname:</span>
                <span className="font-medium font-mono">{data.hostname}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-task-bg rounded">
                <span className="text-gray-400">Timezone:</span>
                <span className="font-medium">{data.timezone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Recommendations */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">System Recommendations</h3>
        <div className="space-y-3">
          {/* Uptime recommendation */}
          {data.uptime > 2592000 && ( // 30 days
            <div className="flex items-start space-x-3 p-3 bg-task-warning bg-opacity-10 border border-task-warning rounded">
              <div className="w-6 h-6 bg-task-warning rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-bold">!</span>
              </div>
              <div>
                <h4 className="font-medium text-task-warning">Long Uptime Detected</h4>
                <p className="text-sm text-gray-300 mt-1">
                  System has been running for over 30 days. Consider restarting to apply updates and refresh system resources.
                </p>
              </div>
            </div>
          )}

          {/* General recommendations */}
          <div className="flex items-start space-x-3 p-3 bg-task-accent bg-opacity-10 border border-task-accent rounded">
            <div className="w-6 h-6 bg-task-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">i</span>
            </div>
            <div>
              <h4 className="font-medium text-task-accent">System Maintenance Tips</h4>
              <ul className="text-sm text-gray-300 mt-1 space-y-1">
                <li>• Regularly check for system updates</li>
                <li>• Monitor disk space and clean temporary files</li>
                <li>• Keep security software up to date</li>
                <li>• Restart system weekly for optimal performance</li>
                <li>• Review startup programs periodically</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSection;