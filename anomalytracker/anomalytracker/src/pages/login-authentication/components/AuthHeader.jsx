import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-elevated">
          <Icon name="Activity" size={32} color="white" />
        </div>
      </div>

      {/* Title and Description */}
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">
          AnomalyTracker
        </h1>
        <p className="text-lg text-muted-foreground">
          Gestion d'Anomalies ONDA
        </p>
        <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4"></div>
      </div>

      {/* Welcome Message */}
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
        <p className="text-sm text-foreground font-medium mb-2">
          Bienvenue sur votre plateforme de gestion
        </p>
        <p className="text-xs text-muted-foreground">
          Connectez-vous pour accéder à votre tableau de bord personnalisé
        </p>
      </div>
    </div>
  );
};

export default AuthHeader;