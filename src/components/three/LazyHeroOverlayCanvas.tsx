import { useDeviceCapabilities } from '../../hooks/useSceneCapabilities';
import { SceneCanvasWrapper } from './SceneCanvasWrapper';
import { FloatingPetals, GoldenParticles } from './FloatingPetals';

export default function LazyHeroOverlayCanvas() {
  const caps = useDeviceCapabilities();

  if (caps.reducedMotion) {
    return null;
  }

  return (
    <SceneCanvasWrapper
      ariaLabel="Floating flower petals and golden embers over Tamil wedding showcase"
      cameraPosition={[0, 2.0, 7.2]}
      fov={42}
      fallback={null}
    >
      <ambientLight intensity={0.85} color="#FFEBD2" />
      <directionalLight position={[2, 5, 4]} intensity={1.1} color="#FFD79A" />
      <FloatingPetals
        count={caps.isMobile ? 16 : 36}
        spreadX={9.5}
        spreadZ={4.5}
        height={5.4}
        colors={['#C9415A', '#E68A2E', '#FFF6E8', '#F4C430']}
        reducedMotion={caps.reducedMotion}
      />
      <GoldenParticles
        count={caps.isMobile ? 10 : 24}
        spreadX={8.5}
        spreadZ={4.0}
        height={4.8}
        reducedMotion={caps.reducedMotion}
      />
    </SceneCanvasWrapper>
  );
}
