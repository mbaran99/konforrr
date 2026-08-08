"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { EMBER_BRIGHT } from "@/lib/theme";

const TREAD_BLOCK_COUNT = 48;
const SPOKE_COUNT = 7;

function Tire() {
  const groupRef = useRef<THREE.Group>(null);
  const treadRef = useRef<THREE.InstancedMesh>(null);
  const spokeRef = useRef<THREE.InstancedMesh>(null);

  const treadMatrices = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const tireRadius = 1.42;
    for (let i = 0; i < TREAD_BLOCK_COUNT; i++) {
      const angle = (i / TREAD_BLOCK_COUNT) * Math.PI * 2;
      const m = new THREE.Matrix4();
      const position = new THREE.Vector3(
        Math.cos(angle) * tireRadius,
        Math.sin(angle) * tireRadius,
        0
      );
      const quaternion = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(0, 0, angle + Math.PI / 2)
      );
      m.compose(position, quaternion, new THREE.Vector3(1, 1, 1));
      matrices.push(m);
    }
    return matrices;
  }, []);

  const spokeMatrices = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    for (let i = 0; i < SPOKE_COUNT; i++) {
      const angle = (i / SPOKE_COUNT) * Math.PI * 2;
      const m = new THREE.Matrix4();
      const position = new THREE.Vector3(
        Math.cos(angle) * 0.45,
        Math.sin(angle) * 0.45,
        0
      );
      const quaternion = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(0, 0, angle + Math.PI / 2)
      );
      m.compose(position, quaternion, new THREE.Vector3(1, 1, 1));
      matrices.push(m);
    }
    return matrices;
  }, []);

  useMemo(() => {
    if (treadRef.current) {
      treadMatrices.forEach((m, i) => treadRef.current!.setMatrixAt(i, m));
      treadRef.current.instanceMatrix.needsUpdate = true;
    }
    if (spokeRef.current) {
      spokeMatrices.forEach((m, i) => spokeRef.current!.setMatrixAt(i, m));
      spokeRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [treadMatrices, spokeMatrices]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
      groupRef.current.rotation.z += 0.0018;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Tire body */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.42, 0.52, 32, 96]} />
        <meshStandardMaterial color="#111214" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Tread blocks */}
      <instancedMesh
        ref={treadRef}
        args={[undefined, undefined, TREAD_BLOCK_COUNT]}
        castShadow
      >
        <boxGeometry args={[0.22, 0.62, 1.06]} />
        <meshStandardMaterial color="#0a0a0b" roughness={0.95} metalness={0} />
      </instancedMesh>

      {/* Outer rim ring */}
      <mesh castShadow>
        <torusGeometry args={[0.86, 0.07, 16, 64]} />
        <meshStandardMaterial color="#c7cbd1" roughness={0.25} metalness={0.9} />
      </mesh>

      {/* Spokes */}
      <instancedMesh ref={spokeRef} args={[undefined, undefined, SPOKE_COUNT]} castShadow>
        <boxGeometry args={[0.11, 0.9, 0.16]} />
        <meshStandardMaterial color="#9ba1a8" roughness={0.3} metalness={0.85} />
      </instancedMesh>

      {/* Hub */}
      <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.24, 0.22, 32]} />
        <meshStandardMaterial color="#1a1b1e" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Brand accent cap */}
      <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.05, 32]} />
        <meshStandardMaterial
          color={EMBER_BRIGHT}
          emissive={EMBER_BRIGHT}
          emissiveIntensity={0.9}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

export default function TireModel3D() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
    >
      <ambientLight intensity={0.35} />
      <spotLight
        position={[4, 4, 5]}
        angle={0.35}
        penumbra={0.6}
        intensity={2.2}
        color="#ff8a52"
        castShadow
      />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#7ea8ff" />
      <pointLight position={[0, 3, 4]} intensity={0.8} color="#ffffff" />
      <Tire />
      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.55}
        scale={8}
        blur={2.4}
        far={2}
      />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.1}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.7}
      />
    </Canvas>
  );
}
