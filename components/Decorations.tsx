import React from 'react';

export const FloralCorner: React.FC<{ className?: string, rotate?: number }> = ({ className = "", rotate = 0 }) => (
  <svg 
    viewBox="0 0 200 200" 
    className={`pointer-events-none absolute z-0 ${className}`} 
    style={{ transform: `rotate(${rotate}deg)` }}
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20 20 C 50 20, 80 40, 100 80 C 120 120, 110 160, 100 180 M20 20 C 20 50, 40 80, 80 100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="20" cy="20" r="8" fill="currentColor" className="opacity-80" />
    <circle cx="100" cy="180" r="5" fill="currentColor" className="opacity-60" />
    <path d="M20 20 Q 90 5 150 40 T 190 120" stroke="currentColor" strokeWidth="1.5" />
    <path d="M190 120 Q 180 150 160 160" stroke="currentColor" strokeWidth="1" />
    {/* Rose shape roughly */}
    <path d="M40 50 Q 60 30 80 50 T 70 90 T 30 80 T 40 50" fill="currentColor" fillOpacity="0.2" />
    <path d="M120 60 Q 140 40 160 70 T 130 110 T 120 60" fill="currentColor" fillOpacity="0.1" />
    {/* Leaves */}
    <path d="M60 60 Q 90 90 60 120 Q 30 90 60 60" fill="currentColor" fillOpacity="0.3" />
  </svg>
);

export const FloralSide: React.FC<{ className?: string, flip?: boolean }> = ({ className = "", flip = false }) => (
  <svg 
    viewBox="0 0 100 400" 
    className={`pointer-events-none absolute z-0 ${className}`} 
    style={{ transform: flip ? 'scaleX(-1)' : 'none' }}
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M50 0 Q 10 100 50 200 T 50 400" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M50 50 Q 90 70 80 100 Q 70 130 50 110" fill="currentColor" fillOpacity="0.2" />
    <path d="M50 250 Q 10 270 20 300 Q 30 330 50 310" fill="currentColor" fillOpacity="0.2" />
    <circle cx="50" cy="200" r="10" fill="currentColor" className="opacity-80" />
    <circle cx="50" cy="100" r="6" fill="currentColor" className="opacity-60" />
    <circle cx="50" cy="300" r="6" fill="currentColor" className="opacity-60" />
  </svg>
);

export const FloralDivider: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-4 py-8 opacity-80 ${className}`}>
    <svg width="100" height="20" viewBox="0 0 100 20" className="text-wedding-rust">
      <path d="M100 10 Q 50 20 0 10" stroke="currentColor" fill="none" />
      <path d="M90 10 Q 50 0 10 10" stroke="currentColor" fill="none" opacity="0.5" />
    </svg>
    <svg width="40" height="40" viewBox="0 0 40 40" className="text-wedding-burnt-orange animate-pulse">
      <circle cx="20" cy="20" r="8" fill="currentColor" />
      <path d="M20 5 Q 25 15 35 20 Q 25 25 20 35 Q 15 25 5 20 Q 15 15 20 5" fill="currentColor" opacity="0.4" />
    </svg>
    <svg width="100" height="20" viewBox="0 0 100 20" className="text-wedding-rust">
      <path d="M0 10 Q 50 20 100 10" stroke="currentColor" fill="none" />
      <path d="M10 10 Q 50 0 90 10" stroke="currentColor" fill="none" opacity="0.5" />
    </svg>
  </div>
);

export const FloralWatermark: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg 
    viewBox="0 0 200 200" 
    className={`pointer-events-none absolute opacity-5 ${className}`}
    fill="currentColor"
  >
    <path d="M100 0 C 120 50 150 50 200 100 C 150 150 120 150 100 200 C 80 150 50 150 0 100 C 50 50 80 50 100 0" />
  </svg>
);
