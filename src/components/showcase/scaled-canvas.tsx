"use client";

import { useEffect, useRef, useState } from "react";

export const CANVAS_W = 960;
export const CANVAS_H = 600;

// Renders children on a fixed 960x600 canvas and scales it to the container width,
// so the coded screens look identical in the laptop, on tablets and on phones.
export function ScaledCanvas({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / CANVAS_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative aspect-[16/10] w-full overflow-hidden">
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function SampleBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium ${
        dark ? "bg-white/10 text-white/70" : "bg-black/[0.06] text-black/55"
      }`}
    >
      Sample data
    </span>
  );
}
