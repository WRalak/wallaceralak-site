"use client";

import { useCursor } from "@/hooks/useCursor";

export default function Cursor() {
  const { root, dot, ring, enabled, label } = useCursor();
  if (!enabled) return null;
  return (
    <div ref={root} aria-hidden className="cursor" style={{ opacity: 0 }}>
      <div ref={ring} className="cursor-ring">
        <span>{label}</span>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
