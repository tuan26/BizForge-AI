"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html } from "@react-three/drei";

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
// Pines: three stacked cones with a dark-to-light gradient baked into vertex colours, plus a trunk.
// Broadleaf trees (clustered blobs) grow lower down, near the lake. Each instance is scaled unevenly so the forest is not a stamp.
function tint(g: THREE.BufferGeometry, lo: string, hi: string) {
  const p = g.attributes.position, c0 = new THREE.Color(lo), c1 = new THREE.Color(hi), c = new THREE.Color(), col = new Float32Array(p.count * 3);
  g.computeBoundingBox(); const y0 = g.boundingBox!.min.y, y1 = g.boundingBox!.max.y;
  for (let i = 0; i < p.count; i++) { c.copy(c0).lerp(c1, (p.getY(i) - y0) / (y1 - y0 || 1)); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3)); return g;
}
function pineGeo() {
  const parts: THREE.BufferGeometry[] = [];
  const t = new THREE.CylinderGeometry(0.022, 0.034, 0.26, 6); t.translate(0, 0.13, 0); parts.push(tint(t, "#3B2A1E", "#4E3826"));
  [[0.2, 0.42, 0.3], [0.16, 0.36, 0.52], [0.11, 0.3, 0.72], [0.06, 0.2, 0.88]].forEach(([r, h, y], k) => {
    const c = new THREE.ConeGeometry(r, h, 8, 1); c.translate(0, y, 0); c.rotateY(k * 0.7); parts.push(tint(c, "#1C2F1D", k > 1 ? "#4F6E3F" : "#3E5C35"));
  });
  return mergeGeos(parts);
}
function leafGeo() {
  const parts: THREE.BufferGeometry[] = [];
  const t = new THREE.CylinderGeometry(0.025, 0.04, 0.3, 6); t.translate(0, 0.15, 0); parts.push(tint(t, "#3E2E22", "#57412E"));
  [[0, 0.42, 0, 0.2], [0.11, 0.36, 0.06, 0.15], [-0.1, 0.38, -0.05, 0.16], [0.02, 0.55, -0.02, 0.14]].forEach(([x, y, z, r]) => {
    const b = new THREE.IcosahedronGeometry(r, 1); b.translate(x, y, z); parts.push(tint(b, "#2F4A29", "#667F45"));
  });
  return mergeGeos(parts);
}
function Forest({ count, villas, kind }: { count: number; villas: Villa[]; kind: "pine" | "leaf" }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => (kind === "pine" ? pineGeo() : leafGeo()), [kind]);
  useEffect(() => {
    const m = ref.current!, o = new THREE.Object3D(), c = new THREE.Color(); let n = 0, tries = 0, seed = kind === "pine" ? 1 : 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; // stable layout between visits
    while (n < count && tries++ < count * 30) {
      const x = (rnd() - 0.5) * (SIZE - 2), z = (rnd() - 0.5) * (SIZE - 2), h = heightAt(x, z), dense = fbm(x * 0.3, z * 0.3);
      const ok = kind === "pine" ? h > 0.45 && dense > 0.46 : h > 0.12 && h < 1.3 && dense > 0.4 && dense < 0.56;
      if (!ok || villas.some((v) => Math.hypot(v.pos[0] - x, v.pos[1] - z) < 0.95) || Math.hypot(x + 9, z - 9.5) < 4) continue; // keep the lakeside camera clear
      const s = 0.65 + rnd() * 0.85 + (kind === "pine" ? Math.max(0, h - 1.5) * 0.12 : 0);
      o.position.set(x, h - 0.04, z); o.rotation.set((rnd() - 0.5) * 0.08, rnd() * 6.28, (rnd() - 0.5) * 0.08); o.scale.set(s * (0.85 + rnd() * 0.3), s * (0.9 + rnd() * 0.5), s * (0.85 + rnd() * 0.3));
      o.updateMatrix(); m.setMatrixAt(n, o.matrix);
      m.setColorAt(n, c.setRGB(1, 1, 1).offsetHSL((rnd() - 0.5) * 0.03, 0, (rnd() - 0.5) * 0.14)); n++;
    }
    m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [count, villas, kind]);
  return <instancedMesh ref={ref} args={[geo, undefined, count]} castShadow receiveShadow><meshStandardMaterial vertexColors roughness={0.88} /></instancedMesh>;
}
function mergeGeos(gs: THREE.BufferGeometry[]) { // tiny merge for non-indexed copies (avoids importing addons)
  const parts = gs.map((g) => g.toNonIndexed()), pos: number[] = [], nor: number[] = [], col: number[] = [];
  for (const g of parts) { pos.push(...(g.attributes.position.array as Float32Array)); nor.push(...(g.attributes.normal.array as Float32Array)); if (g.attributes.color) col.push(...(g.attributes.color.array as Float32Array)); }
  const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  if (col.length === pos.length) m.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return m;
}

