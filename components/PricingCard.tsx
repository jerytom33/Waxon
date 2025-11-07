import React from 'react';
import { PricingTier } from '../types';
import { CheckIcon } from './IconComponents';

const PricingCard: React.FC<PricingTier> = ({ level, price, priceDetails, features, isFeatured }) => {
  const cardClasses = isFeatured
    ? "bg-[#0a0a0a] border-2 border-purple-500 transform lg:scale-105 shadow-2xl shadow-purple-500/20"
    : "bg-white/5 border border-white/10";

  const buttonClasses = isFeatured
    ? "bg-purple-600 text-white font-bold shadow-[0_0_20px_rgba(147,51,234,0.5)]"
    : "bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20";

  return (
    <div className={`p-8 rounded-2xl ${cardClasses} transition-all duration-300 flex flex-col cursor-pointer`}>
      <h4 className="text-xs uppercase text-purple-400 font-bold tracking-widest mb-2">{level}</h4>
      <div className="mb-6">
        <span className="text-4xl font-extrabold text-white">{price}</span>
        <span className="text-sm text-gray-400 ml-2">{priceDetails}</span>
      </div>
      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon />
            <span className="text-sm text-gray-300 ml-3">{feature}</span>
          </li>
        ))}
      </ul>
      <a href="#contact" className={`w-full text-center py-3 px-8 rounded-full transition-colors duration-300 ${buttonClasses} text-sm`}>
        Select Plan
      </a>
    </div>
  );
};

export default PricingCard;