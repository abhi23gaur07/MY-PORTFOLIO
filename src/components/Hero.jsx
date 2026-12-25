import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, ArrowDown, Trophy, Cpu, Code2, Sparkles, Zap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import RoyalPenIcon from './RoyalPenIcon';

/**
 * Hero - Signature "Royal Pen Portfolio" Opening Page.
 * Features:
 * - Warm cotton ivory archival paper (light) / Midnight Inkwell (dark)
 * - Live stroke-revealed Royal Blue calligraphic "portfolio" script traced by a gliding fountain pen nib
 * - Generous clip inset so the italic 'p' overhang is 100% colored in royal ink
 * - Right-side pinned "Abhishek Gaur is..." punchy recruiter dossier card (sourced from GitHub profile)
 */
export default function Hero({ mode = 'light' }) {
  const { personal } = portfolioData;
  const isDark = mode === 'dark';

  const [writeProgress, setWriteProgress] = useState(0);
  const [penDone, setPenDone] = useState(false);

  // Trigger calligraphic pen writing right after preloader lifts
  useEffect(() => {
    let raf;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const duration = 2200;

      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setWriteProgress(eased);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setPenDone(true);
        }
      };
      raf = requestAnimationFrame(step);
    }, 2250);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Natural rhythmic nib bobbing as it traces "portfolio"
  const nibX = `${writeProgress * 100}%`;
  const nibY = `calc(54% + ${Math.sin(writeProgress * Math.PI * 10) * 14}px)`;
  const nibAngle = -36 + Math.cos(writeProgress * Math.PI * 10) * 7;

  const punchyLines = [
    {
      icon: Cpu,
      lead: 'bridging physical hardware & the web',
      detail: 'ESP32, Arduino, Raspberry Pi & STM32 wired straight into real-time cloud dashboards.'
    },
    {
      icon: Trophy,
      lead: 'winning in his very first year',
      detail: 'SIH #1 Hardware Category Winner & Top 10 / 240 National Finalist at IIT Roorkee (KAYA).'
    },
    {
      icon: Code2,
      lead: 'shipping Edge AI that runs offline',
      detail: 'Head & Team Lead of Social Ears (0.89% WER, 1.62 ms ONNX) + 3 live flagship platforms.'
    }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-20 px-5 sm:px-8 lg:px-14 overflow-hidden paper-texture"
    >
      {/* Subtle Archival Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(126,157,255,0.10) 0%, transparent 72%)'
            : 'radial-gradient(ellipse 70% 60% at 50% 44%, rgba(255,255,255,0.75) 0%, rgba(246,243,236,0) 75%)'
        }}
      />

      {/* Delicate Drafting Corner Registration Marks */}
      <div className="hidden sm:block absolute top-24 left-8 lg:left-14 font-mono text-[10px] tracking-[0.22em] text-[var(--ink-faint)] uppercase pointer-events-none">
        FOLIO · 001 / 2026
      </div>
      <div className="hidden sm:block absolute top-24 right-8 lg:right-14 font-mono text-[10px] tracking-[0.22em] text-[var(--ink-faint)] uppercase pointer-events-none">
        RRU · GANDHINAGAR
      </div>

      {/* Subtle Brass Archival Left Margin Rule */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      {/* Main Split Editorial Spread */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        
        {/* LEFT: Giant Calligraphic Royal Pen "portfolio" Centerpiece */}
        <div className="lg:col-span-7 flex flex-col items-center text-center">
          {/* Top Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur-sm shadow-xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--royal-blue)]" />
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--ink-muted)]">
              Electronics Engineering · Defence Technology
            </span>
          </div>

          <p className="font-editorial italic text-xl sm:text-2xl md:text-3xl text-[var(--ink-muted)] tracking-wide -mb-2 sm:-mb-4">
            the work of{' '}
            <span className="text-[var(--ink)] font-semibold not-italic tracking-tight">
              Abhishek Gaur
            </span>
          </p>

          {/* THE STAR: Giant Sweeping Royal Blue Script "portfolio" */}
          <div className="relative inline-block py-4 sm:py-6 px-4 select-none max-w-full">
            {/* Ghost faint ink guide */}
            <h1
              className="font-script leading-[0.9] whitespace-nowrap"
              style={{
                fontSize: 'clamp(4.8rem, 12.2vw, 11.2rem)',
                color: isDark ? 'rgba(126,157,255,0.09)' : 'rgba(29,59,196,0.08)'
              }}
              aria-label="Portfolio"
            >
              portfolio
            </h1>

            {/* Live Wet Royal Cobalt Ink Reveal (wide left inset so italic 'p' tail never clips) */}
            <span
              className="font-script leading-[0.9] whitespace-nowrap absolute top-4 sm:top-6 left-4 pointer-events-none"
              style={{
                fontSize: 'clamp(4.8rem, 12.2vw, 11.2rem)',
                color: 'var(--royal-blue)',
                clipPath: penDone
                  ? 'none'
                  : `inset(-35% ${100 - writeProgress * 100}% -40% -40%)`,
                filter: isDark
                  ? 'drop-shadow(0 0 28px rgba(126,157,255,0.28))'
                  : 'drop-shadow(0 8px 18px rgba(29,59,196,0.14))'
              }}
              aria-hidden="true"
            >
              portfolio
            </span>

            {/* Animated Gliding Royal Fountain Pen Nib */}
            <div
              className={`absolute pointer-events-none z-20 transition-all duration-700 ${
                penDone ? 'opacity-90' : 'opacity-100'
              }`}
              style={
                penDone
                  ? {
                      left: '98%',
                      top: '54%',
                      transform: 'translate(10px, -16px) rotate(12deg)'
                    }
                  : {
                      left: nibX,
                      top: nibY
                    }
              }
            >
              <RoyalPenIcon size={140} angle={penDone ? -28 : nibAngle} mode={mode} />
            </div>

            {/* Subtle Sweeping Brass Underline Stroke */}
            <svg
              className="w-[88%] mx-auto h-5 mt-1 overflow-visible pointer-events-none"
              viewBox="0 0 420 22"
              fill="none"
            >
              <path
                d="M 8 13 Q 160 2, 412 11"
                stroke="var(--brass)"
                strokeWidth="1.6"
                strokeLinecap="round"
                pathLength="1"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - writeProgress,
                  opacity: 0.85
                }}
              />
            </svg>
          </div>

          {/* Core Tagline */}
          <p className="font-editorial text-lg sm:text-xl md:text-2xl text-[var(--ink)] max-w-xl leading-relaxed mt-1">
            Bridging <em className="text-[var(--royal-blue)] font-semibold">physical hardware</em> and{' '}
            <em className="text-[var(--royal-blue)] font-semibold">intelligent web systems</em> — from bare-metal silicon &amp; Edge AI to real-time 3D dashboards.
          </p>

          {/* Stacked Handwritten Accolades */}
          <div className="mt-3 flex flex-col items-center leading-tight">
            <span className="font-hand text-xl sm:text-2xl text-[var(--ink-muted)]">
              #1 Hardware Category · SIH 2026
            </span>
            <span className="font-hand text-lg sm:text-xl text-[var(--royal-blue)] mt-0.5">
              Top 10 Finalist · IIT Roorkee (KAYA)
            </span>
          </div>

          {/* Action Row: Explore My Work + Resume + GitHub + LinkedIn */}
          <div className="flex flex-col items-center gap-3.5 mt-7">
            <a
              href="#doors"
              className="ink-button inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.18em]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={personal.resumeUrl || '/Abhishek_Gaur_Resume.pdf'}
                download="Abhishek_Gaur_Resume.pdf"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em] border-[var(--brass)]/50 text-[var(--brass)] hover:bg-[var(--brass-soft)]"
                title="Download Abhishek Gaur's Resume"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                title="GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[var(--royal-blue)]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* 4 Minimal Ledger Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-8 pt-6 border-t border-[var(--line)] w-full max-w-2xl">
            {[
              { k: 'Major', v: 'Electronics Eng.' },
              { k: 'Specialization', v: 'Defence Tech' },
              { k: 'Core Focus', v: 'IoT & Edge AI' },
              { k: 'Flagships', v: '4 Live' }
            ].map((s) => (
              <div key={s.k} className="text-center">
                <div className="font-editorial font-bold text-lg sm:text-xl text-[var(--ink)] leading-tight">
                  {s.v}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-faint)] mt-0.5">
                  {s.k}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Dashing Recruiter-Stopping "ABHISHEK GAUR IS..." About Me Dossier Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md paper-card rounded-2xl p-6 sm:p-7 transform lg:rotate-[1.1deg] hover:rotate-0 transition-all duration-500 border-[var(--line)]">
            {/* Translucent Royal Blue Washi Tape */}
            <div
              className="washi-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 rounded-[2px] -rotate-2 pointer-events-none"
              style={{
                backgroundColor: isDark ? 'rgba(126, 157, 255, 0.35)' : 'rgba(29, 59, 196, 0.32)'
              }}
            />

            {/* Corner Marks */}
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[var(--brass)]/50 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[var(--brass)]/50 pointer-events-none" />

            {/* Top Stamp */}
            <div className="flex items-center justify-between gap-2 mb-4 pt-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--royal-blue)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                About Me · Dossier
              </span>
              <span className="font-hand text-xl text-[var(--brass)]">quick read</span>
            </div>

            {/* Punchy Recruiter Headline + SEO-Optimized Portrait Medallion */}
            <div className="flex items-center gap-4 mb-3.5">
              <div className="relative shrink-0">
                <img
                  src="/abhishek-gaur.jpg"
                  alt="Abhishek Gaur - Electronics Engineer"
                  title="Abhishek Gaur - Electronics Engineer"
                  width="76"
                  height="76"
                  loading="eager"
                  fetchPriority="high"
                  className="w-[72px] h-[72px] sm:w-[78px] sm:h-[78px] rounded-full object-cover object-[58%_22%] border-2 border-[var(--brass)]/75 shadow-md ring-2 ring-[var(--paper)]"
                />
                <span
                  className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[var(--surface)] absolute bottom-0.5 right-0.5"
                  aria-hidden="true"
                />
              </div>

              <h2 className="font-editorial text-[1.85rem] sm:text-[2.1rem] font-bold leading-[1.04] text-[var(--ink)]">
                Abhishek Gaur{' '}
                <span className="font-script font-normal text-[var(--royal-blue)] text-[1.18em] block leading-[0.95] mt-0.5">
                  builds what matters.
                </span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
              An <strong className="text-[var(--ink)]">Electronics Engineering</strong> student (<strong className="text-[var(--ink)]">Defence Technology</strong>) who turns raw silicon and sensor signals into living, intelligent products — uniting bare-metal firmware, offline Edge AI, and modern full-stack dashboards to solve high-stakes, real-world problems.
            </p>

            {/* 3 Punchy Proof Points */}
            <div className="space-y-3 mb-5">
              {punchyLines.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.lead}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20 flex items-center justify-center text-[var(--royal-blue)] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-editorial text-base font-bold text-[var(--ink)] leading-snug">
                        {item.lead}
                      </div>
                      <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] leading-snug mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* GitHub Fun Fact Quote */}
            <div className="pl-3.5 border-l-2 border-[var(--brass)]/70 py-1 mb-5">
              <p className="font-editorial italic text-sm sm:text-[15px] text-[var(--ink)] leading-snug flex items-start gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[var(--brass)] shrink-0 mt-1" />
                <span>
                  “Turning physical sensor signals into real-time web metrics is pure magic.”
                </span>
              </p>
            </div>

            {/* Compact Tech Chips */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {['C / C++', 'Python', 'ESP32 · STM32', 'React · Next.js', 'ONNX · Edge AI', 'MQTT'].map((chip) => (
                <span
                  key={chip}
                  className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink-muted)]"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Card Footer */}
            <div className="pt-3.5 border-t border-dashed border-[var(--line)] flex items-center justify-between gap-2">
              <span className="font-script text-2xl text-[var(--royal-blue)] leading-none">
                Abhishek Gaur
              </span>
              <a
                href="#about"
                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--royal-blue)] hover:underline"
              >
                <Sparkles className="w-3 h-3 text-[var(--brass)]" />
                <span>Full Bio &amp; Focus →</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <a
        href="#about"
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[var(--ink-faint)] hover:text-[var(--royal-blue)] transition-colors group"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll to read</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
}
