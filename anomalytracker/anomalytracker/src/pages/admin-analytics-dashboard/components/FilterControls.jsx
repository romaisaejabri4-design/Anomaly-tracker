import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterControls = ({ 
  dateRange, 
  setDateRange, 
  selectedDepartment, 
  setSelectedDepartment,
  selectedServiceType,
  setSelectedServiceType,
  onRefresh,
  onExport,
  isLoading 
}) => {
  const departments = [
    { value: 'all', label: 'Tous les départements' },
    { value: 'it', label: 'Informatique' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'facilities', label: 'Installations' },
    { value: 'security', label: 'Sécurité' }
  ];

  const serviceTypes = [
    { value: 'all', label: 'Tous les services' },
    { value: 'hardware', label: 'Matériel' },
    { value: 'software', label: 'Logiciel' },
    { value: 'network', label: 'Réseau' },
    { value: 'facilities', label: 'Installations' },
    { value: 'security', label: 'Sécurité' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Filter" size={18} className="text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Filtres et contrôles</h3>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            loading={isLoading}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Actualiser
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
          >
            Exporter CSV
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Date Range */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Période</label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              value={dateRange?.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e?.target?.value }))}
              className="text-sm"
            />
            <Input
              type="date"
              value={dateRange?.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e?.target?.value }))}
              className="text-sm"
            />
          </div>
        </div>

        {/* Department Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Département</label>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e?.target?.value)}
            className="w-full px-3 py-2 text-sm bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {departments?.map((dept) => (
              <option key={dept?.value} value={dept?.value}>
                {dept?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Service Type Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Type de service</label>
          <select
            value={selectedServiceType}
            onChange={(e) => setSelectedServiceType(e?.target?.value)}
            className="w-full px-3 py-2 text-sm bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {serviceTypes?.map((type) => (
              <option key={type?.value} value={type?.value}>
                {type?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Actions rapides</label>
          <div className="flex flex-col space-y-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const today = new Date();
                const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                setDateRange({
                  start: lastWeek?.toISOString()?.split('T')?.[0],
                  end: today?.toISOString()?.split('T')?.[0]
                });
              }}
              className="justify-start"
            >
              7 derniers jours
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const today = new Date();
                const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                setDateRange({
                  start: lastMonth?.toISOString()?.split('T')?.[0],
                  end: today?.toISOString()?.split('T')?.[0]
                });
              }}
              className="justify-start"
            >
              30 derniers jours
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;