import React from 'react';
import Icon from '../../../components/AppIcon';

const CompanyLogo = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center space-y-4 ${className}`}>
      {/* Logo Icon */}
      <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl shadow-enterprise-md">
        <Icon name="Activity" size={32} color="white" strokeWidth={2.5} />
      </div>

      {/* Company Name */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-text-primary">
          AnomalyTracker
        </h1>
        <p className="text-sm text-text-secondary font-medium mt-1">
          Système de Gestion d'Anomalies
        </p>
      </div>

      {/* Tagline */}
      <div className="text-center max-w-sm">
        <p className="text-xs text-text-secondary leading-relaxed">
          Plateforme professionnelle pour la surveillance et la résolution d'anomalies en temps réel
        </p>
      </div>
    </div>
  );
};

export default CompanyLogo;