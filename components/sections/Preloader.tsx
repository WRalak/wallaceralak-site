"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, markIntroDone, reducedMotion } from "@/lib/animations";

const MANIFEST = [
  ["Shipper", "Wallace Ralak"],
  ["Origin", "MBA · Mombasa, KE"],
  ["Contents", "Web · Mobile · Payments · AI"],
  ["Handling", "Checked, tracked, on time"],
  ["Status", "Cleared for departure"],
];

const KEY = "wr-intro-seen";

/**
 * First visit in a session: a manifest prints line by line while a counter runs 0 → 100,
 * then the curtain lifts. Later visits (and reduced motion) skip straight to the page.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: just play it */
    }

    const finish = () => {
      setGone(true);
      markIntroDone();
    };

    if (seen || reducedMotion()) {
      gsap.to(el, { autoAlpha: 0, duration: 0.35, ease: "power2.out", onComplete: finish });
      return;
    }

    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(el.querySelectorAll("[data-line]"), { autoAlpha: 0, x: -12, stagger: 0.09, duration: 0.4 }, 0)
      .to(
        counter,
        {
          v: 100,
          duration: 1.15,
          ease: "power3.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0,
      )
      .to(el.querySelector("[data-stamp]"), { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.5, ease: "back.out(2)" }, 1.0)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.3)
      .add(markIntroDone, 1.45)
      .add(finish);

    return () => {
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="preloader bg-ink text-paper fixed inset-0 z-[95] flex flex-col justify-between px-[var(--gutter)] py-6"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="label flex justify-between">
        <span>Air waybill · WR-254-MBA</span>
        <span>Loading manifest</span>
      </div>

      <dl className="label grid max-w-[520px] gap-2">
        {MANIFEST.map(([k, v]) => (
          <div key={k} data-line className="grid grid-cols-[9ch_1fr] gap-4 border-b border-white/15 pb-2">
            <dt className="opacity-50">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end justify-between">
        <span
          data-stamp
          className="label border-signal text-signal invisible scale-150 border-2 px-3 py-2 text-[13px]"
        >
          Cleared
        </span>
        <span ref={count} className="display text-[clamp(96px,22vw,320px)] leading-[0.8] tabular-nums">
          000
        </span>
      </div>
    </div>
  );
}
