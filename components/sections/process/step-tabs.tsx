"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { PROCESS_STEPS } from "@/lib/process-steps";
import { StepVisual } from "./step-visual";

const LAST = PROCESS_STEPS.length - 1;

function tabForKey(key: string, current: number) {
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return current === LAST ? 0 : current + 1;
    case "ArrowLeft":
    case "ArrowUp":
      return current === 0 ? LAST : current - 1;
    case "Home":
      return 0;
    case "End":
      return LAST;
    default:
      return null;
  }
}

/**
 * Step tabs that advance on their own until the visitor picks one. The timer is the CSS progress
 * bar: when its animation ends, the next step shows. It pauses on hover and off screen.
 */
export function StepTabs() {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hovered, setHovered] = useState(false);
  const inView = useInView(tabsRef, { threshold: 0.35, once: false });
  const reduced = useReducedMotion();

  const autoplay = !reduced && !touched;
  const paused = !inView || hovered;
  const step = PROCESS_STEPS[current];

  function select(index: number) {
    setTouched(true);
    setCurrent(index);
  }

  function onKeyDown(event: KeyboardEvent) {
    const next = tabForKey(event.key, current);
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabsRef.current?.querySelector<HTMLElement>(`#tab-${next}`)?.focus();
  }

  return (
    <>
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Installation process"
        onKeyDown={onKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onAnimationEnd={() => {
          if (autoplay) setCurrent(current === LAST ? 0 : current + 1);
        }}
        className={`no-scrollbar -mx-5 grid auto-cols-[minmax(230px,1fr)] grid-flow-col gap-6 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:auto-cols-fr${autoplay ? ` playing${paused ? " paused" : ""}` : ""}`}
      >
        {PROCESS_STEPS.map(({ number, time, title }, index) => (
          <button
            key={number}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-controls="stepPanel"
            aria-selected={index === current}
            tabIndex={index === current ? 0 : -1}
            onClick={() => select(index)}
            className="step-tab text-left"
          >
            <span className="block h-[2px] bg-line">
              <span className={`tab-progress block h-full bg-amber${autoplay ? "" : " static"}`} />
            </span>
            <span className="mt-6 flex items-baseline justify-between gap-4">
              <span className="num text-[15px]">{number}</span>
              <span className="text-[13px] text-muted">{time}</span>
            </span>
            <span className="mt-3 block font-display text-[20px] font-medium leading-snug tracking-[-0.02em]">
              {title}
            </span>
          </button>
        ))}
      </div>
      <div id="stepPanel" role="tabpanel" aria-labelledby={`tab-${current}`} className="mt-12">
        <div key={current} className="fade-in grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-sand lg:col-span-8">
            <StepVisual kind={step.visual} />
          </div>
          <div className="flex min-h-[400px] flex-col lg:col-span-4 lg:min-h-0">
            <p className="label">
              Step {step.number} · {step.time}
            </p>
            <h3 className="t-h3 mt-4">{step.title}</h3>
            <p className="mt-4 text-[17px] text-muted">{step.summary}</p>
            <ul className="mt-8 grid border-t border-line">
              {step.items.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-line py-4 text-[15.5px]">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-2 pt-8">
              <button
                type="button"
                onClick={() => select(current - 1)}
                className="icon-btn"
                disabled={current === 0}
                aria-label="Previous step"
              >
                <Icon name="arrow-left" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => select(current + 1)}
                className="icon-btn"
                disabled={current === LAST}
                aria-label="Next step"
              >
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
