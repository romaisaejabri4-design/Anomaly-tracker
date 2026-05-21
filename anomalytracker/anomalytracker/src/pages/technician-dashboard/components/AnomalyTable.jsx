import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AnomalyTable = ({ 
  anomalies, 
  onStatusUpdate, 
  onRemarksUpdate, 
  onPhotoClick,
  sortConfig,
  onSort,
  className = '' 
}) => {
  const [editingRemarks, setEditingRemarks] = useState({});
  const [savingRemarks, setSavingRemarks] = useState({});

  const statusOptions = [
    { value: 'not-resolved', label: 'Non Résolu' },
    { value: 'in-progress', label: 'En Cours' },
    { value: 'resolved', label: 'Résolu' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'not-resolved': { label: 'Non Résolu', color: 'bg-error/10 text-error border-error/20' },
      'in-progress': { label: 'En Cours', color: 'bg-warning/10 text-warning border-warning/20' },
      'resolved': { label: 'Résolu', color: 'bg-success/10 text-success border-success/20' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.['not-resolved'];
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getServiceTypeBadge = (type) => {
    const typeConfig = {
      'electrical': { label: 'Électrique', color: 'bg-blue-100 text-blue-800' },
      'plumbing': { label: 'Plomberie', color: 'bg-green-100 text-green-800' },
      'hvac': { label: 'CVC', color: 'bg-purple-100 text-purple-800' },
      'network': { label: 'Réseau', color: 'bg-orange-100 text-orange-800' },
      'security': { label: 'Sécurité', color: 'bg-red-100 text-red-800' }
    };
    
    const config = typeConfig?.[type] || { label: type, color: 'bg-gray-100 text-gray-800' };
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const formatDateTime = (date) => {
    return {
      absolute: date?.toLocaleString('fr-FR'),
      relative: getRelativeTime(date)
    };
  };

  const getRelativeTime = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'À l\'instant';
    if (diffInMinutes < 60) return `Il y a ${diffInMinutes} min`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `Il y a ${diffInDays}j`;
    
    return date?.toLocaleDateString('fr-FR');
  };

  const handleSort = (column) => {
    const direction = sortConfig?.column === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.column !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-text-secondary" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const handleRemarksEdit = (anomalyId, value) => {
    setEditingRemarks(prev => ({ ...prev, [anomalyId]: value }));
    
    // Debounced auto-save
    clearTimeout(window[`remarksTimeout_${anomalyId}`]);
    window[`remarksTimeout_${anomalyId}`] = setTimeout(async () => {
      const currentAnomaly = anomalies?.find(a => a?.id === anomalyId);
      if (value !== currentAnomaly?.remarks) {
        setSavingRemarks(prev => ({ ...prev, [anomalyId]: true }));
        try {
          await onRemarksUpdate(anomalyId, value);
        } finally {
          setSavingRemarks(prev => ({ ...prev, [anomalyId]: false }));
        }
      }
    }, 1000);
  };

  return (
    <div className={`bg-surface border border-enterprise rounded-lg overflow-hidden ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-enterprise">
            <tr>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('id')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>ID</span>
                  {getSortIcon('id')}
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('serviceType')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Type</span>
                  {getSortIcon('serviceType')}
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('createdAt')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Date</span>
                  {getSortIcon('createdAt')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-primary">
                Description
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-primary">
                Photo
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-primary hover:text-primary transition-colors"
                >
                  <span>Statut</span>
                  {getSortIcon('status')}
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-primary">
                Remarques
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-primary">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-enterprise">
            {anomalies?.map((anomaly) => {
              const dateTime = formatDateTime(anomaly?.createdAt);
              const currentRemarks = editingRemarks?.[anomaly?.id] ?? anomaly?.remarks ?? '';
              
              return (
                <tr key={anomaly?.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <span className="text-sm font-mono text-text-primary">
                      #{anomaly?.id}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {getServiceTypeBadge(anomaly?.serviceType)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="text-sm text-text-primary">
                        {dateTime?.relative}
                      </span>
                      <span className="text-xs text-text-secondary">
                        {dateTime?.absolute}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="text-sm text-text-primary line-clamp-2">
                      {anomaly?.description}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {anomaly?.photo ? (
                      <button
                        onClick={() => onPhotoClick(anomaly?.photo)}
                        className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted hover:opacity-90 transition-opacity group"
                      >
                        <Image
                          src={anomaly?.photo}
                          alt={`Anomalie ${anomaly?.id}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <Icon 
                            name="ZoomIn" 
                            size={16} 
                            className="text-white opacity-0 group-hover:opacity-100 transition-opacity" 
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                        <Icon name="ImageOff" size={16} className="text-text-secondary" />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-32">
                      <Select
                        options={statusOptions}
                        value={anomaly?.status}
                        onChange={(value) => onStatusUpdate(anomaly?.id, value)}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative w-48">
                      <textarea
                        value={currentRemarks}
                        onChange={(e) => handleRemarksEdit(anomaly?.id, e?.target?.value)}
                        placeholder="Ajouter des remarques..."
                        className="w-full px-2 py-1 text-sm border border-enterprise rounded bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none"
                        rows={2}
                      />
                      {savingRemarks?.[anomaly?.id] && (
                        <div className="absolute top-1 right-1">
                          <Icon name="Loader2" size={12} className="text-primary animate-spin" />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="MessageSquare"
                        onClick={() => {/* Handle comments */}}
                      >
                        <span className="sr-only">Commentaires</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Share"
                        onClick={() => {/* Handle share */}}
                      >
                        <span className="sr-only">Partager</span>
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnomalyTable;