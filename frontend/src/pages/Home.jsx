import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import WebServices from "@/components/site/WebServices";
import AiSolutions from "@/components/site/AiSolutions";
import WhyUs from "@/components/site/WhyUs";
import Approach from "@/components/site/Approach";
import ContactSection from "@/components/site/ContactSection";
import { scrollToSection } from "@/components/layout/SectionLink";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import usePageMeta from "@/hooks/usePageMeta";
import useReveal from "@/hooks/useReveal";
import { siteGraph, webPage, serviceCatalog } from "@/lib/structuredData";
import { WEB, AI } from "@/content/site";

const TITLE = "TechnoSpirit: Build. Automate. Scale. Without Borders.";
const DESCRIPTION =
  "TechnoSpirit builds websites, AI agents and digital marketing for businesses, wherever their customers are.";

/** Module scope: the graph is a constant, so the head effect never re-runs. */
const JSON_LD = [
  ...siteGraph,
  webPage({ path: "/", name: TITLE, description: DESCRIPTION }),
  serviceCatalog([
    { name: "Web Services", lead: WEB.lead, entries: [...WEB.entries, ...WEB.featured, ...WEB.growth.entries] },
    { name: "AI Solutions", lead: AI.lead, entries: AI.entries },
  ]),
];

/**
 * Arriving with a hash (/#why-us from the 404, an old /why-us
 * redirect, or a shared link) scrolls to that section once the page has laid
 * out and the webfonts have settled — measuring earlier lands short, because
 * the display type above it is still changing height.
 */
function useHashScroll() {
  const { hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return undefined;

    let cancelled = false;
    const go = () => !cancelled && scrollToSection(id, scrollTo, { immediate: true });
    const timer = setTimeout(() => {
      if (document.fonts?.ready) document.fonts.ready.then(go).catch(go);
      else go();
    }, 60);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // Only on arrival: in-page clicks scroll themselves and rewrite the hash
    // with replaceState, which the router does not observe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export default function Home() {
  usePageMeta({ title: TITLE, description: DESCRIPTION, jsonLd: JSON_LD });
  useReveal("home");
  useHashScroll();

  return (
    <>
      <Hero />
      <About />
      <WebServices />
      <AiSolutions />
      <WhyUs />
      <Approach />
      <ContactSection />
    </>
  );
}
