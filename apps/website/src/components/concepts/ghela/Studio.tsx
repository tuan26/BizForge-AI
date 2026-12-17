"use client";
/** Studio stage for the Ghế Lá kit: HDRI light, soft key light, plaster floor, AO. Used for stills and for iterating on the model. */
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import { EffectComposer, N8AO, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Armchair, Ottoman, SideTable, type Finish } from "./Furniture";

export const SHOTS: Record<string, { pos: [number, number, number]; target: [number, number, number]; fov: number }> = {
  hero: { pos: [2.1, 1.25, 2.6], target: [0.05, 0.42, 0], fov: 26 },
  front: { pos: [0, 0.75, 3.4], target: [0, 0.44, 0], fov: 22 },
  side: { pos: [3.3, 0.7, 0.1], target: [0, 0.44, 0], fov: 22 },
  arm: { pos: [0.95, 0.95, 0.75], target: [0.37, 0.62, 0.15], fov: 24 },
  pipe: { pos: [0.55, 0.62, 0.95], target: [0.12, 0.46, 0.3], fov: 22 },
  explode: { pos: [2.3, 1.9, 2.4], target: [0, 0.6, 0], fov: 28 },
  set: { pos: [2.6, 1.35, 3.4], target: [0.3, 0.35, 0.2], fov: 30 },
  ott: { pos: [1.4, 1.0, 2.8], target: [0.35, 0.3, 1.05], fov: 26 },
};

export default function Studio({ finish, shot = "hero", explode = 0, bolster = false, set = false, bg = "#DCD3C6", lite = false }:
  { finish: Finish; shot?: string; explode?: number; bolster?: boolean; set?: boolean; bg?: string; lite?: boolean }) {
  const s = SHOTS[shot] ?? SHOTS.hero;
  return (
    <Canvas shadows dpr={lite ? [1, 1.5] : [1, 2]} gl={{ antialias: true, preserveDrawingBuffer: true }}
      camera={{ position: s.pos, fov: s.fov, near: 0.05, far: 40 }} onCreated={({ camera }) => camera.lookAt(...s.target)}>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 6, 14]} />
      <Environment files="/concepts/ghela/studio.exr" environmentIntensity={0.55} />
      <directionalLight position={[-2.2, 4.2, 2.6]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.015} shadow-radius={6}
        shadow-camera-left={-2} shadow-camera-right={2} shadow-camera-top={2} shadow-camera-bottom={-2} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.32} color="#3a2a1a" /></mesh>
      <ContactShadows opacity={0.55} scale={4} blur={1.6} far={0.6} resolution={1024} color="#2a1d12" />
      <Armchair finish={finish} explode={explode} bolster={bolster} />
      {set && <><group position={[0.35, 0, 1.05]} rotation={[0, -0.35, 0]}><Ottoman finish={finish} /></group><group position={[-0.95, 0, 0.1]}><SideTable wood={finish.wood} /></group></>}
      <EffectComposer multisampling={lite ? 0 : 4}>
        {lite ? <></> : <N8AO aoRadius={0.35} intensity={2.4} distanceFalloff={0.6} quality="high" />}
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      </EffectComposer>
    </Canvas>
  );
}
