"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Funnel, Sparkle } from "@phosphor-icons/react";
import { SampleBadge } from "@/components/showcase/scaled-canvas";

// Fictional sample headlines. Hype items get filtered; the rest land in the sheet.
type Item = { title: string; hype: boolean; category?: string; sentiment?: "Positive" | "Neutral" | "Negative" };

const FEED: Item[] = [
  { title: "Kochi startup raises seed round for warehouse tooling", hype: false, category: "Funding", sentiment: "Positive" },
  { title: "This AI will change everything you know, forever", hype: true },
  { title: "Open-source vector DB adds hybrid search", hype: false, category: "Product", sentiment: "Neutral" },
  { title: "The one agent that makes every job obsolete", hype: true },
  { title: "Inference startup cuts 20% of staff after missed targets", hype: false, category: "Business", sentiment: "Negative" },
  { title: "Revolutionary. Game-changing. Must-see launch", hype: true },
  { title: "Robotics lab publishes grasping benchmark", hype: false, category: "Research", sentiment: "Neutral" },
];

const TONE: Record<string, string> = {
  Positive: "bg-[#e8f5ee] text-[#1a7f4b]",
  Neutral: "bg-black/[0.05] text-black/60",
  Negative: "bg-[#eaf1ff] text-[#0b57e0]",
};

export function NewsScreen({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(FEED.length);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setTimeout(() => setStep((s) => (s >= FEED.length ? 0 : s + 1)), step >= FEED.length ? 2600 : 900);
    return () => clearTimeout(id);
  }, [active, reduce, step]);

  const shown = reduce ? FEED.length : step;
  const processed = FEED.slice(0, shown);
  const kept = processed.filter((i) => !i.hype);
  const filtered = processed.length - kept.length;

  return (
    <div className="flex h-full w-full flex-col gap-4 bg-[#f7f8fa] p-6 font-sans text-[#1c1f26]">
      <header className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[12px] text-black/45">n8n · workflow</p>
          <h3 className="text-[22px] font-semibold tracking-tight">AI news analyst</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-md bg-black/[0.05] px-2 py-1 text-[11.5px] text-black/60">
            <Funnel weight="bold" className="size-3.5" />
            {filtered} hype filtered
          </span>
          <SampleBadge />
        </div>
      </header>

      <div className="grid flex-1 grid-cols-[0.9fr_1.3fr] gap-4">
        <div className="flex flex-col rounded-xl border border-black/[0.07] bg-white p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-medium">
            <Sparkle weight="fill" className="size-3.5 text-[#0b66ff]" />
            Gemini review
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {FEED.map((item, i) => {
              const seen = i < shown;
              return (
                <div
                  key={item.title}
                  className={`rounded-lg border px-3 py-2 text-[12px] leading-snug transition-all duration-500 ${
                    !seen
                      ? "border-black/[0.06] text-black/35"
                      : item.hype
                        ? "border-black/[0.06] text-black/35 line-through"
                        : "border-[#0b66ff]/25 bg-[#eaf1ff]/60 text-black/80"
                  }`}
                >
                  {item.title}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-xl border border-black/[0.07] bg-white">
          <div className="flex items-center gap-2 border-b border-black/[0.07] px-4 py-2.5">
            <span className="size-3 rounded-sm bg-[#1a7f4b]" />
            <span className="text-[12px] font-medium">ai_news_insights</span>
          </div>
          <div className="grid grid-cols-[1fr_84px_84px] gap-2 border-b border-black/[0.07] bg-black/[0.02] px-4 py-2 text-[11px] font-medium text-black/50">
            <span>Headline</span>
            <span>Category</span>
            <span>Sentiment</span>
          </div>
          <div className="flex-1">
            <AnimatePresence initial={false}>
              {kept.map((item) => (
                <motion.div
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-[1fr_84px_84px] items-center gap-2 border-b border-black/[0.05] px-4 py-2.5 text-[12px]"
                >
                  <span className="truncate">{item.title}</span>
                  <span className="text-black/60">{item.category}</span>
                  <span className={`w-fit rounded px-1.5 py-0.5 text-[11px] font-medium ${TONE[item.sentiment!]}`}>{item.sentiment}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
