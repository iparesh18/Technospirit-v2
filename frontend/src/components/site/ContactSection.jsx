import { CtaLink } from "@/components/site/primitives";
import ContactDetails from "@/components/site/ContactDetails";
import { WhatsAppIcon } from "@/components/site/WhatsApp";
import { CLOSING, CONTACT } from "@/content/site";

/** WhatsApp first, then the direct details. There is no form on this site. */
export default function ContactSection() {
  return (
    <section
      id="contact"
      data-zone="paper"
      style={{ "--bg": "var(--color-mist)", "--line": "var(--color-mist-line)", "--fg-muted": "#51606a" }}
      aria-labelledby="contact-title"
      className="ts-act scroll-mt-20 bg-[var(--bg)]"
    >
      <div className="ts-shell">
        <div className="ts-grid items-end gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <h2 id="contact-title" data-reveal className="ts-h1 max-w-[11ch] text-[clamp(3rem,7.4vw,7.25rem)]">
              {CLOSING.title}
            </h2>
            <p data-reveal style={{ "--i": 1 }} className="ts-lead mt-7 max-w-[34rem] text-[var(--fg-muted)]">
              {CLOSING.lead}
            </p>
            <div data-reveal style={{ "--i": 2 }} className="mt-9">
              <CtaLink href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" icon={false}>
                <span className="inline-flex items-center gap-3">
                  <WhatsAppIcon className="size-5" />
                  Message us on WhatsApp
                </span>
              </CtaLink>
            </div>
          </div>

          <div data-reveal style={{ "--i": 2 }} className="col-span-12 lg:col-span-5 lg:pl-[clamp(1rem,3vw,3rem)]">
            <ContactDetails />
          </div>
        </div>
      </div>
    </section>
  );
}
