import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AnomalyCard = ({ 
  anomaly, 
  onStatusUpdate, 
  onRemarksUpdate, 
  onPhotoClick,
  className = '' 
}) => {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [remarks, setRemarks] = useState(anomaly?.remarks || '');
  const [isSavingRemarks, setIsSavingRemarks] = useState(false);

  const statusOptions = [
    { value: 'not-resolved', label: 'Non Résolu', color: 'text-error' },
    { value: 'in-progress', label: 'En Cours', color: 'text-warning' },
    { value: 'resolved', label: 'Résolu', color: 'text-success' }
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

  const formatRelativeTime = (date) => {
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

  const handleStatusChange = async (newStatus) => {
    if (newStatus === anomaly?.status) return;
    
    setIsUpdatingStatus(true);
    try {
      await onStatusUpdate(anomaly?.id, newStatus);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleRemarksChange = (e) => {
    setRemarks(e?.target?.value);
    
    // Debounced auto-save
    clearTimeout(window.remarksTimeout);
    window.remarksTimeout = setTimeout(async () => {
      if (remarks !== anomaly?.remarks) {
        setIsSavingRemarks(true);
        try {
          await onRemarksUpdate(anomaly?.id, remarks);
        } finally {
          setIsSavingRemarks(false);
        }
      }
    }, 1000);
  };

  return (
    <div className={`bg-surface border border-enterprise rounded-lg p-4 shadow-enterprise hover:shadow-enterprise-md transition-enterprise ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-mono text-text-secondary">#{anomaly?.id}</span>
          {getServiceTypeBadge(anomaly?.serviceType)}
        </div>
        <span className="text-xs text-text-secondary">
          {formatRelativeTime(anomaly?.createdAt)}
        </span>
      </div>
      {/* Photo Thumbnail */}
      {anomaly?.photo && (
        <div className="mb-3">
          <button
            onClick={() => onPhotoClick(anomaly?.photo)}
            className="relative w-full h-32 rounded-lg overflow-hidden bg-muted hover:opacity-90 transition-enterprise group"
          >
            <Image
              src={anomaly?.photo}
              alt={`Anomalie ${anomaly?.id}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <Icon 
                name="ZoomIn" 
                size={24} 
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity" 
              />
            </div>
          </button>
        </div>
      )}
      {/* Description */}
      <div className="mb-3">
        <p className="text-sm text-text-primary line-clamp-3">
          {anomaly?.description}
        </p>
      </div>
      {/* Status */}
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">Statut</span>
          {getStatusBadge(anomaly?.status)}
        </div>
      </div>
      {/* Status Update */}
      <div className="mb-3">
        <Select
          label="Mettre à jour le statut"
          options={statusOptions}
          value={anomaly?.status}
          onChange={handleStatusChange}
          disabled={isUpdatingStatus}
          className="text-sm"
        />
      </div>
      {/* Remarks */}
      <div className="mb-3">
        <label className="block text-xs font-medium text-text-secondary mb-1">
          Remarques
          {isSavingRemarks && (
            <span className="ml-2 text-primary">
              <Icon name="Loader2" size={12} className="animate-spin inline" />
            </span>
          )}
        </label>
        <textarea
          value={remarks}
          onChange={handleRemarksChange}
          placeholder="Ajouter des remarques..."
          className="w-full px-3 py-2 text-sm border border-enterprise rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
          rows={2}
        />
      </div>
      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-enterprise">
        <span className="text-xs text-text-secondary">
          Créé le {anomaly?.createdAt?.toLocaleDateString('fr-FR')}
        </span>
        <div className="flex items-center space-x-2">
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
      </div>
    </div>
  );
};

export default AnomalyCard;