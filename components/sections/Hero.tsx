"use client";

import { useRef } from "react";
import Clock from "@/components/ui/Clock";
import MagneticButton from "@/components/ui/MagneticButton";
import { gsap, MOTION_OK, onIntroDone, useGSAP } from "@/lib/animations";
import { hero } from "@/lib/data";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const lines = gsap.utils.toArray<HTMLElement>(".mask > span");
        const fades = gsap.utils.toArray<HTMLElement>("[data-fade]");
        gsap.set(lines, { yPercent: 110 });
        gsap.set(fades, { autoAlpha: 0, y: 18 });

        const off = onIntroDone(() => {
          gsap
            .timeline()
            .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.1 })
            .to(fades, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.5);
        });

        // the headline drifts and dims as you leave
        gsap.to("[data-headline]", {
          yPercent: -12,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return off;
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-leg="Departure"
      data-theme="dark"
      className="relative flex min-h-svh flex-col justify-end px-[var(--gutter)] pt-24 pb-16 md:pb-16"
    >
      <p data-fade className="label text-mute mb-6 flex flex-wrap gap-x-6 gap-y-1 md:mb-10">
        <span>Wallace Ralak</span>
        <span>Full-stack software engineer</span>
        <span className="text-signal">● Open for projects</span>
      </p>

      <h1 data-headline className="display text-[clamp(64px,min(15vw,21svh),280px)] max-md:text-[clamp(64px,19vw,140px)]">
        <span className="sr-only">Wallace Ralak: </span>
        {hero.lines.map((l, i) => (
          <span key={l} className={`mask ${i === 1 ? "italic md:pl-[12vw]" : ""}`}>
            <span>
              {i === hero.lines.length - 1 ? (
                <>
                  {l.slice(0, -1)}
                  <span className="text-signal">{l.slice(-1)}</span>
                </>
              ) : (
                l
              )}
            </span>
          </span>
        ))}
      </h1>

      <div className="mt-10 grid grid-cols-12 items-end gap-x-5 gap-y-8">
        <p className="col-span-12 max-w-[34ch] text-[clamp(17px,1.5vw,21px)] leading-snug md:col-span-5">
          {hero.proposition}
        </p>

        <dl data-fade className="label col-span-8 grid gap-1.5 md:col-span-4 md:col-start-7">
          {[
            ["Origin", "MBA · Mombasa, Kenya"],
            ["Destination", "Anywhere online"],
            ["Local time", null],
          ].map(([k, v]) => (
            <div key={k} className="border-line grid grid-cols-[14ch_1fr] gap-x-2 border-b pb-1.5">
              <dt className="text-mute">{k}</dt>
              <dd>{v ?? <><Clock seconds /> EAT</>}</dd>
            </div>
          ))}
        </dl>

        <div data-fade className="col-span-4 flex justify-end md:col-span-2 md:col-start-11">
          <MagneticButton href="/#contact">Start a project</MagneticButton>
        </div>
      </div>
    </section>
  );
}
