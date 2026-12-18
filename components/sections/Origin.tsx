"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { proof } from "@/lib/data";

// Equirectangular projection for lon -20…60, lat 65…-15 into an 800×800 box.
const P = (lon: number, lat: number) => [(lon + 20) * 10, (65 - lat) * 10] as const;
const MBA = P(39.6682, -4.0435);
const svgLabel = { fontFamily: "var(--font-mono)", letterSpacing: "0.06em", textTransform: "uppercase" } as const;
const STOPS = [
  { code: "TLL", name: "Tallinn, EE", at: P(24.75, 59.44), ctrl: [700, 330], label: "Kontorva" },
  { code: "GB", name: "United Kingdom", at: P(-0.13, 51.51), ctrl: [430, 360], label: "Valhko" },
  { code: "NSI", name: "Yaoundé, CM", at: P(11.52, 3.87), ctrl: [470, 560], label: "Gracify" },
];

function RouteMap() {
  return (
    <svg viewBox="0 0 800 800" className="h-auto w-full overflow-visible" role="img" aria-labelledby="route-title">
      <title id="route-title">
        Route map: lines from Mombasa to Tallinn, the United Kingdom and Yaoundé, the places Wallace has shipped
        software for.
      </title>
      {/* graticule */}
      <g stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={800} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 100} x2={800} y2={i * 100} />
        ))}
      </g>
      <line x1="0" y1="650" x2="800" y2="650" stroke="var(--mute)" strokeDasharray="2 6" />
      <text x="8" y="642" style={svgLabel} fill="var(--mute)" fontSize="18">
        EQUATOR 0°
      </text>

      {STOPS.map((s) => {
        const d = `M${MBA[0]},${MBA[1]} Q${s.ctrl[0]},${s.ctrl[1]} ${s.at[0]},${s.at[1]}`;
        return (
          <g key={s.code}>
            <path d={d} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="3 7" />
            <path data-route d={d} pathLength={1} fill="none" stroke="var(--color-signal)" strokeWidth="2" />
            <g data-stop style={{ transformOrigin: `${s.at[0]}px ${s.at[1]}px`, transformBox: "view-box" }}>
              <circle cx={s.at[0]} cy={s.at[1]} r="6" fill="var(--fg)" />
              <circle cx={s.at[0]} cy={s.at[1]} r="14" fill="none" stroke="var(--fg)" strokeOpacity=".4" />
              <text x={s.at[0] + 22} y={s.at[1] - 4} fill="var(--fg)" fontSize="22" style={svgLabel}>
                {s.code} · {s.name}
              </text>
              <text x={s.at[0] + 22} y={s.at[1] + 22} fill="var(--mute)" fontSize="18" style={svgLabel}>
                {s.label}
              </text>
            </g>
          </g>
        );
      })}

      <circle cx={MBA[0]} cy={MBA[1]} r="9" fill="var(--color-signal)" />
      <circle data-pulse cx={MBA[0]} cy={MBA[1]} r="9" fill="none" stroke="var(--color-signal)" />
      <text x={MBA[0] - 22} y={MBA[1] + 7} textAnchor="end" fill="var(--fg)" fontSize="22" style={svgLabel}>
        MBA · Mombasa
      </text>
    </svg>
  );
}

export default function Origin() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: pin.current, start: "top top", end: "+=130%", pin: true, scrub: 0.8 },
          defaults: { ease: "none" },
        });
        tl.fromTo("[data-route]", { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0, stagger: 0.25, duration: 1 })
          .from("[data-stop]", { scale: 0, opacity: 0, stagger: 0.25, duration: 0.3, ease: "back.out(2)" }, 0.75);
      });
      mm.add(MOTION_OK, () => {
        gsap.from("[data-copy] > *", {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-copy]", start: "top 80%" },
        });
      });
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: "[data-map]", start: "top 85%", end: "bottom 60%", scrub: 0.8 } })
          .fromTo("[data-route]", { strokeDashoffset: 1, strokeDasharray: 1 }, { strokeDashoffset: 0, stagger: 0.2, ease: "none" })
          .from("[data-stop]", { scale: 0, opacity: 0, stagger: 0.2 }, 0.5);
      });
      mm.add(MOTION_OK, () => {
        gsap.to("[data-pulse]", {
          attr: { r: 30 },
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          ease: "power2.out",
          transformOrigin: "center",
        });
        gsap.from("[data-proof] > *", {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-proof]", start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="origin" data-leg="Origin" data-theme="dark" className="relative">
      <div ref={pin} className="grid min-h-svh grid-cols-12 items-center gap-x-5 gap-y-10 px-[var(--gutter)] py-24">
        <div data-copy className="col-span-12 lg:col-span-5">
          <p className="label text-mute">
            <span className="index text-signal text-[15px]">02</span> / 07 — Origin
          </p>
          <h2 className="display mt-6 text-[clamp(48px,7vw,124px)]">
            From cargo <em className="text-mute">&amp;</em> freight <br />
            to code.
          </h2>
          <p className="mt-8 max-w-[38ch] text-[clamp(17px,1.4vw,20px)] leading-snug">
            “Software should arrive the way cargo does: checked, on time, and in one piece.”
          </p>
          <p className="text-mute mt-4 max-w-[44ch] text-[15px] leading-relaxed">
            Before software I worked in air cargo customer care and freight logistics. The habits came with me:
            every release has a manifest, every change is tracked, and nothing leaves until it&apos;s checked.
          </p>
        </div>
        <div data-map className="col-span-12 lg:col-span-6 lg:col-start-7">
          <RouteMap />
        </div>
      </div>

      <dl data-proof className="grid grid-cols-2 border-t border-line md:grid-cols-4">
        {proof.map((p) => (
          <div key={p.label} className="border-line border-b px-[var(--gutter)] py-8 md:border-r md:border-b-0 md:px-6 md:first:pl-[var(--gutter)]">
            <dt className="display text-[clamp(56px,7vw,112px)]">{p.figure}</dt>
            <dd className="label text-mute mt-3 max-w-[24ch]">{p.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
