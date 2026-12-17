"use client";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

/*
 * BF-DRINK-002 Hạt Mây: one cloud of GPU particles that morphs with scroll.
 * Shapes (all generated here): coffee bean → highland ridges → roasting drum → cup with steam.
 * Each particle stores its position in all four shapes; the vertex shader blends between them with a per-particle delay
 * and a flow offset mid-transition, breathes when idle, and parts around the cursor. Roast level tints the cloud.
 */
type Props = { progress: React.RefObject<number>; roast: number; lite: boolean; still: boolean };

const vert = /* glsl */ `
  uniform float uMorph, uTime, uSize, uMouseR; uniform vec3 uMouse;
  attribute vec3 p1, p2, p3; attribute float aRnd;
  varying float vR; varying float vFlow;
  void main() {
    float m = clamp(uMorph, 0.0, 3.0), seg = floor(min(m, 2.999)), t = m - seg;
    float tt = smoothstep(0.0, 1.0, clamp((t - aRnd * 0.35) / 0.65, 0.0, 1.0));
    vec3 a = seg < 0.5 ? position : seg < 1.5 ? p1 : p2;
    vec3 b = seg < 0.5 ? p1 : seg < 1.5 ? p2 : p3;
    vec3 p = mix(a, b, tt);
    float mid = sin(tt * 3.14159);
    p += vec3(sin(aRnd * 40.0 + uTime * 0.7), cos(aRnd * 31.0 + uTime * 0.6), sin(aRnd * 17.0 + uTime * 0.5)) * mid * 0.55;
    p += vec3(sin(uTime * 0.6 + aRnd * 20.0), cos(uTime * 0.5 + aRnd * 13.0), sin(uTime * 0.4 + aRnd * 7.0)) * 0.018;
    if (seg > 1.5 && aRnd > 0.82) { // steam: the last 18% drift upward once the cup has formed
      float s = fract(uTime * 0.08 + aRnd * 9.0); p.y += s * 1.6 * tt; p.x += sin(s * 6.0 + aRnd * 30.0) * 0.18 * s * tt;
    }
    vec3 d = p - uMouse; float dl = length(d);
    p += normalize(d + 1e-4) * smoothstep(uMouseR, 0.0, dl) * 0.45;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aRnd * 0.9) / -mv.z;
    vR = aRnd; vFlow = mid;
  }`;
const frag = /* glsl */ `
  uniform vec3 uA, uB; varying float vR; varying float vFlow;
  void main() {
    float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    vec3 c = mix(uA, uB, vR) * (1.0 + vFlow * 0.6);
    gl_FragColor = vec4(c, a * 0.85);
  }`;

function rnd(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function shapes(n: number) {
  const r = rnd(7), P = [new Float32Array(n * 3), new Float32Array(n * 3), new Float32Array(n * 3), new Float32Array(n * 3)], R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    R[i] = r();
    // 0 bean: ellipsoid shell with the centre crease pressed in
    { const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u); const x = s * Math.cos(th), y = s * Math.sin(th); let z = u;
      if (z > 0 && Math.abs(x) < 0.12) z -= 0.35 * (1 - Math.abs(x) / 0.12); const k = 0.96 + r() * 0.04;
      P[0].set([x * 0.95 * k, y * 1.45 * k, z * 0.7 * k], i * 3); }
    // 1 highland ridges: layered fbm-like sines
    { const x = (r() - 0.5) * 4.6 + 0.5, z = (r() - 0.5) * 3.2, y = Math.sin(x * 1.1 + 1) * 0.35 + Math.sin(x * 2.7 + z * 1.3) * 0.18 + Math.cos(z * 2.1 - x * 0.6) * 0.22 + (z + 1.6) * 0.22 - 0.9;
      P[1].set([x, y + (r() < 0.05 ? r() * 0.4 : 0), z * 0.9 - 0.4], i * 3); }
    // 2 roasting drum: horizontal cylinder shell with beans tumbling inside
    { const th = r() * Math.PI * 2, x = (r() - 0.5) * 2.6; const inside = r() < 0.35, rad = inside ? 0.25 + r() * 0.55 : 1.0;
      const tilt = inside ? Math.PI * 1.25 + (r() - 0.5) * 1.3 : th; P[2].set([x, Math.sin(tilt) * rad * (inside ? 1 : 1), Math.cos(tilt) * rad], i * 3); }
    // 3 cup on a saucer (lathe profile), steam particles start inside the rim
    { const q = r(); let x = 0, y = 0, z = 0;
      if (q < 0.6) { const h = r(), rad = 0.62 + h * 0.38 + Math.sin(h * Math.PI) * 0.05, th = r() * Math.PI * 2; x = Math.cos(th) * rad; z = Math.sin(th) * rad; y = h * 1.15 - 0.75; }
      else if (q < 0.8) { const th = r() * Math.PI * 2, rad = 0.6 + r() * 1.0; x = Math.cos(th) * rad; z = Math.sin(th) * rad * 0.98; y = -0.8 - (rad - 0.6) * -0.06; }
      else if (q < 0.86) { const th = r() * Math.PI * 2; x = 1.15 + Math.cos(th) * 0.28; y = -0.2 + Math.sin(th) * 0.32; z = (r() - 0.5) * 0.08; }
      else { const th = r() * Math.PI * 2, rad = r() * 0.85; x = Math.cos(th) * rad; z = Math.sin(th) * rad; y = 0.3; }
      P[3].set([x, y, z], i * 3); }
  }
  return { P, R };
}

