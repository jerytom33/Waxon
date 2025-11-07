import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

const App: React.FC = () => {
  return (
    <div className="bg-black text-gray-200 font-sans antialiased overflow-x-hidden">
      <Cursor />
      <div className="aurora-background"></div>
      <div className="grid-pattern"></div>
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Stats />
          <Services />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;