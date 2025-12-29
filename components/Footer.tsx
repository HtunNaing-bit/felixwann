
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10 md:pb-12 bg-black/50 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16 md:mb-20">
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <div className="text-lg sm:text-xl font-black mb-4 sm:mb-6 tracking-tighter">FELIX<span className="text-neon">WAAN</span></div>
            <p className="text-white/30 text-[10px] sm:text-xs leading-relaxed uppercase tracking-widest max-w-xs">
              Independent Motion & Graphic Designer specialized in high-end digital aesthetics.
            </p>
          </div>
          
          <div>
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 sm:mb-6">Explore</h4>
            <div className="flex flex-col gap-2 sm:gap-3">
              {['Home', 'About', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-[10px] sm:text-xs text-white/40 hover:text-white transition-colors duration-300 uppercase tracking-widest"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 sm:mb-6">Connect</h4>
            <div className="flex flex-col gap-2 sm:gap-3">
              {['Behance', 'Dribbble', 'LinkedIn', 'Instagram'].map(social => (
                <a 
                  key={social}
                  href={`https://${social.toLowerCase()}.com`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[10px] sm:text-xs text-white/40 hover:text-neon transition-colors duration-300 uppercase tracking-widest"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-4 sm:mb-6">Availability</h4>
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] sm:text-xs font-bold text-white/80 uppercase tracking-widest">Ready for hire</span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-white/30 uppercase tracking-widest">DUBAI, UAE (GMT+4)</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-6 sm:pt-8 border-t border-white/5 text-[8px] sm:text-[9px] font-bold text-white/20 tracking-[0.3em] sm:tracking-[0.4em] uppercase text-center md:text-left gap-2 sm:gap-4">
          <div>© 2024 DESIGNED BY FELIX WAAN</div>
          <div>STAY INSPIRED / KEEP MOVING</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
