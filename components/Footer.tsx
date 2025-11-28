import React from 'react';
import { WEDDING_HASHTAG } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-wedding-dark-brown text-wedding-beige py-12 text-center relative overflow-hidden">
      {/* Top Border Decor */}
      <div className="absolute top-0 left-0 w-full h-8 flex justify-between items-start opacity-20 text-wedding-rust">
         {Array.from({ length: 12 }).map((_, i) => (
            <svg key={i} viewBox="0 0 40 20" width="40" height="20" fill="currentColor">
               <path d="M20 10 Q 10 20 0 10 T 20 10" />
               <path d="M20 10 Q 30 0 40 10 T 20 10" />
            </svg>
         ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="font-display text-3xl mb-4">Kristelle & Frank</h2>
        <p className="font-display text-xl mb-8 tracking-widest">{WEDDING_HASHTAG}</p>
        
        <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-wedding-rust"></div>
            <span className="text-2xl">🌿</span>
            <div className="w-16 h-[1px] bg-wedding-rust"></div>
        </div>
        
        <p className="text-sm opacity-60">
          © {new Date().getFullYear()} Kristelle & Frank Wedding. Tous droits réservés.
        </p>
        <p className="text-xs opacity-40 mt-2">
          Site réalisé avec ❤️ par Danma
        </p>
      </div>
    </footer>
  );
};

export default Footer;