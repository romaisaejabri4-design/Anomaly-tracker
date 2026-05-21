import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FormActions = ({ 
  onSaveDraft, 
  onSubmit, 
  onCancel, 
  isValid = false, 
  hasChanges = false,
  isSubmitting = false,
  isDraftSaving = false 
}) => {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleCancel = () => {
    if (hasChanges) {
      setShowCancelConfirm(true);
    } else {
      onCancel();
    }
  };

  const confirmCancel = () => {
    setShowCancelConfirm(false);
    onCancel();
  };

  return (
    <>
      <div className="bg-card border-t border-border p-6 sticky bottom-0">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Left side - Cancel */}
          <div className="flex items-center space-x-3">
            <Button
              type="button"
              variant="ghost"
              onClick={handleCancel}
              disabled={isSubmitting}
              iconName="X"
              iconPosition="left"
            >
              Annuler
            </Button>
            
            {hasChanges && (
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Icon name="AlertCircle" size={12} />
                <span>Modifications non sauvegardées</span>
              </div>
            )}
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-3">
            {/* Save Draft */}
            <Button
              type="button"
              variant="outline"
              onClick={onSaveDraft}
              disabled={!hasChanges || isSubmitting}
              loading={isDraftSaving}
              iconName="Save"
              iconPosition="left"
            >
              {isDraftSaving ? 'Sauvegarde...' : 'Sauvegarder le brouillon'}
            </Button>

            {/* Submit */}
            <Button
              type="submit"
              variant="default"
              onClick={onSubmit}
              disabled={!isValid || isSubmitting}
              loading={isSubmitting}
              iconName="Send"
              iconPosition="left"
            >
              {isSubmitting ? 'Soumission...' : 'Soumettre l\'anomalie'}
            </Button>
          </div>
        </div>

        {/* Validation hint */}
        {!isValid && (
          <div className="mt-3 flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={14} />
            <span>Complétez tous les champs requis pour soumettre l'anomalie</span>
          </div>
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Confirmer l'annulation
                </h3>
                <p className="text-sm text-muted-foreground">
                  Vous avez des modifications non sauvegardées
                </p>
              </div>
            </div>

            <p className="text-sm text-foreground">
              Êtes-vous sûr de vouloir quitter sans sauvegarder ? 
              Toutes les modifications seront perdues.
            </p>

            <div className="flex items-center justify-end space-x-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowCancelConfirm(false)}
              >
                Continuer l'édition
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={confirmCancel}
                iconName="Trash2"
                iconPosition="left"
              >
                Abandonner les modifications
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FormActions;