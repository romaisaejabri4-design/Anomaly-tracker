import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';
import { API_BASE } from '../../../api';
import { generateInterventionForm } from '../../../utils/pdfGenerator';

const AnomalyDetailModal = ({ 
  anomaly = null,
  isOpen = false,
  onClose = () => {},
  className = '' 
}) => {
  const [imageModalOpen, setImageModalOpen] = useState({
    isOpen: false,
    src: '',
    title: ''
  });
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const handleExportPdf = async () => {
    if (!anomaly) return;
    setIsExportingPdf(true);
    try {
      await generateInterventionForm(anomaly);
    } catch (error) {
      console.error("Failed to generate PDF", error);
    }
    setIsExportingPdf(false);
  };

  if (!isOpen || !anomaly) return null;

  const getStatusBadge = (status) => {
    const statusConfig = {
      'non resolu': { 
        label: 'Non résolu', 
        className: 'bg-error/10 text-error border-error/20',
        icon: 'AlertCircle'
      },
      'en cours': { 
        label: 'En cours', 
        className: 'bg-warning/10 text-warning border-warning/20',
        icon: 'Clock'
      },
      'resolu': { 
        label: 'Résolu', 
        className: 'bg-success/10 text-success border-success/20',
        icon: 'CheckCircle'
      }
    };

    const config = statusConfig[status?.toLowerCase()] || statusConfig['non resolu'];
    
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border ${config?.className}`}>
        <Icon name={config?.icon} size={16} />
        {config?.label}
      </div>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatResolutionTime = (createdAt, resolvedAt) => {
    if (!resolvedAt) return null;
    
    const created = new Date(createdAt);
    const resolved = new Date(resolvedAt);
    const diffMs = resolved - created;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffDays > 0) {
      return `${diffDays} jour${diffDays > 1 ? 's' : ''} et ${diffHours % 24} heure${(diffHours % 24) > 1 ? 's' : ''}`;
    }
    return `${diffHours} heure${diffHours > 1 ? 's' : ''}`;
  };

  const DetailItem = ({ label, children }) => (
    <div>
      <h3 className="text-base font-semibold text-text-secondary mb-2">{label}</h3>
      <div className="text-text-primary text-base">{children}</div>
    </div>
  );

  const PhotoCard = ({ title, src, alt }) => (
    <div>
      <h3 className="text-lg font-semibold text-text-primary mb-3">{title}</h3>
      <div className="bg-muted/30 rounded-lg p-3">
        {src ? (
          <div 
            className="relative w-full h-56 bg-muted rounded-md overflow-hidden cursor-pointer group"
            onClick={() => setImageModalOpen({isOpen: true, src, title})}
          >
            <Image
              src={`${API_BASE}${src}`}
              alt={alt}
              className="w-full h-full object-contain bg-black/5"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110">
                <Icon name="ZoomIn" size={28} className="text-white" />
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-56 bg-muted/50 rounded-md flex items-center justify-center">
            <p className="text-text-secondary italic">Aucune photo</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-0 z-[1030] flex items-center justify-center p-4 bg-black/60">
        <div 
          className="absolute inset-0"
          onClick={onClose}
        />
        
        <div className={`
          relative z-[1031] w-full max-w-6xl max-h-[95vh] bg-surface rounded-xl shadow-enterprise-xl overflow-hidden flex flex-col
          ${className || ''}
        `}>
            <header className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-2xl font-bold text-text-primary">Détails de l'Anomalie</h2>
              <div class="flex items-center gap-2">
                <Button
                    variant="outline"
                    onClick={handleExportPdf}
                    disabled={isExportingPdf}
                    loading={isExportingPdf}
                >
                    <Icon name="FileText" size={16} className="mr-2" />
                    {isExportingPdf ? 'Exportation...' : 'Exporter PDF'}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-text-secondary hover:text-text-primary hover:bg-muted/50"
                >
                  <Icon name="X" size={22} />
                </Button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: Details */}
              <div className="flex flex-col gap-6 pr-4">
                <div className="bg-muted/30 rounded-lg p-5">
                  <DetailItem label="État de l'anomalie">
                    <div className="flex items-center gap-3">
                      {getStatusBadge(anomaly?.etat)}
                      {anomaly?.date_resolution && (
                        <span className="text-sm text-text-secondary flex items-center gap-1.5">
                          <Icon name="Timer" size={14} />
                          Résolu en {formatResolutionTime(anomaly?.createdAt, anomaly?.date_resolution)}
                        </span>
                      )}
                    </div>
                  </DetailItem>
                </div>

                <div className="bg-muted/30 rounded-lg p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem label="Type de Service">
                    <p>{anomaly?.idService?.designation || 'Non spécifié'}</p>
                  </DetailItem>
                  <DetailItem label="Date de création">
                    <p>{formatDate(anomaly?.createdAt)}</p>
                  </DetailItem>
                  <DetailItem label="Date d'intervention">
                    <p>{anomaly?.date_resolution ? formatDate(anomaly.date_resolution) : '-'}</p>
                  </DetailItem>
                </div>
                
                <div className="bg-muted/30 rounded-lg p-5">
                  <DetailItem label="Nature de panne">
                    <p className="whitespace-pre-wrap">{anomaly?.nature_panne || 'Non spécifiée'}</p>
                  </DetailItem>
                </div>

                <div className="bg-muted/30 rounded-lg p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem label="Admin Déclarant">
                    <p>MLE: {anomaly?.mle_admin}</p>
                    <p>{anomaly?.prenom_admin} {anomaly?.nom_admin}</p>
                  </DetailItem>
                  <DetailItem label="Technicien Assigné">
                    {anomaly.mle_technicien ? (<>
                      <p>MLE: {anomaly.mle_technicien}</p>
                      <p>{anomaly.prenom_technicien} {anomaly.nom_technicien}</p>
                    </>) : (
                      <p className="text-text-secondary italic">Non assigné</p>
                    )}
                  </DetailItem>
                </div>
              </div>

              {/* Right Column: Media & Remarks */}
              <div className="flex flex-col gap-6">
                <div className="bg-muted/30 rounded-lg p-5">
                  <h3 className="text-xl font-semibold text-text-primary mb-4">Médias</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <PhotoCard 
                      title="Photo de la panne"
                      src={anomaly?.photo_panne}
                      alt={`Photo de la panne - Anomalie ${anomaly?.id}`}
                    />
                    <PhotoCard 
                      title="Photo de résolution"
                      src={anomaly?.photo_resolution}
                      alt={`Photo de résolution - Anomalie ${anomaly?.id}`}
                    />
                  </div>
                </div>
                
                {anomaly?.rapport && (
                  <div className="bg-muted/30 rounded-lg p-5">
                    <h3 className="text-xl font-semibold text-text-primary mb-4">Rapport du Technicien</h3>
                    <p className="text-text-primary whitespace-pre-wrap">{anomaly.rapport}</p>
                  </div>
                )}
              </div>
            </div>
        </div>
        
        {imageModalOpen.isOpen && (
          <div className="fixed inset-0 z-[1032] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 transition-opacity duration-300">
            <div className="max-w-4xl w-full max-h-[90vh] flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-white text-lg font-medium">{imageModalOpen.title}</h3>
                <button 
                  className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                  onClick={() => setImageModalOpen({isOpen: false, src: '', title: ''})}
                >
                  <Icon name="X" size={24} />
                </button>
              </div>
              <div className="bg-black/30 rounded-lg p-2 flex-1 flex items-center justify-center overflow-hidden">
                <img 
                  src={`${API_BASE}${imageModalOpen.src}`}
                  alt={imageModalOpen.title}
                  className="max-w-full max-h-[80vh] object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AnomalyDetailModal;