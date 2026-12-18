"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
}

export { gsap, ScrollTrigger, useGSAP };

/** Media query used with gsap.matchMedia() for every non-essential animation. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- intro handshake: the hero waits for the preloader ---- */
let introDone = false;
const waiting = new Set<() => void>();

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  waiting.forEach((cb) => cb());
  waiting.clear();
}

/** Run cb once the preloader has finished (immediately if it already has). */
export function onIntroDone(cb: () => void) {
  if (introDone) {
    cb();
    return () => {};
  }
  waiting.add(cb);
  return () => waiting.delete(cb);
}

/** Masked line reveal: children `.mask > span` slide up from below. */
export function revealLines(scope: Element | string, opts: gsap.TweenVars = {}) {
  return gsap.from(gsap.utils.toArray<HTMLElement>(".mask > span", scope as Element), {
    yPercent: 110,
    duration: 1.2,
    stagger: 0.08,
    ...opts,
  });
}
