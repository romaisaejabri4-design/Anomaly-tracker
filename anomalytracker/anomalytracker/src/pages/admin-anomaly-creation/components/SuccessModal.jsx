import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SuccessModal = ({ 
  isOpen, 
  onClose, 
  anomalyId, 
  serviceType,
  onCreateAnother 
}) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleViewDashboard = () => {
    navigate('/admin-analytics-dashboard');
  };

  const handleViewHistory = () => {
    navigate('/admin-historical-search');
  };

  const formatAnomalyId = (id) => {
    return `ANO-${String(id)?.padStart(6, '0')}`;
  };

  const getServiceTypeLabel = (type) => {
    const labels = {
      'electrical': 'Électrique',
      'plumbing': 'Plomberie',
      'hvac': 'CVC',
      'network': 'Réseau IT',
      'security': 'Sécurité',
      'cleaning': 'Nettoyage',
      'equipment': 'Équipement',
      'structural': 'Structure',
      'other': 'Autre'
    };
    return labels?.[type] || type;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg p-8 max-w-lg w-full space-y-6">
        {/* Success Icon */}
        <div className="text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Anomalie créée avec succès !
          </h2>
          <p className="text-muted-foreground">
            Votre rapport d'anomalie a été enregistré et assigné
          </p>
        </div>

        {/* Anomaly Details */}
        <div className="bg-muted/30 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">ID d'anomalie</span>
            <span className="text-lg font-bold text-primary">
              {formatAnomalyId(anomalyId)}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Type de service</span>
            <span className="text-sm font-medium text-foreground">
              {getServiceTypeLabel(serviceType)}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Statut</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span className="text-sm font-medium text-warning">En attente</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Date de création</span>
            <span className="text-sm font-medium text-foreground">
              {new Date()?.toLocaleDateString('fr-FR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        {/* Next Steps */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Prochaines étapes</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} />
              <span>L'anomalie sera assignée à un technicien qualifié</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Bell" size={14} />
              <span>Vous recevrez des notifications de mise à jour</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="BarChart3" size={14} />
              <span>Suivez le progrès dans le tableau de bord</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={onCreateAnother}
              iconName="Plus"
              iconPosition="left"
              fullWidth
            >
              Créer une autre anomalie
            </Button>
            <Button
              variant="default"
              onClick={handleViewDashboard}
              iconName="BarChart3"
              iconPosition="left"
              fullWidth
            >
              Voir le tableau de bord
            </Button>
          </div>
          
          <Button
            variant="ghost"
            onClick={handleViewHistory}
            iconName="Search"
            iconPosition="left"
            fullWidth
          >
            Rechercher dans l'historique
          </Button>
        </div>

        {/* Close button */}
        <div className="text-center pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-muted-foreground"
          >
            Fermer cette fenêtre
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;