const ROASTS = [["#F3D9A8", "#C98B4A"], ["#E9B77A", "#8E4E24"], ["#C7824A", "#4A2512"]].map(([a, b]) => [new THREE.Color(a), new THREE.Color(b)]);
const ease = (t: number) => t * t * (3 - 2 * t);
function Cloud({ progress, roast, lite, still }: Props) {
  const n = lite ? 9000 : 26000, mat = useRef<THREE.ShaderMaterial>(null), grp = useRef<THREE.Group>(null);
  const { camera, pointer, size } = useThree();
  const geo = useMemo(() => { const { P, R } = shapes(n), g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(P[0], 3)); g.setAttribute("p1", new THREE.BufferAttribute(P[1], 3)); g.setAttribute("p2", new THREE.BufferAttribute(P[2], 3)); g.setAttribute("p3", new THREE.BufferAttribute(P[3], 3));
    g.setAttribute("aRnd", new THREE.BufferAttribute(R, 1)); return g; }, [n]);
  const base = useMemo(() => ({ uMorph: { value: 0 }, uTime: { value: 0 }, uSize: { value: 26 }, uMouse: { value: new THREE.Vector3(99, 99, 0) }, uMouseR: { value: 0.7 },
    uA: { value: ROASTS[1][0].clone() }, uB: { value: ROASTS[1][1].clone() } }), []);
  const ray = useMemo(() => new THREE.Raycaster(), []), plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []), hit = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const uni = (mat.current?.uniforms ?? base) as typeof base; // three clones the uniforms passed in: write to the material's own copy
    const p = Math.min(1, Math.max(0, progress.current ?? 0)) * 3;
    uni.uMorph.value += (p - uni.uMorph.value) * (still ? 1 : Math.min(1, dt * 3));
    if (!still) uni.uTime.value += dt;
    uni.uSize.value = (size.width < 700 ? 13 : 26) * Math.min(2, window.devicePixelRatio || 1);
    uni.uA.value.lerp(ROASTS[roast][0], Math.min(1, dt * 3)); uni.uB.value.lerp(ROASTS[roast][1], Math.min(1, dt * 3));
    ray.setFromCamera(pointer, camera); if (ray.ray.intersectPlane(plane, hit) && grp.current) uni.uMouse.value.copy(grp.current.worldToLocal(hit.clone()));
    if (grp.current) { const seg = Math.floor(Math.min(2.999, p)), t = ease(p - seg), rot = [0.5, -0.15, 0.25, 0.1]; // each shape faces the camera its own way
      grp.current.rotation.y = rot[seg] + (rot[seg + 1] - rot[seg]) * t + (still ? 0 : Math.sin(uni.uTime.value * 0.15) * 0.12);
      grp.current.rotation.x = p > 0.5 && p < 1.5 ? 0.35 * Math.sin(Math.min(1, p - 0.5) * Math.PI / 2) : p >= 1.5 && p < 2 ? 0.35 * (2 - p) * 2 : 0; }
  });
  const narrow = size.width / size.height < 0.8; // phones: smaller cloud in the upper half, text below
  return <group ref={grp} position={[narrow ? 0 : 1.2, narrow ? 1.2 : 0, 0]} scale={narrow ? 0.46 : 1}><points geometry={geo} frustumCulled={false}>
    <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={base} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points></group>;
}

export default function Particles(p: Props) {
  return (
    <Canvas dpr={p.lite ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0, 6.2], fov: 38 }} gl={{ antialias: false, powerPreference: "high-performance" }}
      frameloop={p.still ? "demand" : "always"} eventSource={document.body} eventPrefix="client" aria-hidden>
      <color attach="background" args={["#120C09"]} />
      <Cloud {...p} />
    </Canvas>
  );
}
