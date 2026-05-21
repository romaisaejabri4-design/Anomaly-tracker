import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportButton = ({ 
  onExport = () => {},
  isExporting = false,
  totalRecords = 0,
  filteredRecords = 0,
  className = '' 
}) => {
  const [showExportOptions, setShowExportOptions] = useState(false);

  const handleExport = async (exportType = 'filtered') => {
    setShowExportOptions(false);
    
    try {
      await onExport(exportType);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="outline"
        onClick={() => setShowExportOptions(!showExportOptions)}
        loading={isExporting}
        iconName="Download"
        iconPosition="left"
        className="bg-success text-white hover:bg-success/90 border-success"
      >
        Exporter PDF
      </Button>
      {/* Export Options Dropdown */}
      {showExportOptions && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-surface border border-enterprise rounded-lg shadow-enterprise-lg z-50">
          <div className="p-3 border-b border-enterprise">
            <h3 className="text-sm font-medium text-text-primary mb-1">
              Options d'exportation
            </h3>
            <p className="text-xs text-text-secondary">
              Choisissez les données à exporter
            </p>
          </div>

          <div className="p-2">
            <button
              onClick={() => handleExport('filtered')}
              disabled={isExporting}
              className="w-full flex items-start space-x-3 p-3 text-left hover:bg-muted rounded-md transition-enterprise disabled:opacity-50"
            >
              <Icon name="Filter" size={16} className="text-primary mt-0.5" />
              <div>
                <div className="text-sm font-medium text-text-primary">
                  Résultats filtrés
                </div>
                <div className="text-xs text-text-secondary">
                  {filteredRecords?.toLocaleString('fr-FR')} enregistrements
                </div>
              </div>
            </button>

            <button
              onClick={() => handleExport('all')}
              disabled={isExporting}
              className="w-full flex items-start space-x-3 p-3 text-left hover:bg-muted rounded-md transition-enterprise disabled:opacity-50"
            >
              <Icon name="Database" size={16} className="text-secondary mt-0.5" />
              <div>
                <div className="text-sm font-medium text-text-primary">
                  Toutes les données
                </div>
                <div className="text-xs text-text-secondary">
                  {totalRecords?.toLocaleString('fr-FR')} enregistrements
                </div>
              </div>
            </button>

            <div className="border-t border-enterprise my-2"></div>

            <div className="p-2 bg-muted/30 rounded-md">
              <div className="flex items-start space-x-2">
                <Icon name="Info" size={14} className="text-text-secondary mt-0.5" />
                <div className="text-xs text-text-secondary">
                  Le fichier PDF inclura tous les champs visibles dans le tableau.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Backdrop for mobile */}
      {showExportOptions && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setShowExportOptions(false)}
        />
      )}
    </div>
  );
};

export default ExportButton;