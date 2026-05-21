import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const ExportModal = ({ isOpen, onClose, selectedItems, onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    columns: [
      'id', 'serviceType', 'createdAt', 'description', 
      'status', 'assignedTechnician', 'priority', 'remarks'
    ],
    dateFormat: 'dd/mm/yyyy',
    includePhotos: false,
    includeHistory: false
  });

  const availableColumns = [
    { id: 'id', label: 'ID Anomalie', checked: true },
    { id: 'serviceType', label: 'Type de service', checked: true },
    { id: 'createdAt', label: 'Date de création', checked: true },
    { id: 'description', label: 'Description', checked: true },
    { id: 'status', label: 'Statut', checked: true },
    { id: 'assignedTechnician', label: 'Technicien assigné', checked: true },
    { id: 'priority', label: 'Priorité', checked: true },
    { id: 'remarks', label: 'Remarques', checked: true },
    { id: 'resolutionTime', label: 'Temps de résolution', checked: false },
    { id: 'updatedAt', label: 'Dernière modification', checked: false },
    { id: 'location', label: 'Localisation', checked: false }
  ];

  const formatOptions = [
    { value: 'csv', label: 'CSV (Excel)' },
    { value: 'xlsx', label: 'Excel (.xlsx)' },
    { value: 'pdf', label: 'PDF' },
    { value: 'json', label: 'JSON' }
  ];

  const dateFormatOptions = [
    { value: 'dd/mm/yyyy', label: 'DD/MM/YYYY' },
    { value: 'mm/dd/yyyy', label: 'MM/DD/YYYY' },
    { value: 'yyyy-mm-dd', label: 'YYYY-MM-DD' },
    { value: 'dd-mm-yyyy', label: 'DD-MM-YYYY' }
  ];

  const handleColumnToggle = (columnId, checked) => {
    const newColumns = checked
      ? [...exportConfig?.columns, columnId]
      : exportConfig?.columns?.filter(col => col !== columnId);
    
    setExportConfig({ ...exportConfig, columns: newColumns });
  };

  const handleSelectAllColumns = (checked) => {
    const newColumns = checked 
      ? availableColumns?.map(col => col?.id)
      : [];
    
    setExportConfig({ ...exportConfig, columns: newColumns });
  };

  const handleExport = () => {
    onExport(exportConfig);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Exporter les données
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {selectedItems?.length} anomalie(s) sélectionnée(s)
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-6">
            {/* Export Format */}
            <div>
              <Select
                label="Format d'export"
                description="Choisissez le format de fichier souhaité"
                options={formatOptions}
                value={exportConfig?.format}
                onChange={(value) => setExportConfig({ ...exportConfig, format: value })}
              />
            </div>

            {/* Date Format */}
            <div>
              <Select
                label="Format de date"
                description="Format d'affichage des dates dans l'export"
                options={dateFormatOptions}
                value={exportConfig?.dateFormat}
                onChange={(value) => setExportConfig({ ...exportConfig, dateFormat: value })}
              />
            </div>

            {/* Column Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-foreground">
                  Colonnes à inclure
                </label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectAllColumns(exportConfig?.columns?.length !== availableColumns?.length)}
                >
                  {exportConfig?.columns?.length === availableColumns?.length ? 'Désélectionner tout' : 'Sélectionner tout'}
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto border border-border rounded-lg p-3">
                {availableColumns?.map((column) => (
                  <Checkbox
                    key={column?.id}
                    label={column?.label}
                    checked={exportConfig?.columns?.includes(column?.id)}
                    onChange={(e) => handleColumnToggle(column?.id, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>

            {/* Additional Options */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Options supplémentaires
              </label>
              <div className="space-y-3">
                <Checkbox
                  label="Inclure les liens vers les photos"
                  description="Ajouter les URLs des photos dans l'export"
                  checked={exportConfig?.includePhotos}
                  onChange={(e) => setExportConfig({ ...exportConfig, includePhotos: e?.target?.checked })}
                />
                <Checkbox
                  label="Inclure l'historique des statuts"
                  description="Ajouter l'historique complet des changements de statut"
                  checked={exportConfig?.includeHistory}
                  onChange={(e) => setExportConfig({ ...exportConfig, includeHistory: e?.target?.checked })}
                />
              </div>
            </div>

            {/* Preview */}
            <div className="bg-muted/30 rounded-lg p-4">
              <h4 className="text-sm font-medium text-foreground mb-2">
                Aperçu de l'export
              </h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Format: {formatOptions?.find(f => f?.value === exportConfig?.format)?.label}</p>
                <p>• Nombre d'anomalies: {selectedItems?.length}</p>
                <p>• Colonnes: {exportConfig?.columns?.length}</p>
                <p>• Nom du fichier: anomalies_export_{new Date()?.toISOString()?.split('T')?.[0]}.{exportConfig?.format}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Annuler
          </Button>
          <Button
            variant="default"
            onClick={handleExport}
            disabled={exportConfig?.columns?.length === 0}
            iconName="Download"
            iconPosition="left"
          >
            Exporter
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;