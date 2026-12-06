import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useReducedMotion from '@/hooks/useReducedMotion';
import useMediaQuery from '@/hooks/useMediaQuery';
import { supportsWebGL } from '@/utils/webgl';

// Pure deterministic PRNG (Mulberry32) for repeatable particle & network layouts
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticleGeometry(count) {
  const rand = createRng(1337 + count);
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const targetA = new Float32Array(count * 3);
  const targetB = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    pos[i3] = (rand() - 0.5) * 26;
    pos[i3 + 1] = (rand() - 0.5) * 18;
    pos[i3 + 2] = -2 - rand() * 18;

    // Gentle spiral formation across mid-page scroll
    const t = (i / count) * Math.PI * 10;
    const rad = 3.2 + (i % 7) * 0.55;
    targetA[i3] = Math.cos(t) * rad + (rand() - 0.5) * 1.2;
    targetA[i3 + 1] = (i / count - 0.5) * 14;
    targetA[i3 + 2] = Math.sin(t) * rad - 7;

    // Deep-space wide atmospheric disc
    const ga = rand() * Math.PI * 2;
    const gr = 2 + Math.pow(rand(), 0.7) * 13;
    targetB[i3] = Math.cos(ga) * gr;
    targetB[i3 + 1] = (rand() - 0.5) * 6;
    targetB[i3 + 2] = Math.sin(ga) * gr * 0.65 - 9;

    scales[i] = 0.8 + rand() * 1.8;
    seeds[i] = rand();
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aTargetA', new THREE.BufferAttribute(targetA, 3));
  geo.setAttribute('aTargetB', new THREE.BufferAttribute(targetB, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  return geo;
}

function buildNetworkGeometry() {
  const rand = createRng(4242);
  const nodes = 22;
  const pts = [];
  for (let i = 0; i < nodes; i++) {
    pts.push(
      new THREE.Vector3(
        (rand() - 0.5) * 18,
        (rand() - 0.5) * 12,
        -4 - rand() * 12
      )
    );
  }

  const segments = [];
  for (let i = 0; i < nodes; i++) {
    for (let j = i + 1; j < nodes; j++) {
      if (pts[i].distanceTo(pts[j]) < 5.2) {
        segments.push(pts[i].x, pts[i].y, pts[i].z);
        segments.push(pts[j].x, pts[j].y, pts[j].z);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(segments, 3));
  return geo;
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── 1. Custom GLSL Atmospheric Depth Plane (aligns with chapter palette shifts) ──
const skyVert = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const skyFrag = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5 + uPointer.x * 0.08, 0.52 + uPointer.y * 0.06);
    float dist = distance(uv, center);

    vec3 crimson = vec3(0.86, 0.08, 0.24);
    vec3 indigo = vec3(0.11, 0.21, 0.36);
    vec3 amber = vec3(0.78, 0.62, 0.40);

    float originBand = smoothstep(0.12, 0.22, uScroll) * (1.0 - smoothstep(0.30, 0.40, uScroll));
    float archiveBand = smoothstep(0.50, 0.60, uScroll) * (1.0 - smoothstep(0.68, 0.78, uScroll));

    vec3 accent = mix(crimson, indigo, originBand * 0.65);
    accent = mix(accent, amber, archiveBand * 0.78);

    float wave = 0.03 * sin(uv.y * 6.0 + uTime * 0.35) * cos(uv.x * 4.0 - uTime * 0.25);
    float glow = smoothstep(0.85, 0.08, dist + wave);

    vec3 base = vec3(0.025, 0.025, 0.03);
    vec3 col = base + accent * glow * 0.11;

    float vignette = smoothstep(1.05, 0.35, dist);
    col *= 0.68 + 0.32 * vignette;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function AtmosphericBackdrop({ scrollRef, pointerRef }) {
  const matRef = useRef(null);
  const pointerTarget = useMemo(() => new THREE.Vector2(0, 0), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uScroll.value = scrollRef.current;
    pointerTarget.set(pointerRef.current.x, pointerRef.current.y);
    matRef.current.uniforms.uPointer.value.lerp(pointerTarget, 0.06);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={skyVert}
        fragmentShader={skyFrag}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

// ── 2. Subtle Cosmic Particle Field + Real-Time 3D Mouse Repulsion ──
const particleVert = `
  attribute vec3 aTargetA;
  attribute vec3 aTargetB;
  attribute float aScale;
  attribute float aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uMouse3D;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vSeed;

  void main() {
    float t1 = smoothstep(0.08, 0.26, uScroll) * (1.0 - smoothstep(0.32, 0.48, uScroll));
    float t2 = smoothstep(0.36, 0.60, uScroll);

    vec3 pos = mix(position, aTargetA, t1 * 0.62);
    pos = mix(pos, aTargetB, t2 * 0.48);

    float angle = uTime * 0.12 + aSeed * 6.2831;
    pos.x += sin(angle + pos.y * 0.35) * 0.16;
    pos.y += cos(angle * 0.8 + pos.x * 0.25) * 0.12;
    pos.z += sin(uScroll * 10.5 + aSeed * 10.0) * 1.0;

    // Smooth mouse repulsion in 3D space
    vec3 toParticle = pos - uMouse3D;
    float d = length(toParticle);
    float repelRadius = 3.4;
    if (d < repelRadius && d > 0.001) {
      float strength = pow(1.0 - d / repelRadius, 2.0) * 1.45;
      pos += normalize(toParticle) * strength;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (26.0 / max(1.5, -mvPosition.z));

    vAlpha = clamp(1.22 - (-mvPosition.z * 0.024), 0.34, 0.98);
    vSeed = aSeed;
  }
`;

const particleFrag = `
  uniform float uScroll;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 1.45);

    vec3 whiteCol = vec3(0.96, 0.97, 1.0);
    vec3 crimsonCol = vec3(0.95, 0.16, 0.34);
    vec3 amberCol = vec3(0.88, 0.68, 0.46);

    float archiveMix = smoothstep(0.48, 0.58, uScroll) * (1.0 - smoothstep(0.68, 0.78, uScroll));
    vec3 accent = mix(crimsonCol, amberCol, archiveMix);
    vec3 col = mix(whiteCol, accent, step(0.60, vSeed));

    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

function ParticleCosmos({ count, scrollRef, pointerRef }) {
  const matRef = useRef(null);
  const geometry = useMemo(() => buildParticleGeometry(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse3D: { value: new THREE.Vector3(0, 0, -5) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
    }),
    []
  );
  const targetMouse = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uScroll.value = scrollRef.current;

    targetMouse.set(
      pointerRef.current.x * 7.5,
      pointerRef.current.y * 4.5,
      state.camera.position.z - 8.5
    );
    matRef.current.uniforms.uMouse3D.value.lerp(targetMouse, 0.1);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={particleVert}
        fragmentShader={particleFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ── 3. Delicate Connecting Filaments ──
function ConnectingNetwork({ scrollRef }) {
  const linesRef = useRef(null);
  const geometry = useMemo(() => buildNetworkGeometry(), []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!linesRef.current) return;
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;
    linesRef.current.rotation.y = t * 0.02 + s * 1.4;
    linesRef.current.rotation.x = Math.sin(s * Math.PI) * 0.2;
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color="#dc143c"
        transparent
        opacity={0.14}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

// ── 4. Subtle Scroll & Pointer Camera Rig ──
function UniverseCamera({ scrollRef, pointerRef }) {
  const camTarget = useMemo(() => new THREE.Vector3(0, 0, 6.5), []);

  useFrame((state) => {
    const s = scrollRef.current;
    camTarget.set(
      pointerRef.current.x * 0.65 + Math.sin(s * Math.PI * 2) * 0.85,
      pointerRef.current.y * 0.4 - (s - 0.5) * 1.1,
      6.5 - s * 3.4 + Math.cos(s * Math.PI * 2) * 0.5
    );

    state.camera.position.lerp(camTarget, 0.045);
    state.camera.lookAt(0, 0, -6);
  });

  return null;
}

export default function UniverseCanvas() {
  const prefersReduced = useReducedMotion();
  const isCompact = useMediaQuery('(max-width: 767px)');
  const [webglOk] = useState(() => supportsWebGL());

  const scrollRef = useRef(0);
  const maxScrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden
  );

  useEffect(() => {
    if (prefersReduced || !webglOk) return undefined;

    const updateBounds = () => {
      maxScrollRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current =
        maxScrollRef.current > 0 ? window.scrollY / maxScrollRef.current : 0;
    };

    const onScroll = () => {
      const maxScroll = maxScrollRef.current;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onVisibility = () => {
      setPageVisible(!document.hidden);
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateBounds)
        : null;
    ro?.observe(document.body);

    updateBounds();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateBounds, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateBounds);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      ro?.disconnect();
    };
  }, [prefersReduced, webglOk]);

  if (prefersReduced || !webglOk) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={isCompact ? 1 : [1, 1.35]}
          frameloop={pageVisible ? 'always' : 'demand'}
          camera={{ position: [0, 0, 6.5], fov: 50 }}
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
          className="h-full w-full"
        >
          <AtmosphericBackdrop scrollRef={scrollRef} pointerRef={pointerRef} />
          <ParticleCosmos
            count={isCompact ? 360 : 1200}
            scrollRef={scrollRef}
            pointerRef={pointerRef}
          />
          <ConnectingNetwork scrollRef={scrollRef} />
          <UniverseCamera scrollRef={scrollRef} pointerRef={pointerRef} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
