import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const CredentialsInfo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = [
    {
      role: 'Administrateur',
      email: 'admin@anomalytracker.fr',
      password: 'Admin123!',
      icon: 'Shield',
      description: 'Accès complet aux analyses et création d\'anomalies'
    },
    {
      role: 'Technicien',
      email: 'tech@anomalytracker.fr',
      password: 'Tech123!',
      icon: 'Wrench',
      description: 'Gestion de la file d\'attente des anomalies'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text)?.then(() => {
      // Simple feedback - could be enhanced with toast notifications
      console.log('Copié dans le presse-papiers');
    });
  };

  return (
    <div className="mt-8 bg-muted/30 rounded-lg border border-border">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-smooth rounded-lg"
      >
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={16} className="text-primary" />
          <span className="text-sm font-medium text-foreground">
            Identifiants de démonstration
          </span>
        </div>
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={16} 
          className="text-muted-foreground" 
        />
      </button>
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4">
          <p className="text-xs text-muted-foreground mb-4">
            Utilisez ces identifiants pour tester l'application :
          </p>
          
          {credentials?.map((cred, index) => (
            <div key={index} className="bg-card rounded-lg border border-border p-4 space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name={cred?.icon} size={16} className="text-primary" />
                <span className="font-medium text-sm text-foreground">{cred?.role}</span>
              </div>
              
              <p className="text-xs text-muted-foreground">{cred?.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-muted/50 rounded px-3 py-2">
                  <span className="text-xs font-mono text-foreground">{cred?.email}</span>
                  <button
                    onClick={() => copyToClipboard(cred?.email)}
                    className="text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    <Icon name="Copy" size={12} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between bg-muted/50 rounded px-3 py-2">
                  <span className="text-xs font-mono text-foreground">{cred?.password}</span>
                  <button
                    onClick={() => copyToClipboard(cred?.password)}
                    className="text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    <Icon name="Copy" size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3 mt-4">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={14} className="text-warning flex-shrink-0 mt-0.5" />
              <p className="text-xs text-warning">
                <strong>Note :</strong> Ces identifiants sont uniquement pour la démonstration. 
                En production, utilisez vos propres identifiants sécurisés.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CredentialsInfo;