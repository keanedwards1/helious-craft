"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { onScrollFrame } from "@/lib/scroll";
import { BatteryDemo } from "./battery-demo";
import { TelemetryDemo } from "./telemetry-demo";
import { WiringDiagram } from "./wiring-diagram";

const PANEL_SPECS = ["430 W modules", "22.3% efficient", "4.5″ off the roof"];

const FEATURES = [
  {
    label: "01 · The panels",
    title: "All black. Tight to the roof.",
    text: "No silver frames. No visible rails.",
  },
  {
    label: "02 · The wiring",
    title: "No pipes on the roof.",
    text: "Every wire runs through the attic and inside the walls.",
  },
  {
    label: "03 · The battery",
    title: "Power outage? No problem.",
    text: 'When the power goes out, your battery keeps the whole house running. Tap "Simulate an outage" to see it.',
  },
  {
    label: "04 · The app",
    title: "Check on your solar panels from the porch.",
    text: "Use our custom app to check on your energy production, monthly savings, battery backup, and the health of every panel.",
  },
];

const on = (active: boolean) => (active ? " on" : "");

/** A pinned visual that changes as the four feature descriptions scroll past it. */
export function Systems() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(
    () =>
      onScrollFrame(() => {
        const items = Array.from(listRef.current?.children ?? []);
        const line = window.innerHeight * (window.innerWidth >= 1024 ? 0.55 : 0.72);
        const passed = items.filter((item) => item.getBoundingClientRect().top < line).length;
        return () => setActive(Math.max(0, passed - 1));
      }),
    [],
  );

  return (
    <section id="systems" className="relative">
      <div className="gutter pt-[clamp(96px,11vw,168px)]">
        <Reveal as="p" className="eyebrow">
          Systems
        </Reveal>
        <Reveal as="h2" className="display t-h2 mt-6 max-w-[14ch]">
          Built to look like it came with the house.
        </Reveal>
      </div>

      <div className="gutter mt-14 grid pb-[clamp(96px,11vw,168px)] lg:mt-20 lg:grid-cols-12 lg:gap-16">
        <div className="sticky top-[76px] z-10 h-[48vh] bg-bg pb-3 lg:top-[100px] lg:col-span-7 lg:h-[calc(100vh-132px)] lg:pb-0">
          <div className="relative h-full overflow-hidden rounded-[4px] bg-sand">
            <div className={`layer${on(active === 0)}`}>
              <Photo
                id={12224996}
                alt="Rows of all-black solar panels set flush on dark gabled roofs"
                sizes="(min-width: 1024px) max(58vw, 150vh), 100vw"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5 sm:p-8">
                {PANEL_SPECS.map((spec) => (
                  <span key={spec} className="rounded-[3px] bg-black/60 px-4 py-2 text-[13px] text-white">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
            <div className={`layer flex flex-col bg-sand p-6 sm:p-10${on(active === 1)}`}>
              <WiringDiagram active={active === 1} />
            </div>
            <div className={`layer theme-dark flex flex-col bg-bg p-6 sm:p-10${on(active === 2)}`}>
              <BatteryDemo />
            </div>
            <div className={`layer theme-dark flex flex-col bg-bg p-6 sm:p-10${on(active === 3)}`}>
              <TelemetryDemo active={active === 3} />
            </div>
          </div>
        </div>

        <div ref={listRef} className="lg:col-span-5">
          {FEATURES.map(({ label, title, text }, index) => (
            <div
              key={label}
              data-feat={index}
              className={`feat flex min-h-[64vh] flex-col justify-center py-12 lg:min-h-[86vh]${on(active === index)}`}
            >
              <span className="h-px w-full bg-line">
                <span className="feat-bar block h-px w-full bg-ink" />
              </span>
              <p className="label mt-6">{label}</p>
              <h3 className="t-h3 mt-4">{title}</h3>
              <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
