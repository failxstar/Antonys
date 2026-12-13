import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloralGarlandArcProps {
  start: [number, number, number];
  end: [number, number, number];
  sag?: number;
  beadCount?: number;
  colors?: string[];
  radius?: number;
  sway?: boolean;
}

export function FloralGarlandArc({
  start,
  end,
  sag = 0.55,
  beadCount = 15,
  colors = ['#E67E22', '#F4C430', '#FFF9EE'],
  radius = 0.095,
  sway = true,
}: FloralGarlandArcProps) {
  const groupRef = useRef<THREE.Group>(null);

  const beads = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    return Array.from({ length: beadCount }, (_, i) => {
      const t = beadCount === 1 ? 0.5 : i / (beadCount - 1);
      const pos = new THREE.Vector3().lerpVectors(s, e, t);
      pos.y -= Math.sin(t * Math.PI) * sag;
      const scaleFactor = 0.8 + Math.sin(t * Math.PI) * 0.35;
      return {
        position: [pos.x, pos.y, pos.z] as [number, number, number],
        color: colors[i % colors.length],
        scale: scaleFactor,
      };
    });
  }, [start, end, sag, beadCount, colors]);

  useFrame((state) => {
    if (!sway || !groupRef.current) return;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.1 + start[0]) * 0.035;
  });

  return (
    <group ref={groupRef}>
      {beads.map((b, idx) => (
        <mesh key={idx} position={b.position} scale={b.scale} castShadow>
          <dodecahedronGeometry args={[radius, 0]} />
          <meshStandardMaterial color={b.color} roughness={0.62} metalness={0.04} />
        </mesh>
      ))}
    </group>
  );
}

interface HangingMograStringsProps {
  width?: number;
  y?: number;
  z?: number;
  count?: number;
  dropLength?: number;
  tipColor?: string;
  stringColor?: string;
  reducedMotion?: boolean;
}

export function HangingMograStrings({
  width = 4.4,
  y = 3.25,
  z = 1.15,
  count = 11,
  dropLength = 0.85,
  tipColor = '#E67E22',
  stringColor = '#FFF9EE',
  reducedMotion = false,
}: HangingMograStringsProps) {
  const groupRef = useRef<THREE.Group>(null);

  const strands = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const x = (t - 0.5) * width;
      const archFactor = 1 - Math.abs(t - 0.5) * 0.65;
      const len = dropLength * archFactor;
      return { x, len, phase: i * 0.55 };
    });
  }, [width, count, dropLength]);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const time = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      child.rotation.z = Math.sin(time * 1.35 + idx * 0.6) * 0.045;
      child.rotation.x = Math.cos(time * 1.05 + idx * 0.4) * 0.03;
    });
  });

  return (
    <group ref={groupRef} position={[0, y, z]}>
      {strands.map((s, idx) => (
        <group key={idx} position={[s.x, 0, 0]}>
          <mesh position={[0, -s.len / 2, 0]}>
            <cylinderGeometry args={[0.022, 0.018, s.len, 6]} />
            <meshStandardMaterial color={stringColor} roughness={0.65} />
          </mesh>
          <mesh position={[0, -s.len - 0.045, 0]}>
            <dodecahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial color={tipColor} roughness={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

interface FloralClusterProps {
  position?: [number, number, number];
  scale?: number;
  colors?: string[];
  foliageColor?: string;
}

export function FloralCluster({
  position = [0, 0, 0],
  scale = 1,
  colors = ['#E67E22', '#C02942', '#FFF9EE'],
  foliageColor = '#2E5A36',
}: FloralClusterProps) {
  const offsets: Array<[number, number, number, number]> = [
    [0, 0.14, 0, 0.15],
    [-0.14, 0.06, 0.09, 0.12],
    [0.14, 0.07, 0.08, 0.12],
    [0, 0.05, 0.15, 0.12],
    [-0.1, 0.12, -0.09, 0.11],
    [0.11, 0.11, -0.09, 0.11],
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <coneGeometry args={[0.26, 0.2, 8]} />
        <meshStandardMaterial color={foliageColor} roughness={0.75} />
      </mesh>
      {offsets.map(([x, y, z, r], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <dodecahedronGeometry args={[r, 0]} />
          <meshStandardMaterial color={colors[idx % colors.length]} roughness={0.58} />
        </mesh>
      ))}
    </group>
  );
}

export function PlantainTree({
  position = [0, 0, 0],
  scale = 1,
  rotationY = 0,
}: {
  position?: [number, number, number];
  scale?: number;
  rotationY?: number;
}) {
  const leafAngles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.12, 1.9, 10]} />
        <meshStandardMaterial color="#3F6E35" roughness={0.78} />
      </mesh>
      {leafAngles.map((angle, idx) => (
        <group key={idx} position={[0, 1.82 - (idx % 2) * 0.12, 0]} rotation={[0, angle, 0]}>
          <mesh position={[0.42, 0.12, 0]} rotation={[0, 0, -0.42]} scale={[1.6, 0.18, 0.45]}>
            <sphereGeometry args={[0.32, 8, 6]} />
            <meshStandardMaterial color="#2D6A34" roughness={0.62} />
          </mesh>
        </group>
      ))}
      {/* Auspicious banana blossom */}
      <mesh position={[0.14, 1.62, 0]} rotation={[0, 0, 0.35]}>
        <coneGeometry args={[0.075, 0.24, 8]} />
        <meshStandardMaterial color="#7A1931" roughness={0.55} />
      </mesh>
    </group>
  );
}

export function KolamFloor({
  position = [0, 0.02, 0],
  radius = 1.6,
}: {
  position?: [number, number, number];
  radius?: number;
}) {
  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[radius * 0.84, radius * 0.9, 36]} />
        <meshStandardMaterial color="#F2DFB2" roughness={0.45} metalness={0.25} />
      </mesh>
      <mesh>
        <ringGeometry args={[radius * 0.55, radius * 0.6, 8]} />
        <meshStandardMaterial color="#D9B36C" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh>
        <circleGeometry args={[radius * 0.22, 16]} />
        <meshStandardMaterial color="#FAF6EE" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function BalloonCluster({
  position = [0, 0, 0],
  colors = ['#7A1931', '#D9B36C', '#FAF6EE', '#C85A72'],
}: {
  position?: [number, number, number];
  colors?: string[];
}) {
  const layout: Array<[number, number, number, number]> = [
    [0, 0, 0, 0.22],
    [0.24, 0.16, 0.08, 0.19],
    [-0.22, 0.2, -0.06, 0.2],
    [0.08, 0.36, -0.08, 0.18],
    [-0.12, -0.15, 0.14, 0.17],
  ];

  return (
    <group position={position}>
      {layout.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 1.18, 1]} castShadow>
          <sphereGeometry args={[r, 14, 12]} />
          <meshStandardMaterial
            color={colors[i % colors.length]}
            roughness={0.22}
            metalness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
}
