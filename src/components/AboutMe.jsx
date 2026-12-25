import React from 'react';
import {
  Shield,
  Cpu,
  Wifi,
  Code2,
  Trophy,
  Terminal,
  Download,
  ArrowRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ScrollReveal from './ScrollReveal';

/**
 * AboutMe - Editorial Notebook Sheet inspired by Reel Frame 00:04:
 * "part hardware, fully caffeinated."
 */
export default function AboutMe({ mode = 'light' }) {
  const { personal } = portfolioData;

  const domains = [
    {
      id: 'software',
      num: '01',
      icon: Code2,
      title: 'Software & Frontend Development',
      tech: 'React · Next.js · TypeScript · Tailwind · Three.js',
      desc: 'Crafting responsive, high-performance web applications with interactive 3D WebGL scenes, fluid GSAP scroll storytelling, and clean full-stack architecture.'
    },
    {
      id: 'iot',
      num: '02',
      icon: Wifi,
      title: 'IoT-Based Websites & Cloud Dashboards',
      tech: 'MQTT · WebSockets · REST APIs · Live Telemetry',
      desc: 'Engineering real-time monitoring dashboards that connect physical sensors and edge nodes straight to modern cloud backends with sub-second visibility.'
    },
    {
      id: 'hardware',
      num: '03',
      icon: Cpu,
      title: 'Hardware Proficiency & Microcontrollers',
      tech: 'ESP32 · Arduino · Raspberry Pi · STM32 · KiCad PCB',
      desc: 'Hands-on prototyping with ESP32, Arduino, Raspberry Pi, and STM32 microcontrollers — custom KiCad PCB layouts, sensor interfacing, and low-noise circuits.'
    },
    {
      id: 'embedded',
      num: '04',
      icon: Terminal,
      title: 'Embedded C/C++ Architecture & IoT Proficiency',
      tech: 'Bare-Metal C/C++ · RTOS · Edge AI · #1 Hardware Category',
      desc: 'Writing deterministic Embedded C/C++ firmware, modular drivers, and resilient edge-to-cloud pipelines built for zero-failure real-world deployments.'
    }
  ];

  const focusList = [
    { emoji: '🔭', label: 'Currently working on', text: 'Scalable IoT systems and full-stack web dashboards connecting smart hardware (ESP32/Arduino) with modern cloud APIs.' },
    { emoji: '👯', label: 'Looking to collaborate on', text: 'Open-source IoT frameworks, smart automation solutions, and data-driven full-stack applications.' },
    { emoji: '🤝', label: 'Looking for help with', text: 'Advanced RTOS concepts, edge computing optimization, and large-scale MQTT/WebSocket pipeline architectures.' },
    { emoji: '🌱', label: 'Currently learning', text: 'Embedded C/C++ architecture, MQTT broker integrations, and Next.js for high-performance dashboard interfaces.' },
    { emoji: '💬', label: 'Ask me about', text: 'Sensor integration, Microcontrollers (ESP32, Arduino), RESTful IoT backends, and React-driven control dashboards.' },
    { emoji: '⚡', label: 'Fun fact', text: 'I enjoy making hardware and software talk to each other — turning physical sensor signals into real-time web metrics is pure magic!' }
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      {/* Classic Notebook Left Rule */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Folio Label */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)]">
              Folio 01 · About The Engineer
            </span>
            <span className="font-hand text-xl sm:text-2xl text-[var(--ink-muted)]">
              Rashtriya Raksha University · Gandhinagar
            </span>
          </div>

          {/* Iconic Reel Frame 00:04 Heading */}
          <div className="max-w-4xl mb-14">
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              part hardware,{' '}
              <span className="font-script font-normal text-[var(--royal-blue)] text-[1.16em] inline-block relative">
                fully caffeinated.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-4 overflow-visible pointer-events-none"
                  viewBox="0 0 320 18"
                  fill="none"
                >
                  <path
                    d="M 4 12 Q 140 3, 316 10"
                    stroke="var(--royal-blue)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-3xl">
              {personal.bio}
            </p>
          </div>
        </ScrollReveal>

        {/* Main 2-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-14">
          
          {/* Left Sheet: Unified Literary Manifesto Quote + Continuous Circuit Schematic */}
          <ScrollReveal animation="fade-right" className="lg:col-span-5">
            <div className="paper-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
              {/* Subtle Brass Corner Tape */}
              <div
                className="washi-tape w-24 h-6 -top-2 left-8 absolute -rotate-2"
                style={{ backgroundColor: 'rgba(184, 142, 63, 0.32)' }}
              />

              {/* Subtle Royal Corner Registration Marks */}
              <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[var(--brass)]/45 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[var(--brass)]/45 pointer-events-none" />

              <div className="flex items-center justify-between mb-4 pt-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--brass)]">
                  Engineering Manifesto
                </span>
                <span className="font-hand text-xl text-[var(--royal-blue)]">page 02</span>
              </div>

              {/* Seamless Unified Quote */}
              <blockquote className="relative pl-4 border-l-2 border-[var(--royal-blue)]/45 py-1">
                <span
                  aria-hidden="true"
                  className="font-editorial text-7xl leading-none text-[var(--brass)]/35 absolute -top-5 -left-1 select-none pointer-events-none"
                >
                  “
                </span>
                <p className="font-editorial italic text-[1.35rem] sm:text-[1.55rem] leading-[1.5] text-[var(--ink)] font-medium relative z-10">
                  Be a living electronic circuit: practice resistance where needed, like a{' '}
                  <span className="text-[var(--royal-blue)] font-semibold not-italic border-b border-[var(--royal-blue)]/35">
                    Resistor
                  </span>
                  ; preserve energy where needed, like a{' '}
                  <span className="text-[var(--royal-blue)] font-semibold not-italic border-b border-[var(--royal-blue)]/35">
                    Capacitor
                  </span>
                  ; direct energy where needed, like a{' '}
                  <span className="text-[var(--royal-blue)] font-semibold not-italic border-b border-[var(--royal-blue)]/35">
                    Diode
                  </span>
                  ; and above all, be driven by a purpose, like an{' '}
                  <span className="text-[var(--royal-blue)] font-semibold not-italic border-b border-[var(--brass)]/70">
                    Integrated Circuit
                  </span>
                  .”
                </p>
              </blockquote>

              {/* Single Continuous Hand-Drawn Schematic Trace Strip */}
              <div className="mt-6 pt-5 border-t border-dashed border-[var(--line)]">
                <svg
                  viewBox="0 0 420 56"
                  className="w-full h-14 overflow-visible"
                  fill="none"
                  aria-label="Resistor, Capacitor, Diode, and Integrated Circuit schematic"
                >
                  {/* Main continuous royal-blue circuit wire */}
                  <path
                    d="M 4 24 H 32 L 38 12 L 46 36 L 54 12 L 62 36 L 70 12 L 76 24 H 138 M 150 24 H 204 M 228 24 H 286 M 346 24 H 416"
                    stroke="var(--royal-blue)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Capacitor plates */}
                  <path d="M 138 10 V 38 M 150 10 V 38" stroke="var(--royal-blue)" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Diode */}
                  <path d="M 204 12 V 36 L 226 24 Z" stroke="var(--royal-blue)" strokeWidth="2" strokeLinejoin="round" fill="var(--royal-blue-soft)" />
                  <path d="M 227 12 V 36" stroke="var(--royal-blue)" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Integrated Circuit */}
                  <rect x="286" y="10" width="60" height="28" rx="3" stroke="var(--royal-blue)" strokeWidth="2" fill="var(--royal-blue-soft)" />
                  <circle cx="295" cy="18" r="2.2" fill="var(--brass)" />
                  <path d="M 294 38 V 44 M 308 38 V 44 M 322 38 V 44 M 336 38 V 44 M 294 4 V 10 M 308 4 V 10 M 322 4 V 10 M 336 4 V 10" stroke="var(--royal-blue)" strokeWidth="1.6" strokeLinecap="round" />
                  {/* End solder dots */}
                  <circle cx="4" cy="24" r="3" fill="var(--brass)" />
                  <circle cx="416" cy="24" r="3" fill="var(--brass)" />
                  {/* Handwritten labels */}
                  <text x="54" y="54" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" fill="var(--ink-faint)">R · RESIST</text>
                  <text x="144" y="54" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" fill="var(--ink-faint)">C · STORE</text>
                  <text x="216" y="54" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" fill="var(--ink-faint)">D · DIRECT</text>
                  <text x="316" y="54" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" fill="var(--ink-faint)">IC · PURPOSE</text>
                </svg>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <span className="font-script text-3xl text-[var(--royal-blue)] leading-none">
                  Abhishek Gaur
                </span>
                <a
                  href={personal.resumeUrl || '/Abhishek_Gaur_Resume.pdf'}
                  download="Abhishek_Gaur_Resume.pdf"
                  className="ink-outline-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider"
                >
                  <Download className="w-3 h-3" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Sheet: 4 Core Technical Domains */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {domains.map((d, idx) => {
              const Icon = d.icon;
              return (
                <ScrollReveal key={d.id} animation="fade-up" delay={idx * 90} className="h-full">
                  <div className="paper-card rounded-2xl p-6 h-full flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20 flex items-center justify-center text-[var(--royal-blue)] group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-hand text-2xl text-[var(--ink-faint)]">
                          ({d.num})
                        </span>
                      </div>

                      <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug mb-1.5 group-hover:text-[var(--royal-blue)] transition-colors">
                        {d.title}
                      </h3>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--royal-blue)] mb-3">
                        {d.tech}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                        {d.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Ruled Notebook Sheet: 🔭 About Me & Current Focus */}
        <ScrollReveal animation="fade-up">
          <div className="paper-card rounded-2xl p-6 sm:p-9 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--line)]">
              <div className="flex items-center gap-3">
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                  🔭 About Me &amp; Current Focus
                </span>
              </div>
              <a
                href="#doors"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--royal-blue)] hover:underline"
              >
                <span>See Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {focusList.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 py-2.5 border-b border-dashed border-[var(--line)]"
                >
                  <span className="text-lg leading-none mt-0.5 shrink-0">{item.emoji}</span>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    <strong className="text-[var(--ink)] font-semibold">{item.label}:</strong>{' '}
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Credential Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-7 pt-5 border-t border-[var(--line)]">
              {[
                { icon: Shield, title: 'Defence Technology', sub: 'B.Tech Electronics · RRU' },
                { icon: Trophy, title: 'SIH 2026 Winner', sub: '#1 Hardware · #8 Overall' },
                { icon: Code2, title: 'Full-Stack & 3D WebGL', sub: 'React · Three.js · GSAP' },
                { icon: Wifi, title: 'Edge IoT Systems', sub: 'ESP32 · STM32 · MQTT' }
              ].map((h) => {
                const Icon = h.icon;
                return (
                  <div key={h.title} className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-[var(--royal-blue)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[var(--ink)]">{h.title}</div>
                      <div className="font-mono text-[10px] text-[var(--ink-faint)]">{h.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
