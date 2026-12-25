import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
import {
  WebGLErrorBoundary,
  useIsInViewport,
  usePrefersReducedMotion,
  useWebGLSupport,
} from './SceneShell';
import type { PrismAccent } from './FluxPrismScene';

const SHADER_PALETTES: Record<PrismAccent, { c1: string; c2: string; c3: string }> = {
  iris: { c1: '#150B2E', c2: '#5B28B5', c3: '#0C2D2E' },
  mint: { c1: '#071F1C', c2: '#1B8F72', c3: '#1B1142' },
  chrome: { c1: '#0F1018', c2: '#3B3F54', c3: '#261844' },
};

interface AtmosphereShaderProps {
  accent?: PrismAccent;
  className?: string;
}

/**
 * Atmospheric ShaderGradient fluid backdrop (`ruucm/shadergradient`).
 * Uses `lightType="3d"` to avoid external HDR CDN fetches, caps pixelDensity to 1,
 * and respects reduced-motion preferences & viewport visibility.
 */
export default function AtmosphereShader({
  accent = 'iris',
  className = '',
}: AtmosphereShaderProps) {
  const { ref: hostRef, inView } = useIsInViewport<HTMLDivElement>('160px');
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  const colors = SHADER_PALETTES[accent];

  const cssFallback = (
    <div
      aria-hidden="true"
      className="w-full h-full"
      style={{
        background: `radial-gradient(ellipse 75% 65% at 72% 40%, ${colors.c2}44, ${colors.c3}30 48%, #050508 82%)`,
      }}
    />
  );

  if (!webglSupported) {
    return (
      <div className={`w-full h-full ${className}`} aria-hidden="true">
        {cssFallback}
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`w-full h-full overflow-hidden pointer-events-none ${className}`}
    >
      <WebGLErrorBoundary fallback={cssFallback}>
        {inView ? (
          <ShaderGradientCanvas
            style={{ width: '100%', height: '100%' }}
            pixelDensity={1}
            fov={42}
            pointerEvents="none"
            powerPreference="low-power"
          >
            <ShaderGradient
              control="props"
              animate={reducedMotion ? 'off' : 'on'}
              type="waterPlane"
              shader="defaults"
              uSpeed={0.18}
              uStrength={2.2}
              uDensity={1.35}
              uFrequency={4.2}
              uAmplitude={0}
              positionX={0}
              positionY={0}
              positionZ={0}
              rotationX={52}
              rotationY={0}
              rotationZ={-18}
              color1={colors.c1}
              color2={colors.c2}
              color3={colors.c3}
              reflection={0.28}
              lightType="3d"
              brightness={1.18}
              grain="off"
              cAzimuthAngle={180}
              cPolarAngle={80}
              cDistance={3.6}
              cameraZoom={9.2}
            />
          </ShaderGradientCanvas>
        ) : (
          cssFallback
        )}
      </WebGLErrorBoundary>
    </div>
  );
}
