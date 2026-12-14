"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play } from "@phosphor-icons/react";
import { sqlDemos } from "@/content/sql-demos";

const KEYWORDS = /\b(SELECT|FROM|WHERE|ORDER BY|GROUP BY|PARTITION BY|OVER|AS|WITH|WINDOW|ROWS BETWEEN|UNBOUNDED|PRECEDING|FOLLOWING|AND|LIMIT|ROUND|LAG|SUM|MIN|MAX|FIRST_VALUE|LAST_VALUE|ROW_NUMBER|substr)\b/g;

// Light syntax colouring: keywords in accent, everything else plain. Returns React nodes, no innerHTML.
function highlight(line: string) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(KEYWORDS)) {
    if (m.index! > last) parts.push(line.slice(last, m.index));
    parts.push(
      <span key={m.index} className="text-[#7cb0ff]">
        {m[0]}
      </span>,
    );
    last = m.index! + m[0].length;
  }
  parts.push(line.slice(last));
  return parts;
}

export function SqlCard() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [ran, setRan] = useState<number | null>(null);
  const demo = sqlDemos[tab];
  const showResult = ran === tab;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e0f13] text-[#e8e9ee]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5 sm:px-6">
        <div>
          <h3 className="text-[19px] font-semibold tracking-tight text-white">SQL you can run</h3>
          <p className="mt-0.5 text-[13.5px] text-white/55">{demo.note}</p>
        </div>
        <div role="tablist" aria-label="SQL examples" className="flex gap-1 rounded-xl bg-white/[0.06] p-1">
          {sqlDemos.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                i === tab ? "bg-white text-[#111114]" : "text-white/65 hover:text-white"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-white/[0.07]">
        <div className="relative border-b border-white/[0.07]">
          <pre className="overflow-x-auto py-4 pl-5 pr-24 font-mono text-[12px] leading-[1.7] sm:pl-6">
            <code>
              {demo.sql.split("\n").map((line, i) => (
                <div key={i} className="whitespace-pre">
                  <span className="mr-3 inline-block w-4 select-none text-right text-white/25">{i + 1}</span>
                  {highlight(line)}
                </div>
              ))}
            </code>
          </pre>
          <button
            onClick={() => setRan(tab)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-white transition-transform hover:brightness-110 active:scale-[0.97]"
          >
            <Play weight="fill" className="size-3.5" />
            Run
          </button>
        </div>

        <div className="min-h-[230px] flex-1 overflow-x-auto px-5 py-4 sm:px-6">
          <AnimatePresence mode="wait">
            {showResult ? (
              <motion.div key={`r-${tab}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="mb-2 font-mono text-[11.5px] text-white/45">
                  {demo.rows.length} rows · SQLite
                </p>
                <table className="w-full font-mono text-[12px] tabular-nums">
                  <thead>
                    <tr className="text-left text-white/45">
                      {demo.columns.map((c) => (
                        <th key={c} className="pb-1.5 pr-3 font-normal">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {demo.rows.map((r, i) => (
                      <motion.tr
                        key={i}
                        initial={reduce ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.25 }}
                        className="border-t border-white/[0.06]"
                      >
                        {r.map((v, j) => (
                          <td key={j} className={`py-1.5 pr-3 ${v === "NULL" ? "text-white/35" : ""}`}>
                            {String(v)}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            ) : (
              <motion.p
                key={`e-${tab}`}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid h-full place-items-center text-center text-[13px] text-white/45"
              >
                Press Run to see the result.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
