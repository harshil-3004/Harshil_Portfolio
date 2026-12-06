import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const updateBar = () => {
      rafId = null;
      if (!barRef.current) return;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateBar);
    };

    const onResize = () => {
      docHeight = document.documentElement.scrollHeight - window.innerHeight;
      onScroll();
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            docHeight = document.documentElement.scrollHeight - window.innerHeight;
          })
        : null;
    ro?.observe(document.body);

    updateBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-white/5"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#d4d4d4] via-[#dc143c] to-[#dc143c] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
