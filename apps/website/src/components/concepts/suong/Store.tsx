"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Photo } from "../Photo";
import type { PhotoName } from "../photos";

type Product = { id: string; name: string; kind: string; photo: PhotoName; alt: string; sizes: { ml: number; price: number }[]; note: string };
export const products: Product[] = [
  { id: "serum", name: "Serum Phục hồi", kind: "Serum", photo: "cos-serum", alt: "Chai serum thuỷ tinh trong với nắp nhỏ giọt bằng đồng, in chữ Sương", sizes: [{ ml: 30, price: 690000 }, { ml: 50, price: 990000 }], note: "Rau má · Niacinamide 4%" },
  { id: "cream", name: "Kem dưỡng Ẩm mượt", kind: "Kem dưỡng", photo: "cos-cream", alt: "Hũ kem thuỷ tinh trắng đục với nắp đồng, đặt trên bệ đá travertine", sizes: [{ ml: 50, price: 760000 }], note: "Ceramide · Bơ hạt mỡ" },
  { id: "mist", name: "Xịt khoáng Sương sớm", kind: "Xịt khoáng", photo: "cos-mist", alt: "Chai xịt khoáng thuỷ tinh mờ với vòi xịt đồng", sizes: [{ ml: 100, price: 420000 }, { ml: 200, price: 650000 }], note: "Trà xanh · Nước khoáng" },
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
type Line = { id: string; ml: number; qty: number };
const Ctx = createContext<{ lines: Line[]; add: (id: string, ml: number) => void; set: (i: number, q: number) => void; open: boolean; setOpen: (o: boolean) => void } | null>(null);
const useCart = () => useContext(Ctx)!;
const find = (l: Line) => { const p = products.find((x) => x.id === l.id)!; return { p, s: p.sizes.find((s) => s.ml === l.ml)! }; };

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const add = (id: string, ml: number) => {
    setLines((ls) => { const i = ls.findIndex((l) => l.id === id && l.ml === ml); return i < 0 ? [...ls, { id, ml, qty: 1 }] : ls.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l)); });
    setOpen(true);
  };
  const set = (i: number, q: number) => setLines((ls) => (q <= 0 ? ls.filter((_, j) => j !== i) : ls.map((l, j) => (j === i ? { ...l, qty: q } : l))));
  return <Ctx.Provider value={{ lines, add, set, open, setOpen }}>{children}<CartDrawer /></Ctx.Provider>;
}

export function CartButton() {
  const { lines, setOpen } = useCart();
  const n = lines.reduce((a, l) => a + l.qty, 0);
  return (
    <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 text-[14px]" aria-label={`Giỏ hàng, ${n} sản phẩm`}>
      Giỏ <motion.span key={n} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="tnum grid size-6 place-items-center rounded-full bg-[var(--cx-ink)] text-[11px] text-white">{n}</motion.span>
    </button>
  );
}

function ProductCard({ p, i }: { p: Product; i: number }) {
  const { add } = useCart();
  const [ml, setMl] = useState(p.sizes[0].ml);
  const price = p.sizes.find((s) => s.ml === ml)!.price;
  return (
    <article className={`group flex flex-col ${i === 1 ? "md:mt-24" : ""}`}>
      <div className="overflow-hidden bg-[var(--cx-mist)]">
        <Photo name={p.photo} alt={p.alt} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]" />
      </div>
      <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-[var(--cx-muted)]">{p.kind}</p>
      <div className="mt-1.5 flex items-baseline justify-between gap-4">
        <h3 className="serif text-[26px] leading-tight">{p.name}</h3>
        <p className="tnum text-[15px]">{vnd(price)}</p>
      </div>
      <p className="mt-1 text-[14px] text-[var(--cx-muted)]">{p.note}</p>
      <div className="mt-5 flex items-center gap-2">
        {p.sizes.map((s) => (
          <button key={s.ml} type="button" aria-pressed={s.ml === ml} onClick={() => setMl(s.ml)}
            className={`tnum rounded-full border px-3.5 py-1.5 text-[13px] ${s.ml === ml ? "border-[var(--cx-ink)]" : "border-[var(--cx-line)] text-[var(--cx-muted)]"}`}>{s.ml} ml</button>
        ))}
        <button type="button" onClick={() => add(p.id, ml)} className="ml-auto rounded-full bg-[var(--cx-ink)] px-5 py-2.5 text-[13px] text-white transition-transform hover:-translate-y-0.5">Thêm vào giỏ</button>
      </div>
    </article>
  );
}
export function ProductGrid() {
  return <div className="grid gap-14 md:grid-cols-3 md:gap-8">{products.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>;
}

function CartDrawer() {
  const { lines, set, open, setOpen } = useCart();
  const [paid, setPaid] = useState(false);
  const close = () => { setOpen(false); setPaid(false); };
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setPaid(false); } }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [open, setOpen]);
  const total = lines.reduce((a, l) => a + find(l).s.price * l.qty, 0);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-40 bg-black/20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside role="dialog" aria-modal="true" aria-label="Giỏ hàng" className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col bg-[var(--cx-bg)] shadow-2xl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", bounce: 0, duration: 0.5 }}>
            <div className="flex items-center justify-between border-b border-[var(--cx-line)] px-6 py-5">
              <p className="serif text-[26px]">Giỏ của bạn</p>
              <button type="button" onClick={close} className="text-[14px] underline underline-offset-4" autoFocus>Đóng</button>
            </div>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 && <li className="py-10 text-[15px] text-[var(--cx-muted)]">Giỏ đang trống.</li>}
              {lines.map((l, i) => { const { p, s } = find(l); return (
                <li key={l.id + l.ml} className="flex gap-4 border-b border-[var(--cx-line)] py-5">
                  <Photo name={p.photo} alt="" sizes="80px" className="aspect-[4/5] w-20 object-cover" />
                  <div className="flex flex-1 flex-col">
                    <p className="serif text-[20px] leading-tight">{p.name}</p><p className="tnum text-[13px] text-[var(--cx-muted)]">{s.ml} ml · {vnd(s.price)}</p>
                    <div className="mt-auto flex items-center gap-3 text-[14px]">
                      <button type="button" aria-label="Bớt" onClick={() => set(i, l.qty - 1)} className="size-8 rounded-full border border-[var(--cx-line)]">−</button>
                      <span className="tnum w-4 text-center">{l.qty}</span>
                      <button type="button" aria-label="Thêm" onClick={() => set(i, l.qty + 1)} className="size-8 rounded-full border border-[var(--cx-line)]">+</button>
                    </div>
                  </div>
                </li>
              ); })}
            </ul>
            <div className="border-t border-[var(--cx-line)] px-6 py-6">
              <p className="flex justify-between text-[15px]"><span>Tạm tính</span><span className="tnum">{vnd(total)}</span></p>
              <p className="mt-1 text-[13px] text-[var(--cx-muted)]">{total >= 1000000 ? "Đơn được miễn phí giao hàng." : `Thêm ${vnd(1000000 - total)} để được miễn phí giao hàng.`}</p>
              <button type="button" disabled={!lines.length} onClick={() => setPaid(true)} className="mt-5 w-full rounded-full bg-[var(--cx-ink)] py-4 text-[14px] text-white disabled:opacity-30">Thanh toán</button>
              {paid && <p className="mt-3 text-[13px] text-[var(--cx-muted)]" role="status">Bản demo concept: không có thanh toán hay đơn hàng thật.</p>}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
