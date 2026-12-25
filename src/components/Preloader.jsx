import React, { useState, useEffect } from 'react';
import RoyalPenIcon from './RoyalPenIcon';

/**
 * Preloader - Archival Ivory Paper splash where the Royal Cobalt Fountain Pen
 * writes out "Abhishek Gaur" in sweeping royal calligraphy before turning the page.
 */
export default function Preloader() {
  const [phase, setPhase] = useState('writing'); // 'writing' -> 'lifting' -> 'done'
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750;
    let raf;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth calligraphic ease
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const liftTimer = setTimeout(() => setPhase('lifting'), 2100);
    const doneTimer = setTimeout(() => setPhase('done'), 3100);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isDark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  // Subtle writing hand motion along the script width
  const penLeft = `${progress * 100}%`;
  const penBob = Math.sin(progress * Math.PI * 9) * 8;
  const penTilt = -34 + Math.cos(progress * Math.PI * 9) * 6;

  return (
    <div
      className={`fixed inset-0 w-full h-screen z-[100000] flex flex-col items-center justify-center overflow-hidden transition-transform duration-[950ms] will-change-transform paper-texture ${
        phase === 'lifting' ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
        backgroundColor: isDark ? '#0e121b' : '#f6f3ec',
        backgroundImage: isDark
          ? 'linear-gradient(to bottom, rgba(126,157,255,0.06) 1px, transparent 1px)'
          : 'linear-gradient(to bottom, rgba(29,59,196,0.055) 1px, transparent 1px)',
        backgroundSize: '100% 34px'
      }}
    >
      {/* Subtle Corner Registration Marks */}
      <div className="absolute top-6 left-6 w-6 h-6 border-t border-l border-[var(--royal-blue)]/30" />
      <div className="absolute top-6 right-6 w-6 h-6 border-t border-r border-[var(--royal-blue)]/30" />
      <div className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-[var(--royal-blue)]/30" />
      <div className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-[var(--royal-blue)]/30" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[var(--ink-muted)] mb-5">
          Electronics Engineering · Defence Technology
        </span>

        {/* Calligraphic Script Written Live by Royal Fountain Pen */}
        <div className="relative inline-block py-4 px-2 select-none">
          {/* Ghost dry-nib outline */}
          <span
            className="font-script text-6xl sm:text-8xl md:text-9xl leading-none block whitespace-nowrap"
            style={{ color: isDark ? 'rgba(126,157,255,0.12)' : 'rgba(29,59,196,0.1)' }}
          >
            Abhishek Gaur
          </span>

          {/* Wet Royal Cobalt Ink Reveal */}
          <span
            className="font-script text-6xl sm:text-8xl md:text-9xl leading-none block whitespace-nowrap absolute top-4 left-2"
            style={{
              color: isDark ? '#7e9dff' : '#1d3bc4',
              clipPath: progress >= 0.995 ? 'none' : `inset(-30% ${100 - progress * 100}% -35% -30%)`
            }}
          >
            Abhishek Gaur
          </span>

          {/* Gliding Fountain Pen Nib Anchored to the Writing Tip */}
          {progress < 0.995 && (
            <div
              className="absolute pointer-events-none z-20"
              style={{
                left: penLeft,
                top: `calc(56% + ${penBob}px)`,
                transform: 'translate(0, 0)'
              }}
            >
              <RoyalPenIcon size={135} angle={penTilt} mode={isDark ? 'dark' : 'light'} />
            </div>
          )}

          {/* Drawn Hairline Brass Flourish */}
          <div className="mt-2 h-[1.5px] w-full bg-[var(--line)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress * 100}%`,
                background: 'linear-gradient(90deg, var(--royal-blue), var(--brass))'
              }}
            />
          </div>
        </div>

        <p className="mt-4 font-hand text-xl sm:text-2xl text-[var(--ink-muted)]">
          dipping the fountain pen · opening the dossier...
        </p>
      </div>

      <div className="absolute bottom-7 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--ink-faint)]">
        Rashtriya Raksha University · © 2026
      </div>
    </div>
  );
}
