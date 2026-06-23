import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CPUSection from './components/CPUSection';
import MemorySection from './components/MemorySection';
import DiskSection from './components/DiskSection';
import ProcessSection from './components/ProcessSection';
import NetworkSection from './components/NetworkSection';
import SystemSection from './components/SystemSection';
import Header from './components/Header';

const socket = io('http://localhost:5000');

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [systemData, setSystemData] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to backend');
      setConnectionStatus('connected');
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from backend');
      setConnectionStatus('disconnected');
    });

    socket.on('systemData', (data) => {
      setSystemData(data);
      setLastUpdate(new Date());
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('systemData');
    };
  }, []);

  const renderContent = () => {
    if (!systemData) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-task-accent mb-4"></div>
            <p className="text-xl">Loading system data...</p>
            <p className="text-gray-400">Status: {connectionStatus}</p>
          </div>
        </div>
      );
    }

    switch (activeSection) {
      case 'dashboard':
        return <Dashboard data={systemData} />;
      case 'cpu':
        return <CPUSection data={systemData.cpu} />;
      case 'memory':
        return <MemorySection data={systemData.memory} />;
      case 'disk':
        return <DiskSection data={systemData.disk} />;
      case 'processes':
        return <ProcessSection data={systemData.processes} />;
      case 'network':
        return <NetworkSection data={systemData.network} />;
      case 'system':
        return <SystemSection data={systemData.system} />;
      default:
        return <Dashboard data={systemData} />;
    }
  };

  return (
    <div className="flex h-screen bg-task-bg">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        connectionStatus={connectionStatus}
      />
      
      <div className="flex-1 flex flex-col">
        <Header 
          activeSection={activeSection}
          lastUpdate={lastUpdate}
          connectionStatus={connectionStatus}
        />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;