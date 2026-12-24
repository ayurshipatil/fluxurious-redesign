import { useEffect, useRef, useState } from 'react';
import { animate, cancelFrame, frame } from 'motion';
import { threeEffect } from 'motion/three';
import * as THREE from 'three';

let isThreeEffectRegistered = false;
function ensureThreeEffect() {
  if (!isThreeEffectRegistered) {
    animate.addEffect(threeEffect);
    isThreeEffectRegistered = true;
  }
}

type CubeFinish = {
  id: 'mint' | 'iris';
  label: string;
  hex: number;
  swatch: string;
};

const FINISHES: CubeFinish[] = [
  { id: 'mint', label: 'Mint', hex: 0x4ff0b7, swatch: '#4FF0B7' },
  { id: 'iris', label: 'Iris', hex: 0xc892ff, swatch: '#C892FF' },
];

interface StudioCubeProps {
  className?: string;
}

/**
 * Interactive 3D cube driven by Three.js + Motion's `threeEffect` and frameloop.
 * Placed inside the obsidian Core Offerings band as a real-time engineering specimen.
 */
export function StudioCube({ className = '' }: StudioCubeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<THREE.MeshPhongMaterial | null>(null);
  const [activeFinish, setActiveFinish] = useState<CubeFinish['id']>('mint');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const finish = FINISHES.find((item) => item.id === activeFinish) ?? FINISHES[0];
    if (materialRef.current) {
      materialRef.current.color.setHex(finish.hex);
    }
  }, [activeFinish]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    ensureThreeEffect();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(25, width / height, 0.1, 1000);
    camera.position.z = 5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry(1.18, 1.18, 1.18);
    const initialFinish = FINISHES[0];
    const material = new THREE.MeshPhongMaterial({
      color: initialFinish.hex,
      shininess: 65,
      specular: 0xffffff,
    });
    materialRef.current = material;

    const cube = new THREE.Mesh(geometry, material);
    cube.rotation.set(0.45, 0.65, 0);

    // Subtle crisp wireframe edge definition matching the architectural grid
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.24,
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    cube.add(wireframe);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.6);
    directionalLight.position.set(2, 2, 2);
    const rimLight = new THREE.DirectionalLight(0xc892ff, 0.45);
    rimLight.position.set(-2.5, -1.5, 1.5);
    const ambientLight = new THREE.AmbientLight(0x404040, 3);

    scene.add(ambientLight, directionalLight, rimLight, cube);

    const renderLoop = () => renderer.render(scene, camera);
    frame.render(renderLoop, true);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let motionControls: ReturnType<typeof animate> | null = null;
    if (!prefersReducedMotion) {
      motionControls = animate(
        cube,
        { rotateY: 360, rotateZ: 360 },
        { duration: 10, repeat: Infinity, ease: 'linear' },
      );
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = Math.max(Math.round(entry.contentRect.width), 1);
        const nextHeight = Math.max(Math.round(entry.contentRect.height), 1);
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(nextWidth, nextHeight);
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      motionControls?.stop();
      cancelFrame(renderLoop);
      materialRef.current = null;
      edges.dispose();
      lineMaterial.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`border border-line-dark bg-obsidian-soft/60 flex flex-col justify-between ${className}`}
    >
      <div className="px-4 py-2.5 border-b border-line-dark flex items-center justify-between gap-3">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-on-dark-muted">
          WebGL · Motion 3D
        </span>
        <div
          className="inline-flex items-center gap-1.5"
          role="group"
          aria-label="3D cube finish color"
        >
          {FINISHES.map((finish) => {
            const active = activeFinish === finish.id;
            return (
              <button
                key={finish.id}
                type="button"
                onClick={() => setActiveFinish(finish.id)}
                aria-pressed={active}
                aria-label={`${finish.label} finish`}
                className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                  active ? 'border-paper scale-110' : 'border-line-dark opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: finish.swatch }}
              />
            );
          })}
        </div>
      </div>

      <div
        ref={containerRef}
        className="w-full h-[180px] sm:h-[200px] flex items-center justify-center relative"
        aria-label="Rotating 3D engineering cube rendered with Three.js and Motion"
        role="img"
      >
        {webglUnavailable && (
          <svg
            width="72"
            height="72"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M32 6L56 19.5V44.5L32 58L8 44.5V19.5L32 6Z"
              stroke={activeFinish === 'mint' ? '#4FF0B7' : '#C892FF'}
              strokeWidth="2"
            />
            <path
              d="M32 6V58M8 19.5L32 33L56 19.5"
              stroke="#F6F4EF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </div>

      <div className="px-4 py-2 border-t border-line-dark flex items-center justify-between font-mono text-[0.65rem] text-ink-on-dark-muted">
        <span>three.js + motion/three</span>
        <span>60fps</span>
      </div>
    </div>
  );
}
