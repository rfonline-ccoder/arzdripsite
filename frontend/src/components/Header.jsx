import React from 'react';
import { Button } from './ui/button';

const Header = ({ onDonationClick }) => {
  const handleForumClick = () => {
    window.open('https://forum.arz-drip.ru/', '_blank');
  };

  return (
    <header className="bg-gray-900 bg-opacity-90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-8">
            <a 
              href="/" 
              className="text-white hover:text-red-400 transition-colors font-medium border-b-2 border-red-500 pb-1"
            >
              Главная
            </a>
            <button 
              onClick={onDonationClick}
              className="text-white hover:text-red-400 transition-colors font-medium"
            >
              Донат
            </button>
            <button 
              onClick={handleForumClick}
              className="text-white hover:text-red-400 transition-colors font-medium"
            >
              Форум
            </button>
          </nav>

          {/* Action Button */}
          <div className="flex items-center">
            <Button 
              className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-medium px-6 py-2 rounded-lg transition-all duration-200"
              onClick={() => {
                const startGameEvent = new CustomEvent('startGameClick');
                window.dispatchEvent(startGameEvent);
              }}
            >
              Начать игру ↓
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;