import React, { useState } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import LauncherSection from './LauncherSection';
import DonationModal from './DonationModal';
import ChatSupport from './ChatSupport';

const HomePage = () => {
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showLauncherSection, setShowLauncherSection] = useState(false);

  const handleDonationClick = () => {
    setShowDonationModal(true);
  };

  const handleStartGameClick = () => {
    setShowLauncherSection(true);
    // Scroll to launcher section
    setTimeout(() => {
      const launcherSection = document.getElementById('launcher-section');
      if (launcherSection) {
        launcherSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <iframe
          src="https://www.youtube.com/embed/saqdwc3-Z30?autoplay=1&mute=1&loop=1&playlist=saqdwc3-Z30&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1"
          className="absolute inset-0 w-full h-full object-cover"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Background Video"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Header onDonationClick={handleDonationClick} />
        <HeroSection onStartGameClick={handleStartGameClick} />
        {showLauncherSection && <LauncherSection />}
      </div>

      {/* Donation Modal */}
      <DonationModal 
        isOpen={showDonationModal} 
        onClose={() => setShowDonationModal(false)} 
      />

      {/* Chat Support */}
      <ChatSupport />
    </div>
  );
};

export default HomePage;