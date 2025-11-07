import React, { useState, useEffect } from 'react';
import AnimateOnScroll from './AnimateOnScroll';
import { TESTIMONIALS_DATA } from '../constants';
import { 
  ChartBarIcon, ClockIcon, UsersIcon, ShareIcon, TrendingUpIcon, DollarIcon, CheckCircleIcon, ArrowUpRightIcon, 
  LanderXLogo, CrystalLogo, RobinsonJrAvatar, CrystalioLogo, YourBrandLogo 
} from './IconComponents';


const Features: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS_DATA.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <section id="features-showcase" className="py-24">
      <div className="container mx-auto px-4">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase text-purple-400 font-bold tracking-widest">Enhanced Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Unlock Your Potential</h3>
            <p className="text-base text-gray-400 max-w-2xl mx-auto mt-4">
              Integrate powerful tools and insights to drive growth and efficiency across your entire workflow.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Business Data Solutions Card */}
          <AnimateOnScroll>
            <div className="relative bg-[#0e0e10] p-8 rounded-2xl border border-white/10 h-full flex flex-col min-h-[450px] overflow-hidden">
              <h4 className="text-xl font-bold text-white mb-2">Business Data Solutions</h4>
              <p className="text-sm text-gray-400 mb-8 max-w-md">Your data-driven guide to making informed business decisions.</p>
              
              <div className="relative flex-grow">
                <div className="absolute inset-0">
                  <svg className="w-full h-full opacity-10" width="395" height="198" viewBox="0 0 395 198" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 121.321C30.3333 133.488 88.5 159.988 120.5 121.321C152.5 82.6546 163 32.8213 205 51.3213C247 69.8213 247.5 121.321 285.5 121.321C323.5 121.321 350.5 82.6546 394 71.8213" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="absolute top-0 left-4 w-full max-w-xs bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10">
                   <div className="flex justify-between items-center mb-4">
                     <h5 className="font-bold text-sm">See Growth</h5>
                     <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.41 7.41L6 2.83L10.59 7.41L12 6L6 0L0 6L1.41 7.41Z" fill="white"/></svg>
                   </div>
                   <ul className="space-y-2 text-xs">
                     <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 mr-2 text-green-400" /> 100% score anytime</li>
                     <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 mr-2 text-green-400" /> Watch Stats & Growth</li>
                     <li className="flex items-center"><CheckCircleIcon className="w-5 h-5 mr-2 text-green-400" /> Start Growing Now</li>
                   </ul>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center bg-black/30 backdrop-blur-md py-2 px-3 rounded-full border border-white/10">
                    <LanderXLogo />
                    <span className="text-xs font-semibold ml-2">LanderX</span>
                    <CheckCircleIcon className="w-4 h-4 ml-1 text-yellow-400" />
                </div>
              </div>
            </div>
          </AnimateOnScroll>
          
          {/* Boost Sales Card */}
          <AnimateOnScroll delay={150}>
            <div className="bg-[#0e0e10] p-8 rounded-2xl border border-white/10 h-full flex flex-col min-h-[450px]">
              <h4 className="text-xl font-bold text-white mb-2">Boost Sales</h4>
              <p className="text-sm text-gray-400 mb-8 max-w-md">Convert more leads with targeted strategies and smarter tools.</p>
              <div className="flex-grow grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><ChartBarIcon /> Monthly Visits</div>
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><ClockIcon /> Last 24hrs</div>
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><UsersIcon /> Retention</div>
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><ShareIcon /> Top Referrals</div>
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><TrendingUpIcon /> % Conversion</div>
                <div className="bg-white/5 p-3 rounded-lg flex items-center"><DollarIcon /> Grow Income</div>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                  <div className="flex items-center bg-white/5 py-2 px-3 rounded-full">
                      <LanderXLogo />
                      <span className="text-xs font-semibold ml-2">LanderX</span>
                      <CheckCircleIcon className="w-4 h-4 ml-1 text-yellow-400" />
                  </div>
                   <div className="flex items-center bg-white/5 py-2 px-3 rounded-full">
                      <CrystalLogo />
                      <span className="text-xs font-semibold ml-2">Crystal</span>
                      <CheckCircleIcon className="w-4 h-4 ml-1 text-yellow-400" />
                  </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Merged: Enterprise Synergy Card */}
          <AnimateOnScroll className="lg:col-span-2">
            <div className="relative bg-[#0e0e10] p-8 rounded-2xl border border-white/10 h-full flex flex-col lg:flex-row lg:items-center gap-8 min-h-[450px]">
              <div className="lg:w-1/2">
                <h4 className="text-xl font-bold text-white mb-2">Enterprise Synergy</h4>
                <p className="text-sm text-gray-400 mb-8 max-w-md">Elevate your brand and automate workflows by connecting with top-tier associates and market segments.</p>
                <div className="grid grid-cols-2 gap-3 mt-auto text-xs">
                  <button className="bg-white/5 p-3 rounded-lg flex items-center justify-between hover:bg-white/10 transition-colors">Web Business <ArrowUpRightIcon /></button>
                  <button className="bg-white/5 p-3 rounded-lg flex items-center justify-between hover:bg-white/10 transition-colors">E-commerce Brands <ArrowUpRightIcon /></button>
                  <button className="bg-white/5 p-3 rounded-lg flex items-center justify-between hover:bg-white/10 transition-colors">SAAS Startup's <ArrowUpRightIcon /></button>
                  <button className="bg-white/5 p-3 rounded-lg flex items-center justify-between hover:bg-white/10 transition-colors">Tech Innovators <ArrowUpRightIcon /></button>
                </div>
              </div>
              <div className="lg:w-1/2 h-64 lg:h-full relative flex items-center justify-center">
                {/* Central Hub */}
                <div className="z-10 bg-black/30 backdrop-blur-md p-3 rounded-full border border-white/10 shadow-lg">
                  <div className="flex items-center bg-white/5 py-2 px-4 rounded-full">
                      <YourBrandLogo />
                      <span className="text-sm font-semibold ml-2">Your Brand</span>
                      <CheckCircleIcon className="w-4 h-4 ml-2 text-yellow-400" />
                  </div>
                </div>
                {/* Orbiting Elements */}
                <div className="absolute bg-black/30 backdrop-blur-md py-2 px-3 rounded-full border border-white/10 shadow-lg transform translate-x-[-120px] translate-y-[-60px]">
                  <div className="flex items-center">
                    <LanderXLogo />
                    <span className="text-xs font-semibold ml-2">LanderX</span>
                  </div>
                </div>
                <div className="absolute bg-black/30 backdrop-blur-md py-2 px-3 rounded-full border border-white/10 shadow-lg transform translate-x-[100px] translate-y-[-80px]">
                  <div className="flex items-center">
                    <RobinsonJrAvatar />
                    <span className="text-xs font-semibold ml-2">Robinson j.</span>
                  </div>
                </div>
                <div className="absolute bg-black/30 backdrop-blur-md py-2 px-3 rounded-full border border-white/10 shadow-lg transform translate-x-[130px] translate-y-[50px]">
                  <div className="flex items-center">
                    <CrystalioLogo />
                    <span className="text-xs font-semibold ml-2">Crystalio</span>
                  </div>
                </div>
                 <div className="absolute inset-0">
                  <svg className="w-full h-full opacity-10" width="395" height="198" viewBox="0 0 395 198" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M1 121.321C30.3333 133.488 88.5 159.988 120.5 121.321C152.5 82.6546 163 32.8213 205 51.3213C247 69.8213 247.5 121.321 285.5 121.321C323.5 121.321 350.5 82.6546 394 71.8213" stroke="white" strokeWidth="2" transform="translate(0, 40)"/>
                  </svg>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Testimonials Section */}
        <AnimateOnScroll>
          <div className="mt-24 text-center">
            <h2 className="text-xs uppercase text-purple-400 font-bold tracking-widest">Client Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-2">What Our Partners Say</h3>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={150}>
          <div className="mt-16 relative bg-[#0e0e10] p-8 md:p-12 rounded-2xl border border-white/10 max-w-4xl mx-auto overflow-hidden">
            <div className="relative h-48 flex items-center">
              {TESTIMONIALS_DATA.map((testimonial, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${activeIndex === index ? 'opacity-100' : 'opacity-0'}`}
                >
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <p className="text-lg md:text-xl font-medium text-gray-300 leading-relaxed">"{testimonial.quote}"</p>
                    <div className="mt-6 flex items-center">
                      {testimonial.avatar}
                      <div className="ml-4 text-left">
                        <p className="font-bold text-white text-sm">{testimonial.name}</p>
                        <p className="text-xs text-gray-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex justify-center items-center space-x-8 md:space-x-12">
              {TESTIMONIALS_DATA.map((testimonial, index) => (
                <div 
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="cursor-pointer transition-all duration-300"
                  style={{ 
                    opacity: activeIndex === index ? 1 : 0.4,
                    transform: activeIndex === index ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  {testimonial.logo}
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Features;