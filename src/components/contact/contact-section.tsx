import Image from "next/image";
import { ArrowRight, FileArrowDown, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { BlurHeading } from "@/components/blur-heading";
import { CopyEmail } from "@/components/contact/copy-email";
import { site } from "@/content/site";

// Contact and About in one card. The nav's About link targets #about.
export function ContactSection() {
  const links = [
    { label: "LinkedIn", href: site.linkedin, icon: LinkedinLogo, external: true },
    { label: "GitHub", href: site.github, icon: GithubLogo, external: true },
    ...(site.showResume ? [{ label: "Résumé", href: site.resume, icon: FileArrowDown, download: true }] : []),
  ];

  return (
    <section id="about" aria-labelledby="contact-heading" className="mx-auto max-w-[1240px] px-4 pb-16 pt-8 sm:px-8 sm:pb-24">
      {/* md: photo left, text right. Below md: photo on top. */}
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-card md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="group relative aspect-[4/3] md:aspect-auto md:min-h-[460px]">
          <Image
            src="/images/anandan.webp"
            alt="Anandan Rajendran"
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover object-[50%_30%] grayscale transition-[filter] duration-500 group-hover:grayscale-0"
          />
        </div>

        <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14">
          <div id="contact-heading">
            <BlurHeading text="Got data nobody trusts yet?" className="text-[clamp(1.9rem,4.2vw,3.25rem)]!" />
          </div>
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-muted">
            I&apos;m Anandan, a data engineer at Faircode in Kochi. I turn messy source systems into warehouses and
            dashboards people trust, and I&apos;m studying for an MCA in cloud computing.
          </p>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-white transition-transform hover:brightness-110 active:scale-[0.97]"
            >
              Get in touch
              <ArrowRight weight="bold" className="size-4" />
            </a>
            <CopyEmail email={site.email} />
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
            {links.map(({ label, href, icon: Icon, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...(download ? { download: "" } : {})}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted transition-colors hover:text-fg"
                >
                  <Icon weight="duotone" className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
