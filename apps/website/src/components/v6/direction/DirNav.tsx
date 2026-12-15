const dirs = [["a", "A · Swiss Creative Studio"], ["b", "B · Human Editorial"], ["c", "C · Expressive BizForge"]] as const;
export function DirNav({ l, d }: { l: string; d: "a" | "b" | "c" }) {
  return (
    <nav aria-label="Chọn hướng Art Direction" className="flex flex-wrap items-center gap-2 bg-[var(--ink)] px-5 py-2 text-[13px] text-white md:px-10">
      <span className="text-white/60">V6 · Giai đoạn 1 · Concept, chưa chọn:</span>
      {dirs.map(([k, name]) => <a key={k} href={`/${l}/v6/direction/${k}`} aria-current={k === d ? "page" : undefined} className={`rounded-full px-3 py-1 ${k === d ? "bg-white text-[var(--ink)]" : "hover:bg-white/10"}`}>{name}</a>)}
      <a href={`/${l}/v6/typography`} className="ml-auto underline underline-offset-4">Typography Lab</a>
    </nav>
  );
}
