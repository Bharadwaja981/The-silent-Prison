import React from 'react';
import { Archive, BookOpen, Users } from 'lucide-react';

const PrivateContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 lg:ml-20 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg shadow-lg">
            <Archive className="h-8 w-8" />
          </div>
          <h1 className="ml-4 text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-300">
            Exclusive Member Content
          </h1>
        </div>

        {/* Welcome Section */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-amber-500/20">
          <h2 className="text-2xl font-bold text-amber-400 mb-4">Welcome, Valued Member!</h2>
          <p className="text-gray-300 mb-4">
            Thank you for being a part of our community. Here you'll find exclusive content, early access to chapters, 
            behind-the-scenes material, and special features not available to regular visitors.
          </p>
          <div className="flex items-center text-amber-400">
            <Archive className="h-5 w-5 mr-2" />
            <span>Your membership supports the continued development of The Silent Prison</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Exclusive Chapters */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300 group">
            <div className="p-3 bg-amber-500/10 rounded-lg w-fit mb-4">
              <BookOpen className="h-8 w-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Exclusive Chapters</h3>
            <p className="text-gray-400 mb-4">Read special chapters and side stories only available to members.</p>
            <button className="text-amber-400 hover:text-amber-300 font-medium flex items-center group-hover:translate-x-1 transition-transform">
              Read Now <span className="ml-1">→</span>
            </button>
          </div>

          {/* Community */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300 group">
            <div className="p-3 bg-amber-500/10 rounded-lg w-fit mb-4">
              <Users className="h-8 w-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Member Community</h3>
            <p className="text-gray-400 mb-4">Join discussions with other members and the author.</p>
            <button className="text-amber-400 hover:text-amber-300 font-medium flex items-center group-hover:translate-x-1 transition-transform">
              Join Discussions <span className="ml-1">→</span>
            </button>
          </div>

          {/* Behind the Scenes */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300 group">
            <div className="p-3 bg-amber-500/10 rounded-lg w-fit mb-4">
              <Archive className="h-8 w-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Behind the Scenes</h3>
            <p className="text-gray-400 mb-4">Exclusive insights into the world-building and writing process.</p>
            <button className="text-amber-400 hover:text-amber-300 font-medium flex items-center group-hover:translate-x-1 transition-transform">
              Explore <span className="ml-1">→</span>
            </button>
          </div>
        </div>

        {/* Member Benefits */}
        <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-6 rounded-xl border-l-4 border-amber-500">
          <h3 className="text-xl font-bold text-amber-400 mb-4 flex items-center">
            <Archive className="h-6 w-6 mr-2" /> Member Benefits
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <Archive className="h-5 w-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
              <span>Early access to new chapters</span>
            </li>
            <li className="flex items-start">
              <Archive className="h-5 w-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
              <span>Exclusive content and side stories</span>
            </li>
            <li className="flex items-start">
              <Archive className="h-5 w-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
              <span>Behind-the-scenes material</span>
            </li>
            <li className="flex items-start">
              <Archive className="h-5 w-5 text-amber-400 mt-0.5 mr-2 flex-shrink-0" />
              <span>Member-only community access</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivateContent;
