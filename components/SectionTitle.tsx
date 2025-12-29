
import React from 'react';

interface SectionTitleProps {
  label: string;
  title: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ label, title }) => {
  return (
    <div className="mb-6 sm:mb-8 md:mb-12">
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3 md:mb-4">
        <span className="text-[9px] sm:text-[10px] md:text-sm uppercase tracking-widest text-white/50 whitespace-nowrap">{label}</span>
        <div className="h-[1px] w-6 sm:w-8 md:w-12 bg-white/20"></div>
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] max-w-2xl tracking-tight group-hover:text-neon transition-colors duration-300">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;
