import React, { useState, useEffect } from 'react';
import { BookOpen, Users } from 'lucide-react';
import { FaBook, FaChevronDown, FaUpload, FaFileAlt, FaCog } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

interface AdminDashboardProps {
  onNavigate: (section: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('chapters');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Redirect to home if not admin
    if (!user?.isAdmin) {
      onNavigate('home');
    }
  }, [user, onNavigate]);

  // Don't render anything if not admin (will redirect)
  if (!user?.isAdmin) {
    return null;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chapters':
        return <ChaptersTab />;
      case 'characters':
        return <CharactersTab />;
      case 'lore':
        return <LoreTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <ChaptersTab />;
    }
  };

  const handleBackToSite = () => {
    onNavigate('home');
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gray-900 text-white p-4 flex-shrink-0">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleBackToSite}
              className="text-gray-300 hover:text-white mr-4"
              title="Back to Site"
            >
              ← Back to Site
            </button>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-2 bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span>Admin User</span>
              <FaChevronDown className={`transition-transform ${isMenuOpen ? 'transform rotate-180' : ''}`} />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
                <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Logout</a>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 text-white p-4 overflow-y-auto flex-shrink-0">
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('chapters')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${activeTab === 'chapters' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
            >
              <BookOpen className="h-5 w-5" />
              <span>Chapters</span>
            </button>
            <button
              onClick={() => setActiveTab('characters')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${activeTab === 'characters' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
            >
              <Users className="h-5 w-5" />
              <span>Characters</span>
            </button>
            <button
              onClick={() => setActiveTab('lore')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${activeTab === 'lore' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
            >
              <FaBook size={20} />
              <span>Lore</span>
            </button>
            <div className="border-t border-gray-700 my-2"></div>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-gray-700' : 'hover:bg-gray-700'}`}
            >
              <FaCog size={20} />
              <span>Settings</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto bg-gray-100">
          <div className="bg-white rounded-lg shadow p-6 h-full">
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

// Tab Components
const ChaptersTab: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle chapter upload
    console.log('Uploading chapters:', files);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Chapters</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <FaUpload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <input
            type="file"
            id="chapter-upload"
            className="hidden"
            onChange={handleFileChange}
            multiple
            accept=".md,.txt"
          />
          <label
            htmlFor="chapter-upload"
            className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Select Files
          </label>
          <p className="mt-2 text-sm text-gray-500">
            {files.length > 0 ? `${files.length} file(s) selected` : 'or drag and drop files here'}
          </p>
        </div>
        {files.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium">Files to upload:</h3>
            <ul className="bg-gray-50 p-4 rounded-md">
              {files.map((file, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <FaFileAlt className="h-5 w-5 text-gray-500" />
                  <span>{file.name}</span>
                </li>
              ))}
            </ul>
            <button
              type="submit"
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Upload Chapters
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

const CharactersTab: React.FC = () => {
  // Placeholder for character management
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Characters</h2>
      <p className="text-gray-600">Character management coming soon...</p>
    </div>
  );
};

const LoreTab: React.FC = () => {
  // Placeholder for lore management
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Lore</h2>
      <p className="text-gray-600">Lore management coming soon...</p>
    </div>
  );
};

const SettingsTab: React.FC = () => {
  // Placeholder for settings
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Settings</h2>
      <p className="text-gray-600">Settings coming soon...</p>
    </div>
  );
};

export default AdminDashboard;
