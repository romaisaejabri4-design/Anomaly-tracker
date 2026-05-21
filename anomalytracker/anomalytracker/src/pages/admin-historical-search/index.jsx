import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import NavigationHeader from '../../components/ui/NavigationHeader';
import RoleBasedTabNavigation from '../../components/ui/RoleBasedTabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import SearchFilters from './components/SearchFilters';
import ResultsTable from './components/ResultsTable';
import ExportModal from './components/ExportModal';
import DetailsModal from './components/DetailsModal';
import Pagination from './components/Pagination';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminHistoricalSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    serviceTypes: [],
    statuses: [],
    technicians: [],
    priority: '',
    resolutionTime: ''
  });
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [savedSearches, setSavedSearches] = useState([]);

  // Mock historical anomaly data
  const mockAnomalies = [
    {
      id: 'ANO-2024-001',
      serviceType: 'Électrique',
      description: 'Panne d\'éclairage dans le couloir principal du bâtiment A. Les néons clignotent de manière intermittente depuis ce matin.',
      status: 'resolved',
      priority: 'medium',
      assignedTechnician: 'Jean Martin',
      createdAt: '2024-08-14T08:30:00Z',
      updatedAt: '2024-08-14T14:20:00Z',
      resolutionTime: '5h 50min',
      remarks: 'Remplacement des ballasts défectueux. Problème résolu.',
      location: 'Bâtiment A - Couloir principal',
      photos: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'
      ]
    },
    {
      id: 'ANO-2024-002',
      serviceType: 'Plomberie',
      description: 'Fuite d\'eau importante dans les toilettes du 2ème étage. L\'eau s\'accumule sur le sol.',
      status: 'resolved',
      priority: 'high',
      assignedTechnician: 'Marie Dubois',
      createdAt: '2024-08-13T14:15:00Z',
      updatedAt: '2024-08-13T16:45:00Z',
      resolutionTime: '2h 30min',
      remarks: 'Joint de canalisation remplacé. Nettoyage effectué.',
      location: 'Bâtiment B - Toilettes 2ème étage',
      photos: [
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400'
      ]
    },
    {
      id: 'ANO-2024-003',
      serviceType: 'CVC',
      description: 'Climatisation défaillante dans la salle de conférence. Température trop élevée malgré le réglage.',
      status: 'in-progress',
      priority: 'medium',
      assignedTechnician: 'Pierre Bernard',
      createdAt: '2024-08-12T10:00:00Z',
      updatedAt: '2024-08-15T09:30:00Z',
      resolutionTime: null,
      remarks: 'Diagnostic en cours. Problème de compresseur suspecté.',
      location: 'Bâtiment C - Salle de conférence',
      photos: [
        'https://images.unsplash.com/photo-1631545806609-c4b8d0b7b5c8?w=400',
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'
      ]
    },
    {
      id: 'ANO-2024-004',
      serviceType: 'Réseau',
      description: 'Connexion internet instable dans l\'open space. Déconnexions fréquentes affectant la productivité.',
      status: 'unresolved',
      priority: 'high',
      assignedTechnician: 'Sophie Laurent',
      createdAt: '2024-08-11T16:20:00Z',
      updatedAt: '2024-08-14T11:15:00Z',
      resolutionTime: null,
      remarks: 'Problème complexe nécessitant l\'intervention du fournisseur.',
      location: 'Bâtiment A - Open space',
      photos: []
    },
    {
      id: 'ANO-2024-005',
      serviceType: 'Sécurité',
      description: 'Caméra de surveillance défectueuse à l\'entrée principale. Image floue et angles morts.',
      status: 'waiting',
      priority: 'medium',
      assignedTechnician: 'Luc Moreau',
      createdAt: '2024-08-10T12:45:00Z',
      updatedAt: '2024-08-10T12:45:00Z',
      resolutionTime: null,
      remarks: null,
      location: 'Entrée principale',
      photos: [
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400'
      ]
    },
    {
      id: 'ANO-2024-006',
      serviceType: 'Nettoyage',
      description: 'Taches persistantes sur la moquette de la réception. Nécessite un nettoyage professionnel.',
      status: 'resolved',
      priority: 'low',
      assignedTechnician: 'Jean Martin',
      createdAt: '2024-08-09T09:30:00Z',
      updatedAt: '2024-08-09T15:20:00Z',
      resolutionTime: '5h 50min',
      remarks: 'Nettoyage à sec effectué. Moquette restaurée.',
      location: 'Réception',
      photos: [
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'
      ]
    }
  ];

  // Initialize saved searches
  useEffect(() => {
    const mockSavedSearches = [
      {
        id: 1,
        name: 'Anomalies critiques',
        searchQuery: '',
        filters: { priority: 'critical', statuses: ['unresolved', 'in-progress'] }
      },
      {
        id: 2,
        name: 'Électrique cette semaine',
        searchQuery: '',
        filters: { serviceTypes: ['electrical'], startDate: '2024-08-10' }
      }
    ];
    setSavedSearches(mockSavedSearches);
  }, []);

  // Filter and search logic
  const filteredResults = useMemo(() => {
    let results = [...mockAnomalies];

    // Text search
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      results = results?.filter(item =>
        item?.id?.toLowerCase()?.includes(query) ||
        item?.description?.toLowerCase()?.includes(query) ||
        (item?.remarks && item?.remarks?.toLowerCase()?.includes(query)) ||
        item?.assignedTechnician?.toLowerCase()?.includes(query)
      );
    }

    // Date range filter
    if (filters?.startDate) {
      results = results?.filter(item => 
        new Date(item.createdAt) >= new Date(filters.startDate)
      );
    }
    if (filters?.endDate) {
      results = results?.filter(item => 
        new Date(item.createdAt) <= new Date(filters.endDate + 'T23:59:59')
      );
    }

    // Service type filter
    if (filters?.serviceTypes?.length > 0) {
      results = results?.filter(item =>
        filters?.serviceTypes?.some(type => 
          item?.serviceType?.toLowerCase()?.includes(type?.toLowerCase())
        )
      );
    }

    // Status filter
    if (filters?.statuses?.length > 0) {
      results = results?.filter(item =>
        filters?.statuses?.includes(item?.status)
      );
    }

    // Technician filter
    if (filters?.technicians?.length > 0) {
      results = results?.filter(item =>
        filters?.technicians?.some(tech =>
          item?.assignedTechnician?.toLowerCase()?.includes(tech?.toLowerCase())
        )
      );
    }

    // Priority filter
    if (filters?.priority) {
      results = results?.filter(item => item?.priority === filters?.priority);
    }

    return results;
  }, [searchQuery, filters]);

  // Sorting logic
  const sortedResults = useMemo(() => {
    if (!sortConfig?.key) return filteredResults;

    return [...filteredResults]?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      // Handle date sorting
      if (sortConfig?.key === 'createdAt' || sortConfig?.key === 'updatedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      // Handle string sorting
      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredResults, sortConfig]);

  // Pagination logic
  const paginatedResults = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedResults?.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedResults, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(sortedResults?.length / itemsPerPage);

  // Event handlers
  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilters({
      startDate: '',
      endDate: '',
      serviceTypes: [],
      statuses: [],
      technicians: [],
      priority: '',
      resolutionTime: ''
    });
    setCurrentPage(1);
    setSelectedItems([]);
  };

  const handleSaveSearch = (name, searchConfig) => {
    const newSearch = {
      id: Date.now(),
      name,
      searchQuery: searchConfig?.searchQuery,
      filters: { ...searchConfig }
    };
    setSavedSearches(prev => [...prev, newSearch]);
  };

  const handleLoadSearch = (search) => {
    setSearchQuery(search?.searchQuery);
    setFilters(search?.filters);
    setCurrentPage(1);
  };

  const handleViewDetails = (anomaly) => {
    setSelectedAnomaly(anomaly);
    setIsDetailsModalOpen(true);
  };

  const handleExport = (exportConfig) => {
    setIsLoading(true);
    
    // Simulate export process
    setTimeout(() => {
      const selectedData = selectedItems?.length > 0 
        ? sortedResults?.filter(item => selectedItems?.includes(item?.id))
        : sortedResults;

      console.log('Exporting data:', { exportConfig, data: selectedData });
      
      // In a real application, this would trigger the actual export
      alert(`Export de ${selectedData?.length} anomalie(s) en format ${exportConfig?.format?.toUpperCase()} lancé avec succès !`);
      
      setIsLoading(false);
    }, 2000);
  };

  const handleLogout = () => {
    // Handle logout logic
    console.log('Logout requested');
  };

  return (
    <>
      <Helmet>
        <title>Recherche Historique - AnomalyTracker</title>
        <meta name="description" content="Recherche et analyse des anomalies historiques avec filtres avancés et export de données" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationHeader 
          userRole="admin" 
          userName="Admin Système"
          onLogout={handleLogout}
        />
        <RoleBasedTabNavigation userRole="admin" />
        <BreadcrumbTrail userRole="admin" />

        <main className="container mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Recherche Historique
                </h1>
                <p className="text-muted-foreground">
                  Explorez et analysez l'historique complet des anomalies avec des outils de recherche avancés
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => window.location?.reload()}
                  iconName="RefreshCw"
                  iconPosition="left"
                  loading={isLoading}
                >
                  Actualiser
                </Button>
                <Button
                  variant="default"
                  onClick={() => setIsExportModalOpen(true)}
                  disabled={selectedItems?.length === 0}
                  iconName="Download"
                  iconPosition="left"
                >
                  Exporter ({selectedItems?.length})
                </Button>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <SearchFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={handleClearFilters}
            onSaveSearch={handleSaveSearch}
            savedSearches={savedSearches}
            onLoadSearch={handleLoadSearch}
          />

          {/* Results Summary */}
          <div className="mb-6">
            <div className="flex items-center justify-between bg-card border border-border rounded-lg p-4">
              <div className="flex items-center gap-4">
                <Icon name="Search" size={20} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {sortedResults?.length} résultat(s) trouvé(s)
                  {searchQuery && ` pour "${searchQuery}"`}
                </span>
              </div>
              {sortedResults?.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Filter" size={16} />
                  <span>
                    Trié par {sortConfig?.key === 'createdAt' ? 'date' : sortConfig?.key} 
                    ({sortConfig?.direction === 'asc' ? 'croissant' : 'décroissant'})
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Results Table */}
          <ResultsTable
            results={paginatedResults}
            selectedItems={selectedItems}
            onSelectionChange={setSelectedItems}
            sortConfig={sortConfig}
            onSort={handleSort}
            onViewDetails={handleViewDetails}
            onExport={() => setIsExportModalOpen(true)}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={sortedResults?.length}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
                onItemsPerPageChange={(newItemsPerPage) => {
                  setItemsPerPage(newItemsPerPage);
                  setCurrentPage(1);
                }}
              />
            </div>
          )}
        </main>

        {/* Modals */}
        <ExportModal
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          selectedItems={selectedItems}
          onExport={handleExport}
        />

        <DetailsModal
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          anomaly={selectedAnomaly}
        />
      </div>
    </>
  );
};

export default AdminHistoricalSearch;