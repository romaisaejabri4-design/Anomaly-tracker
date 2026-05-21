import React from 'react';
import Select from '../../../components/ui/Select';

const ServiceTypeSelector = ({ 
  value, 
  onChange, 
  error, 
  disabled = false,
  className = '' 
}) => {
  const serviceTypes = [
    { value: 'IT', label: 'IT' },
    { value: 'Equipements aérogares', label: 'Equipements aérogares' },
    { value: 'Infrastructure', label: 'Infrastructure' },
  ];

  return (
    <div className={className}>
      <Select
        label="Type de service"
        description="Sélectionnez le type de service concerné par l'anomalie"
        placeholder="Choisir un type de service..."
        options={serviceTypes}
        value={value}
        onChange={onChange}
        error={error}
        required
        disabled={disabled}
        searchable
      />
    </div>
  );
};

export default ServiceTypeSelector;