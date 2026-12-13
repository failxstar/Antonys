import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { MotionValue } from 'motion/react';
import * as THREE from 'three';
import { BridalThroneModel, KuthuvilakkuModel, MandapPillarModel } from './LoadedModels';
import { FloralCluster, FloralGarlandArc, HangingMograStrings } from './FloralDecoration3D';
import { FloatingPetals } from './FloatingPetals';

interface EventSceneControllerProps {
  scrollProgress: MotionValue<number>;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function EventSceneController({
  scrollProgress,
  isMobile = false,
  reducedMotion = false,
}: EventSceneControllerProps) {
  const { camera } = useThree();

  const mandapRef = useRef<THREE.Group>(null);
  const arrangementsRef = useRef<THREE.Group>(null);
  const servicesRef = useRef<THREE.Group>(null);
  const diningRef = useRef<THREE.Group>(null);
  const camPos = useRef(new THREE.Vector3(0, 2.2, 8.6));
  const camLook = useRef(new THREE.Vector3(0, 1.35, 0));

  useFrame((_, delta) => {
    const p = scrollProgress.get();

    // Camera choreography across 5 stages
    let targetX = 0;
    let targetY = 2.15;
    let targetZ = isMobile ? 9.0 : 7.8;
    let lookX = 0;
    let lookY = 1.35;

    if (p < 0.25) {
      // Stage 1: The Celebration (approach mandap)
      const k = p / 0.25;
      targetZ = THREE.MathUtils.lerp(8.8, 6.9, k);
      targetY = THREE.MathUtils.lerp(2.4, 2.0, k);
    } else if (p < 0.5) {
      // Stage 2: The Arrangements (expand outward to showcase florals & lighting)
      const k = (p - 0.25) / 0.25;
      targetX = THREE.MathUtils.lerp(0, -1.3, k);
      targetZ = THREE.MathUtils.lerp(6.9, 7.6, k);
      targetY = THREE.MathUtils.lerp(2.0, 2.25, k);
    } else if (p < 0.75) {
      // Stage 3: The Services (pan toward dining & music vignette)
      const k = (p - 0.5) / 0.25;
      targetX = THREE.MathUtils.lerp(-1.3, 2.1, k);
      targetZ = THREE.MathUtils.lerp(7.6, 7.2, k);
      lookX = THREE.MathUtils.lerp(0, 1.2, k);
    } else if (p < 0.9) {
      // Stage 4: The Experience (panoramic complete-event overview)
      const k = (p - 0.75) / 0.15;
      targetX = THREE.MathUtils.lerp(2.1, 0, k);
      targetY = THREE.MathUtils.lerp(2.25, 2.75, k);
      targetZ = THREE.MathUtils.lerp(7.2, 9.2, k);
      lookX = THREE.MathUtils.lerp(1.2, 0, k);
    } else {
      // Stage 5: The Booking (serene golden focal close-up)
      const k = (p - 0.9) / 0.1;
      targetX = 0;
      targetY = THREE.MathUtils.lerp(2.75, 1.85, k);
      targetZ = THREE.MathUtils.lerp(9.2, 6.2, k);
      lookY = THREE.MathUtils.lerp(1.35, 1.15, k);
    }

    const damp = reducedMotion ? 1 : Math.min(1, delta * 4.5);
    camPos.current.x = THREE.MathUtils.lerp(camPos.current.x, targetX, damp);
    camPos.current.y = THREE.MathUtils.lerp(camPos.current.y, targetY, damp);
    camPos.current.z = THREE.MathUtils.lerp(camPos.current.z, targetZ, damp);
    camLook.current.x = THREE.MathUtils.lerp(camLook.current.x, lookX, damp);
    camLook.current.y = THREE.MathUtils.lerp(camLook.current.y, lookY, damp);

    camera.position.copy(camPos.current);
    camera.lookAt(camLook.current);

    // Stage 1 -> 2 Mandap emergence
    if (mandapRef.current) {
      const mScale = THREE.MathUtils.clamp(0.84 + p * 0.4, 0.84, 1);
      mandapRef.current.scale.setScalar(mScale);
    }

    // Stage 2 Floral expansion
    if (arrangementsRef.current) {
      const aProgress = THREE.MathUtils.clamp((p - 0.14) / 0.22, 0.01, 1);
      arrangementsRef.current.scale.setScalar(aProgress);
    }

    // Stage 3 Services reveal (catering & Nadhaswaram dais)
    if (servicesRef.current) {
      const sProgress = THREE.MathUtils.clamp((p - 0.38) / 0.22, 0.01, 1);
      servicesRef.current.scale.setScalar(sProgress);
      servicesRef.current.position.y = THREE.MathUtils.lerp(-0.4, 0, sProgress);
    }

    if (diningRef.current && !reducedMotion) {
      diningRef.current.rotation.y = Math.sin(p * Math.PI * 2) * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={['#24060E']} />
      <fog attach="fog" args={['#24060E', 9, 21]} />

      <ambientLight intensity={0.68} color="#FFEBD0" />
      <hemisphereLight args={['#FFF4E0', '#380B17', 0.6]} />
      <spotLight
        position={[0, 6.8, 5.2]}
        angle={0.58}
        penumbra={0.75}
        intensity={28}
        color="#FFD591"
      />
      <pointLight position={[2.8, 2.2, 1.5]} intensity={3.8} color="#FFAC52" distance={8} />
      <pointLight position={[-2.8, 2.2, 1.5]} intensity={3.8} color="#FFAC52" distance={8} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[14, 40]} />
        <meshStandardMaterial color="#2C0812" roughness={0.7} />
      </mesh>

      {/* Core Mandap (Stage 1) */}
      <group ref={mandapRef}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[4.4, 0.2, 2.8]} />
          <meshStandardMaterial color="#F5EDE0" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.21, 0.2]}>
          <boxGeometry args={[2.1, 0.02, 2.6]} />
          <meshStandardMaterial color="#7A1931" roughness={0.82} />
        </mesh>
        <MandapPillarModel position={[-1.65, 0.2, 0.95]} scale={0.85} />
        <MandapPillarModel position={[1.65, 0.2, 0.95]} scale={0.85} />
        <MandapPillarModel position={[-1.65, 0.2, -0.95]} scale={0.85} />
        <MandapPillarModel position={[1.65, 0.2, -0.95]} scale={0.85} />
        <mesh position={[0, 3.05, 0]}>
          <boxGeometry args={[3.9, 0.2, 2.4]} />
          <meshStandardMaterial color="#5C1124" roughness={0.62} />
        </mesh>
        <mesh position={[0, 3.2, 0]}>
          <boxGeometry args={[4.05, 0.1, 2.5]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
        </mesh>
        <BridalThroneModel position={[0, 0.21, -0.25]} scale={0.85} />
        <KuthuvilakkuModel position={[-2.1, 0, 1.35]} scale={0.85} withLight />
        <KuthuvilakkuModel position={[2.1, 0, 1.35]} scale={0.85} withLight />
      </group>

      {/* Floral Arrangements (Stage 2) */}
      <group ref={arrangementsRef}>
        <FloralGarlandArc
          start={[-1.65, 2.9, 1.02]}
          end={[1.65, 2.9, 1.02]}
          sag={0.45}
          beadCount={15}
          sway={!reducedMotion}
        />
        <HangingMograStrings
          width={3.0}
          y={2.95}
          z={0.96}
          count={7}
          dropLength={0.55}
          reducedMotion={reducedMotion}
        />
        <FloralCluster position={[-2.3, 0.72, 0]} scale={1.05} />
        <FloralCluster position={[2.3, 0.72, 0]} scale={1.05} />
      </group>

      {/* Hospitality & Catering Vignette (Stage 3) */}
      <group ref={servicesRef} position={[3.15, 0, 0.35]}>
        <group ref={diningRef}>
          {/* Circular Banana-Leaf Feast Table */}
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.95, 0.95, 0.9, 20]} />
            <meshStandardMaterial color="#F7F1E5" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 0.06, 20]} />
            <meshStandardMaterial color="#7A1931" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.97, 0.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.85, 1]}>
            <circleGeometry args={[0.35, 14]} />
            <meshStandardMaterial color="#2E7437" roughness={0.48} />
          </mesh>
          <mesh position={[0, 1.04, -0.25]}>
            <cylinderGeometry args={[0.18, 0.14, 0.16, 12]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.85} roughness={0.22} />
          </mesh>
        </group>
      </group>

      <FloatingPetals
        count={isMobile ? 14 : 28}
        spreadX={8}
        spreadZ={5}
        height={4.6}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
