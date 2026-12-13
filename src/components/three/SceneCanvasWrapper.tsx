import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Canvas } from '@react-three/fiber';
import {
  detectWebGLSupport,
  useDeviceCapabilities,
  useInViewport,
} from '../../hooks/useSceneCapabilities';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Gracefully fall back to static visual representation
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneCanvasWrapperProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  frameloop?: 'always' | 'demand';
  ariaLabel: string;
}

export function SceneCanvasWrapper({
  children,
  fallback,
  className = 'w-full h-full',
  cameraPosition = [0, 2.2, 8.2],
  fov = 42,
  frameloop = 'always',
  ariaLabel,
}: SceneCanvasWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef);
  const caps = useDeviceCapabilities();
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  if (webglReady === false) {
    return (
      <div ref={containerRef} className={className} role="img" aria-label={ariaLabel}>
        {fallback}
      </div>
    );
  }

  const effectiveFrameloop = !inView
    ? 'never'
    : caps.reducedMotion && frameloop === 'always'
      ? 'demand'
      : frameloop;

  return (
    <div ref={containerRef} className={`relative ${className}`} role="img" aria-label={ariaLabel}>
      <CanvasErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          {webglReady !== null && (
            <Canvas
              shadows={!caps.isMobile}
              dpr={caps.dpr}
              frameloop={effectiveFrameloop}
              camera={{ position: cameraPosition, fov, near: 0.1, far: 60 }}
              gl={{
                antialias: !caps.isLowPower,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              onCreated={({ gl }) => {
                gl.toneMappingExposure = 1.08;
              }}
            >
              {children}
            </Canvas>
          )}
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
