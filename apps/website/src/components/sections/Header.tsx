import type { Dictionary } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";

const keys = ["services", "levels", "work", "pricing", "process", "warranty"] as const;

export function Header({ dict }: { dict: Dictionary }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-soot/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 md:px-10">
        <a href="#top" aria-label="BizForge AI — về đầu trang"><Logo /></a>
        <nav aria-label="Chính" className="hidden items-center gap-8 text-sm text-bone/70 lg:flex">
          {keys.map((k) => (
            <a key={k} href={`#${k}`} className="transition-colors hover:text-bone">{dict.nav[k]}</a>
          ))}
          <a href="#contact" className="bg-ember px-4 py-2 font-medium text-soot transition-colors hover:bg-ember-soft">{dict.nav.contact}</a>
        </nav>
        <details className="group relative lg:hidden">
          <summary className="cursor-pointer list-none px-2 py-2 font-mono text-xs uppercase tracking-widest [&::-webkit-details-marker]:hidden">
            Menu <span aria-hidden className="inline-block transition-transform group-open:rotate-45">+</span>
          </summary>
          <nav aria-label="Di động" className="absolute right-0 mt-3 flex w-60 flex-col border border-bone/15 bg-iron p-2 text-sm">
            {[...keys, "contact" as const].map((k) => (
              <a key={k} href={`#${k}`} className="px-3 py-3 hover:bg-iron-2">{dict.nav[k]}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
