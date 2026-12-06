import { lazy, Suspense, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
} from 'lucide-react';
import personal from '@/data/personal';
import useReducedMotion from '@/hooks/useReducedMotion';
import MagneticButton from '@/components/shared/MagneticButton';
import { scrollToTarget } from '@/utils/scroll';

const ResumeModal = lazy(() => import('./ResumeModal'));

gsap.registerPlugin(ScrollTrigger);

function GitHubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [linkedinNotice, setLinkedinNotice] = useState(false);

  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.from('[data-contact-reveal]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personal.links.email}`;
    }
  };

  return (
    <>
      <footer
        id="contact"
        ref={sectionRef}
        className="relative z-10 overflow-hidden border-t border-white/10 bg-[#060606]/36 px-5 pb-12 pt-24 md:px-10 md:pt-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.14)_0%,transparent_72%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div data-contact-reveal className="mb-6">
            <span className="inline-flex items-center gap-2 border border-[#dc143c]/40 bg-[#dc143c]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              CH.05 // FINAL TRANSMISSION
            </span>
          </div>

          <h2
            data-contact-reveal
            className="max-w-5xl font-display text-4xl font-bold leading-[0.94] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            THE NEXT CHAPTER{' '}
            <span className="chrome-gradient block sm:inline">STARTS HERE.</span>
          </h2>

          <p
            data-contact-reveal
            className="mt-6 max-w-xl font-editorial text-2xl italic text-neutral-300 md:text-3xl"
          >
            {personal.positioning} Always open to meaningful products, engineering roles, and creative collaborations.
          </p>

          {/* Contact Grid */}
          <div
            data-contact-reveal
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* Email Card */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#0c0c0e]/92 p-6">
              <div>
                <div className="flex items-center justify-between text-neutral-400">
                  <Mail className="h-5 w-5 text-[#dc143c]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {personal.links.isEmailPlaceholder ? 'Editable Slot' : 'Direct'}
                  </span>
                </div>
                <p className="mt-5 font-display text-lg font-bold text-white">Email</p>
                <p className="mt-1 break-all font-mono text-xs text-neutral-400">
                  {personal.links.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-6 inline-flex items-center justify-between border border-white/15 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200 transition-colors hover:border-[#dc143c] hover:text-white"
              >
                <span>{copied ? 'Copied Address' : 'Copy Email'}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* GitHub Verified Card */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#0c0c0e]/92 p-6">
              <div>
                <div className="flex items-center justify-between text-neutral-400">
                  <GitHubIcon className="h-5 w-5 text-[#dc143c]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                    Verified
                  </span>
                </div>
                <p className="mt-5 font-display text-lg font-bold text-white">GitHub</p>
                <p className="mt-1 font-mono text-xs text-neutral-400">
                  @harshil-3004
                </p>
              </div>
              <MagneticButton
                href={personal.links.github}
                target="_blank"
                variant="outline"
                className="mt-6 w-full justify-between px-3.5 py-2.5"
              >
                <span>Open Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            {/* LinkedIn Card */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#0c0c0e]/92 p-6">
              <div>
                <div className="flex items-center justify-between text-neutral-400">
                  <LinkedInIcon className="h-5 w-5 text-[#dc143c]" />
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {personal.links.linkedin ? 'Live' : 'Pending URL'}
                  </span>
                </div>
                <p className="mt-5 font-display text-lg font-bold text-white">LinkedIn</p>
                <p className="mt-1 font-mono text-xs text-neutral-400">
                  {personal.links.linkedin
                    ? 'Professional Profile'
                    : 'Configure URL in src/data/personal.js'}
                </p>
              </div>
              {personal.links.linkedin ? (
                <MagneticButton
                  href={personal.links.linkedin}
                  target="_blank"
                  variant="outline"
                  className="mt-6 w-full justify-between px-3.5 py-2.5"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              ) : (
                <button
                  type="button"
                  onClick={() => setLinkedinNotice((prev) => !prev)}
                  className="mt-6 inline-flex items-center justify-between border border-dashed border-white/20 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400 transition-colors hover:border-white/40 hover:text-neutral-200"
                >
                  <span>{linkedinNotice ? 'Set in personal.js' : 'Add LinkedIn URL'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              )}
            </div>

            {/* Resume Card */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#0c0c0e]/92 p-6">
              <div>
                <div className="flex items-center justify-between text-neutral-400">
                  <FileText className="h-5 w-5 text-[#dc143c]" />
                  {personal.links.resumeUrl ? (
                    <a
                      href={personal.links.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-neutral-300 transition-colors hover:text-[#dc143c]"
                    >
                      <span>PDF</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                      CV / PDF
                    </span>
                  )}
                </div>
                <p className="mt-5 font-display text-lg font-bold text-white">Resume</p>
                <p className="mt-1 font-mono text-xs text-neutral-400">
                  Interactive CV &amp; PDF
                </p>
              </div>
              <MagneticButton
                onClick={() => setResumeOpen(true)}
                variant="primary"
                className="mt-6 w-full justify-between px-3.5 py-2.5"
              >
                <span>Inspect CV</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Footer Bottom Strip */}
          <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <div className="space-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              <p className="text-neutral-300">
                Designed &amp; Engineered by {personal.name}
              </p>
              <p>React · Three.js · GSAP · Tailwind CSS</p>
            </div>

            <button
              type="button"
              onClick={() => scrollToTarget('#hero')}
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-[#dc143c] hover:text-white"
            >
              <span>Return To Prologue</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
