import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';
import { loginRequest } from 'api';

const LoginForm = ({ onLogin = () => {} }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    code: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);


  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.code) {
      newErrors.code = 'Le code est requis';
    }

    if (!formData?.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
    }


    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };


   const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});
    try {
      const { user, token } = await loginRequest(formData.code, formData.password);

      // App state côté parent
      onLogin?.(user, token);

      // Redirection (comme avant)
      if (user.type === "admin")
          navigate('/admin-dashboard-add-anomaly-tab');
      else
          navigate('/technician-dashboard');

    } catch (error) {
      setErrors({ general: error.message || 'Erreur de connexion.' });
    } finally {
      setIsLoading(false);
    }
  };

  // const handleSubmit = async (e) => {
  //   e?.preventDefault();



    
  //   if (!validateForm()) return;

  //   setIsLoading(true);

  //   try {
  //     // Simulate API call delay
  //     await new Promise(resolve => setTimeout(resolve, 1500));

  //     // Check credentials against mock data
  //     if (formData?.code === mockCredentials?.code && formData?.password === mockCredentials?.password) {
  //       // Successful authentication
  //       const user = {
  //         id: 1,
  //         name: 'Administrateur Système',
  //         code: mockCredentials.code,
  //         role: mockCredentials.role
  //       };

  //       onLogin(user);

  //       // Navigate to dashboard
  //       navigate('/admin-dashboard-add-anomaly-tab');
  //     } else {
  //       // Invalid credentials
  //       setErrors({
  //         general: `Identifiants invalides. Utilisez le code: ${mockCredentials?.code} et le mot de passe: ${mockCredentials?.password}`
  //       });
  //     }
  //   } catch (error) {
  //     setErrors({
  //       general: 'Erreur de connexion. Veuillez réessayer.'
  //     });
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };


  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Error Message */}
        {errors?.general && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} className="text-red-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">
                  Erreur d'authentification
                </p>
                <p className="text-sm text-red-700 mt-1">
                  {errors?.general}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Code Input */}
        <Input
          label="Code d'accès"
          type="text"
          placeholder="Entrez votre code d'accès"
          value={formData?.code}
          onChange={(e) => handleInputChange('code', e?.target?.value)}
          error={errors?.code}
          required
          disabled={isLoading}
        />

        {/* Password Input */}
        <Input
          label="Mot de passe"
          type="password"
          placeholder="Entrez votre mot de passe"
          value={formData?.password}
          onChange={(e) => handleInputChange('password', e?.target?.value)}
          error={errors?.password}
          required
          disabled={isLoading}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          disabled={isLoading}
          iconName={isLoading ? undefined : "LogIn"}
          iconPosition="left"
        >
          {isLoading ? 'Connexion en cours...' : 'Se connecter'}
        </Button>

      </form>
    </div>
  );
};

export default LoginForm;