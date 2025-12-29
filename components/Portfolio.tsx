
import React, { useEffect, useRef, useState } from 'react';
import SectionTitle from './SectionTitle';
import { PROJECTS, ArrowUpRightIcon } from '../constants';

const ProjectCard: React.FC<{ project: any; idx: number }> = ({ project, idx }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) {
        setOffset(0);
        return;
      }
      
      // Only apply parallax on desktop
      if (window.innerWidth < 768) {
        setOffset(0);
        return;
      }
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const distance = elementCenter - viewportCenter;
      setOffset(distance * 0.05);
    };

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

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`group cursor-pointer flex flex-col ${idx % 2 !== 0 ? 'md:translate-y-16 lg:translate-y-24 xl:translate-y-32' : ''}`}
    >
      <div className="relative overflow-hidden rounded-[1rem] sm:rounded-[1.5rem] md:rounded-[2.5rem] lg:rounded-[3rem] mb-4 sm:mb-6 md:mb-8 bg-[#0a0a0a] border border-white/5 aspect-[4/3] group-hover:border-neon/20 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-neon/10">
        <div 
          className="w-full h-full scale-110 transition-transform duration-100 ease-out"
          style={{ 
            transform: typeof window !== 'undefined' && window.innerWidth >= 768 
              ? `translateY(${offset}px)` 
              : 'none' 
          }}
        >
          <img 
            src={project.imageUrl} 
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover grayscale scale-100 transition-all duration-1000 ease-in-out group-hover:grayscale-0 group-hover:scale-110"
          />
        </div>
        
        {/* Hover Overlay - Enhanced for Mobile */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent md:bg-black/60 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 sm:p-6 md:p-12 z-20">
          <div className="translate-y-4 sm:translate-y-6 md:translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
              {project.category.map((cat: string) => (
                <span key={cat} className="text-[7px] sm:text-[8px] md:text-[10px] uppercase tracking-widest px-2 sm:px-3 py-0.5 sm:py-1 bg-white/10 backdrop-blur-md rounded-full text-white/90 border border-white/10">
                  {cat}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-tighter">View Project</span>
              <div className="bg-neon p-2 sm:p-3 md:p-4 rounded-full text-black transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 shadow-lg">
                <ArrowUpRightIcon className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Year Badge */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-8 md:left-8 bg-black/40 backdrop-blur-md px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-1.5 rounded-full border border-white/10 text-[7px] sm:text-[8px] md:text-[10px] font-bold tracking-widest z-10 group-hover:bg-neon group-hover:text-black transition-all duration-300 group-hover:scale-110">
          {project.year}
        </div>
      </div>
      
      <div className="px-1 sm:px-2">
        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1.5 sm:mb-2 md:mb-3 group-hover:text-neon transition-colors duration-300 leading-tight">
          {project.title}
        </h3>
        <div className="w-8 sm:w-10 h-0.5 sm:h-1 bg-white/10 group-hover:w-16 sm:group-hover:w-20 group-hover:bg-neon transition-all duration-500"></div>
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-16 sm:py-20 md:py-32 lg:py-40 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 md:mb-20">
        <SectionTitle label="Portfolio" title="Selected Works" />
        <div className="flex flex-col items-start md:items-end gap-3 sm:gap-4 mt-4 sm:mt-6 md:mt-0">
          <p className="text-white/40 text-xs sm:text-sm max-w-xs md:text-right leading-relaxed">
            A curated selection of my most impactful motion and graphic design projects.
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] md:text-sm font-bold uppercase tracking-widest group border-b border-white/10 pb-1 hover:border-neon transition-all duration-300 hover:text-neon"
          >
            Request Full Catalog <ArrowUpRightIcon className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 sm:gap-x-8 lg:gap-x-16 gap-y-12 sm:gap-y-16 md:gap-y-24 lg:gap-y-32 xl:gap-y-40">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.id} project={project} idx={idx} />
        ))}
      </div>

      {/* Spacer for the offset grid layout */}
      <div className="hidden md:block h-24 lg:h-32 xl:h-40"></div>
    </section>
  );
};

export default Portfolio;
