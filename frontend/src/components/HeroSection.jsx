import React, { useEffect } from 'react';
import { Button } from './ui/button';
import { Play } from 'lucide-react';

const HeroSection = ({ onStartGameClick }) => {
  useEffect(() => {
    const handleStartGameClick = () => {
      onStartGameClick();
    };

    window.addEventListener('startGameClick', handleStartGameClick);
    return () => window.removeEventListener('startGameClick', handleStartGameClick);
  }, [onStartGameClick]);

  const handleVideoClick = () => {
    window.open('https://youtu.be/saqdwc3-Z30?si=vb_aB1P9v-Gqzt1D', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Main Title */}
        <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tight">
          ARIZONA
          <br />
          <span className="bg-gradient-to-r from-red-500 to-pink-600 bg-clip-text text-transparent">
            DRIP
          </span>
        </h1>

        {/* Subtitle */}
        <div className="text-xl md:text-2xl text-gray-200 mb-12 space-y-2 leading-relaxed">
          <p>Многопользовательская онлайн игра</p>
          <p>с огромным открытым миром, в котором</p>
          <p>ты можешь стать кем захочешь!</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Button 
            onClick={onStartGameClick}
            className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold px-8 py-4 text-lg rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Начать игру
          </Button>
          
          <Button 
            variant="outline"
            onClick={handleVideoClick}
            className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 text-lg rounded-full transition-all duration-200 transform hover:scale-105 bg-transparent"
          >
            <Play className="mr-2 h-5 w-5" />
            Видео об игре
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;