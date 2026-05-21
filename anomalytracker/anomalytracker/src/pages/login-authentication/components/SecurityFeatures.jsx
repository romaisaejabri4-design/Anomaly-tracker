import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Authentification sécurisée',
      description: 'Chiffrement des données et protection par token'
    },
    {
      icon: 'Lock',
      title: 'Accès basé sur les rôles',
      description: 'Permissions spécifiques selon votre fonction'
    },
    {
      icon: 'Eye',
      title: 'Surveillance continue',
      description: 'Monitoring des activités et détection d\'anomalies'
    },
    {
      icon: 'Clock',
      title: 'Sessions sécurisées',
      description: 'Expiration automatique pour votre sécurité'
    }
  ];

  return (
    <div className="mt-8 bg-card rounded-lg border border-border p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Sécurité ONDA
        </h3>
        <p className="text-sm text-muted-foreground">
          Votre sécurité est notre priorité
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/30 transition-smooth">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Compliance Badges */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} />
            <span>RGPD</span>
          </div>
          <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} />
            <span>ISO 27001</span>
          </div>
          <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
          <div className="flex items-center space-x-1">
            <Icon name="CheckCircle" size={12} />
            <span>Certifié FR</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityFeatures;