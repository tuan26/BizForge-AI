"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";

/*
 * BF-REAL-002 Vân Lĩnh: a whole hillside resort built in code and flown over by scroll.
 * Progress 0..1 (from the DOM) moves the camera and the sun: dawn → morning → noon (topographic plan) → dusk (choose a villa) → night.
 * Terrain = fbm value noise; contour lines are injected into the standard material; pines are one InstancedMesh.
 */
export type Villa = { id: string; name: string; pos: [number, number]; beds: number; area: number; view: string };
type Props = { progress: React.RefObject<number>; villas: Villa[]; selected: string; onSelect: (id: string) => void; lite: boolean; still: boolean; showPins: boolean; pinLayer: React.RefObject<HTMLDivElement | null> };

// ---- terrain ----
function hash(x: number, y: number) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
function vnoise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < 5; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
/** Height in world units. A lake sits at the south-west, the ridge rises to the north-east. */
export function heightAt(x: number, z: number) {
  const ridge = Math.max(0, (x * 0.35 - z * 0.45) / 10 + 0.4);
  const lake = Math.exp(-((x + 4.5) ** 2 + (z - 4) ** 2) / 14);
  return fbm(x * 0.12 + 3.1, z * 0.12 - 1.7) * 3.4 + ridge * 2.2 - lake * 3.2 - 0.6;
}
const SIZE = 36;
function Terrain({ contour }: { contour: React.RefObject<number> }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null), uni = useMemo(() => ({ uContour: { value: 0 } }), []);
  const geo = useMemo(() => {
    const seg = 220, g = new THREE.PlaneGeometry(SIZE, SIZE, seg, seg); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    const sand = new THREE.Color("#B9A27A"), grass = new THREE.Color("#5E7A3A"), pine = new THREE.Color("#2F4A2A"), rock = new THREE.Color("#7C7466");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), h = heightAt(x, z); p.setY(i, h);
      if (h < 0.15) c.copy(sand); else if (h < 1.6) c.copy(grass).lerp(pine, (h - 0.15) / 1.45); else c.copy(pine).lerp(rock, Math.min(1, (h - 1.6) / 1.6));
      c.offsetHSL(0, 0, (hash(x * 7, z * 7) - 0.5) * 0.04); col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  useEffect(() => {
    const m = mat.current!; // contour lines every 0.25 units, faded in by the "plan" chapter
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uContour = uni.uContour;
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vH;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvH = position.y;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vH; uniform float uContour;")
        .replace("#include <color_fragment>", `#include <color_fragment>
          float q = vH * 4.0, w = fwidth(q), d = 0.5 - abs(fract(q) - 0.5), line = 1.0 - smoothstep(0.0, w * 1.2, d);
          float q4 = q * 0.25, w4 = fwidth(q4), d4 = 0.5 - abs(fract(q4) - 0.5), major = 1.0 - smoothstep(0.0, w4 * 2.0, d4);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.93, 0.9, 0.82), diffuseColor.rgb * 0.6 + 0.35, 0.25), uContour * 0.85);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.27, 0.18), uContour * max(line * 0.55, major * 0.9));`);
    };
    m.needsUpdate = true;
  }, [uni]);
  useFrame(() => { uni.uContour.value = contour.current ?? 0; });
  return <mesh geometry={geo} receiveShadow castShadow><meshStandardMaterial ref={mat} vertexColors roughness={0.95} /></mesh>;
}
function Pines({ count, villas }: { count: number; villas: Villa[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => { const a = new THREE.ConeGeometry(0.16, 0.55, 7); a.translate(0, 0.42, 0); const b = new THREE.ConeGeometry(0.12, 0.4, 7); b.translate(0, 0.7, 0);
    const t = new THREE.CylinderGeometry(0.025, 0.03, 0.2, 5); t.translate(0, 0.1, 0); const m = mergeGeos([a, b, t]); return m; }, []);
  useEffect(() => {
    const m = ref.current!, o = new THREE.Object3D(), c = new THREE.Color(); let n = 0, tries = 0;
    while (n < count && tries++ < count * 20) {
      const x = (Math.random() - 0.5) * (SIZE - 2), z = (Math.random() - 0.5) * (SIZE - 2), h = heightAt(x, z);
      if (h < 0.35 || fbm(x * 0.3, z * 0.3) < 0.47 || villas.some((v) => Math.hypot(v.pos[0] - x, v.pos[1] - z) < 0.9) || Math.hypot(x + 9, z - 9.5) < 4) continue; // keep the lakeside camera clear
      o.position.set(x, h - 0.03, z); o.rotation.y = Math.random() * 6; o.scale.setScalar(0.7 + Math.random() * 0.8); o.updateMatrix(); m.setMatrixAt(n, o.matrix);
      m.setColorAt(n, c.set("#2D4A2B").offsetHSL((Math.random() - 0.5) * 0.04, 0, (Math.random() - 0.5) * 0.08)); n++;
    }
    m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [count, villas]);
  return <instancedMesh ref={ref} args={[geo, undefined, count]} castShadow><meshStandardMaterial roughness={0.9} /></instancedMesh>;
}
function mergeGeos(gs: THREE.BufferGeometry[]) { // tiny merge for non-indexed copies (avoids importing addons)
  const parts = gs.map((g) => g.toNonIndexed()), pos: number[] = [], nor: number[] = [];
  for (const g of parts) { pos.push(...(g.attributes.position.array as Float32Array)); nor.push(...(g.attributes.normal.array as Float32Array)); }
  const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); return m;
}

// ---- villas: timber box + dark roof; windows glow after sunset ----
let haloTex: THREE.Texture | null = null;
const halo = () => { if (haloTex) return haloTex; const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,190,110,1)"); g.addColorStop(0.25, "rgba(255,170,90,.45)"); g.addColorStop(1, "rgba(255,150,70,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); haloTex = new THREE.CanvasTexture(c); return haloTex; };
function VillaMesh({ v, glow, active, onSelect, showPin, pinLayer }: { v: Villa; glow: React.RefObject<number>; active: boolean; onSelect: (id: string) => void; showPin: boolean; pinLayer: Props["pinLayer"] }) {
  const win = useRef<THREE.MeshStandardMaterial>(null), glowMat = useRef<THREE.SpriteMaterial>(null), y = heightAt(v.pos[0], v.pos[1]), rot = Math.atan2(v.pos[0], v.pos[1]);
  useFrame(() => { const g = glow.current ?? 0; if (win.current) win.current.emissiveIntensity = g * 4; if (glowMat.current) glowMat.current.opacity = g * 0.9; });
  return (
    <group position={[v.pos[0], y, v.pos[1]]} rotation-y={rot}>
      <mesh position={[0, 0.03, 0]} receiveShadow><boxGeometry args={[1.05, 0.06, 0.8]} /><meshStandardMaterial color="#8C8577" roughness={1} /></mesh>
      <mesh position={[0, 0.22, 0]} castShadow><boxGeometry args={[0.8, 0.32, 0.55]} /><meshStandardMaterial color={active ? "#E8DCC6" : "#CDBFA6"} roughness={0.8} /></mesh>
      <mesh position={[0, 0.45, 0]} rotation-z={Math.PI / 4} castShadow><boxGeometry args={[0.44, 0.44, 0.62]} /><meshStandardMaterial color="#3A3631" roughness={0.7} /></mesh>
      <mesh position={[0, 0.2, 0.276]}><planeGeometry args={[0.6, 0.2]} /><meshStandardMaterial ref={win} color="#2A2620" emissive="#FFB35C" emissiveIntensity={0} /></mesh>
      <sprite position={[0, 0.25, 0.5]} scale={[1.3, 1.3, 1]}><spriteMaterial ref={glowMat} map={halo()} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      {showPin && (
        <Html position={[0, 1.05, 0]} center portal={pinLayer as React.RefObject<HTMLElement>} zIndexRange={[20, 0]}>
          <button type="button" onClick={() => onSelect(v.id)} aria-pressed={active}
            className={`pointer-events-auto whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium shadow-lg transition ${active ? "bg-[#F4EFE6] text-[#1E2A22] ring-2 ring-[#E3A857]" : "bg-[#1E2A22]/85 text-[#F4EFE6] hover:bg-[#1E2A22]"}`}>{v.name}</button>
        </Html>
      )}
    </group>
  );
}

