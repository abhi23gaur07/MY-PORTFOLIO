import React from 'react';
import { CheckCircle2, Atom, Cpu, Medal, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function Certifications() {
  const { certifications } = portfolioData;
  const certIcons = [Atom, Cpu, Medal];

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] block mb-3">
              Folio 08 · Credentials
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Certifications &amp;{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.15em]">
                workshops.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-3 leading-relaxed">
              Continuous specialized learning across quantum computing, embedded systems, and applied hardware labs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = certIcons[index] || Medal;
            const isQuantum = cert.id === 'cert-quantum';

            return (
              <ScrollReveal key={cert.id} animation="fade-up" delay={index * 100} className="h-full">
                <div
                  className={`paper-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between relative ${
                    isQuantum ? 'border-[var(--brass)]/55' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--brass-soft)] text-[var(--brass)] border border-[var(--brass)]/35">
                        {cert.badge}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20 flex items-center justify-center text-[var(--royal-blue)]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--royal-blue)] font-semibold">
                      {cert.organization}
                    </span>
                    <h3 className="font-editorial text-2xl font-bold text-[var(--ink)] mt-1 mb-3 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                      {cert.description}
                    </p>
                  </div>

                  <div>
                    <div className="pt-4 border-t border-dashed border-[var(--line)] space-y-1.5 mb-4">
                      {cert.skillsGained.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--royal-blue)] shrink-0" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-faint)]">
                      <span>{cert.issueDate}</span>
                      <a
                        href={portfolioData.personal.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--royal-blue)] hover:underline font-bold inline-flex items-center gap-1"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
