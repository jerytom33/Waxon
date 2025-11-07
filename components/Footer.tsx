import React from 'react';
import { TwitterIcon, LinkedinIcon, GithubIcon } from './IconComponents';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/10">
      <div className="container mx-auto px-4 text-center text-gray-500">
        <div className="flex justify-center items-center space-x-6 mb-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer"><TwitterIcon /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer"><LinkedinIcon /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors duration-300 cursor-pointer"><GithubIcon /></a>
        </div>
        <div className="flex justify-center space-x-6 mb-4 text-sm">
          <a href="#" className="hover:text-white transition-colors duration-300 cursor-pointer">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors duration-300 cursor-pointer">Terms of Service</a>
          <a href="#contact" className="hover:text-white transition-colors duration-300 cursor-pointer">Contact</a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Waxon IT Solutions. All rights reserved.</p>
        <p className="mt-2 text-xs">Phone: 7736761562 | Email: info@waxon.in</p>
      </div>
    </footer>
  );
};

export default Footer;