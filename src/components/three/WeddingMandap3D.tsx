import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BridalThroneModel,
  KalashUrnModel,
  KuthuvilakkuModel,
  MandapPillarModel,
} from './LoadedModels';
import {
  FloralCluster,
  FloralGarlandArc,
  HangingMograStrings,
  KolamFloor,
  PlantainTree,
} from './FloralDecoration3D';
import { FloatingPetals, GoldenParticles, LightRays } from './FloatingPetals';

interface WeddingMandap3DProps {
  isMobile?: boolean;
  reducedMotion?: boolean;
  miniature?: boolean;
}

export function WeddingMandap3D({
  isMobile = false,
  reducedMotion = false,
  miniature = false,
}: WeddingMandap3DProps) {
  const plinthRef = useRef<THREE.Group>(null);
  const pillarsRef = useRef<THREE.Group>(null);
  const canopyRef = useRef<THREE.Group>(null);
  const decorRef = useRef<THREE.Group>(null);
  const warmKeyRef = useRef<THREE.SpotLight>(null);

  // Progressive entrance reveal + soft lighting transition
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const reveal = reducedMotion || miniature ? 1 : Math.min(1, t / 1.9);
    const ease = 1 - Math.pow(1 - reveal, 3);

    if (plinthRef.current) {
      plinthRef.current.position.y = THREE.MathUtils.lerp(-0.28, 0, ease);
    }
    if (pillarsRef.current) {
      const pEase = reducedMotion || miniature ? 1 : Math.min(1, Math.max(0, (t - 0.15) / 1.4));
      const smooth = 1 - Math.pow(1 - pEase, 3);
      pillarsRef.current.scale.y = THREE.MathUtils.lerp(0.75, 1, smooth);
    }
    if (canopyRef.current) {
      const cEase = reducedMotion || miniature ? 1 : Math.min(1, Math.max(0, (t - 0.35) / 1.4));
      const smooth = 1 - Math.pow(1 - cEase, 3);
      canopyRef.current.position.y = THREE.MathUtils.lerp(0.45, 0, smooth);
    }
    if (decorRef.current) {
      const dEase = reducedMotion || miniature ? 1 : Math.min(1, Math.max(0, (t - 0.5) / 1.4));
      const smooth = 1 - Math.pow(1 - dEase, 3);
      decorRef.current.scale.setScalar(THREE.MathUtils.lerp(0.86, 1, smooth));
    }
    if (warmKeyRef.current && !reducedMotion) {
      warmKeyRef.current.intensity = 28 + Math.sin(t * 0.9) * 3.5;
    }
  });

  const pillarX = 2.15;
  const pillarZ = 1.2;

  return (
    <group scale={miniature ? 0.62 : 1}>
      {/* Warm atmospheric lighting */}
      <color attach="background" args={['#24060E']} />
      <fog attach="fog" args={['#24060E', 10, 24]} />

      <ambientLight intensity={0.62} color="#FFE9CA" />
      <hemisphereLight args={['#FFF2D9', '#3D0D1A', 0.7]} />
      <spotLight
        ref={warmKeyRef}
        position={[0, 7.2, 4.8]}
        angle={0.55}
        penumbra={0.75}
        intensity={28}
        color="#FFD591"
        castShadow={!isMobile && !miniature}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3.6, 2.8, 2.2]} intensity={4.5} color="#FFAE52" distance={10} />
      <pointLight position={[3.6, 2.8, 2.2]} intensity={4.5} color="#FFAE52" distance={10} />

      {/* Venue granite floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[16, 48]} />
        <meshStandardMaterial color="#2D0913" roughness={0.68} metalness={0.14} />
      </mesh>

      {/* Stepped Mandap Plinth */}
      <group ref={plinthRef}>
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <boxGeometry args={[6.4, 0.16, 3.9]} />
          <meshStandardMaterial color="#EFE5D4" roughness={0.52} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.21, 0]} receiveShadow>
          <boxGeometry args={[5.8, 0.12, 3.4]} />
          <meshStandardMaterial color="#F7F1E5" roughness={0.48} metalness={0.06} />
        </mesh>
        {/* Champagne gold trim around stage edge */}
        <mesh position={[0, 0.275, 1.71]}>
          <boxGeometry args={[5.86, 0.035, 0.04]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.82} roughness={0.25} />
        </mesh>
        {/* Burgundy ceremonial runner carpet */}
        <mesh position={[0, 0.275, 0.5]} receiveShadow>
          <boxGeometry args={[2.5, 0.02, 4.2]} />
          <meshStandardMaterial color="#6D1227" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.287, 0.5]}>
          <boxGeometry args={[2.62, 0.01, 4.24]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.65} roughness={0.32} />
        </mesh>
        <KolamFloor position={[0, 0.01, 2.65]} radius={1.25} />
      </group>

      {/* Four South Indian Temple Mandap Pillars */}
      <group ref={pillarsRef} position={[0, 0.27, 0]}>
        <MandapPillarModel position={[-pillarX, 0, pillarZ]} />
        <MandapPillarModel position={[pillarX, 0, pillarZ]} />
        <MandapPillarModel position={[-pillarX, 0, -pillarZ]} />
        <MandapPillarModel position={[pillarX, 0, -pillarZ]} />
      </group>

      {/* Overhead Carved Canopy, Velvet Drapes & Floral Torana */}
      <group ref={canopyRef}>
        {/* Main gilded architrave */}
        <mesh position={[0, 3.68, 0]} castShadow>
          <boxGeometry args={[5.15, 0.24, 3.1]} />
          <meshStandardMaterial color="#5C1124" roughness={0.62} />
        </mesh>
        <mesh position={[0, 3.84, 0]}>
          <boxGeometry args={[5.35, 0.14, 3.25]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.26} />
        </mesh>
        {/* Temple Gopuram-inspired stepped crown */}
        <mesh position={[0, 4.06, 0]}>
          <boxGeometry args={[3.6, 0.24, 2.2]} />
          <meshStandardMaterial color="#7A1931" roughness={0.55} />
        </mesh>
        <mesh position={[0, 4.24, 0]}>
          <boxGeometry args={[2.2, 0.18, 1.4]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.82} roughness={0.24} />
        </mesh>
        <mesh position={[0, 4.46, 0]}>
          <coneGeometry args={[0.22, 0.36, 12]} />
          <meshStandardMaterial color="#E6C27A" metalness={0.88} roughness={0.2} />
        </mesh>

        {/* Backdrop Silk Curtain Wall */}
        <mesh position={[0, 1.95, -1.32]} receiveShadow>
          <planeGeometry args={[5.4, 3.35]} />
          <meshStandardMaterial color="#4A0D1C" roughness={0.86} />
        </mesh>
        {/* Pleated Champagne & Ivory Swag Panels */}
        {[-1.95, -1.0, 0, 1.0, 1.95].map((x, idx) => (
          <mesh key={idx} position={[x, 1.98, -1.27]}>
            <cylinderGeometry args={[0.24, 0.28, 3.2, 10, 1, false, -Math.PI / 2, Math.PI]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#7A1931' : '#F4ECDD'}
              roughness={0.78}
            />
          </mesh>
        ))}

        {/* Floral Garlands & Hanging Mogra */}
        <FloralGarlandArc
          start={[-pillarX, 3.45, pillarZ + 0.08]}
          end={[0, 3.45, pillarZ + 0.08]}
          sag={0.52}
          beadCount={13}
          colors={['#E67E22', '#F4C430', '#FFF9EE', '#C02942']}
          sway={!reducedMotion}
        />
        <FloralGarlandArc
          start={[0, 3.45, pillarZ + 0.08]}
          end={[pillarX, 3.45, pillarZ + 0.08]}
          sag={0.52}
          beadCount={13}
          colors={['#E67E22', '#F4C430', '#FFF9EE', '#C02942']}
          sway={!reducedMotion}
        />
        <FloralGarlandArc
          start={[-1.9, 3.42, -1.18]}
          end={[1.9, 3.42, -1.18]}
          sag={0.44}
          beadCount={17}
          colors={['#FFF9EE', '#E8A8B8', '#E67E22']}
          sway={!reducedMotion}
        />

        <HangingMograStrings
          width={3.8}
          y={3.52}
          z={pillarZ + 0.02}
          count={isMobile ? 7 : 11}
          dropLength={0.72}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Ceremonial Centrepiece, Lamps, Kalash & Plantains */}
      <group ref={decorRef}>
        <BridalThroneModel
          position={[0, 0.27, -0.35]}
          frameColor="#D9B36C"
          cushionColor="#FAF4E8"
        />

        {/* Brass Kuthuvilakku Oil Lamps flanking entrance */}
        <KuthuvilakkuModel
          position={[-2.55, 0.02, 1.95]}
          scale={0.95}
          withLight={!miniature}
          lightIntensity={1.6}
        />
        <KuthuvilakkuModel
          position={[2.55, 0.02, 1.95]}
          scale={0.95}
          withLight={!miniature}
          lightIntensity={1.6}
        />

        {/* Auspicious Brass Kalash Urns on Altar Steps */}
        <KalashUrnModel position={[-1.05, 0.28, 1.25]} scale={0.78} />
        <KalashUrnModel position={[1.05, 0.28, 1.25]} scale={0.78} />

        {/* Floral Pedestal Bouquets */}
        <FloralCluster
          position={[-2.95, 0.72, 0.2]}
          scale={1.15}
          colors={['#C02942', '#F4C430', '#FFF9EE']}
        />
        <FloralCluster
          position={[2.95, 0.72, 0.2]}
          scale={1.15}
          colors={['#C02942', '#F4C430', '#FFF9EE']}
        />
        <mesh position={[-2.95, 0.36, 0.2]}>
          <cylinderGeometry args={[0.16, 0.22, 0.72, 12]} />
          <meshStandardMaterial color="#F2E7D5" roughness={0.45} />
        </mesh>
        <mesh position={[2.95, 0.36, 0.2]}>
          <cylinderGeometry args={[0.16, 0.22, 0.72, 12]} />
          <meshStandardMaterial color="#F2E7D5" roughness={0.45} />
        </mesh>

        {/* Traditional Plantain / Banana Trees at outer entrance */}
        {!miniature && (
          <>
            <PlantainTree position={[-3.45, 0, 1.6]} scale={1.05} rotationY={0.4} />
            <PlantainTree position={[3.45, 0, 1.6]} scale={1.05} rotationY={-0.4} />
          </>
        )}
      </group>

      {/* Restrained Atmospheric Particles & Soft Light Rays */}
      {!miniature && (
        <>
          <FloatingPetals
            count={isMobile ? 20 : 48}
            spreadX={8.5}
            spreadZ={5.5}
            height={5.2}
            reducedMotion={reducedMotion}
          />
          <GoldenParticles
            count={isMobile ? 14 : 32}
            spreadX={7.5}
            spreadZ={4.5}
            height={4.4}
            reducedMotion={reducedMotion}
          />
          {!isMobile && <LightRays opacity={0.055} />}
        </>
      )}
    </group>
  );
}
