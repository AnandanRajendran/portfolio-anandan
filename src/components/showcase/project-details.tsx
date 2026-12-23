import Link from "next/link";
import { ArrowRight, ArrowUpRight, LockSimple } from "@phosphor-icons/react";
import type { Project } from "@/content/projects";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-[13px] text-accent-text">{project.role}</p>
        <h3 className="mt-1 text-[22px] font-semibold leading-tight tracking-tight">{project.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.problem}</p>
      </div>
      <ul className="flex flex-col gap-2">
        {project.facts.map((f) => (
          <li key={f} className="flex gap-2.5 text-[14px] leading-snug text-fg">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="rounded-md border border-line bg-card-2 px-2 py-1 font-mono text-[12px] text-muted">
            {s}
          </span>
        ))}
      </div>
      {project.caseStudy && (
        <Link
          href={project.caseStudy}
          className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-accent-text underline-offset-4 hover:underline"
        >
          Read the case study
          <ArrowRight weight="bold" className="size-3.5" />
        </Link>
      )}
      {project.link ? (
        <a
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-fg underline-offset-4 hover:underline"
        >
          {project.link.label}
          <ArrowUpRight weight="bold" className="size-3.5" />
        </a>
      ) : project.note ? (
        <p className="inline-flex items-center gap-1.5 text-[13px] text-muted">
          <LockSimple weight="bold" className="size-3.5" />
          {project.note}
        </p>
      ) : null}
    </div>
  );
}
