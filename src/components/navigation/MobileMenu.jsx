import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { CHAPTERS, NAV_LINKS } from '@/utils/constants';
import { scrollToTarget } from '@/utils/scroll';
import personal from '@/data/personal';

export default function MobileMenu({ isOpen, onClose }) {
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

  const handleNavigate = (href) => {
    onClose();
    setTimeout(() => scrollToTarget(href), 140);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#080808]/98 px-6 pb-8 pt-6 backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
          Navigation // Index
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#dc143c] hover:text-[#dc143c]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="my-auto flex flex-col gap-4 py-6" aria-label="Primary mobile">
        {NAV_LINKS.map((link, idx) => {
          const ch = CHAPTERS[idx + 1];
          return (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavigate(link.href)}
              className="group flex items-baseline justify-between border-b border-white/10 pb-3 text-left"
            >
              <span className="font-display text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-[#dc143c]">
                {link.label}
              </span>
              {ch && (
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
                  CH.{ch.number} — {ch.title}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center justify-between border-t border-white/10 pt-5">
        <div>
          <p className="font-display text-sm font-semibold text-white">{personal.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            {personal.role} · {personal.location}
          </p>
        </div>
        <a
          href={personal.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-neutral-200 hover:border-[#dc143c]"
        >
          GitHub <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
