"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { REVEAL, useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** The handle nudges both ways once, to show that it can be dragged. */
const HINT_POSITIONS = [68, 32, 50];
const HINT_STEP_MS = 700;
const HINT_TOTAL_MS = 3000;
const HINT_EASING = ".7s cubic-bezier(.16,1,.3,1)";

const TAG =
  "pointer-events-none absolute top-4 rounded-[3px] px-4 py-2 text-[12px] font-medium uppercase tracking-[0.12em] sm:top-6";

export function ComparisonSlider({ before, after }: { before: ReactNode; after: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useInView(ref, REVEAL);
  const centered = useInView(ref, { threshold: 0.6 });
  const reduced = useReducedMotion();
  const [position, setPosition] = useState(50);
  const [hintDone, setHintDone] = useState(false);
  const hinting = centered && !reduced && !hintDone;

  useEffect(() => {
    if (!hinting) return;
    const timers = HINT_POSITIONS.map((next, index) =>
      setTimeout(() => setPosition(next), HINT_STEP_MS * (index + 1)),
    );
    timers.push(setTimeout(() => setHintDone(true), HINT_TOTAL_MS));
    return () => timers.forEach(clearTimeout);
  }, [hinting]);

  return (
    <div
      ref={ref}
      data-reveal
      className={`relative mt-14 select-none overflow-hidden rounded-[4px] bg-bg lg:mt-20${revealed ? " in" : ""}`}
      style={{ "--pos": `${position}%` }}
    >
      <div>{after}</div>
      <div
        className="absolute inset-0"
        style={{
          clipPath: "inset(0 calc(100% - var(--pos)) 0 0)",
          transition: hinting ? `clip-path ${HINT_EASING}` : undefined,
        }}
      >
        {before}
      </div>
      <span className={`${TAG} left-4 bg-ink text-bg sm:left-6`}>Typical install</span>
      <span className={`${TAG} right-4 bg-amber text-white sm:right-6`}>Helios Craft</span>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={position}
        onChange={(event) => setPosition(event.target.valueAsNumber)}
        id="baRange"
        aria-label="Before and after comparison position"
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
      />
      <div
        className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-ink peer-focus-visible:[&>span]:outline peer-focus-visible:[&>span]:outline-2 peer-focus-visible:[&>span]:outline-offset-4 peer-focus-visible:[&>span]:outline-amber"
        style={{ left: "var(--pos)", transition: hinting ? `left ${HINT_EASING}` : undefined }}
      >
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-bg shadow-xl">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
