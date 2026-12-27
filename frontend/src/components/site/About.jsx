import { SectionHead, TextColumns } from "@/components/site/primitives";
import { ABOUT } from "@/content/site";

const DISCIPLINES = ABOUT.disciplines.map((d) => ({ name: d.word, body: d.body }));

export default function About() {
  return (
    <section id="about" data-zone="paper" aria-labelledby="about-title" className="ts-act scroll-mt-20 bg-[var(--bg)]">
      <div className="ts-shell">
        <SectionHead id="about-title" title={ABOUT.title} lead={ABOUT.lead} />
        <TextColumns entries={DISCIPLINES} columns={4} className="mt-14 sm:mt-16" />
      </div>
    </section>
  );
}
