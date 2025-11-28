import React, { useState } from 'react';
import { GuestMessage } from '../types';
import { Send, PenTool } from 'lucide-react';
import { FloralCorner, FloralDivider } from './Decorations';

const Guestbook: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<GuestMessage[]>([
    { id: '1', name: 'Tatie Clarisse', message: 'Hâte de célébrer ce beau jour avec vous ! Beaucoup de bonheur.', date: 'Il y a 2 jours' },
    { id: '2', name: 'Marc & Sophie', message: 'Félicitations aux plus beaux mariés ! On prépare nos pas de danse.', date: 'Il y a 5 heures' }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    
    const newMessage: GuestMessage = {
      id: Date.now().toString(),
      name,
      message,
      date: "À l'instant"
    };
    
    setMessages([newMessage, ...messages]);
    setName('');
    setMessage('');
  };

  return (
    <section className="py-20 bg-wedding-cream relative overflow-hidden">
      {/* Background Decor */}
      <FloralCorner className="bottom-0 left-0 w-40 h-40 text-wedding-rust/20" rotate={-90} />
      <FloralCorner className="top-0 right-0 w-40 h-40 text-wedding-rust/20" rotate={90} />

      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <div className="text-center mb-6">
          <h2 className="font-display text-4xl text-wedding-dark-brown mb-2">Livre d'Or</h2>
          <p className="text-gray-600">Laissez un petit mot doux aux mariés</p>
        </div>
        
        <FloralDivider className="mb-10" />

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-wedding-beige relative overflow-hidden">
           {/* Form Decor */}
           <div className="absolute top-0 left-0 w-full h-2 bg-wedding-rust/20"></div>

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Votre Nom</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-rust focus:border-transparent outline-none bg-wedding-cream/30"
                placeholder="Ex: Tonton Georges"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Votre Message</label>
              <textarea 
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wedding-rust focus:border-transparent outline-none bg-wedding-cream/30"
                placeholder="Un vœu, une blague, un souvenir..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-wedding-rust text-white py-3 rounded-lg font-semibold hover:bg-wedding-dark-brown transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform active:scale-95 duration-200"
            >
              <Send size={18} />
              Envoyer mon mot doux
            </button>
          </form>
        </div>

        <div className="space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-wedding-beige relative hover:border-wedding-rust transition-colors">
              <div className="absolute top-4 right-4 text-wedding-rust/20">
                <PenTool size={24} />
              </div>
              <p className="text-gray-700 italic mb-3">"{msg.message}"</p>
              <div className="flex justify-between items-end text-sm">
                <span className="font-display font-bold text-wedding-rust text-lg">{msg.name}</span>
                <span className="text-gray-400">{msg.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guestbook;