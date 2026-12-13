import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CateringScene3D({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
  });

  const seatOffsets = [-1.25, 0, 1.25];

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Warm dining hall floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 36]} />
        <meshStandardMaterial color="#310A14" roughness={0.65} />
      </mesh>

      {/* Long Celebration Dining Table with Ivory Cloth & Burgundy Runner */}
      <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 0.1, 1.65]} />
        <meshStandardMaterial color="#F7F1E6" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.875, 0]}>
        <boxGeometry args={[4.12, 0.015, 0.42]} />
        <meshStandardMaterial color="#7A1931" roughness={0.78} />
      </mesh>
      {/* Table skirt */}
      <mesh position={[0, 0.41, 0]}>
        <boxGeometry args={[3.95, 0.82, 1.5]} />
        <meshStandardMaterial color="#EADEC8" roughness={0.85} />
      </mesh>

      {/* Banana Leaf Place Settings & Brass Vessels */}
      {seatOffsets.map((x, idx) => (
        <group key={idx} position={[x, 0.88, 0.44]}>
          {/* Banana Leaf */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.82, 1]}>
            <circleGeometry args={[0.32, 14]} />
            <meshStandardMaterial color="#2E7437" roughness={0.48} />
          </mesh>
          {/* Rice & festive dishes */}
          <mesh position={[-0.08, 0.03, 0.04]}>
            <cylinderGeometry args={[0.1, 0.13, 0.05, 10]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.7} />
          </mesh>
          {/* Brass Katori Bowls */}
          {[-0.22, -0.05, 0.12, 0.28].map((bx, bIdx) => (
            <mesh key={bIdx} position={[bx, 0.045, -0.11]}>
              <cylinderGeometry args={[0.055, 0.04, 0.055, 10]} />
              <meshStandardMaterial color="#D9B36C" metalness={0.82} roughness={0.26} />
            </mesh>
          ))}
          {/* Brass Water Tumbler */}
          <mesh position={[0.35, 0.075, 0.06]}>
            <cylinderGeometry args={[0.042, 0.034, 0.14, 10]} />
            <meshStandardMaterial color="#E5BF6A" metalness={0.85} roughness={0.22} />
          </mesh>
          {/* Guest Chair */}
          <group position={[0, -0.45, 0.56]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.52, 0.07, 0.48]} />
              <meshStandardMaterial color="#6D1227" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.34, 0.2]}>
              <boxGeometry args={[0.52, 0.62, 0.06]} />
              <meshStandardMaterial color="#D9B36C" metalness={0.45} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.42, 8]} />
              <meshStandardMaterial color="#C89B4B" metalness={0.75} roughness={0.3} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Brass Centrepiece Chafing Vessels */}
      {[-0.95, 0.95].map((x) => (
        <group key={x} position={[x, 0.9, -0.15]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.22, 0.18, 0.18, 14]} />
            <meshStandardMaterial color="#D9B36C" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <sphereGeometry args={[0.21, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#E6C37A" metalness={0.86} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Warm Overhead Chandelier Ring */}
      <group position={[0, 2.7, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.04, 10, 32]} />
          <meshStandardMaterial color="#E5BF6A" metalness={0.85} roughness={0.22} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 1.15, -0.08, Math.sin(angle) * 1.15]}>
              <sphereGeometry args={[0.075, 10, 8]} />
              <meshStandardMaterial
                color="#FFF5D6"
                emissive="#FFB84D"
                emissiveIntensity={1.6}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
