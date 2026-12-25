import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  ExternalLink,
  Download,
  Eye,
  Phone,
  Briefcase
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import RoyalPenIcon from './RoyalPenIcon';
import ScrollReveal from './ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

/**
 * Contact - Signature Finale inspired by Reel Frames 00:08–00:09!
 * "Let's make something people want to touch." — finished live by the Royal Fountain Pen nib!
 */
export default function Contact({ mode = 'light' }) {
  const { personal } = portfolioData;
  const resumeHref = personal.resumeUrl || '/Abhishek_Gaur_Resume.pdf';
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const ctaRef = useRef(null);
  const [penProgress, setPenProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ctaRef.current,
        start: 'top 80%',
        end: 'center 52%',
        scrub: 0.45,
        onUpdate: (self) => setPenProgress(Math.min(1, Math.max(0, self.progress)))
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    setIsSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-14 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="hidden lg:block absolute top-0 bottom-0 left-20 w-px bg-[var(--brass)]/25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Reel Frame 00:08–00:09 Signature Closing Headline */}
        <div ref={ctaRef} className="text-center max-w-4xl mx-auto py-10 sm:py-14 mb-14 relative">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--royal-blue)] block mb-5">
            Folio 09 · Let&apos;s Collaborate
          </span>

          <h2 className="font-editorial italic font-semibold text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.98] text-[var(--ink)]">
            Let&apos;s make something
          </h2>

          <div className="relative inline-block mt-1 select-none">
            <span
              className="font-script leading-[0.95] block"
              style={{
                fontSize: 'clamp(3.2rem, 8vw, 6.8rem)',
                color: 'var(--royal-blue)'
              }}
            >
              people remember.
            </span>

            {/* Gliding Royal Fountain Pen Finishing the Line on Scroll */}
            <div
              className="hidden sm:block absolute pointer-events-none z-20"
              style={{
                left: `${12 + penProgress * 86}%`,
                top: `calc(58% + ${Math.sin(penProgress * Math.PI * 4) * 5}px)`,
                opacity: 0.92,
                transition: 'left 80ms linear, top 80ms linear'
              }}
            >
              <RoyalPenIcon size={98} angle={-34 + Math.cos(penProgress * Math.PI * 4) * 4} mode={mode} />
            </div>

            <svg className="w-full h-4 mt-1 overflow-visible pointer-events-none" viewBox="0 0 440 16" fill="none">
              <path
                d="M 8 10 Q 220 2, 432 10"
                stroke="var(--brass)"
                strokeWidth="1.8"
                strokeLinecap="round"
                pathLength="1"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - penProgress
                }}
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <a
              href={`mailto:${personal.email}`}
              className="ink-button inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.18em]"
            >
              <Mail className="w-4 h-4" />
              <span>Get In Touch</span>
            </a>
            <a
              href={resumeHref}
              download="Abhishek_Gaur_Resume.pdf"
              className="ink-outline-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.14em] border-[var(--brass)]/50 text-[var(--brass)]"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-outline-pill inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.14em]"
            >
              <Eye className="w-4 h-4 text-[var(--royal-blue)]" />
              <span>Preview CV</span>
            </a>
          </div>
        </div>

        {/* Recruiter Banner Card */}
        <ScrollReveal animation="fade-up">
          <div className="paper-card rounded-2xl p-6 sm:p-8 mb-12 border-[var(--brass)]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--brass)]">
                <Briefcase className="w-3.5 h-3.5" />
                <span>For Recruiters, R&amp;D Labs &amp; Collaborators</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                Open to Embedded Systems, IoT Hardware, Edge AI &amp; Full-Stack roles.
              </h3>
              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                {personal.institutionalEmail && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--paper-soft)] border border-[var(--line)]">
                    <Mail className="w-3 h-3 text-[var(--royal-blue)]" />
                    {personal.institutionalEmail}
                  </span>
                )}
                {personal.phone && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--paper-soft)] border border-[var(--line)]">
                    <Phone className="w-3 h-3 text-[var(--brass)]" />
                    {personal.phone}
                  </span>
                )}
              </div>
            </div>
            <div className="shrink-0">
              <span className="font-script text-4xl text-[var(--royal-blue)]">Abhishek Gaur</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Contact Grid: Direct Channels & Archival Letter Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="paper-card rounded-2xl p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20 flex items-center justify-center text-[var(--royal-blue)]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    Direct Email
                  </span>
                  <p className="font-bold text-sm text-[var(--ink)] break-all">{personal.email}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex-1 py-2 px-3 rounded-full bg-[var(--paper-soft)] border border-[var(--line)] text-xs font-mono text-[var(--ink-muted)] hover:border-[var(--royal-blue)] flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${personal.email}`}
                  className="ink-button py-2 px-5 rounded-full text-xs font-mono font-bold uppercase tracking-wider"
                >
                  Mail
                </a>
              </div>
            </div>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="paper-card rounded-2xl p-5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/20 flex items-center justify-center text-[var(--royal-blue)]">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    Network
                  </span>
                  <p className="font-bold text-sm text-[var(--ink)] group-hover:text-[var(--royal-blue)] transition-colors">
                    LinkedIn Profile
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--royal-blue)]" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="paper-card rounded-2xl p-5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] flex items-center justify-center text-[var(--ink)]">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    Open Source
                  </span>
                  <p className="font-bold text-sm text-[var(--ink)] group-hover:text-[var(--royal-blue)] transition-colors">
                    @abhi23gaur07
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--royal-blue)]" />
            </a>

            <div className="paper-card rounded-2xl p-5 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[var(--brass-soft)] border border-[var(--brass)]/30 flex items-center justify-center text-[var(--brass)]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                  Campus
                </span>
                <p className="font-bold text-sm text-[var(--ink)]">Rashtriya Raksha University</p>
                <p className="text-xs text-[var(--ink-muted)]">Gandhinagar, Gujarat, India</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="paper-card rounded-2xl p-6 sm:p-9">
              <h3 className="font-editorial text-3xl font-bold text-[var(--ink)] mb-1">
                Write a note
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] mb-6">
                Project collaborations, embedded/defence tech discussions, or opportunities — every note lands straight in my inbox.
              </p>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-[var(--royal-blue-soft)] border border-[var(--royal-blue)]/30 text-center space-y-3">
                  <div className="w-11 h-11 rounded-full bg-[var(--royal-blue)] text-white dark:text-[#0b0e17] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-editorial text-2xl font-bold text-[var(--ink)]">Letter Prepared!</h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                    Your mail client opened with your message addressed to Abhishek Gaur.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="ink-outline-pill px-5 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Write Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Priya Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--ink-faint)] text-sm focus:outline-none focus:border-[var(--royal-blue)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--ink-faint)] text-sm focus:outline-none focus:border-[var(--royal-blue)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Hardware / IoT / Edge AI Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--ink-faint)] text-sm focus:outline-none focus:border-[var(--royal-blue)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about what you're building..."
                      className="w-full px-4 py-3 rounded-xl bg-[var(--paper-soft)] border border-[var(--line)] text-[var(--ink)] placeholder-[var(--ink-faint)] text-sm focus:outline-none focus:border-[var(--royal-blue)] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="ink-button w-full py-3.5 rounded-full font-mono text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
