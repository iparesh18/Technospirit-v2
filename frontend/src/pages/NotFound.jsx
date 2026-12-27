import { CtaLink } from "@/components/site/primitives";
import usePageMeta from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Page not found | TechnoSpirit",
    description: "This page has moved or never existed.",
    noindex: true,
  });

  return (
    <section data-zone="paper" className="relative flex min-h-[100svh] flex-col justify-center bg-[var(--bg)] py-32">
      <div className="ts-shell">
        <h1 className="ts-h1 max-w-[12ch] text-[clamp(3rem,8vw,7.5rem)] text-[var(--fg)]">This page isn&rsquo;t here.</h1>
        <p className="ts-lead mt-8 max-w-lg text-[var(--fg-muted)]">
          It may have moved, or the link may be wrong.
        </p>
        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row">
          <CtaLink to="/">Back to the site</CtaLink>
          <CtaLink section="contact" variant="outline">
            Contact us
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
