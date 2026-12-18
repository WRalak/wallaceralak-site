"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { FINE_POINTER } from "@/lib/animations";

const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

/** Loads the custom cursor only on devices with a mouse or trackpad. */
export default function LazyCursor() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const id = requestIdleCallback?.(() => setFine(window.matchMedia(FINE_POINTER).matches)) ?? 0;
    return () => cancelIdleCallback?.(id);
  }, []);
  return fine ? <Cursor /> : null;
}
