import React, { useState } from 'react';
import {
  Camera,
  Cpu,
  Volume2,
  Mic,
  Languages,
  Sparkles,
  WifiOff,
  CheckCircle2,
  ArrowRight,
  Layers,
  Gauge,
  Building2,
  Train,
  Stethoscope,
  MessageSquare
} from 'lucide-react';

/**
 * SocialEarsShowcase - Interactive Two-Way Offline ISL Architecture,
 * 204-dim Feature Breakdown & Verified Benchmark Visualizer for Social Ears.
 */
export default function SocialEarsShowcase({ compact = false, forceLight = false }) {
  const [activeTab, setActiveTab] = useState('pipeline');

  const cardBg = forceLight
    ? 'bg-slate-50 border-slate-200'
    : 'bg-teal-500/[0.04] dark:bg-teal-950/25 border-teal-500/20 dark:border-teal-500/25';

  const innerCard = forceLight
    ? 'bg-white border-slate-200'
    : 'bg-white/90 dark:bg-[#1f2424] border-[#ded8d3] dark:border-teal-900/50';

  const titleText = forceLight ? 'text-slate-900' : 'text-slate-900 dark:text-white';
  const mutedText = forceLight ? 'text-slate-600' : 'text-slate-600 dark:text-neutral-300';
  const subMuted = forceLight ? 'text-slate-500' : 'text-slate-500 dark:text-neutral-400';

  const signToSpeechSteps = [
    { icon: Camera, label: 'Camera', detail: '320p · 18 FPS Eco' },
    { icon: Layers, label: 'MediaPipe', detail: '204-Dim Features' },
    { icon: Cpu, label: 'ONNX Model', detail: 'MS-TCN + Bi-GRU' },
    { icon: Volume2, label: 'Local TTS', detail: '1.62 ms CPU' }
  ];

  const speechToAvatarSteps = [
    { icon: Mic, label: 'Staff Voice', detail: 'Mic / 1-Tap Chips' },
    { icon: Languages, label: 'ISL NLP', detail: 'SOV + WH-Final' },
    { icon: Sparkles, label: '3D Rig GLB', detail: '113 Baked Clips' },
    { icon: CheckCircle2, label: '60 FPS Sign', detail: '52 ARKit NMMs' }
  ];

  const featureBreakdown = [
    { label: 'Both Hand Landmarks (21×3×2)', dims: 126, pct: 61.8, color: 'bg-teal-500' },
    { label: 'Upper-Body Pose (9 Joints)', dims: 27, pct: 13.2, color: 'bg-cyan-500' },
    { label: 'Motion Δ Velocities (x, y)', dims: 26, pct: 12.7, color: 'bg-sky-500' },
    { label: 'Face NMM Blendshapes + Head', dims: 15, pct: 7.4, color: 'bg-indigo-500' },
    { label: 'Spatial Contact Distances', dims: 10, pct: 4.9, color: 'bg-emerald-500' }
  ];

  const benchmarks = [
    { value: '0.89%', label: 'Unseen WER', note: '994 test clips' },
    { value: '96.7%', label: 'Sentence Acc', note: 'RTX 5050 CUDA' },
    { value: '99.7%', label: 'Modality Acc', note: '4 NMM classes' },
    { value: '1.62 ms', label: 'ONNX Latency', note: '3.08 MB QUInt8' },
    { value: '113', label: '3D GLB Clips', note: '111 ISL glosses' },
    { value: '77.6 MB', label: 'Offline PWA', note: 'Airplane mode' }
  ];

  const domains = [
    {
      icon: Building2,
      name: 'Bank & Govt Desk',
      words: ['BANK', 'ACCOUNT', 'AADHAAR', 'PASSBOOK', '₹ RUPEES'],
      tone: forceLight
        ? 'text-teal-700 bg-teal-50 border-teal-200'
        : 'text-teal-700 dark:text-teal-300 bg-teal-500/10 border-teal-500/25'
    },
    {
      icon: Train,
      name: 'Railway Counter',
      words: ['TICKET', 'TRAIN', 'PLATFORM', 'COACH', 'DELAY'],
      tone: forceLight
        ? 'text-sky-700 bg-sky-50 border-sky-200'
        : 'text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/25'
    },
    {
      icon: Stethoscope,
      name: 'Hospital & Pharmacy',
      words: ['DOCTOR', 'MEDICINE', 'FEVER', 'STOMACH', 'PAIN'],
      tone: forceLight
        ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
        : 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
    },
    {
      icon: MessageSquare,
      name: 'Core & Numbers',
      words: ['HELLO', 'THANK_YOU', 'PLEASE', 'WAIT', '0–1000'],
      tone: forceLight
        ? 'text-indigo-700 bg-indigo-50 border-indigo-200'
        : 'text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 border-indigo-500/25'
    }
  ];

  if (compact) {
    return (
      <div className="mb-6 rounded-2xl p-4 bg-gradient-to-br from-[#0d3536] via-[#102d30] to-[#0b1f24] border border-teal-500/30 text-white shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-teal-300">
            <WifiOff className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Offline Two-Way ISL Engine</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Team Delta Neurons · PS2
          </span>
        </div>

        {/* Mini Dual Flow */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono overflow-x-auto pb-0.5">
            <span className="px-2 py-1 rounded-md bg-teal-500/20 text-teal-200 font-bold shrink-0">SIGN</span>
            <ArrowRight className="w-3 h-3 text-teal-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-white/10 text-slate-100 shrink-0">204-dim MP</span>
            <ArrowRight className="w-3 h-3 text-teal-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-white/10 text-slate-100 shrink-0">ONNX 1.62ms</span>
            <ArrowRight className="w-3 h-3 text-teal-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-emerald-500/20 text-emerald-200 font-bold shrink-0">SPEECH</span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono overflow-x-auto pb-0.5">
            <span className="px-2 py-1 rounded-md bg-sky-500/20 text-sky-200 font-bold shrink-0">VOICE</span>
            <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-white/10 text-slate-100 shrink-0">ISL SOV NLP</span>
            <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-white/10 text-slate-100 shrink-0">113 GLB Clips</span>
            <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
            <span className="px-2 py-1 rounded-md bg-indigo-500/20 text-indigo-200 font-bold shrink-0">3D AVATAR</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardBg}`}>
      {/* Header + Interactive Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className={`text-xs font-mono font-bold uppercase tracking-wider ${titleText}`}>
              Social Ears · Interactive Architecture & Benchmarks
            </h4>
            <p className={`text-[11px] font-mono ${subMuted}`}>
              Verified from ml/checkpoints/eval_metrics.json · Team Delta Neurons
            </p>
          </div>
        </div>

        <div className={`flex items-center gap-1 p-1 rounded-full border ${innerCard}`}>
          {[
            { id: 'pipeline', label: 'Two-Way Flow' },
            { id: 'features', label: '204-Dim Model' },
            { id: 'vocab', label: 'Public Counters' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-teal-600 text-white shadow-sm'
                  : `${mutedText} hover:text-teal-600`
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Two-Way Communication Pipeline */}
      {activeTab === 'pipeline' && (
        <div className="space-y-3">
          {/* Lane A */}
          <div className={`rounded-xl border p-3.5 ${innerCard}`}>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Direction 1 · Deaf Signer → Text & Speech
              </span>
              <span className={`text-[10px] font-mono ${subMuted}`}>Zero Internet · On-Device</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {signToSpeechSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className={`relative rounded-xl p-2.5 border text-center ${
                      forceLight
                        ? 'bg-teal-50/70 border-teal-200/70'
                        : 'bg-teal-500/[0.06] dark:bg-teal-500/10 border-teal-500/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 mx-auto mb-1 text-teal-600 dark:text-teal-400" />
                    <div className={`text-xs font-bold ${titleText}`}>{step.label}</div>
                    <div className={`text-[10px] font-mono ${subMuted}`}>{step.detail}</div>
                    {i < signToSpeechSteps.length - 1 && (
                      <ArrowRight className="hidden sm:block w-3 h-3 text-teal-500 absolute -right-2 top-1/2 -translate-y-1/2 z-10" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lane B */}
          <div className={`rounded-xl border p-3.5 ${innerCard}`}>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400">
                Direction 2 · Hearing Staff → Female 3D ISL Avatar
              </span>
              <span className={`text-[10px] font-mono ${subMuted}`}>180° Counter Flip Ready</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {speechToAvatarSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className={`relative rounded-xl p-2.5 border text-center ${
                      forceLight
                        ? 'bg-sky-50/70 border-sky-200/70'
                        : 'bg-sky-500/[0.06] dark:bg-cyan-500/10 border-sky-500/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 mx-auto mb-1 text-sky-600 dark:text-cyan-400" />
                    <div className={`text-xs font-bold ${titleText}`}>{step.label}</div>
                    <div className={`text-[10px] font-mono ${subMuted}`}>{step.detail}</div>
                    {i < speechToAvatarSteps.length - 1 && (
                      <ArrowRight className="hidden sm:block w-3 h-3 text-sky-500 absolute -right-2 top-1/2 -translate-y-1/2 z-10" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Verified Benchmark Chips */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
            {benchmarks.map((b) => (
              <div key={b.label} className={`rounded-xl border p-2 text-center ${innerCard}`}>
                <div className="text-sm sm:text-base font-black font-mono text-teal-600 dark:text-teal-400">
                  {b.value}
                </div>
                <div className={`text-[9px] font-mono font-bold uppercase ${titleText}`}>{b.label}</div>
                <div className={`text-[9px] font-mono ${subMuted}`}>{b.note}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: 204-Dim Signer-Normalized Feature Breakdown */}
      {activeTab === 'features' && (
        <div className={`rounded-xl border p-4 space-y-3 ${innerCard}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-mono font-bold uppercase tracking-wider ${titleText}`}>
              204-Dimensional Signer-Normalized Feature Vector
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/25">
              8,915 Train / 994 Unseen Test
            </span>
          </div>

          {/* Stacked Bar */}
          <div className="h-3.5 w-full rounded-full overflow-hidden flex gap-0.5">
            {featureBreakdown.map((f) => (
              <div
                key={f.label}
                className={`${f.color} h-full transition-all`}
                style={{ width: `${f.pct}%` }}
                title={`${f.label}: ${f.dims} dims (${f.pct}%)`}
              />
            ))}
          </div>

          <div className="space-y-2">
            {featureBreakdown.map((f) => (
              <div key={f.label} className="flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${f.color}`} />
                  <span className={`truncate ${mutedText}`}>{f.label}</span>
                </div>
                <span className={`font-mono font-bold shrink-0 ${titleText}`}>
                  {f.dims} dims <span className={`font-normal ${subMuted}`}>({f.pct}%)</span>
                </span>
              </div>
            ))}
          </div>

          <div className={`pt-2 border-t text-[11px] font-mono ${subMuted} ${forceLight ? 'border-slate-200' : 'border-black/10 dark:border-white/10'}`}>
            Leave-3-Signers-Out validation (include_signer_03, synth_signer_08, synth_signer_09) · 9/9 real videos 100% · Zero false triggers on static/jitter negatives.
          </div>
        </div>
      )}

      {/* Tab 3: Supported Workplace Vocabulary */}
      {activeTab === 'vocab' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {domains.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.name} className={`rounded-xl border p-3 ${innerCard}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span className={`text-xs font-bold ${titleText}`}>{d.name}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {d.words.map((w) => (
                    <span
                      key={w}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${d.tone}`}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
