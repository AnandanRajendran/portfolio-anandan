"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "@phosphor-icons/react";
import { navLinks, site } from "@/content/site";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label="Toggle light and dark theme"
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-card-2 hover:text-fg active:scale-95"
    >
      {/* Icon swaps via the .dark class, so no hydration mismatch. */}
      <Sun size={18} weight="bold" className="hidden dark:block" />
      <Moon size={18} weight="bold" className="dark:hidden" />
    </button>
  );
}

export function Nav() {
  const reduce = useReducedMotion();

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-40 flex justify-center px-4"
    >
      <nav
        aria-label="Primary"
        className="flex h-14 w-full max-w-3xl items-center gap-1 rounded-2xl border border-line bg-card/75 py-2 pl-2 pr-2 shadow-[var(--shadow)] backdrop-blur-xl"
      >
        <Link
          href="/#top"
          aria-label={`${site.name}, home`}
          className="grid size-10 place-items-center rounded-xl bg-fg font-mono text-[13px] font-semibold tracking-tight text-bg"
        >
          {site.initials}
        </Link>

        <ul className="ml-3 hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-[15px] text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={`mailto:${site.email}`}
            className="rounded-xl bg-accent px-4 py-2.5 text-[15px] font-medium text-white transition-transform hover:brightness-110 active:scale-[0.98]"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
