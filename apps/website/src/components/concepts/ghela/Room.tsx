"use client";
/**
 * L4 flagship scene: a living room in one continuous camera move. Scroll drives the camera, the sun through the window
 * (dawn → noon → dusk → lamp light), and the chair assembling itself. All geometry is procedural; HDRI is CC0 (Poly Haven).
 */
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { DepthOfField, EffectComposer, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { Armchair, Ottoman, SideTable, type Finish } from "./Furniture";

export type RoomKey = { pos: [number, number, number]; target: [number, number, number]; tod: number; explode?: number };
const sm = (t: number) => t * t * (3 - 2 * t);
const lerpC = (a: string, b: string, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), t);
/** colour/intensity of the sun and sky over the day: 0 dawn … 1 night */
const SKY = [["#F0C3A0", "#FFC79A", 3.2, 0.12], ["#D7E3EA", "#FFF1DA", 6.5, 0.42], ["#CFE0EC", "#FFFFFF", 5.5, 0.72], ["#E9A066", "#FFA860", 4.0, 0.15], ["#121826", "#7F96E8", 0.12, 0.08]] as const;
function sky(tod: number) {
  const x = Math.min(0.9999, Math.max(0, tod)) * (SKY.length - 1), i = Math.floor(x), f = sm(x - i), a = SKY[i], b = SKY[i + 1];
  return { sky: lerpC(a[0], b[0], f), sun: lerpC(a[1], b[1], f), power: a[2] + (b[2] - a[2]) * f, elev: a[3] + (b[3] - a[3]) * f };
}

function planks() {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!; let seed = 5; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let row = 0; row < 8; row++) {
    let x = -r() * 400;
    while (x < s) {
      const w = 380 + r() * 420, l = 196 + r() * 26; g.fillStyle = `rgb(${l},${l - 14},${l - 34})`; g.fillRect(x, row * 128, w, 128);
      for (let k = 0; k < 26; k++) { g.strokeStyle = `rgba(90,60,30,${0.05 + r() * 0.08})`; g.lineWidth = 0.6 + r() * 2; g.beginPath(); const y0 = row * 128 + r() * 128; g.moveTo(x, y0); g.bezierCurveTo(x + w * 0.3, y0 + (r() - 0.5) * 18, x + w * 0.7, y0 + (r() - 0.5) * 18, x + w, y0 + (r() - 0.5) * 10); g.stroke(); }
      g.fillStyle = "rgba(60,40,20,.35)"; g.fillRect(x, row * 128, 2, 128); x += w;
    }
    g.fillStyle = "rgba(60,40,20,.4)"; g.fillRect(0, row * 128, s, 2);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function artwork() {
  const c = document.createElement("canvas"); c.width = 600; c.height = 800; const g = c.getContext("2d")!;
  g.fillStyle = "#EFE8DC"; g.fillRect(0, 0, 600, 800); g.fillStyle = "#B4643F"; g.beginPath(); g.arc(380, 300, 150, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#2F3B32"; g.fillRect(90, 430, 330, 250); g.fillStyle = "#D9C7A5"; g.fillRect(250, 520, 260, 170);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function Vase({ p, h, r, color }: { p: [number, number, number]; h: number; r: number; color: string }) {
  const g = useMemo(() => new THREE.LatheGeometry([[0, 0], [r * 0.7, 0], [r * 0.95, h * 0.18], [r, h * 0.45], [r * 0.55, h * 0.82], [r * 0.42, h * 0.95], [r * 0.48, h]].map(([x, y]) => new THREE.Vector2(x, y)), 64), [h, r]);
  return <mesh geometry={g} position={p} castShadow receiveShadow><meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.25} /></mesh>;
}
function Branches() {
  const gs = useMemo(() => [[[0, 0, 0], [0.05, 0.4, 0.02], [0.18, 0.8, -0.02], [0.34, 1.1, 0.05]], [[0, 0, 0], [-0.04, 0.45, 0], [-0.2, 0.75, 0.05], [-0.28, 1.0, 0.12]], [[0, 0, 0], [0.01, 0.5, -0.05], [0.06, 0.95, -0.12], [0.02, 1.25, -0.2]]]
    .map((pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))), 40, 0.007, 6)), []);
  return <group>{gs.map((g, i) => <mesh key={i} geometry={g} castShadow><meshStandardMaterial color="#4A3626" roughness={0.9} /></mesh>)}</group>;
}
function Lamp({ on }: { on: number }) {
  const g = useMemo(() => ({
    arc: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.02, 0], [0, 1.2, 0], [0.15, 1.75, 0], [0.55, 1.95, 0], [0.9, 1.78, 0]].map(([x, y, z]) => new THREE.Vector3(x, y, z))), 80, 0.012, 10),
    shade: new THREE.SphereGeometry(0.17, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
  }), []);
  return (
    <group>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow><cylinderGeometry args={[0.16, 0.17, 0.04, 48]} /><meshStandardMaterial color="#2B2B2B" roughness={0.3} metalness={0.2} /></mesh>
      <mesh geometry={g.arc} castShadow><meshStandardMaterial color="#B08A4E" metalness={1} roughness={0.3} /></mesh>
      <mesh geometry={g.shade} position={[0.9, 1.78, 0]} castShadow><meshStandardMaterial color="#EDE4D3" side={THREE.DoubleSide} emissive="#FFC58A" emissiveIntensity={on * 2.2} roughness={0.8} /></mesh>
      <pointLight position={[0.9, 1.6, 0]} intensity={on * 9} distance={5} decay={1.6} color="#FFB877" castShadow={false} />
    </group>
  );
}

