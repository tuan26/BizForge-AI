"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Html } from "@react-three/drei";
import { D, FH, FLOORS, UNITS, W, unitCenter } from "./spec";

/*
 * BF-REAL-003 Hiên Nam: a riverside apartment block built in code, driven by scroll.
 * Chapters: 0 dusk arrival → 1 site plan with walking rings → 2 pick a floor → 3 cut away the floors above and pick a unit
 * → 4 move the sun through the day → 5 night. Progress 0..1 comes from the DOM; floor, unit and hour come from React state/refs.
 */
type Props = { progress: React.RefObject<number>; hour: React.RefObject<number>; floor: number; unit: string; onUnit: (id: string) => void; lite: boolean; still: boolean; pins: number; pinLayer: React.RefObject<HTMLDivElement | null> };
const N = 6; // chapters
const ease = (t: number) => t * t * (3 - 2 * t);
const yOf = (f: number) => (f - 1) * FH;

// ---------- small geometry helpers ----------
function tint(g: THREE.BufferGeometry, lo: string, hi: string) {
  const p = g.attributes.position, a = new THREE.Color(lo), b = new THREE.Color(hi), c = new THREE.Color(), col = new Float32Array(p.count * 3);
  g.computeBoundingBox(); const y0 = g.boundingBox!.min.y, y1 = g.boundingBox!.max.y;
  for (let i = 0; i < p.count; i++) { c.copy(a).lerp(b, (p.getY(i) - y0) / (y1 - y0 || 1)); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3)); return g;
}
function merge(gs: THREE.BufferGeometry[]) {
  const pos: number[] = [], nor: number[] = [], col: number[] = [];
  for (const g0 of gs) { const g = g0.toNonIndexed(); pos.push(...(g.attributes.position.array as Float32Array)); nor.push(...(g.attributes.normal.array as Float32Array)); if (g.attributes.color) col.push(...(g.attributes.color.array as Float32Array)); }
  const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  if (col.length === pos.length) m.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return m;
}
const rand = (s: number) => { const x = Math.sin(s * 91.7) * 43758.5453; return x - Math.floor(x); };

