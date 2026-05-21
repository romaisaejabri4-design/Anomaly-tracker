import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ServiceTypeSelector from '../../admin-dashboard-add-anomaly-tab/components/ServiceTypeSelector';
import DescriptionTextarea from '../../admin-dashboard-add-anomaly-tab/components/DescriptionTextarea';
import PhotoUploadZone from '../../admin-dashboard-add-anomaly-tab/components/PhotoUploadZone';
import { API_BASE } from '../../../api';

const EditAnomalyModal = ({ anomaly, onSave, onCancel, open }) => {
  if (!open) return null;

  const [formData, setFormData] = useState({
    nom_admin: '',
    prenom_admin: '',
    mle_admin: '',
    serviceType: '',
    nature_panne: '',
    photo_panne: null
  });

  useEffect(() => {
    if (anomaly) {
      setFormData({
        nom_admin: anomaly.nom_admin || '',
        prenom_admin: anomaly.prenom_admin || '',
        mle_admin: anomaly.mle_admin || '',
        serviceType: anomaly.idService.designation || '',
        nature_panne: anomaly.nature_panne || '',
        photo_panne: null, // We don't re-upload the photo, but we can show the existing one
      });
    }
  }, [anomaly]);

  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nom_admin) newErrors.nom = 'Le nom est obligatoire.';
    if (!formData.prenom_admin) newErrors.prenom = 'Le prénom est obligatoire.';
    if (!formData.mle_admin) newErrors.matricule = 'Le matricule est obligatoire.';
    if (!formData.serviceType) newErrors.serviceType = 'Le type de service est obligatoire.';
    if (!formData.nature_panne || formData.nature_panne.trim().length < 10) {
      newErrors.description = 'La description doit contenir au moins 10 caractères.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const payload = {
        ...formData,
        idService: formData.serviceType
      }
      onSave(anomaly.id, payload);
    }
  };

  const handleServiceTypeChange = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
  };

  const handleDescriptionChange = (value) => {
    setFormData(prev => ({ ...prev, nature_panne: value }));
  };

  const handlePhotoSelect = (file, error) => {
    setFormData(prev => ({ ...prev, photo_panne: file }));
    setPhotoError(error || '');
  };

  const handlePhotoRemove = () => {
    setFormData(prev => ({ ...prev, photo_panne: null }));
    setPhotoError('');
  };


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-lg w-full max-w-2xl max-h-full overflow-y-auto">
        <div className="p-6 border-b border-enterprise">
            <h2 className="text-xl font-semibold text-text-primary">Modifier l'anomalie</h2>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6" encType="multipart/form-data">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Nom</label>
                    <input type="text" value={formData.nom_admin} onChange={(e) => setFormData(prev => ({ ...prev, nom_admin: e.target.value }))} 
                    className={`w-full px-3 py-2 border ${errors.nom ? 'border-red-500' : 'border-enterprise'} rounded-md`}/>
                    {errors.nom && <p className="mt-1 text-sm text-red-500">{errors.nom}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Prénom</label>
                    <input type="text" value={formData.prenom_admin} onChange={(e) => setFormData(prev => ({ ...prev, prenom_admin: e.target.value }))} 
                    className={`w-full px-3 py-2 border ${errors.prenom ? 'border-red-500' : 'border-enterprise'} rounded-md`}/>
                    {errors.prenom && <p className="mt-1 text-sm text-red-500">{errors.prenom}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Matricule</label>
                    <input type="text" value={formData.mle_admin} onChange={(e) => setFormData(prev => ({ ...prev, mle_admin: e.target.value }))} 
                    className={`w-full px-3 py-2 border ${errors.matricule ? 'border-red-500' : 'border-enterprise'} rounded-md`}/>
                    {errors.matricule && <p className="mt-1 text-sm text-red-500">{errors.matricule}</p>}
                </div>
            </div>

            <ServiceTypeSelector value={formData.serviceType} onChange={handleServiceTypeChange} error={errors.serviceType} />

            <DescriptionTextarea value={formData.nature_panne} onChange={handleDescriptionChange} error={errors.description} />
            
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Photo existante</label>
                {anomaly.photo_panne ? (
                    <img src={`${API_BASE}${anomaly.photo_panne}`} alt="Photo panne" className="w-32 h-32 object-cover rounded-md"/>
                ) : (
                    <p>Aucune photo</p>
                )}
            </div>

            <PhotoUploadZone file={formData.photo_panne} onFileSelect={handlePhotoSelect} onFileRemove={handlePhotoRemove} error={photoError} />

            <div className="flex justify-end gap-4 pt-4 border-t border-enterprise">
                <Button type="button" variant="outline" onClick={onCancel}>Annuler</Button>
                <Button type="submit">Enregistrer les modifications</Button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default EditAnomalyModal;