// ---- time of day and camera, both from scroll ----
const SKY = ["#E8C9B5", "#BFD4E2", "#E9E4D8", "#E3A27A", "#141B26"].map((c) => new THREE.Color(c));
const SUN = ["#FFB98A", "#FFF3DF", "#FFFFFF", "#FF9A5A", "#5A6E9A"].map((c) => new THREE.Color(c));
const SUN_I = [2.2, 2.6, 2.4, 2.0, 0.25], SUN_ANG = [0.38, 0.7, 1.45, 2.45, 3.1];
const KEYS: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
  [[16, 11, 18], [0, 0, 0]],
  [[-9, 2.6, 9.5], [-3, 0.4, 1]],
  [[0.01, 26, 0.6], [0, 0, 0]],
  [[7, 4.2, 7.5], [3, 1.2, -1]],
  [[-12, 6, 13], [1, 1, -1]],
];
const KEYS_M: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
  [[20, 15, 24], [0, -2, 0]],
  [[-10, 2.4, 11], [-3, -0.4, 1]],
  [[0.01, 38, 0.6], [0, 0, 3]],
  [[8.5, 6, 10], [3, -0.2, -1]],
  [[-15, 8, 17], [1, -1, -1]],
];
const ease = (t: number) => t * t * (3 - 2 * t);
function World({ progress, villas, selected, onSelect, lite, still, showPins, pinLayer }: Props) {
  const { camera, scene, size, pointer } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null), hemi = useRef<THREE.HemisphereLight>(null);
  const contour = useRef(0), glow = useRef(0);
  const sky = useMemo(() => new THREE.Color(), []), fog = useMemo(() => new THREE.Fog("#E8C9B5", 18, 60), []);
  const pos = useMemo(() => new THREE.Vector3(), []), tgt = useMemo(() => new THREE.Vector3(), []), look = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => { scene.background = sky; scene.fog = fog; }, [scene, sky, fog]);
  useFrame((_, dt) => {
    const K = size.width / size.height < 0.8 ? KEYS_M : KEYS;
    const p = Math.min(0.9999, Math.max(0, progress.current ?? 0)) * (K.length - 1), i = Math.floor(p), t = ease(p - i);
    pos.lerpVectors(a.fromArray(K[i][0]), b.fromArray(K[i + 1][0]), t);
    tgt.lerpVectors(a.fromArray(K[i][1]), b.fromArray(K[i + 1][1]), t);
    const sel = villas.find((v) => v.id === selected); // chapter 3 looks at the chosen villa
    const w3 = i === 3 ? 1 - t : i === 2 ? t : 0;
    if (sel && w3 > 0) { a.set(sel.pos[0], heightAt(sel.pos[0], sel.pos[1]) + 0.3, sel.pos[1]); tgt.lerp(a, w3); b.set(sel.pos[0] + 4.6, a.y + 3.4, sel.pos[1] + 5.2); pos.lerp(b, w3 * 0.85); }
    if (!still) { pos.x += pointer.x * 0.5; pos.y += pointer.y * 0.25; }
    const k = still ? 1 : 1 - Math.pow(0.002, dt);
    camera.position.lerp(pos, k); look.lerp(tgt, k); camera.lookAt(look);
    sky.copy(SKY[i]).lerp(SKY[i + 1], t); fog.color.copy(sky);
    const ang = SUN_ANG[i] + (SUN_ANG[i + 1] - SUN_ANG[i]) * t;
    if (sun.current) { sun.current.position.set(Math.cos(ang) * 20, Math.sin(ang) * 16 + 1, -6); sun.current.color.copy(SUN[i]).lerp(SUN[i + 1], t); sun.current.intensity = SUN_I[i] + (SUN_I[i + 1] - SUN_I[i]) * t; }
    if (hemi.current) hemi.current.intensity = 0.35 + 0.5 * Math.sin(Math.min(Math.PI, ang));
    contour.current = i === 2 ? 1 - t : i === 1 ? t : 0;
    glow.current = Math.min(1, Math.max(0, p - 3.15) / 0.7); // lights come on after dusk
  });
  return (
    <>
      <hemisphereLight ref={hemi} args={["#DDE8F2", "#3B3326", 0.6]} />
      <directionalLight ref={sun} castShadow={!lite} position={[10, 12, -6]} shadow-mapSize={[2048, 2048]} shadow-camera-left={-18} shadow-camera-right={18} shadow-camera-top={18} shadow-camera-bottom={-18} />
      <Terrain contour={contour} />
      <Pines count={lite ? 700 : 2200} villas={villas} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.05, 0]}><planeGeometry args={[SIZE, SIZE]} /><meshPhysicalMaterial color="#5E7F86" roughness={0.12} metalness={0.1} transparent opacity={0.88} /></mesh>
      {villas.map((v) => <VillaMesh key={v.id} v={v} glow={glow} active={v.id === selected} onSelect={onSelect} showPin={showPins} pinLayer={pinLayer} />)}
    </>
  );
}

export default function Scene(p: Props) {
  return (
    <Canvas shadows={!p.lite} dpr={p.lite ? [1, 1.25] : [1, 1.75]} camera={{ position: [16, 11, 18], fov: 35, near: 0.1, far: 200 }} gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={p.still ? "demand" : "always"} eventSource={document.body} eventPrefix="client">
      <World {...p} />
    </Canvas>
  );
}
