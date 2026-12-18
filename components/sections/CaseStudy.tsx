"use client";

import Link from "next/link";
import { useRef } from "react";
import ShipmentCover from "@/components/ui/ShipmentCover";
import { gsap, MOTION_OK, onIntroDone, useGSAP } from "@/lib/animations";
import { projects } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export default function CaseStudy({ index }: { index: number }) {
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const lines = gsap.utils.toArray<HTMLElement>("[data-head] .mask > span");
        gsap.set(lines, { yPercent: 110 });
        const off = onIntroDone(() =>
          gsap.to(lines, { yPercent: 0, duration: 1.4, stagger: 0.08, delay: 0.35 }),
        );
        gsap.from("[data-cover]", {
          clipPath: "inset(30% 10% 30% 10%)",
          duration: 1.6,
          delay: 0.4,
        });
        gsap.fromTo(
          "[data-cover] [data-parallax]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-cover]", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>("[data-block]").forEach((b) =>
          gsap.from(b, { y: 40, opacity: 0, scrollTrigger: { trigger: b, start: "top 85%" } }),
        );
        return off;
      });
    },
    { scope: root, dependencies: [index] },
  );

  return (
    <div ref={root}>
      <section data-leg="Shipment" data-theme="dark" className="px-[var(--gutter)] pt-32 pb-16">
        <div className="label text-mute flex flex-wrap justify-between gap-4">
          <Link href="/#work" className="wipe-static text-fg">
            ← All shipments
          </Link>
          <span>
            Shipment {pad(index + 1)} / {pad(projects.length)} · AWB 254-{String(index + 1).padStart(3, "0")}-{p.code}
          </span>
        </div>
        <h1 data-head className="display mt-14 text-[clamp(72px,16vw,280px)]">
          <span className="mask">
            <span>
              {p.name}
              <span className="text-signal">.</span>
            </span>
          </span>
        </h1>
        <p data-head className="mt-6 max-w-[40ch] text-[clamp(20px,2vw,30px)] leading-snug">
          <span className="mask">
            <span>{p.summary}</span>
          </span>
        </p>
      </section>

      <div data-cover className="mx-[var(--gutter)] aspect-[4/3] overflow-hidden md:aspect-[21/9]">
        <ShipmentCover project={p} index={index} variant="paper" />
      </div>

      <section data-leg="Manifest" data-theme="light" className="mt-0 px-[var(--gutter)] py-24 md:py-36">
        <dl data-block className="label grid grid-cols-2 gap-x-5 gap-y-6 border-y border-line py-8 md:grid-cols-5">
          {[
            ["Client", p.engagement],
            ["Role", p.role],
            ["Year", p.year],
            ["Type", p.kind],
            ["Stack", p.stack.join(" · ")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-mute">{k}</dt>
              <dd className="mt-2 text-[12px] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 grid grid-cols-12 gap-x-5 gap-y-16">
          {[
            { n: "A", h: "The brief", body: [p.brief] },
            { n: "B", h: "What I did", body: p.did },
            { n: "C", h: "Where it landed", body: p.outcome },
          ].map((s) => (
            <div data-block key={s.h} className="col-span-12 grid grid-cols-12 gap-x-5 border-t border-line pt-8">
              <p className="label text-mute col-span-12 mb-4 md:col-span-3">
                {s.n} — {s.h}
              </p>
              <div className="col-span-12 grid gap-4 md:col-span-8 md:col-start-5">
                {s.body.map((t) => (
                  <p key={t} className="text-[clamp(22px,2.4vw,36px)] leading-[1.2]">
                    {t}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {p.links.length > 0 && (
          <ul data-block className="label mt-20 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="wipe-static" target="_blank" rel="noopener">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section data-leg="Next shipment" data-theme="dark" className="px-[var(--gutter)] py-24 md:py-36">
        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block">
          <p className="label text-mute">Next shipment →</p>
          <p className="display mt-6 text-[clamp(64px,14vw,240px)] transition-transform duration-700 group-hover:translate-x-6">
            {next.name}
            <span className="text-signal">.</span>
          </p>
          <p className="text-mute mt-4 max-w-[48ch] text-[17px]">{next.summary}</p>
        </Link>
      </section>
    </div>
  );
}
