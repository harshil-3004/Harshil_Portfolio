import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import useReducedMotion from '@/hooks/useReducedMotion';
import { EVOLUTION_INTRO } from '@/data/evolution';

gsap.registerPlugin(ScrollTrigger);

export default function EvolutionIntro() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      tl.from('[data-intro-meta]', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      })
        .from(
          '[data-intro-word]',
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: 'expo.out',
            clearProps: 'transform',
          },
          '-=0.4'
        )
        .from(
          '[data-intro-sub]',
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .fromTo(
          '[data-intro-line]',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'expo.inOut',
            transformOrigin: 'left center',
          },
          '-=0.45'
        );
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  );

  const titleWords = 'The Evolution'.split(' ');

  return (
    <header ref={containerRef} className="mb-12 md:mb-16">
      {/* Chapter Badge — matches CH.01, CH.02, CH.04 style */}
      <div data-intro-meta className="mb-5 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 border border-[#c9a26a]/45 bg-[#c9a26a]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a26a]">
          <span className="text-[#c9a26a]">CH.03</span>
          <span className="text-neutral-400">// PERSONAL JOURNEY</span>
        </span>
      </div>

      {/* Chapter Title — matches SectionHeading scale */}
      <h2 className="font-editorial text-4xl font-medium italic leading-[0.95] tracking-normal text-[#f4ede2] sm:text-5xl md:text-6xl lg:text-7xl">
        {titleWords.map((word, idx) => (
          <span
            key={word + idx}
            className="mr-[0.22em] -mb-3 inline-block overflow-hidden pb-3 pr-1 align-bottom"
          >
            <span data-intro-word className="inline-block">
              {word}
            </span>
          </span>
        ))}
      </h2>

      {/* Documentary Hook + Supporting Statement */}
      <div
        data-intro-sub
        className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div className="max-w-2xl">
          <p className="font-editorial text-2xl italic text-[#c9a26a] md:text-3xl">
            {EVOLUTION_INTRO.headline}
          </p>
          <p className="mt-2 text-base leading-relaxed text-neutral-300 md:text-lg">
            {EVOLUTION_INTRO.supporting}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-[2px] w-4 bg-[#2b7de9]" />
            <span className="h-[2px] w-4 bg-[#f4ede2]" />
            <span className="h-[2px] w-4 bg-[#dc143c]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            {EVOLUTION_INTRO.chapterSubtitle}
          </span>
        </div>
      </div>

      {/* Animated Chapter Divider — matches SectionHeading */}
      <div
        data-intro-line
        aria-hidden="true"
        className="mt-7 h-px w-full bg-gradient-to-r from-[#2b7de9]/55 via-[#c9a26a]/65 to-transparent"
      />
    </header>
  );
}
