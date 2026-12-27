import { useEffect } from "react";

/**
 * Entrance reveals for every `[data-reveal]` element on the page.
 *
 * One IntersectionObserver, CSS transitions, no per-frame JavaScript: the
 * observer flips `is-in` once and stops watching, and index.css owns the
 * motion (a 16px rise and a fade, staggered by `--i`). Under reduced motion
 * the CSS resting state is already the final state, so nothing moves.
 *
 * `key` re-scans when the page content changes (route change).
 */
export default function useReveal(key) {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!nodes.length) return undefined;

    if (typeof IntersectionObserver !== "function") {
      nodes.forEach((node) => node.classList.add("is-in"));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, [key]);
}
