import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const RefreshControl = ({ 
  onRefresh, 
  autoRefreshInterval = 30,
  onIntervalChange,
  lastRefresh,
  className = '' 
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(true);
  const [countdown, setCountdown] = useState(autoRefreshInterval);

  const intervalOptions = [
    { value: 30, label: '30 secondes' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' },
    { value: 300, label: '5 minutes' },
    { value: 0, label: 'Désactivé' }
  ];

  useEffect(() => {
    let interval;
    
    if (autoRefreshEnabled && autoRefreshInterval > 0) {
      interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            handleRefresh();
            return autoRefreshInterval;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefreshEnabled, autoRefreshInterval]);

  useEffect(() => {
    setCountdown(autoRefreshInterval);
  }, [autoRefreshInterval]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setCountdown(autoRefreshInterval);
    
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleIntervalChange = (newInterval) => {
    onIntervalChange(newInterval);
    setAutoRefreshEnabled(newInterval > 0);
    setCountdown(newInterval);
  };

  const formatLastRefresh = (date) => {
    if (!date) return 'Jamais';
    
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return `Il y a ${diffInSeconds}s`;
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `Il y a ${diffInMinutes} min`;
    
    return date?.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatCountdown = (seconds) => {
    if (seconds <= 0) return '';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes > 0) {
      return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
    }
    
    return `${remainingSeconds}s`;
  };

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-4 ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Refresh Status */}
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            onClick={handleRefresh}
            disabled={isRefreshing}
            loading={isRefreshing}
          >
            Actualiser
          </Button>
          
          <div className="flex flex-col">
            <span className="text-sm text-text-primary">
              Dernière mise à jour: {formatLastRefresh(lastRefresh)}
            </span>
            {autoRefreshEnabled && autoRefreshInterval > 0 && (
              <span className="text-xs text-text-secondary">
                Prochaine dans: {formatCountdown(countdown)}
              </span>
            )}
          </div>
        </div>

        {/* Auto-refresh Controls */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">
              Actualisation auto:
            </span>
          </div>
          
          <div className="w-32">
            <Select
              options={intervalOptions}
              value={autoRefreshInterval}
              onChange={handleIntervalChange}
            />
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {autoRefreshEnabled && autoRefreshInterval > 0 && (
        <div className="mt-3">
          <div className="w-full bg-muted rounded-full h-1">
            <div 
              className="bg-primary h-1 rounded-full transition-all duration-1000 ease-linear"
              style={{ 
                width: `${((autoRefreshInterval - countdown) / autoRefreshInterval) * 100}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RefreshControl;