import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const GlobalHeader = ({ 
  user = { name: 'Admin User', type: 'admin' }, 
  onLogout = () => {},
  className = '' 
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    setIsProfileOpen(false);
    onLogout();
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-[1000] bg-surface border-b border-enterprise shadow-enterprise ${className}`}>
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Activity" size={20} color="white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold text-text-primary leading-none">
              AnomalyTracker
            </h1>
            <span className="text-xs text-text-secondary font-medium">
              ONDA
            </span>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center space-x-2 px-3 py-2 hover:bg-muted transition-enterprise"
          >
            <div className="flex items-center justify-center w-8 h-8 bg-secondary rounded-full">
              <Icon name="User" size={16} color="white" />
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium text-text-primary">
                {user?.code}
              </span>
              <span className="text-xs text-text-secondary capitalize">
                {user?.type}
              </span>
            </div>
            <Icon 
              name="ChevronDown" 
              size={16} 
              className={`text-text-secondary transition-transform duration-200 ${
                isProfileOpen ? 'rotate-180' : ''
              }`} 
            />
          </Button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-surface border border-enterprise rounded-lg shadow-enterprise-md z-[1010] animate-fade-in">
              <div className="p-3 border-b border-enterprise">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-secondary rounded-full">
                    <Icon name="User" size={20} color="white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {user?.code}
                    </p>
                    <p className="text-xs text-text-secondary capitalize">
                      Compte {user?.type} 
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-2">   
                
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-error hover:bg-red-50 rounded-md transition-enterprise"
                >
                  <Icon name="LogOut" size={16} />
                  <span>Se décoonecter</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Overlay for mobile */}
      {isProfileOpen && (
        <div 
          className="fixed inset-0 z-[999] bg-black/20 lg:hidden"
          onClick={() => setIsProfileOpen(false)}
        />
      )}
    </header>
  );
};

export default GlobalHeader;