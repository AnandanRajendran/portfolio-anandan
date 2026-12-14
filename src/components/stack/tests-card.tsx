"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { CheckCircle, Circle } from "@phosphor-icons/react";

// Sample dbt test run. Model names are illustrative; the test types come from the resume
// (unique, not_null, relationships, custom generic tests) and the warehouse reconciliation checks.
const TESTS = [
  { type: "unique", target: "stg_trades.trade_id" },
  { type: "not_null", target: "stg_trades.price" },
  { type: "positive_size", target: "stg_trades.size (custom)" },
  { type: "relationships", target: "fct_payments.payee_id" },
  { type: "reconcile", target: "warehouse vs source totals" },
];

export function TestsCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const passed = reduce ? TESTS.length : step;

  useEffect(() => {
    if (reduce || !inView) return;
    const done = step >= TESTS.length;
    const id = setTimeout(() => setStep(done ? 0 : step + 1), done ? 3000 : 550);
    return () => clearTimeout(id);
  }, [inView, reduce, step]);

  return (
    <div ref={ref} className="flex h-full flex-col rounded-3xl border border-accent/20 bg-accent/[0.07] p-5 sm:p-6">
      <h3 className="text-[19px] font-semibold tracking-tight">Tests before dashboards</h3>
      <p className="mt-0.5 text-[13.5px] text-muted">Every model is tested before anyone sees a chart.</p>
      <ul className="mt-4 flex flex-1 flex-col gap-1.5 font-mono text-[12.5px]">
        {TESTS.map((t, i) => {
          const ok = i < passed;
          return (
            <li key={t.type} className="flex items-center gap-2">
              {ok ? (
                <CheckCircle weight="fill" className="size-4 shrink-0 text-accent" />
              ) : (
                <Circle weight="bold" className="size-4 shrink-0 text-muted/50" />
              )}
              <span className={ok ? "text-fg" : "text-muted"}>{t.type}</span>
              <span className="truncate text-muted">{t.target}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 font-mono text-[12px] text-muted">
        {passed} of {TESTS.length} passed · sample run
      </p>
    </div>
  );
}
