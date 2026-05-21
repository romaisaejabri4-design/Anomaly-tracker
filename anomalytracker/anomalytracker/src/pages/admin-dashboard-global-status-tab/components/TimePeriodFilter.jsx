import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const TimePeriodFilter = ({
  selectedPeriod = 'all',
  onPeriodChange = () => {},
  customStart = '',
  customEnd = '',
  onCustomChange = () => {},
  onApplyCustom = () => {},
  className = ''
}) => {
  const periods = [
    { value: 'all', label: 'Toutes', icon: 'Infinity' },
    { value: '7', label: '7 jours', icon: 'Calendar' },
    { value: '30', label: '30 jours', icon: 'Calendar' },
    { value: '90', label: '90 jours', icon: 'Calendar' },
    { value: 'custom', label: 'Personnalisé', icon: 'CalendarRange' }
  ];

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-4 shadow-enterprise ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={16} className="text-text-secondary" />
          <span className="text-sm font-medium text-text-primary">
            Période d'analyse
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {periods.map((period) => (
            <Button
              key={period.value}
              variant={selectedPeriod === period.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => onPeriodChange(period.value)}
              iconName={period.icon}
              iconPosition="left"
              className="text-xs"
            >
              {period.label}
            </Button>
          ))}
        </div>
      </div>

      {selectedPeriod === 'custom' && (
        <div className="mt-4 pt-4 border-t border-enterprise">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Date de début</label>
              <input
                type="date"
                className="w-full px-3 py-2 text-sm border border-enterprise rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                value={customStart || ''}
                onChange={(e) => onCustomChange({ start: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Date de fin</label>
              <input
                type="date"
                className="w-full px-3 py-2 text-sm border border-enterprise rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                value={customEnd || ''}
                onChange={(e) => onCustomChange({ end: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-3 flex justify-end">
            <Button variant="default" size="sm" onClick={onApplyCustom}>
              Appliquer
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimePeriodFilter;
