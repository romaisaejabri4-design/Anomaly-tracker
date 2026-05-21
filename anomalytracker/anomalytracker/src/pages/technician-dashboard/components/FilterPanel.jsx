import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange,
  className = '' 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'not-resolved', label: 'Non Résolu' },
    { value: 'in-progress', label: 'En Cours' },
    { value: 'resolved', label: 'Résolu' }
  ];

  const serviceTypeOptions = [
    { value: 'all', label: 'Tous les services' },
    { value: 'electrical', label: 'Électrique' },
    { value: 'plumbing', label: 'Plomberie' },
    { value: 'hvac', label: 'CVC' },
    { value: 'network', label: 'Réseau' },
    { value: 'security', label: 'Sécurité' }
  ];

  const priorityOptions = [
    { value: 'high', label: 'Haute priorité' },
    { value: 'medium', label: 'Priorité moyenne' },
    { value: 'low', label: 'Faible priorité' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
  };

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const handleResetFilters = () => {
    const resetFilters = {
      search: '',
      status: 'all',
      serviceType: 'all',
      dateFrom: '',
      dateTo: '',
      priority: [],
      assignedToMe: false
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const handlePriorityChange = (priority, checked) => {
    const updatedPriorities = checked
      ? [...localFilters?.priority, priority]
      : localFilters?.priority?.filter(p => p !== priority);
    
    handleFilterChange('priority', updatedPriorities);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-[1020] bg-black/50 transition-opacity duration-200 lg:hidden"
        onClick={onClose}
      />
      {/* Filter Panel */}
      <div className={`
        fixed left-0 top-0 bottom-0 z-[1021] w-80 max-w-[85vw] bg-surface shadow-enterprise-lg transform transition-transform duration-200 ease-out overflow-y-auto
        lg:relative lg:w-full lg:max-w-none lg:shadow-none lg:transform-none lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${className}
      `}>
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-enterprise p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">
              Filtres
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <Icon name="X" size={18} />
            </Button>
          </div>
        </div>

        {/* Filter Content */}
        <div className="p-4 lg:p-6 space-y-6">
          {/* Search */}
          <div>
            <Input
              label="Recherche"
              type="search"
              placeholder="Rechercher dans les anomalies..."
              value={localFilters?.search}
              onChange={(e) => handleFilterChange('search', e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Status Filter */}
          <div>
            <Select
              label="Statut"
              options={statusOptions}
              value={localFilters?.status}
              onChange={(value) => handleFilterChange('status', value)}
            />
          </div>

          {/* Service Type Filter */}
          <div>
            <Select
              label="Type de service"
              options={serviceTypeOptions}
              value={localFilters?.serviceType}
              onChange={(value) => handleFilterChange('serviceType', value)}
            />
          </div>

          {/* Date Range */}
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3">
              Période
            </h3>
            <div className="space-y-3">
              <Input
                label="Date de début"
                type="date"
                value={localFilters?.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
              />
              <Input
                label="Date de fin"
                type="date"
                value={localFilters?.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
              />
            </div>
          </div>

          {/* Priority Filter */}
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3">
              Priorité
            </h3>
            <div className="space-y-2">
              {priorityOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={localFilters?.priority?.includes(option?.value)}
                  onChange={(e) => handlePriorityChange(option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3">
              Options
            </h3>
            <Checkbox
              label="Assignées à moi uniquement"
              checked={localFilters?.assignedToMe}
              onChange={(e) => handleFilterChange('assignedToMe', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-surface border-t border-enterprise p-4 lg:p-6">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleResetFilters}
              className="flex-1"
            >
              Réinitialiser
            </Button>
            <Button
              variant="default"
              onClick={handleApplyFilters}
              className="flex-1"
            >
              Appliquer
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;