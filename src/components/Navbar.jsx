import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';

/**
 * Navbar - Minimalist Royal Editorial Header inspired by the Royal Pen Portfolio.
 * Features:
 * - Calligraphic italic "ag." signature monogram on the left
 * - Centered crisp navigation links + Resume PDF download button
 * - Inkwell Sun / Moon theme toggle capsule
 */
export default function Navbar({ mode = 'light', onToggleMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const sections = ['home', 'about', 'workflow', 'doors', 'skills', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 260;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section === 'doors' ? 'projects' : section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home', id: 'home' },
    { name: 'ABOUT', href: '#about', id: 'about' },
    { name: 'PROCESS', href: '#workflow', id: 'workflow' },
    { name: 'PROJECTS', href: '#doors', id: 'projects' },
    { name: 'SKILLS', href: '#skills', id: 'skills' },
    { name: 'CONTACT', href: '#contact', id: 'contact' }
  ];

  const isDark = mode === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--paper)]/90 backdrop-blur-xl border-b border-[var(--line)] py-3 shadow-[0_8px_28px_-20px_rgba(24,24,29,0.22)]'
          : 'bg-transparent py-5 sm:py-6'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Calligraphic Brand Monogram */}
        <a href="#home" className="flex items-baseline gap-0.5 group">
          <span className="font-editorial italic font-bold text-2xl sm:text-3xl tracking-tight text-[var(--ink)] group-hover:text-[var(--royal-blue)] transition-colors">
            abhishek
          </span>
          <span className="font-script text-3xl text-[var(--royal-blue)] leading-none -ml-0.5">
            .
          </span>
        </a>

        {/* Center Navigation Links + Direct Resume Download */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7 font-mono text-[11px] font-semibold tracking-[0.18em]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--royal-blue)] font-bold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, var(--royal-blue), var(--brass))'
                    }}
                  />
                )}
              </a>
            );
          })}

          {/* Resume Download Pill */}
          <a
            href="/Abhishek_Gaur_Resume.pdf"
            download="Abhishek_Gaur_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold tracking-[0.14em] border border-[var(--royal-blue)]/40 bg-[var(--royal-blue-soft)] text-[var(--royal-blue)] hover:bg-[var(--royal-blue)] hover:text-white dark:hover:text-[#0b0e17] transition-all duration-300"
            title="Download Abhishek Gaur's Resume (PDF)"
          >
            <Download className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>
        </nav>

        {/* Right Controls: Inkwell Light / Dark Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMode}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/90 text-[var(--ink-muted)] hover:border-[var(--royal-blue)]/50 transition-all shadow-xs"
            aria-label="Toggle theme mode"
            title={isDark ? 'Switch to Royal Paper (Light Mode)' : 'Switch to Midnight Inkwell (Dark Mode)'}
          >
            <Sun
              className={`w-3.5 h-3.5 transition-all ${
                !isDark ? 'text-[var(--brass)] scale-115' : 'opacity-45'
              }`}
            />
            <span className="text-[var(--ink-faint)] text-[10px]">/</span>
            <Moon
              className={`w-3.5 h-3.5 transition-all ${
                isDark ? 'text-[var(--royal-blue)] scale-115' : 'opacity-45'
              }`}
            />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--paper)]/98 backdrop-blur-2xl border-b border-[var(--line)] px-6 py-5 space-y-2 mt-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-mono font-semibold tracking-[0.18em] text-[var(--ink-muted)] hover:text-[var(--royal-blue)] hover:bg-[var(--royal-blue-soft)] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Abhishek_Gaur_Resume.pdf"
            download="Abhishek_Gaur_Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full ink-button font-mono text-xs font-bold tracking-[0.14em]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>
      )}
    </header>
  );
}
