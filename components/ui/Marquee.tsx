"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/animations";

/** Endless strip that speeds up (and flips direction) with scroll velocity. */
export default function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          onUpdate(self) {
            dir = self.direction;
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6);
            gsap.to(loop, { timeScale: boost * dir, duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
        });
        return () => st.kill();
      });
    },
    { scope: track },
  );

  const row = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy === 1}>
      {items.map((t) => (
        <span key={t + copy} className="flex items-center">
          <span className="display px-[0.35em] text-[clamp(44px,8vw,120px)] italic">{t}</span>
          <span className="text-signal text-[clamp(20px,3vw,40px)]">✶</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden border-y border-line py-[1.2vw] ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
