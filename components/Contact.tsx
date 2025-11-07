import React from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 max-w-2xl">
        <AnimateOnScroll>
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">Initialize Contact</h3>
              <p className="text-base text-gray-400 mt-4">
                  Send a transmission through the neural network and our team will connect with you.
              </p>
              </div>
              <form className="space-y-6">
              <div>
                  <label htmlFor="name" className="block text-xs font-medium text-purple-300 mb-2">
                  Your Designation
                  </label>
                  <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your name"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 text-sm"
                  />
              </div>
              <div>
                  <label htmlFor="email" className="block text-xs font-medium text-purple-300 mb-2">
                  Neural ID
                  </label>
                  <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 text-sm"
                  />
              </div>
              <div>
                  <label htmlFor="message" className="block text-xs font-medium text-purple-300 mb-2">
                  Transmission
                  </label>
                  <textarea
                  name="message"
                  id="message"
                  rows={4}
                  placeholder="Compose your message to the network..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 text-sm"
                  ></textarea>
              </div>
              <div className="text-center pt-4">
                  <button
                  type="submit"
                  className="text-sm bg-purple-600 text-white font-bold py-3 px-12 rounded-full shadow-[0_0_25px_rgba(147,51,234,0.6)] transform hover:scale-105 transition-transform duration-300 cursor-pointer"
                  >
                  Send Transmission
                  </button>
              </div>
              </form>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Contact;