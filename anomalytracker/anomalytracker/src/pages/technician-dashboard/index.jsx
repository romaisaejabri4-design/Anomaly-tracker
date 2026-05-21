import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import GlobalHeader from '../../components/ui/GlobalHeader';
import RefreshControl from './components/RefreshControl';
import ValidationModal from './components/ValidationModal';
import FilterBar from '../admin-dashboard-history-tab/components/FilterBar';
import HistoryTable from '../admin-dashboard-history-tab/components/HistoryTable';
import PaginationControls from '../admin-dashboard-history-tab/components/PaginationControls';
import AnomalyDetailModal from '../admin-dashboard-history-tab/components/AnomalyDetailModal';
import PhotoLightbox from './components/PhotoLightbox';
import {getAnomalies, updateAnomalie } from 'api';
// import { getAnomalies, updateAnomaly } from '../../api'; // Corrected import path

const TechnicianDashboard = () => {
  const navigate = useNavigate();
  
  // State management
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(0); // Default to off
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modal states
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [validationModalOpen, setValidationModalOpen] = useState(false);
  const [lightboxPhotoUrl, setLightboxPhotoUrl] = useState(null);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [errorMsg, setErrorMsg] = useState("");


  // Anomalies
  const [anomalies, setAnomalies] = useState([]);

  // Filter state
  const [filters, setFilters] = useState({
    status: '',
    serviceType: '',
    dateFrom: '',
    dateTo: '',
    search: ''
  });

  // Sort state
  const [sortConfig, setSortConfig] = useState({
    key: 'createdAt',
    direction: 'desc'
  });

  const allAnomalies = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const an = await getAnomalies();
      setAnomalies(an);
      setLastRefresh(new Date());
    } catch (error) {
      console.error("Failed to fetch anomalies:", error);
    } finally {
      setIsRefreshing(false);
      setLoading(false);
    }
  }, []);

 useEffect(()=>{
   
       const user = localStorage.getItem('user');
       const token = localStorage.getItem('token');
   
      if (user && token) {
      
       const userJson = JSON.parse(user);
       if (userJson.type === "admin"){
          setErrorMsg("Page résérvée aux Techniciens");
          return;
       }else {
              setUser (userJson);
        }
       allAnomalies();
      }
       else {
         navigate('/login-screen')
       }
   
     },[])

  // Auto-refresh effect
  useEffect(() => {
    if (autoRefreshInterval > 0) {
      const intervalId = setInterval(() => {
        allAnomalies();
      }, autoRefreshInterval * 1000);

      return () => clearInterval(intervalId);
    }
  }, [autoRefreshInterval, allAnomalies]);

  const filteredAndSortedAnomalies = useMemo(() => {
    let filtered = [...anomalies];

    if (filters.status) {
      filtered = filtered.filter(a => a.etat === filters.status);
    }
    if (filters.serviceType) {
      filtered = filtered.filter(a => a.idService.designation === filters.serviceType);
    }
    if (filters.dateFrom) {
      filtered = filtered.filter(a => new Date(a.createdAt) >= new Date(filters.dateFrom));
    }
    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter(a => new Date(a.createdAt) <= toDate);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(a => 
        (a.id && a.id.toLowerCase().includes(search)) ||
        (a.description && a.description.toLowerCase().includes(search))
      );
    }

    filtered.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [anomalies, filters, sortConfig]);

  const paginatedAnomalies = useMemo(() => {
    return filteredAndSortedAnomalies.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredAndSortedAnomalies, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedAnomalies.length / itemsPerPage);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate('/login-screen', { replace: true });
  }, [navigate]);
  
  const handleRowClick = useCallback((anomaly) => {
    setSelectedAnomaly(anomaly);
    setDetailModalOpen(true);
  }, []);

  const handlePhotoClick = useCallback((photoUrl) => {
    setLightboxPhotoUrl(photoUrl);
  }, []);

  const handleValidateClick = useCallback((anomaly) => {
    setSelectedAnomaly(anomaly);
    setValidationModalOpen(true);
  }, []);

  const handleValidationSubmit = useCallback(async (anomalyId, formData) => {
    try {

      await updateAnomalie(anomalyId,formData);
      allAnomalies();

    } catch (error) {
      console.error("Failed to update anomaly:", error);
    }
  }, [allAnomalies]);

  const StatsCard = ({ icon, value, label, colorClass }) => (
    <div className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-center space-x-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-${colorClass}-500/10`}>
          <Icon name={icon} size={20} className={`text-${colorClass}-500`} />
        </div>
        <div>
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          <p className="text-sm text-text-secondary">{label}</p>
        </div>
      </div>
    </div>
  );


    if (errorMsg) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        <h2>{errorMsg}</h2>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader user={user} onLogout={handleLogout} />
      
      <div className="pt-16">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-text-primary">Tableau de bord Technicien</h1>
            <p className="text-text-secondary mt-1">Gérez vos anomalies assignées et mettez à jour leur statut</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatsCard icon="List" value={filteredAndSortedAnomalies.length} label="Total" colorClass="primary" />
            <StatsCard icon="AlertCircle" value={anomalies.filter(a => a.etat === 'non resolu').length} label="Non résolues" colorClass="error" />
            <StatsCard icon="Clock" value={anomalies.filter(a => a.etat === 'en cours').length} label="En cours" colorClass="warning" />
            <StatsCard icon="CheckCircle" value={anomalies.filter(a => a.etat === 'resolu').length} label="Résolues" colorClass="success" />
          </div>

          <RefreshControl
            onRefresh={allAnomalies}
            autoRefreshInterval={autoRefreshInterval}
            onIntervalChange={setAutoRefreshInterval}
            lastRefresh={lastRefresh}
            isRefreshing={isRefreshing}
            className="mb-6"
          />

          <div className="space-y-6">
            <FilterBar
              onFiltersChange={setFilters}
              activeFilters={filters}
              resultCount={filteredAndSortedAnomalies.length}
            />
            <HistoryTable
              anomalies={paginatedAnomalies}
              loading={loading}
              onSort={setSortConfig}
              sortConfig={sortConfig}
              onRowClick={handleRowClick}
              onPhotoClick={handlePhotoClick}
              onValidateClick={handleValidateClick}
              showValidationAction={true}
            />
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredAndSortedAnomalies.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        </main>
      </div>

      <AnomalyDetailModal
        anomaly={selectedAnomaly}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
      />
      <PhotoLightbox
        isOpen={!!lightboxPhotoUrl}
        photoUrl={lightboxPhotoUrl}
        onClose={() => setLightboxPhotoUrl(null)}
      />
      <ValidationModal
        isOpen={validationModalOpen}
        onClose={() => setValidationModalOpen(false)}
        onSubmit={handleValidationSubmit}
        anomaly={selectedAnomaly}
      />
    </div>
  );
};

export default TechnicianDashboard;