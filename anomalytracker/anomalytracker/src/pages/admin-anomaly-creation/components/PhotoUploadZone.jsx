import React, { useState, useRef, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PhotoUploadZone = ({ files = [], onChange, error, maxFiles = 5, maxSizeMB = 5 }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  // Ensure files is always an array
  const safeFiles = Array.isArray(files) ? files : [];

  const handleDrag = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(Array.from(e?.dataTransfer?.files));
    }
  }, []);

  const handleFiles = (newFiles) => {
    const validFiles = [];
    const errors = [];

    newFiles?.forEach((file) => {
      // Check file type
      if (!file?.type?.match(/^image\/(png|jpg|jpeg)$/i)) {
        errors?.push(`${file?.name}: Format non supporté. Utilisez PNG ou JPG.`);
        return;
      }

      // Check file size
      if (file?.size > maxSizeMB * 1024 * 1024) {
        errors?.push(`${file?.name}: Fichier trop volumineux (max ${maxSizeMB}MB).`);
        return;
      }

      // Check total files limit - use safeFiles instead of files
      if (safeFiles?.length + validFiles?.length >= maxFiles) {
        errors?.push(`Limite de ${maxFiles} fichiers atteinte.`);
        return;
      }

      validFiles?.push({
        id: Date.now() + Math.random(),
        file,
        name: file?.name,
        size: file?.size,
        preview: URL.createObjectURL(file),
        uploaded: false
      });
    });

    if (validFiles?.length > 0) {
      const updatedFiles = [...safeFiles, ...validFiles];
      onChange(updatedFiles);
      
      // Simulate upload progress
      validFiles?.forEach((fileObj) => {
        simulateUpload(fileObj?.id);
      });
    }

    if (errors?.length > 0) {
      console.warn('Upload errors:', errors);
    }
  };

  const simulateUpload = (fileId) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Mark file as uploaded - Fixed to handle non-array files properly
        const currentFiles = Array.isArray(files) ? files : [];
        const updatedFiles = currentFiles?.map(f => 
          f?.id === fileId ? { ...f, uploaded: true } : f
        );
        onChange(updatedFiles);
        
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress?.[fileId];
          return newProgress;
        });
      } else {
        setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
      }
    }, 200);
  };

  const removeFile = (fileId) => {
    const updatedFiles = safeFiles?.filter(f => f?.id !== fileId);
    onChange(updatedFiles);
    
    // Clean up object URL
    const fileToRemove = safeFiles?.find(f => f?.id === fileId);
    if (fileToRemove && fileToRemove?.preview) {
      URL.revokeObjectURL(fileToRemove?.preview);
    }
  };

  const reorderFiles = (dragIndex, hoverIndex) => {
    const draggedFile = safeFiles?.[dragIndex];
    const newFiles = [...safeFiles];
    newFiles?.splice(dragIndex, 1);
    newFiles?.splice(hoverIndex, 0, draggedFile);
    onChange(newFiles);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(1)) + ' ' + sizes?.[i];
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
          ${dragActive 
            ? 'border-primary bg-primary/5 scale-105' :'border-border hover:border-primary/50 hover:bg-muted/30'
          }
          ${error ? 'border-error' : ''}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png,image/jpg,image/jpeg"
          onChange={(e) => handleFiles(Array.from(e?.target?.files))}
          className="hidden"
        />
        
        <div className="flex flex-col items-center space-y-4">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center transition-colors
            ${dragActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}
          `}>
            <Icon name="Upload" size={24} />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-medium text-foreground">
              {dragActive ? 'Déposez vos fichiers ici' : 'Ajoutez des photos'}
            </h3>
            <p className="text-sm text-muted-foreground">
              Glissez-déposez vos images ou cliquez pour parcourir
            </p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG jusqu'à {maxSizeMB}MB • Maximum {maxFiles} fichiers
            </p>
          </div>
          
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef?.current?.click()}
            iconName="FolderOpen"
            iconPosition="left"
          >
            Parcourir les fichiers
          </Button>
        </div>
      </div>
      {/* Error Display */}
      {error && (
        <div className="flex items-center space-x-2 text-sm text-error">
          <Icon name="AlertCircle" size={16} />
          <span>{error}</span>
        </div>
      )}
      {/* File List */}
      {safeFiles?.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">
              Fichiers sélectionnés ({safeFiles?.length}/{maxFiles})
            </h4>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange([])}
              iconName="Trash2"
              iconPosition="left"
            >
              Tout supprimer
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {safeFiles?.map((fileObj, index) => (
              <div
                key={fileObj?.id}
                className="relative bg-card border border-border rounded-lg p-3 space-y-3"
              >
                {/* Image Preview */}
                <div className="relative aspect-video bg-muted rounded-md overflow-hidden">
                  <Image
                    src={fileObj?.preview}
                    alt={fileObj?.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Upload Progress Overlay */}
                  {uploadProgress?.[fileObj?.id] && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        <span className="text-xs">{Math.round(uploadProgress?.[fileObj?.id])}%</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Success Indicator */}
                  {fileObj?.uploaded && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                      <Icon name="Check" size={12} color="white" />
                    </div>
                  )}
                </div>
                
                {/* File Info */}
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground truncate" title={fileObj?.name}>
                    {fileObj?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(fileObj?.size)}
                  </p>
                </div>
                
                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => reorderFiles(index, index - 1)}
                        iconName="ChevronUp"
                      />
                    )}
                    {index < safeFiles?.length - 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => reorderFiles(index, index + 1)}
                        iconName="ChevronDown"
                      />
                    )}
                  </div>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => removeFile(fileObj?.id)}
                    iconName="X"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoUploadZone;