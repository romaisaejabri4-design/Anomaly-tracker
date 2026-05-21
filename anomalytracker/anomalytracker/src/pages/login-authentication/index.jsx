import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import CredentialsInfo from './components/CredentialsInfo';
import SecurityFeatures from './components/SecurityFeatures';

const LoginAuthentication = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const authToken = localStorage.getItem('authToken');
    const userRole = localStorage.getItem('userRole');
    
    if (authToken && userRole) {
      // Redirect to appropriate dashboard based on role
      if (userRole === 'admin') {
        navigate('/admin-analytics-dashboard');
      } else if (userRole === 'technician') {
        navigate('/technician-anomaly-queue-dashboard');
      }
    }
  }, [navigate]);

  return (
    <>
      <Helmet>
        <title>Connexion - AnomalyTracker | Gestion d'Anomalies ONDA</title>
        <meta name="description" content="Connectez-vous à AnomalyTracker pour accéder à votre tableau de bord de gestion d'anomalies. Authentification sécurisée pour administrateurs et techniciens." />
        <meta name="keywords" content="connexion, authentification, anomalies, gestion, ONDA, sécurité" />
      </Helmet>
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(14,165,233,0.1),transparent_50%)]"></div>

        {/* Main Content Container */}
        <div className="relative w-full max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Column - Authentication Form */}
            <div className="order-2 lg:order-1">
              <div className="bg-card rounded-2xl shadow-elevated border border-border p-8 lg:p-10">
                <AuthHeader />
                <LoginForm />
                <CredentialsInfo />
              </div>
            </div>

            {/* Right Column - Security Features & Branding */}
            <div className="order-1 lg:order-2 space-y-6">
              {/* Welcome Section */}
              <div className="text-center lg:text-left">
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  Bienvenue sur
                  <span className="block text-primary">AnomalyTracker</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Plateforme de gestion d'anomalies conçue pour optimiser 
                  les flux de travail des équipes techniques et administratives.
                </p>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-card/50 rounded-lg border border-border/50">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Suivi en temps réel</h3>
                    <p className="text-sm text-muted-foreground">Monitoring continu des anomalies</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-card/50 rounded-lg border border-border/50">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Analyses avancées</h3>
                    <p className="text-sm text-muted-foreground">Tableaux de bord et statistiques</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-card/50 rounded-lg border border-border/50">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Gestion collaborative</h3>
                    <p className="text-sm text-muted-foreground">Workflow optimisé pour les équipes</p>
                  </div>
                </div>
              </div>

              {/* Security Features Component */}
              <SecurityFeatures />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <span>© {new Date()?.getFullYear()} AnomalyTracker</span>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <span>Tous droits réservés</span>
              <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
              <span>Version 2.1.0</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Plateforme sécurisée conforme aux standards européens RGPD
            </p>
            <p className='text-enterprise'>Réalisé par Romaisae JABRI</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginAuthentication;