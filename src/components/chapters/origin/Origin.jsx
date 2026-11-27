import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { GraduationCap, MapPin, Sparkles, Terminal } from 'lucide-react';
import personal from '@/data/personal';
import useReducedMotion from '@/hooks/useReducedMotion';
import SectionHeading from '@/components/shared/SectionHeading';
import ComicPanel from './ComicPanel';

gsap.registerPlugin(ScrollTrigger);

export default function Origin() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [lens, setLens] = useState('craft');

  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.from('[data-origin-panel]', {
        y: 42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-[#0c0c0e]/32 px-5 py-24 md:px-10 md:py-36"
    >
      {/* Subtle Spider-Verse offset grid & halftone accent */}
      <div
        aria-hidden="true"
        className="halftone-dots pointer-events-none absolute right-0 top-0 h-80 w-80 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(29,53,87,0.26)_0%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          number="01"
          title="The Origin"
          kicker="Spider-Verse // Editorial Frame"
          subtitle="Asymmetrical roots: computer science discipline combined with an instinct for narrative interfaces."
          theme="spiderverse"
        />

        {/* Asymmetrical Comic-Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Panel 1: Introduction */}
          <ComicPanel
            variant="dark"
            kicker={personal.originPanels[0].kicker}
            note={personal.originPanels[0].note}
            halftone
            tilt="md:-rotate-[0.6deg]"
            className="md:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              <span
                className="rgb-split cursor-default text-white"
                data-text="Harshil Antala"
              >
                Harshil Antala
              </span>{' '}
              <span className="text-[#e63946]">—</span> {personal.role}
            </h3>

            <p className="mt-5 font-editorial text-xl leading-relaxed text-neutral-200 md:text-2xl">
              {personal.originPanels[0].body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
              <span className="inline-flex items-center gap-2 text-neutral-200">
                <MapPin className="h-3.5 w-3.5 text-[#e63946]" />
                {personal.location}
              </span>
              <span className="text-neutral-600">/</span>
              <span className="inline-flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[#e63946]" />
                MERN &amp; React Native
              </span>
            </div>
          </ComicPanel>

          {/* Panel 2: Education Contrast Plate */}
          <ComicPanel
            variant="light"
            kicker="CREDENTIAL // ACADEMIC"
            note="CSE"
            halftone
            tilt="md:rotate-[0.8deg]"
            className="flex flex-col justify-between md:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[#111111] bg-[#e63946] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-[#111111] md:text-3xl">
                {personal.education.degree}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">
                Formal grounding in algorithms, data structures, databases, and full-stack software engineering — paired with hands-on product building beyond coursework.
              </p>
            </div>

            <div className="mt-8 border-t border-[#111111]/15 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-700">
              {personal.education.statusLabel}
            </div>
          </ComicPanel>

          {/* Panel 3: Developer Journey */}
          <ComicPanel
            variant="indigo"
            kicker={personal.originPanels[1].kicker}
            note="STACK"
            tilt="md:rotate-[0.45deg]"
            className="md:col-span-5"
          >
            <h3 className="font-display text-xl font-bold text-white md:text-2xl">
              {personal.originPanels[1].title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 md:text-base">
              {personal.originPanels[1].body}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['React', 'Node.js', 'Express.js', 'MongoDB'].map((item) => (
                <span
                  key={item}
                  className="border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </ComicPanel>

          {/* Panel 4: Interactive Dual-Lens Philosophy */}
          <ComicPanel
            variant="accent"
            kicker={personal.originPanels[2].kicker}
            note="DUAL LENS"
            halftone
            tilt="md:-rotate-[0.45deg]"
            className="flex flex-col justify-between md:col-span-7"
          >
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#e63946]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {personal.positioning}
                </span>

                <div
                  role="tablist"
                  aria-label="Perspective switcher"
                  className="inline-flex border border-white/15 bg-black/50 p-0.5"
                >
                  {[
                    { id: 'craft', label: 'Creator Instinct' },
                    { id: 'engineering', label: 'Developer Rigor' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={lens === tab.id}
                      onClick={() => setLens(tab.id)}
                      className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        lens === tab.id
                          ? 'bg-[#e63946] text-white'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {lens === 'craft' ? (
                <blockquote className="font-editorial text-2xl italic leading-snug text-white md:text-3xl">
                  &ldquo;{personal.originPanels[2].body}&rdquo;
                </blockquote>
              ) : (
                <p className="text-base leading-relaxed text-neutral-200 md:text-lg">
                  From MongoDB schemas and JWT-protected Express APIs to smooth client interfaces in React and Expo, every creative flourish stands on clean state architecture and reliable fundamentals.
                </p>
              )}
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              <span>FRAME // 01-ORIGIN</span>
              <span className="text-[#e63946]">NEXT: THE MIND</span>
            </div>
          </ComicPanel>
        </div>
      </div>
    </section>
  );
}
