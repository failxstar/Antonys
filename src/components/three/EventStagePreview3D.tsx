import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import type { StageThemeConfig } from '../../data/businessData';
import { BridalThroneModel, KuthuvilakkuModel, MandapPillarModel } from './LoadedModels';
import { FloralCluster, FloralGarlandArc, HangingMograStrings } from './FloralDecoration3D';
import { FloatingPetals } from './FloatingPetals';

interface EventStagePreview3DProps {
  theme: StageThemeConfig;
  resetCounter: number;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function EventStagePreview3D({
  theme,
  resetCounter,
  isMobile = false,
  reducedMotion = false,
}: EventStagePreview3DProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const stageGroupRef = useRef<THREE.Group>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.SpotLight>(null);
  const uplightLRef = useRef<THREE.PointLight>(null);
  const uplightRRef = useRef<THREE.PointLight>(null);

  const drapeMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const secondaryMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const carpetMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const archMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const transitionPulse = useRef(0);

  // Trigger subtle celebration transition pulse when theme changes
  useEffect(() => {
    transitionPulse.current = reducedMotion ? 0 : 1;
  }, [theme.id, reducedMotion]);

  // Reset camera & controls smoothly on Reset button
  useEffect(() => {
    if (resetCounter === 0) return;
    camera.position.set(0, 2.25, isMobile ? 8.2 : 7.1);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 1.35, 0);
      controlsRef.current.update();
    }
  }, [resetCounter, camera, isMobile]);

  const {
    targetDrape,
    targetSecondary,
    targetCarpet,
    targetAmbient,
    targetKey,
    targetUplight,
  } = useMemo(
    () => ({
      targetDrape: new THREE.Color(theme.drapePrimary),
      targetSecondary: new THREE.Color(theme.drapeSecondary),
      targetCarpet: new THREE.Color(theme.carpetColor),
      targetAmbient: new THREE.Color(theme.ambientLight),
      targetKey: new THREE.Color(theme.keyLight),
      targetUplight: new THREE.Color(theme.uplightColor),
    }),
    [theme]
  );

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 5.2);

    if (drapeMatRef.current) drapeMatRef.current.color.lerp(targetDrape, speed);
    if (secondaryMatRef.current) secondaryMatRef.current.color.lerp(targetSecondary, speed);
    if (carpetMatRef.current) carpetMatRef.current.color.lerp(targetCarpet, speed);
    if (archMatRef.current) archMatRef.current.color.lerp(targetSecondary, speed);

    if (ambientRef.current) ambientRef.current.color.lerp(targetAmbient, speed);
    if (keyLightRef.current) keyLightRef.current.color.lerp(targetKey, speed);
    if (uplightLRef.current) {
      uplightLRef.current.color.lerp(targetUplight, speed);
      uplightLRef.current.intensity = THREE.MathUtils.lerp(
        uplightLRef.current.intensity,
        theme.uplightIntensity * 2.2,
        speed
      );
    }
    if (uplightRRef.current) {
      uplightRRef.current.color.lerp(targetUplight, speed);
      uplightRRef.current.intensity = THREE.MathUtils.lerp(
        uplightRRef.current.intensity,
        theme.uplightIntensity * 2.2,
        speed
      );
    }

    if (stageGroupRef.current && transitionPulse.current > 0.001) {
      transitionPulse.current = THREE.MathUtils.lerp(transitionPulse.current, 0, delta * 4.5);
      const lift = 1 + Math.sin(transitionPulse.current * Math.PI) * 0.035;
      stageGroupRef.current.scale.set(1, lift, 1);
    }
  });

  const pedestalPositions = [-2.55, -1.85, 1.85, 2.55];

  return (
    <>
      <color attach="background" args={['#260811']} />
      <fog attach="fog" args={['#260811', 10, 22]} />

      <ambientLight ref={ambientRef} intensity={0.72} color={theme.ambientLight} />
      <hemisphereLight args={['#FFF7E8', '#330A15', 0.55]} />
      <spotLight
        ref={keyLightRef}
        position={[0, 6.8, 5.2]}
        angle={0.58}
        penumbra={0.75}
        intensity={26}
        color={theme.keyLight}
        castShadow={!isMobile}
      />
      <pointLight
        ref={uplightLRef}
        position={[-2.2, 0.7, 0.8]}
        intensity={theme.uplightIntensity * 2.2}
        color={theme.uplightColor}
        distance={6.5}
      />
      <pointLight
        ref={uplightRRef}
        position={[2.2, 0.7, 0.8]}
        intensity={theme.uplightIntensity * 2.2}
        color={theme.uplightColor}
        distance={6.5}
      />

      <OrbitControls
        ref={controlsRef}
        target={[0, 1.35, 0]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.08}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.35}
      />

      {/* Venue floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[14, 40]} />
        <meshStandardMaterial color="#21060D" roughness={0.72} />
      </mesh>

      <group ref={stageGroupRef}>
        {/* Main Reception/Wedding Stage Platform */}
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[6.8, 0.28, 3.2]} />
          <meshStandardMaterial color="#F3ECE0" roughness={0.48} />
        </mesh>
        {/* Front Stage Floral Skirting */}
        <mesh position={[0, 0.14, 1.62]}>
          <boxGeometry args={[6.82, 0.26, 0.04]} />
          <meshStandardMaterial ref={secondaryMatRef} color={theme.drapeSecondary} roughness={0.5} />
        </mesh>
        {/* Stage Carpet */}
        <mesh position={[0, 0.29, 0.25]} receiveShadow>
          <boxGeometry args={[4.4, 0.02, 2.5]} />
          <meshStandardMaterial ref={carpetMatRef} color={theme.carpetColor} roughness={0.86} />
        </mesh>

        {/* Backdrop Silk Wall & Pleated Columns */}
        <mesh position={[0, 2.0, -1.35]} receiveShadow>
          <planeGeometry args={[6.8, 3.55]} />
          <meshStandardMaterial ref={drapeMatRef} color={theme.drapePrimary} roughness={0.82} />
        </mesh>
        {[-2.8, -1.9, -0.95, 0, 0.95, 1.9, 2.8].map((x, idx) => (
          <mesh key={idx} position={[x, 2.02, -1.3]}>
            <cylinderGeometry args={[0.24, 0.26, 3.4, 10, 1, false, -Math.PI / 2, Math.PI]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? theme.drapePrimary : theme.drapeSecondary}
              roughness={0.76}
            />
          </mesh>
        ))}

        {/* Theme-specific Arch Architecture */}
        {theme.archStyle === 'temple' && (
          <group position={[0, 3.45, -1.1]}>
            <mesh position={[0, 0.16, 0]}>
              <boxGeometry args={[4.8, 0.28, 0.28]} />
              <meshStandardMaterial ref={archMatRef} color={theme.drapeSecondary} metalness={0.72} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.46, 0]}>
              <boxGeometry args={[3.1, 0.26, 0.24]} />
              <meshStandardMaterial color={theme.drapePrimary} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.72, 0]}>
              <coneGeometry args={[0.25, 0.4, 10]} />
              <meshStandardMaterial color="#E5BF6A" metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        )}

        {theme.archStyle === 'floral-cloud' && (
          <group position={[0, 3.25, -1.05]}>
            <mesh position={[0, 0.1, 0]}>
              <boxGeometry args={[4.2, 0.26, 0.36]} />
              <meshStandardMaterial ref={archMatRef} color={theme.floralColors[0]} roughness={0.62} />
            </mesh>
            {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => (
              <FloralCluster
                key={i}
                position={[x, 0.18, 0.18]}
                scale={1.15}
                colors={theme.floralColors}
                foliageColor={theme.foliageColor}
              />
            ))}
          </group>
        )}

        {theme.archStyle === 'royal-scallop' && (
          <group position={[0, 2.95, -1.1]}>
            <mesh position={[0, 0.15, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[1.65, 0.12, 10, 28, Math.PI]} />
              <meshStandardMaterial ref={archMatRef} color={theme.drapeSecondary} metalness={0.78} roughness={0.26} />
            </mesh>
            <FloralGarlandArc
              start={[-1.65, 0.15, 0.15]}
              end={[1.65, 0.15, 0.15]}
              sag={-1.35}
              beadCount={17}
              colors={theme.floralColors}
              sway={false}
            />
          </group>
        )}

        {theme.archStyle === 'festive-garland' && (
          <group position={[0, 3.4, -1.05]}>
            <mesh position={[0, 0.14, 0]}>
              <boxGeometry args={[5.4, 0.18, 0.24]} />
              <meshStandardMaterial ref={archMatRef} color={theme.drapeSecondary} roughness={0.45} />
            </mesh>
            <FloralGarlandArc
              start={[-2.6, 0.08, 0.2]}
              end={[0, 0.08, 0.2]}
              sag={0.65}
              beadCount={13}
              colors={theme.floralColors}
              sway={!reducedMotion}
            />
            <FloralGarlandArc
              start={[0, 0.08, 0.2]}
              end={[2.6, 0.08, 0.2]}
              sag={0.65}
              beadCount={13}
              colors={theme.floralColors}
              sway={!reducedMotion}
            />
          </group>
        )}

        {/* Twin Framing Pillars (from GLB) */}
        <MandapPillarModel
          position={[-1.42, 0.28, -0.82]}
          scale={0.88}
          bodyColor={theme.pillarColor}
          accentColor={theme.pillarAccent}
        />
        <MandapPillarModel
          position={[1.42, 0.28, -0.82]}
          scale={0.88}
          bodyColor={theme.pillarColor}
          accentColor={theme.pillarAccent}
        />

        {/* Swags & Hanging Jasmine */}
        <HangingMograStrings
          width={3.1}
          y={3.25}
          z={-0.78}
          count={isMobile ? 6 : 9}
          dropLength={0.55}
          stringColor={theme.floralColors[0]}
          tipColor={theme.floralColors[1]}
          reducedMotion={reducedMotion}
        />

        {/* Floral Garland across Stage Edge */}
        <FloralGarlandArc
          start={[-3.2, 0.28, 1.66]}
          end={[0, 0.28, 1.66]}
          sag={0.14}
          beadCount={13}
          colors={theme.floralColors}
          radius={0.075}
          sway={false}
        />
        <FloralGarlandArc
          start={[0, 0.28, 1.66]}
          end={[3.2, 0.28, 1.66]}
          sag={0.14}
          beadCount={13}
          colors={theme.floralColors}
          radius={0.075}
          sway={false}
        />

        {/* Bridal Throne Centrepiece */}
        <BridalThroneModel
          position={[0, 0.29, -0.18]}
          scale={0.95}
          frameColor={theme.pillarAccent === '#3B0916' ? '#D9B36C' : theme.pillarColor}
          cushionColor="#FAF5EA"
        />

        {/* Symmetric Floral Pedestals */}
        {pedestalPositions.map((x, idx) => {
          const h = idx === 1 || idx === 2 ? 1.15 : 0.85;
          return (
            <group key={x} position={[x, 0.28, -0.55]}>
              <mesh position={[0, h / 2, 0]} castShadow>
                <cylinderGeometry args={[0.14, 0.2, h, 10]} />
                <meshStandardMaterial color={theme.pillarColor} roughness={0.45} />
              </mesh>
              <FloralCluster
                position={[0, h + 0.08, 0]}
                scale={1.05}
                colors={theme.floralColors}
                foliageColor={theme.foliageColor}
              />
            </group>
          );
        })}

        {/* Flanking Brass Lamps */}
        <KuthuvilakkuModel position={[-2.9, 0.0, 1.55]} scale={0.78} />
        <KuthuvilakkuModel position={[2.9, 0.0, 1.55]} scale={0.78} />
      </group>

      <FloatingPetals
        count={isMobile ? 12 : 24}
        spreadX={6.5}
        spreadZ={3.8}
        height={4.2}
        colors={theme.floralColors}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
