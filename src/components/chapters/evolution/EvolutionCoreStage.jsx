import { Component, Suspense, lazy, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';
import { supportsWebGL } from '@/utils/webgl';

const canPreload3D =
  typeof window !== 'undefined' &&
  supportsWebGL() &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const evolutionScenePromise = canPreload3D ? import('./EvolutionCore3D') : null;
const EvolutionCore3D = lazy(() => evolutionScenePromise || import('./EvolutionCore3D'));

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

function MechanicalDialFallback({ activeIndex = 0, accent = '#c9a26a' }) {
  const rotationDeg = activeIndex * 30;
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-56 w-56 sm:h-68 sm:w-68">
        <div
          className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(201,162,106,0.16)_0%,transparent_70%)] blur-xl transition-opacity duration-500"
          style={{ opacity: activeIndex >= 2 ? 1 : 0.25 }}
        />

        {/* Stage 3+: Outer calibrated titanium ring */}
        <div
          className="absolute inset-0 rounded-full border border-white/25 transition-all duration-700 ease-out"
          style={{
            transform: `rotate(${rotationDeg}deg) scale(${activeIndex >= 2 ? 1 : 0.72})`,
            opacity: activeIndex >= 2 ? 1 : 0,
          }}
        >
          <span className="absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 bg-[#c9a26a]" />
          <span className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-[#2b7de9]" />
        </div>

        {/* Stage 2+: Middle champagne structure ring */}
        <div
          className="absolute inset-6 rounded-full border border-[#c9a26a]/55 transition-all duration-700 ease-out"
          style={{
            transform: `rotate(${-rotationDeg * 1.4}deg) scale(${activeIndex >= 1 ? 1 : 0.65})`,
            opacity: activeIndex >= 1 ? 1 : 0,
          }}
        />

        {/* Stage 4+: Inner crimson & M-blue calibrated ring */}
        <div
          className="absolute inset-12 rounded-full border transition-all duration-500"
          style={{
            borderColor: accent,
            transform: `scale(${activeIndex >= 3 ? 1 : 0.6})`,
            opacity: activeIndex >= 3 ? 1 : 0,
          }}
        />

        {/* Core: transitions from raw dashed wireframe (Stage 0) -> forged metallic diamond */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`h-14 w-14 transition-all duration-700 ${
              activeIndex === 0
                ? 'border border-dashed border-[#d8cab8]/60 bg-transparent'
                : 'border border-[#f4ede2]/80 bg-white/[0.08]'
            }`}
            style={{ transform: `rotate(${45 + rotationDeg}deg)` }}
          />
        </div>

        {/* Axis crosshairs */}
        <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#2b7de9]/35 to-transparent" />
      </div>
    </div>
  );
}

export default function EvolutionCoreStage({
  activeIndex,
  activeMilestone,
  progressRef,
  activeIndexRef,
  pointerRef,
}) {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const prefersReduced = useReducedMotion();
  const isCompact = useMediaQuery('(max-width: 767px)');
  const [webglOk] = useState(() => supportsWebGL());

  const use3D = webglOk && !prefersReduced;

  return (
    <div ref={ref} className="relative h-full w-full">
      {use3D ? (
        <WebGLErrorBoundary
          fallback={
            <MechanicalDialFallback
              activeIndex={activeIndex}
              accent={activeMilestone?.accent}
            />
          }
        >
          <Suspense
            fallback={
              <MechanicalDialFallback
                activeIndex={activeIndex}
                accent={activeMilestone?.accent}
              />
            }
          >
            <EvolutionCore3D
              isVisible={inView}
              isCompact={isCompact}
              progressRef={progressRef}
              activeIndexRef={activeIndexRef}
              pointerRef={pointerRef}
            />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <MechanicalDialFallback
          activeIndex={activeIndex}
          accent={activeMilestone?.accent}
        />
      )}
    </div>
  );
}
