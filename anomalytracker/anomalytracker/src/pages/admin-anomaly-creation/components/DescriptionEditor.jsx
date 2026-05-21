import React, { useState, useEffect, useCallback } from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const DescriptionEditor = ({ value, onChange, error, autoSave = true }) => {
  const [localValue, setLocalValue] = useState(value || '');
  const [lastSaved, setLastSaved] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  // Auto-save functionality with debounce
  const debouncedSave = useCallback(
    debounce((text) => {
      if (autoSave && text !== value) {
        setIsSaving(true);
        // Simulate auto-save
        setTimeout(() => {
          onChange(text);
          setLastSaved(new Date());
          setIsSaving(false);
        }, 500);
      }
    }, 2000),
    [onChange, value, autoSave]
  );

  // Debounce utility function
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  useEffect(() => {
    const words = localValue?.trim()?.split(/\s+/)?.filter(word => word?.length > 0);
    setWordCount(words?.length);
    
    if (autoSave) {
      debouncedSave(localValue);
    }
  }, [localValue, debouncedSave, autoSave]);

  const handleChange = (e) => {
    const newValue = e?.target?.value;
    setLocalValue(newValue);
    
    if (!autoSave) {
      onChange(newValue);
    }
  };

  const formatLastSaved = () => {
    if (!lastSaved) return '';
    return `Dernière sauvegarde: ${lastSaved?.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })}`;
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Input
          label="Description détaillée"
          description="Décrivez l'anomalie de manière précise et complète"
          type="text"
          value={localValue}
          onChange={handleChange}
          error={error}
          required
          placeholder="Décrivez l'anomalie observée, sa localisation exacte, les symptômes, et tout contexte pertinent..."
          className="min-h-[120px] resize-y"
          style={{ 
            minHeight: '120px',
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
        
        {/* Auto-save indicator */}
        {autoSave && (
          <div className="absolute top-2 right-2 flex items-center space-x-1">
            {isSaving ? (
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <div className="w-3 h-3 border border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Sauvegarde...</span>
              </div>
            ) : lastSaved ? (
              <div className="flex items-center space-x-1 text-xs text-success">
                <Icon name="Check" size={12} />
                <span>Sauvegardé</span>
              </div>
            ) : null}
          </div>
        )}
      </div>
      {/* Word count and formatting tools */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>{wordCount} mots</span>
          <span>{localValue?.length} caractères</span>
          {autoSave && lastSaved && (
            <span>{formatLastSaved()}</span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setLocalValue('')}
            className="flex items-center space-x-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-smooth"
            disabled={!localValue}
          >
            <Icon name="Trash2" size={12} />
            <span>Effacer</span>
          </button>
        </div>
      </div>
      {/* Character limit warning */}
      {localValue?.length > 1000 && (
        <div className="flex items-center space-x-2 text-xs text-warning">
          <Icon name="AlertTriangle" size={12} />
          <span>Description très longue. Considérez la raccourcir pour plus de clarté.</span>
        </div>
      )}
    </div>
  );
};

export default DescriptionEditor;