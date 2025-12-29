
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer'>('default');
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile device
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || 'ontouchstart' in window;
      setIsMobile(mobile);
      return mobile;
    };
    const mobileCheck = checkMobile();
    window.addEventListener('resize', checkMobile);

    // Loading animation
    const timer = setTimeout(() => setIsLoading(false), 800);

    // Custom cursor for desktop only
    const moveCursor = (e: MouseEvent) => {
      if (window.innerWidth >= 768 && !('ontouchstart' in window)) {
        setCursorPos({ x: e.clientX, y: e.clientY });
        const target = e.target as HTMLElement;
        setCursorType(target.closest('button, a, input, textarea, [role="button"]') ? 'pointer' : 'default');
      }
    };

    const sections = ['home', 'about', 'portfolio', 'experience', 'contact'];
    
    // Fallback: Check which section is in view on scroll
    const checkActiveSection = () => {
      const scrollPosition = window.scrollY + 150; // Offset for header
      
      // Check sections from top to bottom
      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          // Check if scroll position is within this section
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(sections[i]);
            return;
          }
        }
      }
      
      // If at the very top, set to home
      if (window.scrollY < 100) {
        setActiveSection('home');
      }
    };
    
    // Intersection Observer for active section
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry with the highest intersection ratio
        let maxRatio = 0;
        let activeId = activeSection;
        
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add reveal animation
            entry.target.classList.add('revealed');
            
            // Track the section with the highest visibility
            if (entry.intersectionRatio > maxRatio) {
              maxRatio = entry.intersectionRatio;
              activeId = entry.target.id;
            }
          }
        });
        
        // Update if we found an intersecting section
        if (maxRatio > 0.1) {
          setActiveSection(activeId);
        }
      },
      { 
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
        rootMargin: "-30% 0px -30% 0px" 
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add('fade-in-up');
        observer.observe(el);
      }
    });
    

    // Smooth scroll behavior
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 800);
      
      // Check active section on scroll
      checkActiveSection();
      
      // Parallax effect for background elements
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('[data-parallax]');
      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') || '0.5');
        (el as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    // Throttled scroll handler
    let ticking = false;
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Only add cursor listener for desktop
    if (window.innerWidth >= 768 && !('ontouchstart' in window)) {
      window.addEventListener('mousemove', moveCursor);
    }
    window.addEventListener('scroll', requestTick, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', checkMobile);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-neon selection:text-black text-white overflow-x-hidden">
      {/* Main Animated Gradient Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#0f0f0f] animate-gradient-shift"></div>
      
      {/* Animated Secondary Gradient Layer */}
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-[#0a0a0a] opacity-60 animate-gradient-pulse"></div>
      
      {/* Animated Grid Pattern Overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.08] animate-grid-move"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 0 0'
        }}
      ></div>
      
      {/* Animated Floating Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-neon/10 rounded-full blur-[120px] opacity-40 animate-float-orb-1"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/8 rounded-full blur-[100px] opacity-30 animate-float-orb-2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/8 rounded-full blur-[150px] opacity-25 animate-float-orb-3"></div>
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-neon/5 rounded-full blur-[80px] opacity-20 animate-float-orb-4"></div>
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/5 rounded-full blur-[130px] opacity-20 animate-float-orb-5"></div>
      </div>
      
      {/* Advanced Animated Wave Patterns */}
      <div className="fixed inset-0 z-0 opacity-[0.2] overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 2000 1000">
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(196,248,42,0.4)">
                <animate attributeName="stop-opacity" values="0.4;0.6;0.4" dur="4s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="rgba(255,255,255,0.3)">
                <animate attributeName="stop-opacity" values="0.3;0.5;0.3" dur="3s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="rgba(196,248,42,0.4)">
                <animate attributeName="stop-opacity" values="0.4;0.6;0.4" dur="4s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
            <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.3)">
                <animate attributeName="stop-opacity" values="0.3;0.5;0.3" dur="3.5s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="rgba(196,248,42,0.35)">
                <animate attributeName="stop-opacity" values="0.35;0.55;0.35" dur="4.5s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="rgba(255,255,255,0.3)">
                <animate attributeName="stop-opacity" values="0.3;0.5;0.3" dur="3.5s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
          </defs>
          <path d="M0,200 Q200,150 400,200 T800,200 T1200,200 T1600,200 T2000,200" 
                stroke="url(#waveGradient1)" 
                strokeWidth="2" 
                fill="none"
                className="animate-wave-advanced">
            <animate attributeName="d" 
                     values="M0,200 Q200,150 400,200 T800,200 T1200,200 T1600,200 T2000,200;M0,220 Q200,130 400,220 T800,220 T1200,220 T1600,220 T2000,220;M0,200 Q200,150 400,200 T800,200 T1200,200 T1600,200 T2000,200" 
                     dur="8s" 
                     repeatCount="indefinite" />
          </path>
          <path d="M0,400 Q300,350 600,400 T1200,400 T1800,400 T2400,400" 
                stroke="url(#waveGradient2)" 
                strokeWidth="2" 
                fill="none"
                className="animate-wave-advanced"
                style={{ animationDelay: '1s' }}>
            <animate attributeName="d" 
                     values="M0,400 Q300,350 600,400 T1200,400 T1800,400 T2400,400;M0,420 Q300,330 600,420 T1200,420 T1800,420 T2400,420;M0,400 Q300,350 600,400 T1200,400 T1800,400 T2400,400" 
                     dur="10s" 
                     repeatCount="indefinite" />
          </path>
          <path d="M0,600 Q250,550 500,600 T1000,600 T1500,600 T2000,600" 
                stroke="url(#waveGradient1)" 
                strokeWidth="2" 
                fill="none"
                className="animate-wave-advanced"
                style={{ animationDelay: '2s' }}>
            <animate attributeName="d" 
                     values="M0,600 Q250,550 500,600 T1000,600 T1500,600 T2000,600;M0,580 Q250,530 500,580 T1000,580 T1500,580 T2000,580;M0,600 Q250,550 500,600 T1000,600 T1500,600 T2000,600" 
                     dur="9s" 
                     repeatCount="indefinite" />
          </path>
          <path d="M0,800 Q350,750 700,800 T1400,800 T2100,800" 
                stroke="url(#waveGradient2)" 
                strokeWidth="2" 
                fill="none"
                className="animate-wave-advanced"
                style={{ animationDelay: '0.5s' }}>
            <animate attributeName="d" 
                     values="M0,800 Q350,750 700,800 T1400,800 T2100,800;M0,820 Q350,770 700,820 T1400,820 T2100,820;M0,800 Q350,750 700,800 T1400,800 T2100,800" 
                     dur="11s" 
                     repeatCount="indefinite" />
          </path>
        </svg>
      </div>
      
      {/* Floating Particles */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-neon/20 blur-sm animate-particle-float"
            style={{
              left: `${(i * 5) % 100}%`,
              top: `${(i * 7) % 100}%`,
              width: `${4 + (i % 3) * 2}px`,
              height: `${4 + (i % 3) * 2}px`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${15 + (i % 10)}s`
            }}
          />
        ))}
      </div>
      
      {/* Animated Dot Pattern Layer */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.08] animate-dot-pulse"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(196,248,42,0.4) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      
      {/* Additional Gradient Layers */}
      <div className="fixed inset-0 z-0 bg-gradient-to-r from-transparent via-neon/5 to-transparent opacity-30 animate-gradient-sweep"></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-l from-transparent via-white/3 to-transparent opacity-20 animate-gradient-sweep-reverse"></div>
      
      {/* More Floating Orbs - Additional Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/5 right-1/5 w-[450px] h-[450px] bg-neon/6 rounded-full blur-[110px] opacity-25 animate-float-orb-6"></div>
        <div className="absolute bottom-1/3 left-1/5 w-[550px] h-[550px] bg-white/6 rounded-full blur-[125px] opacity-20 animate-float-orb-7"></div>
        <div className="absolute top-2/3 right-2/5 w-[350px] h-[350px] bg-neon/7 rounded-full blur-[95px] opacity-22 animate-float-orb-8"></div>
        <div className="absolute top-1/4 left-2/3 w-[480px] h-[480px] bg-white/5 rounded-full blur-[115px] opacity-18 animate-float-orb-9"></div>
        <div className="absolute bottom-1/5 right-1/3 w-[420px] h-[420px] bg-neon/5 rounded-full blur-[105px] opacity-20 animate-float-orb-10"></div>
      </div>
      
      {/* Additional Wave Layer */}
      <div className="fixed inset-0 z-0 opacity-[0.12] overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 2000 1000">
          <defs>
            <linearGradient id="waveGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(196,248,42,0.25)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(196,248,42,0.25)" />
            </linearGradient>
          </defs>
          <path d="M0,100 Q150,50 300,100 T600,100 T900,100 T1200,100 T1500,100 T1800,100 T2000,100" 
                stroke="url(#waveGradient3)" 
                strokeWidth="1.5" 
                fill="none"
                className="animate-wave-advanced"
                style={{ animationDelay: '3s' }}>
            <animate attributeName="d" 
                     values="M0,100 Q150,50 300,100 T600,100 T900,100 T1200,100 T1500,100 T1800,100 T2000,100;M0,120 Q150,30 300,120 T600,120 T900,120 T1200,120 T1500,120 T1800,120 T2000,120;M0,100 Q150,50 300,100 T600,100 T900,100 T1200,100 T1500,100 T1800,100 T2000,100" 
                     dur="7s" 
                     repeatCount="indefinite" />
          </path>
          <path d="M0,900 Q400,850 800,900 T1600,900 T2400,900" 
                stroke="url(#waveGradient3)" 
                strokeWidth="1.5" 
                fill="none"
                className="animate-wave-advanced"
                style={{ animationDelay: '4s' }}>
            <animate attributeName="d" 
                     values="M0,900 Q400,850 800,900 T1600,900 T2400,900;M0,880 Q400,830 800,880 T1600,880 T2400,880;M0,900 Q400,850 800,900 T1600,900 T2400,900" 
                     dur="13s" 
                     repeatCount="indefinite" />
          </path>
        </svg>
      </div>
      
      {/* More Floating Particles - Additional Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-2-${i}`}
            className="absolute rounded-full bg-white/15 blur-[2px] animate-particle-float-slow"
            style={{
              left: `${(i * 6.5) % 100}%`,
              top: `${(i * 8.3) % 100}%`,
              width: `${3 + (i % 2) * 1.5}px`,
              height: `${3 + (i % 2) * 1.5}px`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${20 + (i % 8)}s`
            }}
          />
        ))}
      </div>
      
      {/* Geometric Shapes Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.06]">
        {[...Array(8)].map((_, i) => (
          <div
            key={`shape-${i}`}
            className="absolute animate-geometric-float"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${15 + (i * 10)}%`,
              width: `${30 + (i % 3) * 10}px`,
              height: `${30 + (i % 3) * 10}px`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${25 + (i % 5) * 3}s`,
              border: `1px solid rgba(196,248,42,0.2)`,
              borderRadius: i % 2 === 0 ? '50%' : '0%',
              transform: i % 2 === 0 ? 'rotate(0deg)' : 'rotate(45deg)'
            }}
          />
        ))}
      </div>
      
      {/* Diagonal Line Pattern */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.04] animate-diagonal-move"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(196,248,42,0.1) 10px,
            rgba(196,248,42,0.1) 20px
          )`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      
      {/* Radial Rays Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.05] overflow-hidden pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 2000 2000">
          <defs>
            <radialGradient id="rayGradient">
              <stop offset="0%" stopColor="rgba(196,248,42,0.3)" />
              <stop offset="100%" stopColor="rgba(196,248,42,0)" />
            </radialGradient>
          </defs>
          {[...Array(12)].map((_, i) => (
            <line
              key={`ray-${i}`}
              x1="1000"
              y1="1000"
              x2={1000 + Math.cos((i * 30) * Math.PI / 180) * 1500}
              y2={1000 + Math.sin((i * 30) * Math.PI / 180) * 1500}
              stroke="url(#rayGradient)"
              strokeWidth="1"
              className="animate-ray-rotate"
              style={{
                animationDelay: `${i * 0.2}s`,
                transformOrigin: '1000px 1000px'
              }}
            />
          ))}
        </svg>
      </div>
      
      {/* Additional Dot Grid Pattern */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.06] animate-dot-grid-move"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '30px 30px'
        }}
      ></div>
      
      {/* Interactive Mouse Follow Effect */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(196,248,42,0.03), transparent 40%)`
        }}
      ></div>
      
      {/* Secondary Mouse Follow - Larger Glow */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `radial-gradient(1000px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(196,248,42,0.01), transparent 50%)`
        }}
      ></div>
      
      {/* Content Container */}
      <div className="relative z-10">
        {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[10000] bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#0f0f0f] flex items-center justify-center">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-2 border-neon/30 border-t-neon rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-neon text-xs sm:text-sm md:text-base font-black tracking-widest">FW</span>
            </div>
          </div>
        </div>
      )}

      {/* Precision Cursor - Hidden on Touch */}
      <div 
        className={`hidden lg:block fixed rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out border-neon border ${
          cursorType === 'pointer' ? 'w-12 h-12 bg-neon/10 scale-110 backdrop-blur-sm' : 'w-4 h-4 bg-neon'
        }`}
        style={{ 
          left: cursorPos.x, 
          top: cursorPos.y,
          transition: cursorType === 'pointer' ? 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' : 'all 0.15s ease-out'
        }}
      />

        <Header activeSection={activeSection} setActiveSection={setActiveSection} />
        
        <main>
          <Hero />
          <About />
          
          {/* Simplified Expertise Section */}
          <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20">
            {[
              { id: '01', title: 'Motion Graphics', tags: ['Animation', 'Lottie', '3D'] },
              { id: '02', title: 'Visual Identity', tags: ['Branding', 'Logos', 'Systems'] },
              { id: '03', title: 'Product Design', tags: ['Web', 'UI/UX', 'Framer'] },
              { id: '04', title: 'Creative Direction', tags: ['Art', 'Campaigns', 'Social'] },
            ].map((s) => (
              <div key={s.id} className="group border-b border-white/5 py-8 md:py-12 flex items-start gap-6 md:gap-8">
                <span className="text-[10px] font-black text-neon/40 mt-1 md:mt-2">{s.id}</span>
                <div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-3 md:mb-4 group-hover:text-neon transition-colors leading-tight">{s.title}</h3>
                  <div className="flex flex-wrap gap-2 text-[8px] md:text-[9px] text-white/30 uppercase tracking-[0.2em] font-bold">
                    {s.tags.map(t => <span key={t} className="whitespace-nowrap">{t} •</span>)}
                  </div>
                </div>
              </div>
            ))}
            </div>
          </section>

          <Portfolio />

          {/* Marquee */}
          <div className="bg-white/5 py-10 md:py-16 overflow-hidden border-y border-white/5">
          <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] gap-10 md:gap-20">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex gap-10 md:gap-20 items-center text-3xl sm:text-4xl md:text-6xl font-black opacity-10 uppercase italic">
                <span>Creativity</span> <span className="text-neon opacity-100">✦</span>
                <span>Innovation</span> <span className="text-neon opacity-100">✦</span>
              </div>
            ))}
            </div>
          </div>

          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Floating Scroll to Top Action */}
      <button 
        onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        aria-label="Scroll to top"
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 bg-neon text-black p-3 sm:p-3.5 md:p-4 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90 hover:shadow-[0_0_30px_rgba(196,248,42,0.5)] ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rotate-[-90deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .fade-in-up.revealed {
          opacity: 1;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(196, 248, 42, 0.3); }
          50% { box-shadow: 0 0 40px rgba(196, 248, 42, 0.6); }
        }
        
        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(100px); }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gradient-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.8; }
        }
        
        @keyframes grid-move {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: 60px 60px, 60px 60px; }
        }
        
        @keyframes float-orb-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 30px) scale(0.9); }
        }
        
        @keyframes float-orb-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 60px) scale(1.15); }
          66% { transform: translate(50px, -30px) scale(0.85); }
        }
        
        @keyframes float-orb-3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(60px, 40px) scale(1.2); }
          50% { transform: translate(-30px, -60px) scale(0.8); }
          75% { transform: translate(40px, 20px) scale(1.1); }
        }
        
        @keyframes float-orb-4 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 50px) scale(1.3); }
        }
        
        @keyframes float-orb-5 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -40px) scale(1.1); }
          66% { transform: translate(-30px, 50px) scale(0.9); }
        }
        
        @keyframes wave-advanced {
          0% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(50px) translateY(-10px); }
          50% { transform: translateX(100px) translateY(0); }
          75% { transform: translateX(50px) translateY(10px); }
          100% { transform: translateX(0) translateY(0); }
        }
        
        @keyframes particle-float {
          0% { 
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-100px) translateX(50px) scale(1.2);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-200px) translateX(0) scale(0.8);
            opacity: 0.6;
          }
          75% {
            transform: translateY(-300px) translateX(-50px) scale(1.1);
            opacity: 0.3;
          }
          100% {
            transform: translateY(-400px) translateX(0) scale(1);
            opacity: 0;
          }
        }
        
        @keyframes dot-pulse {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(1.05); }
        }
        
        .animate-wave {
          animation: wave 20s linear infinite;
        }
        
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
        
        .animate-gradient-pulse {
          animation: gradient-pulse 8s ease-in-out infinite;
        }
        
        .animate-grid-move {
          animation: grid-move 20s linear infinite;
        }
        
        .animate-float-orb-1 {
          animation: float-orb-1 20s ease-in-out infinite;
        }
        
        .animate-float-orb-2 {
          animation: float-orb-2 25s ease-in-out infinite;
        }
        
        .animate-float-orb-3 {
          animation: float-orb-3 30s ease-in-out infinite;
        }
        
        .animate-float-orb-4 {
          animation: float-orb-4 18s ease-in-out infinite;
        }
        
        .animate-float-orb-5 {
          animation: float-orb-5 22s ease-in-out infinite;
        }
        
        .animate-wave-advanced {
          animation: wave-advanced 12s ease-in-out infinite;
        }
        
        .animate-particle-float {
          animation: particle-float 15s linear infinite;
        }
        
        .animate-dot-pulse {
          animation: dot-pulse 4s ease-in-out infinite;
        }
        
        @keyframes gradient-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes gradient-sweep-reverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        
        @keyframes float-orb-6 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, -60px) scale(1.25); }
        }
        
        @keyframes float-orb-7 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-60px, 40px) scale(1.15); }
          66% { transform: translate(50px, -50px) scale(0.9); }
        }
        
        @keyframes float-orb-8 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(45px, 55px) scale(1.2); }
          75% { transform: translate(-35px, -45px) scale(0.85); }
        }
        
        @keyframes float-orb-9 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-55px, 60px) scale(1.3); }
        }
        
        @keyframes float-orb-10 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40% { transform: translate(50px, -45px) scale(1.1); }
          80% { transform: translate(-40px, 55px) scale(0.95); }
        }
        
        @keyframes particle-float-slow {
          0% { 
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.15;
          }
          50% {
            transform: translateY(-250px) translateX(30px) scale(1.1);
            opacity: 0.35;
          }
          100% {
            transform: translateY(-500px) translateX(0) scale(1);
            opacity: 0;
          }
        }
        
        @keyframes geometric-float {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 0.06;
          }
          25% {
            transform: translate(40px, -60px) rotate(90deg) scale(1.2);
            opacity: 0.1;
          }
          50% {
            transform: translate(-30px, -100px) rotate(180deg) scale(0.8);
            opacity: 0.08;
          }
          75% {
            transform: translate(50px, -80px) rotate(270deg) scale(1.1);
            opacity: 0.09;
          }
        }
        
        @keyframes diagonal-move {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        
        @keyframes ray-rotate {
          0% { opacity: 0.05; transform: rotate(0deg); }
          50% { opacity: 0.1; }
          100% { opacity: 0.05; transform: rotate(360deg); }
        }
        
        @keyframes dot-grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 30px 30px; }
        }
        
        .animate-gradient-sweep {
          animation: gradient-sweep 25s linear infinite;
        }
        
        .animate-gradient-sweep-reverse {
          animation: gradient-sweep-reverse 30s linear infinite;
        }
        
        .animate-float-orb-6 {
          animation: float-orb-6 24s ease-in-out infinite;
        }
        
        .animate-float-orb-7 {
          animation: float-orb-7 28s ease-in-out infinite;
        }
        
        .animate-float-orb-8 {
          animation: float-orb-8 26s ease-in-out infinite;
        }
        
        .animate-float-orb-9 {
          animation: float-orb-9 22s ease-in-out infinite;
        }
        
        .animate-float-orb-10 {
          animation: float-orb-10 27s ease-in-out infinite;
        }
        
        .animate-particle-float-slow {
          animation: particle-float-slow 20s linear infinite;
        }
        
        .animate-geometric-float {
          animation: geometric-float 25s ease-in-out infinite;
        }
        
        .animate-diagonal-move {
          animation: diagonal-move 15s linear infinite;
        }
        
        .animate-ray-rotate {
          animation: ray-rotate 60s linear infinite;
        }
        
        .animate-dot-grid-move {
          animation: dot-grid-move 12s linear infinite;
        }
        
        body { 
          overflow-x: hidden;
          scroll-behavior: smooth;
        }
        
        /* Smooth scrolling for iOS */
        @supports (-webkit-overflow-scrolling: touch) {
          html {
            -webkit-overflow-scrolling: touch;
          }
        }
        
        /* Better touch targets for mobile */
        @media (max-width: 768px) {
          button, a {
            min-height: 44px;
            min-width: 44px;
          }
        }
        
        /* Reduce motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default App;
