import React, { useState } from 'react';
import Suppliericon from '../assets/supplier.png';
import Resellericon from '../assets/reseller.png';
import Storeicon from '../assets/store.png';
import Onlinestoreicon from '../assets/onlinestore.png';
import Cookingicon from '../assets/cooking.png';

const Programkami = () => {
  const [selectedModule, setSelectedModule] = useState(null);
  
  const modules = [
    {
      id: 1,
      title: 'SUPPLIER',
      icon: <img src={Suppliericon} alt="Supplier Icon" className="w-12 h-auto" />,
      description: 'Layanan B2B untuk hotel, restoran, dan berbagai industri lainnya dengan kualitas terjamin.',
    },
    {
      id: 2,
      title: 'ONLINE STORE',
      icon: <img src={Onlinestoreicon} alt="Onlinestore Icon" className="w-12 h-auto"/>,
      description: 'Tersedia di berbagai platform e-commerce terkemuka untuk kemudahan berbelanja Anda.',
    },
    {
      id: 3,
      title: 'OFFLINE STORE',
      icon: <img src={Storeicon} alt="Store Icon" className="w-12 h-auto" />,
      description: 'Kunjungi toko fisik kami di pusat kota Bandung untuk pengalaman berbelanja langsung.',
    },
    {
      id: 4,
      title: 'RESELLER',
      icon: <img src={Resellericon} alt="Reseller Icon" className="w-12 h-auto"/>,
      description: 'Bergabunglah menjadi mitra reseller kami dan buka titik retail di area Anda.',
    },
    {
      id: 5,
      title: 'COOKING CLASS',
      icon: <img src={Cookingicon} alt="Cooking Icon" className="w-12 h-auto"/>,
      description: 'Kelas memasak untuk anak-anak yang ingin belajar membuat berbagai hidangan lezat.',
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Program Kami
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Temukan berbagai layanan yang kami tawarkan untuk memenuhi kebutuhan Anda
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div 
              key={module.id}
              className="relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group"
              onClick={() => handleModuleClick(module)}
            >
              <div className="p-6">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full mb-4 text-white">
                  {module.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
                <p className="text-gray-600 text-base">{module.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programkami;