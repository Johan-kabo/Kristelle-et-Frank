import React from 'react';
import { TableGroup } from '../types';
import { FloralWatermark } from './Decorations';

const tables: TableGroup[] = [
  { id: 1, name: "Table des Mariés", guests: ["Kristelle", "Frank", "Témoins"] },
  { id: 2, name: "Famille de la Mariée", guests: ["Papa Pierre", "Maman Marie", "Tante Solange"] },
  { id: 3, name: "Famille du Marié", guests: ["Papa Jean", "Maman Claire", "Oncle Marc"] },
  { id: 4, name: "Les Amis VIP", guests: ["Sarah", "Michel", "Elodie", "Thomas"] },
];

const TablePlan: React.FC = () => {
  return (
    <section className="py-20 bg-wedding-dark-brown text-wedding-cream relative overflow-hidden">
      {/* Background Decor */}
      <FloralWatermark className="top-0 left-1/2 -translate-x-1/2 w-96 h-96 text-white opacity-5" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl mb-4">Plan de Table</h2>
          <p className="text-wedding-beige italic">"Cherchez votre nom, trouvez votre place, profitez de la soirée !"</p>
        </div>

        {/* Simplified View */}
        <div className="grid md:grid-cols-2 gap-6">
          {tables.map((table) => (
            <div key={table.id} className="bg-white/5 border border-wedding-rust/30 rounded-lg p-6 hover:bg-white/10 transition-colors relative group">
              <div className="absolute -top-2 -right-2 w-8 h-8 text-wedding-rust opacity-50 group-hover:opacity-100 transition-opacity">
                 🌸
              </div>
              <h3 className="font-display text-xl text-wedding-burnt-orange mb-3 border-b border-wedding-rust/30 pb-2">
                Table {table.id} - {table.name}
              </h3>
              <ul className="text-wedding-cream/80 space-y-1">
                {table.guests.map((guest, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-wedding-gold rounded-full"></span>
                    {guest}
                  </li>
                ))}
                <li className="text-xs text-white/40 italic mt-2">... et plus</li>
              </ul>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 bg-wedding-rust/20 p-4 rounded-lg backdrop-blur-sm border border-wedding-rust/30">
          <p>
            ℹ️ Ceci est un aperçu. Les hôtesses d'accueil disposeront de la liste complète et vous guideront vers votre table à votre arrivée.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TablePlan;