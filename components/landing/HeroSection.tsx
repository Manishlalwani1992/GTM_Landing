import React from 'react';
import { Button, Badge } from '../ui';
import { Vertical } from '@/lib/types';

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  heroImage: { url: string; alt: string; width: number; height: number };
  ctaText: string;
  ctaUrl: string;
  vertical: Vertical;
}

export function HeroSection({
  headline,
  subheadline,
  heroImage,
  ctaText,
  ctaUrl,
  vertical
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[70vh] lg:min-h-screen flex flex-col items-center justify-center overflow-hidden bg-surface pt-16 pb-16">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage.url})` }}
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/90 to-surface z-0"></div>
      
      {/* Subtle radial gradient glow centered behind headline */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] bg-brand-400/15 blur-[120px] rounded-[100%]"></div>
      </div>
      
      {/* CSS dot pattern */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

      <div className="container relative z-10 mx-auto px-4 pt-16 pb-10 flex flex-col items-center text-center max-w-4xl flex-grow justify-center">
        <Badge label={vertical} variant="brand" className="mb-8 text-sm px-4 py-1.5 tracking-widest uppercase" />
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white leading-tight mb-6 tracking-tight drop-shadow-md">
          {headline}
        </h1>
        
        <p className="text-lg md:text-xl lg:text-2xl text-surface-muted mb-10 max-w-2xl font-body leading-relaxed">
          {subheadline}
        </p>
        
        <Button href={ctaUrl} variant="primary" className="text-lg px-8 py-4 mb-10">
          {ctaText}
        </Button>
        
        {/* Scroll indicator with max 60px gap from button */}
        <div className="animate-bounce text-surface-muted opacity-70 mt-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>

      {/* Fade-out gradient at the bottom of the hero */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-surface-border to-transparent z-10"></div>
    </section>
  );
}
