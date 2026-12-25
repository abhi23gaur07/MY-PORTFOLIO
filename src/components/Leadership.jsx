import React from 'react';
import { CheckCircle, Ear, Brain, Droplets, Home, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function Leadership() {
  const { leadership } = portfolioData;

  const renderIcon = (id) => {
    switch (id) {
      case 'lead-aqua-saviour':
        return <Droplets className="w-5 h-5" />;
      case 'lead-nexus-nurture':
        return <Home className="w-5 h-5" />;
      case 'lead-social-ears':
        return <Ear className="w-5 h-5" />;
      case 'lead-delta-neurons':
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="leadership"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] block mb-3">
              Folio 06 · Stewardship
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Leadership &amp;{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.15em]">
                direction.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-3 leading-relaxed">
              Leading multidisciplinary initiatives across smart water infrastructure, 3D smart living automation, offline edge-AI sign language accessibility, and cognitive healthcare.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {leadership.map((item, idx) => (
            <ScrollReveal key={item.id} animation="fade-up" delay={(idx % 2) * 100} className="h-full">
              <div className="paper-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/25 flex items-center justify-center text-[var(--royal-blue)]">
                        {renderIcon(item.id)}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--brass)]">
                          {item.organization}
                        </span>
                        <h3 className="font-editorial text-2xl font-bold text-[var(--ink)] leading-tight">
                          {item.role}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] mb-5">
                    <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed font-medium">
                      <span className="text-[var(--royal-blue)] font-bold">{item.project}</span> —{' '}
                      <span className="text-[var(--ink-muted)] font-normal">{item.description}</span>
                    </p>
                  </div>

                  <div className="space-y-2 mb-6">
                    {item.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                        <CheckCircle className="w-4 h-4 text-[var(--royal-blue)] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-[var(--line)] flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-[var(--brass)] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                    <strong className="font-mono text-[10px] uppercase tracking-wider text-[var(--brass)] mr-1.5">
                      Impact:
                    </strong>
                    {item.impact}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
