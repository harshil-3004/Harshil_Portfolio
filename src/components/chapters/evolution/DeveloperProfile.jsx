import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Aperture, MapPin } from 'lucide-react';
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
            <span>PORTRAIT FRAME // 35MM</span>
            <span className="text-[#c9a26a]">{DEVELOPER_PROFILE.coordinates}</span>
          </div>

          {/* Editable Photography Surface */}
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-gradient-to-br from-[#151311] via-[#0c0c0e] to-[#08080a]">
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
              /* Clean architectural viewfinder fallback — zero fake portrait */
              <div className="relative flex h-full w-full flex-col justify-between p-6">
                {/* Architectural grid overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #f4ede2 1px, transparent 1px), linear-gradient(to bottom, #f4ede2 1px, transparent 1px)',
                    backgroundSize: '42px 42px',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                  <span>OPTICAL CALIBRATION</span>
                  <span>ISO 400</span>
                </div>

                {/* Central Precision Viewfinder Reticle */}
                <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                  <div className="relative flex h-36 w-36 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-[#c9a26a]/30 transition-transform duration-700 group-hover:rotate-45" />
                    <div className="absolute inset-4 rounded-full border border-dashed border-white/20 transition-transform duration-700 group-hover:-rotate-45" />
                    <div className="absolute inset-8 rounded-full border border-[#2b7de9]/40" />
                    <Aperture className="h-7 w-7 text-[#c9a26a] transition-transform duration-500 group-hover:scale-110" />
                  </div>

                  <p className="mt-6 font-editorial text-2xl italic text-[#f4ede2]">
                    Personal Photograph
                  </p>
                  <p className="mt-1.5 max-w-[240px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-neutral-400">
                    Editable Slot — Add your photo path via{' '}
                    <span className="text-[#c9a26a]">portraitUrl</span> in{' '}
                    <span className="text-neutral-200">src/data/personal.js</span>
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                  <span>SUBJECT: {DEVELOPER_PROFILE.name}</span>
                  <span className="text-[#dc143c]">RAW SLOT</span>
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
