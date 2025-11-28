import React from 'react';
import { IMAGES } from '../constants';
import { FloralDivider } from './Decorations';

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-wedding-rust uppercase tracking-widest text-sm font-semibold">Nos Moments</span>
          <h2 className="font-display text-5xl text-wedding-dark-brown mt-2">Galerie Souvenirs</h2>
          <FloralDivider className="mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto h-auto md:h-[600px]">
          <div className="md:col-span-1 h-64 md:h-full overflow-hidden rounded-lg shadow-lg group relative">
            <div className="absolute inset-0 border-2 border-white/20 z-10 m-2 rounded-lg pointer-events-none"></div>
            <img 
              src={IMAGES.gallery1} 
              alt="Gallery 1" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="md:col-span-1 grid grid-rows-2 gap-4 h-96 md:h-full">
            <div className="overflow-hidden rounded-lg shadow-lg group h-full relative">
              <div className="absolute inset-0 border-2 border-white/20 z-10 m-2 rounded-lg pointer-events-none"></div>
              <img 
                src={IMAGES.gallery2} 
                alt="Gallery 2" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-lg group h-full bg-wedding-beige/30 flex items-center justify-center p-8 text-center border border-wedding-rust/20">
              <div>
                 <p className="font-display text-2xl text-wedding-dark-brown italic">"Pour toujours & à jamais"</p>
                 <div className="w-10 h-1 bg-wedding-rust mx-auto mt-4"></div>
              </div>
            </div>
          </div>
          <div className="md:col-span-1 h-64 md:h-full overflow-hidden rounded-lg shadow-lg group relative">
            <div className="absolute inset-0 border-2 border-white/20 z-10 m-2 rounded-lg pointer-events-none"></div>
            <img 
              src={IMAGES.gallery3} 
              alt="Gallery 3" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;