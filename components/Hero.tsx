
import React from 'react';
import { ArrowUpRightIcon } from '../constants';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 relative overflow-hidden pt-20 sm:pt-24 md:pt-0">
      {/* Background Ambience with Parallax */}
      <div 
        data-parallax
        data-speed="0.3"
        className="absolute top-1/4 -right-10 sm:-right-20 md:-right-32 w-[200px] sm:w-[300px] md:w-[500px] h-[200px] sm:h-[300px] md:h-[500px] bg-neon/5 rounded-full blur-[80px] sm:blur-[100px] md:blur-[140px] animate-pulse"
      ></div>
      <div 
        data-parallax
        data-speed="0.2"
        className="absolute bottom-1/4 -left-10 sm:-left-20 md:-left-32 w-[180px] sm:w-[250px] md:w-[400px] h-[180px] sm:h-[250px] md:h-[400px] bg-white/5 rounded-full blur-[60px] sm:blur-[80px] md:blur-[120px]"
      ></div>
      
      <div className="max-w-7xl w-full text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10 bg-white/5 text-[8px] sm:text-[9px] md:text-[10px] font-black tracking-[0.2em] mb-6 sm:mb-8 md:mb-12 transform hover:border-neon transition-all duration-300 cursor-default hover:scale-105">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e] animate-pulse"></span>
          <span className="hidden xs:inline">BASED IN DUBAI — REMOTE GLOBAL</span>
          <span className="xs:hidden">DUBAI — GLOBAL</span>
        </div>

        <div className="relative inline-block mb-4 sm:mb-6 md:mb-10">
          <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-[100px] lg:text-[140px] xl:text-[180px] font-black uppercase tracking-tighter leading-[0.9] md:leading-[0.8] select-none text-white transition-all duration-700 hover:tracking-[-0.05em] group">
            <span className="inline-block hover:scale-105 transition-transform duration-300">FELIX</span>{' '}
            <span className="text-neon block sm:inline mt-1 sm:mt-0 hover:scale-105 transition-transform duration-300">WAAN</span>
          </h1>
        </div>

        <p className="max-w-xl sm:max-w-2xl md:max-w-3xl mx-auto text-sm sm:text-base md:text-xl lg:text-2xl text-white/40 font-light mb-8 sm:mb-12 md:mb-16 leading-relaxed px-4 sm:px-6">
          I shape <span className="text-white font-medium italic">digital experiences</span> through premium motion design 
          and brand systems that command attention and drive growth.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 px-4">
          <button 
            onClick={(e) => handleScroll(e, 'portfolio')}
            className="w-full sm:w-auto group relative flex items-center justify-center gap-3 sm:gap-4 bg-white text-black px-6 sm:px-8 md:px-12 py-3.5 sm:py-4 md:py-5 rounded-full font-black text-sm sm:text-base md:text-lg hover:bg-neon transition-all duration-300 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-neon/20 overflow-hidden"
          >
            <span className="relative z-10">THE WORK</span>
            <ArrowUpRightIcon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
            <span className="absolute inset-0 bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </button>
          
          <div className="flex gap-3 sm:gap-4 md:gap-6 w-full sm:w-auto justify-center">
            <button 
              onClick={(e) => handleScroll(e, 'about')}
              className="group flex items-center gap-2 md:gap-3 text-[9px] sm:text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] font-black border-b-2 border-white/10 pb-2 hover:border-neon hover:text-neon transition-all duration-300 whitespace-nowrap"
            >
              KNOW ME BETTER <span className="hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300">↓</span>
            </button>
            
            <button 
              onClick={(e) => handleScroll(e, 'contact')}
              className="group flex items-center gap-2 md:gap-3 text-[9px] sm:text-[10px] md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] font-black border-b-2 border-white/10 pb-2 hover:border-neon hover:text-neon transition-all duration-300 whitespace-nowrap"
            >
              LET'S TALK <span className="hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Indicators - Desktop Only */}
      <div className="absolute bottom-20 sm:bottom-24 left-4 sm:left-6 md:left-12 hidden lg:block">
        <div className="flex items-center gap-4 animate-pulse">
          <div className="h-[1px] w-8 bg-white/20"></div>
          <div className="text-[10px] font-black tracking-widest text-white/20 uppercase">Scroll to explore</div>
        </div>
      </div>

      {/* Stats Section - Responsive */}
      <div className="mt-12 sm:mt-16 md:mt-0 md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2 flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-16 lg:gap-32 px-4 sm:px-6 md:px-12 py-6 sm:py-8 w-full max-w-4xl">
        {[
          { label: 'YRS EXP', val: '08' },
          { label: 'CLIENTS', val: '140+' },
          { label: 'AWARDS', val: '15' }
        ].map((stat, idx) => (
          <div 
            key={stat.label} 
            className="text-center group min-w-[70px] sm:min-w-[80px] cursor-default"
            style={{ animationDelay: `${idx * 0.2}s` }}
          >
            <div className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-black mb-1 group-hover:text-neon transition-colors duration-300 tracking-tighter transform group-hover:scale-110">
              {stat.val}
            </div>
            <div className="text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-white/20 font-black">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
