import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const DetailsModal = ({ isOpen, onClose, anomaly }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showPhotoLightbox, setShowPhotoLightbox] = useState(false);

  if (!isOpen || !anomaly) return null;

  const getStatusBadge = (status) => {
    const statusConfig = {
      'waiting': { label: 'En attente', className: 'bg-warning/10 text-warning border-warning/20' },
      'in-progress': { label: 'En cours', className: 'bg-accent/10 text-accent border-accent/20' },
      'resolved': { label: 'Résolu', className: 'bg-success/10 text-success border-success/20' },
      'unresolved': { label: 'Non résolu', className: 'bg-error/10 text-error border-error/20' }
    };

    const config = statusConfig?.[status] || statusConfig?.['waiting'];
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config?.className}`}>
        {config?.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      'low': { label: 'Faible', className: 'bg-muted text-muted-foreground border-muted' },
      'medium': { label: 'Moyenne', className: 'bg-warning/10 text-warning border-warning/20' },
      'high': { label: 'Élevée', className: 'bg-error/10 text-error border-error/20' },
      'critical': { label: 'Critique', className: 'bg-error text-error-foreground border-error' }
    };

    const config = priorityConfig?.[priority] || priorityConfig?.['medium'];
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${config?.className}`}>
        {config?.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statusHistory = [
    {
      status: 'waiting',
      date: anomaly?.createdAt,
      user: 'Système',
      comment: 'Anomalie créée automatiquement'
    },
    {
      status: 'in-progress',
      date: new Date(Date.now() - 86400000 * 2)?.toISOString(),
      user: anomaly?.assignedTechnician,
      comment: 'Prise en charge de l\'anomalie'
    },
    {
      status: anomaly?.status,
      date: anomaly?.updatedAt || anomaly?.createdAt,
      user: anomaly?.assignedTechnician,
      comment: anomaly?.remarks || 'Mise à jour du statut'
    }
  ];

  const nextPhoto = () => {
    if (anomaly?.photos && currentPhotoIndex < anomaly?.photos?.length - 1) {
      setCurrentPhotoIndex(currentPhotoIndex + 1);
    }
  };

  const prevPhoto = () => {
    if (currentPhotoIndex > 0) {
      setCurrentPhotoIndex(currentPhotoIndex - 1);
    }
  };

  return (
    <>
      {/* Main Modal */}
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Anomalie #{anomaly?.id}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {anomaly?.serviceType} • Créée le {formatDate(anomaly?.createdAt)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
            />
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
            <div className="p-6 space-y-6">
              {/* Status and Priority */}
              <div className="flex flex-wrap items-center gap-4">
                {getStatusBadge(anomaly?.status)}
                {getPriorityBadge(anomaly?.priority)}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="User" size={16} />
                  <span>{anomaly?.assignedTechnician || 'Non assigné'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="MapPin" size={16} />
                  <span>{anomaly?.location || 'Localisation non spécifiée'}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {anomaly?.description}
                </p>
              </div>

              {/* Photos */}
              {anomaly?.photos && anomaly?.photos?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Photos ({anomaly?.photos?.length})
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {anomaly?.photos?.map((photo, index) => (
                      <div
                        key={index}
                        className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-smooth"
                        onClick={() => {
                          setCurrentPhotoIndex(index);
                          setShowPhotoLightbox(true);
                        }}
                      >
                        <Image
                          src={photo}
                          alt={`Anomalie ${anomaly?.id} - Photo ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Remarks */}
              {anomaly?.remarks && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Remarques</h3>
                  <div className="bg-muted/30 rounded-lg p-4">
                    <p className="text-muted-foreground">
                      {anomaly?.remarks}
                    </p>
                  </div>
                </div>
              )}

              {/* Technical Details */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Détails techniques</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-foreground">ID Anomalie:</span>
                      <span className="ml-2 text-sm text-muted-foreground font-mono">{anomaly?.id}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">Type de service:</span>
                      <span className="ml-2 text-sm text-muted-foreground">{anomaly?.serviceType}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">Priorité:</span>
                      <span className="ml-2 text-sm text-muted-foreground">{anomaly?.priority}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-foreground">Date de création:</span>
                      <span className="ml-2 text-sm text-muted-foreground">{formatDate(anomaly?.createdAt)}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">Dernière modification:</span>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {formatDate(anomaly?.updatedAt || anomaly?.createdAt)}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">Temps de résolution:</span>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {anomaly?.resolutionTime || 'En cours'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status History */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">Historique des statuts</h3>
                <div className="space-y-3">
                  {statusHistory?.map((entry, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getStatusBadge(entry?.status)}
                          <span className="text-sm text-muted-foreground">
                            par {entry?.user}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {entry?.comment}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(entry?.date)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Fermer
            </Button>
            <Button
              variant="default"
              iconName="Download"
              iconPosition="left"
            >
              Exporter cette anomalie
            </Button>
          </div>
        </div>
      </div>
      {/* Photo Lightbox */}
      {showPhotoLightbox && anomaly?.photos && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-60">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPhotoLightbox(false)}
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              iconName="X"
            />
            
            {anomaly?.photos?.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={prevPhoto}
                  disabled={currentPhotoIndex === 0}
                  className="absolute left-4 text-white hover:bg-white/20"
                  iconName="ChevronLeft"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={nextPhoto}
                  disabled={currentPhotoIndex === anomaly?.photos?.length - 1}
                  className="absolute right-4 text-white hover:bg-white/20"
                  iconName="ChevronRight"
                />
              </>
            )}

            <div className="max-w-4xl max-h-full">
              <Image
                src={anomaly?.photos?.[currentPhotoIndex]}
                alt={`Anomalie ${anomaly?.id} - Photo ${currentPhotoIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
              {currentPhotoIndex + 1} / {anomaly?.photos?.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DetailsModal;