import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Dialog as DialogPrimitive } from "radix-ui";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import BrandLogo from "@/components/brand/BrandLogo";
import SectionLink from "@/components/layout/SectionLink";
import { SECTIONS, CONTACT } from "@/content/site";
import { cn } from "@/lib/utils";

/** How long the mobile sheet takes to leave (ts-menu-sheet-out in index.css). */
const MENU_EXIT_MS = 320;

/**
 * Which section is under the reading line. A band 40% down the viewport is
 * "the section you are reading": early enough that a short section still
 * registers, late enough that the previous one has actually gone.
 */
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver !== "function") return undefined;

    const nodes = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    nodes.forEach((n) => io.observe(n));

    // Above the first section (the hero) nothing is active.
    const onTop = () => {
      if (window.scrollY < (nodes[0]?.offsetTop ?? 0) - window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [enabled]);

  return enabled ? active : null;
}

function NavItem({ section, active }) {
  return (
    <SectionLink
      id={section.id}
      aria-current={active ? "location" : undefined}
      className={cn(
        "group/nav relative flex items-center gap-2 py-2 text-[0.95rem] font-medium transition-colors duration-200",
        active ? "text-[var(--fg)]" : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full bg-[var(--red-text)] transition-[opacity,transform] duration-200 ease-[var(--ease-out-quart)]",
          active ? "opacity-100" : "-translate-x-1 opacity-0",
        )}
      />
      {section.label}
    </SectionLink>
  );
}

