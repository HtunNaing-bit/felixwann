
import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: string[];
  imageUrl: string;
  year: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export const ArrowUpRightIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className || "w-5 h-5"} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Kinetic Brand Identity',
    category: ['Motion', 'Branding'],
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: '2',
    title: 'Abstract Flow',
    category: ['Motion Design', 'Digital Art'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '3',
    title: 'Minimalist Editorial',
    category: ['Graphic Design', 'Print'],
    imageUrl: 'https://images.unsplash.com/photo-1544476915-ed1370594142?q=80&w=1974&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '4',
    title: 'Tech Vision 2025',
    category: ['3D Animation', 'VFX'],
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: '5',
    title: 'Urban Culture Campaign',
    category: ['Branding', 'Photography'],
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop',
    year: '2022'
  },
  {
    id: '6',
    title: 'Cybernetic Interface',
    category: ['UI/UX', 'Motion'],
    imageUrl: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1974&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '7',
    title: 'Solaris Energy Systems',
    category: ['Branding', 'Motion Graphics'],
    imageUrl: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1929&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: '8',
    title: 'Neo-Tokyo Exhibition',
    category: ['Environmental Design', 'Digital'],
    imageUrl: 'https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=2070&auto=format&fit=crop',
    year: '2023'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: 'Neon Studios',
    role: 'Creative Director',
    period: '2021 — PRESENT',
    description: 'Leading a multidisciplinary team to deliver high-end motion graphics and brand systems for global tech clients in the UAE and beyond.'
  },
  {
    company: 'Pixel Flow Agency',
    role: 'Senior Motion Designer',
    period: '2018 — 2021',
    description: 'Specialized in kinetic typography and 2D/3D animation for high-conversion social media campaigns and product launches.'
  },
  {
    company: 'Art Haus Collective',
    role: 'Junior Graphic Designer',
    period: '2016 — 2018',
    description: 'Developed visual identities and print materials for boutique brands, focusing on minimalist aesthetics and typography.'
  }
];
