"use client";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, MeshTransmissionMaterial, OrbitControls, Float } from "@react-three/drei";

/** L3 "Selective 3D" test: a procedural serum bottle (no downloaded model/HDR), orbit + colour configurator. */
function Bottle({ glass, cap }: { glass: string; cap: string }) {
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.4}>
      <group position={[0, -0.2, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.46, 0.46, 1.5, 96]} />
          <MeshTransmissionMaterial thickness={0.6} roughness={0.12} transmission={1} ior={1.45} chromaticAberration={0.04} backside color={glass} samples={6} resolution={512} />
        </mesh>
        <mesh position={[0, -0.3, 0]}><cylinderGeometry args={[0.38, 0.38, 0.85, 64]} /><meshPhysicalMaterial color="#E3A646" transparent opacity={0.55} roughness={0.15} /></mesh>
        <mesh position={[0, 0.92, 0]}><cylinderGeometry args={[0.2, 0.24, 0.3, 64]} /><meshStandardMaterial color={cap} metalness={0.9} roughness={0.28} /></mesh>
        <mesh position={[0, 1.27, 0]}><capsuleGeometry args={[0.16, 0.28, 8, 32]} /><meshStandardMaterial color="#1b1b1b" roughness={0.55} /></mesh>
      </group>
    </Float>
  );
}

export default function Bottle3D({ glass, cap }: { glass: string; cap: string }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.5, 7.2], fov: 30 }} gl={{ antialias: true }}>
      <color attach="background" args={["#F3EFE8"]} />
      <Bottle glass={glass} cap={cap} />
      <ContactShadows position={[0, -1.0, 0]} opacity={0.45} scale={6} blur={2.6} far={2} />
      <Environment resolution={256}>
        <Lightformer intensity={3} position={[0, 4, -2]} scale={[8, 2, 1]} />
        <Lightformer intensity={2} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer intensity={1.2} color="#FFD9B0" position={[4, 0, 2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
      </Environment>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
