'use client';

import { useEffect, useState } from 'react';
import './globals-advanced.css';

// Core Components
import LoadingScreen from './LoadingScreen';
import Navigation from './Navigation';
import MouseGlow from './MouseGlow';
import FloatingParticles from './FloatingParticles';
import NoiseOverlay from './NoiseOverlay';

// Sections
import Hero from './Hero';
import About from './About';
import TechStack from './TechStack';
import Projects from './Projects';
import Experience from './Experience';
import Terminal from './Terminal';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShowContent(true), 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <main className="relative bg-dark-primary min-h-screen overflow-x-hidden">
      {/* Advanced Effects Layer */}
      <FloatingParticles />
      <NoiseOverlay />
      <MouseGlow />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Terminal />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
