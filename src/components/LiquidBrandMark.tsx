import { useState } from 'react';
import { LiquidMetal } from '@paper-design/shaders-react';
import {
  WebGLErrorBoundary,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './three/SceneShell';

interface LiquidBrandMarkProps {
  className?: string;
}

/**
 * ONE signature brand interaction inspired by `paper-design/liquid-logo`.
 * Renders Fluxurious Tech's authentic wordmark mask through a real-time
 * liquid metallic chrome fragment shader (`@paper-design/shaders-react`).
 */
export default function LiquidBrandMark({ className = '' }: LiquidBrandMarkProps) {
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [hovered, setHovered] = useState(false);

  const fallback = (
    <div className="w-full h-full flex items-center justify-center px-6">
      <img
        src="/assets/logo.png"
        alt="Fluxurious Tech"
        className="w-full max-w-[440px] h-auto object-contain opacity-95"
      />
    </div>
  );

  return (
    <div
      className={`relative optical-frame overflow-hidden bg-[#08080D] ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="px-4 py-2.5 border-b border-line flex items-center justify-between gap-3">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
          Signature Mark · Liquid Metal
        </span>
        <span className="font-mono text-[0.65rem] text-mint">
          {reducedMotion ? 'Reduced Motion' : hovered ? 'Fluid Active' : 'Hover'}
        </span>
      </div>

      <div className="relative h-[165px] sm:h-[195px] w-full flex items-center justify-center">
        {!webglSupported ? (
          fallback
        ) : (
          <WebGLErrorBoundary fallback={fallback}>
            <LiquidMetal
              image="/assets/logo.png"
              colorBack="#08080D"
              colorTint="#D8C2FF"
              repetition={2.6}
              softness={0.14}
              shiftRed={0.32}
              shiftBlue={0.38}
              distortion={hovered ? 0.14 : 0.06}
              contour={0.48}
              angle={72}
              speed={reducedMotion ? 0 : hovered ? 1.15 : 0.55}
              scale={0.78}
              style={{ width: '100%', height: '100%' }}
            />
          </WebGLErrorBoundary>
        )}
      </div>

      <div className="px-4 py-2 border-t border-line flex items-center justify-between font-mono text-[0.64rem] text-ink-muted">
        <span>Authentic Wordmark Mask</span>
        <span>paper-design/shaders</span>
      </div>
    </div>
  );
}
