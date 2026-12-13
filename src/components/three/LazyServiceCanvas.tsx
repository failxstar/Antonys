import type { ServiceSceneId } from '../../data/businessData';
import { useDeviceCapabilities } from '../../hooks/useSceneCapabilities';
import { SceneCanvasWrapper } from './SceneCanvasWrapper';
import { ServiceShowcaseStage3D } from './ServiceScenes3D';
import { StaticMandapFallback } from './StaticFallbacks';

interface LazyServiceCanvasProps {
  activeService: ServiceSceneId;
  serviceTitle: string;
}

export default function LazyServiceCanvas({
  activeService,
  serviceTitle,
}: LazyServiceCanvasProps) {
  const caps = useDeviceCapabilities();

  return (
    <SceneCanvasWrapper
      ariaLabel={`3D preview for ${serviceTitle}`}
      cameraPosition={[0, 2.15, caps.isMobile ? 6.6 : 5.6]}
      fov={42}
      fallback={<StaticMandapFallback title={serviceTitle} />}
    >
      <ServiceShowcaseStage3D
        activeService={activeService}
        isMobile={caps.isMobile}
        reducedMotion={caps.reducedMotion}
      />
    </SceneCanvasWrapper>
  );
}
