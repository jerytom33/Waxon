import React from 'react';
import { TRUSTED_BY_LOGOS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="features" className="relative py-24 md:py-32 text-center overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        <div className="animate-fade-in" style={{ animationDuration: '1s' }}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-500">
                Affordable & Innovative
              </span>
              <br />
              IT Solutions for You
            </h1>
            <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-8">
              The quantum leap for team collaboration. Connect minds, sync realities, and achieve the impossible with Waxon's cutting-edge digital services.
            </p>
            <div className="flex justify-center items-center space-x-4">
              <a
                href="#contact"
                className="text-sm bg-purple-600 text-white font-bold py-3 px-8 rounded-full shadow-[0_0_25px_rgba(147,51,234,0.6)] transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                Initialize System
              </a>
              <a
                href="#services"
                className="text-sm bg-white/10 border border-white/20 text-white font-bold py-3 px-8 rounded-full hover:bg-white/20 transition-colors duration-300 cursor-pointer"
              >
                View Documentation
              </a>
            </div>
        </div>

      </div>
      
      <div className="mt-20 md:mt-32 animate-fade-in-up" style={{ animationDelay: '0.5s', animationDuration: '1s' }}>
          <p className="text-center text-gray-500 uppercase tracking-widest text-xs mb-6">Trusted By The World's Best</p>
          <div className="relative">
              <div className="flex justify-center items-center space-x-8 md:space-x-12 opacity-60">
                  {TRUSTED_BY_LOGOS.map((logo, index) => (
                      <div key={index} className="h-8 w-auto">
                          {logo.icon}
                      </div>
                  ))}
              </div>
          </div>
      </div>

    </section>
  );
};

export default Hero;