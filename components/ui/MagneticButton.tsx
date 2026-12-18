"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";

/** Round signal-orange call to action that leans toward the pointer. */
export default function MagneticButton({
  href,
  children,
  size = "clamp(118px, 12vw, 168px)",
}: {
  href: string;
  children: ReactNode;
  size?: string;
}) {
  const ref = useMagnetic<HTMLAnchorElement>(0.4);
  return (
    <Link
      ref={ref}
      href={href}
      data-cursor="Go"
      style={{ width: size, height: size }}
      className="group bg-signal text-ink relative grid shrink-0 place-items-center rounded-full text-center"
    >
      <span className="label max-w-[9ch] text-[12px] leading-tight transition-transform duration-500 group-hover:scale-110">
        {children}
      </span>
    </Link>
  );
}
