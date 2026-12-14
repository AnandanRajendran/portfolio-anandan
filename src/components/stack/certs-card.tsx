import { ArrowUpRight, Certificate } from "@phosphor-icons/react/ssr";
import { certificates } from "@/content/stack";

export function CertsCard() {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <Certificate weight="duotone" className="size-5 text-accent-text" />
        <h3 className="text-[19px] font-semibold tracking-tight">Certified</h3>
      </div>
      <ul className="mt-4 flex flex-1 flex-col gap-3">
        {certificates.map((c) => (
          <li key={c.name}>
            {"href" in c ? (
              <a href={c.href} target="_blank" rel="noreferrer" className="group block">
                <span className="flex items-center gap-1 text-[15px] font-medium group-hover:underline group-hover:underline-offset-4">
                  {c.name}
                  <ArrowUpRight weight="bold" className="size-3.5 text-muted" />
                </span>
                <span className="text-[12.5px] text-muted">{c.issuer}</span>
              </a>
            ) : (
              <>
                <span className="block text-[15px] font-medium">{c.name}</span>
                <span className="text-[12.5px] text-muted">{c.issuer}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
