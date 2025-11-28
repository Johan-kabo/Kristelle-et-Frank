import React from 'react';
import { MapPin, Car, Navigation } from 'lucide-react';
import { FloralCorner } from './Decorations';

const Location: React.FC = () => {
  return (
    <section className="py-20 bg-wedding-beige/20 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl overflow-hidden shadow-xl relative">
          {/* Decoration */}
          <FloralCorner className="top-0 right-0 w-32 h-32 text-wedding-rust/10 md:hidden" rotate={90} />

          {/* Info Side */}
          <div className="p-8 md:p-12 flex flex-col justify-center bg-wedding-cream relative">
            <FloralCorner className="top-0 left-0 w-32 h-32 text-wedding-rust/10" />
            
            <div className="relative z-10">
              <h2 className="font-display text-4xl text-wedding-dark-brown mb-8">Lieux & Accès</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-wedding-rust/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-wedding-rust" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-wedding-dark-brown mb-1">Salle de Réception</h3>
                    <p className="text-gray-600">Résidence des Fleurs</p>
                    <p className="text-gray-600">Abidjan, Cocody Riviera 3</p>
                    <p className="text-sm text-gray-500 mt-1">En face de la pharmacie du Bonheur</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-wedding-rust/10 p-3 rounded-full">
                    <Car className="w-6 h-6 text-wedding-rust" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-wedding-dark-brown mb-1">Parking & Sécurité</h3>
                    <p className="text-gray-600">Parking surveillé disponible sur place.</p>
                    <p className="text-gray-600">Des agents de sécurité vous guideront à l'entrée.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-wedding-rust/10 p-3 rounded-full">
                    <Navigation className="w-6 h-6 text-wedding-rust" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-wedding-dark-brown mb-1">Itinéraire</h3>
                    <p className="text-gray-600 mb-2">Attention aux travaux sur le boulevard principal.</p>
                    <a 
                      href="https://www.google.com/maps" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-block px-6 py-2 bg-wedding-rust text-white rounded-full text-sm hover:bg-wedding-dark-brown transition-colors shadow-md hover:shadow-lg"
                    >
                      Ouvrir dans Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-96 md:h-auto w-full bg-gray-200">
             {/* Embed a Google Map Iframe. Using a generic location for demonstration. */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254305.15174483758!2d-4.148112444988448!3d5.346294520921443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ea5311959121%3A0x3fe70ddce19221a6!2sAbidjan%2C%20C%C3%B4te%20d&#39;Ivoire!5e0!3m2!1sen!2sus!4v1709849283741!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Wedding Location"
               className="grayscale hover:grayscale-0 transition-all duration-500"
             ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;