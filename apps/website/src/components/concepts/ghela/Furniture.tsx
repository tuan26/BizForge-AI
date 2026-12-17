"use client";
/**
 * Ghế Lá furniture kit: one procedural, detailed lounge chair + ottoman + side table, reused by every level
 * of the Ghế Lá comparison set (L3 configurator, L4 room, and the still renders used by Starter/L1/L2).
 * Everything is built in code (no third-party model). Units are metres.
 */
import { useMemo } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

export type Finish = { fabric: string; wood: string };
export const FABRICS = [
  { k: "boucle", n: "Bouclé kem", c: "#D6C9B2" },
  { k: "la", n: "Lá non", c: "#7A8656" },
  { k: "dat", n: "Đất nung", c: "#B0623E" },
  { k: "than", n: "Than chì", c: "#3A3B3D" },
] as const;
export const WOODS = [
  { k: "soi", n: "Sồi tự nhiên", c: "#C8A06C" },
  { k: "occho", n: "Óc chó", c: "#5B3B27" },
] as const;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- textures (canvas, generated once per page) ---------- */
let woodTex: THREE.CanvasTexture | null = null, fabricTex: THREE.CanvasTexture | null = null;
function wood() {
  if (woodTex || typeof document === "undefined") return woodTex!;
  seed = 11; const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#f2f2f2"; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) {
    const y0 = rnd() * s, amp = 4 + rnd() * 18, f = 0.002 + rnd() * 0.006, ph = rnd() * 6;
    g.strokeStyle = `rgba(40,25,10,${0.03 + rnd() * 0.11})`; g.lineWidth = 0.6 + rnd() * 3.2; g.beginPath();
    for (let x = -10; x <= s + 10; x += 8) { const y = y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 3.1 + ph) * amp * 0.25; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(30,20,10,${rnd() * 0.06})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 6, 1); }
  woodTex = new THREE.CanvasTexture(c); woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping; woodTex.colorSpace = THREE.SRGBColorSpace; woodTex.anisotropy = 8; woodTex.repeat.set(2.5, 2.5);
  return woodTex;
}
function fabric() {
  if (fabricTex || typeof document === "undefined") return fabricTex!;
  seed = 23; const s = 512, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#d9d9d9"; g.fillRect(0, 0, s, s);
  // bouclé: thousands of tiny loops, drawn with wrap-around so the tile repeats without seams
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * s, y = rnd() * s, r = 1.6 + rnd() * 3.6, l = 150 + rnd() * 105;
    g.strokeStyle = `rgb(${l},${l},${l})`; g.lineWidth = 1 + rnd() * 1.3;
    for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, Math.PI * 2); g.stroke(); }
  }
  fabricTex = new THREE.CanvasTexture(c); fabricTex.wrapS = fabricTex.wrapT = THREE.RepeatWrapping; fabricTex.anisotropy = 8; fabricTex.repeat.set(16, 16);
  return fabricTex;
}

export function useFinishMaterials({ fabric: fc, wood: wc }: Finish) {
  const wm = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.35 }), []);
  const fm = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.96, sheen: 0.45, sheenRoughness: 0.85 }), []);
  const pm = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 1 }), []); // piping: no sheen, so the thin welts do not catch white streaks
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#B08A4E", metalness: 1, roughness: 0.32 }), []);
  const strap = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2B2A27", roughness: 0.9 }), []);
  useMemo(() => {
    wm.map = wood(); wm.roughnessMap = wood(); wm.color.set(wc);
    fm.map = fabric(); fm.bumpMap = fabric(); fm.bumpScale = 0.9; fm.color.set(fc);
    fm.sheenColor.set(fc).lerp(new THREE.Color("#ffffff"), 0.12);
    pm.color.set(fc).multiplyScalar(0.92); pm.map = fabric();
    wm.needsUpdate = fm.needsUpdate = pm.needsUpdate = true;
  }, [wm, fm, pm, fc, wc]);
  return { wm, fm, pm, metal, strap };
}

/* ---------- geometry helpers ---------- */
/** Box cushion: rounded edges, crowned faces, smooth normals. */
export function cushion(w: number, h: number, d: number, r: number, puff: number, seg = 44) {
  const g0 = new THREE.BoxGeometry(w, h, d, seg, Math.max(6, Math.round((seg * h) / w) + 4), Math.round((seg * d) / w));
  const p = g0.attributes.position, n = g0.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3(), k = new THREE.Vector3();
  const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); c.set(clamp(v.x, -ix, ix), clamp(v.y, -iy, iy), clamp(v.z, -iz, iz));
    k.subVectors(v, c); if (k.lengthSq() < 1e-12) k.fromBufferAttribute(n, i); k.normalize(); v.copy(c).addScaledVector(k, r);
    const u = v.x / (w / 2), t = v.z / (d / 2), s = v.y / (h / 2), fu = Math.max(0, 1 - u * u), ft = Math.max(0, 1 - t * t), fs = Math.max(0, 1 - s * s);
    v.y += Math.sign(v.y) * puff * fu * ft * Math.min(1, Math.abs(s) * 1.4);
    v.x += Math.sign(v.x) * puff * 0.35 * fs * ft * Math.min(1, Math.abs(u) * 1.2);
    v.z += Math.sign(v.z) * puff * 0.35 * fs * fu * Math.min(1, Math.abs(t) * 1.2);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g0.deleteAttribute("normal"); g0.deleteAttribute("uv");
  const g = mergeVertices(g0, 1e-5); g.computeVertexNormals();
  // planar UVs per dominant axis (the bouclé tile is small enough to hide the switch)
  const P = g.attributes.position, N = g.attributes.normal, uv = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) {
    const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i)), az = Math.abs(N.getZ(i));
    const [a, b] = ay >= ax && ay >= az ? [P.getX(i), P.getZ(i)] : ax >= az ? [P.getZ(i), P.getY(i)] : [P.getX(i), P.getY(i)];
    uv[i * 2] = a; uv[i * 2 + 1] = b;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}
/** Welt (piping) that runs along the top and bottom seam of a cushion. */
export function piping(w: number, h: number, d: number, r: number, y: number, tube = 0.0055) {
  const a = w / 2 - r * 0.3, b = d / 2 - r * 0.3, pts: THREE.Vector3[] = [], e = 2 / 7;
  for (let i = 0; i < 160; i++) {
    const th = (i / 160) * Math.PI * 2, cs = Math.cos(th), sn = Math.sin(th);
    pts.push(new THREE.Vector3(a * Math.sign(cs) * Math.abs(cs) ** e, y, b * Math.sign(sn) * Math.abs(sn) ** e));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 320, tube, 8, true);
}
/** Sculpted wood member: a stroke of varying width along a 2D path (x = forward, y = up), extruded and softened. */
export function member(path: [number, number][], width: (t: number) => number, thick: number, bevel = 0.007) {
  const curve = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
  const L: THREE.Vector2[] = [], R: THREE.Vector2[] = [], N = 90;
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = curve.getPointAt(t), tg = curve.getTangentAt(t), w = width(t) / 2 - bevel;
    L.push(new THREE.Vector2(p.x - tg.y * w, p.y + tg.x * w)); R.push(new THREE.Vector2(p.x + tg.y * w, p.y - tg.x * w));
  }
  const shape = new THREE.Shape([...L, ...R.reverse()]);
  const g0 = new THREE.ExtrudeGeometry(shape, { depth: thick - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 1 });
  g0.translate(0, 0, -(thick - bevel * 2) / 2); g0.deleteAttribute("normal");
  const g = mergeVertices(g0, 1e-5); g.computeVertexNormals(); return g;
}
function slab(w: number, h: number, d: number, r: number) { return cushion(w, h, d, r, 0, 16); }

/* ---------- pieces ---------- */
export type Explode = number; // 0 assembled → 1 parts apart (for "three layers" storytelling)

