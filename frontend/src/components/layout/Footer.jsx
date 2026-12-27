import { ArrowUp } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import SectionLink from "@/components/layout/SectionLink";
import { SECTIONS, CONTACT, FOOTER } from "@/content/site";

/** Closes every page: the mark, the sections, the direct details. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-zone="ink" className="bg-[var(--bg)] text-[var(--fg)]">
      <div className="ts-shell pt-16 pb-8">
        <div className="ts-grid gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <BrandLogo
              asset="nav"
              loading="lazy"
              decoding="async"
              className="w-[11rem] sm:w-[13rem] [--ts-tm-size:max(7px,5cqw)]"
              imgClassName="brightness-0 invert"
              markClassName="text-white"
            />
            <p className="ts-copy mt-6 max-w-[20rem] text-[var(--fg-muted)]">{FOOTER.body}</p>
          </div>

          <nav className="col-span-12 sm:col-span-6 lg:col-span-4" aria-label="Footer">
            <ul className="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-6 gap-y-3 text-[1rem]">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <SectionLink id={section.id} className="ts-underline">
                    {section.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="col-span-12 space-y-3 text-[1rem] sm:col-span-6 lg:col-span-3">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="ts-underline break-words">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="ts-underline">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <address className="leading-relaxed text-[var(--fg-muted)] not-italic">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
          </ul>
        </div>

        {/* right padding keeps the link clear of the WhatsApp button */}
        <div className="mt-14 flex items-center justify-between gap-6 border-t border-[var(--line)] pt-6 pr-20 text-[0.9rem] text-[var(--fg-muted)] md:pr-28">
          <span>© {year} TechnoSpirit</span>
          <SectionLink id="top" className="group/top inline-flex items-center gap-2 text-[var(--fg)]">
            Back to top
            <ArrowUp
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 transition-transform duration-200 ease-[var(--ease-out-quart)] group-hover/top:-translate-y-0.5"
            />
          </SectionLink>
        </div>
      </div>
    </footer>
  );
}
