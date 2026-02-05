
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl mb-6">
                  Industrial Scale, <br />
                  <span className="text-blue-600">Local Precision</span>
                </h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    Established in Chester, South Carolina, Carolina Poly is a premier manufacturer of high-quality polyethylene products. As a major subsidiary of Poly-America, we benefit from nearly half a century of industry-leading research and development.
                  </p>
                  <p>
                    Our facility is equipped with the most advanced technology in the industry, allowing us to produce a vast range of products from the iconic Husky® trash bags to specialized construction films and geomembranes used in massive environmental protection projects.
                  </p>
                  <p>
                    We take pride in our "Made in the USA" heritage. Every product that leaves our line is a testament to American manufacturing prowess, combining strength, innovation, and reliability.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-4xl font-bold text-blue-600">500k+</p>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Square Feet Facility</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-blue-600">45+</p>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Years of Expertise</p>
                  </div>
                </div>
              </div>
              <div className="mt-12 lg:mt-0 relative">
                 <div className="aspect-w-5 aspect-h-3 rounded-2xl shadow-xl overflow-hidden ring-1 ring-slate-900/10">
                    <img src="https://picsum.photos/id/192/1000/800" alt="Polyethylene manufacturing" className="object-cover w-full h-full" />
                 </div>
                 <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-2xl shadow-lg hidden md:block">
                    <p className="text-white font-bold text-lg leading-tight italic">
                      "Leading the world in <br />modern polyethylene production."
                    </p>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section id="products" className="py-24 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                Our Core Solutions
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 dark:text-slate-400">
                High-performance products for consumer, industrial, and specialized sectors.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section id="sustainability" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-20">
             <img src="https://picsum.photos/id/238/1920/1080" alt="Eco pattern" className="w-full h-full object-cover grayscale" />
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
              <div>
                <span className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4 block">Sustainability First</span>
                <h2 className="text-3xl font-extrabold sm:text-4xl mb-6">
                  One of the World's Largest <br />
                  <span className="text-blue-400">Polyethylene Recyclers</span>
                </h2>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  Carolina Poly and Poly-America are committed to a circular economy. We operate a state-of-the-art recycling facility that processes millions of pounds of scrap plastic into high-quality recycled resins.
                </p>
                <ul className="space-y-4">
                  {[
                    "Over 100 million lbs of plastic recycled annually",
                    "Closed-loop manufacturing systems",
                    "Reduced carbon footprint through optimized logistics",
                    "Post-consumer and post-industrial resin integration"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-slate-200">
                      <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 lg:mt-0 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                 <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Our Green Impact</h3>
                    <p className="text-slate-300 mb-6">
                      By utilizing recycled materials, we significantly reduce energy consumption and greenhouse gas emissions compared to manufacturing with 100% virgin resins.
                    </p>
                    <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-blue-50 transition-colors">
                      Learn More About CSR
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Careers CTA */}
        <section id="careers" className="py-24 bg-white dark:bg-slate-900 transition-colors">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-600 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 -ml-16 -mt-16 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-extrabold sm:text-4xl mb-4">Join Our Growing Team</h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Be a part of the most advanced manufacturing facility in South Carolina. We offer competitive pay, comprehensive benefits, and long-term career growth.
                </p>
                <a href="#" className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all transform hover:-translate-y-1">
                  View Open Positions
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
