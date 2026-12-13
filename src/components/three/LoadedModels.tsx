import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function extractMeshes(scene: THREE.Object3D): THREE.Mesh[] {
  const meshes: THREE.Mesh[] = [];
  scene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      meshes.push(obj as THREE.Mesh);
    }
  });
  return meshes;
}

interface PillarModelProps {
  position?: [number, number, number];
  scale?: number | [number, number, number];
  bodyColor?: string;
  accentColor?: string;
  castShadow?: boolean;
}

export function MandapPillarModel({
  position = [0, 0, 0],
  scale = 1,
  bodyColor = '#F4ECDD',
  accentColor = '#D9B36C',
  castShadow = true,
}: PillarModelProps) {
  const { scene } = useGLTF('/models/mandap_pillar.glb');
  const meshes = useMemo(() => extractMeshes(scene), [scene]);

  return (
    <group position={position} scale={scale}>
      {meshes.map((mesh, idx) => {
        const isBrass = mesh.name.includes('Brass');
        return (
          <mesh
            key={mesh.name + idx}
            geometry={mesh.geometry}
            castShadow={castShadow}
            receiveShadow
          >
            <meshStandardMaterial
              color={isBrass ? accentColor : bodyColor}
              metalness={isBrass ? 0.8 : 0.14}
              roughness={isBrass ? 0.25 : 0.45}
            />
          </mesh>
        );
      })}
    </group>
  );
}

interface KuthuvilakkuModelProps {
  position?: [number, number, number];
  scale?: number;
  withLight?: boolean;
  lightIntensity?: number;
}

export function KuthuvilakkuModel({
  position = [0, 0, 0],
  scale = 1,
  withLight = false,
  lightIntensity = 1.4,
}: KuthuvilakkuModelProps) {
  const { scene } = useGLTF('/models/kuthuvilakku.glb');
  const meshes = useMemo(() => extractMeshes(scene), [scene]);

  return (
    <group position={position} scale={scale}>
      {meshes.map((mesh, idx) => {
        const isFlame = mesh.name.includes('Flame');
        return (
          <mesh key={mesh.name + idx} geometry={mesh.geometry} castShadow={!isFlame}>
            {isFlame ? (
              <meshStandardMaterial
                color="#FFD97D"
                emissive="#FF8C24"
                emissiveIntensity={2.4}
                roughness={0.2}
              />
            ) : (
              <meshStandardMaterial color="#DDA94B" metalness={0.85} roughness={0.24} />
            )}
          </mesh>
        );
      })}
      {withLight && (
        <pointLight
          position={[0, 1.08, 0]}
          color="#FFB65C"
          intensity={lightIntensity}
          distance={5.5}
          decay={2}
        />
      )}
    </group>
  );
}

interface BridalThroneModelProps {
  position?: [number, number, number];
  scale?: number;
  frameColor?: string;
  cushionColor?: string;
}

export function BridalThroneModel({
  position = [0, 0, 0],
  scale = 1,
  frameColor = '#D9B36C',
  cushionColor = '#FAF4E8',
}: BridalThroneModelProps) {
  const { scene } = useGLTF('/models/bridal_throne.glb');
  const meshes = useMemo(() => extractMeshes(scene), [scene]);

  return (
    <group position={position} scale={scale}>
      {meshes.map((mesh, idx) => {
        const isCushion = mesh.name.includes('Cushion');
        return (
          <mesh key={mesh.name + idx} geometry={mesh.geometry} castShadow receiveShadow>
            <meshStandardMaterial
              color={isCushion ? cushionColor : frameColor}
              metalness={isCushion ? 0.05 : 0.78}
              roughness={isCushion ? 0.72 : 0.26}
            />
          </mesh>
        );
      })}
    </group>
  );
}

interface KalashUrnModelProps {
  position?: [number, number, number];
  scale?: number;
  leafColor?: string;
}

export function KalashUrnModel({
  position = [0, 0, 0],
  scale = 1,
  leafColor = '#2E6B38',
}: KalashUrnModelProps) {
  const { scene } = useGLTF('/models/kalash_urn.glb');
  const meshes = useMemo(() => extractMeshes(scene), [scene]);

  return (
    <group position={position} scale={scale}>
      {meshes.map((mesh, idx) => {
        const isCoconut = mesh.name.includes('Coconut');
        return (
          <mesh key={mesh.name + idx} geometry={mesh.geometry} castShadow>
            <meshStandardMaterial
              color={isCoconut ? '#6B3E23' : '#DBA84C'}
              metalness={isCoconut ? 0.03 : 0.85}
              roughness={isCoconut ? 0.85 : 0.24}
            />
          </mesh>
        );
      })}
      {/* Five auspicious mango leaves tucked around coconut */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.13, 0.54, Math.sin(angle) * 0.13]}
            rotation={[0.55 * Math.sin(angle), -angle, -0.55 * Math.cos(angle)]}
          >
            <coneGeometry args={[0.04, 0.22, 4]} />
            <meshStandardMaterial color={leafColor} roughness={0.65} />
          </mesh>
        );
      })}
    </group>
  );
}

export function preloadMandapModels(): void {
  useGLTF.preload('/models/mandap_pillar.glb');
  useGLTF.preload('/models/kuthuvilakku.glb');
  useGLTF.preload('/models/bridal_throne.glb');
  useGLTF.preload('/models/kalash_urn.glb');
}
