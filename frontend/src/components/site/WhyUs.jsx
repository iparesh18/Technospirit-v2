import { WHY } from "@/content/site";

/** Title holds still on the left while the list of commitments scrolls. */
export default function WhyUs() {
  return (
    <section id="why-us" data-zone="paper" aria-labelledby="why-title" className="ts-act scroll-mt-20 bg-[var(--bg)]">
      <div className="ts-shell">
        <div className="ts-grid gap-y-12">
          <div className="col-span-12 self-start lg:sticky lg:top-32 lg:col-span-5">
            <h2
              id="why-title"
              data-reveal
              className="ts-h2 max-w-[11ch] text-[clamp(2.4rem,5vw,4.75rem)] text-[var(--fg)]"
            >
              {WHY.title}
            </h2>
            <p data-reveal style={{ "--i": 1 }} className="ts-lead mt-6 max-w-[24rem] text-[var(--fg-muted)]">
              {WHY.lead}
            </p>
          </div>

          <ul className="col-span-12 border-b border-[var(--line)] lg:col-span-7">
            {WHY.reasons.map((r) => (
              <li
                key={r.title}
                data-reveal
                className="grid gap-x-8 gap-y-2 border-t border-[var(--line)] py-7 md:grid-cols-2"
              >
                <h3 className="ts-h3 max-w-[18ch] text-[1.4rem] text-[var(--fg)]">{r.title}</h3>
                <p className="ts-copy text-[var(--fg-muted)]">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
