"use client";
/** L3 stage: the Ghế Lá chair in a plaster studio; the camera follows the page chapters, then hands over to the visitor in the configurator. */
import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Line, OrbitControls } from "@react-three/drei";
import { EffectComposer, N8AO, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { Armchair, Ottoman, type Finish } from "./Furniture";

export type Key = { pos: [number, number, number]; target: [number, number, number]; explode?: number; dims?: boolean };
const sm = (t: number) => t * t * (3 - 2 * t);

function Rig({ progress, keys, free, still, onExplode, onDims }: { progress: RefObject<number>; keys: Key[]; free: boolean; still: boolean; onExplode: (e: number) => void; onDims: (d: boolean) => void }) {
  const { camera } = useThree(); const tgt = useRef(new THREE.Vector3(...keys[0].target)), P = useRef(new THREE.Vector3()), T = useRef(new THREE.Vector3()), last = useRef({ e: -1, d: false });
  useFrame((st, dt) => {
    const p = Math.min(keys.length - 1, Math.max(0, progress.current ?? 0)), i = Math.floor(p), f = sm(p - i), a = keys[i], b = keys[Math.min(keys.length - 1, i + 1)];
    const e = (a.explode ?? 0) + ((b.explode ?? 0) - (a.explode ?? 0)) * f, d = (f < 0.5 ? a : b).dims ?? false;
    if (Math.abs(e - last.current.e) > 0.004) { last.current.e = e; onExplode(e); }
    if (d !== last.current.d) { last.current.d = d; onDims(d); }
    if (free) return;
    P.current.set(...a.pos).lerp(new THREE.Vector3(...b.pos), f); T.current.set(...a.target).lerp(new THREE.Vector3(...b.target), f);
    const asp = st.size.width / st.size.height; // portrait canvases (phones): step back so the whole chair stays in frame
    if (asp < 1.05) { P.current.sub(T.current).multiplyScalar(Math.min(1.7, 1.12 / asp)).add(T.current); T.current.y += 0.06; }
    if (!still && p < 0.5) { const t = st.clock.elapsedTime * 0.18; P.current.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(t) * 0.22); }
    const k = still ? 1 : 1 - Math.exp(-dt * 3.2);
    camera.position.lerp(P.current, k); tgt.current.lerp(T.current, k); camera.lookAt(tgt.current);
  });
  return null;
}

function Dim({ a, b, label, show }: { a: [number, number, number]; b: [number, number, number]; label: string; show: boolean }) {
  if (!show) return null;
  const m: [number, number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  return (
    <group>
      <Line points={[a, b]} color="#1E2A22" lineWidth={1.2} />
      {[a, b].map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.008, 12, 12]} /><meshBasicMaterial color="#1E2A22" /></mesh>)}
      <Html position={m} center zIndexRange={[5, 0]}><span className="whitespace-nowrap rounded-full bg-[#F6F2EB] px-2.5 py-1 text-[12px] font-semibold text-[#1E2A22] shadow-sm tabular-nums">{label}</span></Html>
    </group>
  );
}

export default function ChairStage({ progress, keys, finish, bolster, ottoman, free, lite, still, bg = "#DCD3C6" }:
  { progress: RefObject<number>; keys: Key[]; finish: Finish; bolster: boolean; ottoman: boolean; free: boolean; lite: boolean; still: boolean; bg?: string }) {
  const [explode, setExplode] = useState(0), [dims, setDims] = useState(false);
  const controls = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  useEffect(() => { if (free && controls.current) { controls.current.target.set(0.1, 0.42, 0.3); controls.current.update(); } }, [free]);
  return (
    <Canvas shadows dpr={lite ? [1, 1.5] : [1, 2]} camera={{ position: keys[0].pos, fov: 26, near: 0.05, far: 40 }} gl={{ antialias: true }}>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 6, 14]} />
      <Environment files="/concepts/ghela/studio.exr" environmentIntensity={0.55} />
      <directionalLight position={[-2.2, 4.2, 2.6]} intensity={2.6} castShadow shadow-mapSize={lite ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.015} shadow-radius={6}
        shadow-camera-left={-2} shadow-camera-right={2} shadow-camera-top={2} shadow-camera-bottom={-2} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.32} color="#3a2a1a" /></mesh>
      <ContactShadows opacity={0.55} scale={4} blur={1.6} far={0.6} resolution={lite ? 512 : 1024} color="#2a1d12" frames={still ? 1 : Infinity} />
      <Armchair finish={finish} explode={explode} bolster={bolster} />
      {ottoman && <group position={[0.15, 0, 1.0]} rotation={[0, -0.2, 0]}><Ottoman finish={finish} /></group>}
      <Dim a={[-0.4, 0.02, 0.5]} b={[0.4, 0.02, 0.5]} label="78 cm" show={dims} />
      <Dim a={[0.5, 0.02, -0.4]} b={[0.5, 0.02, 0.38]} label="80 cm" show={dims} />
      <Dim a={[-0.5, 0, -0.38]} b={[-0.5, 0.94, -0.38]} label="94 cm" show={dims} />
      <Dim a={[0.5, 0, 0.36]} b={[0.5, 0.46, 0.36]} label="Mặt ngồi 46 cm" show={dims} />
      <Rig progress={progress} keys={keys} free={free} still={still} onExplode={setExplode} onDims={setDims} />
      {free && <OrbitControls ref={controls} enablePan={false} enableZoom={false} minPolarAngle={0.55} maxPolarAngle={1.45} enableDamping />}
      <EffectComposer multisampling={lite ? 0 : 4} enabled={!lite}>
        <N8AO aoRadius={0.35} intensity={2.4} distanceFalloff={0.6} quality={lite ? "performance" : "high"} />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      </EffectComposer>
    </Canvas>
  );
}
