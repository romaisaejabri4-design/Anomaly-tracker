import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roleOptions = [
    { value: 'admin', label: 'Administrateur' },
    { value: 'technician', label: 'Technicien' }
  ];

  // Mock credentials for authentication
  const mockCredentials = {
    admin: {
      email: 'admin@anomalytracker.fr',
      password: 'Admin123!',
      role: 'admin'
    },
    technician: {
      email: 'tech@anomalytracker.fr',
      password: 'Tech123!',
      role: 'technician'
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const validatePassword = (password) => {
    return {
      minLength: password?.length >= 8,
      hasUppercase: /[A-Z]/?.test(password),
      hasLowercase: /[a-z]/?.test(password),
      hasNumber: /\d/?.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/?.test(password)
    };
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear specific field error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    
    // Validation
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'L\'adresse e-mail est requise';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Format d\'e-mail invalide';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Le mot de passe est requis';
    }
    
    if (!formData?.role) {
      newErrors.role = 'Veuillez sélectionner votre rôle';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate authentication delay
    setTimeout(() => {
      const credentials = mockCredentials?.[formData?.role];
      
      if (credentials && 
          formData?.email === credentials?.email && 
          formData?.password === credentials?.password) {
        
        // Store authentication data
        localStorage.setItem('userRole', formData?.role);
        localStorage.setItem('userName', formData?.role === 'admin' ? 'Jean Dupont' : 'Marie Martin');
        localStorage.setItem('authToken', `token_${formData?.role}_${Date.now()}`);
        
        // Navigate to role-specific dashboard
        if (formData?.role === 'admin') {
          navigate('/admin-analytics-dashboard');
        } else {
          navigate('/technician-anomaly-queue-dashboard');
        }
      } else {
        setErrors({ 
          general: 'Identifiants incorrects. Veuillez vérifier votre e-mail, mot de passe et rôle.' 
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const passwordValidation = validatePassword(formData?.password);
  const showPasswordRequirements = formData?.password?.length > 0;

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Input */}
        <Input
          label="Adresse e-mail"
          type="email"
          placeholder="votre.email@ONDA.fr"
          value={formData?.email}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          error={errors?.email}
          required
          className="w-full"
        />

        {/* Password Input */}
        <div className="relative">
          <Input
            label="Mot de passe"
            type={showPassword ? 'text' : 'password'}
            placeholder="Entrez votre mot de passe"
            value={formData?.password}
            onChange={(e) => handleInputChange('password', e?.target?.value)}
            error={errors?.password}
            required
            className="w-full pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-smooth"
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
          </button>
        </div>

        {/* Password Requirements */}
        {showPasswordRequirements && (
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium text-foreground mb-2">Exigences du mot de passe :</p>
            <div className="grid grid-cols-1 gap-1 text-xs">
              <div className={`flex items-center space-x-2 ${passwordValidation?.minLength ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={passwordValidation?.minLength ? 'Check' : 'X'} size={14} />
                <span>Au moins 8 caractères</span>
              </div>
              <div className={`flex items-center space-x-2 ${passwordValidation?.hasUppercase ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={passwordValidation?.hasUppercase ? 'Check' : 'X'} size={14} />
                <span>Une lettre majuscule</span>
              </div>
              <div className={`flex items-center space-x-2 ${passwordValidation?.hasLowercase ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={passwordValidation?.hasLowercase ? 'Check' : 'X'} size={14} />
                <span>Une lettre minuscule</span>
              </div>
              <div className={`flex items-center space-x-2 ${passwordValidation?.hasNumber ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={passwordValidation?.hasNumber ? 'Check' : 'X'} size={14} />
                <span>Un chiffre</span>
              </div>
              <div className={`flex items-center space-x-2 ${passwordValidation?.hasSpecial ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={passwordValidation?.hasSpecial ? 'Check' : 'X'} size={14} />
                <span>Un caractère spécial</span>
              </div>
            </div>
          </div>
        )}

        {/* Role Selection */}
        <Select
          label="Rôle"
          placeholder="Sélectionnez votre rôle"
          options={roleOptions}
          value={formData?.role}
          onChange={(value) => handleInputChange('role', value)}
          error={errors?.role}
          required
          className="w-full"
        />

        {/* General Error */}
        {errors?.general && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error flex-shrink-0" />
              <p className="text-sm text-error">{errors?.general}</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={isLoading}
          disabled={isLoading}
          fullWidth
          iconName="LogIn"
          iconPosition="left"
        >
          {isLoading ? 'Connexion en cours...' : 'Se connecter'}
        </Button>

        {/* Forgot Password Link */}
        <div className="text-center">
          <button
            type="button"
            className="text-sm text-primary hover:text-primary/80 transition-smooth"
            onClick={() => {
              // Mock forgot password functionality
              alert('Fonctionnalité de récupération de mot de passe à venir');
            }}
          >
            Mot de passe oublié ?
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;