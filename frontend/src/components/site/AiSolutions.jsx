import { SectionHead, TextColumns } from "@/components/site/primitives";
import { AI } from "@/content/site";

/** Bar heights for the recording strip: a fixed shape, louder where someone
 *  is speaking and nearly flat between turns. */
const WAVE = Array.from({ length: 96 }, (_, i) => {
  const turn = Math.abs(Math.sin((i / 96) * Math.PI * 5));
  const grain = 0.45 + 0.55 * Math.abs(Math.sin(i * 2.7) * Math.cos(i * 1.3));
  return Math.max(3, Math.round(44 * turn * grain));
});

function ExampleCall() {
  const { call } = AI;

  return (
    <figure className="mt-14 sm:mt-16">
      <div className="ts-grid items-end gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <svg
            data-reveal
            viewBox="0 0 768 48"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="h-12 w-full"
          >
            {WAVE.map((h, i) => (
              <rect key={i} x={i * 8} y={(48 - h) / 2} width="3" height={h} fill="var(--color-signal)" />
            ))}
          </svg>

          <dl className="mt-8 space-y-5">
            {call.lines.map((line, i) => (
              <div
                key={line.text}
                data-reveal
                style={{ "--i": i }}
                className="grid gap-x-6 gap-y-1 sm:grid-cols-[5rem_1fr] sm:items-baseline"
              >
                <dt className="text-[0.95rem] text-[var(--fg-muted)]">{line.who}</dt>
                <dd
                  className={`ts-h3 text-[clamp(1.2rem,1.75vw,1.6rem)] ${line.who === "Agent" ? "text-[var(--fg)]" : "text-[var(--fg-soft)]"}`}
                >
                  {line.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal style={{ "--i": 2 }} className="col-span-12 lg:col-span-5 lg:pl-[clamp(1rem,3vw,3rem)]">
          <div className="rounded-[10px] bg-[#cfe0e8] p-6 text-[#14303d] sm:p-8">
            <p className="ts-h3 text-[1.5rem]">{call.recordTitle}</p>
            <dl className="mt-5">
              {call.record.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-t border-[#14303d]/15 py-3">
                  <dt className="text-[0.95rem] text-[#14303d]/75">{label}</dt>
                  <dd className="text-right text-[1rem] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#14303d]/75">{call.recordNote}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-8 text-[0.875rem] text-[var(--fg-muted)]">{call.caption}</figcaption>
    </figure>
  );
}

export default function AiSolutions() {
  return (
    <section
      id="ai-solutions"
      data-zone="ink"
      aria-labelledby="ai-title"
      className="ts-act scroll-mt-20 bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="ts-shell">
        <SectionHead id="ai-title" title={AI.title} lead={AI.lead} />
        <ExampleCall />
        <TextColumns entries={AI.entries} columns={4} className="mt-16 sm:mt-20" />
      </div>
    </section>
  );
}
