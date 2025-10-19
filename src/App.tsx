import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import ChildProfile from './components/ChildProfile';
import NFTCollection from './components/NFTCollection';
import SubscriptionManager from './components/SubscriptionManager';
import LearningModule from './components/LearningModule';
import { UserProvider } from './contexts/UserContext';
import { Menu, Home, User, Star, CreditCard, BookOpen } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('dashboard');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'nfts', label: 'NFTs', icon: Star },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'learning', label: 'Learn', icon: BookOpen },
  ];

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'profile':
        return <ChildProfile />;
      case 'nfts':
        return <NFTCollection />;
      case 'subscription':
        return <SubscriptionManager />;
      case 'learning':
        return <LearningModule onComplete={() => setCurrentView('dashboard')} />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  if (!isConnected) {
    return <WelcomeScreen />;
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
        {/* Header */}
        <header className="glass-effect sticky top-0 z-50 px-4 py-3">
          <div className="flex items-center justify-between max-w-screen-xl mx-auto">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-xl">🎓</span>
              </div>
              <h1 className="text-xl font-bold text-white">EduQuest X</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                      currentView === item.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center space-x-3">
              <ConnectButton />
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className="md:hidden mt-4 p-4 glass-effect rounded-lg">
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id);
                        setShowMobileMenu(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
                        currentView === item.id
                          ? 'bg-white/20 text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="px-4 py-6">
          <div className="max-w-screen-xl mx-auto">
            {renderCurrentView()}
          </div>
        </main>
      </div>
    </UserProvider>
  );
}

export default App;