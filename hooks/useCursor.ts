"use client";

import { useEffect, useRef, useState } from "react";
import { FINE_POINTER, gsap, reducedMotion } from "@/lib/animations";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary";

/**
 * Dot follows the pointer exactly, ring lags behind.
 * Elements with data-cursor="View" (etc.) turn the ring into a label.
 * Off on touch screens and when reduced motion is on.
 */
export function useCursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const update = () => setEnabled(mq.matches && !reducedMotion());
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current || !root.current) return;
    document.documentElement.classList.add("has-cursor");
    const el = root.current;
    gsap.set([dot.current, ring.current], { x: -100, y: -100 });

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "none" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "none" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      el.style.opacity = "1";
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      const text = labelled?.dataset.cursor ?? "";
      setLabel(text);
      el.classList.toggle("is-label", !!text);
      el.classList.toggle("is-hover", !text && !!t?.closest(INTERACTIVE));
    };
    const hide = () => (el.style.opacity = "0");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", hide);
    };
  }, [enabled]);

  return { root, dot, ring, enabled, label };
}
