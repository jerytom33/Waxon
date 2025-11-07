import React from 'react';
import { STATS_DATA } from '../constants';
import AnimateOnScroll from './AnimateOnScroll';

const Stats: React.FC = () => {
  // Duplicate stats for a seamless infinite scroll effect
  const duplicatedStats = [...STATS_DATA, ...STATS_DATA];

  return (
    <section id="stats" className="py-16 bg-black/20">
      <AnimateOnScroll>
        <div className="stats-container container mx-auto">
          <div className="stats-scroller">
            {duplicatedStats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center flex-shrink-0 w-64 text-center px-8">
                <p className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-fuchsia-500 mb-2">
                  {stat.value}
                </p>
                <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default Stats;