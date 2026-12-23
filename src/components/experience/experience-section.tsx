"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, GraduationCap } from "@phosphor-icons/react";
import { BlurHeading } from "@/components/blur-heading";
import { education, roles } from "@/content/experience";

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  // Progress line fills as the list passes through the middle of the screen.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] });

  return (
    <section id="experience" aria-labelledby="experience-heading" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-8 sm:py-32">
      {/* lg: sticky heading on the left, roles on the right. Below lg: one column, heading on top. */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div id="experience-heading" className="lg:sticky lg:top-32 lg:self-start">
          <BlurHeading text="Where I've worked." />
        </div>

        <div>
          <ol ref={listRef} className="relative flex flex-col gap-14">
            {/* Track and progress fill */}
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
            <motion.span
              aria-hidden
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent"
            />

            {roles.map((r) => (
              <motion.li
                key={`${r.org}-${r.title}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-10"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-1 size-[15px] rounded-full border-2 border-accent ${
                    r.current ? "bg-accent" : "bg-bg"
                  }`}
                />
                <p className="font-mono text-[13px] text-muted">{r.dates}</p>
                <h3 className="mt-1.5 text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold tracking-tight">{r.org}</h3>
                <p className="mt-0.5 text-[15px] text-muted">{r.title}</p>
                <div className="mt-4 flex max-w-[58ch] flex-col gap-2 text-[15.5px] leading-relaxed">
                  {r.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {r.stack.map((s) => (
                    <span key={s} className="rounded-lg border border-line bg-card-2 px-2.5 py-1 text-[12.5px] font-medium">
                      {s}
                    </span>
                  ))}
                  {r.link && (
                    <a
                      href={r.link.href}
                      {...(r.link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="ml-2 inline-flex items-center gap-1 text-[14px] font-medium text-accent-text hover:underline hover:underline-offset-4"
                    >
                      {r.link.label}
                      {r.link.external ? (
                        <ArrowUpRight weight="bold" className="size-3.5" />
                      ) : (
                        <ArrowRight weight="bold" className="size-3.5" />
                      )}
                    </a>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="mt-16 rounded-3xl border border-line bg-card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <GraduationCap weight="duotone" className="size-5 text-accent-text" />
              <h3 className="text-[17px] font-semibold tracking-tight">Education</h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {education.map((e) => (
                <li key={e.degree}>
                  <span className="block text-[15px] font-medium">{e.degree}</span>
                  <span className="text-[13px] text-muted">
                    {e.school}, {e.dates}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
