import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const StatusUpdateModal = ({ 
  isOpen, 
  anomaly, 
  onConfirm, 
  onCancel,
  className = '' 
}) => {
  const [newStatus, setNewStatus] = useState(anomaly?.status || 'not-resolved');
  const [isUpdating, setIsUpdating] = useState(false);

  const statusOptions = [
    { 
      value: 'not-resolved', 
      label: 'Non Résolu',
      description: 'L\'anomalie n\'a pas encore été traitée',
      color: 'text-error'
    },
    { 
      value: 'in-progress', 
      label: 'En Cours',
      description: 'L\'anomalie est en cours de traitement',
      color: 'text-warning'
    },
    { 
      value: 'resolved', 
      label: 'Résolu',
      description: 'L\'anomalie a été complètement résolue',
      color: 'text-success'
    }
  ];

  const currentStatusConfig = statusOptions?.find(s => s?.value === anomaly?.status);
  const newStatusConfig = statusOptions?.find(s => s?.value === newStatus);

  const handleConfirm = async () => {
    if (newStatus === anomaly?.status) {
      onCancel();
      return;
    }

    setIsUpdating(true);
    try {
      await onConfirm(anomaly?.id, newStatus);
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusIcon = (status) => {
    const icons = {
      'not-resolved': 'AlertCircle',
      'in-progress': 'Clock',
      'resolved': 'CheckCircle'
    };
    return icons?.[status] || 'AlertCircle';
  };

  const getStatusColor = (status) => {
    const colors = {
      'not-resolved': 'text-error',
      'in-progress': 'text-warning',
      'resolved': 'text-success'
    };
    return colors?.[status] || 'text-error';
  };

  if (!isOpen || !anomaly) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[1040] bg-black/50 transition-opacity duration-200" />
      {/* Modal */}
      <div className={`fixed inset-0 z-[1041] flex items-center justify-center p-4 ${className}`}>
        <div className="bg-surface rounded-lg shadow-enterprise-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-enterprise">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                <Icon name="Edit3" size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-text-primary">
                  Modifier le statut
                </h2>
                <p className="text-sm text-text-secondary">
                  Anomalie #{anomaly?.id}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onCancel}
              disabled={isUpdating}
            >
              <Icon name="X" size={18} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Current Status */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-2">
                Statut actuel
              </h3>
              <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <Icon 
                  name={getStatusIcon(anomaly?.status)} 
                  size={20} 
                  className={getStatusColor(anomaly?.status)} 
                />
                <div>
                  <span className={`font-medium ${getStatusColor(anomaly?.status)}`}>
                    {currentStatusConfig?.label}
                  </span>
                  <p className="text-xs text-text-secondary mt-1">
                    {currentStatusConfig?.description}
                  </p>
                </div>
              </div>
            </div>

            {/* New Status Selection */}
            <div>
              <Select
                label="Nouveau statut"
                description="Sélectionnez le nouveau statut pour cette anomalie"
                options={statusOptions}
                value={newStatus}
                onChange={setNewStatus}
              />
            </div>

            {/* Status Change Preview */}
            {newStatus !== anomaly?.status && (
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="ArrowRight" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-primary">
                    Changement de statut
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className={getStatusColor(anomaly?.status)}>
                    {currentStatusConfig?.label}
                  </span>
                  <Icon name="ArrowRight" size={14} className="text-text-secondary" />
                  <span className={getStatusColor(newStatus)}>
                    {newStatusConfig?.label}
                  </span>
                </div>
              </div>
            )}

            {/* Anomaly Details */}
            <div className="p-4 bg-muted/20 rounded-lg">
              <h4 className="text-sm font-medium text-text-primary mb-2">
                Détails de l'anomalie
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Type:</span>
                  <span className="text-text-primary capitalize">
                    {anomaly?.serviceType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Créée le:</span>
                  <span className="text-text-primary">
                    {anomaly?.createdAt?.toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-text-secondary">Description:</span>
                  <p className="text-text-primary mt-1 text-xs">
                    {anomaly?.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-enterprise">
            <Button
              variant="outline"
              onClick={onCancel}
              disabled={isUpdating}
            >
              Annuler
            </Button>
            <Button
              variant="default"
              onClick={handleConfirm}
              loading={isUpdating}
              disabled={newStatus === anomaly?.status}
            >
              Confirmer la modification
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatusUpdateModal;