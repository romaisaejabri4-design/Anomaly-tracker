import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  isCollapsed, 
  onToggleCollapse,
  onClearFilters 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [searchDebounce, setSearchDebounce] = useState(null);

  const statusOptions = [
    { value: '', label: 'Tous les statuts' },
    { value: 'waiting', label: 'En attente' },
    { value: 'in-progress', label: 'En cours' },
    { value: 'resolved', label: 'Résolu' },
    { value: 'unresolved', label: 'Non résolu' }
  ];

  const serviceTypeOptions = [
    { value: '', label: 'Tous les types' },
    { value: 'electrical', label: 'Électricité' },
    { value: 'plumbing', label: 'Plomberie' },
    { value: 'hvac', label: 'Climatisation' },
    { value: 'network', label: 'Réseau' },
    { value: 'security', label: 'Sécurité' },
    { value: 'maintenance', label: 'Maintenance' }
  ];

  // Debounced search
  useEffect(() => {
    if (searchDebounce) {
      clearTimeout(searchDebounce);
    }
    
    const timeout = setTimeout(() => {
      onFiltersChange(localFilters);
    }, 300);
    
    setSearchDebounce(timeout);

    return () => {
      if (searchDebounce) {
        clearTimeout(searchDebounce);
      }
    };
  }, [localFilters?.search]);

  // Immediate update for non-search filters
  useEffect(() => {
    if (localFilters?.status !== filters?.status || 
        localFilters?.serviceType !== filters?.serviceType ||
        localFilters?.dateFrom !== filters?.dateFrom ||
        localFilters?.dateTo !== filters?.dateTo) {
      onFiltersChange(localFilters);
    }
  }, [localFilters?.status, localFilters?.serviceType, localFilters?.dateFrom, localFilters?.dateTo]);

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearAll = () => {
    const clearedFilters = {
      search: '',
      status: '',
      serviceType: '',
      dateFrom: '',
      dateTo: ''
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  const hasActiveFilters = localFilters?.search || localFilters?.status || 
                          localFilters?.serviceType || localFilters?.dateFrom || localFilters?.dateTo;

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="font-medium text-foreground">Filtres</h3>
          {hasActiveFilters && (
            <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
              Actifs
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearAll}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
              Effacer
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name={isCollapsed ? "ChevronDown" : "ChevronUp"} size={16} />
          </Button>
        </div>
      </div>
      {/* Filter Content */}
      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* Search */}
          <div>
            <Input
              type="search"
              placeholder="Rechercher dans les descriptions..."
              value={localFilters?.search}
              onChange={(e) => handleFilterChange('search', e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Status and Service Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Statut"
              options={statusOptions}
              value={localFilters?.status}
              onChange={(value) => handleFilterChange('status', value)}
            />
            <Select
              label="Type de service"
              options={serviceTypeOptions}
              value={localFilters?.serviceType}
              onChange={(value) => handleFilterChange('serviceType', value)}
            />
          </div>

          {/* Date Range Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              label="Date de début"
              value={localFilters?.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
            />
            <Input
              type="date"
              label="Date de fin"
              value={localFilters?.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;