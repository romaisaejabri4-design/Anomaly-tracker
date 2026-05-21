import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ServiceTypeSelector from './ServiceTypeSelector';
import DescriptionTextarea from './DescriptionTextarea';
import PhotoUploadZone from './PhotoUploadZone';

const AnomalyFormCard = ({ 
  onSubmit, 
  isSubmitting = false,
  className = '' 
}) => {
  const [formData, setFormData] = useState({
    nom_admin: '',
    prenom_admin: '',
    mle_admin: '',
    serviceType: '',
    nature_panne: '',
    photo_panne: null
  });

  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.nom_admin) {
      newErrors.nom = 'Le nom est obligatoire.';
    }

    if (!formData?.prenom_admin) {
      newErrors.prenom = 'Le prénom est obligatoire.';
    }

    if (!formData?.mle_admin) {
      newErrors.matricule = 'Le matricule est obligatoire.';
    }

    if (!formData?.serviceType) {
      newErrors.serviceType = 'Le type de service est obligatoire.';
    }

    if (!formData?.nature_panne || formData?.nature_panne?.trim()?.length < 10) {
      newErrors.description = 'La description doit contenir au moins 10 caractères.';
    } else if (formData?.nature_panne?.length > 1000) {
      newErrors.description = 'La description ne peut pas dépasser 1000 caractères.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0 && !photoError;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit({
        ...formData,
        // id: `ANO-${new Date()?.getFullYear()}-${String(Math.floor(Math.random() * 9999) + 1)?.padStart(4, '0')}`,
        createdAt: new Date(),
        etat: 'en cours'
      });

      // Reset form on success
      setFormData({
        nom_admin: '',
        prenom_admin: '',
        mle_admin: '',
        serviceType: '',
        nature_panne: '',
        photo_panne: null
      });
      setErrors({});
      setPhotoError('');
    } catch (error) {
      console.error('Error submitting anomaly:', error);
    }
  };

  const handleServiceTypeChange = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
    if (errors?.serviceType) {
      setErrors(prev => ({ ...prev, serviceType: '' }));
    }
  };

  const handleDescriptionChange = (value) => {
    setFormData(prev => ({ ...prev, nature_panne: value }));
    if (errors?.description) {
      setErrors(prev => ({ ...prev, description: '' }));
    }
  };

  const handlePhotoSelect = (file, error) => {
    setFormData(prev => ({ ...prev, photo_panne: file }));
    setPhotoError(error || '');
  };

  const handlePhotoRemove = () => {
    setFormData(prev => ({ ...prev, photo_panne: null }));
    setPhotoError('');
  };

  const isFormValid = formData?.nom_admin && 
                     formData?.prenom_admin && 
                     formData?.mle_admin &&
                     formData?.serviceType && 
                     formData?.nature_panne && 
                     formData?.nature_panne?.trim()?.length >= 10 && 
                     formData?.nature_panne?.length <= 1000 && 
                     !photoError;

  return (
    <div className={`bg-surface border border-enterprise rounded-lg shadow-enterprise ${className}`}>
      <div className="p-6 border-b border-enterprise">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
            <Icon name="Plus" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-text-primary">
              Créer une nouvelle anomalie
            </h2>
            <p className="text-sm text-text-secondary">
              Remplissez les informations ci-dessous pour signaler une anomalie
            </p>
          </div>
        </div>
      </div>
    <form onSubmit={handleSubmit} className="p-6 space-y-6"  encType="multipart/form-data">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Nom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.nom_admin}
              onChange={(e) => setFormData(prev => ({ ...prev, nom_admin: e.target.value }))}
              className={`w-full px-3 py-2 border ${errors.nom ? 'border-red-500' : 'border-enterprise'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
              placeholder="Entrez le nom"
              disabled={isSubmitting}
            />
            {errors.nom && <p className="mt-1 text-sm text-red-500">{errors.nom}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Prénom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.prenom_admin}
              onChange={(e) => setFormData(prev => ({ ...prev, prenom_admin: e.target.value }))}
              className={`w-full px-3 py-2 border ${errors.prenom ? 'border-red-500' : 'border-enterprise'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
              placeholder="Entrez le prénom"
              disabled={isSubmitting}
            />
            {errors.prenom && <p className="mt-1 text-sm text-red-500">{errors.prenom}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Matricule <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.mle_admin}
              onChange={(e) => setFormData(prev => ({ ...prev, mle_admin: e.target.value }))}
              className={`w-full px-3 py-2 border ${errors.matricule ? 'border-red-500' : 'border-enterprise'} rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
              placeholder="Entrez le matricule"
              disabled={isSubmitting}
            />
            {errors.matricule && <p className="mt-1 text-sm text-red-500">{errors.matricule}</p>}
          </div>
        </div>

        <ServiceTypeSelector
          value={formData?.serviceType}
          onChange={handleServiceTypeChange}
          error={errors?.serviceType}
          disabled={isSubmitting}
        />

        <DescriptionTextarea
          value={formData?.nature_panne}
          onChange={handleDescriptionChange}
          error={errors?.description}
          disabled={isSubmitting}
        />

        <PhotoUploadZone
          file={formData?.photo_panne}
          onFileSelect={handlePhotoSelect}
          onFileRemove={handlePhotoRemove}
          error={photoError}
          disabled={isSubmitting}
        />

        <div className="flex items-center justify-between pt-4 border-t border-enterprise">
          <div className="flex items-center space-x-2">
            <Icon name="Info" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">
              Les champs marqués d'un * sont obligatoires
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => {
                setFormData({ 
                  nom_admin: '',
                  prenom_admin: '',
                  mle_admin: '',
                  serviceType: '', 
                  nature_panne: '', 
                  photo_panne: null 
                });
                setErrors({});
                setPhotoError('');
              }}
            >
              Réinitialiser
            </Button>

            <Button
              type="submit"
              variant="default"
              disabled={!isFormValid || isSubmitting}
              loading={isSubmitting}
              iconName="Plus"
              iconPosition="left"
            >
              {isSubmitting ? 'Création...' : 'Créer Anomalie'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AnomalyFormCard;