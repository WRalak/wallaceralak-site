"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { itinerary } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

/** Experience written as one flight itinerary out of Mombasa, with a path that draws as you scroll. */
export default function Itinerary() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-path]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-legs]", start: "top 70%", end: "bottom 70%", scrub: 0.5 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-legrow]").forEach((row) => {
          gsap.from(row.querySelectorAll("[data-in]"), {
            opacity: 0,
            x: 30,
            stagger: 0.06,
            scrollTrigger: { trigger: row, start: "top 75%" },
          });
          gsap.from(row.querySelector("[data-dot]"), {
            scale: 0,
            ease: "back.out(3)",
            scrollTrigger: { trigger: row, start: "top 70%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="itinerary" data-leg="Itinerary" data-theme="dark" className="px-[var(--gutter)] py-28 md:py-40">
      <div className="grid grid-cols-12 items-end gap-5">
        <p className="label text-mute col-span-12 md:col-span-3">
          <span className="index text-signal text-[15px]">06</span> / 07 — Itinerary
        </p>
        <h2 className="display col-span-12 text-[clamp(56px,9vw,160px)] md:col-span-9">
          Kenya · UK · <br className="hidden md:block" />
          Estonia · <em>Cameroon</em>
        </h2>
      </div>

      <ol data-legs className="relative mt-16 md:mt-24">
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[calc(25%+27px)]" />
        <span
          aria-hidden
          data-path
          className="bg-signal absolute top-2 bottom-2 left-[7px] w-[2px] origin-top md:left-[calc(25%+26.5px)]"
        />
        {itinerary.map((l, i) => (
          <li
            key={l.company}
            data-legrow
            className="relative grid grid-cols-[24px_1fr] gap-x-5 border-b border-line py-8 md:grid-cols-[25%_24px_1fr_auto] md:py-10"
          >
            <span data-in className="label text-mute col-start-2 md:col-start-1">
              Leg {pad(i + 1)} · {l.when}
            </span>
            <span
              data-dot
              aria-hidden
              className="bg-signal row-span-3 row-start-1 mt-1 size-[15px] rounded-full ring-4 ring-[var(--bg)] md:col-start-2 md:row-span-1"
            />
            <div data-in className="col-start-2 md:col-start-3">
              <p className="display text-[clamp(30px,4vw,64px)]">
                MBA <span className="text-signal">→</span> {l.to}
              </p>
              <h3 className="mt-2 text-[19px]">{l.company}</h3>
              <p className="text-mute text-[15px]">{l.role}</p>
            </div>
            <span data-in className="label text-mute col-start-2 mt-3 md:col-start-4 md:mt-0 md:text-right">
              {l.place}
            </span>
          </li>
        ))}
      </ol>

      <p className="text-mute mt-12 max-w-[60ch] text-[15px] leading-relaxed md:ml-[25%]">
        Computer Information Systems, Kenya Methodist University, Mombasa Campus. Before software: air cargo
        customer care and freight logistics.
      </p>
    </section>
  );
}
