import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import RoyalPenIcon from './RoyalPenIcon';

gsap.registerPlugin(ScrollTrigger);

/**
 * HowITurnIdeas - Exact Inspiration from Reel Frames 00:05–00:06!
 * "Talk, sketch, build, launch."
 * As you scroll through this section, the Royal Fountain Pen physically glides
 * along the curved SVG ink path drawing connectors between Steps (1) → (2) → (3) → (4).
 */
export default function HowITurnIdeas({ mode = 'light' }) {
  const { workflow } = portfolioData;
  const [activeStep, setActiveStep] = useState(0);
  const [drawProgress, setDrawProgress] = useState(0);
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const [penPos, setPenPos] = useState({ x: 75, y: 120, angle: -34 });

  const shortLabels = ['Talk', 'Sketch', 'Build', 'Launch'];

  // Node positions in our 1000x260 drafting canvas SVG
  const nodeCoords = [
    { x: 95, y: 132 },
    { x: 365, y: 68 },
    { x: 645, y: 185 },
    { x: 905, y: 95 }
  ];

  // Flowing hand-drawn fountain pen path connecting 1 -> 2 -> 3 -> 4
  const curveD =
    'M 95 132 C 190 132, 235 68, 365 68 C 495 68, 520 185, 645 185 C 765 185, 800 95, 905 95';

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        end: 'bottom 58%',
        scrub: 0.45,
        onUpdate: (self) => {
          const p = Math.min(1, Math.max(0, self.progress));
          setDrawProgress(p);
          if (pathRef.current) {
            const total = pathRef.current.getTotalLength();
            const pt = pathRef.current.getPointAtLength(total * p);
            const ahead = pathRef.current.getPointAtLength(Math.min(total, total * p + 6));
            const slope = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * (180 / Math.PI);
            setPenPos({
              x: pt.x,
              y: pt.y,
              angle: -34 + Math.max(-14, Math.min(14, slope * 0.28))
            });
          }
          // Auto-highlight step as the pen passes each node
          if (p < 0.25) setActiveStep(0);
          else if (p < 0.55) setActiveStep(1);
          else if (p < 0.85) setActiveStep(2);
          else setActiveStep(3);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const deepDives = [
    {
      focus: 'Requirements Formulation & Tactical Viability',
      bullets: [
        'Analyzing physical and operational deployment constraints (temperature, power, RF attenuation).',
        'Deciding edge (microcontroller) vs. cloud processing to minimize real-time latency.',
        'Defining sensor specifications: sampling rate, resolution, accuracy, and battery drain.',
        'Setting strict bill-of-materials (BOM) cost, sourcing, and reliability targets.'
      ]
    },
    {
      focus: 'Silicon Selection & Schematic Topologies',
      bullets: [
        'Choosing microcontrollers: ARM Cortex-M & STM32, ESP32 (Wi-Fi/BLE), Raspberry Pi, or Arduino.',
        'Drafting schematics with decoupling capacitors, noise filtering, and clean pull-up banks.',
        'Routing communication buses: I²C for sensors, SPI for fast peripherals, UART for telemetry.',
        'Power budgeting: LDO regulators, buck-boost converters, and battery discharge profiles.'
      ]
    },
    {
      focus: 'Firmware Logic & Breadboard Verification',
      bullets: [
        'Writing clean Embedded C/C++ with deterministic state machines and low interrupt latency.',
        'Implementing calibration routines, DMA buffering, and hardware switch debouncing.',
        'Verifying signal integrity using logic analyzers, oscilloscopes, and multimeters.',
        'Adding local fail-safes: watchdog timers and EEPROM/Flash state persistence.'
      ]
    },
    {
      focus: 'Cloud Pipelines & Field-Hardened Deployment',
      bullets: [
        'Lightweight MQTT pub/sub, WebSockets, and secure REST telemetry APIs.',
        'Offline-to-online sync queues for zero data loss during blackouts (Delta Neurons).',
        'Quantized on-device ONNX inference & offline PWA caching (Social Ears).',
        'Real-world field stress testing under noise, surges, and continuous operation.'
      ]
    }
  ];

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      {/* Subtle Classic Left Rule */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading matching Reel Frame 00:05 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] block mb-3">
              Folio 02 · Engineering Process
            </span>
            <h2 className="font-editorial italic text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] text-[var(--ink)]">
              Talk, sketch,{' '}
              <span className="text-[var(--royal-blue)]">build, launch.</span>
            </h2>
          </div>
          <p className="font-hand text-2xl sm:text-3xl text-[var(--ink-muted)]">
            scroll &amp; watch the pen connect the dots ↴
          </p>
        </div>

        {/* Desktop Interactive Scroll-Drawn Ink Path Canvas */}
        <div className="hidden md:block relative w-full paper-card rounded-3xl px-6 py-8 sm:px-10 sm:py-10 mb-8 overflow-visible">
          <div className="relative w-full aspect-[1000/270]">
            <svg
              viewBox="0 0 1000 270"
              className="w-full h-full overflow-visible"
              fill="none"
            >
              {/* Faint guide dashed line */}
              <path
                d={curveD}
                stroke="var(--ink-faint)"
                strokeWidth="1.6"
                strokeDasharray="6 8"
                opacity="0.32"
              />

              {/* Live drawn royal blue ink curve */}
              <path
                ref={pathRef}
                d={curveD}
                stroke="var(--royal-blue)"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength="1"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - drawProgress
                }}
              />

              {/* 4 Hand-Drawn Numbered Circles */}
              {nodeCoords.map((pt, idx) => {
                const reached = drawProgress >= idx / 3 - 0.04;
                const isSelected = activeStep === idx;
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onClick={() => setActiveStep(idx)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 31 : 26}
                      fill={isSelected ? 'var(--royal-blue)' : 'var(--surface)'}
                      stroke={reached ? 'var(--royal-blue)' : 'var(--ink-faint)'}
                      strokeWidth={isSelected ? '3' : '2.2'}
                      style={{ transition: 'all 0.25s ease' }}
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 7}
                      textAnchor="middle"
                      fontFamily="'Caveat', cursive"
                      fontSize="28"
                      fontWeight="700"
                      fill={isSelected ? (mode === 'dark' ? '#0b0e17' : '#ffffff') : 'var(--ink)'}
                    >
                      {idx + 1}
                    </text>

                    {/* Handwritten label */}
                    <text
                      x={pt.x}
                      y={idx === 1 ? pt.y - 40 : pt.y + 58}
                      textAnchor="middle"
                      fontFamily="'Caveat', cursive"
                      fontSize="28"
                      fontWeight="600"
                      fill={isSelected ? 'var(--royal-blue)' : 'var(--ink-muted)'}
                    >
                      {shortLabels[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* THE GLIDING ROYAL FOUNTAIN PEN TRACING THE CURVE ON SCROLL */}
            <div
              className="absolute pointer-events-none z-20"
              style={{
                left: `${(penPos.x / 1000) * 100}%`,
                top: `${(penPos.y / 270) * 100}%`,
                transform: 'translate(0, 0)',
                transition: 'left 80ms linear, top 80ms linear'
              }}
            >
              <RoyalPenIcon size={135} angle={penPos.angle} mode={mode} />
            </div>
          </div>
        </div>

        {/* 4 Step Cards (Click to switch Deep Dive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {workflow.steps.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left rounded-2xl p-5 transition-all duration-300 border ${
                  isSelected
                    ? 'paper-card border-[var(--royal-blue)] -translate-y-1'
                    : 'bg-[var(--surface)]/75 border-[var(--line)] hover:border-[var(--royal-blue)]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-hand text-3xl font-bold leading-none ${
                      isSelected ? 'text-[var(--royal-blue)]' : 'text-[var(--ink-faint)]'
                    }`}
                  >
                    ({idx + 1}) {shortLabels[idx]}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    Phase {step.number}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--ink)] leading-snug mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Notebook Card */}
        <div className="paper-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--line)]">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--royal-blue)]">
                Field Notes · Step 0{activeStep + 1} / 04
              </span>
              <h4 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-0.5">
                {workflow.steps[activeStep].title} —{' '}
                <em className="text-[var(--royal-blue)] font-normal">
                  {deepDives[activeStep].focus}
                </em>
              </h4>
            </div>

            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setActiveStep(n)}
                  className={`w-9 h-9 rounded-full font-mono text-xs font-bold border transition-all ${
                    activeStep === n
                      ? 'bg-[var(--royal-blue)] text-white dark:text-[#0b0e17] border-[var(--royal-blue)]'
                      : 'bg-[var(--paper-soft)] text-[var(--ink-muted)] border-[var(--line)] hover:border-[var(--royal-blue)]'
                  }`}
                >
                  0{n + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {deepDives[activeStep].bullets.map((bullet, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--royal-blue)] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {bullet}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
