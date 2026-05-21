import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';

const ValidationModal = ({ isOpen, onClose, onSubmit, anomaly }) => {
  const [formData, setFormData] = useState({
    mle_technicien: '',
    nom_technicien: '',
    prenom_technicien: '',
    rapport_intervention: '',
    etat: 'en cours',
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && anomaly) {
      setFormData({
        mle_technicien: anomaly.mle_technicien || '',
        nom_technicien: anomaly.nom_technicien || '',
        prenom_technicien: anomaly.prenom_technicien || '',
        rapport_intervention: anomaly.rapport_intervention || '',
        etat: anomaly.etat || 'en cours',
      });
      setPhoto(null);
      setPhotoPreview(null);
    }
  }, [isOpen, anomaly]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (newStatus) => {
    setFormData(prev => ({ ...prev, etat: newStatus }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const submissionData = { ...formData, photo_resolution: photo };
      await onSubmit(anomaly.id, submissionData);
      onClose();
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getServiceTypeLabel = (type) => {
    const typeLabels = {
      'IT': 'IT',
      'Equipements aérogares': 'Equipements aérogares',
      'Infrastructure': 'Infrastructure'
    };
    return typeLabels[type] || type;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const statusOptions = [
    { value: 'en cours', label: 'En cours' },
    { value: 'resolu', label: 'Résolu' },
    { value: 'non resolu', label: 'Non résolu' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1040] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-[1041] w-full max-w-2xl bg-surface rounded-xl shadow-enterprise-xl flex flex-col max-h-[90vh]">
        <header className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-text-primary">Validation d'intervention</h2>
            {anomaly && (
              <p className="text-sm text-text-secondary mt-1">
                {getServiceTypeLabel(anomaly.idService.designation)} - Créée le {formatDate(anomaly.createdAt)}
              </p>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-text-secondary">
            <Icon name="X" size={22} />
          </Button>
        </header>
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6" encType='multipart/form-data'>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Input
              label="Matricule"
              name="mle_technicien"
              value={formData.mle_technicien}
              onChange={handleInputChange}
              placeholder="ex: T01234"
              required
            />
            <Input
              label="Nom"
              name="nom_technicien"
              value={formData.nom_technicien}
              onChange={handleInputChange}
              placeholder="Votre nom de famille"
              required
            />
            <Input
              label="Prénom"
              name="prenom_technicien"
              value={formData.prenom_technicien}
              onChange={handleInputChange}
              placeholder="Votre prénom"
              required
            />
            <Select
              label="État de l'anomalie"
              options={statusOptions}
              value={formData.etat}
              onChange={handleStatusChange}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-text-primary mb-2">Rapport d'intervention</label>
            <textarea
              name="rapport_intervention"
              value={formData.rapport_intervention}
              onChange={handleInputChange}
              placeholder="Décrivez en détail l'intervention effectuée, les pièces changées, les tests réalisés, etc."
              required
              className="w-full px-3 py-2 text-base border border-border rounded-md bg-surface text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
              rows={6}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-text-primary mb-2">Photo de l'intervention</label>
            <div className="flex items-center gap-4">
              <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                {photoPreview ? (
                  <Image src={photoPreview} alt="Aperçu" className="w-full h-full object-cover" />
                ) : (
                  <Icon name="Image" size={40} className="text-text-secondary" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-text-secondary mb-2">Ajoutez une photo claire de l'intervention terminée.</p>
                <Input
                  type="file"
                  name="photo"
                  onChange={handlePhotoChange}
                  accept="image/png, image/jpeg"
                />
              </div>
            </div>
          </div>

          <footer className="flex justify-end gap-4 pt-6 border-t border-border">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Icon name="Loader2" className="animate-spin mr-2" /> : null}
              Soumettre la validation
            </Button>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default ValidationModal;
