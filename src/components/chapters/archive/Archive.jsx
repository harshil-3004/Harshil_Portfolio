import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Disc3, Film } from 'lucide-react';
import personal from '@/data/personal';
import useReducedMotion from '@/hooks/useReducedMotion';
import SectionHeading from '@/components/shared/SectionHeading';
import EditorialCard from './EditorialCard';

gsap.registerPlugin(ScrollTrigger);

export default function Archive() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.from('[data-archive-card]', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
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
      id="archive"
      ref={sectionRef}
      className="film-grain relative z-10 overflow-hidden border-t border-[#c9a26a]/20 bg-gradient-to-b from-[#13100d]/48 via-[#191410]/45 to-[#0f0d0c]/50 px-5 py-24 text-[#f4ede2] md:px-10 md:py-36"
    >
      {/* Warm Born-to-Die amber light leak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,162,106,0.14)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          number="03"
          title="The Archive"
          kicker="Born to Die // Personal Roll"
          subtitle="Beyond the code — cinema, late-night soundtracks, and the visual atmospheres that shape how I design."
          theme="lana"
        />

        {/* Editorial Contact Sheet Spread (Original Darkroom Film Composition) */}
        <div
          data-archive-card
          className="mb-10 grid grid-cols-1 gap-8 border border-[#c9a26a]/25 bg-[#120f0c]/90 p-6 md:p-10 lg:grid-cols-12"
        >
          {/* Analog Film Frame Plate (Editable placeholder for original portrait) */}
          <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden border border-[#c9a26a]/30 bg-gradient-to-br from-[#231b15] via-[#15110e] to-[#0b0908] p-6 lg:col-span-5">
            {/* Film Sprocket Markers */}
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#c9a26a]">
              <span className="inline-flex items-center gap-1.5">
                <Film className="h-3.5 w-3.5" /> ROLL 03 // 35MM
              </span>
              <span>ISO 400</span>
            </div>

            {/* Abstract Analog Light Composition */}
            <div className="relative my-auto flex flex-col items-center justify-center py-6 text-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#c9a26a]/35">
                <div className="h-16 w-16 rounded-full border border-[#f4ede2]/25 bg-[radial-gradient(circle,rgba(201,162,106,0.35),transparent)]" />
                <Disc3 className="absolute h-7 w-7 text-[#c9a26a]/80" />
              </div>
              <p className="mt-5 font-editorial text-xl italic text-[#f4ede2]">
                Personal Portrait Frame
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9c8c78]">
                [ Editable Slot — Add Personal Photography ]
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#c9a26a]/20 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9c8c78]">
              <span>HARSHIL ANTALA</span>
              <span>INDIA</span>
            </div>
          </div>

          {/* Magazine Lead Essay */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c9a26a]">
                EDITORIAL NOTE // INFLUENCES
              </p>
              <h3 className="mt-4 font-editorial text-3xl italic leading-snug text-[#f4ede2] sm:text-4xl md:text-5xl">
                &ldquo;Software remembers the mood it was built in.&rdquo;
              </h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#d8cab8]">
                My taste lives somewhere between Spider-Verse kinetic storytelling, The Weeknd&apos;s stark nocturnal minimalism, Lana Del Rey&apos;s nostalgic 35mm cinema, and the quiet mechanical discipline of luxury engineering. Together they remind me to build products with both backbone and soul.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#c9a26a]/20 pt-6 sm:grid-cols-4">
              {[
                { k: 'CINEMA', v: 'Marvel / Spider-Verse' },
                { k: 'SOUND I', v: 'The Weeknd' },
                { k: 'SOUND II', v: 'Lana Del Rey' },
                { k: 'FORM', v: 'Bugatti Tourbillon' },
              ].map((item) => (
                <div key={item.k}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c9a26a]">
                    {item.k}
                  </p>
                  <p className="mt-1 font-editorial text-lg italic text-[#f4ede2]">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Editorial Influence Plates */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <EditorialCard entry={personal.archiveEntries[0]} className="md:col-span-7" />
          <EditorialCard entry={personal.archiveEntries[1]} className="md:col-span-5" />
          <EditorialCard entry={personal.archiveEntries[2]} className="md:col-span-5" />
          <EditorialCard entry={personal.archiveEntries[3]} className="md:col-span-7" />
        </div>
      </div>
    </section>
  );
}
