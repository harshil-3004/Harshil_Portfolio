import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from 'lucide-react';
import personal from '@/data/personal';
import useReducedMotion from '@/hooks/useReducedMotion';
import MagneticButton from '@/components/shared/MagneticButton';
import { scrollToTarget } from '@/utils/scroll';
import HeroVisual from './HeroVisual';
import ScrollIndicator from './ScrollIndicator';

export default function Hero({ introPhase = 'done' }) {
  const sectionRef = useRef(null);
  const earthDockRef = useRef(null);
  const prevPhaseRef = useRef(introPhase);
  const prefersReduced = useReducedMotion();

  const textReady = introPhase === 'docking' || introPhase === 'done';
  const earthActive = introPhase !== 'writing';

  // Animate Hero text & metadata when docking/ready
  useGSAP(
    () => {
      if (prefersReduced) return;
      if (!textReady) {
        gsap.set('[data-hero-reveal]', { y: 24, opacity: 0 });
        return;
      }
      gsap.fromTo(
        '[data-hero-reveal]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced, textReady] }
  );

  // Use explicit GSAP tweens without auto-revert so Earth never freezes mid-flight
  useEffect(() => {
    const dockEl = earthDockRef.current;
    if (!dockEl) return;

    const prevPhase = prevPhaseRef.current;
    prevPhaseRef.current = introPhase;

    if (prefersReduced) {
      gsap.killTweensOf(dockEl);
      gsap.set(dockEl, { clearProps: 'all' });
      return;
    }

    if (introPhase === 'writing') {
      gsap.killTweensOf(dockEl);
      // Keep DOM scale at 1 always so R3F Canvas measures full native dimensions
      gsap.set(dockEl, { clearProps: 'transform' });
      const rect = dockEl.getBoundingClientRect();
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
      gsap.set(dockEl, { x: dx, y: dy, opacity: 0 });
    } else if (introPhase === 'morphing') {
      // Wait until the 3D particle sphere + rings spin into shape before crystallizing real 3D Earth
      gsap.to(dockEl, {
        opacity: 1,
        delay: 1.25,
        duration: 0.75,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    } else if (introPhase === 'docking') {
      gsap.to(dockEl, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'expo.inOut',
        overwrite: 'auto',
      });
    } else if (introPhase === 'done') {
      const finalize = () => {
        gsap.set(dockEl, { clearProps: 'transform,opacity' });
        window.dispatchEvent(new Event('resize'));
      };
      if (prevPhase === 'docking') {
        gsap.to(dockEl, {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.18,
          overwrite: 'auto',
          onComplete: finalize,
        });
      } else {
        gsap.killTweensOf(dockEl);
        gsap.set(dockEl, { clearProps: 'all' });
        window.dispatchEvent(new Event('resize'));
      }
    }
  }, [prefersReduced, introPhase]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#080808]/28 px-5 pb-6 pt-24 md:px-10 md:pb-8 md:pt-32"
    >
      {/* Controlled crimson radial backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.16)_0%,rgba(220,20,60,0)_72%)] blur-2xl md:h-[560px] md:w-[560px]"
      />

      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Top technical metadata strip */}
      <div
        data-hero-reveal
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500"
      >
        <span>{personal.role} // {personal.location}</span>
        <span className="hidden text-neutral-400 sm:inline">
          {personal.education.degree}
        </span>
        <span className="text-[#dc143c]">EDITION 01 — WORLD BUILDING</span>
      </div>

      {/* Main Stage (no z-index on grid wrapper so Earth dock floats above IntroOverlay during morph) */}
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 py-4 md:gap-8 md:py-8 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 xl:col-span-7">
          <p
            data-hero-reveal
            className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-[#dc143c]"
          >
            {personal.name}
          </p>

          <h1
            data-hero-reveal
            className="font-display text-[clamp(2.6rem,7vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[var(--color-white)]"
          >
            <span className="sr-only">
              Harshil Antala — MERN Stack and Full Stack Developer Portfolio:{' '}
            </span>
            <span className="block chrome-gradient">{personal.heroHeadline}</span>
            <span className="mt-1 block text-white">
              I BUILD{' '}
              <span className="text-[#dc143c] underline decoration-[#dc143c]/35 decoration-2 underline-offset-8">
                WORLDS.
              </span>
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-7 max-w-xl text-base leading-relaxed text-neutral-300 md:text-lg"
          >
            {personal.supportingText}
          </p>

          <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={() => scrollToTarget('#work')}
            >
              <span>Explore The Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              variant="outline"
              onClick={() => scrollToTarget('#origin')}
            >
              <span>Begin Chapter 01</span>
            </MagneticButton>
          </div>
        </div>

        {/* 3D Earth Dock Slot — centered inside brackets, elevates above intro during morph */}
        <div
          className={`relative flex items-center justify-center lg:col-span-6 lg:justify-center xl:col-span-5 xl:pr-8 ${
            introPhase !== 'done' ? 'z-[96]' : 'z-10'
          }`}
        >
          <div
            ref={earthDockRef}
            className="flex w-full items-center justify-center will-change-[transform,opacity]"
          >
            <HeroVisual active={earthActive} introPhase={introPhase} />
          </div>
        </div>
      </div>

      {/* Bottom strip & Scroll indicator */}
      <div
        data-hero-reveal
        className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between border-t border-white/10 pt-5"
      >
        <div className="hidden space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:block">
          <p>REACT · NODE.JS · EXPRESS · MONGODB</p>
          <p className="text-neutral-600">FOUR CHAPTER ARCHITECTURE</p>
        </div>

        <div className="mx-auto sm:mx-0">
          <ScrollIndicator />
        </div>

        <div className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:block">
          <p>00 // PROLOGUE</p>
          <p className="text-neutral-600">NEXT: THE ORIGIN</p>
        </div>
      </div>
    </section>
  );
}
