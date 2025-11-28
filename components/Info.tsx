import React from 'react';
import { Shirt, Baby, Phone, QrCode } from 'lucide-react';
import { CONTACT_PHONE, CONTACT_EMAIL } from '../constants';
import { FloralSide } from './Decorations';

const Info: React.FC = () => {
  return (
    <section className="py-20 bg-wedding-cream border-t border-wedding-rust/10 relative overflow-hidden">
      <FloralSide className="absolute top-1/2 left-0 -translate-y-1/2 w-32 h-[150%] text-wedding-rust/5 opacity-50" />
      <FloralSide className="absolute top-1/2 right-0 -translate-y-1/2 w-32 h-[150%] text-wedding-rust/5 opacity-50" flip />

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <h2 className="font-display text-4xl text-center text-wedding-dark-brown mb-16">Informations Pratiques</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <InfoCard 
            icon={<Shirt className="w-8 h-8 text-wedding-rust" />}
            title="Dress Code"
            content={
              <p className="text-center text-gray-600">
                <span className="font-bold text-wedding-burnt-orange block mb-1">Élégance Africaine</span>
                Tenue traditionnelle ou costume/robe de soirée. 
                <br/>Couleurs : Terracotta, Or, Beige.
              </p>
            }
          />

          <InfoCard 
            icon={<Baby className="w-8 h-8 text-wedding-rust" />}
            title="Enfants"
            content={
              <p className="text-center text-gray-600">
                Pour permettre à tous de profiter pleinement de la soirée, 
                le dîner sera <span className="font-semibold">réservé aux adultes</span>.
              </p>
            }
          />

          <InfoCard 
            icon={<QrCode className="w-8 h-8 text-wedding-rust" />}
            title="Entrée"
            content={
              <p className="text-center text-gray-600">
                Veuillez présenter votre <span className="font-semibold">Carton d'invitation</span> ou le QR code reçu par email à l'entrée.
              </p>
            }
          />

          <InfoCard 
            icon={<Phone className="w-8 h-8 text-wedding-rust" />}
            title="Contacts"
            content={
              <div className="text-center text-gray-600 text-sm">
                <p className="mb-1">Une question ?</p>
                <p className="font-semibold">{CONTACT_PHONE}</p>
                <p className="truncate">{CONTACT_EMAIL}</p>
              </div>
            }
          />

        </div>
      </div>
    </section>
  );
};

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; content: React.ReactNode }> = ({ icon, title, content }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center hover:-translate-y-2 transition-transform duration-300 border-b-4 border-transparent hover:border-wedding-rust relative overflow-hidden group">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-wedding-rust/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    <div className="mb-4 bg-wedding-beige/20 p-4 rounded-full group-hover:bg-wedding-rust/20 transition-colors">
      {icon}
    </div>
    <h3 className="font-display text-xl font-bold text-wedding-dark-brown mb-3">{title}</h3>
    {content}
  </div>
);

export default Info;