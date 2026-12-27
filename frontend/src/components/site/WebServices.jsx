import { SectionHead, TextColumns } from "@/components/site/primitives";
import { ShopDashboard } from "@/components/site/ExampleShop";
import { WEB } from "@/content/site";

export default function WebServices() {
  return (
    <section
      id="web-services"
      data-zone="paper"
      aria-labelledby="web-title"
      className="ts-act-next scroll-mt-20 bg-[var(--bg)]"
    >
      <div className="ts-shell">
        <SectionHead id="web-title" title={WEB.title} lead={WEB.lead} />

        <div className="ts-grid mt-14 items-center gap-y-12 sm:mt-16">
          <figure data-reveal className="col-span-12 lg:col-span-7">
            <ShopDashboard />
            <figcaption className="mt-3 text-[0.875rem] text-[var(--fg-muted)]">
              A sample dashboard for the same made-up bike shop.
            </figcaption>
          </figure>

          <div className="col-span-12 space-y-10 lg:col-span-5 lg:pl-[clamp(1rem,3vw,3rem)]">
            {WEB.featured.map((entry) => (
              <div key={entry.name} data-reveal>
                <h3 className="ts-h3 text-[clamp(1.6rem,2.2vw,2rem)] text-[var(--fg)]">{entry.name}</h3>
                <p className="ts-copy mt-3 max-w-[42ch] text-[var(--fg-muted)]">{entry.body}</p>
                {entry.items && (
                  <p className="ts-copy mt-3 max-w-[42ch] text-[var(--fg)]">
                    We build {entry.items.slice(0, -1).join(", ")} and {entry.items.at(-1)}.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <TextColumns entries={WEB.entries} columns={4} className="mt-16 sm:mt-20" />

        <div className="mt-20 sm:mt-28">
          <div className="ts-grid items-end gap-y-3">
            <h3
              data-reveal
              className="ts-h2 col-span-12 text-[clamp(2rem,3.4vw,3.1rem)] text-[var(--fg)] lg:col-span-7"
            >
              {WEB.growth.title}
            </h3>
            <p data-reveal style={{ "--i": 1 }} className="ts-lead col-span-12 text-[var(--fg-muted)] lg:col-span-5">
              {WEB.growth.lead}
            </p>
          </div>
          <TextColumns entries={WEB.growth.entries} columns={3} as="h4" className="mt-10" />
        </div>
      </div>
    </section>
  );
}
