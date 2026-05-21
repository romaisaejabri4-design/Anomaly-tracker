import React, { useState, useEffect, useCallback } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import RoleBasedTabNavigation from '../../components/ui/RoleBasedTabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import LoadingNavigationSkeleton from '../../components/ui/LoadingNavigationSkeleton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterPanel from './components/FilterPanel';
import AnomalyTable from './components/AnomalyTable';
import LoadingSkeleton from './components/LoadingSkeleton';
import EmptyState from './components/EmptyState';
import Pagination from './components/Pagination';

const TechnicianAnomalyQueueDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isNavigationLoading, setIsNavigationLoading] = useState(true);
  const [anomalies, setAnomalies] = useState([]);
  const [filteredAnomalies, setFilteredAnomalies] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    serviceType: '',
    dateFrom: '',
    dateTo: ''
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'announcementDate',
    direction: 'desc'
  });
  const [isFilterCollapsed, setIsFilterCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isUpdating, setIsUpdating] = useState(null);
  const [isSaving, setIsSaving] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(null);

  const itemsPerPage = 50;
  const userRole = 'technician';
  const userName = 'Marie Dubois';

  // Mock data
  const mockAnomalies = [
    {
      id: 'ANO-2025-001',
      serviceType: 'electrical',
      announcementDate: '2025-01-16T14:30:00Z',
      description: `Panne électrique dans le bureau 204. Les prises de courant ne fonctionnent plus depuis ce matin.\nLes employés ne peuvent pas utiliser leurs ordinateurs portables.`,
      photo: {
        url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
        alt: 'Prise électrique défaillante',
        caption: 'Prise électrique du bureau 204'
      },
      status: 'waiting',
      remarks: ''
    },
    {
      id: 'ANO-2025-002',
      serviceType: 'plumbing',
      announcementDate: '2025-01-16T09:15:00Z',
      description: `Fuite d'eau importante dans les toilettes du 3ème étage.\nL'eau s'accumule sur le sol et risque de causer des dégâts.`,
      photo: {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',alt: 'Fuite d\'eau dans les toilettes',
        caption: 'Fuite sous le lavabo'
      },
      status: 'in-progress',
      remarks: `Intervention commencée à 10h30.\nRemplacement du joint défaillant en cours.`
    },
    {
      id: 'ANO-2025-003',
      serviceType: 'hvac',
      announcementDate: '2025-01-15T16:45:00Z',
      description: `Climatisation défaillante dans la salle de conférence principale.\nTempérature trop élevée pour les réunions.`,
      photo: {
        url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop',
        alt: 'Unité de climatisation',
        caption: 'Unité de climatisation salle de conférence'
      },
      status: 'resolved',
      remarks: `Problème résolu le 16/01 à 11h00.\nFiltre remplacé et système redémarré.\nTempérature stable à 22°C.`
    },
    {
      id: 'ANO-2025-004',
      serviceType: 'network',
      announcementDate: '2025-01-15T11:20:00Z',
      description: `Connexion internet intermittente dans l'open space.\nLes employés perdent régulièrement la connexion.`,photo: null,status: 'unresolved',remarks: `Problème complexe nécessitant l'intervention du fournisseur.\nTicket escaladé au niveau 2.`
    },
    {
      id: 'ANO-2025-005',
      serviceType: 'security',
      announcementDate: '2025-01-14T13:10:00Z',
      description: `Badge d'accès défaillant pour la porte principale.\nCertains employés ne peuvent pas entrer dans le bâtiment.`,
      photo: {
        url: 'https://images.unsplash.com/photo-1586281010691-3d3857c8c9c4?w=400&h=300&fit=crop',alt: 'Lecteur de badge',caption: 'Lecteur de badge entrée principale'
      },
      status: 'waiting',remarks: ''
    },
    {
      id: 'ANO-2025-006',serviceType: 'maintenance',announcementDate: '2025-01-14T08:30:00Z',description: `Ascenseur bloqué au 2ème étage.\nPersonnes coincées évacuées, mais l'ascenseur reste hors service.`,
      photo: {
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
        alt: 'Panneau ascenseur hors service',
        caption: 'Ascenseur principal hors service'
      },
      status: 'in-progress',
      remarks: `Technicien ascenseur contacté.\nIntervention prévue dans l'après-midi.`
    }
  ];

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      setIsNavigationLoading(true);
      setIsLoading(true);
      
      // Simulate navigation loading
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsNavigationLoading(false);
      
      // Simulate data loading
      await new Promise(resolve => setTimeout(resolve, 1200));
      setAnomalies(mockAnomalies);
      setIsLoading(false);
    };

    initializeData();
  }, []);

  // Auto-refresh setup
  useEffect(() => {
    const interval = setInterval(() => {
      handleRefresh(false);
    }, 45000); // Refresh every 45 seconds

    setAutoRefreshInterval(interval);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  // Filter and sort anomalies
  useEffect(() => {
    let filtered = [...anomalies];

    // Apply filters
    if (filters?.search) {
      filtered = filtered?.filter(anomaly =>
        anomaly?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        anomaly?.id?.toLowerCase()?.includes(filters?.search?.toLowerCase())
      );
    }

    if (filters?.status) {
      filtered = filtered?.filter(anomaly => anomaly?.status === filters?.status);
    }

    if (filters?.serviceType) {
      filtered = filtered?.filter(anomaly => anomaly?.serviceType === filters?.serviceType);
    }

    if (filters?.dateFrom) {
      filtered = filtered?.filter(anomaly => 
        new Date(anomaly.announcementDate) >= new Date(filters.dateFrom)
      );
    }

    if (filters?.dateTo) {
      filtered = filtered?.filter(anomaly => 
        new Date(anomaly.announcementDate) <= new Date(filters.dateTo + 'T23:59:59')
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'announcementDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    setFilteredAnomalies(filtered);
    setCurrentPage(1);
  }, [anomalies, filters, sortConfig]);

  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const handleClearFilters = useCallback(() => {
    const clearedFilters = {
      search: '',
      status: '',
      serviceType: '',
      dateFrom: '',
      dateTo: ''
    };
    setFilters(clearedFilters);
  }, []);

  const handleSort = useCallback((column) => {
    setSortConfig(prev => ({
      key: column,
      direction: prev?.key === column && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  const handleStatusUpdate = useCallback(async (anomalyId, newStatus) => {
    setIsUpdating(anomalyId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAnomalies(prev => prev?.map(anomaly => 
        anomaly?.id === anomalyId 
          ? { ...anomaly, status: newStatus }
          : anomaly
      ));
      
      // Show success notification (would be toast in real app)
      console.log(`Statut mis à jour pour l'anomalie ${anomalyId}: ${newStatus}`);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
    } finally {
      setIsUpdating(null);
    }
  }, []);

  const handleRemarksUpdate = useCallback(async (anomalyId, newRemarks) => {
    setIsSaving(anomalyId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setAnomalies(prev => prev?.map(anomaly => 
        anomaly?.id === anomalyId 
          ? { ...anomaly, remarks: newRemarks }
          : anomaly
      ));
      
      console.log(`Remarques mises à jour pour l'anomalie ${anomalyId}`);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des remarques:', error);
    } finally {
      setIsSaving(null);
    }
  }, []);

  const handleRefresh = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setIsLoading(true);
    }
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app, would fetch fresh data
      setLastRefresh(new Date());
      console.log('Données actualisées');
    } catch (error) {
      console.error('Erreur lors de l\'actualisation:', error);
    } finally {
      if (showLoading) {
        setIsLoading(false);
      }
    }
  }, []);

  const handleLogout = () => {
    console.log('Déconnexion...');
    // In real app, would clear auth and redirect
  };

  // Pagination
  const totalPages = Math.ceil(filteredAnomalies?.length / itemsPerPage);
  const paginatedAnomalies = filteredAnomalies?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const hasActiveFilters = filters?.search || filters?.status || filters?.serviceType || 
                          filters?.dateFrom || filters?.dateTo;

  if (isNavigationLoading) {
    return <LoadingNavigationSkeleton showBreadcrumbs={true} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        userRole={userRole}
        userName={userName}
        onLogout={handleLogout}
      />
      <RoleBasedTabNavigation userRole={userRole} />
      <BreadcrumbTrail userRole={userRole} />
      <main className="container mx-auto px-6 py-6 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              File d'attente des anomalies
            </h1>
            <p className="text-muted-foreground mt-1">
              Gérez et suivez vos anomalies assignées
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-sm text-muted-foreground">
              Dernière actualisation: {lastRefresh?.toLocaleTimeString('fr-FR')}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleRefresh(true)}
              disabled={isLoading}
              loading={isLoading}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Actualiser
            </Button>
          </div>
        </div>

        {/* Filter Panel */}
        <FilterPanel
          filters={filters}
          onFiltersChange={handleFiltersChange}
          isCollapsed={isFilterCollapsed}
          onToggleCollapse={() => setIsFilterCollapsed(!isFilterCollapsed)}
          onClearFilters={handleClearFilters}
        />

        {/* Content */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : filteredAnomalies?.length === 0 ? (
          <EmptyState
            hasFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
            onRefresh={() => handleRefresh(true)}
          />
        ) : (
          <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
            {/* Table Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-4">
                <h2 className="font-medium text-foreground">
                  Anomalies ({filteredAnomalies?.length})
                </h2>
                {hasActiveFilters && (
                  <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                    Filtré
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFilterCollapsed(!isFilterCollapsed)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Icon name="Filter" size={16} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRefresh(true)}
                  disabled={isLoading}
                  iconName="RefreshCw"
                  iconPosition="left"
                >
                  <span className="hidden sm:inline">Actualiser</span>
                </Button>
              </div>
            </div>

            {/* Table */}
            <AnomalyTable
              anomalies={paginatedAnomalies}
              sortConfig={sortConfig}
              onSort={handleSort}
              onStatusUpdate={handleStatusUpdate}
              onRemarksUpdate={handleRemarksUpdate}
              isUpdating={isUpdating}
              isSaving={isSaving}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredAnomalies?.length}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default TechnicianAnomalyQueueDashboard;