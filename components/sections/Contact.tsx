"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import Clock from "@/components/ui/Clock";
import CopyEmail from "@/components/ui/CopyEmail";
import { useLenis } from "@/hooks/useLenis";
import { gsap, MOTION_OK, useGSAP } from "@/lib/animations";
import { contact, topics } from "@/lib/data";

const field =
  "peer w-full rounded-none border-0 border-b border-ink/40 bg-transparent px-0 pt-6 pb-2 text-[18px] text-ink outline-none transition-colors focus:border-ink placeholder:text-transparent";
const floating =
  "label pointer-events-none absolute left-0 top-6 origin-left text-ink/70 transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]";

function Field({ id, label, type = "text", auto }: { id: string; label: string; type?: string; auto?: string }) {
  return (
    <div className="relative">
      <input id={id} name={id} type={type} autoComplete={auto} required placeholder=" " className={field} />
      <label htmlFor={id} className={floating}>
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [state, setState] = useState<"idle" | "error" | "sent">("idle");

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".mask > span", {
          yPercent: 110,
          stagger: 0.1,
          duration: 1.3,
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      });
    },
    { scope: root },
  );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Project enquiry: ${topic}`,
    )}&body=${encodeURIComponent(body)}`;
    setState("sent");
  }

  return (
    <section
      ref={root}
      id="contact"
      data-leg="Arrival"
      data-theme="signal"
      className="text-ink relative px-[var(--gutter)] pt-28 pb-10 md:pt-40"
    >
      <p className="label">
        <span className="index text-[15px]">07</span> / 07 — Arrival
      </p>
      <h2 className="display mt-6 text-[clamp(64px,14vw,260px)]">
        <span className="mask">
          <span>Let&apos;s ship</span>
        </span>
        <span className="mask">
          <span>
            <em>something.</em>
          </span>
        </span>
      </h2>

      <div className="mt-14 md:mt-20">
        <CopyEmail email={contact.email} />
      </div>

      <div className="mt-20 grid grid-cols-12 gap-x-5 gap-y-14 border-t border-ink/25 pt-12">
        <div className="label col-span-12 grid content-start gap-3 md:col-span-4">
          <p className="text-[13px]">{contact.responseTime}.</p>
          <p className="text-ink/70">
            It&apos;s <Clock /> in Mombasa right now.
          </p>
          <ul className="mt-6 grid gap-2">
            <li>
              <a href={contact.whatsapp} className="wipe-static">
                WhatsApp {contact.phone} ↗
              </a>
            </li>
            <li>
              <a href={contact.linkedin} className="wipe-static">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={contact.github} className="wipe-static">
                GitHub ↗
              </a>
            </li>
          </ul>
        </div>

        {state === "sent" ? (
          <div role="status" className="col-span-12 md:col-span-7 md:col-start-6">
            <p className="label">Manifest ready ✓</p>
            <p className="display mt-4 text-[clamp(36px,4vw,64px)]">Your email app should open with the message filled in.</p>
            <p className="mt-4 text-[17px]">
              If it didn&apos;t, email {contact.email} or WhatsApp {contact.phone}. {contact.responseTime}.
            </p>
            <button type="button" onClick={() => setState("idle")} className="label wipe-static mt-6 cursor-pointer">
              Write another message
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="col-span-12 grid gap-8 md:col-span-7 md:col-start-6">
            <div className="grid gap-8 sm:grid-cols-2">
              <Field id="name" label="Your name" auto="name" />
              <Field id="email" label="Email" type="email" auto="email" />
            </div>
            <div className="relative">
              <label htmlFor="topic" className="label text-ink/70 block text-[10px]">
                What do you need?
              </label>
              <select
                id="topic"
                name="topic"
                className={`${field} bg-signal cursor-pointer appearance-none pt-2 pr-8`}
              >
                {topics.map((t) => (
                  <option key={t} className="bg-signal text-ink">
                    {t}
                  </option>
                ))}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-0 bottom-3 text-[18px]">
                ↓
              </span>
            </div>
            <div className="relative">
              <textarea id="message" name="message" required placeholder=" " rows={4} className={`${field} resize-y`} />
              <label htmlFor="message" className={floating}>
                What are you building, and by when?
              </label>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <p role="status" className="label min-h-[1.4em]">
                {state === "error" ? "Please add your name, a valid email and a message." : ""}
              </p>
              <button
                type="submit"
                className="label bg-ink text-paper hover:text-signal min-h-12 cursor-pointer px-8 transition-colors"
              >
                Send enquiry →
              </button>
            </div>
          </form>
        )}
      </div>

      <footer className="label mt-28 grid grid-cols-2 gap-4 border-t border-ink/25 pt-6 md:grid-cols-3 lg:grid-cols-4">
        <span>© {new Date().getFullYear()} Wallace Ralak</span>
        <span>Mombasa, Kenya</span>
        <span className="hidden lg:block">−4.0435° S, 39.6682° E</span>
        <Link
          href="/#top"
          onClick={(e) => {
            e.preventDefault();
            if (lenis) lenis.scrollTo(0, { duration: 2 });
            else window.scrollTo({ top: 0 });
          }}
          className="wipe justify-self-end"
        >
          Back to departure ↑
        </Link>
      </footer>
    </section>
  );
}
