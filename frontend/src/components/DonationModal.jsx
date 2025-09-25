import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { X, CreditCard } from 'lucide-react';

const DonationModal = ({ isOpen, onClose }) => {
  const handlePaymentClick = (region) => {
    window.open('https://vk.com/arth4s', '_blank');
  };

  const donationItems = [
    {
      title: 'Покупка Админки',
      price: 'От 75 рублей',
      description: 'Получите административные привилегии на сервере'
    },
    {
      title: 'Биткоины',
      price: 'От 50 рублей', 
      description: 'Внутриигровая валюта для покупок'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-700 max-w-md w-full mx-4">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white text-center mb-6">
            Донат
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Donation Items */}
          <div className="space-y-4">
            {donationItems.map((item, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-red-400 font-bold mb-2">{item.price}</p>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white text-center mb-4">
              Способы оплаты:
            </h4>
            
            <Button 
              onClick={() => handlePaymentClick('russia')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <CreditCard className="h-5 w-5" />
              <span>Банк. карта Россия</span>
            </Button>
            
            <Button 
              onClick={() => handlePaymentClick('ukraine')}
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <CreditCard className="h-5 w-5" />
              <span>Банк. Карта Украина</span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DonationModal;