import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" />
        ) : (
          <div key="main">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Achievements />
            <Contact />
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;