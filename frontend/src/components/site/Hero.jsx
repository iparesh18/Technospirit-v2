import { ArrowDown } from "lucide-react";
import SectionLink from "@/components/layout/SectionLink";
import { CtaLink } from "@/components/site/primitives";
import { ShopWebsite } from "@/components/site/ExampleShop";
import { HERO } from "@/content/site";

/**
 * The statement runs margin to margin, then the offer on the left and a
 * picture of the work on the right, running off the bottom edge. The only
 * motion is the first-paint entrance in index.css.
 */
export default function Hero() {
  return (
    <section
      id="top"
      data-zone="ink"
      aria-label="TechnoSpirit introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] pt-28 text-[var(--fg)] sm:pt-32"
    >
      <div className="ts-shell flex flex-1 flex-col">
        {/* sized by its own width (@container), so the line fills the shell */}
        <h1 className="@container" aria-label={`${HERO.words.join(" ")} ${HERO.claim}`}>
          <span aria-hidden="true" className="block md:flex md:justify-between">
            {HERO.words.map((word, i) => (
              <span key={word} className="ts-mask -mb-[0.16em] block pb-[0.16em] text-[28cqw] md:text-[10.9cqw]">
                <span
                  className="ts-hero-word ts-h1 block text-[1em]"
                  style={{ "--i": i }}
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div className="ts-grid mt-8 flex-1 gap-y-14 sm:mt-10">
          <div className="col-span-12 lg:col-span-5 lg:pt-6 lg:pb-16">
            <p
              aria-hidden="true"
              className="ts-hero-in ts-h2 text-[clamp(1.75rem,3vw,2.75rem)] text-signal"
              style={{ "--i": 4 }}
            >
              {HERO.claim}
            </p>
            <p className="ts-hero-in ts-lead mt-6 max-w-[27rem] text-[var(--fg-soft)]" style={{ "--i": 5 }}>
              {HERO.body}
            </p>
            <div className="ts-hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--i": 6 }}>
              <CtaLink section="contact">Start a project</CtaLink>
              <SectionLink
                id="web-services"
                className="group/ex inline-flex min-h-12 items-center gap-2 text-[0.975rem] font-medium"
              >
                <span className="ts-underline">See our services</span>
                <ArrowDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 transition-transform duration-200 ease-[var(--ease-out-quart)] group-hover/ex:translate-y-0.5"
                />
              </SectionLink>
            </div>
            <p className="ts-hero-in mt-10 text-[0.875rem] text-[var(--fg-muted)]" style={{ "--i": 7 }}>
              {HERO.exampleNote}
            </p>
          </div>

          <div
            className="ts-hero-in col-span-12 self-start pr-[1.5%] pb-[10%] lg:col-span-7 lg:pt-6 lg:pb-24"
            style={{ "--i": 6 }}
          >
            <ShopWebsite />
          </div>
        </div>
      </div>
    </section>
  );
}
