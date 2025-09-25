import React, { useState } from 'react';
import { Button } from './ui/button';
import { Monitor, Smartphone, Download } from 'lucide-react';

const LauncherSection = () => {
  const [selectedDevice, setSelectedDevice] = useState('pc');

  const deviceData = {
    pc: {
      title: 'ПК версия',
      image: 'https://images.unsplash.com/photo-1640955014216-75201056c829?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBnYW1pbmd8ZW58MHx8fHwxNzU4ODIwOTYzfDA&ixlib=rb-4.1.0&q=85',
      requirements: [
        'Windows 10/11',
        'RAM: 4GB+',
        'Процессор: Intel i3/AMD Ryzen 3',
        'Видеокарта: GTX 750/RX 460',
        'Свободное место: 8GB'
      ]
    },
    mobile: {
      title: 'Мобильная версия',
      image: 'https://images.unsplash.com/photo-1688986760609-47835488547a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwZ2FtaW5nfGVufDB8fHx8MTc1ODgyMDk2OXww&ixlib=rb-4.1.0&q=85',
      requirements: [
        'Android 8.0+',
        'RAM: 3GB+',
        'Процессор: Snapdragon 660+',
        'Свободное место: 4GB',
        'Интернет соединение'
      ]
    }
  };

  return (
    <section id="launcher-section" className="py-20 px-4 bg-black bg-opacity-80">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Установи наш лаунчер
          </h2>
        </div>

        {/* Device Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-800 rounded-full p-2 flex space-x-2">
            <Button
              onClick={() => setSelectedDevice('pc')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-200 ${
                selectedDevice === 'pc' 
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white' 
                  : 'bg-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Monitor className="h-5 w-5" />
              <span>ПК</span>
            </Button>
            <Button
              onClick={() => setSelectedDevice('mobile')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-200 ${
                selectedDevice === 'mobile' 
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white' 
                  : 'bg-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Smartphone className="h-5 w-5" />
              <span>Мобайл</span>
            </Button>
          </div>
        </div>

        {/* Device Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Device Image */}
          <div className="text-center">
            <img 
              src={deviceData[selectedDevice].image} 
              alt={deviceData[selectedDevice].title}
              className="max-w-full h-auto mx-auto rounded-lg shadow-2xl"
            />
          </div>

          {/* Device Info */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-6">
              {deviceData[selectedDevice].title}
            </h3>
            
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Системные требования:</h4>
              <ul className="space-y-2">
                {deviceData[selectedDevice].requirements.map((req, index) => (
                  <li key={index} className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <Button 
              className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold px-8 py-4 text-lg rounded-full transition-all duration-200 transform hover:scale-105 w-full md:w-auto"
            >
              <Download className="mr-2 h-5 w-5" />
              СКАЧАТЬ
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LauncherSection;