import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LoginBackground from './components/LoginBackground';
import LoginCard from './components/LoginCard';

const LoginScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        
        // Redirect to appropriate dashboard if already logged in
        const defaultRoute = userData?.type === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
        navigate(defaultRoute);
      } catch (error) {
        // Clear invalid user data
        localStorage.removeItem('user');
      }
    }
  }, [navigate]);

  const handleLogin = (userData) => {
    // Save user data to localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);

    // Get the intended destination from location state or use default
    const from = location?.state?.from?.pathname;
    let redirectTo;

    if (from && from !== '/login-screen') {
      // Check if the intended route matches user role
      const isAdminRoute = from.includes('admin-dashboard');
      const isTechnicianRoute = from.includes('technician-dashboard');

      console.log("--------")
      console.log(userData);
       console.log("--------")
      
      if ((userData?.type === 'admin' && isAdminRoute) || 
          (userData?.type === 'technician' && isTechnicianRoute)) {
        redirectTo = from;
      } else {
        // Redirect to appropriate dashboard if role doesn't match intended route
        redirectTo = userData?.role === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
      }
    } else {
      // Default redirect based on role
      redirectTo = userData?.type === 'admin' ?'/admin-dashboard-add-anomaly-tab' :'/technician-dashboard';
    }

    navigate(redirectTo, { replace: true });
  };

  // Don't render login form if user is already authenticated
  if (user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Redirection en cours...</p>
        </div>
      </div>
    );
  }

  return (
    <LoginBackground>
      <LoginCard onLogin={handleLogin} />
    </LoginBackground>
  );
};

export default LoginScreen;