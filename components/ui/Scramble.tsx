"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/animations";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/→·#";

/**
 * Text that scrambles through random glyphs when its link or button is hovered or focused.
 * Screen readers always get the plain text.
 */
export default function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>("a, button");
    if (!el || !host || reducedMotion()) return;
    let raf = 0;

    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const dur = 420;
      const frame = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const settled = Math.floor(p * text.length);
        el.textContent = text
          .split("")
          .map((c, i) => (i < settled || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("");
        if (p < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    host.addEventListener("pointerenter", run);
    host.addEventListener("focus", run);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointerenter", run);
      host.removeEventListener("focus", run);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {text}
      </span>
    </span>
  );
}
