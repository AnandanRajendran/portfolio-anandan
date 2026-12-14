"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle, CircleNotch } from "@phosphor-icons/react";
import { SampleBadge } from "@/components/showcase/scaled-canvas";

// Airflow-style run of the pipeline's tasks. Task names describe the real steps; rows are sample data.
const TASKS = [
  { id: "scrape_sources", tool: "Python" },
  { id: "ocr_pages", tool: "OCR" },
  { id: "parse_tables", tool: "pdfplumber" },
  { id: "stage_raw_s3", tool: "AWS S3" },
  { id: "load_snowflake", tool: "Snowflake" },
  { id: "dbt_build", tool: "dbt" },
  { id: "refresh_report", tool: "Power BI" },
];

// Malayalam headers: name, amount, date.
const SOURCE_ROWS = [
  ["അനിൽ കുമാർ", "12,450", "03-02"],
  ["സുമ രാജൻ", "8,900", "03-02"],
  ["ബിജു തോമസ്", "15,200", "04-02"],
];
const OUT_ROWS = [
  ["Anil Kumar", "12450.00", "2025-02-03"],
  ["Suma Rajan", "8900.00", "2025-02-03"],
  ["Biju Thomas", "15200.00", "2025-02-04"],
];

export function PdfScreen({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(TASKS.length);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setTimeout(() => setDone((d) => (d >= TASKS.length ? 0 : d + 1)), done >= TASKS.length ? 2400 : 650);
    return () => clearTimeout(id);
  }, [active, reduce, done]);

  const shown = reduce ? TASKS.length : done;

  return (
    <div className="flex h-full w-full flex-col gap-4 bg-[#f7f8fa] p-6 font-sans text-[#1c1f26]">
      <header className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[12px] text-black/45">airflow · DAG</p>
          <h3 className="text-[22px] font-semibold tracking-tight">regional_pdf_ingest</h3>
        </div>
        <SampleBadge />
      </header>

      <div className="grid grid-cols-7 gap-2">
        {TASKS.map((t, i) => {
          const state = i < shown ? "done" : i === shown ? "running" : "queued";
          return (
            <div
              key={t.id}
              className={`rounded-lg border px-2.5 py-2.5 transition-colors duration-300 ${
                state === "done"
                  ? "border-[#1a7f4b]/30 bg-[#e8f5ee]"
                  : state === "running"
                    ? "border-[#0b66ff]/40 bg-[#eaf1ff]"
                    : "border-black/[0.07] bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] text-black/45">{t.tool}</span>
                {state === "done" && <CheckCircle weight="fill" className="size-3.5 text-[#1a7f4b]" />}
                {state === "running" && <CircleNotch weight="bold" className="size-3.5 animate-spin text-[#0b66ff]" />}
              </div>
              <p className="mt-1 truncate font-mono text-[11px] font-medium">{t.id}</p>
            </div>
          );
        })}
      </div>

      <div className="grid flex-1 grid-cols-[1fr_auto_1.2fr] items-center gap-4">
        <div className="relative h-full rounded-xl border border-black/[0.07] bg-white p-4 shadow-sm">
          <p className="text-[11.5px] text-black/45">scan_0214.pdf · page 3</p>
          <div className="mt-3 rounded-md border border-dashed border-black/15 p-3">
            <div className="grid grid-cols-[1.6fr_1fr_0.8fr] gap-2 border-b border-black/10 pb-2 text-[13px] font-medium">
              <span>പേര്</span>
              <span>തുക</span>
              <span>തീയതി</span>
            </div>
            {SOURCE_ROWS.map((r) => (
              <div key={r[0]} className="grid grid-cols-[1.6fr_1fr_0.8fr] gap-2 py-1.5 text-[13px] text-black/70 [filter:blur(0.3px)]">
                {r.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 h-2 w-3/4 rounded bg-black/[0.06]" />
          <div className="mt-2 h-2 w-1/2 rounded bg-black/[0.06]" />
        </div>

        <ArrowRight weight="bold" className="size-6 text-[#0b66ff]" />

        <div className="h-full overflow-hidden rounded-xl border border-black/[0.07] bg-white">
          <div className="border-b border-black/[0.07] px-4 py-2.5 font-mono text-[11.5px] text-black/50">
            ANALYTICS.MARTS.FCT_PAYMENTS
          </div>
          <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 border-b border-black/[0.07] px-4 py-2 font-mono text-[11px] text-black/45">
            <span>payee_name</span>
            <span className="text-right">amount_inr</span>
            <span className="text-right">paid_on</span>
          </div>
          {OUT_ROWS.map((r, i) => (
            <div
              key={r[0]}
              className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-4 py-2 font-mono text-[12.5px] tabular-nums transition-opacity duration-500"
              style={{ opacity: shown >= 5 + Math.min(i, 1) ? 1 : 0.15 }}
            >
              <span>{r[0]}</span>
              <span className="text-right">{r[1]}</span>
              <span className="text-right text-black/60">{r[2]}</span>
            </div>
          ))}
          <div className="mx-4 mt-3 flex items-center gap-2 rounded-lg bg-[#e8f5ee] px-3 py-2 text-[12px] text-[#1a7f4b]" style={{ opacity: shown >= 6 ? 1 : 0.2 }}>
            <CheckCircle weight="fill" className="size-4" />
            dbt tests: not_null, unique, relationships passed
          </div>
        </div>
      </div>
    </div>
  );
}
