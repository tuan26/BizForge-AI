"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/** Procedural machined flange (lathe profile + bolt holes). No external models or HDR files. */
function Flange({ exploded }: { exploded: number }) {
  const g = useRef<THREE.Group>(null);
  const profile = useMemo(() => {
    const p = [[0.55, -0.35], [1.6, -0.35], [1.6, -0.1], [0.95, -0.1], [0.95, 0.55], [0.8, 0.62], [0.55, 0.62]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(p, 96);
  }, []);
  const bolts = useMemo(() => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2), []);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 0.25; });
  return (
    <group ref={g} rotation={[0.55, 0, 0.12]}>
      <mesh geometry={profile} castShadow>
        <meshStandardMaterial color="#D5DBE3" metalness={0.75} roughness={0.32} side={THREE.DoubleSide} />
      </mesh>
      {bolts.map((a) => (
        <group key={a} position={[Math.cos(a) * 1.28, -0.22 + exploded * 0.9, Math.sin(a) * 1.28]}>
          <mesh castShadow><cylinderGeometry args={[0.1, 0.1, 0.5, 6]} /><meshStandardMaterial color="#2340FF" metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.27, 0]}><cylinderGeometry args={[0.17, 0.17, 0.08, 6]} /><meshStandardMaterial color="#1A2030" metalness={0.8} roughness={0.3} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.62 + exploded * 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.68, 0.04, 16, 96]} /><meshStandardMaterial color="#FF4D2E" roughness={0.5} /></mesh>
    </group>
  );
}

export default function Part3D({ exploded = 0 }: { exploded?: number }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 3.4, 7.4], fov: 30 }} gl={{ antialias: true }}>
      <ambientLight intensity={0.6} />
      <Flange exploded={exploded} />
      <ContactShadows position={[0, -1.25, 0]} opacity={0.35} scale={8} blur={2.6} far={3} />
      <Environment resolution={256}>
        <Lightformer intensity={4} position={[0, 4, 3]} scale={[10, 3, 1]} />
        <Lightformer intensity={2} position={[0, 0, 6]} scale={[10, 4, 1]} />
        <Lightformer intensity={1.5} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer intensity={1} position={[5, -1, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} color="#9DB0FF" />
      </Environment>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.6} maxPolarAngle={1.9} />
    </Canvas>
  );
}
