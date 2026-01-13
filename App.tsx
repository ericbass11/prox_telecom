
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PlansSection from './components/PlansSection';
import SpeedTest from './components/SpeedTest';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header isScrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <PlansSection />
        <SpeedTest />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;
