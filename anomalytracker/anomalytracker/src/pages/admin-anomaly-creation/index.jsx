import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import RoleBasedTabNavigation from '../../components/ui/RoleBasedTabNavigation';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import ServiceTypeSelector from './components/ServiceTypeSelector';
import DescriptionEditor from './components/DescriptionEditor';
import PhotoUploadZone from './components/PhotoUploadZone';
import FormCompletionSidebar from './components/FormCompletionSidebar';
import FormActions from './components/FormActions';
import SuccessModal from './components/SuccessModal';
import Icon from '../../components/AppIcon';

const AdminAnomalyCreation = () => {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    serviceType: '',
    description: '',
    photos: []
  });
  
  // UI state
  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createdAnomalyId, setCreatedAnomalyId] = useState(null);

  // Mock user data
  const userData = {
    role: 'admin',
    name: 'Marie Dubois',
    email: 'marie.dubois@anomalytracker.fr'
  };

  // Track changes
  useEffect(() => {
    const hasData = formData?.serviceType || formData?.description?.trim() || formData?.photos?.length > 0;
    setHasChanges(hasData);
  }, [formData]);

  // Form validation
  const validateForm = () => {
    const errors = {};
    
    if (!formData?.serviceType) {
      errors.serviceType = 'Le type de service est requis';
    }
    
    if (!formData?.description?.trim()) {
      errors.description = 'La description est requise';
    } else if (formData?.description?.trim()?.length < 10) {
      errors.description = 'La description doit contenir au moins 10 caractères';
    }
    
    // Photo validation
    const invalidPhotos = formData?.photos?.filter(photo => !photo?.uploaded);
    if (invalidPhotos?.length > 0) {
      errors.photos = 'Certaines photos ne sont pas encore téléchargées';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors)?.length === 0;
  };

  // Form handlers
  const handleServiceTypeChange = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
    if (validationErrors?.serviceType) {
      setValidationErrors(prev => ({ ...prev, serviceType: undefined }));
    }
  };

  const handleDescriptionChange = (value) => {
    setFormData(prev => ({ ...prev, description: value }));
    if (validationErrors?.description) {
      setValidationErrors(prev => ({ ...prev, description: undefined }));
    }
  };

  const handlePhotosChange = (photos) => {
    setFormData(prev => ({ ...prev, photos }));
    if (validationErrors?.photos) {
      setValidationErrors(prev => ({ ...prev, photos: undefined }));
    }
  };

  // Action handlers
  const handleSaveDraft = async () => {
    setIsDraftSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert('Brouillon sauvegardé avec succès');
      
    } catch (error) {
      console.error('Error saving draft:', error);
      alert('Erreur lors de la sauvegarde du brouillon');
    } finally {
      setIsDraftSaving(false);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock anomaly creation
      const newAnomalyId = Date.now();
      setCreatedAnomalyId(newAnomalyId);
      
   
      
      // Show success modal
      setShowSuccessModal(true);
      
      // Reset form
      setFormData({
        serviceType: '',
        description: '',
        photos: []
      });
      setHasChanges(false);
      setValidationErrors({});
      
    } catch (error) {
      console.error('Error creating anomaly:', error);
      alert('Erreur lors de la création de l\'anomalie');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/admin-analytics-dashboard');
  };

  const handleLogout = () => {
    navigate('/login-authentication');
  };

  const handleCreateAnother = () => {
    setShowSuccessModal(false);
    setCreatedAnomalyId(null);
  };

  const isFormValid = formData?.serviceType && 
                     formData?.description?.trim()?.length >= 10 && 
                     Object.keys(validationErrors)?.length === 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <NavigationHeader 
        userRole={userData?.role}
        userName={userData?.name}
        onLogout={handleLogout}
      />
      <RoleBasedTabNavigation userRole={userData?.role} />
      <BreadcrumbTrail userRole={userData?.role} />
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">
                Créer une nouvelle anomalie
              </h1>
              <p className="text-muted-foreground">
                Documentez et signalez une anomalie pour traitement par l'équipe technique
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Service Type Section */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Settings" size={16} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Type de service
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Sélectionnez la catégorie qui correspond le mieux à l'anomalie
                    </p>
                  </div>
                </div>
                
                <ServiceTypeSelector
                  value={formData?.serviceType}
                  onChange={handleServiceTypeChange}
                  error={validationErrors?.serviceType}
                  required
                />
              </div>

              {/* Description Section */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="FileText" size={16} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Description détaillée
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Décrivez l'anomalie de manière précise pour faciliter le diagnostic
                    </p>
                  </div>
                </div>
                
                <DescriptionEditor
                  value={formData?.description}
                  onChange={handleDescriptionChange}
                  error={validationErrors?.description}
                  autoSave={true}
                />
              </div>

              {/* Photos Section */}
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Camera" size={16} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Photos (optionnel)
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Ajoutez des images pour illustrer l'anomalie
                    </p>
                  </div>
                </div>
                
                <PhotoUploadZone
                  files={formData?.photos}
                  onChange={handlePhotosChange}
                  error={validationErrors?.photos}
                  maxFiles={5}
                  maxSizeMB={5}
                />
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FormCompletionSidebar
              serviceType={formData?.serviceType}
              description={formData?.description}
              photos={formData?.photos}
              validationErrors={validationErrors}
            />
          </div>
        </div>
      </div>
      {/* Form Actions */}
      <FormActions
        onSaveDraft={handleSaveDraft}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isValid={isFormValid}
        hasChanges={hasChanges}
        isSubmitting={isSubmitting}
        isDraftSaving={isDraftSaving}
      />
      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        anomalyId={createdAnomalyId}
        serviceType={formData?.serviceType}
        onCreateAnother={handleCreateAnother}
      />
    </div>
  );
};

export default AdminAnomalyCreation;