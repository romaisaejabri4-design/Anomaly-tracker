import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DescriptionTextarea = ({ 
  value, 
  onChange, 
  error, 
  disabled = false,
  className = '' 
}) => {
  const [charCount, setCharCount] = useState(0);
  const minChars = 10;
  const maxChars = 1000;

  useEffect(() => {
    setCharCount(value ? value?.length : 0);
  }, [value]);

  const handleChange = (e) => {
    const newValue = e?.target?.value;
    if (newValue?.length <= maxChars) {
      onChange(newValue);
    }
  };

  const getCharCountColor = () => {
    if (charCount < minChars) return 'text-error';
    if (charCount > maxChars * 0.9) return 'text-warning';
    return 'text-text-secondary';
  };

  const isValid = charCount >= minChars && charCount <= maxChars;

  return (
    <div className={className}>
      <label className="block text-sm font-medium text-text-primary mb-2">
        Description de l'anomalie
        <span className="text-error ml-1">*</span>
      </label>
      
      <div className="relative">
        <textarea
          value={value || ''}
          onChange={handleChange}
          disabled={disabled}
          placeholder="Décrivez l'anomalie en détail (minimum 10 caractères, maximum 1000 caractères)..."
          rows={6}
          className={`
            w-full px-4 py-3 border rounded-lg resize-none transition-enterprise
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
            disabled:bg-muted disabled:cursor-not-allowed
            ${error 
              ? 'border-error focus:ring-error focus:border-error' :'border-enterprise hover:border-enterprise-strong'
            }
          `}
        />
        
        {/* Character counter */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-2">
            {!isValid && charCount > 0 && (
              <div className="flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} className="text-error" />
                <span className="text-xs text-error">
                  {charCount < minChars 
                    ? `${minChars - charCount} caractères manquants` 
                    : 'Limite dépassée'
                  }
                </span>
              </div>
            )}
            {isValid && (
              <div className="flex items-center space-x-1">
                <Icon name="CheckCircle" size={14} className="text-success" />
                <span className="text-xs text-success">Description valide</span>
              </div>
            )}
          </div>
          
          <span className={`text-xs font-medium ${getCharCountColor()}`}>
            {charCount}/{maxChars}
          </span>
        </div>
      </div>

      {error && (
        <div className="flex items-center space-x-1 mt-2">
          <Icon name="AlertCircle" size={14} className="text-error" />
          <span className="text-xs text-error">{error}</span>
        </div>
      )}

      <p className="text-xs text-text-secondary mt-1">
        Fournissez une description détaillée incluant les symptômes, la localisation et l'impact.
      </p>
    </div>
  );
};

export default DescriptionTextarea;