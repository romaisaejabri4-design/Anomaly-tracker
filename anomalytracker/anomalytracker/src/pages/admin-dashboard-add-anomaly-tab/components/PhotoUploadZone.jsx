import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PhotoUploadZone = ({ 
  file, 
  onFileSelect, 
  onFileRemove, 
  error, 
  disabled = false,
  className = '' 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];

  const validateFile = (selectedFile) => {
    if (!selectedFile) return null;

    if (!allowedTypes?.includes(selectedFile?.type)) {
      return 'Format non supporté. Utilisez JPG ou PNG uniquement.';
    }

    if (selectedFile?.size > maxSize) {
      return 'Fichier trop volumineux. Taille maximale : 5MB.';
    }

    return null;
  };

  const handleFileSelect = (selectedFile) => {
    const validationError = validateFile(selectedFile);
    if (validationError) {
      onFileSelect(null, validationError);
      return;
    }

    onFileSelect(selectedFile, null);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    if (!disabled) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;

    const droppedFile = e?.dataTransfer?.files?.[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleInputChange = (e) => {
    const selectedFile = e?.target?.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const openFileDialog = () => {
    if (!disabled && fileInputRef?.current) {
      fileInputRef?.current?.click();
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className={className}>
      <label className="block text-sm font-medium text-text-primary mb-2">
        Photo de l'anomalie
        <span className="text-text-secondary ml-1">(optionnel)</span>
      </label>
      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openFileDialog}
          className={`
            relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-enterprise
            ${isDragOver && !disabled
              ? 'border-primary bg-primary/5' 
              : error 
                ? 'border-error bg-error/5' :'border-enterprise hover:border-enterprise-strong hover:bg-muted/30'
            }
            ${disabled ? 'cursor-not-allowed opacity-50' : ''}
          `}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className={`
              flex items-center justify-center w-16 h-16 rounded-full
              ${isDragOver && !disabled
                ? 'bg-primary/10' 
                : error 
                  ? 'bg-error/10' :'bg-muted'
              }
            `}>
              <Icon 
                name={isDragOver ? "Upload" : "Camera"} 
                size={24} 
                className={
                  isDragOver && !disabled
                    ? 'text-primary' 
                    : error 
                      ? 'text-error' :'text-text-secondary'
                } 
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-text-primary">
                {isDragOver ? 'Déposez votre photo ici' : 'Glissez-déposez une photo ou cliquez pour sélectionner'}
              </p>
              <p className="text-xs text-text-secondary">
                JPG, PNG jusqu'à 5MB
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              disabled={disabled}
              iconName="Plus"
              iconPosition="left"
              onClick={(e) => {
                e?.stopPropagation();
                openFileDialog();
              }}
            >
              Sélectionner un fichier
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            onChange={handleInputChange}
            className="hidden"
            disabled={disabled}
          />
        </div>
      ) : (
        <div className="border border-enterprise rounded-lg p-4 bg-surface">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-lg overflow-hidden border border-enterprise">
                <Image
                  src={URL.createObjectURL(file)}
                  alt="Aperçu de la photo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-text-primary truncate">
                    {file?.name}
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    {formatFileSize(file?.size)}
                  </p>
                  <div className="flex items-center space-x-1 mt-2">
                    <Icon name="CheckCircle" size={14} className="text-success" />
                    <span className="text-xs text-success">Photo prête</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onFileRemove}
                  disabled={disabled}
                  className="text-text-secondary hover:text-error"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {error && (
        <div className="flex items-center space-x-1 mt-2">
          <Icon name="AlertCircle" size={14} className="text-error" />
          <span className="text-xs text-error">{error}</span>
        </div>
      )}
      <p className="text-xs text-text-secondary mt-2">
        Une photo peut aider les techniciens à mieux comprendre l'anomalie.
      </p>
    </div>
  );
};

export default PhotoUploadZone;