import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RemarksEditor = ({ 
  anomalyId, 
  initialRemarks = '', 
  onSave, 
  isEditing, 
  onEditToggle,
  isSaving = false 
}) => {
  const [remarks, setRemarks] = useState(initialRemarks);
  const [hasChanges, setHasChanges] = useState(false);
  const [autoSaveTimeout, setAutoSaveTimeout] = useState(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    setRemarks(initialRemarks);
    setHasChanges(false);
  }, [initialRemarks]);

  useEffect(() => {
    if (isEditing && textareaRef?.current) {
      textareaRef?.current?.focus();
      textareaRef?.current?.setSelectionRange(remarks?.length, remarks?.length);
    }
  }, [isEditing]);

  const handleRemarksChange = (e) => {
    const newValue = e?.target?.value;
    setRemarks(newValue);
    setHasChanges(newValue !== initialRemarks);

    // Clear existing timeout
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
    }

    // Set new auto-save timeout
    const timeout = setTimeout(() => {
      if (newValue !== initialRemarks) {
        handleSave(newValue);
      }
    }, 2000); // Auto-save after 2 seconds of inactivity

    setAutoSaveTimeout(timeout);
  };

  const handleSave = (valueToSave = remarks) => {
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      setAutoSaveTimeout(null);
    }
    
    onSave(anomalyId, valueToSave);
    setHasChanges(false);
  };

  const handleCancel = () => {
    if (autoSaveTimeout) {
      clearTimeout(autoSaveTimeout);
      setAutoSaveTimeout(null);
    }
    
    setRemarks(initialRemarks);
    setHasChanges(false);
    onEditToggle(false);
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      handleCancel();
    } else if (e?.key === 'Enter' && (e?.ctrlKey || e?.metaKey)) {
      handleSave();
      onEditToggle(false);
    }
  };

  if (!isEditing) {
    return (
      <div className="group relative">
        <div className="min-h-[2.5rem] p-2 rounded-md border border-transparent hover:border-border hover:bg-muted/30 transition-smooth cursor-pointer"
             onClick={() => onEditToggle(true)}>
          {initialRemarks ? (
            <p className="text-sm text-foreground whitespace-pre-wrap">{initialRemarks}</p>
          ) : (
            <p className="text-sm text-muted-foreground italic">Cliquez pour ajouter des remarques...</p>
          )}
        </div>
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-smooth">
          <Icon name="Edit2" size={14} className="text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={remarks}
          onChange={handleRemarksChange}
          onKeyDown={handleKeyDown}
          placeholder="Ajoutez vos remarques ici..."
          className="w-full min-h-[4rem] p-2 text-sm border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-smooth"
          rows={3}
        />
        {isSaving && (
          <div className="absolute top-2 right-2">
            <Icon name="Loader2" size={16} className="text-muted-foreground animate-spin" />
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Info" size={12} />
          <span>Ctrl+Entrée pour sauvegarder, Échap pour annuler</span>
          {hasChanges && !isSaving && (
            <span className="text-warning">• Modifications non sauvegardées</span>
          )}
          {isSaving && (
            <span className="text-accent">• Sauvegarde en cours...</span>
          )}
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="ghost"
            size="xs"
            onClick={handleCancel}
            disabled={isSaving}
          >
            Annuler
          </Button>
          <Button
            variant="outline"
            size="xs"
            onClick={() => {
              handleSave();
              onEditToggle(false);
            }}
            disabled={!hasChanges || isSaving}
            loading={isSaving}
          >
            Sauvegarder
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RemarksEditor;