import React from 'react';
import { Home, BookOpen, Archive, Users, Map, Clock, UserCircle, LogOut, Plus, Minus } from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';
import Login from './auth/Login';
import Register from './auth/Register';
import { useAuth } from '../context/AuthContext';

interface NavigationProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  showLogin: boolean;
  setShowLogin: (show: boolean) => void;
  showRegister: boolean;
  setShowRegister: (show: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  currentSection,
  onNavigate,
  mobileMenuOpen,
  setMobileMenuOpen,
  showLogin,
  setShowLogin,
  showRegister,
  setShowRegister
}) => {
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;

  // Check if user is admin
  const isAdminUser = user?.isAdmin === true;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'reader', label: 'Read', icon: BookOpen },
    { id: 'lore', label: 'Lore', icon: Archive },
    { id: 'characters', label: 'Characters', icon: Users },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    ...(isLoggedIn ? [
      {
        id: 'private',
        label: 'Private Content',
        icon: Archive,
        isPremium: true
      },
      ...(isAdminUser ? [{
        id: 'admin',
        label: 'Admin',
        icon: FaShieldAlt,
        isAdmin: true
      }] : [])
    ] : []),
  ];

  const handleNavClick = (sectionId: string) => {
    console.log('Navigation clicked:', sectionId);
    console.log('isAdminUser:', isAdminUser);
    console.log('User:', user);
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:fixed lg:top-0 lg:left-0 lg:h-full lg:w-20 lg:bg-gray-800/90 lg:backdrop-blur-sm lg:border-r lg:border-blue-500/30 lg:flex lg:flex-col lg:items-center lg:py-8 lg:z-40">
        <div className="mb-12">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center font-orbitron font-bold text-white text-xl">
            SP
          </div>
        </div>
        
        <div className="flex flex-col space-y-6">
          {navItems.map((item) => {
            const { id, label, icon: Icon, isPremium = false } = item;
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={`p-3 rounded-lg transition-all duration-300 group relative ${
                  currentSection === id
                    ? isPremium
                      ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-500/30 animate-pulse'
                      : 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : isPremium
                      ? 'text-amber-400 hover:text-amber-300 hover:bg-gray-700/80 border border-amber-500/30'
                      : 'text-gray-400 hover:text-blue-400 hover:bg-gray-700'
                }`}
                title={label}
              >
                <Icon size={24} />
                <span className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto">
          <button
            onClick={isLoggedIn ? handleLogout : () => setShowLogin(true)}
            className="p-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
            title={isLoggedIn ? 'Logout' : 'Login'}
          >
            {isLoggedIn ? <LogOut className="h-5 w-5" /> : <UserCircle className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <header className="fixed top-0 left-0 right-0 bg-gray-800/95 backdrop-blur-sm border-b border-blue-500/30 px-4 py-3 flex items-center justify-between z-50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center font-orbitron font-bold text-white text-sm">
              SP
            </div>
            <span className="font-orbitron text-lg font-bold text-blue-300">The Silent Prison</span>
          </div>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
          >
            {mobileMenuOpen ? <Minus size={24} /> : <Plus size={24} />}
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)} />
        )}

        {/* Mobile Menu */}
        <div className={`fixed top-0 right-0 h-full w-80 bg-gray-800 border-l border-blue-500/30 transform transition-transform duration-300 z-50 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6 pt-20">
            <nav className="space-y-4">
              {navItems.map((item) => {
                const { id, label, icon: Icon, isPremium = false } = item;
                return (
                  <button
                    key={id}
                    onClick={() => handleNavClick(id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                      currentSection === id
                        ? isPremium
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-500/30'
                          : 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                        : isPremium
                          ? 'text-amber-400 hover:text-amber-300 hover:bg-gray-700/80 border border-amber-500/30'
                          : 'text-gray-400 hover:text-blue-400 hover:bg-gray-700'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{label}</span>
                  </button>
                );
              })}

              {/* Mobile Auth Buttons */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <button
                  onClick={isLoggedIn ? logout : () => setShowLogin(true)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white rounded-md"
                >
                  {isLoggedIn ? <LogOut className="h-5 w-5" /> : <UserCircle className="h-5 w-5" />}
                  <span>{isLoggedIn ? 'Logout' : 'Login'}</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Auth Modals */}
      {showLogin && (
        <Login 
          onClose={() => setShowLogin(false)} 
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          onLoginSuccess={() => onNavigate('private')}
        />
      )}
      {showRegister && (
        <Register
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Navigation;