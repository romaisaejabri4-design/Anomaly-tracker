import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters, onRefresh }) => {
  if (hasFilters) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Aucune anomalie trouvée
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Aucune anomalie ne correspond aux critères de recherche actuels. 
          Essayez de modifier vos filtres ou d'effacer tous les filtres.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Effacer les filtres
          </Button>
          <Button
            variant="default"
            onClick={onRefresh}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Actualiser
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-12 text-center">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="CheckCircle" size={24} className="text-primary" />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2">
        Aucune anomalie en attente
      </h3>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        Excellent travail ! Il n'y a actuellement aucune anomalie dans votre file d'attente. 
        Vérifiez régulièrement pour de nouvelles tâches.
      </p>
      <Button
        variant="default"
        onClick={onRefresh}
        iconName="RefreshCw"
        iconPosition="left"
      >
        Vérifier les nouvelles anomalies
      </Button>
    </div>
  );
};

export default EmptyState;