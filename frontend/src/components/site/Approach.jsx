import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SectionHead } from "@/components/site/primitives";
import { APPROACH } from "@/content/site";

export default function Approach() {
  const root = useRef(null);
  const rail = useRef(null);

  /**
   * The rail above the six stages fills as the section scrolls past, the only
   * scroll-linked motion on the page. fromTo, not to: the resting transform
   * lives in an inline style, and a bare `to` would read it back.
   */
  useGSAP(
    () => {
      if (prefersReducedMotion() || !rail.current) return;
      gsap.fromTo(
        rail.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: { trigger: rail.current, start: "top 85%", end: "top 35%", scrub: 0.5 },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="approach"
      data-zone="paper"
      aria-labelledby="approach-title"
      className="ts-act-next scroll-mt-20 bg-[var(--bg)]"
    >
      <div className="ts-shell">
        <SectionHead id="approach-title" title={APPROACH.title} lead={APPROACH.lead} />

        <div className="relative mt-14 sm:mt-16">
          <div aria-hidden="true" className="absolute inset-x-0 top-[5px] hidden h-[2px] bg-[var(--line)] lg:block">
            <div
              ref={rail}
              className="h-full w-full bg-signal"
              style={{ transform: prefersReducedMotion() ? "none" : "scaleX(0)", transformOrigin: "left center" }}
            />
          </div>

          {/* One column on phones, where the rule turns vertical. */}
          <ol className="grid gap-x-8 border-l-2 border-[var(--line)] sm:grid-cols-2 sm:gap-y-10 sm:border-l-0 lg:grid-cols-6 lg:gap-x-6">
            {APPROACH.steps.map((step, i) => (
              <li
                key={step.name}
                data-reveal
                style={{ "--i": i }}
                className="relative pb-9 pl-7 last:pb-0 sm:pb-0 sm:pl-0 lg:pt-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-[-7px] size-3 rounded-full bg-signal sm:hidden lg:top-0 lg:left-0 lg:block"
                />
                <h3 className="ts-h3 text-[1.5rem] text-[var(--fg)]">{step.name}</h3>
                <p className="ts-copy mt-2 max-w-[38ch] text-[var(--fg-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
