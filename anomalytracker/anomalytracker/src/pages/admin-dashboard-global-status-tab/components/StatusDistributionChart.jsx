import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const StatusDistributionChart = ({ data, className = '' }) => {
  const COLORS = {
    'Résolu': '#10B981',
    'En cours': '#F59E0B', 
    'Non résolu': '#EF4444',
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0];
      return (
        <div className="bg-surface border border-enterprise rounded-lg p-3 shadow-enterprise-md">
          <p className="text-sm font-medium text-text-primary">
            {data?.name}
          </p>
          <p className="text-sm text-text-secondary">
            {data?.value} anomalies ({((data?.value / data?.payload?.total) * 100)?.toFixed(1)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload?.map((entry, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry?.color }}
            />
            <span className="text-sm text-text-secondary">
              {entry?.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-6 shadow-enterprise ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Répartition par statut
        </h3>
        <p className="text-sm text-text-secondary">
          Distribution des anomalies par état de résolution
        </p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {data?.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS?.[entry?.name]} 
                  stroke="white"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusDistributionChart;