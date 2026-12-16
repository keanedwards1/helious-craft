"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap } from "@/lib/gsap";

const EFFECTS = {
  heroMedia: { from: { yPercent: 0 }, to: { yPercent: 18, scale: 1.08 }, start: "top top" },
  heroContent: { from: { yPercent: 0 }, to: { yPercent: -12, opacity: 0.2 }, start: "top top" },
  band: { from: { yPercent: -10 }, to: { yPercent: 6 }, start: "top bottom" },
};

type ScrubProps = { effect: keyof typeof EFFECTS; className?: string; children: ReactNode };

/** Ties a parallax effect to the parent section's progress through the viewport. */
export function Scrub({ effect, className, children }: ScrubProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { from, to, start } = EFFECTS[effect];
    const tween = gsap.fromTo(ref.current, from, {
      ...to,
      ease: "none",
      scrollTrigger: { trigger: ref.current.parentElement, start, end: "bottom top", scrub: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.revert();
    };
  }, [effect, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
