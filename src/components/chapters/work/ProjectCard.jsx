import { ArrowUpRight } from 'lucide-react';
import MagneticButton from '@/components/shared/MagneticButton';

export default function ProjectCard({ project }) {
  return (
    <article
      data-work-item
      className="group flex flex-col justify-between border border-white/15 bg-[#0c0c0f]/92 p-7 md:p-9 transition-colors duration-300 hover:border-white/30"
    >
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: project.accentColor }}
          >
            REPO {project.number} // {project.category}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            {project.year}
          </span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-1 font-editorial text-xl italic text-neutral-400">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-neutral-300">
          {project.description}
        </p>

        <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
          {project.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-400"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dc143c]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border border-white/12 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-neutral-300"
            >
              {t}
            </span>
          ))}
        </div>

        {project.github && (
          <MagneticButton
            href={project.github}
            target="_blank"
            variant="outline"
            className="w-full justify-between"
          >
            <span>Inspect GitHub Source</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        )}
      </div>
    </article>
  );
}