// ---------- the building ----------
type FloorRefs = { slab: THREE.MeshStandardMaterial | null; glass: THREE.MeshPhysicalMaterial | null; grp?: THREE.Group | null };
function Building({ floor, cut, glow, pick }: { floor: number; cut: React.RefObject<number>; glow: React.RefObject<number>; pick: React.RefObject<number> }) {
  const mats = useRef<FloorRefs[]>([]);
  const fins = useRef<THREE.InstancedMesh>(null);
  const finCount = FLOORS * 26;
  const last = useRef(""), roof = useRef<THREE.Group>(null);
  useFrame(() => {
    const c = cut.current ?? 0, g = glow.current ?? 0, k = pick.current ?? 0;
    for (let f = 1; f <= FLOORS; f++) {
      const m = mats.current[f]; if (!m?.slab || !m.glass) continue;
      const above = f > floor, o = above ? 1 - c * 0.94 : 1;
      m.slab.opacity = o; m.slab.transparent = o < 1; m.slab.depthWrite = o > 0.5;
      m.glass.opacity = (above ? 1 - c * 0.97 : 1) * (f === floor ? 1 - c * 0.9 : 1) * 0.88;
      m.glass.depthWrite = false;
      if (m.grp) m.grp.visible = !(above && c > 0.97);
      if (m.grp) m.grp.children.forEach((ch, j) => { if (j >= 2) { const mm = (ch as THREE.Mesh).material as THREE.MeshStandardMaterial; mm.transparent = true; mm.opacity = (j === 3 ? 0.35 : 1) * (above ? 1 - c : 1); } });
      const lit = f === 1 ? Math.max(g, 0.25) : g * (0.35 + 0.65 * rand(f * 7)); // not every flat is home at night
      m.glass.emissiveIntensity = lit * 1.6 + (f === floor ? k * 0.9 : 0);
      m.glass.emissive.set(f === floor && k > 0.05 ? "#E9B872" : "#FFB866");
    }
    if (roof.current) roof.current.visible = c < 0.3;
    const key = `${floor}:${c > 0.5}`; // hide the façade fins above the cut
    if (fins.current && key !== last.current) {
      last.current = key; const o = new THREE.Object3D(); let n = 0;
      for (let f = 1; f <= FLOORS; f++) for (let s = 0; s < 2; s++) for (let i = 0; i < 13; i++) {
        const show = !(c > 0.5 && f >= floor - 1); o.position.set(-W / 2 + 0.28 + i * ((W - 0.56) / 12), yOf(f) + FH / 2, (s ? 1 : -1) * (D / 2 + 0.03));
        o.scale.set(1, show ? 1 : 0.0001, 1); o.updateMatrix(); fins.current.setMatrixAt(n++, o.matrix);
      }
      fins.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group>
      {Array.from({ length: FLOORS }, (_, i) => i + 1).map((f) => (
        <group key={f} position={[0, yOf(f), 0]} ref={(g) => { (mats.current[f] ??= { slab: null, glass: null }).grp = g; }}>
          <mesh position={[0, 0.025, 0]} castShadow receiveShadow><boxGeometry args={[W + 0.3, 0.05, D + 0.3]} /><meshStandardMaterial ref={(m) => { (mats.current[f] ??= { slab: null, glass: null }).slab = m; }} color={f === 1 ? "#B9B0A2" : "#E4DDD1"} roughness={0.85} /></mesh>
          <mesh position={[0, FH / 2 + 0.02, 0]}><boxGeometry args={[W - 0.08, FH - 0.06, D - 0.08]} /><meshPhysicalMaterial ref={(m) => { (mats.current[f] ??= { slab: null, glass: null }).glass = m; }} color={f === 1 ? "#3A3A34" : "#2D3B40"} roughness={0.05} metalness={0.25} clearcoat={1} transparent emissive="#FFB866" emissiveIntensity={0} /></mesh>
          {f > 1 && <mesh position={[0, 0.02, D / 2 + 0.36]} castShadow receiveShadow><boxGeometry args={[W - 0.2, 0.04, 0.5]} /><meshStandardMaterial color="#E4DDD1" roughness={0.85} /></mesh>}
          {f > 1 && <mesh position={[0, 0.12, D / 2 + 0.6]}><boxGeometry args={[W - 0.2, 0.16, 0.01]} /><meshPhysicalMaterial color="#9DB4B8" roughness={0.1} transparent opacity={0.35} /></mesh>}
        </group>
      ))}
      <instancedMesh ref={fins} args={[undefined, undefined, finCount]} castShadow><boxGeometry args={[0.04, FH, 0.09]} /><meshStandardMaterial color="#8C6F4E" roughness={0.6} /></instancedMesh>
      <group ref={roof} position={[0, yOf(FLOORS + 1), 0]}>
        <mesh position={[0, 0.03, 0]} castShadow receiveShadow><boxGeometry args={[W + 0.3, 0.06, D + 0.3]} /><meshStandardMaterial color="#D9D1C4" roughness={0.9} /></mesh>
        <mesh position={[-1.4, 0.1, 0]} receiveShadow><boxGeometry args={[3.6, 0.08, D - 0.6]} /><meshStandardMaterial color="#6F8455" roughness={1} /></mesh>
        <mesh position={[2.2, 0.32, 0]} castShadow><boxGeometry args={[2, 0.05, 1.6]} /><meshStandardMaterial color="#8C6F4E" roughness={0.6} /></mesh>
      </group>
    </group>
  );
}

// ---------- the cut-away floor plate with units ----------
function Plate({ floor, unit, onUnit, cut, showPins, pinLayer }: { floor: number; unit: string; onUnit: (id: string) => void; cut: React.RefObject<number>; showPins: boolean; pinLayer: Props["pinLayer"] }) {
  const grp = useRef<THREE.Group>(null), mats = useRef<THREE.MeshStandardMaterial[]>([]);
  useFrame(() => { const c = cut.current ?? 0; if (grp.current) grp.current.visible = c > 0.02; mats.current.forEach((m) => m && (m.opacity = Math.min(1, c * 1.4))); });
  const depth = D / 2 - 0.32;
  let k = 0; const reg = (m: THREE.MeshStandardMaterial | null) => { if (m) mats.current[k++] = m; };
  return (
    <group ref={grp} position={[0, yOf(floor) + 0.055, 0]}>
      <mesh position={[0, 0.005, 0]}><boxGeometry args={[W - 0.1, 0.01, 0.5]} /><meshStandardMaterial ref={reg} color="#CFC6B8" transparent /></mesh>
      {UNITS.map((u) => {
        const [cx, cz] = unitCenter(u), on = u.id === unit;
        return (
          <group key={u.id} position={[cx, 0, cz]}>
            <mesh position={[0, on ? 0.03 : 0.012, 0]} receiveShadow><boxGeometry args={[u.x1 - u.x0 - 0.06, on ? 0.04 : 0.02, depth]} /><meshStandardMaterial ref={reg} color={on ? "#E9B872" : u.color} roughness={0.7} transparent /></mesh>
            <mesh position={[(u.x1 - u.x0) / 2 - 0.03, 0.14, 0]} castShadow><boxGeometry args={[0.03, 0.26, depth]} /><meshStandardMaterial ref={reg} color="#F2EDE4" transparent /></mesh>
            <mesh position={[0, 0.14, (u.side === "S" ? -1 : 1) * (depth / 2)]} castShadow><boxGeometry args={[u.x1 - u.x0 - 0.06, 0.26, 0.03]} /><meshStandardMaterial ref={reg} color="#F2EDE4" transparent /></mesh>
            <mesh position={[-(u.x1 - u.x0) / 6, 0.14, 0]} castShadow><boxGeometry args={[0.025, 0.26, depth * 0.55]} /><meshStandardMaterial ref={reg} color="#F2EDE4" transparent /></mesh>
            {showPins && (
              <Html position={[0, 0.5, 0]} center portal={pinLayer as React.RefObject<HTMLElement>} zIndexRange={[20, 0]}>
                <button type="button" onClick={() => onUnit(u.id)} aria-pressed={on}
                  className={`pointer-events-auto whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium shadow-lg transition ${on ? "bg-[#F3EEE6] text-[#10161B] ring-2 ring-[#B4874E]" : "bg-[#10161B]/85 text-[#F3EEE6] hover:bg-[#10161B]"}`}>
                  {u.id} · {u.type} · {u.area} m²
                </button>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

// ---------- surroundings ----------
function Trees({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => {
    const t = new THREE.CylinderGeometry(0.03, 0.045, 0.34, 6); t.translate(0, 0.17, 0);
    const parts = [tint(t, "#3E2E22", "#57412E")];
    [[0, 0.5, 0, 0.26], [0.14, 0.42, 0.06, 0.19], [-0.13, 0.44, -0.05, 0.2], [0.02, 0.66, -0.02, 0.17]].forEach(([x, y, z, r]) => { const b = new THREE.IcosahedronGeometry(r, 1); b.translate(x, y, z); parts.push(tint(b, "#2E4A2A", "#6E8C4A")); });
    return merge(parts);
  }, []);
  useEffect(() => {
    const m = ref.current!, o = new THREE.Object3D(); let n = 0;
    for (let i = 0; n < count && i < count * 6; i++) {
      const promenade = i % 3 !== 0;
      const x = promenade ? -24 + (i * 0.73) % 48 : (rand(i) - 0.5) * 22, z = promenade ? 5.2 + rand(i + 3) * 0.9 : -0.5 + (rand(i + 5) - 0.5) * 7;
      if (!promenade && Math.abs(x) < W / 2 + 0.9 && Math.abs(z) < D / 2 + 1.2) continue; // keep the building clear
      if (!promenade && z < -2.6) continue;
      const s = 0.8 + rand(i + 9) * 0.7; o.position.set(x, 0, z); o.rotation.y = rand(i) * 6; o.scale.set(s, s * (0.9 + rand(i + 2) * 0.4), s); o.updateMatrix(); m.setMatrixAt(n++, o.matrix);
    }
    m.count = n; m.instanceMatrix.needsUpdate = true;
  }, [count]);
  return <instancedMesh ref={ref} args={[geo, undefined, count]} castShadow receiveShadow><meshStandardMaterial vertexColors roughness={0.9} /></instancedMesh>;
}
function City({ glow }: { glow: React.RefObject<number> }) {
  const blocks = useMemo(() => {
    const out: [number, number, number, number, number][] = [];
    for (let i = 0; i < 70; i++) { const x = -30 + (i % 14) * 4.4 + rand(i) * 1.4, row = Math.floor(i / 14); const z = row < 3 ? -7 - row * 4.6 - rand(i + 1) * 1.2 : 17 + (row - 3) * 4.5;
      out.push([x, z, 1.6 + rand(i + 2) * 1.8, 1.4 + rand(i + 4) * 1.6, 0.5 + rand(i + 3) * (row === 0 ? 1.2 : 2.6)]); }
    return out;
  }, []);
  const win = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(() => { if (win.current) win.current.emissiveIntensity = (glow.current ?? 0) * 0.5; });
  return (
    <group>
      {blocks.map(([x, z, w, d, h], i) => <mesh key={i} position={[x, h / 2, z]} castShadow receiveShadow><boxGeometry args={[w, h, d]} />{i % 4 === 0 ? <meshStandardMaterial ref={i === 0 ? win : undefined} color="#C8C0B3" emissive="#FFB060" emissiveIntensity={0} roughness={0.9} /> : <meshStandardMaterial color={i % 3 ? "#C9C2B6" : "#B5AEA2"} roughness={0.92} />}</mesh>)}
    </group>
  );
}
function Rings({ amount, pinLayer, show }: { amount: React.RefObject<number>; pinLayer: Props["pinLayer"]; show: boolean }) {
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  useFrame(() => mats.current.forEach((m) => m && (m.opacity = (amount.current ?? 0) * 0.75)));
  const POI: [string, number, number][] = [["Bến thuyền", -6, 7.2], ["Công viên ven sông", 9, 5.6], ["Trường tiểu học", -10, -9], ["Chợ", 12, -11]];
  return (
    <group position={[0, 0.03, 0]}>
      {[8, 15].map((r, i) => <mesh key={r} rotation-x={-Math.PI / 2}><ringGeometry args={[r - 0.06, r + 0.06, 128]} /><meshBasicMaterial ref={(m) => { if (m) mats.current[i] = m; }} color="#B4874E" transparent opacity={0} depthWrite={false} /></mesh>)}
      {show && POI.map(([t, x, z]) => <Html key={t} position={[x, 0.2, z]} center portal={pinLayer as React.RefObject<HTMLElement>} zIndexRange={[15, 0]}><span className="whitespace-nowrap rounded-full bg-[#F3EEE6]/90 px-2.5 py-1 text-[11px] text-[#10161B] shadow">{t}</span></Html>)}
      {show && [[8, "5 phút đi bộ"], [15, "10 phút"]].map(([r, t]) => <Html key={t} position={[0, 0.2, -(r as number)]} center portal={pinLayer as React.RefObject<HTMLElement>} zIndexRange={[15, 0]}><span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B4E24]">{t}</span></Html>)}
    </group>
  );
}

// ---------- light, sky and camera ----------
const HOURS = [17.4, 12, 11, 12.5, -1, 20.5]; // -1 = the visitor's hour slider
function sunAt(h: number, v: THREE.Vector3) { // east = +x, river (south) = +z; a low-latitude sun that runs high and a little south
  const t = (h - 6) / 12, el = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * 1.15, az = Math.PI * t;
  return v.set(Math.cos(az) * Math.cos(el) * 30, Math.max(-4, Math.sin(el) * 30), 7 * Math.cos(el) + 4);
}
const C_NIGHT = new THREE.Color("#121A22"), C_GOLD = new THREE.Color("#E6B48C"), C_DAY = new THREE.Color("#C8D8E2"), C_SUNW = new THREE.Color("#FFD2A3"), C_SUND = new THREE.Color("#FFF7EC");
function World(p: Props) {
  const { camera, scene, size, pointer } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null), hemi = useRef<THREE.HemisphereLight>(null), moon = useRef<THREE.DirectionalLight>(null);
  const cut = useRef(0), glow = useRef(0), rings = useRef(0), pick = useRef(0);
  const sky = useMemo(() => new THREE.Color("#E6B48C"), []), fog = useMemo(() => new THREE.Fog("#E6B48C", 30, 90), []);
  const v = useMemo(() => ({ pos: new THREE.Vector3(), tgt: new THREE.Vector3(), look: new THREE.Vector3(0, 2, 0), a: new THREE.Vector3(), b: new THREE.Vector3(), s: new THREE.Vector3() }), []);
  useEffect(() => { scene.background = sky; scene.fog = fog; }, [scene, sky, fog]);
  useFrame((_, dt) => {
    const P = Math.min(0.9999, Math.max(0, p.progress.current ?? 0)) * (N - 1), i = Math.floor(P), t = ease(P - i);
    const fy = yOf(p.floor) + FH / 2, u = UNITS.find((x) => x.id === p.unit) ?? UNITS[1], [ux, uz] = unitCenter(u);
    const portrait = size.width / size.height < 0.8 ? 1.75 : 1;
    const K: [number[], number[]][] = [
      [[15, 7.5, 17], [0, 2.4, 0]],
      [[0.01, 40, 6], [0, 0, 0]],
      [[10.5, fy + 2.2, 12.5], [0, fy, 0]],
      [[portrait > 1 ? 0 : 1.7, fy + 12.5, 4.4], [portrait > 1 ? 0 : 1.7, fy, 0.3]],
      [[ux - 5, fy + 2.4, (u.side === "S" ? 1 : -1) * 9], [ux, fy, uz]],
      [[-17, 7, 19], [0, 2.4, 0]],
    ];
    const at = (j: number) => { const k = K[j][0]; return j === 1 || j === 3 ? [k[0], k[1] * (portrait > 1 ? 1.8 : 1), k[2]] : [k[0] * portrait, k[1] * (portrait > 1 ? 1.15 : 1), k[2] * portrait]; }; // portrait screens pull back
    v.pos.lerpVectors(v.a.fromArray(at(i)), v.b.fromArray(at(i + 1)), t);
    v.tgt.lerpVectors(v.a.fromArray(K[i][1]), v.b.fromArray(K[i + 1][1]), t);
    if (!p.still) { v.pos.x += pointer.x * 0.5; v.pos.y += pointer.y * 0.3; }
    const k = p.still ? 1 : 1 - Math.pow(0.002, dt);
    camera.position.lerp(v.pos, k); v.look.lerp(v.tgt, k); camera.lookAt(v.look);

    const hA = HOURS[i] < 0 ? p.hour.current ?? 12 : HOURS[i], hB = HOURS[i + 1] < 0 ? p.hour.current ?? 12 : HOURS[i + 1], h = hA + (hB - hA) * t;
    sunAt(Math.min(h, 18.6), v.s); const el = Math.max(0, v.s.y / 30), night = Math.min(1, Math.max(0, (h - 18.2) / 1.2));
    sky.copy(C_GOLD).lerp(C_DAY, Math.min(1, el * 2.2)).lerp(C_NIGHT, night); fog.color.copy(sky);
    fog.near = 25 + camera.position.y * 1.2; fog.far = 95 + camera.position.y * 1.6; // high views (site plan) stay clear
    if (sun.current) { sun.current.position.copy(v.s); sun.current.color.copy(C_SUNW).lerp(C_SUND, Math.min(1, el * 2)); sun.current.intensity = (0.4 + Math.min(1, el * 3) * 2.4) * (1 - night); }
    if (moon.current) moon.current.intensity = night * 0.35;
    if (hemi.current) hemi.current.intensity = 0.25 + 0.55 * (1 - night) * Math.min(1, el * 3 + 0.3);
    scene.environmentIntensity = 0.08 + 0.42 * (1 - night);
    cut.current = i === 2 ? t : i === 3 ? 1 - t : 0;
    rings.current = i === 0 ? t : i === 1 ? 1 - t : 0;
    pick.current = i === 1 ? t : i === 2 ? 1 - t * 0.6 : i === 3 ? 0.4 + t * 0.6 : i === 4 ? 1 - t : 0;
    glow.current = night;
  });
  return (
    <>
      <Environment files="/concepts/hdri/sunset.exr" />
      <hemisphereLight ref={hemi} args={["#DCE6EE", "#4A4236", 0.6]} />
      <directionalLight ref={sun} castShadow={!p.lite} shadow-mapSize={[2048, 2048]} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-16} shadow-bias={-0.0004} />
      <directionalLight ref={moon} position={[-12, 16, -8]} color="#7C93C4" intensity={0} />
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[120, 120]} /><meshStandardMaterial color="#8E9A72" roughness={1} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, -3.9]} receiveShadow><planeGeometry args={[120, 1.3]} /><meshStandardMaterial color="#4C4B48" roughness={0.9} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.012, 5.4]} receiveShadow><planeGeometry args={[120, 1.6]} /><meshStandardMaterial color="#CBBFA8" roughness={0.95} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} receiveShadow><planeGeometry args={[W + 3, D + 3.4]} /><meshStandardMaterial color="#D7CFC1" roughness={0.9} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 10.5]}><planeGeometry args={[120, 9]} /><meshPhysicalMaterial color="#3E5E63" roughness={0.06} clearcoat={1} clearcoatRoughness={0.05} /></mesh>
      <Building floor={p.floor} cut={cut} glow={glow} pick={pick} />
      <Plate floor={p.floor} unit={p.unit} onUnit={p.onUnit} cut={cut} showPins={p.pins === 3} pinLayer={p.pinLayer} />
      <Trees count={p.lite ? 110 : 240} />
      <City glow={glow} />
      <Rings amount={rings} pinLayer={p.pinLayer} show={p.pins === 1} />
    </>
  );
}

export default function Scene(p: Props) {
  return (
    <Canvas shadows={!p.lite} dpr={p.lite ? [1, 1.25] : [1, 1.75]} camera={{ position: [15, 7.5, 17], fov: 35, near: 0.1, far: 220 }} gl={{ antialias: true, powerPreference: "high-performance" }}
      eventSource={document.body} eventPrefix="client">
      <World {...p} />
    </Canvas>
  );
}
