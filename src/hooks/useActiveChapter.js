import { useEffect, useState } from 'react';
import { CHAPTERS } from '@/utils/constants';

export default function useActiveChapter() {
  const [activeChapter, setActiveChapter] = useState(CHAPTERS[0]);

  useEffect(() => {
    let rafId = null;

    const updateActive = () => {
      rafId = null;
      const focalY = window.innerHeight * 0.36;
      let matched = CHAPTERS[0];

      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY && rect.bottom > focalY) {
          matched = chapter;
          break;
        }
        if (rect.top <= focalY) {
          matched = chapter;
        }
      }

      setActiveChapter((prev) => (prev.id === matched.id ? prev : matched));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return activeChapter;
}
