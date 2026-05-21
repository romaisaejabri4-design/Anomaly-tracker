import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatusUpdateButtons = ({ 
  currentStatus, 
  anomalyId, 
  onStatusUpdate, 
  isUpdating = false,
  size = 'sm'
}) => {
  const [showConfirmation, setShowConfirmation] = useState(null);

  const getAvailableActions = (status) => {
    const actions = [];
    
    if (status !== 'in-progress') {
      actions?.push({
        key: 'in-progress',
        label: 'Marquer en cours',
        icon: 'Play',
        variant: 'outline',
        requiresConfirmation: false
      });
    }
    
    if (status !== 'resolved') {
      actions?.push({
        key: 'resolved',
        label: 'Marquer résolu',
        icon: 'CheckCircle',
        variant: 'success',
        requiresConfirmation: false
      });
    }
    
    if (status !== 'unresolved') {
      actions?.push({
        key: 'unresolved',
        label: 'Marquer non résolu',
        icon: 'XCircle',
        variant: 'destructive',
        requiresConfirmation: true
      });
    }
    
    return actions;
  };

  const handleActionClick = (action) => {
    if (action?.requiresConfirmation) {
      setShowConfirmation(action);
    } else {
      onStatusUpdate(anomalyId, action?.key);
    }
  };

  const handleConfirmAction = () => {
    if (showConfirmation) {
      onStatusUpdate(anomalyId, showConfirmation?.key);
      setShowConfirmation(null);
    }
  };

  const handleCancelAction = () => {
    setShowConfirmation(null);
  };

  const actions = getAvailableActions(currentStatus);

  if (actions?.length === 0) {
    return null;
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {actions?.map((action) => (
          <Button
            key={action?.key}
            variant={action?.variant}
            size={size}
            onClick={() => handleActionClick(action)}
            disabled={isUpdating}
            loading={isUpdating}
            iconName={action?.icon}
            iconPosition="left"
            iconSize={size === 'sm' ? 14 : 16}
          >
            {action?.label}
          </Button>
        ))}
      </div>
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCancelAction}
          />
          
          {/* Modal */}
          <div className="relative z-10 bg-card border border-border rounded-lg shadow-elevated max-w-md mx-4 p-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Confirmer l'action
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Êtes-vous sûr de vouloir marquer cette anomalie comme "{showConfirmation?.label?.toLowerCase()}" ? 
                  Cette action peut nécessiter une justification.
                </p>
                <div className="flex space-x-3">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleConfirmAction}
                    iconName={showConfirmation?.icon}
                    iconPosition="left"
                  >
                    Confirmer
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancelAction}
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StatusUpdateButtons;