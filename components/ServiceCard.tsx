import React from 'react';
import { Service } from '../types';

const ServiceCard: React.FC<Service> = ({ icon, title, description }) => {
  return (
    <div className="
      relative 
      bg-[#0e0e10] 
      p-8 
      rounded-2xl 
      border 
      border-white/10 
      group 
      cursor-pointer 
      transition-all 
      duration-300 
      ease-in-out
      shadow-lg 
      shadow-black/40 
      hover:scale-[0.98] 
      hover:bg-[#0a0a0a]
      hover:shadow-[inset_5px_5px_10px_#060606,inset_-5px_-5px_10px_#1a1a1e]
      hover:border-transparent
    ">
      <div className="relative z-10">
        <div className="flex items-center justify-center h-14 w-14 mb-6 bg-white/10 border border-white/20 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;