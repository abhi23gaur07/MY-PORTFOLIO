import React, { useState } from 'react';
import { ArrowUpRight, Download, Droplets, Home, Ear, Brain, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import DoorModal from './DoorModal';
import ScrollReveal from './ScrollReveal';

/**
 * DoorsSection - Redesigned to match Reel Frame 00:07: "Things I've made."
 * Displays Abhishek's 4 flagship projects as real pinned/taped archival index cards
 * with translucent washi tape strips, organic studio tilt, hover-straighten lift,
 * and rich bespoke miniature previews. Clicking any card opens the full exhibition modal.
 */
export default function DoorsSection() {
  const { projects, personal } = portfolioData;
  const [activeModalProject, setActiveModalProject] = useState(null);

  const cards = [
    {
      id: 'aqua-saviour',
      tilt: '-rotate-[2.2deg]',
      tapeColor: 'rgba(29, 78, 216, 0.42)',
      tapeTilt: '-rotate-3',
      accentBg: 'from-[#102945] via-[#173e63] to-[#0b1b2d]',
      accentText: 'text-sky-200',
      tag: 'LIVE · ACOUSTIC TOF',
      icon: Droplets,
      headline: 'Aqua Saviour',
      sub: 'Underground pipeline crack & leak detector using ESP32 + INMP441 I²S + 3D GIS.',
      miniStat: '< ±15 cm ToF · ₹1,010/node',
      projectData: projects.find((p) => p.id === 'aqua-saviour') || projects[0]
    },
    {
      id: 'nexus-nurture',
      tilt: 'rotate-[1.6deg]',
      tapeColor: 'rgba(194, 110, 56, 0.45)',
      tapeTilt: 'rotate-2',
      accentBg: 'from-[#422618] via-[#5c3622] to-[#26160e]',
      accentText: 'text-amber-200',
      tag: 'LIVE · 3D SMART HOME',
      icon: Home,
      headline: 'Nexus Nurture',
      sub: '24GHz mmWave radar + load-cell fusion steering motorized HVAC louvers via 3D twin.',
      miniStat: '38% Savings · <15ms Edge',
      projectData: projects.find((p) => p.id === 'nexus-nurture') || projects[1]
    },
    {
      id: 'social-ears',
      tilt: '-rotate-[1.4deg]',
      tapeColor: 'rgba(15, 118, 110, 0.48)',
      tapeTilt: '-rotate-2',
      accentBg: 'from-[#0d3b3c] via-[#115052] to-[#082528]',
      accentText: 'text-teal-200',
      tag: 'HEAD & TEAM LEAD',
      icon: Ear,
      headline: 'Social Ears',
      sub: 'Two-way 100% offline Indian Sign Language ↔ Speech & female 3D AI avatar.',
      miniStat: '0.89% WER · 1.62 ms ONNX',
      projectData: projects.find((p) => p.id === 'social-ears') || projects[2]
    },
    {
      id: 'delta-neurons',
      tilt: 'rotate-[2.1deg]',
      tapeColor: 'rgba(126, 34, 206, 0.38)',
      tapeTilt: 'rotate-3',
      accentBg: 'from-[#311738] via-[#4a2254] to-[#1e0e24]',
      accentText: 'text-purple-200',
      tag: 'LIVE · HEALTHCARE AI',
      icon: Brain,
      headline: 'Delta Neurons',
      sub: 'Offline-first cognitive care & reminiscence platform for elderly NER dementia patients.',
      miniStat: '100% Offline · NER Local',
      projectData: projects.find((p) => p.id === 'delta-neurons') || projects[3]
    }
  ];

  return (
    <section
      id="doors"
      data-section="works"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      {/* Classic Left Rule */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading inspired by Reel Frame 00:07 */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] mb-3">
              Folio 03 · Selected Artifacts
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Things I&apos;ve{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.16em]">
                made.
              </span>
            </h2>
            <p className="mt-3 font-hand text-2xl sm:text-3xl text-[var(--ink-muted)]">
              pinned straight from the studio desk — click any card to inspect
            </p>

            {/* Quick Social & Resume Ink Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[var(--royal-blue)]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.resumeUrl || '/Abhishek_Gaur_Resume.pdf'}
                download="Abhishek_Gaur_Resume.pdf"
                className="ink-outline-pill inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-[0.14em] border-[var(--brass)]/50 text-[var(--brass)]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Pinned Washi-Taped Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 pt-4">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const proj = card.projectData;
            const hasDemo = proj?.demoUrl && proj.demoUrl !== proj.githubUrl;

            return (
              <ScrollReveal key={card.id} animation="fade-up" delay={idx * 90} className="h-full">
                <div
                  onClick={() => setActiveModalProject(proj)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveModalProject(proj);
                  }}
                  className={`relative paper-card rounded-2xl p-4 pt-6 h-full flex flex-col justify-between group cursor-pointer transform transition-all duration-500 ${card.tilt} hover:rotate-0 hover:-translate-y-3 hover:z-20`}
                >
                  {/* Translucent Washi Tape Strip at Top */}
                  <div
                    className={`washi-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 rounded-[2px] ${card.tapeTilt} pointer-events-none`}
                    style={{ backgroundColor: card.tapeColor }}
                  />

                  {/* Miniature Studio Poster Preview */}
                  <div>
                    <div
                      className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${card.accentBg} p-4 aspect-[4/3] flex flex-col justify-between mb-4 border border-black/10`}
                    >
                      {/* Subtle ruled paper lines inside poster */}
                      <div
                        className="absolute inset-0 opacity-15 pointer-events-none"
                        style={{
                          backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                          backgroundSize: '100% 18px'
                        }}
                      />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-white/15 text-white border border-white/20">
                          {card.tag}
                        </span>
                        <Icon className={`w-4 h-4 ${card.accentText}`} />
                      </div>

                      <div className="relative z-10">
                        <div className={`font-script text-4xl leading-none text-white drop-shadow-sm`}>
                          {card.headline}
                        </div>
                        <div className={`font-mono text-[9px] mt-1.5 tracking-wider uppercase ${card.accentText}`}>
                          {card.miniStat}
                        </div>
                      </div>
                    </div>

                    {/* Card Caption on Archival Paper */}
                    <div className="px-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-editorial text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--royal-blue)] transition-colors leading-tight">
                          {card.headline}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--royal-blue)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed mb-3">
                        {card.sub}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {proj.techStack.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md font-mono text-[9px] bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-1 pt-3 border-t border-dashed border-[var(--line)] flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-[var(--royal-blue)]">
                      {proj.roleStatus === 'Present' && card.id === 'social-ears'
                        ? 'Head & Team Lead'
                        : 'Open Dossier →'}
                    </span>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {hasDemo && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--ink-faint)] hover:text-[var(--royal-blue)] transition-colors"
                          title={`Open ${card.headline} live demo`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ink-faint)] hover:text-[var(--royal-blue)] transition-colors"
                        title={`View ${card.headline} on GitHub`}
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Exhibition Modal (Includes full interactive SocialEarsShowcase!) */}
      <DoorModal
        project={activeModalProject}
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
