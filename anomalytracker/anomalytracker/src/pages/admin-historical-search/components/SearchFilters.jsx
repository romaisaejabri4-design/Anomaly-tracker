import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ 
  searchQuery, 
  onSearchChange, 
  filters, 
  onFiltersChange, 
  onClearFilters,
  onSaveSearch,
  savedSearches,
  onLoadSearch 
}) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [searchName, setSearchName] = useState('');

  const serviceTypeOptions = [
    { value: 'electrical', label: 'Électrique' },
    { value: 'plumbing', label: 'Plomberie' },
    { value: 'hvac', label: 'CVC' },
    { value: 'network', label: 'Réseau' },
    { value: 'security', label: 'Sécurité' },
    { value: 'cleaning', label: 'Nettoyage' }
  ];

  const technicianOptions = [
    { value: 'jean-martin', label: 'Jean Martin' },
    { value: 'marie-dubois', label: 'Marie Dubois' },
    { value: 'pierre-bernard', label: 'Pierre Bernard' },
    { value: 'sophie-laurent', label: 'Sophie Laurent' },
    { value: 'luc-moreau', label: 'Luc Moreau' }
  ];

  const statusOptions = [
    { value: 'waiting', label: 'En attente' },
    { value: 'in-progress', label: 'En cours' },
    { value: 'resolved', label: 'Résolu' },
    { value: 'unresolved', label: 'Non résolu' }
  ];

  const handleSaveSearch = () => {
    if (searchName?.trim()) {
      onSaveSearch(searchName?.trim(), { searchQuery, ...filters });
      setSearchName('');
      setShowSaveDialog(false);
    }
  };

  const handleStatusChange = (status, checked) => {
    const newStatuses = checked 
      ? [...(filters?.statuses || []), status]
      : (filters?.statuses || [])?.filter(s => s !== status);
    
    onFiltersChange({ ...filters, statuses: newStatuses });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Main Search Bar */}
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Rechercher par ID, description, remarques..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            iconName={isAdvancedOpen ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Filtres avancés
          </Button>
          <Button
            variant="ghost"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Effacer
          </Button>
        </div>
      </div>
      {/* Saved Searches */}
      {savedSearches?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-sm text-muted-foreground">Recherches sauvegardées:</span>
          {savedSearches?.map((search) => (
            <Button
              key={search?.id}
              variant="outline"
              size="sm"
              onClick={() => onLoadSearch(search)}
              className="text-xs"
            >
              {search?.name}
            </Button>
          ))}
        </div>
      )}
      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <div className="border-t border-border pt-4 space-y-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="date"
              label="Date de début"
              value={filters?.startDate || ''}
              onChange={(e) => onFiltersChange({ ...filters, startDate: e?.target?.value })}
            />
            <Input
              type="date"
              label="Date de fin"
              value={filters?.endDate || ''}
              onChange={(e) => onFiltersChange({ ...filters, endDate: e?.target?.value })}
            />
          </div>

          {/* Service Type and Technician */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Type de service"
              placeholder="Sélectionner les types..."
              multiple
              searchable
              clearable
              options={serviceTypeOptions}
              value={filters?.serviceTypes || []}
              onChange={(value) => onFiltersChange({ ...filters, serviceTypes: value })}
            />
            <Select
              label="Technicien assigné"
              placeholder="Sélectionner les techniciens..."
              multiple
              searchable
              clearable
              options={technicianOptions}
              value={filters?.technicians || []}
              onChange={(value) => onFiltersChange({ ...filters, technicians: value })}
            />
          </div>

          {/* Status Checkboxes */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Statut
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {statusOptions?.map((status) => (
                <Checkbox
                  key={status?.value}
                  label={status?.label}
                  checked={(filters?.statuses || [])?.includes(status?.value)}
                  onChange={(e) => handleStatusChange(status?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Priority and Resolution Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Priorité"
              placeholder="Toutes les priorités"
              options={[
                { value: 'low', label: 'Faible' },
                { value: 'medium', label: 'Moyenne' },
                { value: 'high', label: 'Élevée' },
                { value: 'critical', label: 'Critique' }
              ]}
              value={filters?.priority || ''}
              onChange={(value) => onFiltersChange({ ...filters, priority: value })}
            />
            <Select
              label="Temps de résolution"
              placeholder="Toutes les durées"
              options={[
                { value: '0-1', label: 'Moins d\'1 heure' },
                { value: '1-4', label: '1-4 heures' },
                { value: '4-24', label: '4-24 heures' },
                { value: '24+', label: 'Plus de 24 heures' }
              ]}
              value={filters?.resolutionTime || ''}
              onChange={(value) => onFiltersChange({ ...filters, resolutionTime: value })}
            />
          </div>

          {/* Save Search */}
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            {!showSaveDialog ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSaveDialog(true)}
                iconName="Bookmark"
                iconPosition="left"
              >
                Sauvegarder cette recherche
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Nom de la recherche..."
                  value={searchName}
                  onChange={(e) => setSearchName(e?.target?.value)}
                  className="w-48"
                />
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSaveSearch}
                  disabled={!searchName?.trim()}
                >
                  Sauvegarder
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowSaveDialog(false);
                    setSearchName('');
                  }}
                >
                  Annuler
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;