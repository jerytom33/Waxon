import React from 'react';
import { SERVICES_DATA } from '../constants';
import ServiceCard from './ServiceCard';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-sm uppercase text-purple-400 font-bold tracking-widest">Quantum Sync Active</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mt-2">Core Systems</h3>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Advanced modules designed for maximum efficiency and seamless integration.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;