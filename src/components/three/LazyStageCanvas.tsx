import type { StageThemeConfig } from '../../data/businessData';
import { useDeviceCapabilities } from '../../hooks/useSceneCapabilities';
import { SceneCanvasWrapper } from './SceneCanvasWrapper';
import { EventStagePreview3D } from './EventStagePreview3D';
import { StaticStageThemeFallback } from './StaticFallbacks';

interface LazyStageCanvasProps {
  theme: StageThemeConfig;
  resetCounter: number;
}

export default function LazyStageCanvas({ theme, resetCounter }: LazyStageCanvasProps) {
  const caps = useDeviceCapabilities();

  return (
    <SceneCanvasWrapper
      ariaLabel={`3D Wedding Stage Preview in ${theme.name} theme`}
      cameraPosition={[0, 2.25, caps.isMobile ? 8.2 : 7.1]}
      fov={42}
      fallback={<StaticStageThemeFallback theme={theme} />}
    >
      <EventStagePreview3D
        theme={theme}
        resetCounter={resetCounter}
        isMobile={caps.isMobile}
        reducedMotion={caps.reducedMotion}
      />
    </SceneCanvasWrapper>
  );
}
