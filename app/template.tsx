"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";

/** Runs on every route change: a signal-orange panel wipes away to reveal the new page. */
export default function Template({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        panel.current,
        { clipPath: "inset(0 0 0% 0)" },
        { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut", delay: 0.05 },
      );
    });
  });

  return (
    <>
      <div
        ref={panel}
        aria-hidden
        className="bg-signal pointer-events-none fixed inset-0 z-[85]"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      />
      {children}
    </>
  );
}
