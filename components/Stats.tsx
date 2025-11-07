import React from 'react';
import { STATS_DATA } from '../constants';

const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-16 bg-black/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS_DATA.map((stat, index) => (
            <div key={index} className="flex flex-col items-center animate-fade-in-up" style={{ animationDelay: `${index * 150}ms`}}>
              <p className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-500 mb-2">
                {stat.value}
              </p>
              <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;