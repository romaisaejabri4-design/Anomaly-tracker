import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginBackground = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10">
          <Icon name="Zap" size={24} className="text-primary" />
        </div>
        <div className="absolute top-32 right-20">
          <Icon name="Shield" size={20} className="text-accent" />
        </div>
        <div className="absolute bottom-40 left-16">
          <Icon name="Settings" size={28} className="text-secondary" />
        </div>
        <div className="absolute bottom-20 right-32">
          <Icon name="BarChart3" size={22} className="text-primary" />
        </div>
        <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <Icon name="Activity" size={32} className="text-accent" />
        </div>
        <div className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2">
          <Icon name="TrendingUp" size={26} className="text-success" />
        </div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-accent/10 to-transparent rounded-full blur-3xl"></div>

      {/* Main Content Container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

      {/* Bottom Branding */}
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center space-x-4">
            <span>Conforme RGPD</span>
            <span>•</span>
            <span>ISO 27001</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Icon name="Shield" size={14} className="text-success" />
            <span>Connexion sécurisée</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginBackground;