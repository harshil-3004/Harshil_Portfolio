import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PERSONAL_INFLUENCES } from '@/data/evolution';
import useReducedMotion from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function PersonalInfluences() {
  const stripRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced) return;

      gsap.from('[data-influence-item]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: stripRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: stripRef, dependencies: [prefersReduced] }
  );

  return (
    <div ref={stripRef} className="pt-10 md:pt-14">
      {/* Minimal Editorial Strip Header */}
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-white/30" />
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-neutral-300">
            BEYOND THE CODE // PERSONAL INFLUENCES
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          CULTURAL TOUCHSTONES · NOT TECHNICAL SKILLS
        </span>
      </div>

      {/* 4-Column Minimal Editorial Ledger Strip (Hairline Divided, No Cards) */}
      <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {PERSONAL_INFLUENCES.map((item, idx) => (
          <div
            key={item.category}
            data-influence-item
            className={`group relative py-6 transition-colors duration-300 sm:px-6 lg:first:pl-0 lg:last:pr-0 ${
              idx % 2 === 0 ? 'sm:pl-0 lg:pl-6' : 'sm:border-l sm:border-white/10'
            } ${idx < 2 ? 'sm:border-b sm:border-white/10 lg:border-b-0' : ''}`}
          >
            {/* Subtle signature micro-accent */}
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                {item.category}
              </span>
              <span
                aria-hidden="true"
                className="h-[2px] w-4 transition-all duration-300 group-hover:w-10"
                style={{ backgroundColor: item.signatureColor }}
              />
            </div>

            <p className="font-editorial text-2xl italic leading-tight text-[#f4ede2] transition-colors duration-300 group-hover:text-white md:text-[1.7rem]">
              {item.subject}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-neutral-500 transition-colors duration-300 group-hover:text-neutral-400">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
