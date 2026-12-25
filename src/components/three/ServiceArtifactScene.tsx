import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  OpticalFallback,
  StudioEnvironment,
  WebGLErrorBoundary,
  useIsInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './SceneShell';

export type ServiceId =
  | 'ui-ux-design'
  | 'frontend-development'
  | 'backend-database'
  | 'mobile-app-development'
  | 'fullstack-cloud'
  | 'ecommerce-payments'
  | 'ai-agents-chatbots'
  | 'seo-organic-growth';

const SERVICE_ACCENTS: Record<ServiceId, string> = {
  'ui-ux-design': '#B87CFF',
  'frontend-development': '#4FF0B7',
  'backend-database': '#8FA8FF',
  'mobile-app-development': '#D1A6FF',
  'fullstack-cloud': '#4FF0B7',
  'ecommerce-payments': '#7AEAC9',
  'ai-agents-chatbots': '#B87CFF',
  'seo-organic-growth': '#4FF0B7',
};

function ServiceSculpture({
  serviceId,
  reducedMotion,
}: {
  serviceId: ServiceId;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const accent = SERVICE_ACCENTS[serviceId];

  const cubeGridCoords = useMemo(() => {
    const coords: Array<[number, number, number]> = [];
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        coords.push([x * 0.62, 0, z * 0.62]);
      }
    }
    return coords;
  }, []);

  const barHeights = useMemo(() => [0.55, 0.85, 1.2, 1.6, 2.05], []);

  useFrame((state, rawDelta) => {
    if (!rootRef.current || reducedMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    rootRef.current.rotation.y += delta * 0.34;
    if (serviceId === 'frontend-development') {
      const t = state.clock.elapsedTime;
      const children = rootRef.current.children;
      for (let i = 0; i < children.length; i++) {
        children[i].position.y = Math.sin(t * 2.1 + i * 0.55) * 0.14;
      }
    }
  });

  if (serviceId === 'ui-ux-design') {
    // Stacked optical glass artboard planes
    return (
      <group ref={rootRef} rotation={[0.25, -0.5, 0.08]}>
        {[
          { z: -0.55, w: 1.9, h: 1.28, color: '#1A1A28', opacity: 0.9 },
          { z: -0.05, w: 1.72, h: 1.15, color: accent, opacity: 0.42 },
          { z: 0.45, w: 1.5, h: 1.0, color: '#F5F3EE', opacity: 0.18 },
        ].map((plane, i) => (
          <mesh key={i} position={[i * 0.1 - 0.1, i * 0.08 - 0.08, plane.z]}>
            <boxGeometry args={[plane.w, plane.h, 0.06]} />
            <meshPhysicalMaterial
              color={plane.color}
              metalness={0.25}
              roughness={0.14}
              transparent
              opacity={plane.opacity}
              clearcoat={1}
            />
          </mesh>
        ))}
        <mesh position={[0.42, 0.16, 0.65]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
        </mesh>
      </group>
    );
  }

  if (serviceId === 'frontend-development') {
    // Modular React component grid matrix pulsing in wave
    return (
      <group ref={rootRef} rotation={[0.38, -0.45, 0]}>
        {cubeGridCoords.map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <boxGeometry args={[0.44, idx % 2 === 0 ? 0.44 : 0.72, 0.44]} />
            <meshStandardMaterial
              color={idx === 4 ? accent : idx % 2 === 0 ? '#181824' : '#252536'}
              metalness={0.78}
              roughness={0.22}
              emissive={idx === 4 ? accent : '#000000'}
              emissiveIntensity={idx === 4 ? 0.45 : 0}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (serviceId === 'backend-database') {
    // Stacked cylindrical DB engine tiers + orbital ring
    return (
      <group ref={rootRef} rotation={[0.22, 0.3, 0]}>
        {[-0.65, 0, 0.65].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.34, 40]} />
            <meshStandardMaterial
              color={idx === 1 ? '#1C1D2E' : '#12121B'}
              metalness={0.88}
              roughness={0.2}
              emissive={accent}
              emissiveIntensity={idx === 1 ? 0.25 : 0.08}
            />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.38, 0.025, 16, 96]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.55} />
        </mesh>
      </group>
    );
  }

  if (serviceId === 'mobile-app-development') {
    // Sleek beveled mobile monolith slab + sensor halo
    return (
      <group ref={rootRef} rotation={[0.15, -0.4, 0.08]}>
        <mesh>
          <boxGeometry args={[1.05, 2.08, 0.16]} />
          <meshStandardMaterial color="#161622" metalness={0.92} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[0.88, 1.84]} />
          <meshPhysicalMaterial
            color={accent}
            metalness={0.35}
            roughness={0.08}
            transparent
            opacity={0.45}
            emissive={accent}
            emissiveIntensity={0.28}
          />
        </mesh>
        <mesh rotation={[1.25, 0.35, 0]}>
          <torusGeometry args={[1.45, 0.018, 16, 96]} />
          <meshStandardMaterial color="#4FF0B7" emissive="#4FF0B7" emissiveIntensity={0.45} />
        </mesh>
      </group>
    );
  }

  if (serviceId === 'fullstack-cloud') {
    // Concentric architecture layers anchored by vertical spine
    return (
      <group ref={rootRef} rotation={[0.28, -0.35, 0]}>
        <mesh>
          <cylinderGeometry args={[0.045, 0.045, 2.35, 16]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
        </mesh>
        {[-0.75, -0.15, 0.45, 0.95].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} rotation={[0, idx * 0.4, 0]}>
            <octahedronGeometry args={[1.05 - idx * 0.16, 0]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? '#181824' : accent}
              metalness={0.65}
              roughness={0.18}
              transparent
              opacity={idx % 2 === 0 ? 0.95 : 0.45}
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (serviceId === 'ecommerce-payments') {
    // Interlocking precision exchange torus rings
    return (
      <group ref={rootRef} rotation={[0.22, -0.45, 0.15]}>
        <mesh rotation={[0.45, 0.2, 0]} position={[-0.28, 0, 0]}>
          <torusGeometry args={[0.88, 0.14, 28, 84]} />
          <meshStandardMaterial color="#E8E6E1" metalness={0.94} roughness={0.15} />
        </mesh>
        <mesh rotation={[-0.45, 1.15, 0]} position={[0.28, 0, 0]}>
          <torusGeometry args={[0.88, 0.14, 28, 84]} />
          <meshStandardMaterial
            color={accent}
            metalness={0.72}
            roughness={0.2}
            emissive={accent}
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>
    );
  }

  if (serviceId === 'ai-agents-chatbots') {
    // Neural icosahedron core + orbiting signal satellites
    return (
      <group ref={rootRef}>
        <mesh>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#151520"
            metalness={0.85}
            roughness={0.22}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color={accent}
            metalness={0.2}
            roughness={0.1}
            emissive={accent}
            emissiveIntensity={0.55}
            clearcoat={1}
          />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 1.38, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 1.38]}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial color="#4FF0B7" emissive="#4FF0B7" emissiveIntensity={0.75} />
            </mesh>
          );
        })}
      </group>
    );
  }

  // SEO & Organic Growth: ascending bar-prism lattice
  return (
    <group ref={rootRef} rotation={[0.18, -0.5, 0]} position={[0, -0.65, 0]}>
      {barHeights.map((h, idx) => (
        <mesh key={idx} position={[(idx - 2) * 0.48, h / 2, (idx - 2) * 0.08]}>
          <boxGeometry args={[0.32, h, 0.32]} />
          <meshStandardMaterial
            color={idx >= 3 ? accent : '#1C1C28'}
            metalness={0.8}
            roughness={0.2}
            emissive={idx >= 3 ? accent : '#000000'}
            emissiveIntensity={idx === 4 ? 0.5 : idx === 3 ? 0.2 : 0}
          />
        </mesh>
      ))}
    </group>
  );
}

