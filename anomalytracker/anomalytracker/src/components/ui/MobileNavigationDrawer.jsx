import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const MobileNavigationDrawer = ({ 
  isOpen = false, 
  onClose = () => {},
  user = { role: 'technician' },
  className = '' 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  // Close drawer on route change
  useEffect(() => {
    onClose();
  }, [location?.pathname, onClose]);

  // Close drawer on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e?.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const technicianFilters = [
    { id: 'all', label: 'All Anomalies', icon: 'List', count: 24 },
    { id: 'pending', label: 'Pending Review', icon: 'Clock', count: 8 },
    { id: 'in-progress', label: 'In Progress', icon: 'Play', count: 12 },
    { id: 'resolved', label: 'Resolved', icon: 'CheckCircle', count: 4 }
  ];

  const quickActions = [
    { id: 'scan', label: 'Quick Scan', icon: 'Scan', color: 'primary' },
    { id: 'report', label: 'New Report', icon: 'FileText', color: 'accent' },
    { id: 'sync', label: 'Sync Data', icon: 'RefreshCw', color: 'secondary' }
  ];

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    // Emit filter change event or call parent handler
    onClose();
  };

  const handleQuickAction = (actionId) => {
    // Handle quick action logic
    console.log(`Quick action: ${actionId}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[1020] bg-black/50 transition-opacity duration-200"
        onClick={onClose}
      />
      {/* Drawer */}
      <div className={`
        fixed left-0 top-0 bottom-0 z-[1021] w-80 max-w-[85vw] bg-surface shadow-enterprise-lg transform transition-transform duration-200 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-enterprise">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Icon name="Activity" size={18} color="white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">
                Navigation
              </h2>
              <p className="text-xs text-text-secondary capitalize">
                {user?.role} Dashboard
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <Icon name="X" size={18} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Quick Actions */}
          <div className="p-4 border-b border-enterprise">
            <h3 className="text-sm font-medium text-text-primary mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions?.map((action) => (
                <Button
                  key={action?.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action?.id)}
                  className="w-full justify-start"
                  iconName={action?.icon}
                  iconPosition="left"
                >
                  {action?.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Filters (for technician role) */}
          {user?.role === 'technician' && (
            <div className="p-4 border-b border-enterprise">
              <h3 className="text-sm font-medium text-text-primary mb-3">
                Filter Anomalies
              </h3>
              <div className="space-y-1">
                {technicianFilters?.map((filter) => (
                  <button
                    key={filter?.id}
                    onClick={() => handleFilterChange(filter?.id)}
                    className={`
                      w-full flex items-center justify-between p-3 rounded-lg text-sm transition-enterprise
                      ${activeFilter === filter?.id 
                        ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-primary hover:bg-muted'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon 
                        name={filter?.icon} 
                        size={16} 
                        className={activeFilter === filter?.id ? 'text-primary' : 'text-text-secondary'} 
                      />
                      <span className="font-medium">{filter?.label}</span>
                    </div>
                    <span className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${activeFilter === filter?.id 
                        ? 'bg-primary text-white' :'bg-muted text-text-secondary'
                      }
                    `}>
                      {filter?.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Settings & Support */}
          <div className="p-4">
            <h3 className="text-sm font-medium text-text-primary mb-3">
              Settings & Support
            </h3>
            <div className="space-y-1">
              <button className="w-full flex items-center space-x-3 p-3 text-sm text-text-primary hover:bg-muted rounded-lg transition-enterprise">
                <Icon name="Settings" size={16} className="text-text-secondary" />
                <span>Preferences</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-sm text-text-primary hover:bg-muted rounded-lg transition-enterprise">
                <Icon name="HelpCircle" size={16} className="text-text-secondary" />
                <span>Help & Support</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-sm text-text-primary hover:bg-muted rounded-lg transition-enterprise">
                <Icon name="Download" size={16} className="text-text-secondary" />
                <span>Export Data</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-enterprise">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Version 2.1.4</span>
            <span>Last sync: 2 min ago</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNavigationDrawer;