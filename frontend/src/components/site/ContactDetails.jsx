import { CONTACT } from "@/content/site";

/** Email, phone and address. Shared by the landing page and /contact. */
export default function ContactDetails() {
  const row = "grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-[var(--line)] py-4";
  const label = "text-[0.95rem] text-[var(--fg-muted)]";

  return (
    <dl className="border-b border-[var(--line)] text-[1.0625rem]">
      <div className={row}>
        <dt className={label}>Email</dt>
        <dd>
          <a href={`mailto:${CONTACT.email}`} className="ts-underline break-words">
            {CONTACT.email}
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className={label}>Phone</dt>
        <dd>
          <a href={CONTACT.phoneHref} className="ts-underline">
            {CONTACT.phone}
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className={label}>Office</dt>
        <dd>
          <address className="leading-relaxed not-italic">
            {CONTACT.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </dd>
      </div>
    </dl>
  );
}
