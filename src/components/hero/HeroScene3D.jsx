import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const EARTH_RADIUS = 0.92;
const GUJARAT_COORDS = { lat: 22.2587, lon: 71.1924 };

useTexture.preload('/textures/earth-map.png');
useTexture.preload('/textures/earth-bump.png');

const DATA_HUBS = [
  { name: 'New York', lat: 40.7128, lon: -74.006 },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194 },
  { name: 'London', lat: 51.5072, lon: -0.1276 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
];

function latLonToVector3(lat, lon, radius) {
  const theta = (90 - lat) * (Math.PI / 180);
  const phi = ((lon + 180) / 360) * Math.PI * 2;
  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

function createGreatCircleCurve(startLatLon, endLatLon, radius, maxAltitude) {
  const vStart = latLonToVector3(startLatLon.lat, startLatLon.lon, 1).normalize();
  const vEnd = latLonToVector3(endLatLon.lat, endLatLon.lon, 1).normalize();
  const angle = Math.acos(THREE.MathUtils.clamp(vStart.dot(vEnd), -1, 1));
  const altitude = maxAltitude * Math.max(0.35, angle / Math.PI);

  const pts = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Spherical-safe interpolation by normalizing linear blend (handle near-antipodal cleanly)
    const dir = new THREE.Vector3().lerpVectors(vStart, vEnd, t);
    if (dir.lengthSq() < 0.0001) {
      dir.set(0, 1, 0);
    } else {
      dir.normalize();
    }
    const r = radius + Math.sin(Math.PI * t) * altitude;
    pts.push(dir.multiplyScalar(r));
  }
  return new THREE.CatmullRomCurve3(pts);
}

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float rim = pow(0.66 - dot(normal, -viewDir), 2.8);
    vec3 crimsonGlow = vec3(0.92, 0.10, 0.26);
    vec3 paleHighlight = vec3(1.0, 0.45, 0.52);
    vec3 col = mix(crimsonGlow, paleHighlight, clamp(rim * 0.55, 0.0, 0.6));
    gl_FragColor = vec4(col, clamp(rim * 0.85, 0.0, 0.72));
  }
