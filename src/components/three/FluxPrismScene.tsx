import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import {
  OpticalFallback,
  StudioEnvironment,
  WebGLErrorBoundary,
  useIsInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './SceneShell';

export type PrismAccent = 'iris' | 'mint' | 'chrome';

const ACCENT_MAP: Record<PrismAccent, { primary: string; secondary: string; core: string }> = {
  iris: { primary: '#B87CFF', secondary: '#4FF0B7', core: '#191426' },
  mint: { primary: '#4FF0B7', secondary: '#B87CFF', core: '#11211C' },
  chrome: { primary: '#E8E6E1', secondary: '#B87CFF', core: '#1A1A22' },
};

const NODE_COUNT = 54;

interface PrismRigProps {
  accent: PrismAccent;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}

function PrismRig({ accent, reducedMotion, pointerRef, scrollRef }: PrismRigProps) {
  const palette = ACCENT_MAP[accent];
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const { camera } = useThree();

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const nodeSeeds = useMemo(() => {
    const items: Array<{ radius: number; theta: number; phi: number; speed: number; scale: number }> = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const golden = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
      items.push({
        radius: 2.35 + (i % 5) * 0.22,
        theta: golden,
        phi: azimuth,
        speed: 0.08 + (i % 4) * 0.03,
        scale: 0.018 + (i % 3) * 0.01,
      });
    }
    return items;
  }, []);

  // Pre-build diamond edge lines once
  const prismGeo = useMemo(() => new THREE.OctahedronGeometry(1.38, 0), []);
  const prismEdges = useMemo(() => new THREE.EdgesGeometry(prismGeo), [prismGeo]);

  useEffect(() => {
    return () => {
      prismGeo.dispose();
      prismEdges.dispose();
    };
  }, [prismGeo, prismEdges]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollProgress = scrollRef.current;

    if (groupRef.current) {
      const targetRotY = reducedMotion ? 0.55 : pointerRef.current.x * 0.45 + scrollProgress * 1.4;
      const targetRotX = reducedMotion ? 0.22 : -pointerRef.current.y * 0.25 + scrollProgress * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY + (reducedMotion ? 0 : t * 0.16),
        3.2,
        delta,
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        3.2,
        delta,
      );
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        -scrollProgress * 0.8,
        3,
        delta,
      );
    }

    if (outerRingRef.current && !reducedMotion) {
      outerRingRef.current.rotation.z += delta * 0.18;
      outerRingRef.current.rotation.x = Math.sin(t * 0.28) * 0.12 + 1.1;
    }

    if (innerRingRef.current && !reducedMotion) {
      innerRingRef.current.rotation.y -= delta * 0.26;
      innerRingRef.current.rotation.z = Math.cos(t * 0.22) * 0.15 + 0.5;
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y -= delta * 0.35;
      coreRef.current.rotation.x += delta * 0.15;
    }

    // Subtle pointer camera parallax
    const camTargetX = reducedMotion ? 0 : pointerRef.current.x * 0.5;
    const camTargetY = reducedMotion ? 0.1 : pointerRef.current.y * 0.3 + 0.1;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 2.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 2.5, delta);
    camera.lookAt(0, 0, 0);

    // Update orbital instanced nodes without allocations
    if (nodesRef.current) {
      for (let i = 0; i < NODE_COUNT; i++) {
        const s = nodeSeeds[i];
        const angle = s.phi + (reducedMotion ? 0 : t * s.speed);
        const r = s.radius;
        dummy.position.set(
          r * Math.sin(s.theta) * Math.cos(angle),
          r * Math.cos(s.theta) * 0.72,
          r * Math.sin(s.theta) * Math.sin(angle),
        );
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} scale={[1.05, 1.05, 1.05]}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.14}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Outer optical refractive diamond shell (Fluxurious Tech mark) */}
        <mesh geometry={prismGeo} scale={[0.92, 1.24, 0.92]}>
          {reducedMotion ? (
            <meshPhysicalMaterial
              color={palette.primary}
              metalness={0.25}
              roughness={0.12}
              transparent
              opacity={0.42}
              clearcoat={1}
            />
          ) : (
            <MeshTransmissionMaterial
              color="#FFFFFF"
              attenuationColor={palette.primary}
              attenuationDistance={2.2}
              thickness={1.4}
              roughness={0.08}
              transmission={0.96}
              ior={1.48}
              chromaticAberration={0.04}
              anisotropicBlur={0.08}
              resolution={128}
              samples={6}
              distortion={0.08}
              distortionScale={0.25}
              temporalDistortion={0.06}
            />
          )}
        </mesh>

        {/* Razor-sharp machined wireframe edges */}
        <lineSegments geometry={prismEdges} scale={[0.935, 1.255, 0.935]}>
          <lineBasicMaterial color={palette.primary} transparent opacity={0.52} />
        </lineSegments>

        {/* Inner brushed obsidian metallic core */}
        <mesh ref={coreRef} scale={[0.42, 0.56, 0.42]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={palette.core}
            metalness={0.92}
            roughness={0.18}
            emissive={palette.primary}
            emissiveIntensity={0.28}
          />
        </mesh>

        {/* Primary precision gyroscope ring */}
        <mesh ref={outerRingRef} rotation={[1.1, 0.25, 0]}>
          <torusGeometry args={[1.95, 0.016, 16, 128]} />
          <meshStandardMaterial
            color="#E8E6E1"
            metalness={0.96}
            roughness={0.16}
            emissive={palette.primary}
            emissiveIntensity={0.18}
          />
        </mesh>

        {/* Secondary counter-rotating mint/iris ring */}
        <mesh ref={innerRingRef} rotation={[0.48, 0.65, 0.5]}>
          <torusGeometry args={[1.64, 0.012, 16, 112]} />
          <meshStandardMaterial
            color={palette.secondary}
            metalness={0.8}
            roughness={0.22}
            emissive={palette.secondary}
            emissiveIntensity={0.45}
          />
        </mesh>
      </Float>

      {/* Instanced orbital coordinate constellation */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, NODE_COUNT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={palette.primary} transparent opacity={0.68} />
      </instancedMesh>
    </group>
  );
}

interface FluxPrismSceneProps {
  accent?: PrismAccent;
  className?: string;
}

export default function FluxPrismScene({ accent = 'iris', className = '' }: FluxPrismSceneProps) {
  const { ref: hostRef, inView } = useIsInViewport<HTMLDivElement>('160px');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <div className={className}>
        <OpticalFallback accentColor={ACCENT_MAP[accent].primary} />
      </div>
    );
  }

  return (
    <div ref={hostRef} className={`w-full h-full ${className}`} aria-hidden="true">
      <WebGLErrorBoundary fallback={<OpticalFallback accentColor={ACCENT_MAP[accent].primary} />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.08, 6.9], fov: 36, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          frameloop={inView ? 'always' : 'never'}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 5, 5]} intensity={1.8} color="#F5F3EE" />
          <pointLight
            position={[-4, -2, 3]}
            intensity={1.5}
            color={ACCENT_MAP[accent].primary}
            distance={14}
          />
          <pointLight
            position={[4, 2, -2]}
            intensity={1.1}
            color={ACCENT_MAP[accent].secondary}
            distance={12}
          />
          <StudioEnvironment accentHex={ACCENT_MAP[accent].primary} />
          <PrismRig
            accent={accent}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollRef={scrollRef}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
