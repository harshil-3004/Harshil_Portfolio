import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import useReducedMotion from '@/hooks/useReducedMotion';

const DESKTOP_PARTICLES = 620;
const MOBILE_PARTICLES = 360;

function sampleForgeParticles(targets, viewW, viewH, earthRadiusPx, ringRadiiPx) {
  const isMobile = viewW < 768;
  const sampleScale = isMobile ? 0.32 : 0.45;
  const pixelStep = isMobile ? 3 : 2;
  const sw = Math.max(1, Math.floor(viewW * sampleScale));
  const sh = Math.max(1, Math.floor(viewH * sampleScale));

  const offscreen = document.createElement('canvas');
  offscreen.width = sw;
  offscreen.height = sh;
  const octx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!octx) return [];

  octx.clearRect(0, 0, sw, sh);
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';

  if (targets.logoRect && targets.logoRect.width > 0) {
    const r = targets.logoRect;
    octx.fillStyle = '#ffffff';
    octx.font = `700 ${Math.round(r.height * sampleScale * 0.72)}px "Space Grotesk", sans-serif`;
    octx.fillText(
      'HA',
      (r.left + r.width / 2) * sampleScale,
      (r.top + r.height / 2) * sampleScale
    );
  }

  if (targets.firstRect && targets.firstRect.width > 0) {
    const r = targets.firstRect;
    octx.fillStyle = '#ffffff';
    octx.font = `700 ${Math.round(r.height * sampleScale * 0.92)}px "Space Grotesk", sans-serif`;
    octx.fillText(
      'HARSHIL',
      (r.left + r.width / 2) * sampleScale,
      (r.top + r.height / 2) * sampleScale
    );
  }

  if (targets.secondRect && targets.secondRect.width > 0) {
    const r = targets.secondRect;
    octx.fillStyle = '#dc143c';
    octx.font = `600 ${Math.round(r.height * sampleScale * 0.88)}px "Space Grotesk", sans-serif`;
    octx.fillText(
      'ANTALA',
      (r.left + r.width / 2) * sampleScale,
      (r.top + r.height / 2) * sampleScale
    );
  }

  if (targets.subRect && targets.subRect.width > 0) {
    const r = targets.subRect;
    octx.fillStyle = '#a1a1aa';
    octx.font = `400 ${Math.max(8, Math.round(r.height * sampleScale * 0.82))}px "JetBrains Mono", monospace`;
    octx.fillText(
      'DEVELOPER BY PROFESSION // CREATOR BY INSTINCT',
      (r.left + r.width / 2) * sampleScale,
      (r.top + r.height / 2) * sampleScale
    );
  }

  const imgData = octx.getImageData(0, 0, sw, sh).data;
  const candidates = [];

  for (let py = 0; py < sh; py += pixelStep) {
    for (let px = 0; px < sw; px += pixelStep) {
      const idx = (py * sw + px) * 4;
      if (imgData[idx + 3] > 70) {
        const isRed = imgData[idx] > 180 && imgData[idx + 1] < 80;
        candidates.push({
          x: px / sampleScale + (Math.random() - 0.5) * 2.2,
          y: py / sampleScale + (Math.random() - 0.5) * 2.2,
          isRed,
        });
      }
    }
  }

  if (candidates.length < 150 && targets.firstRect) {
    const r = targets.firstRect;
    for (let i = 0; i < 1600; i++) {
      candidates.push({
        x: r.left + Math.random() * r.width,
        y: r.top + Math.random() * r.height,
        isRed: i % 3 === 0,
      });
    }
  }

  const targetMax = viewW < 768 ? MOBILE_PARTICLES : DESKTOP_PARTICLES;
  const total = Math.min(targetMax, Math.max(candidates.length, Math.floor(targetMax * 0.72)));
  const particles = [];
  const centerX = viewW / 2;
  const centerY = viewH / 2;

  // Ring tilt orientations matching the 3D HeroScene3D rings
  const ringTilts = [
    { rx: 0.45, rz: 0.2 },
    { rx: -0.6, rz: 0.8 },
    { rx: 1.1, rz: -0.35 },
  ];

  for (let i = 0; i < total; i++) {
    const src =
      candidates[Math.floor((i / total) * candidates.length + Math.random() * 2) % candidates.length] ||
      candidates[i % candidates.length];

    const sx = src.x + (Math.random() - 0.5) * 2.6;
    const sy = src.y + (Math.random() - 0.5) * 2.6;
    const dx = sx - centerX;
    const dy = sy - centerY;
    const angle = Math.atan2(dy, dx);
    const u = Math.max(0, Math.min(1, sx / Math.max(1, viewW)));

    // Assign 65% of particles onto a 3D spherical Earth lattice (lat/lon bands + continents),
    // and 35% onto the 3 tilted 3D orbital rings!
    const isRing = i % 10 >= 6.5;
    let tx3d = 0;
    let ty3d = 0;
    let tz3d = 0;
    let bucket = 0;

    if (!isRing) {
      // Structured latitude/longitude bands mixed with Fibonacci sphere shell for recognizable globe look
      const useGridLine = i % 5 === 0;
      let lat;
      let lon;
      if (useGridLine) {
        lat = (Math.floor(Math.random() * 11) - 5) * (Math.PI / 12);
        lon = Math.random() * Math.PI * 2;
      } else {
        // Fibonacci + noise distribution
        const idxSphere = i + 0.5;
        const phi = Math.acos(1 - (2 * idxSphere) / total);
        lat = Math.PI / 2 - phi;
        lon = Math.PI * (1 + Math.sqrt(5)) * idxSphere;
      }

      const r = earthRadiusPx * (0.97 + Math.random() * 0.05);
      tx3d = r * Math.cos(lat) * Math.cos(lon);
      ty3d = r * Math.sin(lat);
      tz3d = r * Math.cos(lat) * Math.sin(lon);

      if (src.isRed) bucket = Math.random() < 0.72 ? 2 : 3;
      else bucket = Math.random() < 0.45 ? 2 : Math.random() < 0.7 ? 0 : 1;
    } else {
      // Orbital ring target
      const ringIdx = i % 3;
      const ringR = ringRadiiPx[ringIdx] + (Math.random() - 0.5) * 4;
      const a = Math.random() * Math.PI * 2;
      let rx = Math.cos(a) * ringR;
      let ry = (Math.random() - 0.5) * 3;
      let rz = Math.sin(a) * ringR;

      // Apply ring tilt
      const tilt = ringTilts[ringIdx];
      const cosX = Math.cos(tilt.rx);
      const sinX = Math.sin(tilt.rx);
      const y1 = ry * cosX - rz * sinX;
      const z1 = ry * sinX + rz * cosX;
      const cosZ = Math.cos(tilt.rz);
      const sinZ = Math.sin(tilt.rz);
      tx3d = rx * cosZ - y1 * sinZ;
      ty3d = rx * sinZ + y1 * cosZ;
      tz3d = z1;

      bucket = ringIdx === 2 ? 2 : Math.random() < 0.65 ? 1 : 0;
    }

    const driftSpeed = 16 + Math.random() * 52;
    const driftAngle = angle + (Math.random() - 0.5) * 2.2;

    particles.push({
      x: sx,
      y: sy,
      vx: Math.cos(driftAngle) * driftSpeed,
      vy: Math.sin(driftAngle) * driftSpeed - Math.random() * 14,
      tx3d,
      ty3d,
      tz3d,
      isRing,
      size: 0.6 + Math.random() * 1.05,
      bucket,
      wavePhase: Math.random() * Math.PI * 2,
      delay: u * 0.14 + Math.random() * 0.08,
      alpha: 0.48 + Math.random() * 0.52,
    });
  }

  return particles;
}

