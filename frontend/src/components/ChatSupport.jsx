import React, { useState } from 'react';
import { Button } from './ui/button';
import { MessageCircle, X } from 'lucide-react';

const ChatSupport = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    window.open('https://vk.com/arth4s', '_blank');
    setIsOpen(false);
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="ml-2 hidden sm:inline">Связаться с нами</span>
      </Button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-sm w-80 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Связаться с нами</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-gray-300 mb-4 text-sm">
            Есть вопросы? Напишите нам!
          </p>
          
          <Button 
            onClick={handleContactClick}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors duration-200"
          >
            Написать в VK
          </Button>
        </div>
      )}
    </>
  );
};

export default ChatSupport;