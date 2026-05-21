import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const RoleBasedRouter = ({ 
  user = null, 
  children,
  requireAuth = true,
  allowedRoles = ['admin', 'technician']
}) => {
  const location = useLocation();

  // If authentication is required but user is not logged in
  if (requireAuth && !user) {
    return <Navigate to="/login-screen" state={{ from: location }} replace />;
  }

  // If user is logged in but accessing login screen, redirect to appropriate dashboard
  if (user && location?.pathname === '/login-screen') {
    const defaultRoute = user?.role === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
    return <Navigate to={defaultRoute} replace />;
  }

  // Check role-based access for protected routes
  if (user && allowedRoles?.length > 0 && !allowedRoles?.includes(user?.role)) {
    const fallbackRoute = user?.role === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
    return <Navigate to={fallbackRoute} replace />;
  }

  // Role-specific route validation
  if (user) {
    const isAdminRoute = location?.pathname?.includes('admin-dashboard');
    const isTechnicianRoute = location?.pathname?.includes('technician-dashboard');

    // Redirect admin users away from technician routes
    if (user?.role === 'admin' && isTechnicianRoute) {
      return <Navigate to="/admin-dashboard-add-anomaly-tab" replace />;
    }

    // Redirect technician users away from admin routes
    if (user?.role === 'technician' && isAdminRoute) {
      return <Navigate to="/technician-dashboard" replace />;
    }

    // Redirect to default route if accessing root
    if (location?.pathname === '/') {
      const defaultRoute = user?.role === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
      return <Navigate to={defaultRoute} replace />;
    }
  }

  return children;
};

// Higher-order component for protecting routes
export const ProtectedRoute = ({ 
  children, 
  user, 
  allowedRoles = ['admin', 'technician'],
  fallbackPath = '/login-screen' 
}) => {
  const location = useLocation();

  if (!user) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  if (allowedRoles?.length > 0 && !allowedRoles?.includes(user?.role)) {
    const defaultRoute = user?.role === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
    return <Navigate to={defaultRoute} replace />;
  }

  return children;
};

// Component for admin-only routes
export const AdminRoute = ({ children, user }) => {
  return (
    <ProtectedRoute user={user} allowedRoles={['admin']}>
      {children}
    </ProtectedRoute>
  );
};

// Component for technician-only routes
export const TechnicianRoute = ({ children, user }) => {
  return (
    <ProtectedRoute user={user} allowedRoles={['technician']}>
      {children}
    </ProtectedRoute>
  );
};

export default RoleBasedRouter;