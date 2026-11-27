import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { allSkills, skillClusters } from '@/data/skills';
import useReducedMotion from '@/hooks/useReducedMotion';
import SectionHeading from '@/components/shared/SectionHeading';
import SkillConstellation from './SkillConstellation';

gsap.registerPlugin(ScrollTrigger);

export default function Mind() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeCluster, setActiveCluster] = useState('all');
  const [activeSkill, setActiveSkill] = useState(
    allSkills.find((s) => s.id === 'react') || allSkills[0]
  );

  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.from('[data-mind-reveal]', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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
      id="mind"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-t border-white/10 bg-[#060607]/30 px-5 py-24 md:px-10 md:py-36"
    >
      {/* Subtle Starboy dark chrome & crimson horizontal light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-px w-[75%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#dc143c]/50 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          number="02"
          title="The Mind"
          kicker="Starboy // Technical Matrix"
          subtitle="A full-stack engineering toolkit wired together across client architecture, API design, authentication, and persistence."
          theme="starboy"
        />

        {/* Cluster Filter Controls */}
        <div
          data-mind-reveal
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill category filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeCluster === 'all'}
              onClick={() => setActiveCluster('all')}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                activeCluster === 'all'
                  ? 'border-[#dc143c] bg-[#dc143c] text-white'
                  : 'border-white/15 bg-black/40 text-neutral-400 hover:border-white/35 hover:text-white'
              }`}
            >
              All Systems (15)
            </button>
            {skillClusters.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={activeCluster === cluster.id}
                onClick={() => {
                  setActiveCluster(cluster.id);
                  const firstInCluster = allSkills.find((s) => s.clusterId === cluster.id);
                  if (firstInCluster) setActiveSkill(firstInCluster);
                }}
                className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  activeCluster === cluster.id
                    ? 'border-[#dc143c] bg-[#dc143c] text-white'
                    : 'border-white/15 bg-black/40 text-neutral-400 hover:border-white/35 hover:text-white'
                }`}
              >
                {cluster.index} · {cluster.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Constellation + Inspector */}
        <div data-mind-reveal>
          <SkillConstellation
            activeCluster={activeCluster}
            activeSkill={activeSkill}
            onSelectSkill={setActiveSkill}
          />
        </div>

        {/* Complete Flat Index Strip (ensures scannability across all viewports) */}
        <div
          data-mind-reveal
          className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3"
        >
          {skillClusters.map((cluster) => (
            <div key={cluster.id} className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                <span className="text-[#dc143c]">{cluster.index}</span> // {cluster.label}
              </p>
              <p className="text-xs leading-relaxed text-neutral-500">
                {cluster.summary}
              </p>
              <p className="font-mono text-xs text-neutral-300">
                {cluster.items.map((i) => i.name).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
