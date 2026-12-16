"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const COUNT_MS = 1300;
const FAILSAFE_MS = 3200;

export function Preloader() {
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    if (reduced) {
      root.classList.add("is-loaded");
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      root.classList.add("is-loaded");
      timers.push(setTimeout(() => setGone(true), 1200));
    };
    const start = performance.now();
    let frame = requestAnimationFrame(function count(now) {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (numberRef.current) numberRef.current.textContent = String(Math.round(eased * 100));
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      if (progress < 1) frame = requestAnimationFrame(count);
      else timers.push(setTimeout(finish, 150));
    });
    // Animation frames stop in background tabs, so never leave the page covered.
    timers.push(setTimeout(finish, FAILSAFE_MS));

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [reduced]);

  if (gone || reduced) return null;

  return (
    <div id="loader" aria-hidden="true">
      <div className="flex items-center gap-3">
        <Logo />
      </div>
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-xs text-[14px] text-white/50">
          {"Solar, built like it's going on our own roof."}
        </p>
        <span ref={numberRef} className="num text-[clamp(4rem,12vw,10rem)] leading-[.8]">
          0
        </span>
      </div>
      <span
        ref={barRef}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#D95D24]"
      />
    </div>
  );
}
