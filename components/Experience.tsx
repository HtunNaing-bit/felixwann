
import React from 'react';
import SectionTitle from './SectionTitle';
import { EXPERIENCE, ArrowUpRightIcon } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 md:py-32 lg:py-40 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Career Journey" title="Experience" />
        
        <div className="space-y-4 sm:space-y-6 md:space-y-8 mt-8 sm:mt-12 md:mt-20">
          {EXPERIENCE.map((exp, idx) => (
            <div 
              key={idx} 
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 md:gap-8 py-6 sm:py-8 md:py-12 border-b border-white/5 hover:bg-white/[0.02] transition-all duration-300 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl sm:rounded-2xl"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="md:col-span-4">
                <div className="text-neon font-black text-xs sm:text-sm md:text-base mb-1 sm:mb-2 flex items-center gap-2">
                  <span>✦</span>
                  <span>{exp.company}</span>
                </div>
                <div className="text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-widest text-white/30 font-bold">{exp.period}</div>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-black tracking-tight group-hover:text-neon transition-colors duration-300">
                  {exp.role}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-xs sm:text-sm md:text-base text-white/50 font-light leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 md:mt-24 flex flex-col items-center text-center px-4">
          <p className="text-white/30 uppercase tracking-[0.2em] text-[8px] sm:text-[9px] md:text-xs font-black mb-4 sm:mb-6">
            Ready to leverage this expertise for your brand?
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 sm:gap-4 bg-white text-black px-6 sm:px-8 md:px-12 py-3.5 sm:py-4 md:py-5 rounded-full font-black text-sm sm:text-base md:text-lg hover:bg-neon transition-all duration-300 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-neon/20"
          >
            START A PROJECT <ArrowUpRightIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
