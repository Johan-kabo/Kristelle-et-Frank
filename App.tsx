import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import Timeline from './components/Timeline';
import Location from './components/Location';
import Gallery from './components/Gallery';
import Info from './components/Info';
import TablePlan from './components/TablePlan';
import Guestbook from './components/Guestbook';
import Footer from './components/Footer';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Story />
        <Timeline />
        <Location />
        <Gallery />
        <TablePlan />
        <Info />
        <Guestbook />
      </main>
      <Footer />

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-wedding-rust text-white p-3 rounded-full shadow-lg transition-all duration-500 z-50 hover:bg-wedding-dark-brown ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Retour en haut"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;