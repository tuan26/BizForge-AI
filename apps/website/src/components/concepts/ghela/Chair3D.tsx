"use client";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from "@react-three/drei";

/** Procedural lounge chair: rounded cushions + tapered legs. Colours and leg height come from the configurator. */
function Chair({ fabric, wood, leg }: { fabric: string; wood: string; leg: number }) {
  const y = leg; // seat height above floor
  const legs: [number, number][] = [[-0.82, -0.62], [0.82, -0.62], [-0.82, 0.62], [0.82, 0.62]];
  return (
    <group position={[0, -0.7, 0]}>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, y / 2, z]} rotation={[z > 0 ? 0.08 : -0.08, 0, x > 0 ? -0.08 : 0.08]} castShadow>
          <cylinderGeometry args={[0.045, 0.03, y, 16]} /><meshStandardMaterial color={wood} roughness={0.55} />
        </mesh>
      ))}
      <RoundedBox args={[1.9, 0.16, 1.5]} radius={0.06} position={[0, y + 0.08, 0]} castShadow><meshStandardMaterial color={wood} roughness={0.5} /></RoundedBox>
      <RoundedBox args={[1.8, 0.32, 1.4]} radius={0.15} smoothness={6} position={[0, y + 0.32, 0.03]} castShadow><meshStandardMaterial color={fabric} roughness={0.92} /></RoundedBox>
      <RoundedBox args={[1.8, 1.05, 0.34]} radius={0.16} smoothness={6} position={[0, y + 0.88, -0.6]} rotation={[-0.18, 0, 0]} castShadow><meshStandardMaterial color={fabric} roughness={0.92} /></RoundedBox>
      {[-1, 1].map((s) => (
        <RoundedBox key={s} args={[0.2, 0.5, 1.3]} radius={0.09} smoothness={4} position={[s * 0.98, y + 0.45, 0]} castShadow><meshStandardMaterial color={fabric} roughness={0.92} /></RoundedBox>
      ))}
    </group>
  );
}

export default function Chair3D(p: { fabric: string; wood: string; leg: number }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [3.4, 1.9, 4.2], fov: 30 }}>
      <Chair {...p} />
      <ContactShadows position={[0, -0.7, 0]} opacity={0.4} scale={7} blur={2.4} far={2.5} />
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[2, 4, 3]} scale={[6, 3, 1]} />
        <Lightformer intensity={1.2} position={[-4, 2, -1]} rotation-y={Math.PI / 2} scale={[5, 3, 1]} color="#FFE9D2" />
      </Environment>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.5} maxPolarAngle={1.45} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
