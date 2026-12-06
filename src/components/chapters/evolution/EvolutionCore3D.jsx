import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const SHARD_COUNT = 18;
const STATOR_COUNT = 6;

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic PRNG for repeatable raw shard positions
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function RawToBuiltParticles({ progressRef, isCompact = false }) {
  const pointsRef = useRef(null);
  const geomRef = useRef(null);
  const particleCount = isCompact ? 64 : 120;

  const { rawPositions, assembledPositions } = useMemo(() => {
    const rand = createRng(2022);
    const raw = new Float32Array(particleCount * 3);
    const assembled = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Raw stage: wide, chaotic, unstructured scatter cloud
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rRaw = 1.1 + rand() * 1.4;
      raw[i * 3] = Math.sin(phi) * Math.cos(theta) * rRaw;
      raw[i * 3 + 1] = Math.cos(phi) * rRaw * 0.85;
      raw[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * rRaw;

      // Built stage: crisp precision equatorial telemetry halo
      const ringAngle = (i / particleCount) * Math.PI * 2;
      const ringRadius = 1.95 + (i % 3) * 0.16;
      assembled[i * 3] = Math.cos(ringAngle) * ringRadius;
      assembled[i * 3 + 1] = ((i % 5) - 2) * 0.06;
      assembled[i * 3 + 2] = Math.sin(ringAngle) * ringRadius;
    }

    return { rawPositions: raw, assembledPositions: assembled };
  }, [particleCount]);

  const currentPositions = useMemo(
    () => new Float32Array(rawPositions),
    [rawPositions]
  );

  useFrame((state, delta) => {
    if (!pointsRef.current || !geomRef.current) return;
    const p = THREE.MathUtils.clamp(progressRef.current || 0, 0, 1);
    const coalesce = smoothstep(0.05, 0.88, p);
    const attr = geomRef.current.attributes.position;

    for (let i = 0; i < particleCount * 3; i++) {
      attr.array[i] = THREE.MathUtils.lerp(rawPositions[i], assembledPositions[i], coalesce);
    }
    attr.needsUpdate = true;

    pointsRef.current.rotation.y += delta * (0.07 + p * 0.16);
    pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geomRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[currentPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a26a"
        size={0.036}
        sizeAttenuation
        transparent
        opacity={0.7}
      />
    </points>
  );
}

function RawToEngineeredAssembly({ progressRef, activeIndexRef, pointerRef, isCompact = false }) {
  const rootRef = useRef(null);
  const rawSketchRef = useRef(null);
  const rawMatRef = useRef(null);
  const solidCoreRef = useRef(null);
  const solidCoreMatRef = useRef(null);
  const blueprintCageRef = useRef(null);

  const ringLearningRef = useRef(null);
  const ringTitaniumRef = useRef(null);
  const ringCrimsonRef = useRef(null);
  const ringMBlueRef = useRef(null);
  const ringApexHaloRef = useRef(null);
  const satGroupRef = useRef(null);

  const shardRefs = useRef([]);
  const statorRefs = useRef([]);

  const smoothProgress = useRef(THREE.MathUtils.clamp(progressRef.current || 0, 0, 1));
  const smoothSat = useRef((activeIndexRef.current || 0) >= 4 ? 1 : 0);

  // Precompute raw scattered start coords & assembled inner armor target coords for 18 shards
  const shardData = useMemo(() => {
    const rand = createRng(9001);
    return Array.from({ length: SHARD_COUNT }, (_, i) => {
      const a = (i / SHARD_COUNT) * Math.PI * 2;
      const elev = (rand() - 0.5) * 1.4;
      const rawR = 1.15 + rand() * 0.85;
      const builtR = 0.62;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / SHARD_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      return {
        rawPos: new THREE.Vector3(
          Math.cos(a) * rawR,
          elev,
          Math.sin(a) * rawR
        ),
        builtPos: new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * builtR,
          Math.cos(phi) * builtR,
          Math.sin(phi) * Math.sin(theta) * builtR
        ),
        rawRot: new THREE.Euler(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI),
        phase: rand() * Math.PI * 2,
      };
    });
  }, []);

  const statorAngles = useMemo(
    () => Array.from({ length: STATOR_COUNT }, (_, i) => (i / STATOR_COUNT) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetP = THREE.MathUtils.clamp(progressRef.current || 0, 0, 1);
    smoothProgress.current = THREE.MathUtils.lerp(smoothProgress.current, targetP, 0.085);
    const p = smoothProgress.current;
    const activeIdx = activeIndexRef.current || 0;

    // Subtle pointer parallax + progressive axial rotation
    if (rootRef.current) {
      const px = pointerRef.current?.x || 0;
      const py = pointerRef.current?.y || 0;
      const targetRotX = py * 0.22 + smoothstep(0.2, 0.9, p) * 0.16;
      const targetRotY = px * 0.28 + p * Math.PI * 1.35;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.06
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.06
      );
    }

    // 1. STAGE 0 (p = 0.0): Raw Unformed Wireframe Sketch — fades out as solid structure forms
    if (rawSketchRef.current && rawMatRef.current) {
      const rawFade = 1 - smoothstep(0.18, 0.48, p);
      rawSketchRef.current.visible = rawFade > 0.01;
      rawSketchRef.current.rotation.y += delta * 0.22;
      rawSketchRef.current.rotation.x = Math.sin(t * 0.45) * 0.35;
      rawSketchRef.current.scale.setScalar(0.75 + Math.sin(t * 1.4) * 0.03);
      rawMatRef.current.opacity = 0.65 * rawFade;
    }

    // 2. RAW SHARDS CONVERGING INTO FORGED ARMOR (p = 0.0 -> 0.55)
    const shardAssemble = smoothstep(0.06, 0.52, p);
    const shardRetract = 1 - smoothstep(0.55, 0.78, p); // Absorbed into forged core once solid
    shardRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = shardData[i];
      mesh.visible = shardRetract > 0.02;
      const drift = (1 - shardAssemble) * 0.14;
      mesh.position.lerpVectors(d.rawPos, d.builtPos, shardAssemble);
      mesh.position.y += Math.sin(t * 1.2 + d.phase) * drift;
      mesh.rotation.x = THREE.MathUtils.lerp(d.rawRot.x + t * 0.25, 0, shardAssemble);
      mesh.rotation.y = THREE.MathUtils.lerp(d.rawRot.y + t * 0.2, i * 0.5, shardAssemble);
      const s = (0.75 + shardAssemble * 0.35) * shardRetract;
      mesh.scale.setScalar(Math.max(0.001, s));
    });

    // 3. SOLID FORGED TITANIUM CORE (Emerges p = 0.22 -> 0.55)
    const coreBuild = smoothstep(0.2, 0.52, p);
    if (solidCoreRef.current && solidCoreMatRef.current) {
      solidCoreRef.current.visible = coreBuild > 0.01;
      solidCoreRef.current.scale.setScalar(Math.max(0.001, coreBuild * (0.78 + p * 0.2)));
      solidCoreRef.current.rotation.y += delta * (0.25 + p * 0.35);
      solidCoreRef.current.rotation.z = Math.sin(t * 0.4) * 0.14;
      solidCoreMatRef.current.roughness = THREE.MathUtils.lerp(0.75, 0.15, p);
      solidCoreMatRef.current.metalness = THREE.MathUtils.lerp(0.35, 0.96, p);
    }

    // 4. GEODESIC CAD LATTICE (Emerges p = 0.12 -> 0.42, expands with core)
    const cageBuild = smoothstep(0.12, 0.42, p);
    if (blueprintCageRef.current) {
      blueprintCageRef.current.visible = cageBuild > 0.01;
      blueprintCageRef.current.scale.setScalar(Math.max(0.001, cageBuild * (0.86 + p * 0.26)));
      blueprintCageRef.current.rotation.y -= delta * 0.18;
      blueprintCageRef.current.rotation.x = p * Math.PI * 0.6;
    }

    // 5. STAGE 2 (2022-2026): Champagne Structural Ring (Emerges p = 0.15 -> 0.36)
    const ring1Build = smoothstep(0.15, 0.36, p);
    if (ringLearningRef.current) {
      ringLearningRef.current.visible = ring1Build > 0.01;
      ringLearningRef.current.scale.setScalar(Math.max(0.001, ring1Build));
      ringLearningRef.current.rotation.y -= delta * (0.2 + p * 0.24);
      ringLearningRef.current.rotation.x = THREE.MathUtils.lerp(-0.9, 0.48, p);
    }

    // 6. STAGE 3 (2026 Academic): Brushed Titanium Outer Gimbal (Emerges p = 0.34 -> 0.54)
    const ring2Build = smoothstep(0.34, 0.54, p);
    if (ringTitaniumRef.current) {
      ringTitaniumRef.current.visible = ring2Build > 0.01;
      ringTitaniumRef.current.scale.setScalar(Math.max(0.001, ring2Build * (0.94 + p * 0.08)));
      ringTitaniumRef.current.rotation.z += delta * (0.14 + p * 0.2);
      ringTitaniumRef.current.rotation.x = THREE.MathUtils.lerp(0.85, 0.26, p);
    }

    // 7. STAGE 4 (2026 Professional): Crimson Torque Ring, M-Blue Gyro & 6 Stator Blades
    const prodBuild = smoothstep(0.5, 0.7, p);
    if (ringCrimsonRef.current) {
      ringCrimsonRef.current.visible = prodBuild > 0.01;
      ringCrimsonRef.current.scale.setScalar(Math.max(0.001, prodBuild));
      ringCrimsonRef.current.rotation.x += delta * 0.3;
      ringCrimsonRef.current.rotation.z = THREE.MathUtils.lerp(0.5, 1.57, p);
    }

    if (ringMBlueRef.current) {
      ringMBlueRef.current.visible = prodBuild > 0.01;
      ringMBlueRef.current.scale.setScalar(Math.max(0.001, prodBuild));
      ringMBlueRef.current.rotation.y += delta * 0.26;
      ringMBlueRef.current.rotation.z = Math.cos(t * 0.4) * 0.22 + p * 0.8;
    }

    const bladeRadius = THREE.MathUtils.lerp(2.45, 1.38 + p * 0.2, prodBuild);
    const bladeTilt = THREE.MathUtils.lerp(1.15, 0.22, smoothstep(0.55, 0.95, p));
    statorRefs.current.forEach((fin, i) => {
      if (!fin) return;
      fin.visible = prodBuild > 0.02;
      const angle = statorAngles[i] + t * 0.14 + p * 1.1;
      fin.position.set(
        Math.cos(angle) * bladeRadius,
        Math.sin(t * 0.9 + i) * 0.08 * prodBuild,
        Math.sin(angle) * bladeRadius
      );
      fin.rotation.set(bladeTilt, -angle + Math.PI * 0.5, 0.18 * p);
      fin.scale.setScalar(Math.max(0.001, prodBuild));
    });

    // 8. STAGE 5 (2026 Products): Dual Orbiting Product Satellites (Fyno & Dwellio)
    const targetSat = activeIdx >= 4 ? 1 : smoothstep(0.7, 0.86, p);
    smoothSat.current = THREE.MathUtils.lerp(smoothSat.current, targetSat, 0.08);
    if (satGroupRef.current) {
      satGroupRef.current.visible = smoothSat.current > 0.02;
      satGroupRef.current.scale.setScalar(Math.max(0.001, smoothSat.current));
      satGroupRef.current.rotation.y = t * 0.65;
      satGroupRef.current.rotation.z = 0.32;
    }

    // 9. STAGE 6 (NEXT): Expanded Apex Precision Halo (Emerges p = 0.84 -> 0.98)
    const apexBuild = smoothstep(0.84, 0.98, p);
    if (ringApexHaloRef.current) {
      ringApexHaloRef.current.visible = apexBuild > 0.01;
      ringApexHaloRef.current.scale.setScalar(Math.max(0.001, apexBuild));
      ringApexHaloRef.current.rotation.z -= delta * 0.16;
      ringApexHaloRef.current.rotation.x = 1.2 + Math.sin(t * 0.35) * 0.12;
    }
  });

  return (
    <Float speed={1.15} rotationIntensity={0.08} floatIntensity={0.08}>
      <group ref={rootRef}>
        {/* STAGE 0 RAW WIREFRAME SKELETON (Visible immediately at p=0) */}
        <mesh ref={rawSketchRef}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshBasicMaterial
            ref={rawMatRef}
            color="#d8cab8"
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* 18 RAW UNFORMED SHARDS THAT COALESCE INTO THE CORE */}
        {shardData.map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              shardRefs.current[idx] = el;
            }}
          >
            <tetrahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#c9a26a' : '#9ca3af'}
              metalness={0.55}
              roughness={0.55}
              wireframe={idx % 2 === 1}
            />
          </mesh>
        ))}

        {/* FORGED TITANIUM CORE (Solidifies Stage 2 -> Stage 3+) */}
        <mesh ref={solidCoreRef} visible={false}>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial
            ref={solidCoreMatRef}
            color="#d4d4d8"
            metalness={0.95}
            roughness={0.16}
          />
        </mesh>

        {/* ARCHITECTURAL CAD BLUEPRINT LATTICE */}
        <mesh ref={blueprintCageRef} visible={false}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshBasicMaterial
            color="#c9a26a"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* STAGE 2: CHAMPAGNE PRECISION RING */}
        <mesh ref={ringLearningRef} visible={false}>
          <torusGeometry args={[1.34, 0.025, 20, 108]} />
          <meshStandardMaterial
            color="#c9a26a"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* STAGE 3: BRUSHED TITANIUM OUTER GIMBAL */}
        <mesh ref={ringTitaniumRef} visible={false}>
          <torusGeometry args={[1.64, 0.036, 24, 120]} />
          <meshStandardMaterial
            color="#d4d4d8"
            metalness={0.96}
            roughness={0.14}
          />
        </mesh>

        {/* STAGE 4: CRIMSON TORQUE RING */}
        <mesh ref={ringCrimsonRef} visible={false}>
          <torusGeometry args={[1.08, 0.02, 16, 96]} />
          <meshStandardMaterial
            color="#dc143c"
            metalness={0.84}
            roughness={0.24}
            emissive="#4a0714"
            emissiveIntensity={0.55}
          />
        </mesh>

        {/* STAGE 4: M-BLUE PRECISION TELEMETRY RING */}
        <mesh ref={ringMBlueRef} visible={false}>
          <torusGeometry args={[1.49, 0.012, 12, 96]} />
          <meshStandardMaterial
            color="#2b7de9"
            metalness={0.86}
            roughness={0.2}
            emissive="#103668"
            emissiveIntensity={0.45}
          />
        </mesh>

        {/* STAGE 4: 6 MACHINED STATOR BLADES */}
        {statorAngles.map((_, idx) => (
          <mesh
            key={idx}
            visible={false}
            ref={(el) => {
              statorRefs.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.075, 0.36, 0.16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#e4e4e7' : '#27272a'}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}

        {/* STAGE 5: DUAL PRODUCT SATELLITES (FYNO & DWELLIO) */}
        <group ref={satGroupRef} visible={false}>
          <mesh position={[1.95, 0.16, 0]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#dc143c"
              metalness={0.86}
              roughness={0.2}
              emissive="#66081a"
              emissiveIntensity={0.7}
            />
          </mesh>
          <mesh position={[-1.95, -0.16, 0]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#c9a26a"
              metalness={0.9}
              roughness={0.2}
              emissive="#4f3b1f"
              emissiveIntensity={0.55}
            />
          </mesh>
        </group>

        {/* STAGE 6: APEX PRECISION HALO RING */}
        <mesh ref={ringApexHaloRef} visible={false}>
          <torusGeometry args={[2.06, 0.016, 14, 120]} />
          <meshStandardMaterial
            color="#f4ede2"
            metalness={0.94}
            roughness={0.16}
            emissive="#3b2f1d"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* PARTICLES THAT COALESCE FROM RAW CLOUD INTO PRECISION ORBIT */}
        <RawToBuiltParticles progressRef={progressRef} isCompact={isCompact} />
      </group>
    </Float>
  );
}

export default function EvolutionCore3D({
  isVisible = true,
  isCompact = false,
  progressRef,
  activeIndexRef,
  pointerRef,
}) {
  return (
    <Canvas
      dpr={isCompact ? 1 : [1, 1.35]}
      frameloop={isVisible ? 'always' : 'demand'}
      camera={{ position: [0, 0, isCompact ? 6.65 : 6.15], fov: 40 }}
      gl={{ antialias: !isCompact, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.48} />
      <hemisphereLight args={['#f4ede2', '#101014', isCompact ? 0.85 : 0.4]} />
      <directionalLight position={[4.5, 4, 4.5]} intensity={2.1} color="#f4ede2" />
      <pointLight position={[-3.5, -2.5, 2.5]} intensity={2.4} color="#dc143c" />
      <pointLight position={[3.2, 2.5, 2]} intensity={1.9} color="#2b7de9" />

      {/* Studio cubemap reflections on desktop only; mobile uses zero-FBO hemisphere lighting */}
      {!isCompact && (
        <Environment resolution={48}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#f4ede2"
            position={[0, 4, 3]}
            scale={[6, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#2b7de9"
            position={[4, 1, 2]}
            scale={[2.5, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#dc143c"
            position={[-4, -1.5, 2]}
            scale={[2.5, 3.5, 1]}
          />
        </Environment>
      )}

      <RawToEngineeredAssembly
        progressRef={progressRef}
        activeIndexRef={activeIndexRef}
        pointerRef={pointerRef}
        isCompact={isCompact}
      />
    </Canvas>
  );
}
