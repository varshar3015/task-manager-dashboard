import React from 'react';
import { 
  Activity, 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  List, 
  Wifi, 
  Monitor,
  Circle
} from 'lucide-react';

const Sidebar = ({ activeSection, setActiveSection, connectionStatus }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: Activity },
    { id: 'cpu', label: 'CPU', icon: Cpu },
    { id: 'memory', label: 'Memory', icon: MemoryStick },
    { id: 'disk', label: 'Storage', icon: HardDrive },
    { id: 'processes', label: 'Processes', icon: List },
    { id: 'network', label: 'Network', icon: Wifi },
    { id: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className="w-64 bg-task-sidebar border-r border-task-border flex flex-col">
      {/* Logo/Title */}
      <div className="p-6 border-b border-task-border">
        <div className="flex items-center space-x-3">
          <Activity className="h-8 w-8 text-task-accent" />
          <div>
            <h2 className="text-lg font-bold text-white">Task Manager</h2>
            <p className="text-xs text-gray-400">System Monitor</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveSection(item.id)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all
                    ${isActive 
                      ? 'bg-task-accent text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-task-card hover:text-white'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Connection Status */}
      <div className="p-4 border-t border-task-border">
        <div className="flex items-center space-x-2 text-sm">
          <Circle 
            className={`h-3 w-3 ${
              connectionStatus === 'connected' ? 'text-task-success fill-current' : 'text-task-error fill-current'
            }`} 
          />
          <span className="text-gray-400">
            {connectionStatus === 'connected' ? 'Real-time updates' : 'Connection lost'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;