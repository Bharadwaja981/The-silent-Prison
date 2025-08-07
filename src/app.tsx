import { useState, useEffect } from 'react';
// Icons are used in other components
import HomePage from './components/HomePage';
import ChapterReader from './components/ChapterReader';
import ParticleEffect from './components/ParticleEffect';
import LoreArchive from './components/LoreArchive';
import CharacterHub from './components/CharacterHub';
import InteractiveMap from './components/InteractiveMap';
import Timeline from './components/Timeline';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import PrivateContent from './components/PrivateContent';
import AdminDashboard from './components/admin/AdminDashboard';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [currentSection, setCurrentSection] = useState('home');  // Changed to start with homepage
  const [isLoading, setIsLoading] = useState(false);  // Changed to false to skip loading screen
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    // Simulate loading screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const renderCurrentSection = () => {
    console.log('Current section:', currentSection);
    switch (currentSection) {
      case 'home':
        return <HomePage onNavigate={setCurrentSection} onLogin={() => setShowLogin(true)} />;
      case 'reader':
        return <ChapterReader />;
      case 'lore':
        return <LoreArchive />;
      case 'characters':
        return <CharacterHub />;
      case 'map':
        return <InteractiveMap />;
      case 'timeline':
        return <Timeline />;
      case 'private':
        return <PrivateContent />;
      case 'admin':
        console.log('Rendering AdminDashboard');
        return <AdminDashboard onNavigate={setCurrentSection} />;
      default:
        console.log('Default case - navigating to home');
        return <HomePage onNavigate={setCurrentSection} onLogin={() => setShowLogin(true)} />;
    }
  };

  // Special handling for admin dashboard to avoid layout conflicts
  if (currentSection === 'admin') {
    return (
      <AuthProvider>
        {renderCurrentSection()}
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-inter overflow-x-hidden">
        <Navigation 
          currentSection={currentSection}
          onNavigate={setCurrentSection}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          showLogin={showLogin}
          setShowLogin={setShowLogin}
          showRegister={showRegister}
          setShowRegister={setShowRegister}
        />
        
        <main className="relative">
          {renderCurrentSection()}
        </main>
        <ParticleEffect />
      </div>
    </AuthProvider>
  );
}

export default App;