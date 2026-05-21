import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';


const AdminTabNavigation = ({ 
  className = '',
  onTabChange = () => {} 
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      id: 'add-anomaly',
      label: 'Add Anomaly',
      path: '/admin-dashboard-add-anomaly-tab',
      icon: 'Plus',
      description: 'Create new anomaly reports'
    },
    {
      id: 'history',
      label: 'History',
      path: '/admin-dashboard-history-tab',
      icon: 'History',
      description: 'View anomaly history and trends'
    },
    {
      id: 'global-status',
      label: 'Global Status',
      path: '/admin-dashboard-global-status-tab',
      icon: 'BarChart3',
      description: 'System overview and analytics'
    }
  ];

  const activeTab = tabs?.find(tab => location?.pathname === tab?.path);

  const handleTabClick = (tab) => {
    navigate(tab?.path);
    onTabChange(tab?.id);
  };

  return (
    <div className={`bg-surface border-b border-enterprise ${className}`}>
      <div className="px-6">
        {/* Desktop Tab Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {tabs?.map((tab) => {
            const isActive = location?.pathname === tab?.path;
            
            return (
              <button
                key={tab?.id}
                onClick={() => handleTabClick(tab)}
                className={`
                  relative flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-enterprise
                  ${isActive 
                    ? 'text-primary bg-primary/5 border-b-2 border-primary' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                  }
                `}
              >
                <Icon 
                  name={tab?.icon} 
                  size={16} 
                  className={isActive ? 'text-primary' : 'text-text-secondary'} 
                />
                <span>{tab?.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Dropdown Navigation */}
        <div className="md:hidden py-3">
          <div className="relative">
            <select
              value={location?.pathname}
              onChange={(e) => {
                const selectedTab = tabs?.find(tab => tab?.path === e?.target?.value);
                if (selectedTab) handleTabClick(selectedTab);
              }}
              className="w-full appearance-none bg-surface border border-enterprise rounded-lg px-4 py-3 pr-10 text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-enterprise"
            >
              {tabs?.map((tab) => (
                <option key={tab?.id} value={tab?.path}>
                  {tab?.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <Icon name="ChevronDown" size={16} className="text-text-secondary" />
            </div>
          </div>
        </div>
      </div>
      {/* Active Tab Info Bar */}
      {activeTab && (
        <div className="px-6 py-2 bg-muted/30 border-t border-enterprise">
          <div className="flex items-center space-x-2">
            <Icon name={activeTab?.icon} size={14} className="text-primary" />
            <span className="text-xs text-text-secondary">
              {activeTab?.description}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTabNavigation;