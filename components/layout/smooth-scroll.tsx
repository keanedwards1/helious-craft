"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { startSmoothScroll } from "@/lib/scroll";

export function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced]);
  return null;
}
