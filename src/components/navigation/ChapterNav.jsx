import { CHAPTERS } from '@/utils/constants';
import { scrollToTarget } from '@/utils/scroll';

export default function ChapterNav({ activeChapter }) {
  return (
    <aside
      aria-label="Chapter quick navigation"
      className="fixed right-3 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeChapter.id === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToTarget(`#${chapter.id}`)}
            aria-label={`Jump to Chapter ${chapter.number}: ${chapter.title}`}
            className="group relative flex items-center gap-2 py-0.5 focus-visible:outline-none"
          >
            {/* Full title pill on hover */}
            <span className="pointer-events-none translate-x-2 border border-white/10 bg-[#080808]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-200 opacity-0 backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {chapter.number} · {chapter.title}
            </span>

            {/* Compact active chapter code that always fits cleanly in the margin gutter */}
            <span
              className={`font-mono text-[10px] tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-white' : 'text-neutral-600 group-hover:text-neutral-300'
              }`}
            >
              {chapter.number}
            </span>

            <span
              className={`block h-[2px] transition-all duration-200 ${
                isActive
                  ? 'w-5 bg-[#dc143c]'
                  : 'w-2.5 bg-neutral-700 group-hover:w-4 group-hover:bg-neutral-300'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
