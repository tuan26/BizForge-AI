"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const Bottle3D = dynamic(() => import("./Bottle3D"), { ssr: false, loading: () => <div className="size-full animate-pulse bg-[#EDE8DF]" /> });
const glasses = [["#FFFFFF", "Trong"], ["#E9D8C4", "Hổ phách nhạt"], ["#CFE0D6", "Xanh xô thơm"]] as const;
const caps = [["#B08D57", "Đồng"], ["#C9C9C9", "Bạc"], ["#2A2A2A", "Đen mờ"]] as const;
function Row({ list, v, set, label }: { list: readonly (readonly [string, string])[]; v: string; set: (s: string) => void; label: string }) {
  return (
    <div><p className="mb-2 text-[12px] uppercase tracking-[0.16em] text-neutral-500">{label}</p>
      <div className="flex gap-2">{list.map(([hex, name]) => (
        <button key={hex} onClick={() => set(hex)} aria-pressed={v === hex} className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px]" style={{ borderColor: v === hex ? "#111" : "#ddd" }}>
          <i className="size-4 rounded-full ring-1 ring-black/10" style={{ background: hex }} />{name}</button>))}</div></div>
  );
}
/** Configurator wrapper: 3D bundle loads only on this page, after hydration. */
export function Viewer() {
  const [g, setG] = useState<string>(glasses[0][0]); const [c, setC] = useState<string>(caps[0][0]);
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="aspect-square overflow-hidden rounded-3xl lg:col-span-7"><Bottle3D glass={g} cap={c} /></div>
      <div className="flex flex-col justify-center gap-6 lg:col-span-5">
        <Row list={glasses} v={g} set={setG} label="Màu thuỷ tinh" />
        <Row list={caps} v={c} set={setC} label="Nắp" />
        <p className="text-[14px] text-neutral-500">Kéo để xoay 360°. Mô hình dựng bằng code, không tải file 3D hay ảnh môi trường bên ngoài.</p>
      </div>
    </div>
  );
}
