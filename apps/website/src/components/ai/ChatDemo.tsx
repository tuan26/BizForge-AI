"use client";
import { useMemo, useRef, useState } from "react";
import { bots, comingSoon } from "@/content/chat-demo/bots.mjs";
import { createTransport, type ChatLocale, type ChatReply } from "@/lib/chat/transport";
import type { AiDict } from "@/i18n/ai";

type Msg = { who: "user" | "bot"; text: string; kind?: ChatReply["kind"]; sources?: string[] };
type DemoT = AiDict["demo"];

/**
 * Chatbot demo. Default (Phase 1): simulated, no AI, no network: answers come from src/content/chat-demo through the
 * ChatTransport seam. With NEXT_PUBLIC_CHAT_API_URL set, the same UI talks to apps/chat-api (Phase 2, local only).
 * The "Demo mô phỏng" label is rendered whenever transport.simulated is true, which is always for these concept bots.
 * `only`: lock to one bot (the "Chat with BizForge" panel). `n`: number of live Showroom samples for {n} in answers.
 */
export function ChatDemo({ l, t, n, only, initial = "lang", compact = false }: { l: string; t: DemoT; n: number; only?: string; initial?: string; compact?: boolean }) {
  const locale = (["vi", "en", "ja"].includes(l) ? l : "vi") as ChatLocale;
  const transport = useMemo(() => createTransport({ n }), [n]);
  const [botId, setBotId] = useState(only ?? initial);
  const bot = bots.find((b) => b.id === botId) ?? bots[0];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const scroll = () => requestAnimationFrame(() => log.current?.scrollTo({ top: log.current.scrollHeight }));
  async function ask(q: string) {
    const v = q.trim();
    if (!v) return;
    setText("");
    const r = await transport.send({ botId: bot.id, text: v, locale });
    // Empty text = staff has taken over the conversation (real engine only): show the customer's message alone.
    setMsgs((m) => [...m, { who: "user", text: v }, ...(r.text ? [{ who: "bot" as const, text: r.text, kind: r.kind, sources: r.sources }] : [])]);
    scroll();
  }
  const pick = (id: string) => { setBotId(id); setMsgs([]); setText(""); };

  return (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[14px] bg-white ring-1 ring-[var(--line-2)]" data-testid="chat-demo" data-bot={bot.id}>
      {/* Label: always visible, never dismissible, while the transport is simulated. */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-2.5">
        <p className="flex min-w-0 items-center gap-2 text-[14px] font-medium">
          <span className="size-2 shrink-0 rounded-full bg-[var(--or)]" aria-hidden />
          <span className="truncate">{bot.name}</span>
        </p>
        {transport.simulated && <span data-testid="demo-label" className="shrink-0 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[12px] font-medium text-white">{t.label}</span>}
      </div>

      {!only && (
        <div role="tablist" aria-label={t.pick} className="flex gap-1.5 overflow-x-auto border-b border-[var(--line)] px-3 py-2.5 [scrollbar-width:none]">
          {bots.map((b) => (
            <button key={b.id} role="tab" type="button" aria-selected={b.id === bot.id} onClick={() => pick(b.id)}
              className={`min-h-10 shrink-0 rounded-full px-3.5 text-[14px] transition-colors ${b.id === bot.id ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              {b.id === "bizforge" ? "BizForge" : `${b.industry[locale]} · ${b.name}`}
            </button>
          ))}
          {comingSoon.map((b) => (
            <span key={b.id} role="tab" aria-selected="false" aria-disabled="true" className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[14px] text-[var(--muted)] border border-dashed border-[var(--line-2)]">
              {b.industry[locale]} · {b.name}<span className="text-[12px]">({t.soon})</span>
            </span>
          ))}
        </div>
      )}

      <div ref={log} role="log" aria-live="polite" aria-label={t.log} className={`flex-1 space-y-3 overflow-y-auto bg-[var(--paper-2)] px-4 py-4 ${only ? "min-h-[240px]" : compact ? "h-[320px]" : "h-[420px]"}`}>
        <Bubble who="bot" text={bot.greeting[locale]} />
        {msgs.map((m, i) => (
          <div key={i} data-kind={m.kind}>
            <Bubble who={m.who} text={m.text} />
            {m.kind === "handoff" && <p className="mt-1.5 flex items-center gap-2 text-[13px] text-[var(--ink-2)]"><span className="rounded-full bg-[var(--or-wash)] px-2 py-0.5 font-medium text-[#A3300A]">{t.handoff}</span>{t.handoffNote}</p>}
            {m.kind === "refuse" && <p className="mt-1.5 text-[13px] text-[var(--muted)]">{t.refused}</p>}
            {!!m.sources?.length && <p className="mt-1.5 text-[13px] text-[var(--muted)]" data-testid="source">{t.source}: {m.sources.join(" · ")}</p>}
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--line)] px-3 pb-3 pt-2.5">
        <p className="idx mb-2 px-1">{t.try}</p>
        <div className="flex flex-wrap gap-1.5">
          {bot.suggest[locale].map((q) => (
            <button key={q} type="button" onClick={() => ask(q)} className="min-h-10 rounded-full bg-white px-3 text-left text-[14px] ring-1 ring-[var(--line-2)] transition-colors hover:ring-[var(--ink)]">{q}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(text); input.current?.focus(); }} className="mt-3 flex gap-2">
          <label className="sr-only" htmlFor={`chat-in-${only ?? "all"}`}>{t.placeholder}</label>
          <input id={`chat-in-${only ?? "all"}`} ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} autoComplete="off" placeholder={t.placeholder}
            className="min-h-12 min-w-0 flex-1 rounded-full border border-[var(--line-2)] px-4 text-[16px] focus:border-[var(--ink)] focus:outline-none focus:ring-4 focus:ring-[var(--or)]/20" />
          <button className="min-h-12 shrink-0 rounded-full bg-[var(--ink)] px-5 text-[15px] font-medium text-white">{t.send}</button>
        </form>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-[12.5px] leading-snug text-[var(--muted)]">
          <p className="max-w-[60ch]">{t.note}</p>
          <span className="flex gap-3">
            {msgs.length > 0 && <button type="button" onClick={() => setMsgs([])} className="min-h-8 underline underline-offset-4">{t.reset}</button>}
            {bot.concept && <a href={bot.concept} target="_blank" rel="noopener" className="min-h-8 underline underline-offset-4">{t.concept}</a>}
          </span>
        </div>
      </div>
    </div>
  );
}

function Bubble({ who, text }: { who: "user" | "bot"; text: string }) {
  return (
    <p className={`w-fit max-w-[88%] whitespace-pre-line rounded-[14px] px-3.5 py-2.5 text-[15px] leading-relaxed ${who === "user" ? "ml-auto bg-[var(--ink)] text-white" : "bg-white ring-1 ring-[var(--line)]"}`}>{text}</p>
  );
}
