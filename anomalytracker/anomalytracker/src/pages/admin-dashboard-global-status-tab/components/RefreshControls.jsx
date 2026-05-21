import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RefreshControls = ({ 
  onRefresh = () => {}, 
  autoRefreshInterval = 30,
  className = '' 
}) => {
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [countdown, setCountdown] = useState(autoRefreshInterval);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    let interval;
    
    if (autoRefresh) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            handleRefresh();
            return autoRefreshInterval;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCountdown(autoRefreshInterval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, autoRefreshInterval]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleAutoRefreshToggle = () => {
    setAutoRefresh(!autoRefresh);
    setCountdown(autoRefreshInterval);
  };

  return (
    <div className={`flex items-center justify-between bg-surface border border-enterprise rounded-lg p-4 shadow-enterprise ${className}`}>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Icon name="RefreshCw" size={16} className="text-text-secondary" />
          <span className="text-sm font-medium text-text-primary">
            Actualisation automatique
          </span>
        </div>
        
        <button
          onClick={handleAutoRefreshToggle}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors
            ${autoRefresh ? 'bg-primary' : 'bg-muted'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${autoRefresh ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
        
        {autoRefresh && (
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Clock" size={14} />
            <span>Prochaine actualisation dans {countdown}s</span>
          </div>
        )}
      </div>
      
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          loading={isRefreshing}
          iconName="RefreshCw"
          iconPosition="left"
          disabled={isRefreshing}
        >
          Actualiser maintenant
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Exporter PDF
        </Button>
      </div>
    </div>
  );
};

export default RefreshControls;