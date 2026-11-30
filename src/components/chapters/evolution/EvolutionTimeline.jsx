import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EVOLUTION_MILESTONES } from '@/data/evolution';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';
import EvolutionCoreStage from './EvolutionCoreStage';

gsap.registerPlugin(ScrollTrigger);

function MilestoneDetailVisual({ milestone }) {
  return (
    <div className="mt-6 space-y-4">
      {/* Highlights List */}
      {milestone.telemetry?.highlights && (
        <ul className="space-y-2 border-t border-white/10 pt-4">
          {milestone.telemetry.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-300 md:text-sm"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0"
                style={{ backgroundColor: milestone.accent }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Professional Experience Tech Stack */}
      {milestone.telemetry?.tags && (
        <div className="border-t border-white/10 pt-4">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            APPLIED TECHNOLOGIES &amp; CONCEPTS
          </p>
          <div className="flex flex-wrap gap-1.5">
            {milestone.telemetry.tags.map((tag) => (
              <span
                key={tag}
                className="border border-white/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#f4ede2]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Real Products Split Spec (Fyno & Dwellio) */}
      {milestone.products && (
        <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
          {milestone.products.map((prod, idx) => (
            <div
              key={prod.name}
              className="border border-white/12 bg-black/50 p-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#c9a26a]">0{idx + 1} // PRODUCT</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#dc143c]" />
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-[#f4ede2]">
                {prod.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                {prod.role}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Forward Trajectory Vectors */}
      {milestone.telemetry?.vectors && (
        <div className="grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
          {milestone.telemetry.vectors.map((vec, i) => (
            <div
              key={vec}
              className="flex items-center gap-2.5 border border-[#2b7de9]/25 bg-[#2b7de9]/[0.05] px-3 py-2"
            >
              <span className="font-mono text-[10px] text-[#2b7de9]">
                0{i + 1}
              </span>
              <span className="font-mono text-[11px] text-[#f4ede2]">{vec}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function EvolutionTimeline() {
  const desktopTrackRef = useRef(null);
  const mobileWrapRef = useRef(null);
  const progressBarRef = useRef(null);
  const percentReadoutRef = useRef(null);

  const progressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const mobileFinalProgressRef = useRef(1);
  const mobileFinalIndexRef = useRef(EVOLUTION_MILESTONES.length - 1);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isFinePointer = useMediaQuery('(pointer: fine)');

  // Sync ref with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Subtle pointer coordinates for 3D mechanical core parallax
  useEffect(() => {
    if (prefersReduced || !isFinePointer) return undefined;
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced, isFinePointer]);

  // Desktop scroll-driven timeline progress
  useGSAP(
    () => {
      if (prefersReduced || !isDesktop || !desktopTrackRef.current) return undefined;

      const trigger = ScrollTrigger.create({
        trigger: desktopTrackRef.current,
        start: 'top top+=68',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
          }
          if (percentReadoutRef.current) {
            percentReadoutRef.current.textContent = `${String(
              Math.round(p * 100)
            ).padStart(2, '0')}%`;
          }

          const nextIdx = Math.min(
            EVOLUTION_MILESTONES.length - 1,
            Math.floor(p * EVOLUTION_MILESTONES.length * 0.999)
          );
          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            setActiveIndex(nextIdx);
          }
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: desktopTrackRef, dependencies: [prefersReduced, isDesktop] }
  );

  // Mobile vertical spatial journey scroll reveals
  useGSAP(
    () => {
      if (prefersReduced || isDesktop || !mobileWrapRef.current) return undefined;

      gsap.fromTo(
        '[data-mobile-spine]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: mobileWrapRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      const cards = gsap.utils.toArray('[data-mobile-milestone]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });

      return undefined;
    },
    { scope: mobileWrapRef, dependencies: [prefersReduced, isDesktop] }
  );

  // Jump cleanly to any milestone station on click
  const jumpToMilestone = (idx) => {
    const clampedIdx = Math.max(0, Math.min(EVOLUTION_MILESTONES.length - 1, idx));

    if (prefersReduced || !isDesktop || !desktopTrackRef.current) {
      setActiveIndex(clampedIdx);
      const p = clampedIdx / (EVOLUTION_MILESTONES.length - 1);
      progressRef.current = p;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
      }
      if (percentReadoutRef.current) {
        percentReadoutRef.current.textContent = `${String(
          Math.round(p * 100)
        ).padStart(2, '0')}%`;
      }
      return;
    }

    const track = desktopTrackRef.current;
    const rect = track.getBoundingClientRect();
    const startScrollY = window.scrollY + rect.top - 68;
    const endScrollY = window.scrollY + rect.bottom - window.innerHeight;
    const span = endScrollY - startScrollY;

    if (span <= 0) {
      setActiveIndex(clampedIdx);
      return;
    }

    const targetProgress =
      clampedIdx === 0
        ? 0.0
        : clampedIdx === EVOLUTION_MILESTONES.length - 1
          ? 1.0
          : (clampedIdx + 0.45) / EVOLUTION_MILESTONES.length;

    const targetY = startScrollY + targetProgress * span;

    if (window.__haLenis) {
      window.__haLenis.scrollTo(targetY, { duration: 0.95 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeMilestone = EVOLUTION_MILESTONES[activeIndex];

  return (
    <div className="relative py-10 md:py-16">
      {/* Act II Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-px w-8 bg-[#2b7de9]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#2b7de9]">
              ACT II // THE EVOLUTION
            </span>
          </div>
          <h3 className="font-display text-3xl font-bold tracking-tight text-[#f4ede2] sm:text-4xl md:text-5xl">
            Scroll-Driven Journey
          </h3>
        </div>
        <p className="max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-neutral-400">
          FROM 2022 COMPUTER SCIENCE FOUNDATIONS TO FULL-STACK PRODUCT ENGINEERING
        </p>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          DESKTOP CINEMATIC STICKY STAGE (lg+)
         ════════════════════════════════════════════════════════════════ */}
      <div
        ref={desktopTrackRef}
        className={`relative hidden lg:block ${
          prefersReduced ? 'h-auto' : 'min-h-[285vh]'
        }`}
      >
        <div className="lg:sticky lg:top-[72px] lg:flex lg:h-[calc(100vh-5.25rem)] lg:min-h-[520px] lg:max-h-[780px] lg:flex-col lg:justify-between border border-white/15 bg-[#09090c]/88 p-6 backdrop-blur-sm xl:p-9">
          {/* Top Precision Horizontal Timeline Rail */}
          <div>
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span>CHRONOLOGY TELEMETRY // 2022 — NEXT</span>
              <div className="flex items-center gap-4">
                <span className="text-neutral-500">
                  MILESTONE {activeMilestone.index} / 0{EVOLUTION_MILESTONES.length}
                </span>
                <span ref={percentReadoutRef} className="text-[#c9a26a]">
                  00%
                </span>
              </div>
            </div>

            {/* Animated Connecting Rail */}
            <div className="relative mb-3 h-[2px] w-full bg-white/10">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-[#c9a26a] via-[#2b7de9] to-[#dc143c]"
                style={{ transform: 'scaleX(0.02)' }}
              />
            </div>

            {/* Clickable Stage Index Markers */}
            <div
              role="tablist"
              aria-label="Evolution milestones"
              className="grid grid-cols-6 gap-2"
            >
              {EVOLUTION_MILESTONES.map((m, idx) => {
                const isCurrent = idx === activeIndex;
                const isPassed = idx < activeIndex;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => jumpToMilestone(idx)}
                    className={`group border-t pt-2.5 text-left transition-colors ${
                      isCurrent
                        ? 'border-[#c9a26a] text-[#f4ede2]'
                        : isPassed
                          ? 'border-white/35 text-neutral-300 hover:text-white'
                          : 'border-white/10 text-neutral-500 hover:border-white/30 hover:text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                      <span
                        style={{
                          color: isCurrent ? m.accent : undefined,
                        }}
                      >
                        {m.index}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-transform ${
                          isCurrent ? 'scale-125' : 'scale-100 opacity-40'
                        }`}
                        style={{
                          backgroundColor: isCurrent ? m.accent : '#737373',
                        }}
                      />
                    </div>
                    <p className="mt-1 truncate font-display text-xs font-semibold tracking-tight">
                      {m.shortLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Documentary Composition: Narrative Left + 3D Mechanical Core Right */}
          <div className="my-auto grid grid-cols-12 items-center gap-8 py-4">
            {/* Left Milestone Story & Composition */}
            <div
              key={activeMilestone.id}
              className="col-span-6 flex flex-col justify-center pr-2 animate-[fadeSlide_0.4s_ease-out]"
            >
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-2 w-2"
                  style={{ backgroundColor: activeMilestone.accent }}
                />
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.24em]"
                  style={{ color: activeMilestone.accent }}
                >
                  {activeMilestone.phaseTag}
                </span>
              </div>

              {/* Oversized Year + Title */}
              <div className="mt-3">
                <p className="font-display text-5xl font-bold leading-none tracking-[-0.03em] text-[#f4ede2] xl:text-6xl">
                  {activeMilestone.year}
                </p>
                <h4 className="mt-2 font-editorial text-3xl italic tracking-wide text-[#c9a26a] xl:text-4xl">
                  {activeMilestone.title}
                </h4>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-200 xl:text-base">
                {activeMilestone.summary}
              </p>

              {/* Milestone-specific architectural composition */}
              <MilestoneDetailVisual milestone={activeMilestone} />
            </div>

            {/* Right Spatial 3D Mechanical Core */}
            <div className="relative col-span-6 h-[310px] border border-white/10 bg-gradient-to-br from-[#101014] via-[#09090b] to-[#060608] xl:h-[385px]">
              {/* Corner Calibration Crosshairs */}
              <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-[#c9a26a]/60" />
              <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-[#2b7de9]/60" />
              <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-white/25" />
              <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-[#dc143c]/60" />

              {/* Top Telemetry Overlay */}
              <div className="pointer-events-none absolute left-4 right-4 top-3 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <span>CORE // {activeMilestone.telemetry?.code}</span>
                <span className="text-neutral-400">
                  {activeMilestone.telemetry?.state}
                </span>
              </div>

              {isDesktop && (
                <EvolutionCoreStage
                  activeIndex={activeIndex}
                  activeMilestone={activeMilestone}
                  progressRef={progressRef}
                  activeIndexRef={activeIndexRef}
                  pointerRef={pointerRef}
                />
              )}

              {/* Bottom Telemetry Overlay */}
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <span>{activeMilestone.telemetry?.buildState}</span>
                <span style={{ color: activeMilestone.accent }}>
                  {activeMilestone.telemetry?.focus}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Controls Strip */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              {prefersReduced
                ? 'SELECT A MILESTONE TO INSPECT'
                : 'SCROLL TO PROGRESS // OR CLICK ANY STAGE'}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => jumpToMilestone(activeIndex - 1)}
                aria-label="Previous milestone"
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-neutral-300 transition-colors hover:border-[#c9a26a] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={activeIndex === EVOLUTION_MILESTONES.length - 1}
                onClick={() => jumpToMilestone(activeIndex + 1)}
                aria-label="Next milestone"
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-neutral-300 transition-colors hover:border-[#c9a26a] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          MOBILE / TABLET SPATIAL VERTICAL JOURNEY (< lg)
         ════════════════════════════════════════════════════════════════ */}
      <div ref={mobileWrapRef} className="relative lg:hidden">
        {/* Final Evolved 3D Visual Header Emblem (Centered inside box) */}
        <div className="relative mb-8 border border-white/15 bg-gradient-to-br from-[#101014] via-[#09090b] to-[#060608] p-4">
          <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-[#c9a26a]/60" />
          <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-[#2b7de9]/60" />
          <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-white/25" />
          <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-[#dc143c]/60" />

          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <span>EVOLUTION CORE // EVOLVED</span>
            <span className="text-[#2b7de9]">2022 → NEXT</span>
          </div>
          <div className="flex h-72 w-full items-center justify-center sm:h-80">
            {!isDesktop && (
              <EvolutionCoreStage
                activeIndex={EVOLUTION_MILESTONES.length - 1}
                activeMilestone={EVOLUTION_MILESTONES[EVOLUTION_MILESTONES.length - 1]}
                progressRef={mobileFinalProgressRef}
                activeIndexRef={mobileFinalIndexRef}
                pointerRef={pointerRef}
              />
            )}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            <span>PRECISION ENGINE</span>
            <span className="text-[#c9a26a]">STAGE 06 // COMPLETE</span>
          </div>
        </div>

        {/* Vertical Spatial Milestones with Animated Connecting Spine */}
        <div className="relative pl-7 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/10 sm:left-3"
          />
          <div
            data-mobile-spine
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#c9a26a] via-[#2b7de9] to-[#dc143c] sm:left-3"
          />

          <div className="space-y-8">
            {EVOLUTION_MILESTONES.map((milestone) => (
              <article
                key={milestone.id}
                data-mobile-milestone
                className="relative border border-white/15 bg-[#0a0a0d]/92 p-5 sm:p-6"
              >
                {/* Node Indicator on Spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 h-2.5 w-2.5 border border-[#080808] sm:-left-[29px]"
                  style={{ backgroundColor: milestone.accent }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: milestone.accent }}
                  >
                    {milestone.phaseTag}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                    {milestone.telemetry?.code}
                  </span>
                </div>

                <p className="mt-4 font-display text-3xl font-bold leading-none tracking-tight text-[#f4ede2] sm:text-4xl">
                  {milestone.year}
                </p>
                <h4 className="mt-1.5 font-editorial text-2xl italic text-[#c9a26a]">
                  {milestone.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {milestone.summary}
                </p>

                <MilestoneDetailVisual milestone={milestone} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
