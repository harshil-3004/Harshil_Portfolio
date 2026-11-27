import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import projects from '@/data/projects';
import useReducedMotion from '@/hooks/useReducedMotion';
import SectionHeading from '@/components/shared/SectionHeading';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

export default function Work() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const featuredProjects = projects.filter((p) => p.featured);
  const secondaryProjects = projects.filter((p) => !p.featured);

  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.from('[data-work-item]', {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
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
      id="work"
      ref={sectionRef}
      className="relative z-10 border-t border-white/10 bg-[#080809]/34 px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          number="04"
          title="The Work"
          kicker="Bugatti Precision // Product Unveiling"
          subtitle="Verified engineering projects and architectural showcases built with React, React Native, Node.js, Express.js, and MongoDB."
          theme="bugatti"
        />

        {/* Featured Product Showcases */}
        <div className="space-y-14 md:space-y-20">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>

        {/* Additional Verified GitHub Repositories */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-neutral-400">
              ADDITIONAL VERIFIED REPOSITORIES // GITHUB
            </h3>
            <span className="font-mono text-[11px] text-neutral-500">
              github.com/harshil-3004
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {secondaryProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
