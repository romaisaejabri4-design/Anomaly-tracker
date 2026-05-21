import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminDashboardHistoryTab from './pages/admin-dashboard-history-tab';
import TechnicianDashboard from './pages/technician-dashboard';
import LoginScreen from './pages/login-screen';
import AdminDashboardGlobalStatusTab from './pages/admin-dashboard-global-status-tab';
import AdminDashboardAddAnomalyTab from './pages/admin-dashboard-add-anomaly-tab';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LoginScreen />} />
        <Route path="/admin-dashboard-history-tab" element={<AdminDashboardHistoryTab />} />
        <Route path="/technician-dashboard" element={<TechnicianDashboard />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/admin-dashboard-global-status-tab" element={<AdminDashboardGlobalStatusTab />} />
        <Route path="/admin-dashboard-add-anomaly-tab" element={<AdminDashboardAddAnomalyTab />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
