import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Registered exactly once for the whole app. Every module imports gsap from
// here rather than from "gsap" directly, so plugins are guaranteed present.
gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * True when the user has asked the OS for reduced motion.
 * Read at call time (not cached) so a mid-session OS change is respected.
 */
export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
