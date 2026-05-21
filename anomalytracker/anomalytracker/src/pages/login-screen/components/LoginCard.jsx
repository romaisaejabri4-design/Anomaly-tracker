import React from 'react';
import CompanyLogo from './CompanyLogo';
import LoginForm from './LoginForm';

const LoginCard = ({ onLogin = () => {} }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Main Login Card */}
      <div className="bg-surface border border-enterprise rounded-2xl shadow-enterprise-lg p-8">
        {/* Logo Section */}
        <CompanyLogo className="mb-8" />

        {/* Divider */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-enterprise"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-surface px-4 text-text-secondary font-medium">
              Authentification
            </span>
          </div>
        </div>

        {/* Login Form */}
        <LoginForm onLogin={onLogin} />
      </div>
      {/* Footer Information */}
      <div className="mt-6 text-center">
        <p className="text-xs text-text-secondary">
          Version 2.1.4 • Sécurisé par SSL
        </p>
        <p className="text-xs text-text-secondary mt-1">
          © {new Date()?.getFullYear()} AnomalyTracker. Tous droits réservés.
        </p>
        <p className='text-enterprise mt-1'>Réalisé par Romaisae JABRI</p>
      </div>
    </div>
  );
};

export default LoginCard;