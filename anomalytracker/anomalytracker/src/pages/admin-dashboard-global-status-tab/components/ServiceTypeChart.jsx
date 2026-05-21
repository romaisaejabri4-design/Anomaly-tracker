
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const ServiceTypeChart = ({ data = [], className = '' }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const p = payload[0];
      return (
        <div className="bg-surface border border-enterprise rounded-lg p-3 shadow-enterprise-md">
          <p className="text-sm font-medium text-text-primary mb-1">{label}</p>
          <p className="text-sm text-text-secondary">{p?.value ?? 0} anomalies</p>
        </div>
      );
    }
    return null;
  };

  // Domaine X sécurisé (sinon si tout = 0, rien ne s’affiche)
  const max = Math.max(0, ...data.map(d => Number(d?.value) || 0));
  const xMax = Math.max(1, max); // mini 1 pour voir une grille/barre

  const isAllZero = data.length > 0 && data.every(d => (Number(d?.value) || 0) === 0);

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-6 shadow-enterprise ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Répartition par type de service</h3>
        <p className="text-sm text-text-secondary">Distribution des anomalies par catégorie de service</p>
      </div>

      <div className="h-80">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-text-secondary">
            Aucune donnée
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"                    // ✅ barres horizontales
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                type="number"                     // ✅ axe des valeurs
                domain={[0, xMax]}
                tick={{ fontSize: 12, fill: '#64748B' }}
                axisLine={{ stroke: '#E2E8F0' }}
                tickCount={5}
              />
              <YAxis
                type="category"                   // ✅ catégories = services
                dataKey="name"
                tick={{ fontSize: 12, fill: '#64748B' }}
                axisLine={{ stroke: '#E2E8F0' }}
                width={160}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="value"
                isAnimationActive={false}         // aide au debug
                barSize={18}
                radius={[0, 4, 4, 0]}
                fill="#2563EB"
                stroke="white"
                strokeWidth={1}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {isAllZero && (
        <div className="mt-3 text-xs text-text-secondary">
          Astuce : aucune anomalie enregistrée pour la période sélectionnée.
        </div>
      )}
    </div>
  );
};

export default ServiceTypeChart;
