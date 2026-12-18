"use client";

import Link from "next/link";
import { useRef } from "react";
import ShipmentCover from "@/components/ui/ShipmentCover";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { projects } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live work: a pinned horizontal run of case-study tiles on desktop, a vertical stack on phones. */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const run = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        // parallax inside each cover's mask, driven by the horizontal run
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
          gsap.fromTo(
            tile.querySelector("[data-parallax]"),
            { xPercent: 14 },
            {
              xPercent: -14,
              ease: "none",
              scrollTrigger: {
                trigger: tile,
                containerAnimation: run,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });

      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
          gsap.from(tile.querySelector("[data-reveal]"), {
            clipPath: "inset(100% 0 0 0)",
            duration: 1.3,
            scrollTrigger: { trigger: tile, start: "top 85%" },
          });
          gsap.fromTo(
            tile.querySelector("[data-parallax]"),
            { yPercent: 10 },
            { yPercent: -10, ease: "none", scrollTrigger: { trigger: tile, scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="work"
      data-leg="Live work"
      data-theme="dark"
      className="relative overflow-hidden lg:motion-safe:h-svh"
    >
      <div
        ref={track}
        className="flex flex-col gap-16 px-[var(--gutter)] py-28 lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:items-center lg:motion-safe:gap-[4vw] lg:motion-safe:py-0 lg:motion-safe:pr-[10vw]"
      >
        {/* intro panel */}
        <div className="shrink-0 lg:w-[34vw]">
          <p className="label text-mute">
            <span className="index text-signal text-[15px]">04</span> / 07 — Live work
          </p>
          <h2 className="display mt-6 text-[clamp(56px,9vw,168px)]">
            Live <br />
            <em>shipments</em>
          </h2>
          <p className="text-mute mt-6 max-w-[34ch] text-[17px] leading-snug">
            {pad(projects.length)} products in production, from group travel to AI tooling. Open any waybill for the
            full case study.
          </p>
          <p className="label mt-8 hidden lg:motion-safe:block">Scroll →</p>
        </div>

        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-tile
            data-cursor="View"
            className="tile group block shrink-0 lg:w-[min(58vw,92vh)]"
          >
            <div data-reveal className="aspect-[4/3] overflow-hidden lg:aspect-[16/10]">
              <ShipmentCover project={p} index={i} variant={i % 2 ? "paper" : "ink"} />
            </div>
            <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-1">
              <span className="index text-signal text-[clamp(28px,3vw,44px)]">{pad(i + 1)}</span>
              <h3 className="display text-[clamp(36px,4.2vw,72px)]">
                <span className="wipe">{p.name}</span>
              </h3>
              <span className="label text-mute text-right">
                {p.kind}
                <br />
                {p.year}
              </span>
              <p className="text-mute col-start-2 col-end-4 max-w-[52ch] text-[15px] leading-snug">{p.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
