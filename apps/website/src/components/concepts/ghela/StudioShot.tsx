"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { FABRICS, WOODS } from "./Furniture";
const Studio = dynamic(() => import("./Studio"), { ssr: false });

/** Reads ?shot=&fabric=&wood=&explode=&set=&bg= and fills the window with that studio shot. */
export function StudioShot() {
  const [q, setQ] = useState<URLSearchParams | null>(null);
  useEffect(() => setQ(new URLSearchParams(location.search)), []);
  if (!q) return null;
  const fabric = FABRICS.find((f) => f.k === q.get("fabric"))?.c ?? FABRICS[0].c, wood = WOODS.find((w) => w.k === q.get("wood"))?.c ?? WOODS[0].c;
  return (
    <div className="fixed inset-0">
      <Studio finish={{ fabric, wood }} shot={q.get("shot") ?? "hero"} explode={+(q.get("explode") ?? 0)} set={q.get("set") === "1"} bolster={q.get("bolster") === "1"} bg={q.get("bg") ?? undefined} />
    </div>
  );
}
