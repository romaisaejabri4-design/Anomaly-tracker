import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterBar = ({ 
  onFiltersChange = () => {},
  activeFilters = {},
  resultCount = 0,
  className = '' 
}) => {
  const [filters, setFilters] = useState({
    status: '',
    serviceType: '',
    dateFrom: '',
    dateTo: '',
    search: '',
    ...activeFilters
  });

  const [searchDebounce, setSearchDebounce] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters(prev => ({ ...prev, search: searchDebounce }));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchDebounce]);

  // Emit filter changes
  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const statusOptions = [
    { value: '', label: 'Tous les statuts' },
    { value: 'non resolu', label: 'Non résolu' },
    { value: 'en cours', label: 'En cours' },
    { value: 'resolu', label: 'Résolu' }
  ];

  const serviceTypeOptions = [
    { value: '', label: 'Tous les services' },
    { value: 'IT', label: 'IT' },
    { value: 'Equipements aérogares', label: 'Equipements aérogares' },
    { value: 'Infrastructure', label: 'Infrastructure' },
  ];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      status: '',
      serviceType: '',
      dateFrom: '',
      dateTo: '',
      search: ''
    };
    setFilters(clearedFilters);
    setSearchDebounce('');
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.filter(value => value && value?.toString()?.trim() !== '')?.length;
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-4 shadow-enterprise ${className}`}>
      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
        {/* Status Filter */}
        <Select
          label="Statut"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => handleFilterChange('status', value)}
          placeholder="Sélectionner le statut"
        />

        {/* Service Type Filter */}
        <Select
          label="Type de service"
          options={serviceTypeOptions}
          value={filters?.serviceType}
          onChange={(value) => handleFilterChange('serviceType', value)}
          placeholder="Sélectionner le service"
        />

        {/* Date From */}
        <Input
          label="Date de début"
          type="date"
          value={filters?.dateFrom}
          onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
          placeholder="jj/mm/aaaa"
        />

        {/* Date To */}
        <Input
          label="Date de fin"
          type="date"
          value={filters?.dateTo}
          onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
          placeholder="jj/mm/aaaa"
        />

        {/* Search */}
        <Input
          label="Recherche"
          type="search"
          value={searchDebounce}
          onChange={(e) => setSearchDebounce(e?.target?.value)}
          placeholder="Rechercher par ID, description..."
        />
      </div>
      {/* Filter Summary and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Active Filters and Result Count */}
        <div className="flex flex-wrap items-center gap-2">
          {activeFilterCount > 0 && (
            <>
              <span className="text-sm text-text-secondary">
                Filtres actifs:
              </span>
              <div className="flex flex-wrap gap-1">
                {filters?.status && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                    Statut: {statusOptions?.find(opt => opt?.value === filters?.status)?.label}
                    <button
                      onClick={() => handleFilterChange('status', '')}
                      className="hover:bg-primary/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                )}
                {filters?.serviceType && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                    Service: {serviceTypeOptions?.find(opt => opt?.value === filters?.serviceType)?.label}
                    <button
                      onClick={() => handleFilterChange('serviceType', '')}
                      className="hover:bg-accent/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                )}
                {filters?.dateFrom && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">
                    Depuis: {new Date(filters.dateFrom)?.toLocaleDateString('fr-FR')}
                    <button
                      onClick={() => handleFilterChange('dateFrom', '')}
                      className="hover:bg-secondary/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                )}
                {filters?.dateTo && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">
                    Jusqu'à: {new Date(filters.dateTo)?.toLocaleDateString('fr-FR')}
                    <button
                      onClick={() => handleFilterChange('dateTo', '')}
                      className="hover:bg-secondary/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                )}
                {filters?.search && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                    Recherche: "{filters?.search}"
                    <button
                      onClick={() => {
                        handleFilterChange('search', '');
                        setSearchDebounce('');
                      }}
                      className="hover:bg-success/20 rounded-full p-0.5"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
                className="text-text-secondary hover:text-text-primary"
              >
                Effacer tout
              </Button>
            </>
          )}
        </div>

        {/* Result Count */}
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Icon name="Search" size={16} />
          <span>
            {resultCount?.toLocaleString('fr-FR')} résultat{resultCount !== 1 ? 's' : ''} trouvé{resultCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;