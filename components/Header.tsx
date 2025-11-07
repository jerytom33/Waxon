import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { MenuIcon, XIcon } from './IconComponents';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 py-4 px-4 sm:px-8 backdrop-blur-lg bg-black/30 border-b border-white/10">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3 cursor-pointer">
           <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
             <circle cx="16" cy="16" r="14" className="stroke-purple-500" strokeWidth="2"/>
             <circle cx="16" cy="16" r="8" className="fill-fuchsia-500"/>
           </svg>
          <span className="text-xl font-bold tracking-wider text-white">Waxon</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer">
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
            <a href="#contact" className="text-sm bg-purple-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-purple-700 transition-all duration-300 shadow-[0_0_20px_rgba(147,51,234,0.5)] cursor-pointer">
                Get a Quote
            </a>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none cursor-pointer">
            {isMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden mt-4 bg-gray-900/80 backdrop-blur-md rounded-lg p-4 animate-fade-in">
          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-sm text-gray-300 hover:text-white transition-colors duration-300 text-center py-2 cursor-pointer">
                {link}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-sm bg-purple-600 text-white font-semibold py-3 px-6 rounded-full hover:bg-purple-700 transition-all duration-300 text-center cursor-pointer">
                Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;