import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  OpticalFallback,
  StudioEnvironment,
  WebGLErrorBoundary,
  useIsInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './SceneShell';

type CubeFinish = 'mint' | 'iris';

const FINISH_CONFIG: Record<CubeFinish, { hex: string; swatch: string; label: string }> = {
  mint: { hex: '#4FF0B7', swatch: '#4FF0B7', label: 'Mint' },
  iris: { hex: '#B87CFF', swatch: '#B87CFF', label: 'Iris' },
};

function InteractiveCube({ finish, reducedMotion }: { finish: CubeFinish; reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const cfg = FINISH_CONFIG[finish];

  const boxGeo = useMemo(() => new THREE.BoxGeometry(1.55, 1.55, 1.55), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(boxGeo), [boxGeo]);

  useEffect(() => {
    return () => {
      boxGeo.dispose();
      edgeGeo.dispose();
    };
  }, [boxGeo, edgeGeo]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.48;
      groupRef.current.rotation.z += delta * 0.28;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.7;
      innerRef.current.rotation.x += delta * 0.45;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.45, 0.65, 0]}>
      {/* Main physical machined cube honoring user's #4FF0B7 snippet */}
      <mesh geometry={boxGeo}>
        <meshPhysicalMaterial
          color={cfg.hex}
          metalness={0.32}
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Crisp architectural wireframe edges */}
      <lineSegments geometry={edgeGeo} scale={1.015}>
        <lineBasicMaterial color="#F5F3EE" transparent opacity={0.42} />
      </lineSegments>
      {/* Suspended inner obsidian diamond */}
      <mesh ref={innerRef} scale={0.55}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#0B0B12"
          metalness={0.92}
          roughness={0.16}
          emissive={cfg.hex}
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

interface StudioCubeSceneProps {
  className?: string;
}

export default function StudioCubeScene({ className = '' }: StudioCubeSceneProps) {
  const [finish, setFinish] = useState<CubeFinish>('mint');
  const [contextLost, setContextLost] = useState(false);
  const { ref: hostRef, inView } = useIsInViewport<HTMLDivElement>('120px');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  return (
    <div
      ref={hostRef}
      className={`optical-frame flex flex-col justify-between bg-panel/70 ${className}`}
    >
      <div className="px-4 py-3 border-b border-line flex items-center justify-between gap-3">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-muted">
          Interactive 3D · Drag to Rotate
        </span>
        <div
          className="inline-flex items-center gap-2"
          role="group"
          aria-label="3D cube finish color"
        >
          {(['mint', 'iris'] as CubeFinish[]).map((id) => {
            const item = FINISH_CONFIG[id];
            const active = finish === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFinish(id)}
                aria-pressed={active}
                aria-label={`${item.label} finish`}
                className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                  active ? 'border-ink scale-115' : 'border-line-strong opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: item.swatch }}
              />
            );
          })}
        </div>
      </div>

      <div className="w-full h-[210px] sm:h-[230px] relative cursor-grab active:cursor-grabbing">
        {!webglSupported || contextLost ? (
          <OpticalFallback accentColor={FINISH_CONFIG[finish].hex} label="3D Core Specimen" />
        ) : (
          <WebGLErrorBoundary
            fallback={<OpticalFallback accentColor={FINISH_CONFIG[finish].hex} />}
          >
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.25, 4.9], fov: 35 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              frameloop={inView ? 'always' : 'never'}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              <ambientLight intensity={0.4} />
              <directionalLight position={[3, 4, 4]} intensity={1.8} color="#F5F3EE" />
              <pointLight position={[-3, -1, 2]} intensity={1.1} color={FINISH_CONFIG[finish].hex} />
              <StudioEnvironment accentHex={FINISH_CONFIG[finish].hex} />
              <PresentationControls
                global={false}
                cursor
                snap
                speed={1.4}
                zoom={1}
                rotation={[0.1, -0.2, 0]}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 2, Math.PI / 2]}
              >
                <InteractiveCube finish={finish} reducedMotion={reducedMotion} />
              </PresentationControls>
              <ContactShadows
                position={[0, -1.65, 0]}
                opacity={0.42}
                scale={5}
                blur={2.4}
                far={4}
                frames={1}
                color={FINISH_CONFIG[finish].hex}
              />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </div>

      <div className="px-4 py-2.5 border-t border-line flex items-center justify-between font-mono text-[0.65rem] text-ink-muted">
        <span>R3F · Drei PresentationControls</span>
        <span className="text-mint">{FINISH_CONFIG[finish].swatch}</span>
      </div>
    </div>
  );
}
