"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Briefcase, DownloadSimple } from "@phosphor-icons/react";
import { site } from "@/content/site";
import { ChartSticker, PhotoSticker, SqlKeycap } from "@/components/stickers";
import { TerminalCard } from "@/components/terminal-card";

const EASE = [0.16, 1, 0.3, 1] as const;

// Word-by-word blur-in, so the headline reads in order.
function BlurWords({ text, start, className = "" }: { text: string; start: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduce ? false : { opacity: 0, filter: "blur(14px)", y: 14 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.7, delay: start + i * 0.08, ease: EASE }}
          className={`inline-block whitespace-pre ${className}`}
        >
          {i < text.split(" ").length - 1 ? `${word} ` : word}
        </motion.span>
      ))}
    </>
  );
}

function FadeUp({ delay, children, className = "" }: { delay: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col items-center px-4 pb-16 pt-28 text-center sm:pt-32"
    >
      <FadeUp delay={0.05}>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] text-muted">
          <Briefcase weight="bold" className="size-3.5 text-accent-text" />
          <span>
            Now: <span className="text-fg">{site.current}</span>
          </span>
        </p>
      </FadeUp>

      <h1 className="mt-7 text-[clamp(2.15rem,8.2vw,5.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] sm:max-w-none">
        <span className="block">
          <BlurWords text="Messy data in," start={0.15} />
          <SqlKeycap />
        </span>
        <span className="block">
          <PhotoSticker />
          <BlurWords text="clean answers out." start={0.4} className="text-dim" />
          <span className="hidden sm:inline">
            <ChartSticker />
          </span>
        </span>
      </h1>

      <FadeUp delay={0.75} className="mt-6 max-w-[38ch]">
        <p className="text-[17px] leading-relaxed text-muted sm:text-lg">
          {site.role} in {site.location}. I build the warehouses, pipelines and dashboards teams actually trust.
        </p>
      </FadeUp>

      <FadeUp delay={0.9} className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#work"
          className="group inline-flex items-center gap-3 rounded-full bg-fg py-1.5 pl-5 pr-1.5 text-[15px] font-medium text-bg transition-transform active:scale-[0.98]"
        >
          View work
          <span className="grid size-8 place-items-center rounded-full bg-bg text-fg transition-transform group-hover:translate-x-0.5">
            <ArrowRight weight="bold" className="size-4" />
          </span>
        </a>
        {site.showResume && (
          <a
            href={site.resume}
            download="Anandan_Rajendran_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-[15px] font-medium text-fg transition-colors hover:bg-card-2 active:scale-[0.98]"
          >
            Résumé
            <DownloadSimple weight="bold" className="size-4" />
          </a>
        )}
      </FadeUp>

      <div className="mt-16 flex w-full justify-center sm:mt-20">
        <TerminalCard />
      </div>
    </section>
  );
}
