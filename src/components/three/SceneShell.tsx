import { Component, type ErrorInfo, type ReactNode, useEffect, useRef, useState } from 'react';
import { Environment, Lightformer } from '@react-three/drei';

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

/**
 * Prevents any WebGL or shader runtime error from taking down the business UI.
 */
export class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully degrade to architectural SVG fallback
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useIsInViewport<T extends HTMLElement>(rootMargin = '120px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin, threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

interface StudioEnvironmentProps {
  accentHex?: string;
}

/**
 * Baked procedural studio softbox environment using Lightformers.
 * Zero external HDR CDN fetches, zero per-frame envmap cost (`frames={1}`).
 */
export function StudioEnvironment({ accentHex = '#B87CFF' }: StudioEnvironmentProps) {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={0.85}>
      <Lightformer
        form="rect"
        intensity={3.2}
        color="#F5F3EE"
        position={[0, 6, 3]}
        rotation={[Math.PI / 2.2, 0, 0]}
        scale={[12, 4, 1]}
      />
      <Lightformer
        form="ring"
        intensity={2.6}
        color={accentHex}
        position={[-6, 1.5, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={5}
      />
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#4FF0B7"
        position={[6, -1.5, -2]}
        rotation={[0, -Math.PI / 2.2, 0]}
        scale={[6, 3, 1]}
      />
      <Lightformer
        form="circle"
        intensity={1.6}
        color="#FFFFFF"
        position={[0, -5, 4]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={6}
      />
    </Environment>
  );
}

interface FallbackVisualProps {
  accentColor?: string;
  label?: string;
}

/**
 * Crisp geometric diamond fallback matching Fluxurious Tech's brand mark.
 */
export function OpticalFallback({ accentColor = '#B87CFF', label }: FallbackVisualProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 select-none">
      <svg
        width="124"
        height="124"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="opacity-85"
      >
        <circle cx="60" cy="60" r="46" stroke="rgba(245,243,238,0.14)" strokeWidth="1" />
        <ellipse
          cx="60"
          cy="60"
          rx="52"
          ry="20"
          transform="rotate(-24 60 60)"
          stroke={accentColor}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M60 16L94 60L60 104L26 60L60 16Z"
          stroke={accentColor}
          strokeWidth="1.6"
          fill="rgba(184,124,255,0.06)"
        />
        <path d="M60 40L75 60L60 80L45 60L60 40Z" fill="rgba(245,243,238,0.9)" />
      </svg>
      {label && (
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
          {label}
        </span>
      )}
    </div>
  );
}
