"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { formatInteger } from "@/lib/format";
import { tween } from "@/lib/tween";

type AnimatedNumberProps = { value: number; format: (value: number) => string; duration?: number };

/** Counts from the old value to the new one whenever `value` changes. */
export function AnimatedNumber({ value, format, duration = 750 }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = useRef(value);
  // React renders the first value only. After that the tween owns the text.
  const [initial] = useState(() => format(value));
  const reduced = useReducedMotion();

  const write = useEffectEvent((next: number) => {
    if (ref.current) ref.current.textContent = format(next);
  });

  useEffect(() => {
    const from = target.current;
    target.current = value;
    if (reduced || from === value) {
      write(value);
      return;
    }
    return tween({ from, to: value, duration, onUpdate: (next) => write(next) });
  }, [value, duration, reduced]);

  return <span ref={ref}>{initial}</span>;
}

/** Counts up from zero the first time it scrolls into view. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { threshold: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView || reduced) return;
    return tween({
      from: 0,
      to,
      duration: 1600,
      onUpdate: (value) => (element.textContent = formatInteger(Math.round(value))),
    });
  }, [inView, reduced, to]);

  return <span ref={ref}>{formatInteger(to)}</span>;
}
