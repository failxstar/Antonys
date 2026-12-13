import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { MotionValue } from 'motion/react';
import * as THREE from 'three';

interface CinematicCameraProps {
  scrollProgress: MotionValue<number>;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

export function CinematicCamera({
  scrollProgress,
  reducedMotion = false,
  isMobile = false,
}: CinematicCameraProps) {
  const { camera, pointer } = useThree();
  const targetLookAt = useRef(new THREE.Vector3(0, 1.45, 0));
  const currentPos = useRef(new THREE.Vector3(0, 2.3, isMobile ? 9.4 : 8.2));

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scroll = scrollProgress.get();

    // Smoothly glide inward along the ceremonial aisle as user scrolls the hero
    const baseZ = THREE.MathUtils.lerp(isMobile ? 9.4 : 8.2, isMobile ? 6.6 : 5.4, scroll);
    const baseY = THREE.MathUtils.lerp(2.25, 1.72, scroll);
    const lookY = THREE.MathUtils.lerp(1.42, 1.28, scroll);

    // Subtle organic breathing motion (disabled under prefers-reduced-motion)
    const driftX = reducedMotion ? 0 : Math.sin(t * 0.24) * 0.42;
    const driftY = reducedMotion ? 0 : Math.cos(t * 0.19) * 0.12;
    const mouseX = reducedMotion || isMobile ? 0 : pointer.x * 0.38;
    const mouseY = reducedMotion || isMobile ? 0 : pointer.y * 0.16;

    const desiredX = driftX + mouseX;
    const desiredY = baseY + driftY + mouseY;

    const damp = Math.min(1, delta * 3.2);
    currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, desiredX, damp);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, desiredY, damp);
    currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, baseZ, damp);

    camera.position.copy(currentPos.current);
    targetLookAt.current.set(0, lookY, 0);
    camera.lookAt(targetLookAt.current);
  });

  return null;
}
