import { useEffect, useState, type RefObject } from 'react';

export interface DeviceCapabilities {
  isMobile: boolean;
  reducedMotion: boolean;
  isLowPower: boolean;
  dpr: [number, number];
}

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, reducedMotion: false, isLowPower: false, dpr: [1, 1.5] };
    }
    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const isLowPower = isMobile || cores <= 4;
    return {
      isMobile,
      reducedMotion,
      isLowPower,
      dpr: isMobile ? [1, 1.25] : [1, 1.75],
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const reducedMotion = motionQuery.matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const isLowPower = isMobile || cores <= 4;
      setCaps({
        isMobile,
        reducedMotion,
        isLowPower,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
      });
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    motionQuery.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return caps;
}

export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '180px'
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
