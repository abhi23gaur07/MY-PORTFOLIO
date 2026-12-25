import React, { useState } from 'react';
import { Clock, Trophy, Shield, Cpu, Award, Activity } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

/**
 * StoryTimeline - Ruled Archival Ledger Chronicle matching the Royal Pen aesthetic.
 */
export default function StoryTimeline() {
  const [activeChapter, setActiveChapter] = useState(0);

  const CHAPTERS = [
    {
      year: '2026',
      when: '2026 — Present',
      title: 'B.Tech Electronics Engineering (Defence Technology)',
      subtitle: 'Rashtriya Raksha University (RRU) · Gandhinagar',
      icon: Shield,
      bullets: [
        'Dedicated undergraduate specialization in Defence Technology and mission-critical embedded hardware.',
        'Hands-on research and prototyping with microcontrollers (ARM Cortex-M, STM32, ESP32, Raspberry Pi) and telemetry buses.',
        'Architecting next-generation sensor arrays, power budgets, and digital logic for field deployment.'
      ]
    },
    {
      year: '2026',
      when: '2026 — Present',
      title: 'Smart India Hackathon (SIH) — #1 Hardware Category',
      subtitle: '#1 in Hardware Category · #8 in Overall Category',
      icon: Trophy,
      highlight: true,
      bullets: [
        'Secured 1st Place in the Hardware Category across the entire university round with a functioning physical prototype.',
        'Ranked 8th in the Overall Category competing against dozens of software and hardware teams.',
        'Praised by faculty and industry jury for circuit stability, live edge computing demonstration, and deterministic architecture.'
      ]
    },
    {
      year: '2026',
      when: '2026 — 2027',
      title: 'KAYA Software Hackathon — Top 10 Finalist, IIT Roorkee',
      subtitle: 'Top 10 out of 240 Teams · National Offline Finals (29–31 January)',
      icon: Award,
      highlight: true,
      badge: 'IIT Roorkee Finalist',
      bullets: [
        'Team Delta Neurons (SASET, Rashtriya Raksha University) cleared all online screening rounds to reach the on-campus finals co-hosted by IIT Roorkee.',
        'Ranked Top 10 nationwide out of 240 competing teams in the very first year of engineering.',
        'Built fast, thought critically, and shipped under pressure with mentorship from Vikram Maurya Sir.'
      ]
    },
    {
      year: '2026',
      when: '2026 — Present',
      title: 'Head & Team Lead — Social Ears (Team Delta Neurons)',
      subtitle: 'Two-Way Offline Indian Sign Language (ISL) ↔ Speech & 3D AI Avatar',
      icon: Cpu,
      bullets: [
        'Architected a 100% offline Dual-Head MS-TCN + 2-Layer Bi-GRU + CTC model quantized to 3.08 MB QUInt8 ONNX (0.89% WER · 96.7% sentence accuracy · 1.62 ms CPU latency).',
        'Engineered a 60 FPS female 3D AI interpreter GLB with 113 baked animation clips, One-Euro smooth arm IK, and 52 ARKit facial NMM blendshapes.',
        'Built an Airplane-Mode PWA (77.62 MB) with Phone Eco Mode (18 FPS / 320p), 180° counter split-screen, and 2-second IndexedDB custom sign teaching.'
      ]
    },
    {
      year: '2026',
      when: '2026 — Present',
      title: 'Lead & Platform Head — Delta Neurons',
      subtitle: 'Assistive Cognitive Healthcare Platform for India’s NER',
      icon: Activity,
      bullets: [
        'Designed an innovative Offline-to-Online Synchronization Engine with local queue buffering for zero-internet rural clinics.',
        'Developed culturally rooted Assamese/NER sensory reminiscence stimuli for dementia stimulation.',
        'Built real-time telemetry dashboards tracking cognitive degradation and response regression.'
      ]
    },
    {
      year: '2026',
      when: '2026 — Present',
      title: 'Quantum Computing & Embedded Systems Workshops',
      subtitle: 'Qubits, Quantum Gates & Hardware Masterclasses',
      icon: Award,
      bullets: [
        'Completed the intensive One-Day Workshop on Quantum Computing exploring superposition, entanglement, and logic gates.',
        'Completed specialized hardware masterclasses in Embedded C/C++, breadboard verification, and oscilloscope troubleshooting.'
      ]
    }
  ];

  return (
    <section
      id="timeline"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Folio Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <ScrollReveal animation="fade-right">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)]">
                <Clock className="w-3.5 h-3.5" />
                Folio 04 · Chronology
              </span>

              <h2 className="font-editorial italic text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.03] text-[var(--ink)] mt-3">
                Let&apos;s go{' '}
                <span className="font-script font-normal text-[var(--royal-blue)] text-[1.16em]">
                  back in time.
                </span>
              </h2>

              <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-sm mt-3">
                A verified ledger of hackathon victories, defence technology studies, and engineering milestones.
              </p>

              {/* Archival Chapter Stamp Card */}
              <div className="paper-card rounded-2xl p-6 inline-block mt-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-faint)] mb-1">
                  Active Entry
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial text-5xl font-bold text-[var(--ink)]">
                    {CHAPTERS[activeChapter].year}
                  </span>
                  <span className="font-hand text-2xl text-[var(--royal-blue)]">
                    chapter 0{activeChapter + 1}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-[var(--ink-muted)] mt-1">
                  {CHAPTERS[activeChapter].when}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Vertical Ink Rail & Ledger Entries */}
          <div className="lg:col-span-7 relative">
            <div className="absolute left-5 top-4 bottom-4 w-px bg-[var(--royal-blue)]/35" />

            <div className="space-y-6 pl-14 relative">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeChapter === idx;
                const Icon = ch.icon;
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setActiveChapter(idx)}
                    className={`relative paper-card rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                      ch.highlight ? 'border-[var(--brass)]/60' : ''
                    }`}
                  >
                    {/* Ink Node Dot */}
                    <div
                      className={`absolute -left-[46px] top-7 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[var(--royal-blue)] border-[var(--paper)] scale-125'
                          : 'bg-[var(--surface)] border-[var(--royal-blue)]/50'
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-white dark:bg-[#0b0e17]' : 'bg-[var(--royal-blue)]'
                        }`}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--royal-blue)]">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{ch.when}</span>
                      </div>
                      {ch.highlight && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--brass-soft)] text-[var(--brass)] border border-[var(--brass)]/40">
                          {ch.badge || 'SIH Winner'}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial text-2xl font-bold text-[var(--ink)] leading-snug">
                      {ch.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--ink-faint)] mb-4 mt-0.5">
                      {ch.subtitle}
                    </p>

                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)]">
                      {ch.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[var(--royal-blue)] font-bold shrink-0 mt-0.5">▹</span>
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
