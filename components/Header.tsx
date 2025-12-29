
import React, { useState } from 'react';
import { ArrowUpRightIcon } from '../constants';

interface HeaderProps {
  activeSection: string;
  setActiveSection?: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Experience', id: 'experience' },
  ];

  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    
    // Immediately update active section when clicked
    if (setActiveSection) {
      setActiveSection(id);
    }
    
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Double-check after scroll completes
      setTimeout(() => {
        if (setActiveSection) {
          setActiveSection(id);
        }
      }, 500);
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-3 sm:pt-4 md:pt-5 px-3 sm:px-4">
        <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 flex items-center justify-center gap-2 sm:gap-3 md:gap-3 shadow-2xl w-auto">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 sm:w-10 sm:h-10 flex flex-col items-center justify-center gap-1.5 relative z-[101] rounded-full hover:bg-white/5 transition-colors"
          >
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>

          {/* Mobile CTA Button */}
          <button 
            onClick={(e) => handleScroll(e, 'contact')} 
            className="md:hidden bg-neon text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest flex items-center gap-1 hover:bg-white transition-all duration-300 transform active:scale-95 shadow-[0_0_20px_rgba(196,248,42,0.3)] whitespace-nowrap"
          >
            TALK
            <ArrowUpRightIcon className="w-3 h-3" />
          </button>

          {/* Desktop Navigation - All Centered */}
          <div className="hidden md:flex items-center justify-center gap-0.5">
            {navLinks.map((link) => (
              <button 
                key={link.id}
                onClick={(e) => handleScroll(e, link.id)} 
                className={`text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 px-3 lg:px-4 py-2 rounded-full relative group ${
                  activeSection === link.id ? 'text-neon bg-white/5' : 'text-white/40 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-neon rounded-full animate-pulse"></span>
                )}
              </button>
            ))}
            
            {/* Divider */}
            <div className="h-4 w-[1px] bg-white/10 mx-1"></div>
            
            {/* CTA Button - Part of centered group */}
            <button 
              onClick={(e) => handleScroll(e, 'contact')} 
              className="bg-neon text-black px-4 lg:px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 hover:bg-white transition-all duration-300 transform active:scale-95 shadow-[0_0_20px_rgba(196,248,42,0.3)] hover:shadow-[0_0_30px_rgba(196,248,42,0.5)] whitespace-nowrap"
            >
              LET'S TALK
              <ArrowUpRightIcon className="w-3 h-3" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[90] bg-black/98 backdrop-blur-3xl flex flex-col items-center justify-center gap-8 sm:gap-10 transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        {navLinks.map((link, idx) => (
          <button 
            key={link.id}
            onClick={(e) => handleScroll(e, link.id)}
            className={`text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter transition-all duration-300 transform ${
              activeSection === link.id ? 'text-neon scale-110' : 'text-white/20 hover:text-white/40'
            }`}
            style={{ 
              animationDelay: `${idx * 0.1}s`,
              animation: isMenuOpen ? 'fadeInUp 0.5s ease-out forwards' : 'none'
            }}
          >
            {link.name}
          </button>
        ))}
        <button 
          onClick={(e) => handleScroll(e, 'contact')}
          className="mt-6 sm:mt-8 text-neon border-2 border-neon/30 px-10 sm:px-12 py-4 sm:py-5 rounded-full font-black uppercase tracking-[0.3em] text-xs sm:text-sm hover:bg-neon hover:text-black transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          Work With Me
        </button>
      </div>
    </>
  );
};

export default Header;
