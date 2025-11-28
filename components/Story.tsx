import React from 'react';
import { IMAGES } from '../constants';
import { Heart } from 'lucide-react';
import { FloralSide } from './Decorations';

const Story: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-wedding-cream relative overflow-hidden">
      {/* Decorative Sides */}
      <FloralSide className="top-20 left-0 w-24 h-[600px] text-wedding-rust/20 hidden md:block" />
      <FloralSide className="top-40 right-0 w-24 h-[600px] text-wedding-rust/20 hidden md:block" flip />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-wedding-dark-brown mb-4">Notre Histoire</h2>
          <div className="flex justify-center items-center gap-2">
            <div className="h-[1px] w-12 bg-wedding-rust"></div>
            <Heart className="w-5 h-5 text-wedding-rust fill-wedding-rust animate-pulse" />
            <div className="h-[1px] w-12 bg-wedding-rust"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Images */}
          <div className="relative group">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-wedding-rust rounded-tl-[50px] rounded-br-[50px] -z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img 
                src={IMAGES.story1} 
                alt="Rencontre" 
                className="w-full h-64 md:h-80 object-cover rounded-tl-[40px] shadow-lg transform translate-y-8 hover:scale-105 transition-transform duration-500"
              />
              <img 
                src={IMAGES.story2} 
                alt="Demande" 
                className="w-full h-64 md:h-80 object-cover rounded-br-[40px] shadow-lg transform -translate-y-8 hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-8 md:pl-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-wedding-rust relative">
              <span className="absolute -top-3 -right-3 text-4xl">✨</span>
              <h3 className="font-display text-2xl text-wedding-rust mb-3">La Rencontre</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                Tout a commencé par un regard échangé lors d'une soirée entre amis. 
                Frank a fait une blague (pas très drôle) et Kristelle a ri (par politesse). 
                C'était le début d'une complicité évidente et d'interminables conversations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border-r-4 border-wedding-rust text-right relative">
              <span className="absolute -bottom-3 -left-3 text-4xl">💍</span>
              <h3 className="font-display text-2xl text-wedding-rust mb-3">La Demande</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                Lors d'un coucher de soleil inoubliable sur la plage d'Assinie. 
                Frank a mis un genou à terre, la bague brillait presque autant que les yeux de Kristelle. 
                Spoiler alert : Elle a dit OUI !
              </p>
            </div>
            
            <div className="text-center pt-4">
              <p className="font-display italic text-2xl text-wedding-dark-brown">
                "Et maintenant, l'aventure continue..."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;