interface ServiceArtifactSceneProps {
  serviceId: ServiceId;
  label: string;
}

export default function ServiceArtifactScene({ serviceId, label }: ServiceArtifactSceneProps) {
  const { ref: hostRef, inView } = useIsInViewport<HTMLDivElement>('120px');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);
  const accent = SERVICE_ACCENTS[serviceId];

  return (
    <div ref={hostRef} className="optical-frame bg-stage/90 flex flex-col">
      <div className="px-4 py-2.5 border-b border-line flex items-center justify-between gap-3">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted truncate">
          Spatial Artifact · {label}
        </span>
        <span className="font-mono text-[0.65rem] text-mint shrink-0">Drag</span>
      </div>

      <div className="relative h-[250px] sm:h-[290px] w-full cursor-grab active:cursor-grabbing">
        {!webglSupported || contextLost ? (
          <OpticalFallback accentColor={accent} label={label} />
        ) : (
          <WebGLErrorBoundary fallback={<OpticalFallback accentColor={accent} label={label} />}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.35, 4.9], fov: 35 }}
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
              <directionalLight position={[4, 5, 4]} intensity={1.8} color="#F5F3EE" />
              <pointLight position={[-3.5, 1, 2]} intensity={1.2} color={accent} />
              <StudioEnvironment accentHex={accent} />
              <PresentationControls
                global={false}
                cursor
                snap
                speed={1.3}
                rotation={[0.05, 0, 0]}
                polar={[-Math.PI / 3.5, Math.PI / 3.5]}
                azimuth={[-Math.PI / 2, Math.PI / 2]}
              >
                <Float
                  speed={reducedMotion ? 0 : 1.5}
                  rotationIntensity={reducedMotion ? 0 : 0.1}
                  floatIntensity={reducedMotion ? 0 : 0.28}
                >
                  <ServiceSculpture serviceId={serviceId} reducedMotion={reducedMotion} />
                </Float>
              </PresentationControls>
              <ContactShadows
                position={[0, -1.6, 0]}
                opacity={0.4}
                scale={6}
                blur={2.5}
                far={4}
                frames={1}
                color={accent}
              />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </div>
    </div>
  );
}
