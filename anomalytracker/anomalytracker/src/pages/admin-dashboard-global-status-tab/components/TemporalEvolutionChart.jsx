import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TemporalEvolutionChart = ({ data, className = '' }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-enterprise rounded-lg p-3 shadow-enterprise-md">
          <p className="text-sm font-medium text-text-primary mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry?.color }} />
                <span className="text-sm text-text-secondary">{entry?.name}</span>
              </div>
              <span className="text-sm font-medium text-text-primary">{entry?.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-6 shadow-enterprise ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Évolution temporelle</h3>
        <p className="text-sm text-text-secondary">Tendances des anomalies au fil du temps</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorInProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorUnresolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={{ stroke: '#E2E8F0' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={{ stroke: '#E2E8F0' }} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="resolved"   name="Résolu"    stackId="1" stroke="#10B981" fillOpacity={1} fill="url(#colorResolved)" />
            <Area type="monotone" dataKey="inProgress" name="En cours"   stackId="1" stroke="#F59E0B" fillOpacity={1} fill="url(#colorInProgress)" />
            <Area type="monotone" dataKey="unresolved" name="Non résolu" stackId="1" stroke="#EF4444" fillOpacity={1} fill="url(#colorUnresolved)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemporalEvolutionChart;