// ---- mist: soft noise sprites that hang over the lake and valleys at dawn and after dark ----
let mistTex: THREE.Texture | null = null;
const mistMap = () => { if (mistTex) return mistTex; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!;
  for (let i = 0; i < 46; i++) { const px = 128 + (hash(i, 1) - 0.5) * 150, py = 128 + (hash(i, 2) - 0.5) * 70, r = 30 + hash(i, 3) * 60, g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, "rgba(255,255,255,.16)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  mistTex = new THREE.CanvasTexture(c); return mistTex; };
function Mist({ amount, tint: tintRef, still }: { amount: React.RefObject<number>; tint: THREE.Color; still: boolean }) {
  const puffs = useMemo(() => Array.from({ length: 16 }, (_, i) => { const a = hash(i, 9) * 6.28, r = 1 + hash(i, 4) * 9; const x = -4.5 + Math.cos(a) * r * 0.8, z = 4 + Math.sin(a) * r * 0.6;
    return { x, z, y: Math.max(0.15, heightAt(x, z)) + 0.35 + hash(i, 5) * 0.6, s: 6 + hash(i, 6) * 6, v: 0.05 + hash(i, 7) * 0.08 }; }), []);
  const refs = useRef<(THREE.Sprite | null)[]>([]);
  useFrame(({ clock }) => { const t = clock.elapsedTime, k = amount.current ?? 0;
    refs.current.forEach((sp, i) => { if (!sp) return; const p = puffs[i]; sp.position.x = p.x + (still ? 0 : Math.sin(t * p.v + i) * 1.2); (sp.material as THREE.SpriteMaterial).opacity = k * 0.85; (sp.material as THREE.SpriteMaterial).color.copy(tintRef); }); });
  return <>{puffs.map((p, i) => <sprite key={i} ref={(el) => { refs.current[i] = el; }} position={[p.x, p.y, p.z]} scale={[p.s, p.s * 0.42, 1]}><spriteMaterial map={mistMap()} transparent opacity={0} depthWrite={false} /></sprite>)}</>;
}

// ---- villas: timber box + dark roof; windows glow after sunset ----
let haloTex: THREE.Texture | null = null;
const halo = () => { if (haloTex) return haloTex; const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,190,110,1)"); g.addColorStop(0.25, "rgba(255,170,90,.45)"); g.addColorStop(1, "rgba(255,150,70,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); haloTex = new THREE.CanvasTexture(c); return haloTex; };
let geos: Record<string, THREE.BufferGeometry> | null = null;
const G = () => {
  if (geos) return geos;
  const tri = new THREE.Shape(); tri.moveTo(-0.52, 0); tri.lineTo(0, 0.34); tri.lineTo(0.52, 0); tri.lineTo(-0.52, 0);
  const roof = new THREE.ExtrudeGeometry(tri, { depth: 0.74, bevelEnabled: false }); roof.translate(0, 0, -0.37);
  const m1 = new THREE.BoxGeometry(0.012, 0.3, 0.01), m2 = m1.clone(), m3 = m1.clone(); m1.translate(-0.2, 0, 0); m3.translate(0.2, 0, 0);
  geos = { plinth: new THREE.BoxGeometry(0.98, 0.12, 0.72), deck: new THREE.BoxGeometry(1.0, 0.03, 0.3), body: new THREE.BoxGeometry(0.84, 0.36, 0.56),
    glass: new THREE.PlaneGeometry(0.72, 0.3), mullion: mergeGeos([m1, m2, m3]), roof, chimney: new THREE.BoxGeometry(0.1, 0.24, 0.1) };
  return geos;
};
function VillaMesh({ v, glow, active, onSelect, showPin, pinLayer }: { v: Villa; glow: React.RefObject<number>; active: boolean; onSelect: (id: string) => void; showPin: boolean; pinLayer: Props["pinLayer"] }) {
  const win = useRef<THREE.MeshPhysicalMaterial>(null), glowMat = useRef<THREE.SpriteMaterial>(null), y = heightAt(v.pos[0], v.pos[1]), rot = Math.atan2(v.pos[0], v.pos[1]);
  useFrame(() => { const g = glow.current ?? 0; if (win.current) win.current.emissiveIntensity = g * 4; if (glowMat.current) glowMat.current.opacity = g * 0.9; });
  return (
    <group position={[v.pos[0], y, v.pos[1]]} rotation-y={rot}>
      {/* stone plinth, timber deck on the view side, cedar-clad body, full-height glass, gable roof with overhang, chimney */}
      <mesh position={[0, 0.06, -0.02]} castShadow receiveShadow geometry={G().plinth}><meshStandardMaterial color="#8F887C" roughness={0.95} /></mesh>
      <mesh position={[0, 0.14, 0.43]} castShadow receiveShadow geometry={G().deck}><meshStandardMaterial color="#6E5A47" roughness={0.85} /></mesh>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow geometry={G().body}><meshStandardMaterial color={active ? "#B8936C" : "#937559"} roughness={0.72} /></mesh>
      <mesh position={[0, 0.3, 0.283]} geometry={G().glass}><meshPhysicalMaterial ref={win} color="#1F2B30" roughness={0.06} metalness={0.1} clearcoat={1} emissive="#FFB35C" emissiveIntensity={0} /></mesh>
      <mesh position={[0, 0.3, 0.29]} geometry={G().mullion}><meshStandardMaterial color="#2A2420" roughness={0.6} /></mesh>
      <mesh position={[0, 0.46, 0]} castShadow geometry={G().roof}><meshStandardMaterial color="#3B3732" roughness={0.6} metalness={0.1} /></mesh>
      <mesh position={[0.26, 0.66, -0.12]} castShadow geometry={G().chimney}><meshStandardMaterial color="#7A7368" roughness={0.95} /></mesh>
      <sprite position={[0, 0.3, 0.55]} scale={[1.4, 1.4, 1]}><spriteMaterial ref={glowMat} map={halo()} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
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
const ENV_I = [0.35, 0.5, 0.45, 0.4, 0.06], MIST = [0.75, 0.22, 0, 0.2, 0.4], FOG_FAR = [42, 70, 120, 60, 48];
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
  const contour = useRef(0), glow = useRef(0), mist = useRef(0);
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
    mist.current = MIST[i] + (MIST[i + 1] - MIST[i]) * t;
    fog.far = FOG_FAR[i] + (FOG_FAR[i + 1] - FOG_FAR[i]) * t; fog.near = fog.far * 0.3;
    scene.environmentIntensity = ENV_I[i] + (ENV_I[i + 1] - ENV_I[i]) * t;
    glow.current = Math.min(1, Math.max(0, p - 3.15) / 0.7); // lights come on after dusk
  });
  return (
    <>
      <hemisphereLight ref={hemi} args={["#DDE8F2", "#3B3326", 0.6]} />
      <directionalLight ref={sun} castShadow={!lite} position={[10, 12, -6]} shadow-mapSize={[2048, 2048]} shadow-camera-left={-18} shadow-camera-right={18} shadow-camera-top={18} shadow-camera-bottom={-18} />
      <Terrain contour={contour} />
      <Environment files="/concepts/hdri/sunset.exr" />
      <Forest kind="pine" count={lite ? 650 : 2000} villas={villas} />
      <Forest kind="leaf" count={lite ? 180 : 520} villas={villas} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.05, 0]} receiveShadow><planeGeometry args={[SIZE, SIZE]} /><meshPhysicalMaterial color="#3F5E66" roughness={0.04} metalness={0} clearcoat={1} clearcoatRoughness={0.05} transparent opacity={0.9} /></mesh>
      <Mist amount={mist} tint={sky} still={still} />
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
