"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { proofs, toolchain, type Tool } from "@/content/stack";

export function ToolchainCard() {
  const [active, setActive] = useState<Tool | null>(null);

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-5 sm:p-6">
      {/* Dotted grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1.2px,transparent_1.2px)] [background-size:18px_18px]"
      />
      <div className="relative">
        <h3 className="text-[19px] font-semibold tracking-tight">Where I used it</h3>
        <p className="mt-0.5 text-[13.5px] text-muted">Hover or tap a tool to see the work behind it.</p>
      </div>

      <ol className="relative mt-5 flex flex-1 flex-col">
        {toolchain.map((stage, si) => (
          <li key={stage.stage} className={`flex flex-col ${si < toolchain.length - 1 ? "flex-1" : ""}`}>
            <div className="flex items-start gap-3">
              <span className="w-[86px] shrink-0 pt-1.5 text-[12px] font-medium text-muted">{stage.stage}</span>
              <div className="flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => {
                  const on = active?.name === tool.name;
                  const dim = active && !on;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onMouseEnter={() => setActive(tool)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(tool)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(on ? null : tool)}
                      aria-pressed={on}
                      className={`rounded-lg border px-2.5 py-1 text-[13px] font-medium transition-all duration-200 ${
                        on
                          ? "border-accent bg-accent text-white"
                          : "border-line bg-card-2 text-fg hover:border-accent/50"
                      } ${dim ? "opacity-45" : ""}`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            </div>
            {si < toolchain.length - 1 && (
              <div className="flex min-h-5 flex-1 items-center pl-[34px]">
                <CaretDown weight="bold" aria-hidden className="size-3 text-muted/60" />
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="relative mt-5 border-t border-line pt-4" aria-live="polite">
        <p className="mb-2 text-[12px] text-muted">
          {active ? `${active.name} was used in` : "Projects"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {proofs.map((p) => {
            const lit = active?.used.includes(p.id);
            return (
              <span
                key={p.id}
                className={`rounded-full px-2.5 py-1 text-[12px] transition-all duration-200 ${
                  lit
                    ? "bg-accent/15 font-medium text-accent-text ring-1 ring-accent/40"
                    : active
                      ? "text-muted/50"
                      : "bg-card-2 text-muted"
                }`}
              >
                {p.label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
