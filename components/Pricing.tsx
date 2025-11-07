import React from 'react';
import { PRICING_DATA } from '../constants';
import PricingCard from './PricingCard';
import AnimateOnScroll from './AnimateOnScroll';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-black/20">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase text-purple-400 font-bold tracking-widest">Access Levels</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mt-2">Choose Your Future of Collaboration</h3>
          </div>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_DATA.map((tier, index) => (
            <AnimateOnScroll key={index} delay={index * 150}>
              <div>
                <PricingCard
                  level={tier.level}
                  price={tier.price}
                  priceDetails={tier.priceDetails}
                  features={tier.features}
                  isFeatured={tier.isFeatured}
                />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;