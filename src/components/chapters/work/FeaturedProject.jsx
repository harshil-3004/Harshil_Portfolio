import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import MagneticButton from '@/components/shared/MagneticButton';
import ProjectVisualStage from './ProjectVisualStage';

export default function FeaturedProject({ project }) {
  const isWarm = project.theme === 'architectural';

  return (
    <article
      data-work-item
      className="border border-white/15 bg-[#0b0b0d]/92 p-6 sm:p-10 md:p-14"
    >
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="font-mono text-xs uppercase tracking-[0.22em]"
            style={{ color: project.accentColor }}
          >
            MODEL {project.number}
          </span>
          <span className="text-neutral-600">//</span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
            {project.category}
          </span>
        </div>

        <span
          className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
            isWarm
              ? 'border-[#d4a574]/40 bg-[#d4a574]/10 text-[#d4a574]'
              : 'border-[#dc143c]/40 bg-[#dc143c]/10 text-[#f87171]'
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Product Headline */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h3 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            {project.title}
          </h3>
          <p className="mt-3 font-editorial text-2xl italic text-neutral-300 md:text-3xl">
            {project.tagline}
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm leading-relaxed text-neutral-400 md:text-base">
            {project.longDescription}
          </p>
        </div>
      </div>

      {/* Interactive Product Stage */}
      <div className="mt-10">
        <ProjectVisualStage project={project} />
      </div>

      {/* Capabilities + Engineering Challenge/Solution */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
            IMPLEMENTED CAPABILITIES
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.features.map((feat, i) => (
              <div
                key={feat}
                className="flex items-start gap-3 border border-white/10 bg-white/[0.02] p-3.5"
              >
                <span
                  className="font-mono text-xs"
                  style={{ color: project.accentColor }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs leading-relaxed text-neutral-200 md:text-sm">
                  {feat}
                </span>
              </div>
            ))}
          </div>

          {project.plannedFeatures && (
            <div className="mt-8 border border-dashed border-[#d4a574]/30 bg-[#d4a574]/[0.03] p-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4a574]">
                PLANNED ARCHITECTURE (ROADMAP)
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.plannedFeatures.map((plan) => (
                  <li key={plan} className="font-mono text-xs text-neutral-400">
                    + {plan}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                ENGINEERING CHALLENGE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {project.challenge}
              </p>
            </div>

            <div>
              <p
                className="font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: project.accentColor }}
              >
                ARCHITECTURAL SOLUTION
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                {project.solution}
              </p>
            </div>

            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                STACK SPECIFICATION
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-white/15 bg-black px-2.5 py-1 font-mono text-[11px] text-neutral-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.plannedTech && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    Planned:
                  </span>
                  {project.plannedTech.map((t) => (
                    <span
                      key={t}
                      className="border border-dashed border-[#d4a574]/35 px-2 py-0.5 font-mono text-[10px] text-[#d4a574]/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            {project.live && (
              <MagneticButton
                href={project.live}
                target="_blank"
                variant="primary"
              >
                <Globe className="h-4 w-4" />
                <span>Launch Live App</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            )}

            {project.github ? (
              <MagneticButton
                href={project.github}
                target="_blank"
                variant={project.live ? 'outline' : 'primary'}
              >
                <span>View Repository on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            ) : (
              <span className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-neutral-400">
                <Lock className="h-3.5 w-3.5 text-[#d4a574]" />
                {project.repoNote}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
