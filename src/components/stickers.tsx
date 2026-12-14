"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChartLineUp } from "@phosphor-icons/react";

type StickerProps = {
  rotate: number;
  delay: number;
  className?: string;
  children: React.ReactNode;
  label: string;
};

// Inline "sticker" that drops into the headline with a spring and a tilt.
// Sized in em so it scales with the headline font size.
function Sticker({ rotate, delay, className = "", children, label }: StickerProps) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      role="img"
      aria-label={label}
      initial={reduce ? false : { opacity: 0, y: -40, scale: 0.4, rotate: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate }}
      whileHover={reduce ? undefined : { rotate: 0, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay }}
      className={`relative mx-[0.12em] inline-grid shrink-0 place-items-center align-middle ${className}`}
    >
      {children}
    </motion.span>
  );
}

export function SqlKeycap({ delay = 0.55 }: { delay?: number }) {
  return (
    <Sticker rotate={7} delay={delay} label="SQL keycap">
      {/* Outer span is sized in headline em; label font is set on the inner span only. */}
      <span className="grid h-[0.8em] w-[1.15em] place-items-center rounded-[0.18em] border border-black/10 bg-gradient-to-b from-[#ffffff] to-[#d9d9df] pb-[0.04em] shadow-[0_0.07em_0_#a3a3ad,0_0.2em_0.4em_-0.1em_rgb(0_0_0/0.5)]">
        <span className="font-mono text-[0.3em] font-semibold tracking-tight text-[#3a3a42]">SQL</span>
      </span>
    </Sticker>
  );
}

export function PhotoSticker({ delay = 0.7 }: { delay?: number }) {
  return (
    <Sticker rotate={-8} delay={delay} label="Photo of Anandan">
      <span className="relative block size-[0.86em] overflow-hidden rounded-[0.2em] border-[0.05em] border-white bg-[#2a2a2e] shadow-[0_0.2em_0.4em_-0.1em_rgb(0_0_0/0.5)]">
        <Image
          src="/images/anandan-sticker.png"
          alt=""
          fill
          sizes="120px"
          preload
          className="object-cover object-top grayscale"
        />
      </span>
    </Sticker>
  );
}

export function ChartSticker({ delay = 0.85, className }: { delay?: number; className?: string }) {
  return (
    <Sticker rotate={9} delay={delay} label="Chart icon" className={className}>
      <span className="grid size-[0.74em] place-items-center rounded-[0.2em] border border-white/25 bg-gradient-to-b from-[#3b86ff] to-[#0b57e0] text-white shadow-[0_0.06em_0_#0a47b5,0_0.2em_0.4em_-0.1em_rgb(11_102_255/0.55)]">
        <ChartLineUp weight="bold" className="size-[0.5em]" />
      </span>
    </Sticker>
  );
}
