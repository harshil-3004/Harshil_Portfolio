import { useEffect } from 'react';
import { X, Printer, ExternalLink } from 'lucide-react';
import personal from '@/data/personal';
import projects from '@/data/projects';
import { skillClusters } from '@/data/skills';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Harshil Antala Resume Summary"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/20 bg-[#0d0d0f] p-6 text-white md:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
            CURRICULUM VITAE // LIVE SUMMARY
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200 hover:border-[#dc143c] hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-neutral-300 hover:border-[#dc143c] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div id="printable-resume" className="space-y-7">
          <div className="border-b border-white/10 pb-5">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              {personal.name}
            </h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
              {personal.role} · {personal.location}
            </p>
            <p className="mt-2 font-editorial text-lg italic text-neutral-300">
              {personal.positioning}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-neutral-400">
              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white underline decoration-[#dc143c]"
              >
                github.com/harshil-3004 <ExternalLink className="h-3 w-3" />
              </a>
              <span>{personal.links.email}</span>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              EDUCATION
            </h3>
            <p className="font-display text-base font-semibold">
              {personal.education.degree}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              TECHNICAL SKILLS
            </h3>
            <div className="space-y-2 text-sm text-neutral-300">
              {skillClusters.map((c) => (
                <p key={c.id}>
                  <strong className="text-white">{c.label}:</strong>{' '}
                  {c.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc143c]">
              KEY PROJECTS
            </h3>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id} className="border-l-2 border-[#dc143c]/60 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-white">
                      {p.title} — <span className="font-normal text-neutral-400">{p.subtitle}</span>
                    </h4>
                    <span className="font-mono text-[10px] uppercase text-neutral-500">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                    {p.description}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-neutral-400">
                    Stack: {p.tech.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
