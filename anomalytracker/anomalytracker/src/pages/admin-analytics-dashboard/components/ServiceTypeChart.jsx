import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const ServiceTypeChart = ({ data }) => {
  const [sortBy, setSortBy] = useState('total');

  const sortOptions = [
    { value: 'total', label: 'Total' },
    { value: 'resolved', label: 'Résolues' },
    { value: 'pending', label: 'En attente' }
  ];

  const sortedData = [...data]?.sort((a, b) => {
    if (sortBy === 'total') return b?.total - a?.total;
    if (sortBy === 'resolved') return b?.resolved - a?.resolved;
    return b?.pending - a?.pending;
  });

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevated">
          <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total:</span>
              <span className="text-sm font-medium text-primary">{data?.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Résolues:</span>
              <span className="text-sm font-medium text-success">{data?.resolved}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">En attente:</span>
              <span className="text-sm font-medium text-warning">{data?.pending}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Taux de résolution:</span>
              <span className="text-sm font-medium text-accent">
                {((data?.resolved / data?.total) * 100)?.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={18} className="text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Répartition par type de service</h3>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="px-3 py-1 text-sm bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                Trier par {option?.label}
              </option>
            ))}
          </select>
          <button className="p-2 hover:bg-muted rounded-lg transition-smooth">
            <Icon name="Download" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="horizontal"
            margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              type="number"
              stroke="#64748B"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              type="category"
              dataKey="name"
              stroke="#64748B"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              width={75}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="total" 
              fill="#2563EB"
              radius={[0, 4, 4, 0]}
              name="Total"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ServiceTypeChart;