import React from 'react';
import Icon from '../../../components/AppIcon';

const FormCompletionSidebar = ({ 
  serviceType, 
  description, 
  photos, 
  validationErrors = {} 
}) => {
  const completionSteps = [
    {
      id: 'service',
      label: 'Type de service',
      completed: !!serviceType,
      required: true,
      error: validationErrors?.serviceType
    },
    {
      id: 'description',
      label: 'Description',
      completed: description && description?.trim()?.length >= 10,
      required: true,
      error: validationErrors?.description,
      progress: description ? Math.min(100, (description?.trim()?.length / 50) * 100) : 0
    },
    {
      id: 'photos',
      label: 'Photos',
      completed: photos && photos?.length > 0,
      required: false,
      count: photos ? photos?.length : 0,
      error: validationErrors?.photos
    }
  ];

  const completedSteps = completionSteps?.filter(step => step?.completed)?.length;
  const requiredSteps = completionSteps?.filter(step => step?.required)?.length;
  const totalProgress = (completedSteps / completionSteps?.length) * 100;

  const getStepIcon = (step) => {
    if (step?.error) return 'AlertCircle';
    if (step?.completed) return 'CheckCircle';
    return 'Circle';
  };

  const getStepColor = (step) => {
    if (step?.error) return 'text-error';
    if (step?.completed) return 'text-success';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6 sticky top-24">
      {/* Header */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">
          Progression du formulaire
        </h3>
        <p className="text-sm text-muted-foreground">
          {completedSteps} sur {completionSteps?.length} sections complétées
        </p>
      </div>
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progression</span>
          <span className="font-medium text-foreground">{Math.round(totalProgress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${totalProgress}%` }}
          ></div>
        </div>
      </div>
      {/* Completion Steps */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-foreground">Sections</h4>
        <div className="space-y-3">
          {completionSteps?.map((step) => (
            <div key={step?.id} className="flex items-start space-x-3">
              <Icon 
                name={getStepIcon(step)} 
                size={16} 
                className={`mt-0.5 flex-shrink-0 ${getStepColor(step)}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${step?.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step?.label}
                    {step?.required && <span className="text-error ml-1">*</span>}
                  </span>
                  {step?.count !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      {step?.count}
                    </span>
                  )}
                </div>
                
                {/* Progress for description */}
                {step?.id === 'description' && step?.progress > 0 && (
                  <div className="mt-1">
                    <div className="w-full bg-muted rounded-full h-1">
                      <div 
                        className="bg-primary h-1 rounded-full transition-all duration-300"
                        style={{ width: `${step?.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {/* Error message */}
                {step?.error && (
                  <p className="text-xs text-error mt-1">{step?.error}</p>
                )}
                
                {/* Helper text */}
                {!step?.completed && !step?.error && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {step?.id === 'service' && 'Sélectionnez une catégorie'}
                    {step?.id === 'description' && 'Minimum 10 caractères requis'}
                    {step?.id === 'photos' && 'Optionnel - Ajoutez des images'}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Validation Summary */}
      {Object.keys(validationErrors)?.length > 0 && (
        <div className="bg-error/5 border border-error/20 rounded-lg p-4 space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-error" />
            <h4 className="text-sm font-medium text-error">Erreurs à corriger</h4>
          </div>
          <ul className="text-xs text-error space-y-1 ml-6">
            {Object.values(validationErrors)?.map((error, index) => (
              <li key={index}>• {error}</li>
            ))}
          </ul>
        </div>
      )}
      {/* Ready to Submit */}
      {completedSteps >= requiredSteps && Object.keys(validationErrors)?.length === 0 && (
        <div className="bg-success/5 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">
              Prêt à soumettre
            </span>
          </div>
          <p className="text-xs text-success/80 mt-1">
            Toutes les sections requises sont complétées
          </p>
        </div>
      )}
    </div>
  );
};

export default FormCompletionSidebar;