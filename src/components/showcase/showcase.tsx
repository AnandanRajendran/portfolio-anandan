"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { projects, type Project, type ProjectId } from "@/content/projects";
import { BlurHeading } from "@/components/blur-heading";
import { LaptopFrame } from "@/components/showcase/laptop-frame";
import { ProjectDetails } from "@/components/showcase/project-details";
import { ScaledCanvas } from "@/components/showcase/scaled-canvas";
import { WarehouseScreen } from "@/components/showcase/screens/warehouse-screen";
import { TradeflowScreen } from "@/components/showcase/screens/tradeflow-screen";
import { PdfScreen } from "@/components/showcase/screens/pdf-screen";
import { NewsScreen } from "@/components/showcase/screens/news-screen";

const N = projects.length;

function Screen({ id, active }: { id: ProjectId; active: boolean }) {
  switch (id) {
    case "warehouse":
      return <WarehouseScreen active={active} />;
    case "tradeflow":
      return <TradeflowScreen active={active} />;
    case "pdf":
      return <PdfScreen active={active} />;
    case "news":
      return <NewsScreen active={active} />;
  }
}

// Big overlay line: fades in at the start of its project's scroll segment, then clears
// so the screen underneath can be read.
function Overlay({ progress, index, text }: { progress: MotionValue<number>; index: number; text: string }) {
  const s = index / N;
  const seg = 1 / N;
  const opacity = useTransform(progress, [s, s + seg * 0.12, s + seg * 0.45, s + seg * 0.62], [index === 0 ? 1 : 0, 1, 1, 0]);
  const scrim = useTransform(opacity, (o) => o * 0.72);
  const y = useTransform(progress, [s, s + seg * 0.62], [16, -16]);
  return (
    <>
      <motion.div style={{ opacity: scrim }} className="pointer-events-none absolute inset-0 bg-black" />
      <motion.p
        style={{ opacity, y }}
        className="pointer-events-none absolute inset-0 grid place-items-center px-[8%] text-center text-[clamp(2rem,4.4vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white"
      >
        {text}
      </motion.p>
    </>
  );
}

function PinnedShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIndex(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });

  const jumpTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * (i / N) + 8, behavior: "smooth" });
  };

  return (
    <div ref={ref} className="relative" style={{ height: `${N * 110}vh` }}>
      <div className="sticky top-0 flex h-[100dvh] items-center pt-16">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-[minmax(0,1fr)_320px] items-center gap-10 px-8">
          <div className="mx-auto w-full" style={{ maxWidth: "calc((100dvh - 190px) * 1.6)" }}>
            <LaptopFrame>
              <div className="relative">
                {projects.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={false}
                    animate={{ opacity: i === index ? 1 : 0 }}
                    transition={{ duration: 0.45 }}
                    className={i === 0 ? "relative" : "absolute inset-0"}
                    aria-hidden={i !== index}
                  >
                    <ScaledCanvas>
                      <Screen id={p.id} active={i === index} />
                    </ScaledCanvas>
                  </motion.div>
                ))}
                {projects.map((p, i) => (
                  <Overlay key={p.id} progress={scrollYProgress} index={i} text={p.overlay} />
                ))}

                <div className="absolute inset-x-0 bottom-[3%] flex justify-center">
                  <div role="tablist" aria-label="Projects" className="flex gap-1 rounded-2xl border border-white/15 bg-black/55 p-1 backdrop-blur-xl">
                    {projects.map((p, i) => (
                      <button
                        key={p.id}
                        role="tab"
                        aria-selected={i === index}
                        onClick={() => jumpTo(i)}
                        className={`rounded-xl px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                          i === index ? "bg-white text-[#111114]" : "text-white/70 hover:text-white"
                        }`}
                      >
                        {p.tab}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </LaptopFrame>
          </div>

          <div className="relative min-h-[380px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={projects[index].id}
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-line bg-card p-6 shadow-[var(--shadow)]"
              >
                <ProjectDetails project={projects[index]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedItem({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-3xl border border-line bg-card shadow-[var(--shadow)]"
    >
      <div className="border-b border-line">
        <ScaledCanvas>
          <Screen id={project.id} active={inView} />
        </ScaledCanvas>
      </div>
      <div className="p-5 sm:p-7">
        <p className="mb-4 text-[26px] font-semibold leading-tight tracking-[-0.03em] sm:text-[32px]">{project.overlay}</p>
        <ProjectDetails project={project} />
      </div>
    </motion.article>
  );
}

export function Showcase() {
  const reduce = useReducedMotion();
  return (
    <section id="work" aria-labelledby="work-heading" className="relative scroll-mt-0 pt-24 sm:pt-32">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <div id="work-heading">
          <BlurHeading text="Pipelines I've shipped." />
        </div>
        <p className="mx-auto mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">
          Four projects, from a hospital group&apos;s warehouse to a live market feed.
        </p>
      </div>

      <div className={reduce ? "hidden" : "hidden lg:block"}>
        <PinnedShowcase />
      </div>

      <div className={`mx-auto mt-14 flex max-w-3xl flex-col gap-8 px-4 pb-24 ${reduce ? "" : "lg:hidden"}`}>
        {projects.map((p) => (
          <StackedItem key={p.id} project={p} />
        ))}
      </div>
    </section>
  );
}
