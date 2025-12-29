
import React from 'react';
import SectionTitle from './SectionTitle';
import { ArrowUpRightIcon } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-32 lg:py-40 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative group order-2 lg:order-1 mt-8 sm:mt-12 lg:mt-0">
          <div className="absolute inset-0 bg-neon/20 rounded-[1rem] sm:rounded-[1.5rem] md:rounded-[2rem] rotate-3 -z-10 group-hover:rotate-0 transition-transform duration-500"></div>
          <img 
            src="https://picsum.photos/seed/felix/800/1000" 
            alt="Felix Waan" 
            loading="lazy"
            className="w-full aspect-[4/5] object-cover rounded-[1rem] sm:rounded-[1.5rem] md:rounded-[2rem] border border-white/10 shadow-2xl group-hover:shadow-neon/10 transition-all duration-500"
          />
        </div>
        
        <div className="lg:col-span-7 order-1 lg:order-2">
          <SectionTitle label="About Me" title="Passion for Digital Innovation" />
          
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed">
            <p>
              My journey began with a simple yet powerful idea: to revolutionize the digital landscape 
              through innovative solutions and exceptional creativity.
            </p>
            <p>
              Driven by a passion for design and technology, I set out to create unique digital experiences 
              that make an impact online. With over eight years of experience in the art-based advertising 
              and creative industry, I bring ideas to life through captivating illustrations and dynamic motion design.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 md:mt-10 mb-6 sm:mb-8 md:mb-12">
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-neon font-bold uppercase tracking-widest hover:gap-4 transition-all duration-300 group"
            >
              View My Work <ArrowUpRightIcon className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-8 sm:pt-10 md:pt-12 border-t border-white/10">
            <div className="group hover:text-neon transition-colors duration-300">
              <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 mb-1.5 sm:mb-2">Education</div>
              <div className="text-xs sm:text-sm font-semibold">CS50's Web Programming</div>
              <div className="text-[9px] sm:text-[10px] text-white/50">HarvardX University</div>
            </div>
            <div className="group hover:text-neon transition-colors duration-300">
              <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 mb-1.5 sm:mb-2">Location</div>
              <div className="text-xs sm:text-sm font-semibold">Dubai / Myanmar</div>
              <div className="text-[9px] sm:text-[10px] text-white/50">Global Remote</div>
            </div>
            <div className="group hover:text-neon transition-colors duration-300">
              <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 mb-1.5 sm:mb-2">Languages</div>
              <div className="text-xs sm:text-sm font-semibold">Burmese / English</div>
              <div className="text-[9px] sm:text-[10px] text-white/50">Professional Proficiency</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