export default function IntroAnimation({ onPhaseChange, onComplete }) {
  const overlayRef = useRef(null);
  const auraRef = useRef(null);
  const stageRef = useRef(null);
  const logoSvgRef = useRef(null);
  const haPathsRef = useRef([]);
  const nameSvgRef = useRef(null);
  const firstStrokeRef = useRef(null);
  const firstFillRef = useRef(null);
  const secondStrokeRef = useRef(null);
  const secondFillRef = useRef(null);
  const flourishRef = useRef(null);
  const subRef = useRef(null);
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const finishImmediately = () => {
      document.body.style.overflow = '';
      onComplete();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') finishImmediately();
    };
    window.addEventListener('keydown', onKeyDown);

    let rafId = null;
    let particles = [];
    let preSampleTimer = null;
    let morphStartTime = 0;
    let lastFrameTime = 0;
    const MORPH_DURATION = 1650;
    const BUCKET_COLORS = ['#ffffff', '#cbd5e1', '#dc143c', '#990d26'];

    const prepareForgeParticles = () => {
      if (particles.length > 0) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const heroCanvasRect = document
        .getElementById('hero-earth-canvas-box')
        ?.getBoundingClientRect();
      const boxSize = heroCanvasRect?.width || Math.min(536, w * 0.9);
      const earthRadiusPx = boxSize * (0.92 / 4.72);
      const ringRadiiPx = [1.92, 1.62, 1.34].map((r) => boxSize * (r / 4.72));

      particles = sampleForgeParticles(
        {
          logoRect: logoSvgRef.current?.getBoundingClientRect(),
          firstRect: firstFillRef.current?.getBoundingClientRect(),
          secondRect: secondFillRef.current?.getBoundingClientRect(),
          subRect: subRef.current?.getBoundingClientRect(),
        },
        w,
        h,
        earthRadiusPx,
        ringRadiiPx
      );
      // Sort once by color bucket so drawFrame only switches fillStyle 4 times per frame
      particles.sort((a, b) => a.bucket - b.bucket);
    };

    // Pre-sample offscreen during writing phase so morphing starts with zero frame drop
    preSampleTimer = setTimeout(prepareForgeParticles, 260);

    const startForgeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      prepareForgeParticles();

      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      const ctx2d = canvas.getContext('2d', { alpha: true, desynchronized: true });
      if (!ctx2d) return;

      const cx = w / 2;
      const cy = h / 2;
      const heroCanvasRect = document
        .getElementById('hero-earth-canvas-box')
        ?.getBoundingClientRect();
      const boxSize = heroCanvasRect?.width || Math.min(536, w * 0.9);
      const earthRadiusPx = boxSize * (0.92 / 4.72);

      morphStartTime = performance.now();
      lastFrameTime = morphStartTime;

      const drawFrame = (now) => {
        const elapsed = now - morphStartTime;
        const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000));
        lastFrameTime = now;
        const frameScale = dt * 60;
        const p = Math.min(1, elapsed / MORPH_DURATION);
        ctx2d.clearRect(0, 0, w, h);

        // Spin angle accelerates smoothly as planet forms
        const spin = elapsed * 0.0018 + p * p * 1.4;
        const cosS = Math.cos(spin);
        const sinS = Math.sin(spin);
        const fov = 560;
        const fadeOut = p > 0.66 ? Math.max(0, 1 - (p - 0.66) / 0.32) : 1;

        let currentBucket = -1;
        let currentFront = -1;
        const damp = Math.pow(0.94, frameScale);
        const timeWave = elapsed * 0.005;
        const globalFade = Math.min(1, p / 0.08) * fadeOut;

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const localP = Math.max(
            0,
            Math.min(1, (p - pt.delay * 0.25) / (1 - pt.delay * 0.25))
          );
          if (localP <= 0) continue;

          // Project particle's 3D sphere/ring target as the planet spins
          const rx = pt.tx3d * cosS + pt.tz3d * sinS;
          const rz = -pt.tx3d * sinS + pt.tz3d * cosS;
          const ry = pt.ty3d;
          const persp = fov / (fov + rz);
          const targetX = cx + rx * persp;
          const targetY = cy + ry * persp;

          if (localP < 0.2) {
            const wave = Math.sin(pt.y * 0.02 + timeWave + pt.wavePhase) * 20;
            pt.x += (pt.vx + wave) * dt;
            pt.y += pt.vy * dt;
            pt.vx *= damp;
            pt.vy *= damp;
          } else {
            const formP = (localP - 0.2) / 0.8;
            const pullStrength = Math.min(
              1,
              (0.045 + formP * formP * 0.22) * frameScale
            );
            const swirl = (1 - Math.min(1, formP * 1.45)) * 0.35;
            const dx = targetX - pt.x;
            const dy = targetY - pt.y;
            pt.x += dx * pullStrength - dy * swirl * 0.06 * frameScale;
            pt.y += dy * pullStrength + dx * swirl * 0.06 * frameScale;
          }

          if (pt.bucket !== currentBucket) {
            currentBucket = pt.bucket;
            ctx2d.fillStyle = BUCKET_COLORS[currentBucket];
            currentFront = -1;
          }

          const isFront = rz < 0 ? 1 : 0;
          if (isFront !== currentFront) {
            currentFront = isFront;
            ctx2d.globalAlpha = (isFront ? 0.92 : 0.34) * globalFade;
          }

          const s = pt.size * (isFront ? 1.15 : 0.85);
          ctx2d.fillRect(pt.x | 0, pt.y | 0, s, s);
        }

        // Stage 3: Crimson planetary ignition pulse ring right as the solid 3D Earth materializes
        if (p > 0.56 && p < 0.92) {
          const pulseP = (p - 0.56) / 0.36;
          const ringR = earthRadiusPx * (0.9 + pulseP * 1.35);
          ctx2d.globalAlpha = Math.sin(pulseP * Math.PI) * 0.55;
          ctx2d.strokeStyle = '#dc143c';
          ctx2d.lineWidth = 2.2 * (1 - pulseP * 0.6);
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx2d.stroke();
        }

        ctx2d.globalCompositeOperation = 'source-over';

        if (p < 1) {
          rafId = requestAnimationFrame(drawFrame);
        } else {
          ctx2d.clearRect(0, 0, w, h);
        }
      };

      rafId = requestAnimationFrame(drawFrame);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          document.body.style.overflow = '';
          onComplete();
        },
      });

      // 1) Writing Phase (~0.00s - 1.65s) — starts cleanly from 0
      tl.call(() => onPhaseChange?.('writing'))
        .fromTo(
          auraRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 0.75, scale: 1, duration: 0.65, ease: 'power2.out' }
        );

      haPathsRef.current.forEach((pathEl, idx) => {
        if (!pathEl) return;
        tl.fromTo(
          pathEl,
          { strokeDashoffset: 1, opacity: 0.2 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.28,
            ease: 'power2.inOut',
          },
          idx === 0 ? '<' : '<+0.06'
        );
      });

      tl.fromTo(
        firstStrokeRef.current,
        { strokeDashoffset: 820, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.72, ease: 'power2.inOut' },
        '-=0.18'
      )
        .fromTo(
          firstFillRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' },
          '-=0.24'
        )
        .fromTo(
          secondStrokeRef.current,
          { strokeDashoffset: 820, opacity: 0 },
          { strokeDashoffset: 0, opacity: 1, duration: 0.65, ease: 'power2.inOut' },
          '<-0.22'
        )
        .fromTo(
          secondFillRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          flourishRef.current,
          { strokeDashoffset: 1, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.9, duration: 0.42, ease: 'power3.out' },
          '<-0.16'
        )
        .fromTo(
          subRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        .to({}, { duration: 0.2 })

        // 2) Celestial Forge: micro-dust specks assemble a spinning 3D particle Earth + 3 rings
        .call(() => {
          onPhaseChange?.('morphing');
          startForgeCanvas();
        })
        .to(stageRef.current, { opacity: 0, duration: 0.24, ease: 'power2.in' }, '>')
        // Wait while dust constructs the 3D particle globe -> ignition -> real 3D Earth solidifies
        .to({}, { duration: 1.4 })

        // 3) Dock Phase: Dark backdrop dissolves as forged 3D Earth glides to Hero slot
        .call(() => onPhaseChange?.('docking'))
        .to(overlayRef.current, {
          opacity: 0,
          duration: 0.7,
          ease: 'power2.inOut',
        });
    }, overlayRef);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      if (preSampleTimer) clearTimeout(preSampleTimer);
      if (rafId) cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [onPhaseChange, onComplete, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Portfolio intro sequence"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-[#060607] px-4 text-white will-change-opacity"
    >
      {/* Pure feathered radial glow — zero boxes */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 will-change-[transform,opacity]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(220,20,60,0.2) 0%, rgba(120,10,30,0.07) 35%, rgba(6,6,7,0) 65%)',
        }}
      />

      {/* 60fps 3D Particle Sphere & Orbital Rings Forge Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />

      <div
        ref={stageRef}
        className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center will-change-opacity"
      >
        {/* Stroke-Drawn HA Monogram */}
        <svg
          ref={logoSvgRef}
          viewBox="0 0 64 64"
          fill="none"
          className="h-14 w-14 md:h-16 md:w-16"
          aria-hidden="true"
        >
          <path
            ref={(el) => {
              haPathsRef.current[0] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M16 46V18"
            stroke="#f5f0e8"
            strokeWidth="3.8"
            strokeLinecap="square"
          />
          <path
            ref={(el) => {
              haPathsRef.current[1] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M30 46V18"
            stroke="#f5f0e8"
            strokeWidth="3.8"
            strokeLinecap="square"
          />
          <path
            ref={(el) => {
              haPathsRef.current[2] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M16 32H30"
            stroke="#f5f0e8"
            strokeWidth="3.4"
            strokeLinecap="square"
          />
          <path
            ref={(el) => {
              haPathsRef.current[3] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M36 46L44.5 18L52 46"
            stroke="#e5e5e5"
            strokeWidth="3.5"
            strokeLinejoin="miter"
          />
          <path
            ref={(el) => {
              haPathsRef.current[4] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M38.5 36.5H49.5"
            stroke="#dc143c"
            strokeWidth="2.5"
          />
          <path
            ref={(el) => {
              haPathsRef.current[5] = el;
            }}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M27 48L39 16"
            stroke="#dc143c"
            strokeWidth="1.75"
          />
        </svg>

        {/* Space Grotesk Stroke-Writing Name Lockup */}
        <div className="mt-2 w-full max-w-6xl px-2">
          <svg
            ref={nameSvgRef}
            viewBox="0 0 960 290"
            className="h-auto w-full overflow-visible select-none"
            role="img"
            aria-label="Harshil Antala"
          >
            <defs>
              <linearGradient id="ivoryInk" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4d4d8" />
                <stop offset="48%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e5e5e5" />
              </linearGradient>
              <linearGradient id="crimsonInk" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#990d26" />
                <stop offset="50%" stopColor="#dc143c" />
                <stop offset="100%" stopColor="#990d26" />
              </linearGradient>
            </defs>

            <text
              ref={firstFillRef}
              x="480"
              y="148"
              textAnchor="middle"
              fill="url(#ivoryInk)"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="700"
              fontSize="164"
              letterSpacing="8"
              opacity="0"
            >
              HARSHIL
            </text>
            <text
              ref={firstStrokeRef}
              x="480"
              y="148"
              textAnchor="middle"
              fill="none"
              stroke="#fafafa"
              strokeWidth="1.8"
              strokeDasharray="820"
              strokeDashoffset="820"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="700"
              fontSize="164"
              letterSpacing="8"
              opacity="0"
            >
              HARSHIL
            </text>

            <text
              ref={secondFillRef}
              x="480"
              y="236"
              textAnchor="middle"
              fill="url(#crimsonInk)"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="600"
              fontSize="84"
              letterSpacing="24"
              opacity="0"
            >
              ANTALA
            </text>
            <text
              ref={secondStrokeRef}
              x="480"
              y="236"
              textAnchor="middle"
              fill="none"
              stroke="#dc143c"
              strokeWidth="1.5"
              strokeDasharray="820"
              strokeDashoffset="820"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="600"
              fontSize="84"
              letterSpacing="24"
              opacity="0"
            >
              ANTALA
            </text>

            <path
              ref={flourishRef}
              d="M 140 266 Q 480 250 820 264"
              fill="none"
              stroke="url(#crimsonInk)"
              strokeWidth="2.1"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              opacity="0"
            />
          </svg>
        </div>

        <p
          ref={subRef}
          className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400 opacity-0 sm:text-xs"
        >
          Developer By Profession <span className="text-[#dc143c]">//</span> Creator By Instinct
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          document.body.style.overflow = '';
          onComplete();
        }}
        className="absolute bottom-8 right-8 z-30 border border-white/15 bg-black/50 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400 transition-colors hover:border-[#dc143c] hover:text-white focus-visible:outline-2 focus-visible:outline-[#dc143c]"
      >
        Skip [ESC]
      </button>
    </div>
  );
}
