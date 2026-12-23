import { BlurHeading } from "@/components/blur-heading";
import { CertsCard } from "@/components/stack/certs-card";
import { SqlCard } from "@/components/stack/sql-card";
import { TestsCard } from "@/components/stack/tests-card";
import { ToolchainCard } from "@/components/stack/toolchain-card";
import { alsoUsed } from "@/content/stack";

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="mx-auto max-w-[1240px] px-4 py-24 sm:px-8 sm:py-32">
      <div id="stack-heading" className="mx-auto max-w-3xl text-center">
        <BlurHeading text="The stack behind the work." />
      </div>

      {/* Desktop: SQL wide + toolchain tall, tests and certs under SQL.
          Below lg: one column (md: tests and certs side by side). */}
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-7">
          <SqlCard />
        </div>
        <div className="md:col-span-2 lg:col-span-5 lg:row-span-2">
          <ToolchainCard />
        </div>
        <div className="lg:col-span-4">
          <TestsCard />
        </div>
        <div className="lg:col-span-3">
          <CertsCard />
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-[65ch] text-center text-[15px] leading-relaxed text-muted">
        <span className="font-medium text-fg">Also used:</span> {alsoUsed}
      </p>
    </section>
  );
}
