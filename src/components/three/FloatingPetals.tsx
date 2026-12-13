import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingPetalsProps {
  count?: number;
  spreadX?: number;
  spreadZ?: number;
  height?: number;
  colors?: string[];
  reducedMotion?: boolean;
}

export function FloatingPetals({
  count = 48,
  spreadX = 9,
  spreadZ = 6,
  height = 5.5,
  colors = ['#C9415A', '#E68A2E', '#FFF6E8', '#9E2A47'],
  reducedMotion = false,
}: FloatingPetalsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const petalGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.08);
    shape.bezierCurveTo(0.06, 0.06, 0.065, -0.02, 0, -0.08);
    shape.bezierCurveTo(-0.065, -0.02, -0.06, 0.06, 0, 0.08);
    const geom = new THREE.ShapeGeometry(shape, 4);
    geom.rotateX(0.35);
    return geom;
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      // Deterministic pseudo-random distribution so initial frame is balanced
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      return {
        x: (r1 - 0.5) * spreadX,
        y: r2 * height + 0.3,
        z: (r3 - 0.5) * spreadZ,
        speedY: 0.22 + (i % 5) * 0.045,
        swayAmp: 0.25 + (i % 4) * 0.08,
        swayFreq: 0.6 + (i % 6) * 0.14,
        phase: i * 0.9,
        scale: 0.75 + (i % 4) * 0.18,
        color: colors[i % colors.length],
      };
    });
  }, [count, spreadX, spreadZ, height, colors]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const color = new THREE.Color();
    for (let i = 0; i < particles.length; i++) {
      color.set(particles[i].color);
      mesh.setColorAt(i, color);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [particles]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const y = ((p.y - t * p.speedY) % height + height) % height + 0.15;
      const x = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
      const z = p.z + Math.cos(t * p.swayFreq * 0.8 + p.phase) * p.swayAmp * 0.6;

      dummy.position.set(x, y, z);
      dummy.rotation.set(
        t * 0.9 + p.phase,
        t * 0.7 + p.phase * 0.5,
        Math.sin(t + p.phase) * 0.6
      );
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[petalGeom, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        roughness={0.55}
        metalness={0.05}
        side={THREE.DoubleSide}
        transparent
        opacity={0.9}
      />
    </instancedMesh>
  );
}

interface GoldenParticlesProps {
  count?: number;
  spreadX?: number;
  spreadZ?: number;
  height?: number;
  reducedMotion?: boolean;
}

export function GoldenParticles({
  count = 32,
  spreadX = 8,
  spreadZ = 5,
  height = 4.6,
  reducedMotion = false,
}: GoldenParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const sparks = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const r1 = (Math.sin(i * 41.3) * 43758.5453) % 1;
      const r2 = (Math.sin(i * 93.7) * 43758.5453) % 1;
      const r3 = (Math.sin(i * 19.1) * 43758.5453) % 1;
      return {
        x: ((r1 < 0 ? r1 + 1 : r1) - 0.5) * spreadX,
        y: (r2 < 0 ? r2 + 1 : r2) * height + 0.3,
        z: ((r3 < 0 ? r3 + 1 : r3) - 0.5) * spreadZ,
        speed: 0.12 + (i % 4) * 0.03,
        phase: i * 1.15,
      };
    });
  }, [count, spreadX, spreadZ, height]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      const y = ((s.y + t * s.speed) % height) + 0.25;
      const x = s.x + Math.sin(t * 0.45 + s.phase) * 0.16;
      const pulse = 0.7 + 0.45 * Math.sin(t * 1.8 + s.phase);
      dummy.position.set(x, y, s.z);
      dummy.scale.setScalar(0.022 * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#F8D88A" transparent opacity={0.75} />
    </instancedMesh>
  );
}

export function LightRays({ opacity = 0.065 }: { opacity?: number }) {
  return (
    <group position={[0, 3.8, -0.5]}>
      <mesh position={[-1.4, -0.4, 0]} rotation={[0.12, 0, -0.22]}>
        <coneGeometry args={[1.45, 5.8, 16, 1, true]} />
        <meshBasicMaterial
          color="#FFD896"
          transparent
          opacity={opacity}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[1.3, -0.5, 0.2]} rotation={[0.1, 0, 0.2]}>
        <coneGeometry args={[1.35, 5.6, 16, 1, true]} />
        <meshBasicMaterial
          color="#FFE3B0"
          transparent
          opacity={opacity * 0.85}
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
