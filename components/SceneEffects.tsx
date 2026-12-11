"use client";

import { useEffect, useRef, useState } from "react";

const RAYS: [number, number][] = [
  [-80, 0.9], [-28, 0.7], [12, 0.55], [58, 0.8], [105, 0.6],
  [150, 0.75], [198, 0.5], [240, 0.85], [290, 0.6],
];

const NAV = [
  { href: "#services", label: "Services", optional: true },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Fixed chrome (bars, light, flares, grain) plus scroll-driven scene logic. */
export default function SceneEffects() {
  const sunRef = useRef<HTMLDivElement>(null);
  const flareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scene, setScene] = useState(1);
  const [total, setTotal] = useState(7);
  const [activeId, setActiveId] = useState("");
  const [clock, setClock] = useState("--:--");

  // Nairobi clock
  useEffect(() => {
    const tick = () => {
      try {
        setClock(
          new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Nairobi", hour: "2-digit", minute: "2-digit" }),
        );
      } catch {
        /* ignore */
      }
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  // Reveal scenes + move the light
  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    setTotal(scenes.length);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.18 },
    );
    scenes.forEach((s) => io.observe(s));
    requestAnimationFrame(() => scenes[0]?.classList.add("in"));

    const frame = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const y = window.scrollY;

      let cur = 0;
      scenes.forEach((s, i) => {
        if (s.getBoundingClientRect().top < H * 0.5) cur = i;
      });
      setScene(cur + 1);
      setActiveId(scenes[cur]?.dataset.nav ?? "");

      const sun = sunRef.current;
      if (sun) {
        const t = Math.min(1, y / (H * 0.9));
        const e = t * t * (3 - 2 * t);
        const d0 = Math.min(W * 0.46, H * 0.4, 300);
        const d1 = W < 640 ? 44 : Math.min(84, W * 0.16);
        const d = lerp(d0, d1, e);
        const x = lerp(W / 2 - d / 2, W - d - Math.max(W * 0.03, 16), e);
        const yy = lerp(Math.max(70, H * 0.34 - d / 2), 64, e);
        sun.style.setProperty("--d", `${d}px`);
        sun.style.setProperty("--x", `${x}px`);
        sun.style.setProperty("--y", `${yy}px`);
        sun.style.setProperty("--ro", String(1 - e * 0.6));
        sun.style.opacity = W < 640 ? String(1 - e) : "1";

        const doc = document.documentElement.scrollHeight - H;
        const p = doc > H ? Math.min(1, Math.max(0, (y - H) / (doc - H))) : 0;
        sun.style.setProperty("--so", String(Math.min(1, p * 2.2) * 0.92));
        sun.style.setProperty("--sx", `${lerp(-120, -24, p)}%`);
        flareRefs.current.forEach((f) => f?.style.setProperty("--fo", String(e * 0.9)));
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", frame);
    frame();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", frame);
      cancelAnimationFrame(raf);
    };
  }, []);

  const flares = [
    { cls: "left-[21%] top-[66%] size-11 bg-[#bfe8d455]" },
    { cls: "left-[63%] top-[38%] size-7 bg-[#ffffff66] border border-[#ffffff88]" },
    { cls: "left-[68%] top-[34%] size-[22px] bg-[#f3d27a66]" },
  ];

  return (
    <>
      {/* light */}
      <div ref={sunRef} aria-hidden className="sun pointer-events-none fixed left-0 top-0 z-0 rounded-full">
        <div className="sun-halo absolute -inset-[60%] rounded-full" />
        <div className="sun-rays absolute -inset-[45%]">
          {RAYS.map(([a, l]) => (
            <i key={a} style={{ transform: `rotate(${a}deg) scaleX(${l})` }} />
          ))}
        </div>
        <div className="sun-core absolute inset-0 overflow-hidden rounded-full">
          <div className="sun-shade absolute inset-0 rounded-full" />
        </div>
      </div>
      {flares.map((f, i) => (
        <div
          key={i}
          ref={(el) => { flareRefs.current[i] = el; }}
          aria-hidden
          className={`flare pointer-events-none fixed z-0 hidden rounded-full sm:block ${f.cls}`}
        />
      ))}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[1] opacity-35 mix-blend-multiply" />

      {/* top bar */}
      <header className="fixed inset-x-0 top-0 z-10 flex h-12 items-center gap-4 bg-black px-[max(3vw,16px)] text-white sm:gap-6">
        <a href="#hello" className="mr-auto whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.18em] sm:text-sm">
          <span className="sm:hidden">WR</span>
          <span className="hidden sm:inline">Wallace Ralak</span>
        </a>
        <nav aria-label="Main" className="no-scrollbar flex gap-[18px] overflow-x-auto sm:gap-[30px]">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`${n.optional ? "hidden min-[440px]:inline-block" : "inline-block"} whitespace-nowrap py-3.5 text-xs uppercase tracking-[0.14em] transition-colors hover:text-white sm:text-[13px] sm:tracking-[0.2em] ${
                activeId === n.href.slice(1) ? "text-white" : "text-[#9a9a9a]"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      {/* bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-10 flex h-12 items-center justify-between gap-6 bg-black px-[max(3vw,16px)] text-[13px] text-[#bdbdbd]">
        <span>
          Scene <b className="font-medium text-white">{scene}</b> of {total}
        </span>
        <span className="hidden sm:inline">
          Mombasa, Kenya · <b className="font-medium text-white">{clock}</b> EAT
        </span>
        <a href="#contact" className="text-[13px] uppercase tracking-[0.2em] text-white">
          Start a project
        </a>
      </div>
    </>
  );
}