function MobileMenu({ open, onOpenChange }) {
  const close = () => onOpenChange(false);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="ts-menu-veil fixed inset-0 z-[90] bg-black/40" />
        <DialogPrimitive.Content
          data-zone="paper"
          className="ts-menu-sheet fixed inset-0 z-[95] flex flex-col bg-[var(--bg)] text-[var(--fg)] outline-none"
        >
          <DialogPrimitive.Title className="sr-only">Site navigation</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Sections of the TechnoSpirit site.
          </DialogPrimitive.Description>

          <div className="ts-shell flex items-center justify-between border-b border-[var(--line)] py-4">
            <span className="ts-h3 text-[1.1rem]">Menu</span>
            <DialogPrimitive.Close className="rounded-[6px] border border-[var(--line-firm)] px-4 py-2.5 text-[0.95rem] font-medium transition-[background-color,color,transform] duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)] active:scale-[0.97]">
              Close
            </DialogPrimitive.Close>
          </div>

          <nav className="ts-shell flex-1 overflow-y-auto" aria-label="Mobile">
            <SectionLink
              id="top"
              onNavigate={close}
              delay={MENU_EXIT_MS}
              style={{ "--i": 0 }}
              className="flex items-center justify-between border-b border-[var(--line)] py-5"
            >
              <span className="ts-mask block" data-menu-row>
                <span className="ts-h2 block text-[clamp(2rem,9vw,3rem)]">Home</span>
              </span>
            </SectionLink>
            {SECTIONS.map((section, i) => (
              <SectionLink
                key={section.id}
                id={section.id}
                onNavigate={close}
                delay={MENU_EXIT_MS}
                style={{ "--i": i + 1 }}
                className="flex items-center justify-between border-b border-[var(--line)] py-5"
              >
                <span className="ts-mask block" data-menu-row>
                  <span className="ts-h2 block text-[clamp(2rem,9vw,3rem)]">{section.label}</span>
                </span>
              </SectionLink>
            ))}
          </nav>

          <div className="ts-shell pb-6" data-menu-meta style={{ "--i": 0 }}>
            <SectionLink
              id="contact"
              onNavigate={close}
              delay={MENU_EXIT_MS}
              data-menu-cta
              className="flex min-h-12 items-center justify-center gap-3 rounded-[6px] bg-[var(--fg)] px-5 text-[0.95rem] font-medium text-[var(--bg)] active:scale-[0.98]"
            >
              Start a project
              <ArrowUpRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </SectionLink>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-[var(--fg-muted)]">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [zone, setZone] = useState("paper");
  const header = useRef(null);
  const location = useLocation();
  const onHome = location.pathname === "/";
  const active = useActiveSection(onHome);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  /**
   * Zone sampling, unchanged in principle from the previous nav: section
   * zones say what a section intends, not what is painted under the bar, so
   * the bar hit-tests the page under its own midline on every scroll tick
   * (and every fourth ticker frame, for Lenis' settle after the wheel stops).
   */
  useGSAP(
    () => {
      const condenseTrigger = ScrollTrigger.create({
        start: "top -40",
        end: 99999,
        onToggle: (self) => setCondensed(self.isActive),
      });

      let lastZone = null;
      const sampleZone = () => {
        const bar = header.current;
        if (!bar) return;
        const y = bar.getBoundingClientRect().height / 2;
        const stack = document.elementsFromPoint(window.innerWidth / 2, y);
        const el = stack.find((node) => node !== bar && !bar.contains(node));
        const zone = el?.closest("[data-zone]")?.dataset.zone ?? "paper";
        if (zone !== lastZone) {
          lastZone = zone;
          // Three grounds: paper, ink, and the red contact band, where the
          // bar turns red with black type rather than sitting on it as a
          // white strip.
          setZone(zone === "ink" || zone === "signal" ? zone : "paper");
        }
      };

      sampleZone();
      ScrollTrigger.addEventListener("refresh", sampleZone);
      const sampler = ScrollTrigger.create({ start: 0, end: 99999, onUpdate: sampleZone });

      let frame = 0;
      const settle = () => {
        frame += 1;
        if (frame % 4 === 0) sampleZone();
      };
      gsap.ticker.add(settle);

      return () => {
        condenseTrigger.kill();
        sampler.kill();
        gsap.ticker.remove(settle);
        ScrollTrigger.removeEventListener("refresh", sampleZone);
      };
    },
    { dependencies: [location.pathname], revertOnUpdate: true },
  );

  return (
    <>
      <a href="#main" className="ts-skip-link ts-note bg-black px-4 py-3 text-white">
        Skip to content
      </a>

      <header
        ref={header}
        data-zone={zone}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] text-[var(--fg)] transition-[background-color,border-color,padding] duration-300 ease-[var(--ease-out-quart)]",
          condensed
            ? "border-b border-[var(--line)] bg-[var(--bg)] py-2.5"
            : "border-b border-transparent bg-transparent py-4 sm:py-5",
        )}
      >
        <div className="ts-shell flex items-center justify-between gap-6">
          <SectionLink
            id="top"
            aria-label="TechnoSpirit home"
            className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-70"
          >
            <BrandLogo
              asset="nav"
              alt="TechnoSpirit"
              className="h-10 sm:h-11 [--ts-tm-size:max(7px,5cqw)]"
              imgClassName={zone === "ink" ? "brightness-0 invert" : zone === "signal" ? "brightness-0" : undefined}
              markClassName="text-current"
            />
          </SectionLink>

          <nav className="hidden items-center gap-7 2xl:gap-9 xl:flex" aria-label="Primary">
            {SECTIONS.map((section) => (
              <NavItem key={section.id} section={section} active={active === section.id} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <SectionLink
              id="contact"
              className="group/start hidden min-h-10 items-center gap-2 rounded-[6px] bg-[var(--fg)] px-4 text-[0.95rem] font-medium text-[var(--cta-fg)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-quart)] hover:bg-[var(--cta-hover)] hover:text-[var(--cta-hover-fg)] active:scale-[0.97] sm:inline-flex"
            >
              Start a project
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover/start:translate-x-0.5 group-hover/start:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </SectionLink>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              className="min-h-11 rounded-[6px] border border-[var(--line-firm)] px-4 text-[0.95rem] font-medium transition-[background-color,color,transform] duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)] active:scale-[0.97] xl:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
