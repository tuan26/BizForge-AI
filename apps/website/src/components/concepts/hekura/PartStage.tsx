"use client";
/**
 * Hekura L3 stage: a machined flange assembly (flange with real through-holes, turned hub, gasket, shaft, threaded bolts).
 * Scroll drives the camera through overview → section cut → tolerances → exploded assembly → CMM inspection,
 * then the visitor rotates the part and changes material and surface finish. All geometry is procedural; HDRI is CC0.
 */
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls } from "@react-three/drei";
import { EffectComposer, N8AO, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

import { LIFT, MATERIALS, type MatKey, type PKey } from "./spec";
const sm = (t: number) => t * t * (3 - 2 * t);

/** Concentric turning marks: a radial texture (caps) and a striped one (turned faces). */
function marks(kind: "radial" | "lines") {
  const s = 1024, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, s, s); let seed = 9; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const l = 100 + r() * 60; g.strokeStyle = `rgb(${l},${l},${l})`; g.lineWidth = 0.6 + r() * 1.4;
    if (kind === "radial") { g.beginPath(); g.arc(s / 2, s / 2, (i / 900) * s * 0.72, 0, Math.PI * 2); g.stroke(); }
    else { const y = (i / 900) * s; g.beginPath(); g.moveTo(0, y); g.lineTo(s, y); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}

/** Cut faces show as solid red-orange (the CAD section colour) instead of the hollow inside. */
function sectionize(m: THREE.MeshPhysicalMaterial) {
  m.side = THREE.DoubleSide;
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n if (!gl_FrontFacing) gl_FragColor = vec4(0.93, 0.33, 0.18, 1.0);"); };
  return m;
}

function Assembly({ mat, finish, cut, explode }: { mat: MatKey; finish: 0 | 1; cut: number; explode: number }) {
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 10), []);
  const tex = useMemo(() => ({ radial: marks("radial"), lines: marks("lines") }), []);
  const M = MATERIALS[mat];
  const mats = useMemo(() => {
    const face = sectionize(new THREE.MeshPhysicalMaterial({ clippingPlanes: [plane], clearcoat: 0.1 }));
    const turned = sectionize(new THREE.MeshPhysicalMaterial({ clippingPlanes: [plane] }));
    const bolt = new THREE.MeshPhysicalMaterial({ color: "#2A2E35", metalness: 0.9, roughness: 0.35 });
    const gasket = sectionize(new THREE.MeshStandardMaterial({ color: "#1C1C1E", roughness: 0.85, clippingPlanes: [plane] }) as unknown as THREE.MeshPhysicalMaterial);
    const shaft = sectionize(new THREE.MeshPhysicalMaterial({ color: "#D9DDE2", metalness: 0.95, roughness: 0.28, clippingPlanes: [plane] }));
    return { face, turned, bolt, gasket, shaft };
  }, [plane]);
  useEffect(() => {
    for (const [m, t] of [[mats.face, tex.radial], [mats.turned, tex.lines]] as const) {
      m.color.set(M.color); m.metalness = M.metalness; m.roughness = M.rough[finish]; m.envMapIntensity = 0.85; m.roughnessMap = t; m.bumpMap = t; m.bumpScale = finish ? 0.4 : 0.15; m.needsUpdate = true;
    }
  }, [mats, tex, M, finish]);
  useFrame(() => { plane.constant = THREE.MathUtils.lerp(10, 0.0, cut); });
  const g = useMemo(() => {
    const R = 1.6, plate = new THREE.Shape(); plate.absarc(0, 0, R, 0, Math.PI * 2, false);
    const hole = (x: number, y: number, r: number) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); return h; };
    plate.holes.push(hole(0, 0, 0.55)); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; plate.holes.push(hole(Math.cos(a) * 1.28, Math.sin(a) * 1.28, 0.1)); }
    const p0 = new THREE.ExtrudeGeometry(plate, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 96 });
    p0.rotateX(-Math.PI / 2); // lie flat, top face up
    const uv = p0.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * R) + 0.5, uv.getY(i) / (2 * R) + 0.5);
    const hub = new THREE.LatheGeometry([[0.55, 0], [1.0, 0], [1.0, 0.42], [0.94, 0.5], [0.8, 0.52], [0.8, 0.7], [0.74, 0.76], [0.55, 0.76]].map(([x, y]) => new THREE.Vector2(x, y)), 160);
    const ring = new THREE.RingGeometry(0.6, 1.02, 160); ring.rotateX(-Math.PI / 2);
    const helix = new THREE.CatmullRomCurve3(Array.from({ length: 140 }, (_, i) => { const t = i / 139, a = t * Math.PI * 2 * 9; return new THREE.Vector3(Math.cos(a) * 0.075, -t * 0.42, Math.sin(a) * 0.075); }));
    const thread = new THREE.TubeGeometry(helix, 600, 0.012, 6); const shank = new THREE.CylinderGeometry(0.072, 0.072, 0.44, 32);
    const head = new THREE.CylinderGeometry(0.15, 0.15, 0.12, 6); head.deleteAttribute("normal"); const headM = mergeVertices(head); headM.computeVertexNormals();
    const washer = new THREE.CylinderGeometry(0.17, 0.17, 0.02, 48);
    const shaft = new THREE.CylinderGeometry(0.545, 0.545, 1.8, 128);
    return { plate: p0, hub, ring, thread, shank, head: headM, washer, shaft };
  }, []);
  const e = explode;
  return (
    <group>
      <mesh geometry={g.shaft} material={mats.shaft} position={[0, 0.4 - e * 0.45, 0]} castShadow />
      <mesh geometry={g.plate} material={mats.face} castShadow receiveShadow />
      <mesh geometry={g.hub} material={mats.turned} position={[0, 0.245 + e * 0.5, 0]} castShadow receiveShadow />
      <mesh geometry={g.ring} material={mats.gasket} position={[0, -0.03 - e * 0.35, 0]} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return (
          <group key={i} position={[Math.cos(a) * 1.28, 0.265 + e * (1.0 + (i % 2) * 0.15), -Math.sin(a) * 1.28]} rotation={[0, a, 0]}>
            <mesh geometry={g.head} material={mats.bolt} position={[0, 0.07, 0]} castShadow />
            <mesh geometry={g.washer} material={mats.bolt} position={[0, -0.01, 0]} />
            <mesh geometry={g.shank} material={mats.bolt} position={[0, -0.24, 0]} />
            <mesh geometry={g.thread} material={mats.bolt} position={[0, -0.04, 0]} />
          </group>
        );
      })}
    </group>
  );
}

function Callout({ p, children, show }: { p: [number, number, number]; children: React.ReactNode; show: number }) {
  if (show < 0.05) return null;
  return (
    <Html position={p} zIndexRange={[5, 0]} style={{ opacity: show, transition: "opacity .3s" }}>
      <div className="pointer-events-none relative -translate-y-1/2 whitespace-nowrap pl-3 font-mono text-[11px] leading-tight text-white">
        <span className="absolute left-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-[#2340FF] ring-2 ring-white" />
        <span className="ml-1 inline-block border-l border-white/60 bg-[#0B1220]/85 px-2 py-1">{children}</span>
      </div>
    </Html>
  );
}

const PROBE_PTS: { p: [number, number, number]; d: string }[] = [
  { p: [1.55, 0.25, 0.2], d: "Ø320.004" }, { p: [-0.6, 0.25, 1.35], d: "PCD 256.002" }, { p: [0.98, 0.55, 0.1], d: "Ø200 −0.003" }, { p: [0.2, 0.79, 0.7], d: "Mặt A 0.002" },
];
function Probe({ k }: { k: number }) {
  const g = useRef<THREE.Group>(null), [hit, setHit] = useState(-1);
  useFrame((st) => {
    if (!g.current) return; const t = st.clock.elapsedTime * 0.55, i = Math.floor(t) % PROBE_PTS.length, f = t % 1, P = PROBE_PTS[i].p;
    const lift = f < 0.4 ? 1 - sm(f / 0.4) : f > 0.75 ? sm((f - 0.75) / 0.25) : 0;
    g.current.position.set(P[0] + lift * 0.25, P[1] + 0.02 + lift * 0.5, P[2]); g.current.visible = k > 0.05;
    const h = lift < 0.02 ? i : -1; if (h !== hit) setHit(h);
  });
  return (
    <>
      <group ref={g}>
        <mesh position={[0, 0.03, 0]}><sphereGeometry args={[0.03, 24, 24]} /><meshPhysicalMaterial color="#D11E3B" roughness={0.05} transmission={0.2} /></mesh>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.012, 0.012, 0.9, 16]} /><meshStandardMaterial color="#D7DBE0" metalness={1} roughness={0.2} /></mesh>
        <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.09, 0.09, 0.25, 32]} /><meshStandardMaterial color="#20242B" metalness={0.6} roughness={0.4} /></mesh>
      </group>
      {PROBE_PTS.map((x, i) => <Callout key={i} p={x.p} show={k * (hit === i ? 1 : 0.35)}>{x.d}<br /><span className={hit === i ? "text-[#7CF29A]" : "text-white/60"}>{hit === i ? "ĐẠT" : "chờ đo"}</span></Callout>)}
    </>
  );
}

function Rig({ progress, keys, free, still, set }: { progress: RefObject<number>; keys: PKey[]; free: boolean; still: boolean; set: (v: { cut: number; explode: number; tol: number; probe: number }) => void }) {
  const { camera, size } = useThree(), tgt = useRef(new THREE.Vector3(...keys[0].target)), P = useRef(new THREE.Vector3()), T = useRef(new THREE.Vector3()), last = useRef("");
  useFrame((st, dt) => {
    const p = Math.min(keys.length - 1, Math.max(0, progress.current ?? 0)), i = Math.floor(p), f = sm(p - i), a = keys[i], b = keys[Math.min(keys.length - 1, i + 1)];
    const L = (k: keyof PKey) => ((a[k] as number) ?? 0) + (((b[k] as number) ?? 0) - ((a[k] as number) ?? 0)) * f;
    const v = { cut: L("cut"), explode: L("explode"), tol: L("tol"), probe: L("probe") }, key = Object.values(v).map((x) => x.toFixed(3)).join();
    if (key !== last.current) { last.current = key; set(v); }
    if (free) return;
    P.current.set(...a.pos).lerp(new THREE.Vector3(...b.pos), f); T.current.set(...a.target).lerp(new THREE.Vector3(...b.target), f);
    if (size.width / size.height < 1.05) P.current.sub(T.current).multiplyScalar(Math.min(1.8, 1.25 / (size.width / size.height))).add(T.current);
    if (!still && p < 0.5) P.current.applyAxisAngle(new THREE.Vector3(0, 1, 0), st.clock.elapsedTime * 0.12);
    const k = still ? 1 : 1 - Math.exp(-dt * 3); camera.position.lerp(P.current, k); tgt.current.lerp(T.current, k); camera.lookAt(tgt.current);
  });
  return null;
}

export default function PartStage({ progress, keys, mat, finish, free, lite, still }: { progress: RefObject<number>; keys: PKey[]; mat: MatKey; finish: 0 | 1; free: boolean; lite: boolean; still: boolean }) {
  const [v, setV] = useState({ cut: 0, explode: 0, tol: 0, probe: 0 });
  return (
    <Canvas shadows dpr={lite ? [1, 1.5] : [1, 2]} camera={{ position: keys[0].pos, fov: 28, near: 0.05, far: 60 }} gl={{ localClippingEnabled: true, antialias: true }}>
      <color attach="background" args={["#0D1015"]} />
      <Environment files="/concepts/hdri/warehouse.exr" environmentIntensity={0.9} />
      <directionalLight position={[3, 6, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
      <spotLight position={[-5, 3, -4]} angle={0.5} penumbra={1} intensity={60} color="#4F6BFF" />
      <group position={[0, LIFT, 0]}>
        <Assembly mat={mat} finish={finish} cut={v.cut} explode={v.explode} />
        <Callout p={[1.62, 0.11, 0]} show={v.tol}>Ø320 h7 <span className="text-white/60">+0/−0.057</span></Callout>
        <Callout p={[-1.0, 0.45, 0.2]} show={v.tol}>Ø200 g6 · Ra 0.4</Callout>
        <Callout p={[0.9, 0.24, -0.9]} show={v.tol}>8 × Ø20 PCD 256 ±0.02</Callout>
        <Callout p={[0, 0.77, 0.6]} show={v.tol}>Độ phẳng mặt A 0.01</Callout>
        <Probe k={v.probe} />
      </group>
      <ContactShadows position={[0, -0.02, 0]} opacity={0.6} scale={8} blur={2.2} far={2} color="#000000" frames={still ? 1 : Infinity} />
      <Rig progress={progress} keys={keys} free={free} still={still} set={setV} />
      {free && <OrbitControls target={[0, LIFT + 0.3, 0]} enablePan={false} enableZoom={false} minPolarAngle={0.3} maxPolarAngle={1.5} enableDamping />}
      <EffectComposer multisampling={lite ? 0 : 4} enabled={!lite}>
        <N8AO aoRadius={0.4} intensity={2} quality={lite ? "performance" : "high"} />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
      </EffectComposer>
    </Canvas>
  );
}
