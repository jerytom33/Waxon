import React from 'react';
import { Service } from '../types';

const ServiceCard: React.FC<Service> = ({ icon, title, description }) => {
  return (
    <div className="relative bg-[#0a0a0a] p-8 rounded-2xl border border-white/10 group overflow-hidden cursor-pointer">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/20 via-fuchsia-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Spotlight effect */}
      <div className="absolute inset-0 group-hover:bg-[radial-gradient(ellipse_40%_40%_at_50%_0%,rgba(192,38,211,0.15),rgba(255,255,255,0))]"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-center h-14 w-14 mb-6 bg-white/10 border border-white/20 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h4 className="text-2xl font-bold text-white mb-3">{title}</h4>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;