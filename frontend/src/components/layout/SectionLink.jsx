import { Link, useLocation } from "react-router-dom";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

/**
 * Scrolls a section of the landing page into view — and focuses it — then
 * writes `#id` into the URL so the position can be shared or refreshed.
 *
 * On any other route (the 404) it is a plain router link to `/#id`: the home
 * page reads the hash on mount and scrolls there itself (see useHashScroll).
 *
 * `delay` exists for the mobile menu: the menu holds a scroll lock until its
 * exit finishes, and a scroll requested inside the lock is silently dropped.
 */
export function scrollToSection(id, scrollTo, options) {
  const target = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !target) return;

  // A number, not the element: Lenis adds an element's scroll-margin and the
  // root's scroll-padding to any offset it is given, so passing the element
  // landed sections ~176px low. Flush to the top, not below the nav: every
  // section opens with at least 80px of padding, which the nav sits over, so
  // the bar samples the arriving section's zone rather than the one before.
  const y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
  scrollTo(Math.max(0, Math.round(y)), { offset: 0, ...options });
  window.history.replaceState(null, "", id === "top" ? "/" : `/#${id}`);

  // Move focus with the view, for keyboard and screen-reader users, without
  // letting the browser jump-scroll ahead of the smooth scroll.
  if (target) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

export default function SectionLink({ id, children, onNavigate, delay = 0, ...props }) {
  const { pathname } = useLocation();
  const { scrollTo } = useSmoothScroll();

  const onClick = (event) => {
    onNavigate?.();
    if (pathname !== "/") return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (delay > 0) window.setTimeout(() => scrollToSection(id, scrollTo), delay);
    else scrollToSection(id, scrollTo);
  };

  return (
    <Link to={id === "top" ? "/" : `/#${id}`} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
