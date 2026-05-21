import React from 'react';
import Icon from '../../../components/AppIcon';

const StatusBadge = ({ status, size = 'default' }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'waiting':
        return {
          label: 'En attente',
          icon: 'Clock',
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          borderColor: 'border-warning/20'
        };
      case 'in-progress':
        return {
          label: 'En cours',
          icon: 'Play',
          bgColor: 'bg-accent/10',
          textColor: 'text-accent',
          borderColor: 'border-accent/20'
        };
      case 'resolved':
        return {
          label: 'Résolu',
          icon: 'CheckCircle',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          borderColor: 'border-success/20'
        };
      case 'unresolved':
        return {
          label: 'Non résolu',
          icon: 'XCircle',
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          borderColor: 'border-error/20'
        };
      default:
        return {
          label: 'Inconnu',
          icon: 'HelpCircle',
          bgColor: 'bg-muted',
          textColor: 'text-muted-foreground',
          borderColor: 'border-border'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <span className={`
      inline-flex items-center space-x-1.5 rounded-full border font-medium
      ${sizeClasses}
      ${config?.bgColor}
      ${config?.textColor}
      ${config?.borderColor}
    `}>
      <Icon name={config?.icon} size={iconSize} />
      <span>{config?.label}</span>
    </span>
  );
};

export default StatusBadge;