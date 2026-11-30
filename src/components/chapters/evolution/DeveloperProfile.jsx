import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MapPin } from 'lucide-react';
import personal from '@/data/personal';
import { DEVELOPER_PROFILE } from '@/data/evolution';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function DeveloperProfile() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');

  useGSAP(
    () => {
      if (prefersReduced) return;

      gsap.from('[data-profile-reveal]', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handleFrameMove = (e) => {
    if (prefersReduced || !isFinePointer || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(1000px) rotateY(${nx * 8}deg) rotateX(${-ny * 8}deg)`;
  };

  const handleFrameLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <div
      ref={sectionRef}
      className="relative grid grid-cols-1 items-start gap-12 py-14 md:py-24 lg:grid-cols-12 lg:gap-14"
    >
      {/* Left Asymmetrical Editorial Identity */}
      <div className="lg:col-span-7">
        <div data-profile-reveal className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-[#c9a26a]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c9a26a]">
            ACT I // THE PERSON BEHIND THE CODE
          </span>
        </div>

        <div data-profile-reveal>
          <h3 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4ede2] sm:text-6xl md:text-7xl">
            {DEVELOPER_PROFILE.name}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#dc143c]">
              {DEVELOPER_PROFILE.role}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-[#2b7de9]" />
              {DEVELOPER_PROFILE.location}
            </span>
          </div>
        </div>

        {/* Verified Bio Copy */}
        <div data-profile-reveal className="mt-9 space-y-5 border-l border-[#c9a26a]/30 pl-6 md:pl-8">
          <p className="font-editorial text-2xl leading-relaxed text-[#f4ede2] md:text-3xl">
            {DEVELOPER_PROFILE.paragraphs[0]}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-300 md:text-base">
            {DEVELOPER_PROFILE.paragraphs[1]}
          </p>
        </div>

        {/* Technical Annotations & Editorial Metadata */}
        <div
          data-profile-reveal
          className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          {DEVELOPER_PROFILE.annotations.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                {item.label}
              </p>
              <p className="font-display text-sm font-medium leading-snug text-[#f4ede2]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Asymmetrical Dedicated Personal Photography Slot (3D optical tilt) */}
      <div data-profile-reveal className="lg:col-span-5 lg:pt-4">
        <div
          ref={frameRef}
          onPointerMove={handleFrameMove}
          onPointerLeave={handleFrameLeave}
          data-cursor="expand"
          className="group relative border border-white/15 bg-[#0b0b0e] p-4 transition-transform duration-300 ease-out will-change-transform"
        >
          {/* Precision corner calibration marks */}
          <span className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l border-t border-[#c9a26a]" />
          <span className="pointer-events-none absolute -right-px -top-px h-4 w-4 border-r border-t border-[#2b7de9]" />
          <span className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b border-l border-white/40" />
          <span className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#dc143c]" />

          {/* Top frame telemetry strip */}
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <span>
              {personal.portraitUrl ? 'PORTRAIT FRAME // 35MM' : 'IDENTITY DOSSIER // H.A'}
            </span>
            <span className="text-[#c9a26a]">{DEVELOPER_PROFILE.coordinates}</span>
          </div>

          {/* Photography Slot (set personal.portraitUrl in src/data/personal.js to swap in your photo anytime) */}
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-gradient-to-br from-[#141210] via-[#0b0b0e] to-[#070709]">
            {personal.portraitUrl ? (
              <>
                <img
                  src={personal.portraitUrl}
                  alt={DEVELOPER_PROFILE.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[15%] contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080a]/75 via-transparent to-transparent"
                />
              </>
            ) : (
              /* Intentional Kinetic Monogram & Engineering Dossier Plate */
              <div className="relative flex h-full w-full flex-col justify-between p-6">
                {/* Architectural grid overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.055]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #f4ede2 1px, transparent 1px), linear-gradient(to bottom, #f4ede2 1px, transparent 1px)',
                    backgroundSize: '42px 42px',
                  }}
                />

                {/* Soft radial ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,106,0.14)_0%,rgba(43,125,233,0.06)_48%,transparent_72%)] blur-xl"
                />

                {/* Top plate coordinates */}
                <div className="relative z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                  <span>EDITION 03 // PROFILE</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ACTIVE
                  </span>
                </div>

                {/* Central Precision Orbital Monogram Emblem */}
                <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                  <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                    {/* Outer calibrated ring */}
                    <div className="absolute inset-0 rounded-full border border-[#c9a26a]/30 transition-transform duration-700 ease-out group-hover:rotate-45">
                      <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-[#c9a26a]" />
                      <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-[#2b7de9]" />
                    </div>

                    {/* Dashed precision middle ring */}
                    <div className="absolute inset-4 rounded-full border border-dashed border-white/20 transition-transform duration-700 ease-out group-hover:-rotate-45" />

                    {/* Inner M-blue & crimson accent ring */}
                    <div className="absolute inset-8 rounded-full border border-[#2b7de9]/40 transition-transform duration-500 group-hover:scale-105" />

                    {/* Center Architectural Monogram */}
                    <div className="relative flex flex-col items-center justify-center">
                      <span className="font-display text-3xl font-bold tracking-[0.12em] text-[#f4ede2] sm:text-4xl">
                        H<span className="text-[#dc143c]">/</span>A
                      </span>
                      <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.3em] text-[#c9a26a]">
                        2022–2026
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 max-w-[260px] font-editorial text-xl italic leading-snug text-[#f4ede2] sm:text-2xl">
                    &ldquo;{personal.positioning}&rdquo;
                  </p>
                </div>

                {/* Bottom Calibrated Spec Ledger */}
                <div className="relative z-10 space-y-2.5 border-t border-white/10 pt-3.5">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                    <span className="text-neutral-500">DEGREE</span>
                    <span className="text-neutral-200">B.TECH CSE · SAL INSTITUTE</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                    <span className="text-neutral-500">DISCIPLINE</span>
                    <span className="text-[#c9a26a]">MERN · AI · ARCHITECTURE</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500">
                    <span>{DEVELOPER_PROFILE.name}</span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-[2px] w-3 bg-[#2b7de9]" />
                      <span className="h-[2px] w-3 bg-[#f4ede2]" />
                      <span className="h-[2px] w-3 bg-[#dc143c]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Architectural Metadata Strip */}
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            <span>ENGINEER // CREATOR</span>
            <span>{DEVELOPER_PROFILE.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
