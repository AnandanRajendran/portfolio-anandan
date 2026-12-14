import { cacheLife } from "next/cache";
import { ArrowUp } from "@phosphor-icons/react/ssr";
import { site } from "@/content/site";

// Cache Components rejects a bare new Date() during prerender; this is the documented copyright-year pattern.
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-4 pb-10 text-[13px] text-muted sm:px-8">
      <p>
        © {year} {site.name}
      </p>
      <a href="#" className="inline-flex items-center gap-1 transition-colors hover:text-fg">
        Back to top
        <ArrowUp weight="bold" className="size-3.5" />
      </a>
    </footer>
  );
}
