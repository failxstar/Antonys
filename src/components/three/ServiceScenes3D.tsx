import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { ServiceSceneId } from '../../data/businessData';
import { KuthuvilakkuModel, MandapPillarModel } from './LoadedModels';
import {
  BalloonCluster,
  FloralCluster,
  FloralGarlandArc,
  HangingMograStrings,
} from './FloralDecoration3D';
import { WeddingMandap3D } from './WeddingMandap3D';
import { CateringScene3D } from './CateringScene3D';

function FoodCountersScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.2;
  });

  const juiceColors = ['#F29F05', '#C02942', '#3A9D5D'];

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#2D0914" roughness={0.7} />
      </mesh>

      {/* Left Counter: Welcome Juice, Jigarthanda & Pani Puri */}
      <group position={[-1.45, 0, 0.15]} rotation={[0, 0.22, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[2.1, 1.1, 0.9]} />
          <meshStandardMaterial color="#F4ECDD" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.58, 0.46]}>
          <boxGeometry args={[1.9, 0.82, 0.04]} />
          <meshStandardMaterial color="#7A1931" roughness={0.65} />
        </mesh>
        <mesh position={[0, 1.13, 0]}>
          <boxGeometry args={[2.22, 0.08, 1.02]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.55} roughness={0.35} />
        </mesh>
        {/* Canopy posts & striped awning */}
        {[-0.95, 0.95].map((x) => (
          <mesh key={x} position={[x, 1.75, -0.38]}>
            <cylinderGeometry args={[0.04, 0.04, 1.3, 8]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 2.38, 0]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[2.3, 0.14, 1.2]} />
          <meshStandardMaterial color="#C85A28" roughness={0.65} />
        </mesh>
        {/* Glass Juice & Jigarthanda Dispensers */}
        {juiceColors.map((col, idx) => (
          <group key={col} position={[(idx - 1) * 0.58, 1.38, 0.08]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.16, 0.42, 12]} />
              <meshStandardMaterial color={col} roughness={0.18} metalness={0.1} />
            </mesh>
            <mesh position={[0, 0.24, 0]}>
              <cylinderGeometry args={[0.17, 0.17, 0.05, 12]} />
              <meshStandardMaterial color="#D9B36C" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Right Counter: Le Scoopé Ice Cream, Popcorn & Panju Mittai */}
      <group position={[1.45, 0, 0.15]} rotation={[0, -0.22, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[2.1, 1.1, 0.9]} />
          <meshStandardMaterial color="#FAF3E6" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.58, 0.46]}>
          <boxGeometry args={[1.9, 0.82, 0.04]} />
          <meshStandardMaterial color="#B8255F" roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.13, 0]}>
          <boxGeometry args={[2.22, 0.08, 1.02]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.55} roughness={0.35} />
        </mesh>
        {[-0.95, 0.95].map((x) => (
          <mesh key={x} position={[x, 1.75, -0.38]}>
            <cylinderGeometry args={[0.04, 0.04, 1.3, 8]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 2.38, 0]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[2.3, 0.14, 1.2]} />
          <meshStandardMaterial color="#7A1931" roughness={0.65} />
        </mesh>
        {/* Le Scoopé Ice Cream Scoops */}
        {['#FFF4D6', '#E58FA5', '#87B876'].map((col, idx) => (
          <mesh key={col} position={[(idx - 1) * 0.44 - 0.18, 1.26, 0.08]}>
            <sphereGeometry args={[0.15, 12, 10]} />
            <meshStandardMaterial color={col} roughness={0.42} />
          </mesh>
        ))}
        {/* Panju Mittai (Cotton Candy) & Popcorn Tub */}
        <mesh position={[0.68, 1.36, 0.08]}>
          <sphereGeometry args={[0.18, 12, 10]} />
          <meshStandardMaterial color="#F7A8C4" roughness={0.85} />
        </mesh>
        <mesh position={[0.68, 1.18, 0.08]}>
          <cylinderGeometry args={[0.02, 0.02, 0.25, 8]} />
          <meshStandardMaterial color="#FFF6E5" />
        </mesh>
      </group>
    </group>
  );
}