`;

function GujaratBeacon({ position }) {
  const pulseRef = useRef(null);

  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    const normal = position.clone().normalize();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return q;
  }, [position]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = (state.clock.getElapsedTime() * 0.85) % 1;
    const scale = 1 + t * 2.4;
    pulseRef.current.scale.set(scale, scale, 1);
    pulseRef.current.material.opacity = (1 - t) * 0.85;
  });

  return (
    <group position={position} quaternion={quaternion}>
      {/* Core Gujarat pinpoint */}
      <mesh>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshBasicMaterial color="#ff244c" transparent opacity={0.55} />
      </mesh>
      {/* Expanding radar ring */}
      <mesh ref={pulseRef} position={[0, 0, 0.005]}>
        <ringGeometry args={[0.032, 0.048, 32]} />
        <meshBasicMaterial
          color="#ff3b5c"
          side={THREE.DoubleSide}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

function DataSharingArcs({ isCompact = false }) {
  const packetRefs = useRef([]);

  const arcs = useMemo(() => {
    const routes = DATA_HUBS.map((hub, idx) => ({
      id: `gujarat-${hub.name}`,
      from: GUJARAT_COORDS,
      to: hub,
      speed: 0.24 + (idx % 3) * 0.07,
      offset: idx * 0.17,
      altitude: 0.24 + (idx % 2) * 0.06,
    }));

    // Additional cross-world data backbone links
    routes.push(
      {
        id: 'london-ny',
        from: DATA_HUBS[2],
        to: DATA_HUBS[0],
        speed: 0.28,
        offset: 0.35,
        altitude: 0.16,
      },
      {
        id: 'tokyo-sf',
        from: DATA_HUBS[3],
        to: DATA_HUBS[1],
        speed: 0.22,
        offset: 0.68,
        altitude: 0.2,
      }
    );

    const tubularSegments = isCompact ? 24 : 36;
    return routes.map((r) => {
      const curve = createGreatCircleCurve(r.from, r.to, EARTH_RADIUS + 0.01, r.altitude);
      const geometry = new THREE.TubeGeometry(curve, tubularSegments, 0.0042, 6, false);
      return { ...r, curve, geometry };
    });
  }, [isCompact]);

  const hubPositions = useMemo(
    () =>
      DATA_HUBS.map((hub) => ({
        name: hub.name,
        pos: latLonToVector3(hub.lat, hub.lon, EARTH_RADIUS + 0.012),
      })),
    []
  );

  useEffect(() => {
    return () => {
      arcs.forEach((a) => a.geometry.dispose());
    };
  }, [arcs]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    arcs.forEach((arc, i) => {
      const mesh = packetRefs.current[i];
      if (!mesh) return;
      const t = (elapsed * arc.speed + arc.offset) % 1;
      const pos = arc.curve.getPoint(t);
      mesh.position.copy(pos);
    });
  });

  return (
    <group>
      {arcs.map((arc, i) => (
        <group key={arc.id}>
          <mesh geometry={arc.geometry}>
            <meshBasicMaterial color="#dc143c" transparent opacity={0.52} />
          </mesh>
          <mesh
            ref={(el) => {
              packetRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.015, 10, 10]} />
            <meshBasicMaterial color="#ffe4e8" />
          </mesh>
        </group>
      ))}

      {/* Destination Hub Pinpoints */}
      {hubPositions.map((hub) => (
        <mesh key={hub.name} position={hub.pos}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshBasicMaterial color="#ff5270" />
        </mesh>
      ))}
    </group>
  );
}

function EarthGlobe({ consumeDragFrame, isCompact = false }) {
  const spinGroupRef = useRef(null);
  const [colorMap, bumpMap] = useTexture(
    ['/textures/earth-map.png', '/textures/earth-bump.png'],
    ([cMap, bMap]) => {
      cMap.colorSpace = THREE.SRGBColorSpace;
      cMap.anisotropy = isCompact ? 2 : 4;
      bMap.anisotropy = isCompact ? 2 : 4;
    }
  );

  const gujaratPosition = useMemo(
    () => latLonToVector3(GUJARAT_COORDS.lat, GUJARAT_COORDS.lon, EARTH_RADIUS + 0.012),
    []
  );

  useFrame((_, delta) => {
    if (!spinGroupRef.current) return;
    const step = consumeDragFrame();

    if (step.active) {
      spinGroupRef.current.rotation.y += step.dx;
      spinGroupRef.current.rotation.x = THREE.MathUtils.clamp(
        spinGroupRef.current.rotation.x + step.dy,
        -0.85,
        0.85
      );
    } else {
      spinGroupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group rotation={[0.08, 0, -0.32]}>
      {/* Interactive Rotating Earth Assembly (Gujarat starts centered forward) */}
      <group ref={spinGroupRef} rotation={[0.16, -2.78, 0]}>
        {/* Red Geometric Textured Earth Sphere */}
        <mesh>
          <sphereGeometry args={[EARTH_RADIUS, isCompact ? 32 : 56, isCompact ? 32 : 56]} />
          <meshStandardMaterial
            map={colorMap}
            bumpMap={bumpMap}
            bumpScale={0.03}
            emissiveMap={colorMap}
            emissive="#dc143c"
            emissiveIntensity={0.62}
            roughness={0.52}
            metalness={0.22}
          />
        </mesh>

        {/* Subtle Geometric Wireframe Geodesic Cage hugging Earth */}
        <mesh>
          <icosahedronGeometry args={[EARTH_RADIUS + 0.008, isCompact ? 1 : 2]} />
          <meshBasicMaterial
            color="#dc143c"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        {/* Gujarat Location Beacon */}
        <GujaratBeacon position={gujaratPosition} />

        {/* Live Data Transmission Arcs Across the World */}
        <DataSharingArcs isCompact={isCompact} />
      </group>

      {/* Atmospheric Crimson-Rim Fresnel Halo */}
      <mesh scale={1.065}>
        <sphereGeometry args={[EARTH_RADIUS, isCompact ? 28 : 44, isCompact ? 28 : 44]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          side={THREE.BackSide}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function TourbillonCore({ pointer, consumeDragFrame, isDraggingNow, introPhase, isCompact = false }) {
  const groupRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetScale =
        introPhase === 'writing'
          ? 0.45
          : introPhase === 'morphing'
          ? 1.06
          : 1;
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        0.09
      );
      groupRef.current.scale.setScalar(nextScale);

      if (!isDraggingNow()) {
        const targetX = (pointer.current?.y || 0) * 0.18;
        const targetY = (pointer.current?.x || 0) * 0.24;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetX,
          0.04
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetY,
          0.04
        );
      }
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
      ring1Ref.current.rotation.x += delta * 0.09;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.31;
      ring2Ref.current.rotation.z += delta * 0.14;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.27;
      ring3Ref.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.14} floatIntensity={0.28}>
      <group ref={groupRef}>
        {/* Outer brushed titanium ring (generous gap from Earth) */}
        <mesh ref={ring1Ref} rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[1.92, 0.044, isCompact ? 14 : 24, isCompact ? 64 : 112]} />
          <meshStandardMaterial
            color="#d8d8dc"
            metalness={0.96}
            roughness={0.14}
          />
        </mesh>

        {/* Middle precision chrome ring */}
        <mesh ref={ring2Ref} rotation={[-0.6, 0.8, 0.3]}>
          <torusGeometry args={[1.62, 0.032, isCompact ? 12 : 20, isCompact ? 56 : 96]} />
          <meshStandardMaterial
            color="#9e9ea6"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* Inner crimson-accented gimbal ring (clear radial gap around Earth 0.92) */}
        <mesh ref={ring3Ref} rotation={[1.1, -0.35, 0.5]}>
          <torusGeometry args={[1.34, 0.022, isCompact ? 12 : 16, isCompact ? 52 : 84]} />
          <meshStandardMaterial
            color="#dc143c"
            metalness={0.78}
            roughness={0.28}
            emissive="#580614"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Larger Red Geometric Earth with Gujarat Dot & Data Arcs */}
        <EarthGlobe consumeDragFrame={consumeDragFrame} isCompact={isCompact} />
      </group>
    </Float>
  );
}

export default function HeroScene3D({
  isVisible,
  active = true,
  isCompact = false,
  introPhase = 'done',
  pointer,
  consumeDragFrame,
  isDraggingNow,
}) {
  const [envReady, setEnvReady] = useState(false);

  // Defer 6-face cubemap Environment FBO until after initial WebGL mount so docking never hitches
  useEffect(() => {
    if (isCompact) return undefined;
    const t = setTimeout(() => setEnvReady(true), 220);
    return () => clearTimeout(t);
  }, [isCompact]);

  return (
    <Canvas
      dpr={isCompact ? 1 : [1, 1.5]}
      frameloop={isVisible && active ? 'always' : 'demand'}
      camera={{ position: [0, 0, 6.15], fov: 42 }}
      gl={{ antialias: !isCompact, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#f8fafc', '#180c12', isCompact || !envReady ? 0.9 : 0.4]} />
      <directionalLight position={[4.5, 3.8, 4.5]} intensity={2.3} color="#ffffff" />
      <pointLight position={[-3.8, -2, 2.5]} intensity={3.2} color="#dc143c" />
      <pointLight position={[2.5, 3, -2]} intensity={1.5} color="#f8fafc" />

      {/* Studio cubemap reflections on desktop after first frame; mobile uses zero-FBO hemisphere lighting */}
      {!isCompact && envReady && (
        <Environment resolution={48}>
          <Lightformer
            form="rect"
            intensity={2.5}
            color="#ffffff"
            position={[0, 4, 3]}
            scale={[6, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#dc143c"
            position={[-4, -1, 2]}
            scale={[3, 4, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#d4d4d8"
            position={[3, 0, -3]}
            scale={4}
          />
        </Environment>
      )}

      <TourbillonCore
        pointer={pointer}
        consumeDragFrame={consumeDragFrame}
        isDraggingNow={isDraggingNow}
        introPhase={introPhase}
        isCompact={isCompact}
      />
    </Canvas>
  );
}
