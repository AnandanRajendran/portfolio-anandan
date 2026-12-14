"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { SampleBadge } from "@/components/showcase/scaled-canvas";

// Coded stand-in for TradeFlow's Streamlit dashboard until a real screenshot exists.
// Prices and sizes are generated sample data.
type Trade = { id: number; side: "buy" | "sell"; price: number; size: number; t: string };

function seedTrades(): Trade[] {
  const out: Trade[] = [];
  let p = 97214.5;
  for (let i = 0; i < 9; i++) {
    p += (i % 3 === 0 ? -1 : 1) * (3.2 + i * 0.7);
    out.push({ id: 9000 + i, side: i % 2 ? "sell" : "buy", price: p, size: 0.0041 + (i % 4) * 0.0123, t: `14:02:${String(10 + i * 3).padStart(2, "0")}` });
  }
  return out.reverse();
}

const LAG = [0, 0, 0, 120, 340, 610, 900, 900, 640, 280, 40, 0, 0];

export function TradeflowScreen({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [trades, setTrades] = useState<Trade[]>(seedTrades);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => {
      setTrades((prev) => {
        const last = prev[0];
        const drift = (Math.round(Math.random() * 1000) / 100 - 5) * 1.3;
        const sec = (Number(last.t.slice(-2)) + 2) % 60;
        const next: Trade = {
          id: last.id + 1,
          side: drift >= 0 ? "buy" : "sell",
          price: last.price + drift,
          size: Math.round((0.002 + Math.random() * 0.06) * 10000) / 10000,
          t: `14:02:${String(sec).padStart(2, "0")}`,
        };
        return [next, ...prev].slice(0, 9);
      });
    }, 900);
    return () => clearInterval(id);
  }, [active, reduce]);

  const max = Math.max(...LAG);

  return (
    <div className="flex h-full w-full flex-col gap-4 bg-[#0e1117] p-6 font-sans text-[#e6e8ee]">
      <header className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[12px] text-white/45">streamlit · dashboard.py</p>
          <h3 className="text-[22px] font-semibold tracking-tight">TradeFlow · BTC-USD</h3>
        </div>
        <SampleBadge dark />
      </header>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Consumer lag", value: "0", sub: "records behind" },
          { label: "Trade freshness", value: "1.2 s", sub: "since last event" },
          { label: "Unique trades stored", value: trades[0].id.toLocaleString("en-US"), sub: "deduplicated by trade id" },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
            <p className="text-[12px] text-white/50">{k.label}</p>
            <p className="mt-1 font-mono text-[24px] font-medium tabular-nums">{k.value}</p>
            <p className="text-[11.5px] text-white/40">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-[1fr_1.15fr] gap-3">
        <div className="flex flex-col rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="text-[12.5px] font-medium">Consumer lag during pause and catch-up</p>
          <div className="mt-4 flex flex-1 items-end gap-1.5">
            {LAG.map((v, i) => (
              <div key={i} className="flex-1 rounded-t-[3px] bg-[#0b66ff]" style={{ height: `${Math.max(3, (v / max) * 100)}%`, opacity: v === 0 ? 0.35 : 1 }} />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-white/40">Lag rises while the consumer is stopped, then drains to zero.</p>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03]">
          <div className="grid grid-cols-[70px_50px_1fr_80px] gap-2 border-b border-white/[0.07] px-4 py-2.5 font-mono text-[11px] text-white/45">
            <span>time</span>
            <span>side</span>
            <span className="text-right">price</span>
            <span className="text-right">size</span>
          </div>
          <div className="flex-1">
            {trades.map((t, i) => (
              <div
                key={t.id}
                className={`grid grid-cols-[70px_50px_1fr_80px] gap-2 px-4 py-[7px] font-mono text-[12.5px] tabular-nums transition-colors duration-700 ${i === 0 && active ? "bg-white/[0.06]" : ""}`}
              >
                <span className="text-white/50">{t.t}</span>
                <span className={t.side === "buy" ? "text-[#5b9bff]" : "text-white/60"}>{t.side}</span>
                <span className="text-right">{t.price.toFixed(2)}</span>
                <span className="text-right text-white/70">{t.size.toFixed(4)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
