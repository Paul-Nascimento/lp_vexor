import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

export const VexorLogo: React.FC<LogoProps> = ({ className = "w-8 h-8", color = "currentColor" }) => {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Thick stylized X based on Brandbook (Page 11 ref) */}
      <path 
        d="M25 25 L75 75 M75 25 L25 75" 
        stroke={color} 
        strokeWidth="22" 
        strokeLinecap="butt" 
        strokeLinejoin="miter"
      />
      {/* The subtle notch/cut effect to separate the strokes visually if needed, 
          but the brandbook shows a solid intersection. We'll add a small cut to give it the 3D/layered feel 
          implied by the "X + V" construction if desired, or keep it solid for the "Logo Horizontal" look.
          The "Logo Referência" shows a cut. Let's add a tiny cut in the center.
      */}
       <circle cx="50" cy="50" r="0" fill={color} />
    </svg>
  );
};

export const VexorText: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`font-display font-bold tracking-[0.15em] uppercase ${className}`}>
    Vexor
  </span>
);