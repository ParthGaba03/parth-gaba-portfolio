// src/App.jsx

import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import AnimatedBackground from './components/AnimatedBackground'; // ✅ Correctly imported

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); 

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Preloader />;
  }

  // Define the handler function to open the modal (passed to Navbar)
  const handleDownloadClick = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="relative min-h-screen">
      
      {/* --- LIVE BACKGROUND LAYER: Particle Component --- */}
      {/* It uses 'position: fixed' and z-index internally, so we render it directly. */}
      <AnimatedBackground />

      {/* --- Grid Overlay (Kept for subtle effect, overlays particles) --- */}
      {/* Use 'fixed' here since we removed the parent full-screen div */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-slate-900/50 bg-[radial-gradient(#80808020_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      {/* Main Content (Navbar and Sections) */}
      <Navbar onDownloadClick={handleDownloadClick} /> 
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <Footer /> 
      
      <ResumeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

export default App;