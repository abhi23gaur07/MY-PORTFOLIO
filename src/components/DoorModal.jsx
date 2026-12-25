import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Shield, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import SocialEarsShowcase from './SocialEarsShowcase';

/**
 * DoorModal - Archival Folio Dossier Modal (Royal Paper & Midnight Inkwell).
 * Rendered via createPortal so it floats cleanly above the fixed navbar.
 */
export default function DoorModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const hasLiveDemo = project.demoUrl && project.demoUrl.startsWith('http') && project.demoUrl !== project.githubUrl;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl p-6 sm:p-10 text-[var(--ink)] z-10">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--line)] mb-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[var(--brass-soft)] text-[var(--brass)] border border-[var(--brass)]/35">
                {project.badge || 'Flagship Artifact'}
              </span>
              {project.status && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[var(--royal-blue-soft)] text-[var(--royal-blue)] border border-[var(--royal-blue)]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {project.status}
                </span>
              )}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight">
              {project.title}
            </h2>
            <p className="font-mono text-xs text-[var(--ink-faint)]">{project.category}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--royal-blue-soft)] text-[var(--royal-blue)] font-bold">
                {project.year || '2026'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--paper-soft)] text-[var(--ink-muted)] border border-[var(--line)] font-semibold">
                {project.role || 'Lead & Project Head (Present)'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--paper-soft)] text-[var(--ink-faint)] border border-[var(--line)]">
                {project.period || '2026 – Present'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="w-10 h-10 rounded-full bg-[var(--paper-soft)] border border-[var(--line)] hover:border-[var(--royal-blue)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--royal-blue)] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
            {project.fullDescription || project.summary}
          </p>

          {/* Interactive Two-Way Architecture & Benchmark Showcase for Social Ears */}
          {project.id === 'social-ears' && <SocialEarsShowcase />}

          {project.highlights?.length > 0 && (
            <div className="p-5 sm:p-6 rounded-2xl bg-[var(--paper-soft)] border border-[var(--line)] space-y-3">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[var(--royal-blue)] flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Key Engineering Deliverables
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--royal-blue)] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.techStack && (
            <div>
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[var(--ink-faint)] mb-2.5">
                Integrated Technology Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((t, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--paper-soft)] text-[var(--ink)] border border-[var(--line)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.stats && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(project.stats).map(([k, v], i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] text-center"
                >
                  <div className="font-editorial text-xl font-bold text-[var(--royal-blue)]">{v}</div>
                  <div className="text-[10px] font-mono uppercase text-[var(--ink-faint)] mt-0.5">
                    {k.replace(/([A-Z])/g, ' $1')}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--line)]">
            {hasLiveDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-button inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Launch Live Platform</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-outline-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto font-mono text-[11px] text-[var(--ink-faint)] hover:text-[var(--royal-blue)]"
            >
              Close dossier [ESC]
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
