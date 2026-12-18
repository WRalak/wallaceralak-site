"use client";

import { useRef, useState } from "react";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { offers, tags } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-row]", {
          yPercent: 60,
          opacity: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-rows]", start: "top 80%" },
        });
      });
      // floating preview card that follows the pointer over the list
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const card = preview.current;
        const list = root.current?.querySelector<HTMLElement>("[data-rows]");
        if (!card || !list) return;
        const xTo = gsap.quickTo(card, "x", { duration: 0.7, ease: "power3.out" });
        const yTo = gsap.quickTo(card, "y", { duration: 0.7, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          xTo(e.clientX + 24);
          yTo(e.clientY - 90);
        };
        const enter = () => gsap.to(card, { autoAlpha: 1, scale: 1, rotate: -4, duration: 0.5 });
        const leave = () => gsap.to(card, { autoAlpha: 0, scale: 0.6, rotate: 0, duration: 0.4 });
        gsap.set(card, { autoAlpha: 0, scale: 0.6 });
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerenter", enter);
        list.addEventListener("pointerleave", leave);
        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerenter", enter);
          list.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="services"
      data-leg="Services"
      data-theme="light"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="grid grid-cols-12 items-end gap-5">
        <p className="label text-mute col-span-12 md:col-span-3">
          <span className="index text-[15px]">03</span> / 07 — Services
        </p>
        <h2 className="display col-span-12 text-[clamp(56px,9vw,160px)] md:col-span-9">
          What I <em>ship</em>
        </h2>
      </div>

      <div data-rows className="mt-14 border-t border-line md:mt-20">
        {offers.map((o, i) => {
          const isOpen = open === i;
          return (
            <div key={o.title} data-row className="border-b border-line" onPointerEnter={() => setHover(i)}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`offer-${i}`}
                  data-cursor={isOpen ? "Close" : "Open"}
                  className="group grid w-full cursor-pointer grid-cols-[3.5ch_1fr_auto] items-baseline gap-4 py-6 text-left md:grid-cols-[3fr_9fr_auto] md:py-8"
                >
                  <span className="label text-mute">{pad(i + 1)}</span>
                  <span className="display text-[clamp(38px,6.4vw,112px)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4">
                    {o.title}
                  </span>
                  <span
                    aria-hidden
                    className={`display text-[clamp(32px,4vw,64px)] transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={`offer-${i}`}
                role="region"
                aria-label={o.title}
                className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-12 gap-5 pb-10">
                    <p className="col-span-12 max-w-[46ch] text-[clamp(17px,1.5vw,22px)] leading-snug md:col-span-5 md:col-start-4">
                      {o.text}
                    </p>
                    <div className="col-span-12 md:col-span-4">
                      <ul className="flex flex-wrap gap-2">
                        {o.stack.map((s) => (
                          <li key={s} className="label border border-line px-2.5 py-1.5">
                            {s}
                          </li>
                        ))}
                      </ul>
                      <p className="label text-mute mt-4">Covers: {o.covers}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-12 gap-5">
        <p className="label text-mute col-span-12 md:col-span-3">Also on the manifest</p>
        <ul className="col-span-12 flex flex-wrap gap-x-6 gap-y-2 md:col-span-9">
          {tags.map((t) => (
            <li key={t} className="label">
              <span className="text-signal">✶</span> {t}
            </li>
          ))}
        </ul>
      </div>

      {/* pointer-following preview (desktop only) */}
      <div
        ref={preview}
        aria-hidden
        className="bg-signal text-ink pointer-events-none fixed top-0 left-0 z-50 hidden w-[220px] p-4 [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{ visibility: "hidden" }}
      >
        <div className="label flex justify-between">
          <span>Class {pad(hover + 1)}</span>
          <span>MBA →</span>
        </div>
        <div className="display mt-3 text-[96px] leading-[0.8]">{pad(hover + 1)}</div>
        <div className="label mt-3 border-t border-ink/30 pt-2">{offers[hover]?.stack.slice(0, 3).join(" · ")}</div>
      </div>
    </section>
  );
}
