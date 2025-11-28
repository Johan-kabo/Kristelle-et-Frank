import React from 'react';
import { TimelineEvent } from '../types';
import { Church, Wine, Music, Clock } from 'lucide-react';
import { FloralWatermark } from './Decorations';

const events: TimelineEvent[] = [
  {
    title: "Cérémonie Religieuse",
    time: "10:30",
    location: "Cathédrale Saint-Paul",
    description: "Union sacrée devant Dieu et nos proches.",
    icon: 'ring'
  },
  {
    title: "Vin d'Honneur",
    time: "13:00",
    location: "Jardins de l'Hôtel Ivoire",
    description: "Cocktails rafraîchissants et amuse-bouches.",
    icon: 'cheers'
  },
  {
    title: "Réception & Dîner",
    time: "15:00",
    location: "Salle des Fêtes Majestueuse",
    description: "Place à la gastronomie et aux festivités !",
    icon: 'party'
  }
];

const Timeline: React.FC = () => {
  return (
    <section className="py-20 bg-wedding-dark-brown text-wedding-cream relative overflow-hidden">
      {/* Decorative Background Patterns */}
      <FloralWatermark className="top-10 left-10 w-64 h-64 text-wedding-rust opacity-10 rotate-45" />
      <FloralWatermark className="bottom-10 right-10 w-96 h-96 text-wedding-rust opacity-10 -rotate-12" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(200,107,60,0.1)_0%,rgba(74,37,24,0)_70%)]"></div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl mb-4 text-wedding-beige">Programme du Jour</h2>
          <p className="text-wedding-rust font-body text-xl italic">Les moments clés de notre journée</p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-wedding-rust before:to-transparent">
          
          {events.map((event, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              
              {/* Icon Bubble */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-wedding-rust bg-wedding-dark-brown shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(168,90,50,0.5)] z-10">
                 {getIcon(event.icon)}
              </div>

              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white/5 backdrop-blur-sm border border-wedding-beige/10 rounded-xl hover:border-wedding-rust/50 transition-all duration-300 shadow-lg hover:bg-white/10 group-hover:scale-[1.02]">
                 <div className="flex items-center gap-2 mb-2 text-wedding-burnt-orange">
                    <Clock size={16} />
                    <span className="font-bold font-display text-xl">{event.time}</span>
                 </div>
                 <h3 className="text-2xl font-display text-wedding-beige mb-2">{event.title}</h3>
                 <p className="text-wedding-cream/80 font-medium mb-1">{event.location}</p>
                 {event.description && (
                   <p className="text-sm text-wedding-cream/60 italic">{event.description}</p>
                 )}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

const getIcon = (type?: string) => {
  switch (type) {
    case 'ring': return <Church className="w-5 h-5 text-wedding-rust" />;
    case 'cheers': return <Wine className="w-5 h-5 text-wedding-rust" />;
    case 'party': return <Music className="w-5 h-5 text-wedding-rust" />;
    default: return <Clock className="w-5 h-5 text-wedding-rust" />;
  }
};

export default Timeline;