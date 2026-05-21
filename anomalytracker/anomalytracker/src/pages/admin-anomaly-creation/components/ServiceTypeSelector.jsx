import React from 'react';
import Select from '../../../components/ui/Select';

const ServiceTypeSelector = ({ value, onChange, error, required = true }) => {
  const serviceTypeOptions = [
    { value: 'electrical', label: 'Électrique', description: 'Problèmes électriques et éclairage' },
    { value: 'plumbing', label: 'Plomberie', description: 'Fuites, canalisations et sanitaires' },
    { value: 'hvac', label: 'CVC', description: 'Chauffage, ventilation et climatisation' },
    { value: 'network', label: 'Réseau IT', description: 'Connectivité et infrastructure réseau' },
    { value: 'security', label: 'Sécurité', description: 'Systèmes de sécurité et accès' },
    { value: 'cleaning', label: 'Nettoyage', description: 'Maintenance et propreté des locaux' },
    { value: 'equipment', label: 'Équipement', description: 'Matériel et machines défaillants' },
    { value: 'structural', label: 'Structure', description: 'Bâtiment et infrastructure physique' },
    { value: 'other', label: 'Autre', description: 'Autres types d\'anomalies' }
  ];

  return (
    <div className="space-y-2">
      <Select
        label="Type de service"
        description="Sélectionnez la catégorie d'anomalie appropriée"
        placeholder="Choisir un type de service..."
        options={serviceTypeOptions}
        value={value}
        onChange={onChange}
        error={error}
        required={required}
        searchable
        className="w-full"
      />
    </div>
  );
};

export default ServiceTypeSelector;