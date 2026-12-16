"use client";

import { useEffect, useState } from "react";
import { AnimatedNumber } from "@/components/ui/animated-number";

const BAR_COUNT = 24;
const TICK_MS = 1800;

const START = {
  kw: 11.62,
  bars: Array.from(
    { length: BAR_COUNT },
    (_, i) => 0.35 + 0.6 * Math.sin((i / (BAR_COUNT - 1)) * Math.PI) ** 1.3,
  ),
  time: "--:--",
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function nextReading({ kw, bars }: typeof START): typeof START {
  const nextKw = clamp(kw + (Math.random() - 0.5) * 0.3, 11, 12.3);
  const nextBar = clamp(nextKw / 12.6 + (Math.random() - 0.5) * 0.1, 0.3, 1);
  return {
    kw: nextKw,
    bars: [...bars.slice(1), nextBar],
    time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }),
  };
}

/** Simulated live production: a drifting kW reading, a rolling bar chart, and the local time. */
export function LiveOutput() {
  const [reading, setReading] = useState(START);

  useEffect(() => {
    const tick = () => setReading(nextReading);
    const first = requestAnimationFrame(tick);
    const interval = setInterval(tick, TICK_MS);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="border-l border-t border-white/15 py-6 pl-5 lg:border-t-0 lg:py-7 lg:pl-8">
      <dt className="label flex items-center justify-between gap-3 !text-white/55">
        <span className="flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#5FD39A] text-[#5FD39A]" />
          Live now
        </span>
        <span className="hidden tabular-nums sm:inline">{reading.time}</span>
      </dt>
      <dd className="mt-1.5 flex items-end gap-4">
        <span className="num whitespace-nowrap text-[30px] sm:text-[36px]">
          <AnimatedNumber value={reading.kw} format={(kw) => kw.toFixed(2)} duration={900} />
          <span className="ml-1 text-[16px] text-white/60">kW</span>
        </span>
        <span className="mb-2 hidden h-7 flex-1 items-end gap-[3px] sm:flex" aria-hidden="true">
          {reading.bars.map((bar, index) => (
            <span
              key={index}
              className={`flex-1 transition-[height] duration-700 ${index === BAR_COUNT - 1 ? "bg-[#F0A479]" : "bg-white/30"}`}
              style={{ height: `${(bar * 100).toFixed(0)}%` }}
            />
          ))}
        </span>
      </dd>
    </div>
  );
}
