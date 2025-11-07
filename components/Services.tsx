import React from 'react';
import { SERVICES_DATA } from '../constants';
import ServiceCard from './ServiceCard';
import AnimateOnScroll from './AnimateOnScroll';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase text-purple-400 font-bold tracking-widest">Quantum Sync Active</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Core Systems</h3>
            <p className="text-base text-gray-400 max-w-2xl mx-auto mt-4">
              Advanced modules designed for maximum efficiency and seamless integration.
            </p>
          </div>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <AnimateOnScroll key={index} delay={index * 150}>
              <div>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;