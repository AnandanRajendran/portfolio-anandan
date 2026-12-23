"use client";

import { useState } from "react";
import Image from "next/image";
import { stages } from "@/content/tradeflow";

// Click through the four recorded dashboard states. All images stay mounted once seen, so switching never flashes.
export function RecoveryTest() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);

  const show = (i: number) => {
    setActive(i);
    setSeen((prev) => (prev.includes(i) ? prev : [...prev, i]));
  };

  return (
    // lg: steps left, dashboard right. Below lg: dashboard on top, so a tap on a step changes something in view.
    <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
      <ol className="flex flex-col gap-2">
        {stages.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.title}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => show(i)}
                className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                  on ? "border-accent bg-card" : "border-line hover:bg-card"
                }`}
              >
                <span className="block text-[16px] font-medium">{s.title}</span>
                <span className="mt-1.5 flex gap-5 text-[13.5px] text-muted">
                  <span>
                    Stored <span className="font-mono tabular-nums text-fg">{s.stored}</span>
                  </span>
                  <span>
                    Lag{" "}
                    <span className={`font-mono tabular-nums ${s.lag === "0" ? "text-fg" : "font-semibold text-accent-text"}`}>
                      {s.lag}
                    </span>
                  </span>
                </span>
                {on && <span className="mt-2.5 block text-[14.5px] leading-relaxed text-muted">{s.text}</span>}
              </button>
            </li>
          );
        })}
      </ol>

      <figure className="order-first lg:order-none">
        <div className="relative aspect-[732/836] overflow-hidden rounded-3xl border border-line bg-[#e8edf6] sm:aspect-[1440/884]">
          {stages.map((s, i) => {
            if (!seen.includes(i)) return null;
            const cls = `object-cover object-top transition-opacity duration-300 motion-reduce:transition-none ${
              i === active ? "opacity-100" : "opacity-0"
            }`;
            const alt = `TradeFlow dashboard, ${s.title.toLowerCase()}: ${s.stored} trades stored, consumer lag ${s.lag}`;
            return (
              <div key={s.title} aria-hidden={i !== active}>
                <Image src={`/images/tradeflow/stage-${i + 1}-small.webp`} alt={alt} fill sizes="100vw" className={`${cls} sm:hidden`} />
                <Image
                  src={`/images/tradeflow/stage-${i + 1}.webp`}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 840px, 100vw"
                  className={`${cls} hidden sm:block`}
                />
              </div>
            );
          })}
        </div>
        <figcaption className="mt-3 text-[13.5px] text-muted">
          Real dashboard, synthetic trades. The demo uses a generated feed so the test can be repeated exactly.
        </figcaption>
      </figure>
    </div>
  );
}
