import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import { Checkbox } from '../../../components/ui/Checkbox';

const ResultsTable = ({ 
  results, 
  selectedItems, 
  onSelectionChange, 
  sortConfig, 
  onSort,
  onViewDetails,
  onExport 
}) => {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const getStatusBadge = (status) => {
    const statusConfig = {
      'waiting': { label: 'En attente', className: 'bg-warning/10 text-warning border-warning/20' },
      'in-progress': { label: 'En cours', className: 'bg-accent/10 text-accent border-accent/20' },
      'resolved': { label: 'Résolu', className: 'bg-success/10 text-success border-success/20' },
      'unresolved': { label: 'Non résolu', className: 'bg-error/10 text-error border-error/20' }
    };

    const config = statusConfig?.[status] || statusConfig?.['waiting'];
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${config?.className}`}>
        {config?.label}
      </span>
    );
  };

  const getPriorityIcon = (priority) => {
    const priorityConfig = {
      'low': { icon: 'ArrowDown', color: 'text-muted-foreground' },
      'medium': { icon: 'Minus', color: 'text-warning' },
      'high': { icon: 'ArrowUp', color: 'text-error' },
      'critical': { icon: 'AlertTriangle', color: 'text-error' }
    };

    const config = priorityConfig?.[priority] || priorityConfig?.['medium'];
    return <Icon name={config?.icon} size={16} className={config?.color} />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(results?.map(item => item?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectItem = (itemId, checked) => {
    if (checked) {
      onSelectionChange([...selectedItems, itemId]);
    } else {
      onSelectionChange(selectedItems?.filter(id => id !== itemId));
    }
  };

  const toggleRowExpansion = (rowId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(rowId)) {
      newExpanded?.delete(rowId);
    } else {
      newExpanded?.add(rowId);
    }
    setExpandedRows(newExpanded);
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-foreground" />
      : <Icon name="ArrowDown" size={14} className="text-foreground" />;
  };

  if (results?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Aucun résultat trouvé
        </h3>
        <p className="text-muted-foreground mb-4">
          Essayez de modifier vos critères de recherche ou d'effacer les filtres.
        </p>
        <Button variant="outline" onClick={() => window.location?.reload()}>
          Réinitialiser la recherche
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header with Actions */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Checkbox
              checked={selectedItems?.length === results?.length}
              onChange={(e) => handleSelectAll(e?.target?.checked)}
              label={`${selectedItems?.length} sélectionné(s)`}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {results?.length} résultat(s)
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              disabled={selectedItems?.length === 0}
              iconName="Download"
              iconPosition="left"
            >
              Exporter
            </Button>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="w-12 p-3"></th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('id')}
                  className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-smooth"
                >
                  ID
                  {getSortIcon('id')}
                </button>
              </th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('serviceType')}
                  className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-smooth"
                >
                  Service
                  {getSortIcon('serviceType')}
                </button>
              </th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('createdAt')}
                  className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-smooth"
                >
                  Date
                  {getSortIcon('createdAt')}
                </button>
              </th>
              <th className="text-left p-3">Description</th>
              <th className="text-left p-3">
                <button
                  onClick={() => onSort('status')}
                  className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-smooth"
                >
                  Statut
                  {getSortIcon('status')}
                </button>
              </th>
              <th className="text-left p-3">Technicien</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {results?.map((item) => (
              <React.Fragment key={item?.id}>
                <tr className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="p-3">
                    <Checkbox
                      checked={selectedItems?.includes(item?.id)}
                      onChange={(e) => handleSelectItem(item?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {getPriorityIcon(item?.priority)}
                      <span className="font-mono text-sm">{item?.id}</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="text-sm font-medium">{item?.serviceType}</span>
                  </td>
                  <td className="p-3">
                    <span className="text-sm">{formatDate(item?.createdAt)}</span>
                  </td>
                  <td className="p-3 max-w-xs">
                    <p className="text-sm text-muted-foreground truncate">
                      {item?.description}
                    </p>
                  </td>
                  <td className="p-3">
                    {getStatusBadge(item?.status)}
                  </td>
                  <td className="p-3">
                    <span className="text-sm">{item?.assignedTechnician || 'Non assigné'}</span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleRowExpansion(item?.id)}
                        iconName={expandedRows?.has(item?.id) ? "ChevronUp" : "ChevronDown"}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetails(item)}
                        iconName="Eye"
                      />
                    </div>
                  </td>
                </tr>
                {expandedRows?.has(item?.id) && (
                  <tr className="bg-muted/20">
                    <td colSpan="8" className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Détails</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>Description complète:</strong> {item?.description}
                          </p>
                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>Remarques:</strong> {item?.remarks || 'Aucune remarque'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <strong>Temps de résolution:</strong> {item?.resolutionTime || 'En cours'}
                          </p>
                        </div>
                        {item?.photos && item?.photos?.length > 0 && (
                          <div>
                            <h4 className="font-medium text-foreground mb-2">Photos</h4>
                            <div className="flex gap-2">
                              {item?.photos?.slice(0, 3)?.map((photo, index) => (
                                <div key={index} className="w-16 h-16 rounded-lg overflow-hidden">
                                  <Image
                                    src={photo}
                                    alt={`Anomalie ${item?.id} - Photo ${index + 1}`}
                                    className="w-full h-full object-cover cursor-pointer hover:opacity-80 transition-smooth"
                                    onClick={() => onViewDetails(item)}
                                  />
                                </div>
                              ))}
                              {item?.photos?.length > 3 && (
                                <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                                  +{item?.photos?.length - 3}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden">
        {results?.map((item) => (
          <div key={item?.id} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={selectedItems?.includes(item?.id)}
                  onChange={(e) => handleSelectItem(item?.id, e?.target?.checked)}
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {getPriorityIcon(item?.priority)}
                    <span className="font-mono text-sm font-medium">{item?.id}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{item?.serviceType}</span>
                </div>
              </div>
              {getStatusBadge(item?.status)}
            </div>
            
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {item?.description}
            </p>
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatDate(item?.createdAt)}</span>
              <span>{item?.assignedTechnician || 'Non assigné'}</span>
            </div>
            
            <div className="flex items-center justify-end gap-2 mt-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onViewDetails(item)}
                iconName="Eye"
              >
                Détails
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsTable;