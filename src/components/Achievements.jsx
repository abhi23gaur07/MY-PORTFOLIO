import React from 'react';
import { Trophy, Sparkles, CheckCircle2, Flame, Award, ExternalLink, Calendar, Users } from 'lucide-react';
import confetti from 'canvas-confetti';
import ScrollReveal from './ScrollReveal';
import { portfolioData } from '../data/portfolioData';

/**
 * Achievements - Features a Royal Gold Wax Seal honoring the SIH #1 Hardware Category Win,
 * followed immediately by the National Top 10 Finalist spotlight at KAYA Software Hackathon, IIT Roorkee.
 */
export default function Achievements() {
  const { achievements } = portfolioData;
  const sih = achievements[0];
  const kaya = achievements.find((a) => a.id === 'kaya-hackathon-finalist');
  const rest = achievements.filter((a) => a.id !== sih?.id && a.id !== kaya?.id);

  const triggerConfetti = () => {
    confetti({
      particleCount: 95,
      spread: 72,
      origin: { y: 0.6 },
      colors: ['#1d3bc4', '#b88e3f', '#e7c677', '#7e9dff']
    });
  };

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--brass)] block mb-3">
              Folio 05 · Honors &amp; Recognition
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Achievements &amp;{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.15em]">
                hackathons.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-3 leading-relaxed">
              Competitive hackathons, jury evaluations, and hardware showcases validating engineering rigor.
            </p>
          </div>
        </ScrollReveal>

        {/* Crowned SIH Winner Certificate Card with Royal Gold Wax Seal */}
        <ScrollReveal animation="fade-up" delay={120}>
          <div
            onClick={triggerConfetti}
            className="cursor-pointer mb-10 paper-card rounded-3xl p-7 sm:p-10 border-2 border-[var(--brass)]/55 relative overflow-hidden group"
          >
            {/* Royal Corner Borders (Certificate Style) */}
            <div className="absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2 border-[var(--brass)]/50 pointer-events-none" />
            <div className="absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2 border-[var(--brass)]/50 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2 border-[var(--brass)]/50 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2 border-[var(--brass)]/50 pointer-events-none" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[var(--line)]">
              <div className="flex items-start sm:items-center gap-5">
                {/* 24K Gold Wax Seal */}
                <div className="wax-seal w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Trophy className="w-8 h-8 text-[#fff6da] drop-shadow-sm" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--brass-soft)] text-[var(--brass)] border border-[var(--brass)]/40">
                      #1 Hardware Category Winner
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--royal-blue-soft)] text-[var(--royal-blue)] border border-[var(--royal-blue)]/30">
                      #8 Overall Category
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--ink)] leading-tight">
                    Smart India Hackathon (SIH) · RRU Internal Round
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--ink-faint)] mt-1">
                    Rashtriya Raksha University (RRU), Gandhinagar · Gujarat
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerConfetti();
                }}
                className="ink-button inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider shrink-0 self-start lg:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Celebrate</span>
              </button>
            </div>

            <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-5">
                  Secured <strong className="text-[var(--ink)]">1st Place in the Hardware Category</strong> and{' '}
                  <strong className="text-[var(--ink)]">8th Place in the Overall Category</strong> among the <strong className="text-[var(--ink)]">top 64 teams</strong> at Rashtriya Raksha University with a live end-to-end hardware prototype.
                </p>

                <div className="space-y-2.5">
                  {achievements[0].takeaways.map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--brass)] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[var(--paper-soft)] border border-[var(--line)] p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brass)]">
                  Evaluation Highlights
                </span>
                <ul className="mt-3 space-y-2 text-xs text-[var(--ink-muted)]">
                  {[
                    'Real-world Hardware Reliability',
                    'Live Working Prototype Execution',
                    'Hardware-Software Co-design',
                    'Low BOM Cost Feasibility'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Flame className="w-3.5 h-3.5 text-[var(--brass)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Featured National Finalist Card: KAYA Software Hackathon, IIT Roorkee */}
        {kaya && (
          <ScrollReveal animation="fade-up" delay={160}>
            <div
              onClick={triggerConfetti}
              className="cursor-pointer mb-10 paper-card rounded-3xl p-7 sm:p-10 border-2 border-[var(--royal-blue)]/45 relative overflow-hidden group"
            >
              {/* Royal Corner Marks */}
              <div className="absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2 border-[var(--royal-blue)]/45 pointer-events-none" />
              <div className="absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2 border-[var(--royal-blue)]/45 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2 border-[var(--royal-blue)]/45 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2 border-[var(--royal-blue)]/45 pointer-events-none" />

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[var(--line)]">
                <div className="flex items-start sm:items-center gap-5">
                  {/* Royal Cobalt Seal */}
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-lg"
                    style={{
                      background: 'radial-gradient(circle at 30% 30%, #4b6ef5 0%, #1d3bc4 52%, #11247d 100%)',
                      boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(10,18,64,0.55), 0 8px 18px -6px rgba(29,59,196,0.5)'
                    }}
                  >
                    <Award className="w-8 h-8 text-white drop-shadow-sm" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--royal-blue-soft)] text-[var(--royal-blue)] border border-[var(--royal-blue)]/35">
                        Top 10 / 240 Teams · National Finalist
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--brass-soft)] text-[var(--brass)] border border-[var(--brass)]/40">
                        IIT Roorkee · 1st Year
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--ink)] leading-tight">
                      {kaya.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--ink-faint)] mt-1">
                      {kaya.venue} · {kaya.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-auto" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={kaya.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ink-button inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    <span>LinkedIn Post</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={triggerConfetti}
                    className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[var(--brass)]" />
                    <span>Celebrate</span>
                  </button>
                </div>
              </div>

              <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-5">
                    Representing <strong className="text-[var(--ink)]">SASET, Rashtriya Raksha University</strong>,{' '}
                    <strong className="text-[var(--royal-blue)]">Team Delta Neurons</strong> cleared all online rounds to qualify for the{' '}
                    <strong className="text-[var(--ink)]">offline finals co-hosted by IIT Roorkee (29–31 January)</strong> — finishing in the{' '}
                    <strong className="text-[var(--ink)]">Top 10 out of 240 teams</strong> in the very first year of engineering.
                  </p>

                  <div className="space-y-2.5">
                    {kaya.takeaways.map((point, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--royal-blue)] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[var(--paper-soft)] border border-[var(--line)] p-5 flex flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--royal-blue)]">
                      Finals Dossier
                    </span>
                    <ul className="mt-3 space-y-2.5 text-xs text-[var(--ink-muted)]">
                      <li className="flex items-center gap-2">
                        <Trophy className="w-3.5 h-3.5 text-[var(--brass)] shrink-0" />
                        <span><strong className="text-[var(--ink)]">Rank:</strong> Top 10 / 240 Teams</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[var(--royal-blue)] shrink-0" />
                        <span><strong className="text-[var(--ink)]">Finals:</strong> 29–31 January, IIT Roorkee</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-[var(--royal-blue)] shrink-0" />
                        <span><strong className="text-[var(--ink)]">Team:</strong> Delta Neurons (SASET, RRU)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-[var(--brass)] shrink-0" />
                        <span><strong className="text-[var(--ink)]">Mentor:</strong> {kaya.mentor}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-[var(--line)]">
                    {kaya.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--line)] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Secondary Honors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((item, idx) => (
            <ScrollReveal key={item.id} animation="fade-up" delay={idx * 100} className="h-full">
              <div className="paper-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--royal-blue)] px-2.5 py-0.5 rounded-full bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/25">
                      {item.rank}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-faint)]">{item.year}</span>
                  </div>
                  <h4 className="font-editorial text-2xl font-bold text-[var(--ink)] leading-snug mb-1">
                    {item.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[var(--ink-faint)] mb-3">
                    {item.venue} · {item.location}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-[var(--line)]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
