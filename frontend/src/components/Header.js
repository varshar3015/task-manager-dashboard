import React from 'react';
import { Activity, Wifi, WifiOff, Clock } from 'lucide-react';

const Header = ({ activeSection, lastUpdate, connectionStatus }) => {
  const formatTime = (date) => {
    if (!date) return 'Never';
    return date.toLocaleTimeString();
  };

  const getSectionTitle = (section) => {
    const titles = {
      dashboard: 'System Overview',
      cpu: 'CPU Monitor',
      memory: 'Memory Usage',
      disk: 'Disk Usage',
      processes: 'Process Manager',
      network: 'Network Monitor',
      system: 'System Information'
    };
    return titles[section] || 'Task Manager Dashboard';
  };

  return (
    <header className="bg-task-sidebar border-b border-task-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Activity className="h-6 w-6 text-task-accent" />
          <h1 className="text-xl font-semibold">{getSectionTitle(activeSection)}</h1>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <Clock className="h-4 w-4" />
            <span>Last Update: {formatTime(lastUpdate)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            {connectionStatus === 'connected' ? (
              <>
                <Wifi className="h-4 w-4 text-task-success" />
                <span className="text-sm text-task-success">Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="h-4 w-4 text-task-error" />
                <span className="text-sm text-task-error">Disconnected</span>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;