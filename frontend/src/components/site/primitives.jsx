import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionLink from "@/components/layout/SectionLink";
import { cn } from "@/lib/utils";

/**
 * The site's one button shape, as a router link, a link to
 * a section of the landing page (`section`), or an outside link.
 * Colours come from the zone tokens, so it reads correctly on any ground.
 */
export const CtaLink = forwardRef(function CtaLink(
  { to, section, href, onClick, variant = "solid", children, className, icon = true, ...props },
  ref,
) {
  const classes = cn(
    "group/cta inline-flex min-h-12 items-center justify-center gap-3 rounded-[6px] border px-5 text-[0.975rem] font-medium",
    "transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out-quart)] active:scale-[0.98]",
    variant === "solid"
      ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--cta-fg)] hover:border-[var(--cta-hover)] hover:bg-[var(--cta-hover)] hover:text-[var(--cta-hover-fg)]"
      : "border-[var(--line-firm)] bg-transparent text-[var(--fg)] hover:border-[var(--fg)]",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 shrink-0 transition-transform duration-200 ease-[var(--ease-out-quart)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
        />
      )}
    </>
  );

  if (section) {
    return (
      <SectionLink id={section} className={classes} {...props}>
        {content}
      </SectionLink>
    );
  }
  if (to) {
    return (
      <Link ref={ref} to={to} onClick={onClick} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href} onClick={onClick} className={classes} {...props}>
      {content}
    </a>
  );
});

/**
 * Section opener: the statement on the left edge, the explanation on the
 * right, sharing a last baseline. Both sit on the same 12 columns as the
 * content below them, so nothing starts from an edge of its own.
 */
export function SectionHead({ id, title, lead }) {
  return (
    <header className="ts-grid items-end gap-y-6">
      <h2
        id={id}
        data-reveal
        className="ts-h2 col-span-12 max-w-[14ch] text-[clamp(2.4rem,5vw,4.75rem)] text-[var(--fg)] lg:col-span-7"
      >
        {title}
      </h2>
      <p
        data-reveal
        style={{ "--i": 1 }}
        className="ts-lead col-span-12 max-w-[36rem] text-[var(--fg-muted)] lg:col-span-5 lg:pb-1"
      >
        {lead}
      </p>
    </header>
  );
}

/**
 * A row of named things: one rule on top, equal columns, gaps instead of
 * dividers so every column's text starts exactly on the grid.
 */
export function TextColumns({ entries, columns, as: Heading = "h3", className }) {
  return (
    <ul
      className={cn(
        "grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-10 border-t border-[var(--line)] pt-8 sm:grid-cols-2",
        columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        className,
      )}
    >
      {entries.map((entry, i) => (
        <li key={entry.name} data-reveal style={{ "--i": i }}>
          <Heading className="ts-h3 text-[1.35rem] text-[var(--fg)]">{entry.name}</Heading>
          <p className="ts-copy mt-3 max-w-[38ch] text-[var(--fg-muted)]">{entry.body}</p>
        </li>
      ))}
    </ul>
  );
}
