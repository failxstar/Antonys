import type { MotionValue } from 'motion/react';
import { useDeviceCapabilities } from '../../hooks/useSceneCapabilities';
import { SceneCanvasWrapper } from './SceneCanvasWrapper';
import { EventSceneController } from './EventSceneController';
import { StaticMandapFallback } from './StaticFallbacks';

interface LazyStoryCanvasProps {
  scrollProgress: MotionValue<number>;
}

export default function LazyStoryCanvas({ scrollProgress }: LazyStoryCanvasProps) {
  const caps = useDeviceCapabilities();

  return (
    <SceneCanvasWrapper
      ariaLabel="Scroll-guided 3D journey through Antony's Kalyana Veedu celebration stages"
      cameraPosition={[0, 2.2, 8.6]}
      fov={42}
      fallback={<StaticMandapFallback />}
    >
      <EventSceneController
        scrollProgress={scrollProgress}
        isMobile={caps.isMobile}
        reducedMotion={caps.reducedMotion}
      />
    </SceneCanvasWrapper>
  );
}