function DecorationShowcase3D({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#2D0914" roughness={0.7} />
      </mesh>
      <MandapPillarModel position={[-1.7, 0, 0]} scale={0.92} />
      <MandapPillarModel position={[1.7, 0, 0]} scale={0.92} />

      {/* Sweeping Floral Arch */}
      <mesh position={[0, 2.9, 0]}>
        <torusGeometry args={[1.7, 0.12, 10, 28, Math.PI]} />
        <meshStandardMaterial color="#D9B36C" metalness={0.75} roughness={0.28} />
      </mesh>
      <FloralGarlandArc
        start={[-1.7, 2.9, 0.12]}
        end={[1.7, 2.9, 0.12]}
        sag={-1.45}
        beadCount={19}
        colors={['#C02942', '#F4C430', '#FFF9EE', '#E67E22']}
        sway={false}
      />
      <HangingMograStrings
        width={2.8}
        y={2.9}
        z={0.05}
        count={8}
        dropLength={0.65}
        reducedMotion={reducedMotion}
      />

      {/* Balloon Arrangements */}
      <BalloonCluster position={[-2.45, 1.55, 0.35]} />
      <BalloonCluster position={[2.45, 1.55, 0.35]} />

      {/* Floral Pedestals */}
      <FloralCluster position={[-1.7, 3.15, 0.12]} scale={1.15} />
      <FloralCluster position={[1.7, 3.15, 0.12]} scale={1.15} />
    </group>
  );
}

function EntertainmentScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.24;
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#2D0914" roughness={0.7} />
      </mesh>

      {/* Raised Musical Dais */}
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.5, 0.36, 28]} />
        <meshStandardMaterial color="#5C1124" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[2.22, 2.22, 0.04, 28]} />
        <meshStandardMaterial color="#D9B36C" metalness={0.72} roughness={0.3} />
      </mesh>

      {/* Stylized Nadhaswaram (wood & flared brass bell) */}
      <group position={[-0.65, 1.15, 0.1]} rotation={[0.15, 0, -0.52]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.085, 1.35, 14]} />
          <meshStandardMaterial color="#5E2312" roughness={0.42} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[0.085, 0.25, 0.34, 16]} />
          <meshStandardMaterial color="#E5BF6A" metalness={0.86} roughness={0.2} />
        </mesh>
        {[0.4, 0.15, -0.1, -0.32].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.078, 0.015, 8, 16]} />
            <meshStandardMaterial color="#E5BF6A" metalness={0.85} roughness={0.22} />
          </mesh>
        ))}
      </group>

      {/* Traditional Thavil Percussion Drum */}
      <group position={[0.72, 0.92, 0.1]} rotation={[0.12, -0.35, 0.25]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.95, 18]} />
          <meshStandardMaterial color="#8A3B1E" roughness={0.48} />
        </mesh>
        <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.43, 0.43, 0.04, 18]} />
          <meshStandardMaterial color="#F4E7CE" roughness={0.72} />
        </mesh>
        <mesh position={[-0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.43, 0.43, 0.04, 18]} />
          <meshStandardMaterial color="#F4E7CE" roughness={0.72} />
        </mesh>
        {/* Decorative golden drum bands */}
        {[-0.25, 0, 0.25].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.43, 0.022, 8, 22]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Acoustic Arch */}
      <mesh position={[0, 1.95, -0.95]}>
        <torusGeometry args={[1.65, 0.08, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

function PhotographyScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
  });

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#2D0914" roughness={0.7} />
      </mesh>

      {/* Cinema Camera & Tripod */}
      <group position={[-0.5, 0, 0.45]} rotation={[0, 0.35, 0]}>
        {[0, 2.09, 4.18].map((a) => (
          <mesh
            key={a}
            position={[Math.cos(a) * 0.35, 0.65, Math.sin(a) * 0.35]}
            rotation={[Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32]}
          >
            <cylinderGeometry args={[0.025, 0.02, 1.38, 8]} />
            <meshStandardMaterial color="#22191C" metalness={0.7} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 1.32, 0]} castShadow>
          <boxGeometry args={[0.42, 0.34, 0.62]} />
          <meshStandardMaterial color="#261B1F" metalness={0.55} roughness={0.4} />
        </mesh>
        {/* Cinema Lens */}
        <mesh position={[0, 1.32, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.15, 0.36, 16]} />
          <meshStandardMaterial color="#181214" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.32, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.135, 0.015, 8, 20]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>

      {/* Studio Softbox Light */}
      <group position={[1.45, 0, -0.25]} rotation={[0, -0.55, 0]}>
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.025, 0.03, 1.9, 8]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.95, 0.1]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[0.85, 0.65, 0.16]} />
          <meshStandardMaterial color="#22161A" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.95, 0.19]} rotation={[0.25, 0, 0]}>
          <planeGeometry args={[0.78, 0.58]} />
          <meshStandardMaterial color="#FFF6E5" emissive="#FFD591" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Framed Portrait Gallery */}
      {[-0.4, 0.65].map((x, idx) => (
        <group key={x} position={[x, 1.35 + idx * 0.15, -1.2]}>
          <mesh>
            <boxGeometry args={[0.78, 1.02, 0.06]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.82} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <planeGeometry args={[0.66, 0.9]} />
            <meshStandardMaterial color={idx === 0 ? '#7A1931' : '#FAF1E2'} roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ReceptionScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, -0.42, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 32]} />
        <meshStandardMaterial color="#2D0914" roughness={0.7} />
      </mesh>
      {/* Carpet Runner */}
      <mesh position={[0, 0.02, 0.4]}>
        <boxGeometry args={[1.8, 0.03, 4.2]} />
        <meshStandardMaterial color="#7A1931" roughness={0.85} />
      </mesh>
      {/* Welcome Arch */}
      <MandapPillarModel position={[-1.45, 0, -0.6]} scale={0.86} />
      <MandapPillarModel position={[1.45, 0, -0.6]} scale={0.86} />
      <FloralGarlandArc
        start={[-1.45, 2.7, -0.5]}
        end={[1.45, 2.7, -0.5]}
        sag={0.45}
        beadCount={15}
        colors={['#FFF9EE', '#E67E22', '#C02942']}
        sway={!reducedMotion}
      />

      {/* Hostess Welcome Desk */}
      <group position={[0, 0, 0.65]}>
        <mesh position={[0, 0.54, 0]} castShadow>
          <boxGeometry args={[1.4, 1.08, 0.65]} />
          <meshStandardMaterial color="#FAF3E6" roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.56, 0.34]}>
          <boxGeometry args={[1.2, 0.85, 0.03]} />
          <meshStandardMaterial color="#D9B36C" metalness={0.7} roughness={0.28} />
        </mesh>
        <FloralCluster position={[-0.48, 1.18, 0]} scale={0.65} />
        {/* Brass Rosewater Sprinkler */}
        <mesh position={[0.42, 1.24, 0.05]}>
          <coneGeometry args={[0.07, 0.32, 10]} />
          <meshStandardMaterial color="#E5BF6A" metalness={0.88} roughness={0.2} />
        </mesh>
      </group>

      {/* Twin Welcome Kuthuvilakku Lamps & Stylized Welcome Mascot Figures */}
      <KuthuvilakkuModel position={[-1.65, 0, 1.25]} scale={0.85} withLight />
      <KuthuvilakkuModel position={[1.65, 0, 1.25]} scale={0.85} withLight />
      {[-1.02, 1.02].map((x, idx) => (
        <group key={x} position={[x, 0, 0.72]}>
          {/* Stylized Welcome Doll figure */}
          <mesh position={[0, 0.52, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.24, 0.76, 12]} />
            <meshStandardMaterial color={idx === 0 ? '#C02942' : '#244A8F'} roughness={0.65} />
          </mesh>
          <mesh position={[0, 1.08, 0]} castShadow>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshStandardMaterial color="#F7D9BE" roughness={0.6} />
          </mesh>
          {/* Decorative ears / crown */}
          <mesh position={[-0.14, 1.25, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#241418" roughness={0.5} />
          </mesh>
          <mesh position={[0.14, 1.25, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#241418" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

interface ServiceShowcaseStage3DProps {
  activeService: ServiceSceneId;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function ServiceShowcaseStage3D({
  activeService,
  isMobile = false,
  reducedMotion = false,
}: ServiceShowcaseStage3DProps) {
  return (
    <>
      <color attach="background" args={['#260710']} />
      <ambientLight intensity={0.78} color="#FFEED5" />
      <hemisphereLight args={['#FFF5E2', '#3B0916', 0.55]} />
      <spotLight
        position={[3.5, 6.5, 5.2]}
        angle={0.55}
        penumbra={0.7}
        intensity={28}
        color="#FFD696"
        castShadow={!isMobile}
      />
      <pointLight position={[-3.2, 2.6, 2.5]} intensity={3.8} color="#FFAD54" distance={9} />

      <OrbitControls
        target={[0, 0.85, 0]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.6}
        maxPolarAngle={Math.PI / 2.1}
      />

      {activeService === 'wedding-arrangements' && (
        <group position={[0, -0.55, 0]}>
          <WeddingMandap3D isMobile={isMobile} reducedMotion={reducedMotion} miniature />
        </group>
      )}
      {activeService === 'catering' && <CateringScene3D reducedMotion={reducedMotion} />}
      {activeService === 'food-counters' && <FoodCountersScene3D reducedMotion={reducedMotion} />}
      {activeService === 'decoration' && <DecorationShowcase3D reducedMotion={reducedMotion} />}
      {activeService === 'entertainment' && <EntertainmentScene3D reducedMotion={reducedMotion} />}
      {activeService === 'photography' && <PhotographyScene3D reducedMotion={reducedMotion} />}
      {activeService === 'reception' && <ReceptionScene3D reducedMotion={reducedMotion} />}
    </>
  );
}
