"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

// Decorative run of a typical pipeline. Illustrative only: no metrics.
const LINES: Line[] = [
  { kind: "cmd", text: "airflow dags trigger warehouse_daily" },
  { kind: "out", text: "Triggered warehouse_daily" },
  { kind: "cmd", text: "dbt build --select marts" },
  { kind: "out", text: "Running models and tests" },
  { kind: "ok", text: "Completed successfully" },
];

const STEP_MS = 900;
const HOLD_MS = 3200;

export function TerminalCard() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const shown = reduce ? LINES.length : step;

  useEffect(() => {
    if (reduce) return;
    const done = shown >= LINES.length;
    const id = setTimeout(() => setStep(done ? 0 : shown + 1), done ? HOLD_MS : shown === 0 ? 1400 : STEP_MS);
    return () => clearTimeout(id);
  }, [shown, reduce]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md rounded-2xl border border-line bg-card text-left shadow-[var(--shadow)]"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[12px] text-muted">pipeline</span>
      </div>
      <div
        className="min-h-[148px] space-y-1.5 px-4 py-4 font-mono text-[13px] leading-relaxed"
        aria-label="Example pipeline run: Airflow triggers the warehouse load, then dbt builds and tests the marts."
        role="img"
      >
        {LINES.slice(0, shown).map((line, i) => (
          <motion.div
            key={`${i}-${line.text}`}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2"
          >
            {line.kind === "cmd" && (
              <>
                <span className="text-accent-text">$</span>
                <span className="text-fg">{line.text}</span>
              </>
            )}
            {line.kind === "out" && <span className="pl-4 text-muted">{line.text}</span>}
            {line.kind === "ok" && (
              <span className="flex items-center gap-1.5 pl-4 text-fg">
                <CheckCircle weight="fill" className="size-4 text-accent" />
                {line.text}
              </span>
            )}
          </motion.div>
        ))}
        {shown < LINES.length && (
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-fg/70" aria-hidden />
        )}
      </div>
    </motion.div>
  );
}
