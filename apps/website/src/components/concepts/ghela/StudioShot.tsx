"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { FABRICS, WOODS } from "./Furniture";
const Studio = dynamic(() => import("./Studio"), { ssr: false });
const Room = dynamic(() => import("./Room"), { ssr: false });
import { ROOM_KEYS, ROOM_KEYS_M } from "./keys";

/** Reads ?shot=&fabric=&wood=&explode=&set=&bg= and fills the window with that studio shot. */
export function StudioShot() {
  const [q, setQ] = useState<URLSearchParams | null>(null);
  useEffect(() => setQ(new URLSearchParams(location.search)), []);
  if (!q) return null;
  const fabric = FABRICS.find((f) => f.k === q.get("fabric"))?.c ?? FABRICS[0].c, wood = WOODS.find((w) => w.k === q.get("wood"))?.c ?? WOODS[0].c;
  if (q.get("room") !== null) {
    const walls = ["#E6DDCF", "#A3AA8F", "#D2B096"];
    return <div className="fixed inset-0"><Room progress={{ current: +(q.get("room") || 0) }} keys={ROOM_KEYS} keysM={ROOM_KEYS_M} finish={{ fabric, wood }} wall={walls[+(q.get("wall") ?? 0)]} free={false} lite={false} still setNight={() => {}} /></div>;
  }
  return (
    <div className="fixed inset-0">
      <Studio finish={{ fabric, wood }} shot={q.get("shot") ?? "hero"} explode={+(q.get("explode") ?? 0)} set={q.get("set") === "1"} bolster={q.get("bolster") === "1"} bg={q.get("bg") ?? undefined} />
    </div>
  );
}
