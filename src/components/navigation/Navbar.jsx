import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '@/utils/constants';
import { scrollToTarget } from '@/utils/scroll';
import Monogram from './Monogram';
import MobileMenu from './MobileMenu';

export default function Navbar({ activeChapter }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[65] transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#080808]/85 py-3 backdrop-blur-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
          <div className="flex items-center gap-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#hero');
              }}
              aria-label="Harshil Antala — Return to top"
              className="group flex items-center gap-3 text-white transition-colors hover:text-[#dc143c]"
            >
              <Monogram className="h-8 w-8" />
            </a>

            <div className="hidden items-center gap-2 border-l border-white/15 pl-4 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#dc143c]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                CH.{activeChapter.number} <span className="text-neutral-600">//</span>{' '}
                <span className="text-neutral-200">{activeChapter.title}</span>
              </span>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isCurrent = `#${activeChapter.id}` === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(link.href);
                  }}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isCurrent ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[1.5px] bg-[#dc143c] transition-[width] duration-200 ${
                      isCurrent ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#dc143c] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
