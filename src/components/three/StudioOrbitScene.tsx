import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  OpticalFallback,
  StudioEnvironment,
  WebGLErrorBoundary,
  useIsInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './SceneShell';

interface OrbitRigProps {
  activeStep: number;
  reducedMotion: boolean;
}

const RING_CONFIGS = [
  { radius: 1.55, tiltX: 0.42, tiltZ: 0.18, speed: 0.22 },
  { radius: 1.92, tiltX: -0.35, tiltZ: 0.48, speed: -0.18 },
  { radius: 2.28, tiltX: 0.68, tiltZ: -0.22, speed: 0.14 },
  { radius: 2.62, tiltX: -0.58, tiltZ: -0.38, speed: -0.11 },
  { radius: 2.98, tiltX: 0.22, tiltZ: 0.72, speed: 0.08 },
];

function OrbitRig({ activeStep, reducedMotion }: OrbitRigProps) {
  const monolithRef = useRef<THREE.Mesh>(null);
  const ringRefs = useRef<Array<THREE.Mesh | null>>([]);
  const gridPointsRef = useRef<THREE.InstancedMesh>(null);

  const dotCoords = useMemo(() => {
    const arr: Array<[number, number, number]> = [];
    for (let x = -4; x <= 4; x++) {
      for (let z = -4; z <= 4; z++) {
        arr.push([x * 0.9, -2.05, z * 0.9]);
      }
    }
    return arr;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const matrixInitialized = useRef(false);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    if (gridPointsRef.current && !matrixInitialized.current) {
      for (let i = 0; i < dotCoords.length; i++) {
        dummy.position.set(dotCoords[i][0], dotCoords[i][1], dotCoords[i][2]);
        dummy.scale.setScalar(0.025);
        dummy.updateMatrix();
        gridPointsRef.current.setMatrixAt(i, dummy.matrix);
      }
      gridPointsRef.current.instanceMatrix.needsUpdate = true;
      matrixInitialized.current = true;
    }

    if (monolithRef.current && !reducedMotion) {
      monolithRef.current.rotation.y += delta * 0.25;
    }

    for (let i = 0; i < RING_CONFIGS.length; i++) {
      const mesh = ringRefs.current[i];
      if (!mesh || reducedMotion) continue;
      mesh.rotation.z += delta * RING_CONFIGS[i].speed * (i === activeStep ? 1.8 : 1);
    }
  });

  return (
    <group>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        {/* Central studio diamond monolith */}
        <mesh ref={monolithRef} scale={[0.72, 1.05, 0.72]}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#11111A"
            metalness={0.92}
            roughness={0.14}
            clearcoat={1}
            emissive="#B87CFF"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Five orbital rings representing the 5 disciplined sprint stages */}
        {RING_CONFIGS.map((ring, idx) => {
          const isActive = idx === activeStep;
          const color = isActive ? '#4FF0B7' : '#B87CFF';
          return (
            <mesh
              key={idx}
              ref={(el) => {
                ringRefs.current[idx] = el;
              }}
              rotation={[ring.tiltX, 0, ring.tiltZ]}
            >
              <torusGeometry args={[ring.radius, isActive ? 0.028 : 0.012, 16, 120]} />
              <meshStandardMaterial
                color={isActive ? '#4FF0B7' : '#D5D4DF'}
                metalness={0.85}
                roughness={0.2}
                emissive={color}
                emissiveIntensity={isActive ? 0.85 : 0.14}
                transparent
                opacity={isActive ? 1 : 0.42}
              />
            </mesh>
          );
        })}
      </Float>

      {/* Subtle architectural datum coordinate plane */}
      <instancedMesh ref={gridPointsRef} args={[undefined, undefined, dotCoords.length]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color="#F5F3EE" transparent opacity={0.18} />
      </instancedMesh>
    </group>
  );
}

interface StudioOrbitSceneProps {
  activeStep: number;
}

export default function StudioOrbitScene({ activeStep }: StudioOrbitSceneProps) {
  const { ref: hostRef, inView } = useIsInViewport<HTMLDivElement>('120px');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);

  return (
    <div ref={hostRef} className="w-full h-full min-h-[320px] sm:min-h-[380px]">
      {!webglSupported || contextLost ? (
        <OpticalFallback accentColor="#4FF0B7" label="Studio Orbit" />
      ) : (
        <WebGLErrorBoundary fallback={<OpticalFallback accentColor="#4FF0B7" />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.15, 7.2], fov: 36 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={inView ? 'always' : 'never'}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <ambientLight intensity={0.35} />
            <directionalLight position={[5, 6, 5]} intensity={1.7} color="#F5F3EE" />
            <pointLight position={[-4, 1, 2]} intensity={1.4} color="#B87CFF" />
            <pointLight position={[3, -1, 3]} intensity={1.1} color="#4FF0B7" />
            <StudioEnvironment accentHex="#B87CFF" />
            <OrbitRig activeStep={activeStep} reducedMotion={reducedMotion} />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
