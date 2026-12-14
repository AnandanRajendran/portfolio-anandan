"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SampleBadge } from "@/components/showcase/scaled-canvas";
import { site } from "@/content/site";

// The 8 dashboard areas are real (from the resume). All figures are sample data.
const AREAS = ["Finance", "Sales", "Budgets", "Billing", "Hospital ops", "Occupancy", "Pharmacy", "Clinical"];

const KPIS = [
  { label: "Bed occupancy", value: "78.4%", delta: "+2.1 pts" },
  { label: "OP visits, month", value: "4,312", delta: "+6.8%" },
  { label: "Pharmacy revenue", value: "₹ 18.7 L", delta: "+3.4%" },
  { label: "Billing pending", value: "₹ 2.9 L", delta: "-11.2%" },
];

const REVENUE = [42, 47, 44, 51, 49, 55, 58, 54, 61, 63, 60, 67];
const OCCUPANCY = [71, 73, 72, 75, 74, 77, 76, 78, 77, 79, 78, 80];
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

function linePath(values: number[], w: number, h: number, min: number, max: number) {
  return values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / (max - min)) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function WarehouseScreen({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [area, setArea] = useState(0);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => setArea((a) => (a + 1) % AREAS.length), 1600);
    return () => clearInterval(id);
  }, [active, reduce]);

  const name = site.showClientNames ? "Sreedhareeyam" : "Healthcare group";

  return (
    <div className="flex h-full w-full bg-[#f4f5f7] font-sans text-[#1c1f26]">
      <aside className="flex w-[190px] flex-col gap-1 border-r border-black/[0.06] bg-white px-3 py-4">
        <div className="mb-3 flex items-center gap-2 px-2">
          <span className="grid size-7 place-items-center rounded-md bg-[#0b66ff] text-[12px] font-semibold text-white">S</span>
          <span className="text-[13px] font-semibold">Superset</span>
        </div>
        <span className="px-2 pb-1 text-[11px] font-medium text-black/45">Dashboards</span>
        {AREAS.map((a, i) => (
          <span
            key={a}
            className={`rounded-md px-2 py-1.5 text-[13px] transition-colors duration-500 ${
              i === area ? "bg-[#0b66ff]/10 font-medium text-[#0b57e0]" : "text-black/60"
            }`}
          >
            {a}
          </span>
        ))}
      </aside>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[12px] text-black/45">{name} · Executive overview</p>
            <h3 className="text-[20px] font-semibold tracking-tight">{AREAS[area]}</h3>
          </div>
          <SampleBadge />
        </header>

        <div className="grid grid-cols-4 gap-3">
          {KPIS.map((k) => (
            <div key={k.label} className="rounded-xl border border-black/[0.06] bg-white p-3.5">
              <p className="text-[11.5px] text-black/50">{k.label}</p>
              <p className="mt-1 text-[22px] font-semibold tracking-tight">{k.value}</p>
              <p className={`text-[11.5px] font-medium ${k.delta.startsWith("-") ? "text-[#0b57e0]" : "text-[#1a7f4b]"}`}>{k.delta}</p>
            </div>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-3">
          <div className="flex flex-col rounded-xl border border-black/[0.06] bg-white p-4">
            <p className="text-[12.5px] font-medium">Revenue by month (₹ L)</p>
            <div className="mt-3 flex min-h-0 flex-1 gap-2">
              {REVENUE.map((v, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <div className="flex w-full flex-1 items-end">
                  <motion.div
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: active || reduce ? 1 : 0 }}
                    transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    style={{ height: `${(v / 70) * 100}%`, transformOrigin: "bottom" }}
                    className={`w-full rounded-t-[4px] ${i === REVENUE.length - 1 ? "bg-[#0b66ff]" : "bg-[#0b66ff]/30"}`}
                  />
                  </div>
                  <span className="text-[10.5px] text-black/40">{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-black/[0.06] bg-white p-4">
            <p className="text-[12.5px] font-medium">Bed occupancy (%)</p>
            <svg viewBox="0 0 300 170" className="mt-3 w-full flex-1" preserveAspectRatio="none">
              {[0, 1, 2, 3].map((g) => (
                <line key={g} x1="0" x2="300" y1={g * 56 + 2} y2={g * 56 + 2} stroke="rgb(0 0 0 / 0.06)" />
              ))}
              <motion.path
                d={linePath(OCCUPANCY, 300, 160, 68, 82)}
                fill="none"
                stroke="#0b66ff"
                strokeWidth="3"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: active || reduce ? 1 : 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
