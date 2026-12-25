import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import HowITurnIdeas from './components/HowITurnIdeas';
import DoorsSection from './components/DoorsSection';
import StoryTimeline from './components/StoryTimeline';
import Achievements from './components/Achievements';
import Leadership from './components/Leadership';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Default to Signature Royal Archival Paper ('light') matching the Royal Pen aesthetic
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem('abhishek-royal-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = mode;
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('abhishek-royal-theme', mode);
    } catch {}
  }, [mode]);

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen relative transition-colors duration-300 bg-[var(--paper)] text-[var(--ink)]">
      {/* Delicate Royal Ink Nib Cursor Trail */}
      <CustomCursor />

      {/* Top Royal Blue-to-Gold Ink Progress Hairline */}
      <ScrollProgressBar />

      {/* Archival Fountain-Pen Writing Preloader */}
      <Preloader />

      {/* Minimal Royal Editorial Navbar */}
      <Navbar mode={mode} onToggleMode={handleToggleMode} />

      {/* Main Content Flow (Matches the narrative rhythm of the Royal Pen Portfolio reel) */}
      <main className="relative z-10">
        {/* Folio 00: Calligraphic "portfolio" written live + Interactive 3D Royal Fountain Pen */}
        <Hero mode={mode} />

        {/* Folio 01: "part hardware, fully caffeinated." + Living Electronic Circuit Manifesto */}
        <AboutMe mode={mode} />

        {/* Folio 02: "Talk, sketch, build, launch." — Scroll-drawn curved ink path with gliding pen */}
        <HowITurnIdeas mode={mode} />

        {/* Folio 03: "Things I've made." — Pinned washi-taped project cards + Exhibition modals */}
        <DoorsSection />

        {/* Folio 04: "Let's go back in time." — Archival Ledger Chronology */}
        <StoryTimeline />

        {/* Folio 05: Achievements & Royal Gold Wax Seal SIH #1 Hardware Win */}
        <Achievements />

        {/* Folio 06: Leadership & Technical Direction */}
        <Leadership />

        {/* Folio 07: Tools of the Trade (Skills Matrix) */}
        <Skills />

        {/* Folio 08: Certifications & Workshops */}
        <Certifications />

        {/* Folio 09: "Let's make something people remember." — Pen flourish + Contact Letter */}
        <Contact mode={mode} />
      </main>

      {/* Ruled Editorial Footer */}
      <Footer />
    </div>
  );
}
