import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PHILOSOPHY_DATA } from '@/data/evolution';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const spotlightRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');

  useGSAP(
    () => {
      if (prefersReduced) return;

      gsap.from('[data-phil-word]', {
        yPercent: 115,
        rotateX: -18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.045,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-phil-sub]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.to('[data-phil-depth]', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handlePointerMove = (e) => {
    if (prefersReduced || !isFinePointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
    }
    if (statementRef.current) {
      statementRef.current.style.transform = `perspective(1200px) rotateY(${nx * 2.5}deg) rotateX(${-ny * 2}deg) skewX(${nx * -0.9}deg)`;
    }
  };

  const handlePointerLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
    if (statementRef.current) {
      statementRef.current.style.transform =
        'perspective(1200px) rotateY(0deg) rotateX(0deg) skewX(0deg)';
    }
  };

  const words = PHILOSOPHY_DATA.statement.split(' ');
  const highlightStart = words.length - 2; // "thoughtfully engineered."

  return (
    <div
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-t border-white/10 py-20 md:py-32"
    >
      {/* Interactive Cursor Depth Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(201,162,106,0.12)_0%,rgba(43,125,233,0.06)_42%,transparent_72%)] opacity-0 blur-2xl transition-opacity duration-500"
      />

      {/* Parallax Architectural Background Watermark */}
      <div
        aria-hidden="true"
        data-phil-depth
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[clamp(4rem,15vw,13rem)] font-bold uppercase leading-none tracking-[-0.04em] text-white/[0.02]"
      >
        ENGINEERED
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center md:text-left">
        {/* Kicker */}
        <div className="mb-8 flex items-center justify-center gap-3 md:justify-start">
          <span className="h-px w-8 bg-[#c9a26a]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c9a26a]">
            {PHILOSOPHY_DATA.kicker}
          </span>
          <span className="h-px w-8 bg-[#c9a26a] md:hidden" />
        </div>

        {/* Typography-Driven Statement */}
        <blockquote
          ref={statementRef}
          className="font-editorial text-[clamp(2.25rem,5.4vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#f4ede2] transition-transform duration-300 ease-out will-change-transform"
        >
          &ldquo;
          {words.map((word, idx) => {
            const isEmphasized = idx >= highlightStart;
            const isLast = idx === words.length - 1;
            return (
              <span
                key={word + idx}
                className={`${
                  isLast ? 'mr-0' : 'mr-[0.24em]'
                } -mb-3 inline-block overflow-hidden pb-3 pr-1 align-bottom`}
              >
                <span
                  data-phil-word
                  className={`inline-block ${
                    isEmphasized
                      ? 'italic text-[#c9a26a] underline decoration-[#dc143c]/50 decoration-1 underline-offset-8'
                      : ''
                  }`}
                >
                  {word}
                </span>
              </span>
            );
          })}
          &rdquo;
        </blockquote>

        {/* Supporting Editorial Copy */}
        <div
          data-phil-sub
          className="mt-10 grid grid-cols-1 items-center gap-6 border-t border-white/10 pt-8 md:mt-14 md:grid-cols-12"
        >
          <p className="mx-auto max-w-xl text-base leading-relaxed text-neutral-300 md:col-span-8 md:mx-0 md:max-w-none md:text-xl">
            {PHILOSOPHY_DATA.supporting}
          </p>

          <div className="flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 md:col-span-4 md:justify-end">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dc143c]" />
            <span>FORM MEETS PRECISION</span>
          </div>
        </div>
      </div>
    </div>
  );
}
