"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Clock from "@/components/ui/Clock";
import Scramble from "@/components/ui/Scramble";
import { useLenis } from "@/hooks/useLenis";
import { gsap, reducedMotion, ScrollTrigger } from "@/lib/animations";
import { contact } from "@/lib/data";

const NAV = [
  { id: "services", label: "Services", n: "03" },
  { id: "work", label: "Work", n: "04" },
  { id: "itinerary", label: "Itinerary", n: "06" },
  { id: "contact", label: "Contact", n: "07" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Fixed frame around every page: name, nav, full-screen menu, leg counter, coordinates,
 * live EAT clock and scroll progress. It also switches the page theme as sections pass.
 */
export default function Chrome() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [leg, setLeg] = useState({ n: 1, total: 1, name: "" });
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Legs, theme and progress, rebuilt for each page.
  useEffect(() => {
    let triggers: ScrollTrigger[] = [];
    const raf = requestAnimationFrame(() => {
      const legs = gsap.utils.toArray<HTMLElement>("[data-leg]");
      const total = legs.length;
      const html = document.documentElement;
      html.dataset.theme = legs[0]?.dataset.theme ?? "dark";
      setLeg({ n: 1, total: Math.max(total, 1), name: legs[0]?.dataset.leg ?? "" });

      triggers = legs.map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          refreshPriority: -1,
          onToggle(self) {
            if (!self.isActive) return;
            setLeg({ n: i + 1, total, name: el.dataset.leg ?? "" });
            html.dataset.theme = el.dataset.theme ?? "dark";
          },
        }),
      );
      triggers.push(
        ScrollTrigger.create({
          start: 0,
          end: "max",
          refreshPriority: -1,
          onUpdate(self) {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            if (pct.current) pct.current.textContent = String(Math.round(self.progress * 100)).padStart(3, "0");
          },
        }),
      );
    });
    return () => {
      cancelAnimationFrame(raf);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Menu open/close animation, scroll lock, Escape and focus handling.
  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      el.style.visibility = "visible";
      if (!reducedMotion()) {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9 });
        gsap.from(el.querySelectorAll(".mask > span"), { yPercent: 110, stagger: 0.06, delay: 0.25 });
      }
      el.querySelector<HTMLElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    lenis?.start();
    document.body.style.overflow = "";
    if (el.style.visibility === "visible") {
      const done = () => {
        el.style.visibility = "hidden";
      };
      if (reducedMotion()) done();
      else gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "expo.inOut", onComplete: done });
      menuBtn.current?.focus();
    }
  }, [open, lenis]);

  function go(e: MouseEvent<HTMLAnchorElement>, id: string) {
    if (pathname !== "/") return; // let Next navigate to /#id
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setOpen(false);
    history.replaceState(null, "", `#${id}`);
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }

  return (
    <>
      {/* progress hairline */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[2px]">
        <div ref={bar} className="bg-signal h-full origin-left scale-x-0" />
      </div>

      {/* top bar */}
      <header data-chrome className="label fixed inset-x-0 top-0 z-[60] flex items-start justify-between px-[var(--gutter)] pt-5 text-white mix-blend-difference">
        <Link href="/" className="wipe leading-tight">
          <Scramble text="Wallace Ralak" />
          <span className="block opacity-60">Full-stack engineer</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.id} href={`/#${n.id}`} onClick={(e) => go(e, n.id)} className="group flex gap-2">
              <span className="opacity-50">{n.n}</span>
              <Scramble text={n.label} className="wipe" />
            </Link>
          ))}
        </nav>

        <div className="hidden text-right leading-tight lg:block">
          <span className="block">Mombasa, KE</span>
          <span className="block opacity-60">
            <Clock seconds /> EAT
          </span>
        </div>

        <button
          ref={menuBtn}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          className="-mt-2 -mr-2 cursor-pointer p-2 md:hidden"
        >
          Menu
        </button>
      </header>

      {/* bottom bar */}
      <div
        aria-hidden
        data-chrome
        className="label fixed inset-x-0 bottom-0 z-[60] hidden items-end justify-between px-[var(--gutter)] pb-5 text-white mix-blend-difference md:flex"
      >
        <span>
          Leg {pad(leg.n)} / {pad(leg.total)} <span className="opacity-60">— {leg.name}</span>
        </span>
        <span className="opacity-60">−4.0435° S, 39.6682° E</span>
        <span>
          <span ref={pct}>000</span>%
        </span>
      </div>

      {/* full-screen menu (mobile) */}
      <div
        ref={menu}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        style={{ visibility: "hidden" }}
        className="bg-signal text-ink fixed inset-0 z-[65] flex flex-col justify-between px-[var(--gutter)] pt-24 pb-8 md:hidden"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="label absolute top-3 right-[calc(var(--gutter)-8px)] cursor-pointer p-2"
        >
          Close
        </button>
        <nav aria-label="Menu" className="grid gap-1">
          {NAV.map((n) => (
            <Link
              key={n.id}
              href={`/#${n.id}`}
              onClick={(e) => go(e, n.id)}
              className="flex items-baseline gap-4 border-b border-ink/20 py-2"
            >
              <span className="label">{n.n}</span>
              <span className="mask">
                <span className="display text-[17vw]">{n.label}</span>
              </span>
            </Link>
          ))}
        </nav>
        <div className="label grid gap-2">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.whatsapp}>WhatsApp {contact.phone}</a>
          <span>
            Mombasa · <Clock seconds /> EAT
          </span>
        </div>
      </div>
    </>
  );
}
