import { Viewer } from "@/components/lab/Viewer";
export default function Lab3D() {
  return (
    <main className="min-h-dvh bg-white text-neutral-950"><div className="mx-auto max-w-[1200px] px-5 py-16 md:px-10">
      <p className="text-[12px] uppercase tracking-[0.2em] text-neutral-500">Thử nghiệm · Selective 3D (L3) · React Three Fiber</p>
      <h1 className="mt-3 mb-10 text-[clamp(2rem,4vw,3.4rem)] font-medium tracking-[-0.03em]">Xem sản phẩm 360° và đổi màu</h1>
      <Viewer />
    </div></main>
  );
}
