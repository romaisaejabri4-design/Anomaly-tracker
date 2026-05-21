import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedTabNavigation = ({ userRole = 'admin', isCollapsed = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const adminNavItems = [
    {
      path: '/admin-analytics-dashboard',
      label: 'Analytics',
      icon: 'BarChart3',
      description: 'Performance monitoring and insights'
    },
    {
      path: '/admin-anomaly-creation',
      label: 'Create Anomaly',
      icon: 'Plus',
      description: 'Report new system anomalies'
    },
    {
      path: '/admin-historical-search',
      label: 'Historical Search',
      icon: 'Search',
      description: 'Archive exploration and reporting'
    }
  ];

  const technicianNavItems = [
    {
      path: '/technician-anomaly-queue-dashboard',
      label: 'Queue Dashboard',
      icon: 'List',
      description: 'Active anomaly management'
    }
  ];

  const navigationItems = userRole === 'admin' ? adminNavItems : technicianNavItems;

  const isActive = (path) => location?.pathname === path;

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block bg-card border-b border-border mt-16">
        <div className="px-6">
          <div className="flex space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-smooth
                  min-h-touch border-b-2 border-transparent
                  ${isActive(item?.path)
                    ? 'text-primary bg-primary/5 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* Mobile Navigation */}
      <nav className="md:hidden bg-card border-b border-border mt-16">
        <div className="px-4 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMobileMenu}
            className="w-full justify-between"
          >
            <div className="flex items-center space-x-2">
              <Icon name="Menu" size={20} />
              <span className="font-medium">Navigation</span>
            </div>
            <Icon 
              name={isMobileMenuOpen ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </Button>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="mt-2 space-y-1 pb-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 text-sm rounded-lg transition-smooth
                    min-h-touch
                    ${isActive(item?.path)
                      ? 'text-primary bg-primary/10 font-medium' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={18} />
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{item?.label}</span>
                    <span className="text-xs text-muted-foreground">{item?.description}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default RoleBasedTabNavigation;