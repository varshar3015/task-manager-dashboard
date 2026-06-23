import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown, Activity, Cpu, MemoryStick, Play, Square } from 'lucide-react';

const ProcessSection = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('cpu'); // 'cpu', 'memory', 'name', 'pid'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc', 'desc'

  // Filter and sort processes - moved before conditional return
  const filteredAndSortedProcesses = useMemo(() => {
    if (!data || !data.processes) return [];
    
    let filtered = data.processes.filter(proc =>
      proc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proc.pid.toString().includes(searchTerm)
    );

    return filtered.sort((a, b) => {
      let valueA, valueB;
      
      switch (sortBy) {
        case 'cpu':
          valueA = a.cpu;
          valueB = b.cpu;
          break;
        case 'memory':
          valueA = a.memoryMB;
          valueB = b.memoryMB;
          break;
        case 'name':
          valueA = a.name.toLowerCase();
          valueB = b.name.toLowerCase();
          break;
        case 'pid':
          valueA = a.pid;
          valueB = b.pid;
          break;
        default:
          valueA = a.cpu;
          valueB = b.cpu;
      }

      if (sortOrder === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
  }, [data, searchTerm, sortBy, sortOrder]);

  if (!data || !data.processes) return null;

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const formatMemory = (mb) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${mb} MB`;
  };

  const getStatusColor = (state) => {
    switch (state?.toLowerCase()) {
      case 'running':
        return 'text-task-success bg-task-success';
      case 'sleeping':
        return 'text-blue-400 bg-blue-400';
      case 'stopped':
        return 'text-task-error bg-task-error';
      default:
        return 'text-gray-400 bg-gray-400';
    }
  };

  const SortButton = ({ column, children }) => (
    <button
      onClick={() => handleSort(column)}
      className="flex items-center space-x-1 text-left w-full hover:text-task-accent transition-colors"
    >
      <span>{children}</span>
      <ArrowUpDown className="h-4 w-4" />
      {sortBy === column && (
        <span className="text-task-accent">
          {sortOrder === 'asc' ? '↑' : '↓'}
        </span>
      )}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Process Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Total Processes</h3>
            <Activity className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-task-accent">{data.count}</div>
            <div className="text-sm text-gray-300">Active processes</div>
          </div>
        </div>

        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Running</h3>
            <Play className="h-6 w-6 text-task-success" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-task-success">{data.running}</div>
            <div className="text-sm text-gray-300">Currently active</div>
          </div>
        </div>

        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Sleeping</h3>
            <Square className="h-6 w-6 text-blue-400" />
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-400">{data.sleeping}</div>
            <div className="text-sm text-gray-300">Idle processes</div>
          </div>
        </div>

        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Top CPU User</h3>
            <Cpu className="h-6 w-6 text-task-warning" />
          </div>
          <div className="space-y-2">
            {data.processes[0] && (
              <>
                <div className="text-lg font-bold text-task-warning">{data.processes[0].cpu}%</div>
                <div className="text-sm text-gray-300 truncate">{data.processes[0].name}</div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Process Table */}
      <div className="task-card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Process List</h3>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search processes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="task-input pl-10 w-64"
            />
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 py-3 px-4 bg-task-bg rounded-t-lg border-b border-task-border text-sm font-medium text-gray-400">
          <div className="col-span-1">
            <SortButton column="pid">PID</SortButton>
          </div>
          <div className="col-span-4">
            <SortButton column="name">Process Name</SortButton>
          </div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">
            <SortButton column="cpu">
              <div className="flex items-center space-x-1">
                <Cpu className="h-4 w-4" />
                <span>CPU %</span>
              </div>
            </SortButton>
          </div>
          <div className="col-span-2">
            <SortButton column="memory">
              <div className="flex items-center space-x-1">
                <MemoryStick className="h-4 w-4" />
                <span>Memory</span>
              </div>
            </SortButton>
          </div>
          <div className="col-span-1">Actions</div>
        </div>

        {/* Process Rows */}
        <div className="max-h-96 overflow-y-auto">
          {filteredAndSortedProcesses.map((process, index) => (
            <div
              key={`${process.pid}-${index}`}
              className="grid grid-cols-12 gap-4 py-3 px-4 hover:bg-task-bg border-b border-task-border last:border-b-0 text-sm"
            >
              {/* PID */}
              <div className="col-span-1 font-mono text-gray-300">
                {process.pid}
              </div>

              {/* Process Name */}
              <div className="col-span-4">
                <div className="font-medium text-white truncate" title={process.name}>
                  {process.name}
                </div>
              </div>

              {/* Status */}
              <div className="col-span-2">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-opacity-20 ${getStatusColor(process.state)}`}>
                  <div className={`w-2 h-2 rounded-full mr-1 ${getStatusColor(process.state).split(' ')[1]}`}></div>
                  {process.state || 'Unknown'}
                </span>
              </div>

              {/* CPU Usage */}
              <div className="col-span-2">
                <div className="flex items-center space-x-2">
                  <span className={`font-medium ${process.cpu > 10 ? 'text-task-error' : process.cpu > 5 ? 'text-task-warning' : 'text-gray-300'}`}>
                    {process.cpu}%
                  </span>
                  <div className="flex-1 progress-bar">
                    <div 
                      className={`progress-fill ${process.cpu > 10 ? 'bg-task-error' : process.cpu > 5 ? 'bg-task-warning' : 'bg-task-accent'}`}
                      style={{ width: `${Math.min(process.cpu, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Memory Usage */}
              <div className="col-span-2">
                <span className="font-medium text-gray-300">
                  {formatMemory(process.memoryMB)}
                </span>
                {process.memory && (
                  <div className="text-xs text-gray-500">
                    {process.memory.toFixed(1)}%
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="col-span-1">
                <button
                  className="text-gray-400 hover:text-task-error transition-colors text-xs"
                  title="End Process (Demo - Not functional)"
                  disabled
                >
                  End
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Table Footer */}
        <div className="px-4 py-3 bg-task-bg rounded-b-lg border-t border-task-border text-sm text-gray-400">
          Showing {filteredAndSortedProcesses.length} of {data.processes.length} processes
          {searchTerm && (
            <span className="ml-2">
              (filtered by "{searchTerm}")
            </span>
          )}
        </div>
      </div>

      {/* Performance Impact Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top CPU Consumers */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Top CPU Consumers</h3>
          <div className="space-y-3">
            {data.processes.slice(0, 5).map((process, index) => (
              <div key={process.pid} className="flex items-center justify-between p-3 bg-task-bg rounded">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-task-accent bg-opacity-20 rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{process.name}</div>
                    <div className="text-xs text-gray-400">PID: {process.pid}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-task-accent">{process.cpu}%</div>
                  <div className="text-xs text-gray-400">{formatMemory(process.memoryMB)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Memory Consumers */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Top Memory Consumers</h3>
          <div className="space-y-3">
            {[...data.processes]
              .sort((a, b) => b.memoryMB - a.memoryMB)
              .slice(0, 5)
              .map((process, index) => (
                <div key={process.pid} className="flex items-center justify-between p-3 bg-task-bg rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-task-success bg-opacity-20 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{process.name}</div>
                      <div className="text-xs text-gray-400">PID: {process.pid}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-task-success">{formatMemory(process.memoryMB)}</div>
                    <div className="text-xs text-gray-400">{process.cpu}% CPU</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessSection;