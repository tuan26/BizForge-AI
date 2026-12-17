"use client";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/*
 * BF-BEAUTY-002 Mạch Trầm: one WebGL scene for the whole page.
 * Scroll progress (0..1, from the DOM) drives the camera along keyframes, the background colour and the smoke density;
 * the configurator state drives the bottle (size, liquid, cap finish, engraved name on a canvas texture).
 * Everything is built in code (no downloaded models or HDRIs): procedural resin, lathe bottle, shader smoke.
 */
export type Config = { size: 30 | 50 | 100; liquid: string; cap: "gold" | "black" | "silver"; name: string };
type Props = { progress: React.RefObject<number>; config: Config; lite: boolean; still: boolean };

// ---- camera path: [position, target] per chapter (hero, wood, distil, configurator, finale) ----
// Scene layout: bottle at the origin, resin and its smoke column back-left.
const RESIN: THREE.Vector3Tuple = [-3.1, -1.05, -1.4];
const KEYS: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
  [[0.1, 0.55, 6.4], [-1.05, 0.2, 0]],
  [[-1.75, -0.35, 1.7], [-3.25, -0.95, -1.4]],
  [[-1.2, 1.5, 3.4], [-3.0, 1.05, -1.4]],
  [[-0.2, 0.55, 5.0], [1.05, 0.1, 0]],
  [[0, 1.4, 8.4], [0, 1.75, 0]],
];
// Phones (portrait): text sits low, so the subject goes in the upper part of the frame.
const KEYS_M: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
  [[0, 0.3, 7.4], [0, -1.15, 0]],
  [[-1.9, -0.2, 2.3], [-3.1, -1.75, -1.4]],
  [[-1.4, 1.6, 4.2], [-3.0, 0.4, -1.4]],
  [[0, 0.45, 6.4], [0, -0.8, 0]],
  [[0, 1.4, 9.5], [0, 2.1, 0]],
];
const BG = ["#16110D", "#1D140E", "#0F0C0A", "#EDE6DC", "#16110D"].map((c) => new THREE.Color(c));
const ease = (t: number) => t * t * (3 - 2 * t);

function Rig({ progress, still }: { progress: Props["progress"]; still: boolean }) {
  const { camera, scene, pointer, size } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []), tgt = useMemo(() => new THREE.Vector3(), []), look = useMemo(() => new THREE.Vector3(), []);
  const a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), []), bg = useMemo(() => new THREE.Color(), []);
  scene.background = bg;
  useFrame((_, dt) => {
    const K = size.width / size.height < 0.8 ? KEYS_M : KEYS;
    const p = Math.min(0.9999, Math.max(0, progress.current ?? 0)) * (K.length - 1), i = Math.floor(p), t = ease(p - i);
    pos.lerpVectors(a.fromArray(K[i][0]), b.fromArray(K[i + 1][0]), t);
    tgt.lerpVectors(a.fromArray(K[i][1]), b.fromArray(K[i + 1][1]), t);
    if (!still) { pos.x += pointer.x * 0.18; pos.y += pointer.y * 0.1; }
    const k = still ? 1 : 1 - Math.pow(0.0015, dt); // frame-rate independent damping
    camera.position.lerp(pos, k); look.lerp(tgt, k); camera.lookAt(look);
    bg.copy(BG[i]).lerp(BG[i + 1], t);
  });
  return null;
}

// ---- smoke: GPU points, each particle rises and swirls on its own seed; density follows the chapter ----
const smokeVert = /* glsl */ `
  uniform float uTime; uniform float uDensity; attribute float aSeed; varying float vAlpha;
  void main() {
    float life = fract(uTime * (0.045 + aSeed * 0.05) + aSeed * 17.0);
    vec3 p = position;
    float h = life * 3.6;
    float swirl = h * 1.6 + aSeed * 6.2831;
    p.x += sin(swirl + uTime * 0.4) * (0.08 + h * 0.22);
    p.z += cos(swirl * 0.8 + uTime * 0.3) * (0.08 + h * 0.18);
    p.y += h;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (90.0 + 420.0 * life) * (1.0 / -mv.z);
    vAlpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.55, 1.0, life)) * step(aSeed, uDensity);
  }`;
const smokeFrag = /* glsl */ `
  uniform vec3 uColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.6) * vAlpha * 0.075;
    gl_FragColor = vec4(uColor, a);
  }`;
function Smoke({ progress, count, still }: { progress: Props["progress"]; count: number; still: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const [geo, uniforms] = useMemo(() => {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(count * 3), seed = new Float32Array(count);
    for (let i = 0; i < count; i++) { const r = Math.random() * 0.12, a = Math.random() * Math.PI * 2; pos.set([Math.cos(a) * r, 0, Math.sin(a) * r], i * 3); seed[i] = Math.random(); }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return [g, { uTime: { value: 8 }, uDensity: { value: 0.5 }, uColor: { value: new THREE.Color("#E9D3B4") } }];
  }, [count]);
  useFrame((_, dt) => {
    if (!mat.current) return; const p = progress.current ?? 0;
    if (!still) mat.current.uniforms.uTime.value += dt;
    const want = p < 0.2 ? 0.55 : p < 0.6 ? 1 : p < 0.8 ? 0.25 : 0.6; // thickest while "distilling"
    mat.current.uniforms.uDensity.value += (want - mat.current.uniforms.uDensity.value) * Math.min(1, dt * 2);
  });
  return (
    <points geometry={geo} position={[RESIN[0], RESIN[1] + 0.35, RESIN[2]]} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={smokeVert} fragmentShader={smokeFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

// ---- resin wood: icosphere displaced by layered value noise; dark veins as vertex colours ----
function hash(x: number, y: number, z: number) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }
function noise(x: number, y: number, z: number) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz), L = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash(ix + dx, iy + dy, iz + dz);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), u), L(c(0, 1, 0), c(1, 1, 0), u), v), L(L(c(0, 0, 1), c(1, 0, 1), u), L(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
function Resin() {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 48), p = g.attributes.position, col = new Float32Array(p.count * 3), v = new THREE.Vector3();
    const dark = new THREE.Color("#1B0F08"), mid = new THREE.Color("#5A3519"), light = new THREE.Color("#A0703E"), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const n = noise(v.x * 1.6, v.y * 1.6, v.z * 1.6) * 0.55 + noise(v.x * 4, v.y * 4, v.z * 4) * 0.22 + noise(v.x * 11, v.y * 11, v.z * 11) * 0.06;
      v.multiply(new THREE.Vector3(1.55, 0.62, 0.78)).multiplyScalar(0.72 + n * 0.55); p.setXYZ(i, v.x, v.y, v.z);
      const vein = Math.abs(Math.sin(v.x * 5 + noise(v.x * 1.8, v.y * 1.8, v.z * 1.8) * 5)); // resin streaks along the grain
      c.copy(light).lerp(mid, Math.min(1, n * 1.3)).lerp(dark, Math.pow(1 - vein, 3) * 0.85); col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.06; });
  return (
    <mesh ref={ref} geometry={geo} position={RESIN} rotation={[0.2, 0.6, 0.1]} scale={0.6} castShadow>
      <meshPhysicalMaterial vertexColors roughness={0.55} clearcoat={0.3} clearcoatRoughness={0.5} sheen={0.3} sheenColor="#C08850" />
    </mesh>
  );
}

