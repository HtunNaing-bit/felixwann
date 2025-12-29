
import React from 'react';
import SectionTitle from './SectionTitle';
import { ArrowUpRightIcon } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-20 md:py-32 lg:py-48 px-4 sm:px-6 max-w-7xl mx-auto relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-neon/5 rounded-full blur-[60px] sm:blur-[80px] md:blur-[120px] -z-10"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
        <div>
          <SectionTitle label="Let's Connect" title="Let's build something impossible together." />
          <p className="text-white/50 text-sm sm:text-base md:text-xl font-light leading-relaxed mb-8 sm:mb-10 md:mb-12">
            Currently accepting new projects and collaborations. If you have an idea that needs 
            moving or a brand that needs grounding, get in touch.
          </p>
          
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <a href="mailto:hello@felixwaan.com" className="group flex items-center gap-3 sm:gap-4 md:gap-6 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-300 hover:border-neon/20">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 shrink-0 rounded-lg sm:rounded-xl md:rounded-2xl bg-neon/10 flex items-center justify-center text-neon group-hover:bg-neon group-hover:text-black transition-all duration-300 group-hover:scale-110">
                <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div className="overflow-hidden min-w-0">
                <div className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/30 mb-0.5 sm:mb-1 font-black">Email Me</div>
                <div className="text-sm sm:text-base md:text-lg font-bold truncate group-hover:text-neon transition-colors">hello@felixwaan.com</div>
              </div>
            </a>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
              {['LinkedIn', 'Instagram', 'Behance'].map(social => (
                <a 
                  key={social} 
                  href={`https://${social.toLowerCase()}.com`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-center py-3 sm:py-4 rounded-lg sm:rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.01] hover:border-neon/50 transition-all duration-300 text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:text-neon hover:bg-white/[0.02]"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/[0.01] border border-white/10 rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[3rem] p-4 sm:p-6 md:p-12 shadow-2xl backdrop-blur-sm">
          <form className="space-y-4 sm:space-y-5 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg sm:rounded-xl md:rounded-2xl px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 focus:outline-none focus:border-neon transition-colors text-sm placeholder:text-white/10 focus:bg-white/[0.02]" 
                  placeholder="Your Name" 
                />
              </div>
              <div className="space-y-1.5 sm:space-y-2">
                <label className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg sm:rounded-xl md:rounded-2xl px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 focus:outline-none focus:border-neon transition-colors text-sm placeholder:text-white/10 focus:bg-white/[0.02]" 
                  placeholder="email@address.com" 
                />
              </div>
            </div>
            <div className="space-y-1.5 sm:space-y-2">
              <label className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] font-black text-white/30 ml-2">Message</label>
              <textarea 
                rows={4} 
                className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl md:rounded-3xl px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 focus:outline-none focus:border-neon transition-colors text-sm resize-none placeholder:text-white/10 focus:bg-white/[0.02]" 
                placeholder="How can I help?"
              ></textarea>
            </div>
            <button className="w-full bg-neon text-black py-3.5 sm:py-4 md:py-5 rounded-lg sm:rounded-xl md:rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] sm:text-[11px] md:text-sm hover:bg-white transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl hover:shadow-neon/20">
              SEND ENQUIRY <ArrowUpRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
