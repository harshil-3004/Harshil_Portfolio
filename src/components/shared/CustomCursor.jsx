import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced || !isFinePointer) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isExpanded = false;
    let rafId = null;

    const interactiveSelector = 'a, button, [role="button"], [data-cursor="expand"]';

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      const hit = e.target?.closest?.(interactiveSelector);
      isExpanded = Boolean(hit);
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
        isExpanded ? 0.45 : 1
      })`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
        isExpanded ? 1.55 : 1
      })`;
      ring.style.borderColor = isExpanded
        ? 'rgba(220, 20, 60, 0.85)'
        : 'rgba(212, 212, 212, 0.45)';

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, isFinePointer]);

  if (prefersReduced || !isFinePointer) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[95] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--color-starboy-crimson)] transition-transform duration-150 ease-out"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-neutral-300/45 transition-[border-color] duration-200"
      />
    </div>
  );
}
