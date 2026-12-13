import { useEffect } from 'react';
import type { MotionValue } from 'motion/react';
import { useDeviceCapabilities } from '../../hooks/useSceneCapabilities';
import { SceneCanvasWrapper } from './SceneCanvasWrapper';
import { WeddingMandap3D } from './WeddingMandap3D';
import { CinematicCamera } from './CinematicCamera';
import { preloadMandapModels } from './LoadedModels';
import { StaticMandapFallback } from './StaticFallbacks';

interface LazyHeroCanvasProps {
  scrollProgress: MotionValue<number>;
}

export default function LazyHeroCanvas({ scrollProgress }: LazyHeroCanvasProps) {
  const caps = useDeviceCapabilities();

  useEffect(() => {
    preloadMandapModels();
  }, []);

  return (
    <SceneCanvasWrapper
      ariaLabel="Interactive 3D South Indian Wedding Mandap at Antony's Kalyana Veedu"
      cameraPosition={[0, 2.25, caps.isMobile ? 9.4 : 8.2]}
      fov={42}
      fallback={<StaticMandapFallback />}
    >
      <CinematicCamera
        scrollProgress={scrollProgress}
        reducedMotion={caps.reducedMotion}
        isMobile={caps.isMobile}
      />
      <WeddingMandap3D isMobile={caps.isMobile} reducedMotion={caps.reducedMotion} />
    </SceneCanvasWrapper>
  );
}