function World({ progress, keys: keysD, keysM, finish, wall, free, lite, still, setNight }:
  { progress: RefObject<number>; keys: RoomKey[]; keysM: RoomKey[]; finish: Finish; wall: string; free: boolean; lite: boolean; still: boolean; setNight: (n: number) => void }) {
  const { camera, scene, size } = useThree();
  const portrait = size.width / size.height < 0.9, keys = portrait ? keysM : keysD; // phones get their own camera path (the room has walls to stay inside)
  useEffect(() => { const c = camera as THREE.PerspectiveCamera; c.fov = portrait ? 46 : 34; c.updateProjectionMatrix(); }, [camera, portrait]);
  const sun = useRef<THREE.DirectionalLight>(null), tgt = useRef(new THREE.Vector3(...keys[0].target)), P = useRef(new THREE.Vector3()), T = useRef(new THREE.Vector3());
  const [explode, setExplode] = useState(keys[0].explode ?? 0), [lampOn, setLampOn] = useState(0), beams = useRef<THREE.MeshBasicMaterial>(null);
  const floorTex = useMemo(() => planks(), []), art = useMemo(() => artwork(), []);
  useFrame((st, dt) => {
    const p = Math.min(keys.length - 1, Math.max(0, progress.current ?? 0)), i = Math.floor(p), f = sm(p - i), a = keys[i], b = keys[Math.min(keys.length - 1, i + 1)];
    const tod = a.tod + (b.tod - a.tod) * f, ex = (a.explode ?? 0) + ((b.explode ?? 0) - (a.explode ?? 0)) * f, s = sky(tod);
    (scene.background as THREE.Color | null)?.copy?.(s.sky);
    scene.environmentIntensity = 0.03 + 0.032 * s.power * (1 - 0.8 * Math.max(0, tod - 0.8) / 0.2);
    if (sun.current) {
      const el = s.elev, az = -0.35 + tod * 0.7; sun.current.position.set(-6 * Math.cos(el), 6 * Math.sin(el) + 0.6, 6 * Math.sin(az)); sun.current.color.copy(s.sun); sun.current.intensity = s.power;
    }
    if (beams.current) beams.current.opacity = Math.max(0, 0.11 * (1 - Math.abs(tod - 0.3) * 2.2));
    if (Math.abs(ex - explode) > 0.004) setExplode(ex);
    const on = sm(Math.min(1, Math.max(0, (tod - 0.8) / 0.15))); if (Math.abs(on - lampOn) > 0.02) { setLampOn(on); setNight(on); }
    if (free) return;
    P.current.set(...a.pos).lerp(new THREE.Vector3(...b.pos), f); T.current.set(...a.target).lerp(new THREE.Vector3(...b.target), f);
    if (!still) P.current.x += Math.sin(st.clock.elapsedTime * 0.25) * 0.04;
    const k = still ? 1 : 1 - Math.exp(-dt * 2.6); camera.position.lerp(P.current, k); tgt.current.lerp(T.current, k); camera.lookAt(tgt.current);
  });
  const wallM = <meshStandardMaterial color={wall} roughness={0.95} />;
  const W = -2.3; // window wall x
  return (
    <>
      <color attach="background" args={["#F0C3A0"]} />
      <Environment files="/concepts/ghela/apartment.exr" />
      
      <directionalLight ref={sun} castShadow intensity={3} shadow-mapSize={lite ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-radius={4}
        shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-far={20} />
      {/* floor, rug */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[9, 9]} /><meshStandardMaterial map={floorTex} roughness={0.55} /></mesh>
      <mesh position={[0.25, 0.006, 0.35]} receiveShadow><cylinderGeometry args={[1.25, 1.25, 0.012, 96]} /><meshStandardMaterial color="#C9BCA6" roughness={1} /></mesh>
      {/* back wall, right wall, ceiling */}
      <mesh position={[0, 1.45, -1.7]} receiveShadow castShadow><boxGeometry args={[9, 2.9, 0.12]} />{wallM}</mesh>
      <mesh position={[3.6, 1.45, 0]} receiveShadow><boxGeometry args={[0.12, 2.9, 9]} />{wallM}</mesh>
      <mesh position={[0, 2.95, 0]} castShadow receiveShadow><boxGeometry args={[9, 0.12, 9]} /><meshStandardMaterial color="#EDE6DA" roughness={1} /></mesh>
      {/* window wall with a tall opening and mullions: the sun draws the frame on the floor */}
      <group position={[W, 0, 0]}>
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow><boxGeometry args={[0.14, 0.4, 9]} />{wallM}</mesh>
        <mesh position={[0, 2.7, 0]} castShadow receiveShadow><boxGeometry args={[0.14, 0.6, 9]} />{wallM}</mesh>
        <mesh position={[0, 1.45, -2.9]} castShadow receiveShadow><boxGeometry args={[0.14, 2.9, 3.4]} />{wallM}</mesh>
        <mesh position={[0, 1.45, 2.95]} castShadow receiveShadow><boxGeometry args={[0.14, 2.9, 3.1]} />{wallM}</mesh>
        {[-1.2, -0.4, 0.4, 1.2].map((z) => <mesh key={z} position={[0, 1.4, z]} castShadow><boxGeometry args={[0.08, 2.0, 0.045]} /><meshStandardMaterial color="#3A3127" roughness={0.6} /></mesh>)}
        <mesh position={[0, 1.75, 0]} castShadow><boxGeometry args={[0.08, 0.045, 2.8]} /><meshStandardMaterial color="#3A3127" roughness={0.6} /></mesh>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[0.36, 0.04, 2.9]} /><meshStandardMaterial color="#D9CDB9" roughness={0.8} /></mesh>
      </group>
      {/* light shafts */}
      <mesh position={[-1.3, 1.25, 0.1]} rotation={[0, 0, -0.62]}><boxGeometry args={[0.02, 3.2, 2.6]} /><meshBasicMaterial ref={beams} color="#FFE7C2" transparent opacity={0.08} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      {/* furniture */}
      <group position={[0.2, 0, 0]} rotation={[0, -0.35, 0]}>
        <Armchair finish={finish} explode={explode} />
        <group position={[0.2, 0, 0.95]} rotation={[0, 0.25, 0]} scale={explode > 0.05 ? 0.0001 : 1}><Ottoman finish={finish} /></group>
      </group>
      <group position={[-0.85, 0, 0.25]}><SideTable wood={finish.wood} /><Vase p={[0.05, 0.53, 0.02]} h={0.2} r={0.06} color="#2F3B32" /></group>
      <group position={[1.55, 0, -1.15]}><Lamp on={lampOn} /></group>
      {/* low shelf, ceramics, artwork, branches */}
      <mesh position={[1.0, 0.22, -1.45]} castShadow receiveShadow><boxGeometry args={[2.2, 0.44, 0.38]} /><meshStandardMaterial color="#5B3B27" roughness={0.5} /></mesh>
      <Vase p={[0.3, 0.44, -1.45]} h={0.34} r={0.11} color="#E9E2D6" /><Vase p={[0.62, 0.44, -1.42]} h={0.22} r={0.08} color="#B4643F" />
      <group position={[0.3, 0.76, -1.45]}><Branches /></group>
      <group position={[1.3, 1.45, -1.63]}>
        <mesh castShadow><boxGeometry args={[0.66, 0.86, 0.03]} /><meshStandardMaterial color="#3A2A1E" roughness={0.5} /></mesh>
        <mesh position={[0, 0, 0.017]}><planeGeometry args={[0.6, 0.8]} /><meshStandardMaterial map={art} roughness={0.9} /></mesh>
      </group>
      {free && <OrbitControls target={[0.25, 0.5, 0.2]} enablePan={false} enableZoom={false} minPolarAngle={0.7} maxPolarAngle={1.42} minAzimuthAngle={-0.9} maxAzimuthAngle={1.2} enableDamping />}
      {!lite && (
        <EffectComposer multisampling={0}>
          <N8AO aoRadius={0.45} intensity={2.2} distanceFalloff={0.7} quality="medium" halfRes />
          <DepthOfField target={[0.2, 0.5, 0.1]} focalLength={0.06} bokehScale={2.2} height={480} />
          <Vignette offset={0.25} darkness={0.55} />
          <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        </EffectComposer>
      )}
    </>
  );
}

export default function Room(props: { progress: RefObject<number>; keys: RoomKey[]; keysM: RoomKey[]; finish: Finish; wall: string; free: boolean; lite: boolean; still: boolean; setNight: (n: number) => void }) {
  return (
    <Canvas shadows dpr={props.lite ? [1, 1.25] : [1, 1.75]} camera={{ position: props.keys[0].pos, fov: 34, near: 0.05, far: 60 }} gl={{ antialias: !props.lite }}>
      <World {...props} />
    </Canvas>
  );
}