export function Armchair({ finish, explode = 0, bolster = false }: { finish: Finish; explode?: Explode; bolster?: boolean }) {
  const { wm, fm, pm, metal, strap } = useFinishMaterials(finish);
  const g = useMemo(() => {
    // side frame: front leg → paddle arm → back leg (x here is forward in the chair's side view)
    const side = member([[0.34, 0.0], [0.325, 0.22], [0.31, 0.5], [0.27, 0.6], [0.12, 0.618], [-0.1, 0.612], [-0.27, 0.58], [-0.33, 0.42], [-0.36, 0.2], [-0.385, 0.0]],
      (t) => 0.036 + 0.018 * Math.sin(Math.PI * t) ** 2, 0.042);
    const post = member([[-0.27, 0.3], [-0.3, 0.52], [-0.335, 0.74], [-0.35, 0.84]], (t) => 0.034 - 0.008 * t, 0.034);
    const arm = new THREE.Shape(); // top view of the paddle arm, wider at the hand
    arm.moveTo(-0.3, -0.026); arm.bezierCurveTo(-0.05, -0.034, 0.2, -0.05, 0.33, -0.042); arm.bezierCurveTo(0.37, -0.04, 0.37, 0.04, 0.33, 0.042);
    arm.bezierCurveTo(0.2, 0.05, -0.05, 0.034, -0.3, 0.026); arm.bezierCurveTo(-0.33, 0.026, -0.33, -0.026, -0.3, -0.026);
    const a0 = new THREE.ExtrudeGeometry(arm, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 5, curveSegments: 24 });
    a0.deleteAttribute("normal"); const armG = mergeVertices(a0, 1e-5); armG.computeVertexNormals();
    const seat = cushion(0.66, 0.13, 0.6, 0.05, 0.022), back = cushion(0.64, 0.12, 0.5, 0.05, 0.02);
    return {
      side, post, arm: armG, seat, back,
      seatPipe: [piping(0.66, 0.13, 0.6, 0.05, 0.05), piping(0.66, 0.13, 0.6, 0.05, -0.05)],
      backPipe: [piping(0.64, 0.12, 0.5, 0.05, 0.046), piping(0.64, 0.12, 0.5, 0.05, -0.046)],
      railX: slab(0.72, 0.05, 0.03, 0.012), railZ: slab(0.03, 0.05, 0.62, 0.012), topRail: slab(0.66, 0.045, 0.03, 0.012),
      bolster: new THREE.CapsuleGeometry(0.075, 0.42, 12, 32), foot: new THREE.CylinderGeometry(0.013, 0.014, 0.022, 24),
    };
  }, []);
  const e = explode, x = 0.372;
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * x * (1 + e * 0.35), 0, 0]}>
          <mesh geometry={g.side} material={wm} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow />
          <mesh geometry={g.post} material={wm} position={[-s * 0.025, 0, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow />
          <mesh geometry={g.arm} material={wm} position={[0, 0.668 + e * 0.12, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]} castShadow receiveShadow />
          <mesh geometry={g.railZ} material={wm} position={[-s * 0.02, 0.3, -0.01]} castShadow />
          {[0.34, -0.385].map((z) => <mesh key={z} geometry={g.foot} material={metal} position={[0, 0.011, z]} />)}
        </group>
      ))}
      <mesh geometry={g.railX} material={wm} position={[0, 0.3, 0.29]} castShadow receiveShadow />
      <mesh geometry={g.railX} material={wm} position={[0, 0.3, -0.29]} castShadow />
      <mesh geometry={g.topRail} material={wm} position={[0, 0.83, -0.345]} castShadow />
      {/* elastic webbing: visible only when the cushions lift away */}
      {[-0.24, -0.12, 0, 0.12, 0.24].map((sx) => <mesh key={sx} material={strap} position={[sx, 0.318 - 0.008, 0]} rotation={[0.0, 0, 0]}><boxGeometry args={[0.05, 0.004, 0.58]} /></mesh>)}
      <group position={[0, 0.39 + e * 0.32, 0.03 + e * 0.12]}>
        <mesh geometry={g.seat} material={fm} castShadow receiveShadow />
        {g.seatPipe.map((p, i) => <mesh key={i} geometry={p} material={pm} castShadow />)}
      </group>
      <group position={[0, 0.7 + e * 0.38, -0.22 - e * 0.22]} rotation={[-Math.PI / 2 - 0.26, 0, 0]}>
        <mesh geometry={g.back} material={fm} castShadow receiveShadow />
        {g.backPipe.map((p, i) => <mesh key={i} geometry={p} material={pm} castShadow />)}
      </group>
      {bolster && <mesh geometry={g.bolster} material={fm} position={[0, 0.54 + e * 0.5, -0.12]} rotation={[0, 0, Math.PI / 2]} castShadow />}
    </group>
  );
}

export function Ottoman({ finish }: { finish: Finish }) {
  const { wm, fm, pm, metal } = useFinishMaterials(finish);
  const g = useMemo(() => ({
    top: cushion(0.56, 0.14, 0.42, 0.05, 0.02), pipe: [piping(0.56, 0.14, 0.42, 0.05, 0.054), piping(0.56, 0.14, 0.42, 0.05, -0.054)],
    leg: member([[0, 0], [0.004, 0.14], [0.008, 0.27]], (t) => 0.026 + 0.012 * t, 0.032), frame: slab(0.54, 0.05, 0.4, 0.016),
    foot: new THREE.CylinderGeometry(0.011, 0.012, 0.02, 20),
  }), []);
  return (
    <group>
      {[[-0.24, -0.17], [0.24, -0.17], [-0.24, 0.17], [0.24, 0.17]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <mesh geometry={g.leg} material={wm} rotation={[0, Math.atan2(z, x) + Math.PI, 0]} castShadow />
          <mesh geometry={g.foot} material={metal} position={[0, 0.01, 0]} />
        </group>
      ))}
      <mesh geometry={g.frame} material={wm} position={[0, 0.27, 0]} castShadow receiveShadow />
      <group position={[0, 0.36, 0]}><mesh geometry={g.top} material={fm} castShadow receiveShadow />{g.pipe.map((p, i) => <mesh key={i} geometry={p} material={pm} />)}</group>
    </group>
  );
}

export function SideTable({ wood: wc }: { wood: string }) {
  const { wm } = useFinishMaterials({ fabric: "#ffffff", wood: wc });
  const g = useMemo(() => ({ top: new THREE.CylinderGeometry(0.24, 0.235, 0.03, 64), leg: member([[0, 0], [0.01, 0.25], [0.02, 0.5]], () => 0.03, 0.03) }), []);
  return (
    <group>
      <mesh geometry={g.top} material={wm} position={[0, 0.515, 0]} castShadow receiveShadow />
      {[0, 1, 2].map((i) => <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}><mesh geometry={g.leg} material={wm} position={[0.15, 0, 0]} rotation={[0, 0, -0.08]} castShadow /></group>)}
    </group>
  );
}
