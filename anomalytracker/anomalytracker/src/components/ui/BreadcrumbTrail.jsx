import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ userRole = 'admin' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const routeLabels = {
    '/admin-analytics-dashboard': 'Analytics Dashboard',
    '/admin-anomaly-creation': 'Create Anomaly',
    '/admin-historical-search': 'Historical Search',
    '/technician-anomaly-queue-dashboard': 'Queue Dashboard',
    '/login-authentication': 'Authentication'
  };

  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [];

    // Add home/dashboard as first breadcrumb
    if (userRole === 'admin') {
      breadcrumbs?.push({
        label: 'Admin Dashboard',
        path: '/admin-analytics-dashboard',
        isActive: false
      });
    } else {
      breadcrumbs?.push({
        label: 'Technician Dashboard',
        path: '/technician-anomaly-queue-dashboard',
        isActive: false
      });
    }

    // Add current page if it's not the dashboard
    const currentPath = location?.pathname;
    const currentLabel = routeLabels?.[currentPath];
    
    if (currentLabel && !breadcrumbs?.some(b => b?.path === currentPath)) {
      breadcrumbs?.push({
        label: currentLabel,
        path: currentPath,
        isActive: true
      });
    } else if (breadcrumbs?.length > 0) {
      breadcrumbs[breadcrumbs.length - 1].isActive = true;
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  const handleBreadcrumbClick = (path, isActive) => {
    if (!isActive) {
      navigate(path);
    }
  };

  if (breadcrumbs?.length <= 1) {
    return null;
  }

  return (
    <nav className="bg-background px-6 py-3 border-b border-border" aria-label="Breadcrumb">
      <div className="flex items-center space-x-2 text-sm">
        {breadcrumbs?.map((breadcrumb, index) => (
          <React.Fragment key={breadcrumb?.path}>
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="text-muted-foreground flex-shrink-0" 
              />
            )}
            <button
              onClick={() => handleBreadcrumbClick(breadcrumb?.path, breadcrumb?.isActive)}
              className={`
                transition-smooth truncate
                ${breadcrumb?.isActive
                  ? 'text-foreground font-medium cursor-default'
                  : 'text-muted-foreground hover:text-foreground cursor-pointer'
                }
              `}
              disabled={breadcrumb?.isActive}
            >
              {breadcrumb?.label}
            </button>
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
};

export default BreadcrumbTrail;