import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Image from '../../../components/AppImage';
import StatusBadge from './StatusBadge';
import StatusUpdateButtons from './StatusUpdateButtons';
import RemarksEditor from './RemarksEditor';
import PhotoLightbox from './PhotoLightbox';

const AnomalyTable = ({ 
  anomalies, 
  sortConfig, 
  onSort, 
  onStatusUpdate, 
  onRemarksUpdate,
  isUpdating,
  isSaving 
}) => {
  const [editingRemarks, setEditingRemarks] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const handleSort = (column) => {
    onSort(column);
  };

  const handleRemarksEdit = (anomalyId, isEditing) => {
    setEditingRemarks(isEditing ? anomalyId : null);
  };

  const handlePhotoClick = (photo, anomalyId) => {
    setLightboxPhoto({ ...photo, anomalyId });
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getServiceTypeLabel = (type) => {
    const labels = {
      electrical: 'Électricité',
      plumbing: 'Plomberie',
      hvac: 'Climatisation',
      network: 'Réseau',
      security: 'Sécurité',
      maintenance: 'Maintenance'
    };
    return labels?.[type] || type;
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('id')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth"
                >
                  <span>ID</span>
                  {getSortIcon('id')}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('serviceType')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth"
                >
                  <span>Type de service</span>
                  {getSortIcon('serviceType')}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('announcementDate')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth"
                >
                  <span>Date d'annonce</span>
                  {getSortIcon('announcementDate')}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Description</th>
              <th className="text-left p-4 font-medium text-foreground">Photo</th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-primary transition-smooth"
                >
                  <span>Statut</span>
                  {getSortIcon('status')}
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Remarques</th>
              <th className="text-left p-4 font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {anomalies?.map((anomaly) => (
              <tr key={anomaly?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                <td className="p-4">
                  <span className="font-mono text-sm text-foreground">#{anomaly?.id}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{getServiceTypeLabel(anomaly?.serviceType)}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{formatDate(anomaly?.announcementDate)}</span>
                </td>
                <td className="p-4 max-w-xs">
                  <p className="text-sm text-foreground line-clamp-2">{anomaly?.description}</p>
                </td>
                <td className="p-4">
                  {anomaly?.photo ? (
                    <button
                      onClick={() => handlePhotoClick(anomaly?.photo, anomaly?.id)}
                      className="w-12 h-12 rounded-lg overflow-hidden border border-border hover:border-primary transition-smooth"
                    >
                      <Image
                        src={anomaly?.photo?.url}
                        alt={`Photo anomalie ${anomaly?.id}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Icon name="ImageOff" size={16} className="text-muted-foreground" />
                    </div>
                  )}
                </td>
                <td className="p-4">
                  <StatusBadge status={anomaly?.status} size="sm" />
                </td>
                <td className="p-4 max-w-xs">
                  <RemarksEditor
                    anomalyId={anomaly?.id}
                    initialRemarks={anomaly?.remarks}
                    onSave={onRemarksUpdate}
                    isEditing={editingRemarks === anomaly?.id}
                    onEditToggle={(isEditing) => handleRemarksEdit(anomaly?.id, isEditing)}
                    isSaving={isSaving === anomaly?.id}
                  />
                </td>
                <td className="p-4">
                  <StatusUpdateButtons
                    currentStatus={anomaly?.status}
                    anomalyId={anomaly?.id}
                    onStatusUpdate={onStatusUpdate}
                    isUpdating={isUpdating === anomaly?.id}
                    size="sm"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {anomalies?.map((anomaly) => (
          <div key={anomaly?.id} className="bg-card border border-border rounded-lg p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-sm font-medium text-foreground">#{anomaly?.id}</span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{getServiceTypeLabel(anomaly?.serviceType)}</span>
              </div>
              <StatusBadge status={anomaly?.status} size="sm" />
            </div>

            {/* Date */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Calendar" size={14} />
              <span>{formatDate(anomaly?.announcementDate)}</span>
            </div>

            {/* Description */}
            <div>
              <p className="text-sm text-foreground">{anomaly?.description}</p>
            </div>

            {/* Photo */}
            {anomaly?.photo && (
              <div>
                <button
                  onClick={() => handlePhotoClick(anomaly?.photo, anomaly?.id)}
                  className="w-20 h-20 rounded-lg overflow-hidden border border-border hover:border-primary transition-smooth"
                >
                  <Image
                    src={anomaly?.photo?.url}
                    alt={`Photo anomalie ${anomaly?.id}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>
            )}

            {/* Remarks */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Remarques</h4>
              <RemarksEditor
                anomalyId={anomaly?.id}
                initialRemarks={anomaly?.remarks}
                onSave={onRemarksUpdate}
                isEditing={editingRemarks === anomaly?.id}
                onEditToggle={(isEditing) => handleRemarksEdit(anomaly?.id, isEditing)}
                isSaving={isSaving === anomaly?.id}
              />
            </div>

            {/* Actions */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Actions</h4>
              <StatusUpdateButtons
                currentStatus={anomaly?.status}
                anomalyId={anomaly?.id}
                onStatusUpdate={onStatusUpdate}
                isUpdating={isUpdating === anomaly?.id}
                size="sm"
              />
            </div>
          </div>
        ))}
      </div>
      {/* Photo Lightbox */}
      <PhotoLightbox
        photo={lightboxPhoto}
        isOpen={!!lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        anomalyId={lightboxPhoto?.anomalyId}
      />
    </>
  );
};

export default AnomalyTable;