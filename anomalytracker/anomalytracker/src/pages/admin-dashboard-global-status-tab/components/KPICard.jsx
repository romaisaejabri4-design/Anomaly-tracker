import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({
  title,
  value,
  icon,
  color = 'primary',
  className = ''
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'success':
        return 'bg-success/10 text-success border-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'error':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  const formatValue = (v) => {
    if (v === null || v === undefined) return '—';
    const n = Number(v);
    return Number.isNaN(n) ? String(v) : n.toLocaleString('fr-FR');
  };

  return (
    <div
      className={`bg-surface border border-enterprise rounded-lg p-5 shadow-enterprise transition-enterprise hover:shadow-enterprise-md ${className}`}
      role="figure"
      aria-label={`${title}: ${formatValue(value)}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-wide text-text-secondary font-medium">
            {title}
          </span>
          <span className="mt-1 text-3xl font-bold leading-none text-text-primary">
            {formatValue(value)}
          </span>
        </div>

        <div className={`flex items-center justify-center w-12 h-12 rounded-lg border ${getColorClasses()}`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  );
};

export default KPICard;
