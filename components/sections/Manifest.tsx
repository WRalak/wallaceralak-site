"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { products, sites, type Row } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

function Table({ rows, caption, linkLabel }: { rows: Row[]; caption: string; linkLabel: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="label text-mute mb-4 text-left">{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">No.</th>
          <th scope="col">Name</th>
          <th scope="col">What it is</th>
          <th scope="col">Link</th>
        </tr>
      </thead>
      <tbody className="border-t border-line">
        {rows.map((r, i) => (
          <tr data-mrow key={r.name} className="group border-b border-line align-baseline">
            <td className="label text-mute w-[4ch] py-5 pr-3">{pad(i + 1)}</td>
            <th scope="row" className="display w-[38%] py-5 pr-4 text-[clamp(26px,3vw,46px)] font-normal transition-transform duration-500 group-hover:translate-x-2">
              {r.name}
            </th>
            <td className="text-mute hidden py-5 pr-4 text-[15px] leading-snug sm:table-cell">{r.text}</td>
            <td className="label py-5 text-right whitespace-nowrap">
              {r.href ? (
                <a href={r.href} className="wipe-static" aria-label={`${linkLabel}: ${r.name}`}>
                  {linkLabel} ↗
                </a>
              ) : (
                <span className="text-mute">Private</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Products in progress and smaller sites, laid out like a cargo manifest. */
export default function Manifest() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("table").forEach((t) =>
          gsap.from(t.querySelectorAll("[data-mrow]"), {
            opacity: 0,
            y: 24,
            stagger: 0.05,
            scrollTrigger: { trigger: t, start: "top 80%" },
          }),
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="manifest" data-leg="Manifest" data-theme="light" className="px-[var(--gutter)] py-28 md:py-40">
      <div className="grid grid-cols-12 items-end gap-5">
        <p className="label text-mute col-span-12 md:col-span-3">
          <span className="index text-[15px]">05</span> / 07 — Manifest
        </p>
        <h2 className="display col-span-12 text-[clamp(56px,9vw,160px)] md:col-span-9">
          In the <em>workshop</em>
        </h2>
      </div>
      <div className="mt-16 grid gap-20 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <Table rows={products} caption="Products I'm building — code on GitHub" linkLabel="Code" />
        </div>
        <div className="lg:col-span-9 lg:col-start-4">
          <Table rows={sites} caption="Also built and deployed" linkLabel="Visit" />
        </div>
      </div>
    </section>
  );
}
