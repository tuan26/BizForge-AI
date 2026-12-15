"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Sample } from "@/content/showroom";

/** Concept A: WebGL gallery. Each sample is a curved screen on the inside of a cylinder around the camera. */
const R = 6, LEN = 0.72, STEP = 0.84;

function Screen({ s, i, rotRef, onOpen }: { s: Sample; i: number; rotRef: React.RefObject<number>; onOpen: (s: Sample) => void }) {
  const tex = useTexture(s.shots.desktop, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; t.anisotropy = 8; });
  const mesh = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  const geo = useMemo(() => new THREE.CylinderGeometry(R, R, R * LEN * 0.625, 48, 1, true, Math.PI - LEN / 2, LEN), []);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = i * STEP - (rotRef.current ?? 0);
    mesh.current.position.y = Math.sin(clock.elapsedTime * 0.6 + i) * 0.06;
    const m = mesh.current.material as THREE.MeshBasicMaterial;
    const d = Math.abs(((mesh.current.rotation.y + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
    m.opacity = THREE.MathUtils.lerp(m.opacity, Math.max(0.12, 1 - d * 0.55) * (hover ? 1 : 0.96), 0.12);
  });
  return (
    <mesh ref={mesh} geometry={geo} onClick={() => onOpen(s)} onPointerOver={() => { setHover(true); document.body.style.cursor = "pointer"; }} onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}>
      <meshBasicMaterial map={tex} side={THREE.BackSide} transparent toneMapped={false} />
    </mesh>
  );
}

function Rig({ targetRef, rotRef }: { targetRef: React.RefObject<number>; rotRef: React.RefObject<number> }) {
  useFrame((state, dt) => {
    rotRef.current = THREE.MathUtils.damp(rotRef.current ?? 0, targetRef.current ?? 0, 3.2, dt);
    const c = state.camera;
    c.rotation.y = THREE.MathUtils.damp(c.rotation.y, -state.pointer.x * 0.12, 2.5, dt);
    c.rotation.x = THREE.MathUtils.damp(c.rotation.x, state.pointer.y * 0.06, 2.5, dt);
  });
  return null;
}

export default function Immersive3D({ items, index, onIndex, onOpen }: { items: Sample[]; index: number; onIndex: (i: number) => void; onOpen: (s: Sample) => void }) {
  const targetRef = useRef(index * STEP); const rotRef = useRef(index * STEP);
  const dragRef = useRef<{ x: number; t: number } | null>(null);
  useEffect(() => { targetRef.current = index * STEP; }, [index]);
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 42, position: [0, 0, 0.01], near: 0.1, far: 50 }} gl={{ antialias: true, powerPreference: "high-performance" }}
      onPointerDown={(e) => { dragRef.current = { x: e.clientX, t: targetRef.current }; }}
      onPointerMove={(e) => { if (dragRef.current) targetRef.current = dragRef.current.t - (e.clientX - dragRef.current.x) / 300; }}
      onPointerUp={() => { if (!dragRef.current) return; dragRef.current = null; const n = Math.round(targetRef.current / STEP); onIndex(((n % items.length) + items.length) % items.length); targetRef.current = n * STEP; }}
      style={{ touchAction: "pan-y" }}>
      <color attach="background" args={["#0E0E0C"]} />
      {items.map((s, i) => <Screen key={s.code} s={s} i={i} rotRef={rotRef} onOpen={onOpen} />)}
      <Rig targetRef={targetRef} rotRef={rotRef} />
    </Canvas>
  );
}
