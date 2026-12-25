import React, { useState } from 'react';
import { Cpu, Zap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const currentCategory = skills.categories[activeCategoryIndex];
  const categoryIcons = [Cpu, Zap, Award];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] block mb-3">
              Folio 07 · Craft &amp; Proficiency
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Tools of the{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.15em]">
                trade.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-3 leading-relaxed">
              {skills.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {skills.categories.map((cat, idx) => {
            const Icon = categoryIcons[idx];
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryIndex(idx)}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider border transition-all duration-300 ${
                  isActive
                    ? 'bg-[var(--royal-blue)] text-white dark:text-[#0b0e17] border-[var(--royal-blue)] shadow-lg'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--line)] hover:border-[var(--royal-blue)]/50 hover:text-[var(--royal-blue)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Header Strip */}
        <div className="paper-card rounded-2xl p-5 sm:p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brass)]">
              {currentCategory.badge}
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
              {currentCategory.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{currentCategory.subtitle}</p>
          </div>
          <span className="font-hand text-2xl text-[var(--royal-blue)]">
            {currentCategory.skills.length} disciplines
          </span>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentCategory.skills.map((skill, idx) => (
            <ScrollReveal key={skill.name} animation="fade-up" delay={idx * 60} className="h-full">
              <div className="paper-card rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--royal-blue)] px-2.5 py-0.5 rounded-md bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20">
                      {skill.categoryTag}
                    </span>
                    <span className="font-editorial font-bold text-lg text-[var(--ink)]">
                      {skill.level}%
                    </span>
                  </div>

                  <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] mb-2 leading-snug">
                    {skill.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {skill.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {skill.tools.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Ink Stroke Meter */}
                  <div className="w-full h-[3px] rounded-full bg-[var(--line)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${skill.level}%`,
                        background: 'linear-gradient(90deg, var(--royal-blue), var(--brass))'
                      }}
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
