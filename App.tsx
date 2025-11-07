import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import StellarBackground from './components/StellarBackground';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white font-sans overflow-x-hidden selection:bg-purple-500/30">
      <Cursor />
      <Header />
      <main>
        <div className="relative">
          <StellarBackground />
          <Hero />
        </div>
        <Stats />
        <Services />
        <Features />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;