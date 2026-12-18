"use client";

import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

/** The page's Lenis instance, or null when smooth scroll is off (reduced motion, before mount). */
export function useLenis() {
  return useContext(LenisContext);
}
