import React from 'react';
import { Cpu, Thermometer, Zap, Layers } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';

const CPUSection = ({ data }) => {
  if (!data) return null;

  // Generate mock historical data for demonstration
  const generateHistoricalData = () => {
    const points = [];
    for (let i = 0; i < 20; i++) {
      points.push({
        time: `${20 - i}s ago`,
        usage: Math.max(0, data.usage + (Math.random() - 0.5) * 20)
      });
    }
    return points;
  };

  const historicalData = generateHistoricalData();

  const getUsageColor = (usage) => {
    if (usage < 30) return 'text-task-success';
    if (usage < 70) return 'text-task-warning';
    return 'text-task-error';
  };

  const getUsageColorHex = (usage) => {
    if (usage < 30) return '#00c851';
    if (usage < 70) return '#ff8800';
    return '#ff4444';
  };

  return (
    <div className="space-y-6">
      {/* CPU Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Current Usage */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Current Usage</h3>
            <Cpu className="h-6 w-6 text-task-accent" />
          </div>
          <div className="space-y-3">
            <div className={`text-4xl font-bold ${getUsageColor(data.usage)}`}>
              {data.usage}%
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${data.usage}%`,
                  backgroundColor: getUsageColorHex(data.usage)
                }}
              ></div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${data.usage < 50 ? 'bg-task-success' : data.usage < 80 ? 'bg-task-warning' : 'bg-task-error'}`}></div>
              <span className="text-sm text-gray-400">
                {data.usage < 50 ? 'Normal' : data.usage < 80 ? 'High' : 'Critical'}
              </span>
            </div>
          </div>
        </div>

        {/* Processor Info */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Processor</h3>
            <Zap className="h-6 w-6 text-yellow-400" />
          </div>
          <div className="space-y-2">
            <div className="text-lg font-semibold text-yellow-400">{data.brand}</div>
            <div className="text-sm text-gray-300">{data.manufacturer}</div>
            <div className="text-xs text-gray-400">Current Speed: {data.speed} GHz</div>
          </div>
        </div>

        {/* Core Information */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Cores</h3>
            <Layers className="h-6 w-6 text-purple-400" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-purple-400">{data.cores}</div>
            <div className="text-sm text-gray-300">Total Cores</div>
            <div className="text-xs text-gray-400">Physical: {data.physicalCores}</div>
          </div>
        </div>

        {/* Temperature */}
        <div className="task-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Temperature</h3>
            <Thermometer className="h-6 w-6 text-red-400" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-red-400">
              {data.temperature ? `${data.temperature}°C` : 'N/A'}
            </div>
            <div className="text-sm text-gray-300">CPU Temp</div>
            {data.temperature && (
              <div className="progress-bar">
                <div 
                  className="progress-fill bg-red-400" 
                  style={{ width: `${Math.min(data.temperature, 100)}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CPU Usage History Chart */}
      <div className="task-card">
        <h3 className="text-lg font-semibold mb-4">CPU Usage History</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historicalData}>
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
              <Area
                type="monotone"
                dataKey="usage"
                stroke={getUsageColorHex(data.usage)}
                fill={getUsageColorHex(data.usage)}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed CPU Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Technical Specifications */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Technical Specifications</h3>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-task-border">
              <span className="text-gray-400">Manufacturer:</span>
              <span className="font-medium">{data.manufacturer}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-task-border">
              <span className="text-gray-400">Brand:</span>
              <span className="font-medium">{data.brand}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-task-border">
              <span className="text-gray-400">Total Cores:</span>
              <span className="font-medium">{data.cores}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-task-border">
              <span className="text-gray-400">Physical Cores:</span>
              <span className="font-medium">{data.physicalCores}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-task-border">
              <span className="text-gray-400">Current Speed:</span>
              <span className="font-medium">{data.speed} GHz</span>
            </div>
            {data.temperature && (
              <div className="flex justify-between py-2">
                <span className="text-gray-400">Temperature:</span>
                <span className={`font-medium ${data.temperature > 70 ? 'text-task-error' : 'text-task-success'}`}>
                  {data.temperature}°C
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="task-card">
          <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            {/* Usage Level Indicator */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Usage Level</span>
                <span className={`font-medium ${getUsageColor(data.usage)}`}>
                  {data.usage < 30 ? 'Low' : data.usage < 70 ? 'Medium' : 'High'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className={`text-center py-2 rounded ${data.usage < 30 ? 'bg-task-success bg-opacity-20 text-task-success' : 'bg-task-border text-gray-400'}`}>
                  Low (0-30%)
                </div>
                <div className={`text-center py-2 rounded ${data.usage >= 30 && data.usage < 70 ? 'bg-task-warning bg-opacity-20 text-task-warning' : 'bg-task-border text-gray-400'}`}>
                  Medium (30-70%)
                </div>
                <div className={`text-center py-2 rounded ${data.usage >= 70 ? 'bg-task-error bg-opacity-20 text-task-error' : 'bg-task-border text-gray-400'}`}>
                  High (70%+)
                </div>
              </div>
            </div>

            {/* Core Utilization Simulation */}
            <div>
              <span className="text-gray-400 block mb-2">Core Utilization (Simulated)</span>
              <div className="space-y-2">
                {Array.from({ length: Math.min(data.physicalCores, 8) }, (_, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <span className="text-xs w-12">Core {i + 1}</span>
                    <div className="progress-bar flex-1">
                      <div 
                        className="progress-fill bg-task-accent" 
                        style={{ width: `${Math.max(0, data.usage + (Math.random() - 0.5) * 30)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CPUSection;