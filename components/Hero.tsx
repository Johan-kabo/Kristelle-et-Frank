
import React, { useState, useEffect } from 'react';
import { WEDDING_DATE, COUPLE_NAMES, IMAGES } from '../constants';
import { FloralCorner } from './Decorations';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = WEDDING_DATE.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={IMAGES.hero} 
          alt="Kristelle and Frank" 
          className="w-full h-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-wedding-dark-brown/40 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-wedding-dark-brown/80 via-transparent to-transparent"></div>
      </div>

      {/* Floral Decorations */}
      <FloralCorner className="top-0 left-0 w-48 h-48 md:w-64 md:h-64 text-wedding-beige/40" />
      <FloralCorner className="bottom-0 right-0 w-48 h-48 md:w-64 md:h-64 text-wedding-rust/40" rotate={180} />

      {/* Content */}
      <div className="relative z-10 text-center text-wedding-cream px-4 max-w-4xl mx-auto">
        <p className="font-display italic text-xl md:text-2xl mb-4 tracking-wider animate-fade-in-up text-wedding-gold">
          Nous nous disons oui
        </p>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold mb-6 tracking-tight drop-shadow-lg">
          {COUPLE_NAMES}
        </h1>

        <div className="w-24 h-1 bg-wedding-burnt-orange mx-auto mb-8 rounded-full"></div>

        <p className="font-body text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed">
          "L'amour est la seule chose qui double si on le partage."
        </p>

        {/* Countdown */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-wedding-cream">
          <CountdownUnit value={timeLeft.days} label="Jours" />
          <CountdownUnit value={timeLeft.hours} label="Heures" />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <CountdownUnit value={timeLeft.seconds} label="Secondes" />
        </div>

        <div className="mt-16 animate-bounce">
          <svg className="w-8 h-8 mx-auto opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

const CountdownUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center bg-wedding-dark-brown/50 backdrop-blur-md px-4 py-3 rounded-lg border border-wedding-rust/30 min-w-[80px] md:min-w-[100px] shadow-lg shadow-wedding-rust/10">
    <span className="font-display text-3xl md:text-5xl font-bold text-wedding-burnt-orange">{String(value).padStart(2, '0')}</span>
    <span className="text-xs md:text-sm uppercase tracking-widest mt-1 text-wedding-beige/80">{label}</span>
  </div>
);

export default Hero;