// ---- bottle: lathe glass + liquid + cap + engraved label (canvas texture) ----
const CAPS = { gold: { color: "#C9A266", metalness: 1, roughness: 0.22 }, black: { color: "#111111", metalness: 0.4, roughness: 0.35 }, silver: { color: "#D8DADF", metalness: 1, roughness: 0.16 } };
function profile(h: number) { // outer silhouette of a squat flask with a soft shoulder
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, y = t * h; const shoulder = t > 0.78 ? Math.cos(((t - 0.78) / 0.22) * Math.PI * 0.5) : 1; pts.push(new THREE.Vector2(0.02 + 0.6 * Math.pow(shoulder, 0.6) * (1 - Math.pow(Math.abs(t - 0.4) * 0.35, 2)), y)); }
  pts.push(new THREE.Vector2(0.16, h), new THREE.Vector2(0.16, h + 0.14)); return pts;
}
function useLabel(name: string) {
  return useMemo(() => {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const x = c.getContext("2d")!;
    x.clearRect(0, 0, 1024, 256); x.fillStyle = "rgba(255,248,236,0.92)"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "italic 300 96px Georgia, serif"; x.fillText(name || "Mạch Trầm", 512, 110);
    x.font = "500 26px system-ui, sans-serif"; x.fillText("A G A R W O O D   ·   K H Á N H   H Ò A", 512, 196);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }, [name]);
}
function Bottle({ config, lite, still }: { config: Config; lite: boolean; still: boolean }) {
  const g = useRef<THREE.Group>(null), s = { 30: 0.56, 50: 0.66, 100: 0.78 }[config.size], h = 1.25;
  const outer = useMemo(() => new THREE.LatheGeometry(profile(h), 96), []);
  const inner = useMemo(() => new THREE.LatheGeometry(profile(h).slice(0, 20).map((v) => new THREE.Vector2(Math.max(0.01, v.x - 0.07), v.y * 0.92 + 0.04)), 64), []);
  const label = useLabel(config.name), cap = CAPS[config.cap];
  useFrame((st, dt) => { if (!g.current) return; g.current.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, dt * 6)); if (!still) g.current.rotation.y = Math.sin(st.clock.elapsedTime * 0.25) * 0.35; });
  return (
    <group ref={g} position={[0, -0.64, 0]}>
      {/* liquid first, then a thin reflective glass shell: reads the same on every GPU (no transmission pass) */}
      <mesh geometry={inner}><meshPhysicalMaterial color={config.liquid} roughness={0.18} clearcoat={1} emissive={config.liquid} emissiveIntensity={0.22} /></mesh>
      <mesh geometry={outer} castShadow>
        <meshPhysicalMaterial color="#FFFFFF" transparent opacity={lite ? 0.2 : 0.16} roughness={0.03} metalness={0} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={2.2} specularIntensity={1} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, h * 0.42, 0]}><cylinderGeometry args={[0.645, 0.645, 0.3, 96, 1, true, -0.9, 1.8]} /><meshBasicMaterial map={label} transparent depthWrite={false} side={THREE.FrontSide} /></mesh>
      <mesh position={[0, h + 0.36, 0]} castShadow><cylinderGeometry args={[0.3, 0.3, 0.42, 64]} /><meshStandardMaterial {...cap} /></mesh>
      <mesh position={[0, h + 0.585, 0]}><sphereGeometry args={[0.3, 64, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial {...cap} /></mesh>
    </group>
  );
}

export default function Scene({ progress, config, lite, still }: Props) {
  return (
    <Canvas shadows={!lite} dpr={lite ? [1, 1.25] : [1, 1.75]} camera={{ position: [0, 0.35, 5.2], fov: 32 }} gl={{ antialias: !lite, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"} eventSource={document.body} eventPrefix="client" aria-hidden>
      <Rig progress={progress} still={still} />
      <ambientLight intensity={0.25} />
      <spotLight position={[3, 5, 3]} angle={0.4} penumbra={0.8} intensity={60} color="#FFE3C0" castShadow={!lite} />
      <pointLight position={[-3, 0.5, 1]} intensity={8} color="#FF9A4A" />
      <Resin />
      <Bottle config={config} lite={lite} still={still} />
      <Smoke progress={progress} count={lite ? 700 : 2200} still={still} />
      <ContactShadows position={[0, -0.65, 0]} opacity={0.55} scale={9} blur={2.6} far={2} />
      <Environment resolution={lite ? 128 : 256}>
        <Lightformer intensity={2.6} position={[0, 4, 2]} scale={[8, 2, 1]} color="#FFF1DE" />
        <Lightformer intensity={1.4} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#FFB679" />
        <Lightformer intensity={0.8} position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} color="#9FB8FF" />
      </Environment>
    </Canvas>
  );
}
