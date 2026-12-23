"use client";

import { motion, useReducedMotion } from "motion/react";

// Section heading that un-blurs word by word as it scrolls into view.
export function BlurHeading({
  text,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={`text-[clamp(2.1rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={reduce ? false : { opacity: 0, filter: "blur(14px)", y: 12 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block whitespace-pre"
        >
          {i < words.length - 1 ? `${word} ` : word}
        </motion.span>
      ))}
    </Tag>
  );
}
