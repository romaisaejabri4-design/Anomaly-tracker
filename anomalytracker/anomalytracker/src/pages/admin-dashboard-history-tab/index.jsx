import React, { useState, useEffect, useCallback } from 'react';
import GlobalHeader from '../../components/ui/GlobalHeader';
import AdminTabNavigation from '../../components/ui/AdminTabNavigation';
import FilterBar from './components/FilterBar';
import HistoryTable from './components/HistoryTable';
import PaginationControls from './components/PaginationControls';
import ExportButton from './components/ExportButton';
import AnomalyDetailModal from './components/AnomalyDetailModal';
import PhotoLightbox from '../technician-dashboard/components/PhotoLightbox';
import { getAnomalies, deleteAnomalie, updateAnomalieAdmin } from '../../api';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from 'api';
import { generateHistoryTablePDF } from '../../utils/pdfGenerator';
const AdminDashboardHistoryTab = () => {
  const [user,setUser] = useState({});
  const [loading, setLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [lightboxPhotoUrl, setLightboxPhotoUrl] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  //Anomalies

  const [anomalies,setAnomalies] = useState([]);

      const [errorMsg, setErrorMsg] = useState("");
  


  const navigate = useNavigate();
  
  const  allAnomalies =  async () =>{

      const an = await getAnomalies();
      setAnomalies(an);

  }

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
                  allAnomalies();
            }
          }
           else {
             navigate('/login-screen')
           }
       
         },[])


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

  // Mock anomaly data

  // Filter and sort anomalies
  const getFilteredAndSortedAnomalies = useCallback(() => {
    let filtered = [...anomalies];

    // Apply filters
    if (filters?.status) {
      filtered = filtered?.filter(anomaly => anomaly?.etat === filters?.status);
    }

    if (filters?.serviceType) {
      filtered = filtered?.filter(anomaly => anomaly?.idService.designation === filters?.serviceType);
    }

    if (filters?.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered?.filter(anomaly => new Date(anomaly.createdAt) >= fromDate);
    }

    if (filters?.dateTo) {
      const toDate = new Date(filters.dateTo);
      toDate?.setHours(23, 59, 59, 999);
      filtered = filtered?.filter(anomaly => new Date(anomaly.createdAt) <= toDate);
    }

    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(anomaly => 
        anomaly?.id?.toLowerCase()?.includes(searchTerm) ||
        anomaly?.description?.toLowerCase()?.includes(searchTerm) ||
        (anomaly?.technician && anomaly?.technician?.toLowerCase()?.includes(searchTerm))
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      // Handle date sorting
      if (sortConfig?.key === 'createdAt' || sortConfig?.key === 'resolvedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      // Handle null values
      if (aValue === null || aValue === undefined) aValue = '';
      if (bValue === null || bValue === undefined) bValue = '';

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [anomalies,filters, sortConfig]);

  const filteredAnomalies = getFilteredAndSortedAnomalies();
  const totalPages = Math.ceil(filteredAnomalies?.length / itemsPerPage);
  const paginatedAnomalies = filteredAnomalies?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const handleSort = useCallback((newSortConfig) => {
    setSortConfig(newSortConfig);
  }, []);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleItemsPerPageChange = useCallback((newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  }, []);

  const handleRowClick = useCallback((anomaly) => {
    setSelectedAnomaly(anomaly);
    setModalOpen(true);
  }, []);

  const handlePhotoClick = useCallback((photoUrl) => {
     setLightboxPhotoUrl(photoUrl);
  }, []);



//...

  const handleExport = useCallback(async (exportType) => {
    setIsExporting(true);
    
    try {
      // Simulate export delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const dataToExport = exportType === 'all' ? anomalies : filteredAnomalies;
      
      await generateHistoryTablePDF(dataToExport);
      
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  }, [anomalies, filteredAnomalies]);

  const handleLogout = useCallback(() => {
    // 1) vider le stockage local
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  
    navigate('/login-screen', { replace: true });
  }, [navigate]);

  const handleDeleteAnomaly = async (id) => {
    try {
      await deleteAnomalie(id);
      await allAnomalies(); 
    } catch (error) {
      console.error('Failed to delete anomaly', error);
    }
  };

  const handleUpdateAnomaly = async (id, payload) => {
    try {
      await updateAnomalieAdmin(id, payload);
      await allAnomalies(); // Refresh the list
    } catch (error) {
      console.error('Failed to update anomaly', error);
    }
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
      <GlobalHeader user={user} onLogout={handleLogout} />
      {/* Admin Tab Navigation */}
      <div className="pt-16">
        <AdminTabNavigation />
      </div>
      {/* Main Content */}
      <main className="px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-text-primary">
                Historique des anomalies
              </h1>
              <p className="text-text-secondary mt-1">
                Consultez et analysez l'historique complet des anomalies avec filtrage avancé
              </p>
            </div>
            <ExportButton
              onExport={handleExport}
              isExporting={isExporting}
              totalRecords={anomalies?.length}
              filteredRecords={filteredAnomalies?.length}
            />
          </div>

          {/* Filter Bar */}
          <FilterBar
            onFiltersChange={handleFiltersChange}
            activeFilters={filters}
            resultCount={filteredAnomalies?.length}
          />

          {/* History Table */}
          <HistoryTable
            anomalies={paginatedAnomalies}
            user = {user}
            loading={loading}
            onSort={handleSort}
            sortConfig={sortConfig}
            onRowClick={handleRowClick}
            onPhotoClick={handlePhotoClick}
            onDeleteConfirm={handleDeleteAnomaly}
            onUpdateConfirm={handleUpdateAnomaly}
          />

          {/* Pagination */}
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredAnomalies?.length}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </main>
      {/* Anomaly Detail Modal */}
      <AnomalyDetailModal
        anomaly={selectedAnomaly}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedAnomaly(null);
        }}
      />
      {/* Photo Lightbox */}
      <PhotoLightbox
        isOpen={!!lightboxPhotoUrl}
        photoUrl={lightboxPhotoUrl}
        onClose={() => setLightboxPhotoUrl(null)}
      />
    </div>
  );
};

export default AdminDashboardHistoryTab;
