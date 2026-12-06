import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';
import { supportsWebGL } from '@/utils/webgl';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CSSOrbitalFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80">
        {/* Ambient crimson halo */}
        <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.22)_0%,transparent_70%)] blur-xl" />

        {/* Ring 1 */}
        <div className="orbit-slow absolute inset-0 rounded-full border border-neutral-300/45 shadow-[0_0_24px_rgba(255,255,255,0.06)]" />

        {/* Ring 2 */}
        <div className="orbit-counter absolute inset-5 rounded-full border border-[#dc143c]/55" />

        {/* Ring 3 (wide gap around Earth) */}
        <div className="absolute inset-10 rounded-full border border-white/20" />

        {/* Pure CSS 3D-shaded obsidian & crimson sphere fallback (no flat 2D image flash) */}
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-[#dc143c]/60 bg-[radial-gradient(circle_at_32%_28%,#4c0a1a_0%,#18050b_52%,#050306_100%)] shadow-[0_0_28px_rgba(220,20,60,0.28),inset_-10px_-10px_20px_rgba(0,0,0,0.85)] sm:h-28 sm:w-28">
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.14)_0%,transparent_52%,rgba(4,4,8,0.8)_100%)]" />
        </div>

        {/* Axis crosshairs */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#dc143c]/35 to-transparent" />
      </div>
    </div>
  );
}

export default function HeroVisual({ active = true, introPhase = 'done' }) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const prefersReduced = useReducedMotion();
  const isSmallScreen = useMediaQuery('(max-width: 767px)');
  const [webglReady] = useState(() => supportsWebGL());
  const [isDragging, setIsDragging] = useState(false);

  // Silently prefetch HeroScene3D chunk during intro writing so it is cached before morphing/docking
  useEffect(() => {
    if (prefersReduced || !webglReady || introPhase !== 'writing') return undefined;
    const t = setTimeout(() => {
      import('./HeroScene3D');
    }, 350);
    return () => clearTimeout(t);
  }, [prefersReduced, webglReady, introPhase]);

  const pointerRef = useRef({ x: 0, y: 0 });
  const dragStateRef = useRef({
    isDragging: false,
    lastX: 0,
    lastY: 0,
    deltaX: 0,
    deltaY: 0,
    velX: 0,
    velY: 0,
  });

  useEffect(() => {
    if (prefersReduced || !webglReady) return undefined;
    const onMove = (e) => {
      if (e.pointerType === 'mouse') {
        pointerRef.current = {
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -((e.clientY / window.innerHeight) * 2 - 1),
        };
      }

      const d = dragStateRef.current;
      if (d.isDragging) {
        const dx = (e.clientX - d.lastX) * 0.0085;
        const dy = (e.clientY - d.lastY) * 0.007;
        d.deltaX += dx;
        d.deltaY += dy;
        d.velX = dx;
        d.velY = dy;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
      }
    };

    const onUp = () => {
      if (dragStateRef.current.isDragging) {
        dragStateRef.current.isDragging = false;
        setIsDragging(false);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [prefersReduced, webglReady]);

  const handlePointerDown = (e) => {
    if (!use3D) return;
    dragStateRef.current.isDragging = true;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    dragStateRef.current.velX = 0;
    dragStateRef.current.velY = 0;
    setIsDragging(true);
  };

  const consumeDragFrame = useCallback(() => {
    const d = dragStateRef.current;
    if (d.isDragging) {
      const dx = d.deltaX;
      const dy = d.deltaY;
      d.deltaX = 0;
      d.deltaY = 0;
      return { active: true, dx, dy };
    }
    if (Math.abs(d.velX) > 0.0002 || Math.abs(d.velY) > 0.0002) {
      const dx = d.velX;
      const dy = d.velY;
      d.velX *= 0.93;
      d.velY *= 0.93;
      return { active: true, dx, dy };
    }
    return { active: false, dx: 0, dy: 0 };
  }, []);

  const isDraggingNow = useCallback(() => dragStateRef.current.isDragging, []);

  const use3D = webglReady && !prefersReduced;

  return (
    <div
      id="hero-earth-frame"
      ref={ref}
      data-cursor="expand"
      onPointerDown={handlePointerDown}
      className={`relative aspect-square w-full max-w-[280px] select-none overflow-visible sm:max-w-[350px] lg:max-w-[440px] ${
        use3D ? `touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}` : ''
      }`}
    >
      {/* Subtle architectural frame marks */}
      <span className="pointer-events-none absolute left-2 top-2 z-10 h-3 w-3 border-l border-t border-white/25" />
      <span className="pointer-events-none absolute right-2 top-2 z-10 h-3 w-3 border-r border-t border-white/25" />
      <span className="pointer-events-none absolute bottom-2 left-2 z-10 h-3 w-3 border-b border-l border-white/25" />
      <span className="pointer-events-none absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-[#dc143c]/50" />

      {/* Bleed wrapper lets outer orbital rings extend beyond the reticle with zero clipping */}
      <div
        id="hero-earth-canvas-box"
        className="absolute -inset-6 overflow-visible sm:-inset-10 lg:-inset-12"
      >
        {use3D ? (
          <WebGLErrorBoundary fallback={<CSSOrbitalFallback />}>
            <Suspense fallback={<CSSOrbitalFallback />}>
              <HeroScene3D
                isVisible={inView}
                active={active}
                isCompact={isSmallScreen}
                introPhase={introPhase}
                pointer={pointerRef}
                consumeDragFrame={consumeDragFrame}
                isDraggingNow={isDraggingNow}
              />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <CSSOrbitalFallback />
        )}
      </div>

      {/* Subtle Telemetry Caption */}
      <div className="pointer-events-none absolute -bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500 sm:bottom-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#dc143c]" />
        <span>
          GUJARAT, IN {use3D ? '// DRAG TO ROTATE' : '// 22.26°N 71.19°E'}
        </span>
      </div>
    </div>
  );
}
