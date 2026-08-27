import React from 'react';

export const CinematicBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Base deep charcoal black gradient */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Soft warm amber / golden studio light leaks */}
      <div 
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-15 blur-[130px] mix-blend-screen"
        style={{ background: 'radial-gradient(circle, #F2C94C 0%, #B8860B 60%, transparent 80%)' }}
      />
      <div 
        className="absolute top-1/3 -right-48 w-[700px] h-[700px] rounded-full opacity-10 blur-[150px] mix-blend-screen"
        style={{ background: 'radial-gradient(circle, #F2C94C 0%, #855C0E 60%, transparent 80%)' }}
      />
      <div 
        className="absolute -bottom-48 left-1/4 w-[800px] h-[800px] rounded-full opacity-10 blur-[160px] mix-blend-screen"
        style={{ background: 'radial-gradient(circle, #F2C94C 0%, #1A1712 70%, transparent 90%)' }}
      />

      {/* Subtle photographic grid / dark studio texture */}
      <div className="absolute inset-0 opacity-40 viewfinder-grid" />

      {/* Vignette border gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,10,10,0.9)_100%)]" />
    </div>
  );
};
