import React, { useCallback, useEffect, useState } from 'react';
import GlobalHeader from '../../components/ui/GlobalHeader';
import AdminTabNavigation from '../../components/ui/AdminTabNavigation';
import AnomalyFormCard from './components/AnomalyFormCard';
import RecentAnomaliesSidebar from './components/RecentAnomaliesSidebar';
import SuccessToast from './components/SuccessToast';
import { useNavigate } from 'react-router-dom';
import { addAnomalie } from 'api';
import AnomalyDetailModal from '../admin-dashboard-history-tab/components/AnomalyDetailModal';

const AdminDashboardAddAnomalyTab = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [lastCreatedAnomalyId, setLastCreatedAnomalyId] = useState('');
  const [showAnomalyDetailModal, setShowAnomalyDetailModal] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const navigate = useNavigate();

  const [user,setUser] = useState({});

    const [errorMsg, setErrorMsg] = useState("");
  
  
  useEffect(()=>{
    
        const user = localStorage.getItem('user');
        const token = localStorage.getItem('token');
    
       if (user && token) {
       
        const userJson = JSON.parse(user);
        if (userJson.type === "technicien"){
           setErrorMsg("Page résérvée aux Administrateurs");
           return;
        }else {
               setUser (userJson);
         }
       }
        else {
          navigate('/login-screen')
        }
    
      },[])
 
 const handleLogout = useCallback(() => {
   // 1) vider le stockage local
   localStorage.removeItem("user");
   localStorage.removeItem("token");
 
   navigate('/login-screen', { replace: true });
 }, [navigate]);

  const handleAnomalySubmit = async (anomalyData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      
      await addAnomalie(anomalyData);
      
      setLastCreatedAnomalyId(anomalyData?.id);
      setShowSuccessToast(true);
      
    } catch (error) {
      console.error('Error creating anomaly:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTabChange = (tabId) => {
    console.log('Tab changed to:', tabId);
  };

  const handleAnomalyItemClick = (anomaly) => {
    setSelectedAnomaly(anomaly);
    setShowAnomalyDetailModal(true);
  };

  const handleCloseAnomalyDetailModal = () => {
    setShowAnomalyDetailModal(false);
    setSelectedAnomaly(null);
  };


     if (errorMsg) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        <h2>{errorMsg}</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Global Header */}
      <GlobalHeader 
        user={user} 
        onLogout={handleLogout}
      />
      {/* Tab Navigation */}
      <div className="pt-16">
        <AdminTabNavigation onTabChange={handleTabChange} />
      </div>
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="xl:col-span-2">
            <AnomalyFormCard
              onSubmit={handleAnomalySubmit}
              isSubmitting={isSubmitting}
            />
          </div>

          {/* Sidebar Section */}
          <div className="xl:col-span-1">
            <RecentAnomaliesSidebar onItemClick={handleAnomalyItemClick} />
          </div>
        </div>

        {/* Mobile Layout Adjustments */}
        <div className="block xl:hidden mt-6">
          <div className="bg-surface border border-enterprise rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-text-primary">
                Système en ligne
              </span>
            </div>
            <p className="text-xs text-text-secondary">
              Toutes les anomalies créées sont automatiquement synchronisées avec l'équipe technique.
            </p>
          </div>
        </div>
      </main>
      {/* Success Toast */}
      <SuccessToast
        isVisible={showSuccessToast}
        onClose={() => setShowSuccessToast(false)}
        anomalyId={lastCreatedAnomalyId}
        duration={5000}
      />
      {/* Anomaly Detail Modal */}
      <AnomalyDetailModal
        anomaly={selectedAnomaly}
        isOpen={showAnomalyDetailModal}
        onClose={handleCloseAnomalyDetailModal}
      />
      {/* Footer */}
      <footer className="bg-surface border-t border-enterprise mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AT</span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  AnomalyTracker
                </span>
              </div>
              <span className="text-xs text-text-secondary">
                Version 2.1.4
              </span>
            </div>

            <div className="flex items-center space-x-6 text-xs text-text-secondary">
              <span>© {new Date()?.getFullYear()} AnomalyTracker ONDA</span>
              <span className='text-enterprise'>Réalisé par Romaisae JABRI</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminDashboardAddAnomalyTab;