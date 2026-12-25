import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--paper-deep)]/65 py-14 px-5 sm:px-8 lg:px-14 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--line)]">
          {/* Signature Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a href="#home" className="inline-block">
              <span className="font-script text-5xl text-[var(--royal-blue)] leading-none">
                Abhishek Gaur
              </span>
            </a>
            <p className="font-editorial italic text-lg text-[var(--ink-muted)] max-w-sm">
              Electronics Engineering (Defence Technology) · Bridging hardware &amp; intelligent web systems.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="GitHub"
                className="ink-outline-pill w-9 h-9 rounded-full flex items-center justify-center"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="LinkedIn"
                className="ink-outline-pill w-9 h-9 rounded-full flex items-center justify-center"
              >
                <LinkedinIcon className="w-4 h-4 text-[var(--royal-blue)]" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label="Email"
                className="ink-outline-pill w-9 h-9 rounded-full flex items-center justify-center"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Selected Work */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--brass)]">
              Selected Artifacts
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              <li>
                <a href="#doors" className="hover:text-[var(--royal-blue)] transition-colors">
                  Aqua Saviour · Pipeline Leak ToF Localization
                </a>
              </li>
              <li>
                <a href="#doors" className="hover:text-[var(--royal-blue)] transition-colors">
                  Nexus Nurture · 3D Spatial mmWave HVAC Control
                </a>
              </li>
              <li>
                <a href="#doors" className="hover:text-[var(--royal-blue)] transition-colors">
                  Social Ears · Two-Way Offline ISL ↔ 3D AI Avatar
                </a>
              </li>
              <li>
                <a href="#doors" className="hover:text-[var(--royal-blue)] transition-colors">
                  Delta Neurons · Assistive Healthcare &amp; SIH #1 Winner
                </a>
              </li>
            </ul>
          </div>

          {/* Folio Index */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--brass)]">
              Folio Index
            </h4>
            <div className="grid grid-cols-2 gap-y-2 text-sm text-[var(--ink-muted)]">
              <a href="#home" className="hover:text-[var(--royal-blue)]">Home</a>
              <a href="#about" className="hover:text-[var(--royal-blue)]">About</a>
              <a href="#workflow" className="hover:text-[var(--royal-blue)]">Process</a>
              <a href="#doors" className="hover:text-[var(--royal-blue)]">Projects</a>
              <a href="#achievements" className="hover:text-[var(--royal-blue)]">SIH #1</a>
              <a href="#skills" className="hover:text-[var(--royal-blue)]">Skills</a>
              <a href="#certifications" className="hover:text-[var(--royal-blue)]">Credentials</a>
              <a href="#contact" className="hover:text-[var(--royal-blue)]">Contact</a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[var(--ink-faint)]">
          <p>© {new Date().getFullYear()} Abhishek Gaur · Rashtriya Raksha University · Crafted in Royal Ink</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[var(--royal-blue)] transition-colors font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
