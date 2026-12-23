import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CaretDown, CaretRight, GithubLogo } from "@phosphor-icons/react/ssr";
import { BlurHeading } from "@/components/blur-heading";
import { RecoveryTest } from "@/components/case-study/recovery-test";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { decisions, limits, pipeline, repo, results } from "@/content/tradeflow";

const title = "TradeFlow case study - Anandan Rajendran";
const description =
  "How a Coinbase, Kafka and PostgreSQL pipeline recovers from a stopped consumer without losing or duplicating trades.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "article", siteName: "Anandan Rajendran", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

const wrap = "mx-auto w-full max-w-[1240px] px-4 sm:px-8";
const heading = "text-[clamp(1.9rem,4.2vw,3rem)]!";

const KEYWORDS = /\b(def|if|is|None|with|False|INSERT INTO|VALUES|ON CONFLICT|DO NOTHING|DELETE FROM|WHERE)\b/g;

function Code({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] sm:p-6">
      <code>
        {code.split(KEYWORDS).map((part, i) =>
          i % 2 ? (
            <span key={i} className="text-[#7cb0ff]">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </code>
    </pre>
  );
}

function GithubButton() {
  return (
    <a
      href={repo}
      target="_blank"
      rel="noreferrer"
      className="inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-3 text-[15px] font-medium text-bg transition-transform active:scale-[0.98]"
    >
      <GithubLogo weight="bold" className="size-4" />
      View on GitHub
    </a>
  );
}

export default function TradeflowPage() {
  return (
    <>
      <Nav />
      <main className="flex-1 pb-20">
        <header className={`${wrap} pt-28 sm:pt-32`}>
          <Link href="/#work" className="inline-flex items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg">
            <ArrowLeft weight="bold" className="size-3.5" />
            All projects
          </Link>
          <div className="mt-6 max-w-[640px]">
            <BlurHeading as="h1" text="Stop the consumer. Lose nothing." />
          </div>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-muted sm:text-lg">
            TradeFlow streams Bitcoin trades from Coinbase into PostgreSQL. I built it to survive a stopped consumer, a crash or
            a full replay.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <GithubButton />
            <p className="font-mono text-[13px] text-muted">Python, Kafka, PostgreSQL, Streamlit</p>
          </div>
        </header>

        <section className={`${wrap} pt-20 sm:pt-28`}>
          <BlurHeading className={heading} text="The recovery test" />
          <p className="mt-4 max-w-[58ch] text-[16px] leading-relaxed text-muted">
            I send 1,000 trades and stop the consumer after the first 100. Lag is how many records Kafka is still holding for it.
          </p>
          <RecoveryTest />
        </section>

        <section className={`${wrap} pt-24 sm:pt-32`}>
          <BlurHeading className={heading} text="How it fits together" />
          {/* lg: one row. Below lg: a vertical list. */}
          <ol className="mt-10 grid grid-cols-1 lg:grid-cols-7">
            {pipeline.map((n, i) => (
              <li key={n.name} className="flex flex-col lg:flex-row">
                <div
                  className={`flex-1 rounded-2xl border p-4 ${n.saved ? "border-accent/50 bg-accent/10" : "border-line bg-card"}`}
                >
                  <p className="text-[15px] font-medium leading-tight">{n.name}</p>
                  <p className="mt-1.5 text-[13px] leading-snug text-muted">{n.role}</p>
                </div>
                {i < pipeline.length - 1 && (
                  <span className="grid h-7 shrink-0 place-items-center text-muted lg:h-auto lg:w-6" aria-hidden>
                    <CaretDown weight="bold" className="size-3.5 lg:hidden" />
                    <CaretRight weight="bold" className="hidden size-3.5 lg:block" />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-[65ch] text-[14.5px] leading-relaxed text-muted">
            Blue steps save data to disk. The dashboard also reads lag straight from Kafka, so it can show a stopped consumer
            even when no new trades reach the database.
          </p>
        </section>

        <section className={`${wrap} pt-24 sm:pt-32`}>
          <BlurHeading className={heading} text="Three decisions that make it work" />
          <div className="mt-12 flex flex-col gap-14 lg:gap-16">
            {decisions.map((d) => (
              // lg: text left, code right. Below lg: stacked.
              <article key={d.title} className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                <div>
                  <h3 className="text-[22px] font-semibold leading-tight tracking-tight">{d.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted">{d.text}</p>
                </div>
                <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#0e0f13] text-[#e8e9ee]">
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 border-b border-white/[0.07] px-5 py-3 font-mono text-[12.5px] text-white/60 transition-colors hover:text-white sm:px-6"
                  >
                    {d.file}
                    <ArrowUpRight weight="bold" className="size-3" />
                  </a>
                  <Code code={d.code} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${wrap} pt-24 sm:pt-32`}>
          <BlurHeading className={heading} text="Results" />
          <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[24ch] text-[15px] leading-snug text-muted">{r.label}</dt>
                <dd className="font-mono text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-[65ch] text-[14.5px] leading-relaxed text-muted">
            Timings are from one local run on an Apple silicon Mac. GitHub also runs a 300-trade version of the recovery test
            on every push.
          </p>
        </section>

        <section className={`${wrap} pt-24 sm:pt-32`}>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-10 lg:p-14">
            <BlurHeading className={heading} text="What it doesn't do yet" />
            <ul className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {limits.map((l) => (
                <li key={l.title}>
                  <h3 className="text-[17px] font-medium">{l.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{l.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <GithubButton />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
