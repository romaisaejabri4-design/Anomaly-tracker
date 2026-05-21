import React, { useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessToast = ({ 
  isVisible, 
  onClose, 
  anomalyId,
  duration = 5000,
  className = '' 
}) => {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`
      fixed top-4 right-4 z-[1030] max-w-md w-full transform transition-all duration-300 ease-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      ${className}
    `}>
      <div className="bg-surface border border-success/20 rounded-lg shadow-enterprise-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-full">
              <Icon name="CheckCircle" size={18} className="text-success" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-text-primary">
                Anomalie créée avec succès
              </h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-6 w-6 text-text-secondary hover:text-text-primary"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>

            <div className="mt-1">
              <p className="text-sm text-text-secondary">
                L'anomalie <span className="font-mono font-medium text-text-primary">{anomalyId}</span> a été créée et assignée aux techniciens.
              </p>
            </div>

            <div className="flex items-center space-x-2 mt-3">
              <Button
                variant="outline"
                size="xs"
                onClick={onClose}
                iconName="Eye"
                iconPosition="left"
              >
                Voir l'historique
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={onClose}
                className="text-text-secondary"
              >
                Fermer
              </Button>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 w-full bg-muted rounded-full h-1">
          <div 
            className="bg-success h-1 rounded-full transition-all duration-linear"
            style={{
              width: '100%',
              animation: `shrink ${duration}ms linear forwards`
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default SuccessToast;