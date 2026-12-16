"use client";

import { useState } from "react";

export function WiringDiagram({ active }: { active: boolean }) {
  const [wasActive, setWasActive] = useState(active);
  // Changing this number remounts the route line, which replays its drawing animation.
  const [run, setRun] = useState(0);

  if (active !== wasActive) {
    setWasActive(active);
    if (active) setRun(run + 1);
  }

  return (
    <>
      <div className="flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 300 170"
          className="h-full max-h-[440px] w-full max-w-[620px]"
          role="img"
          aria-label="Cross-section of a house showing wiring routed from the panels through the attic and an interior wall to the main electrical panel"
        >
          <path d="M20 80 L150 18 L280 80" className="bp-line" strokeWidth="1.6" />
          <path d="M40 80 V160 H260 V80" className="bp-line" />
          <path d="M20 160 H280" className="bp-faint" />
          <rect x="160" y="26" width="26" height="6" transform="rotate(25.5 160 26)" className="bp-panel" />
          <rect
            x="186"
            y="38.5"
            width="26"
            height="6"
            transform="rotate(25.5 186 38.5)"
            className="bp-panel"
          />
          <rect x="212" y="51" width="26" height="6" transform="rotate(25.5 212 51)" className="bp-panel" />
          <path d="M40 80 H260" className="bp-faint" strokeDasharray="3 4" />
          <text x="58" y="74" className="bp-text">
            ATTIC
          </text>
          <path
            key={run}
            d="M196 48 L196 66 L120 66 L120 130 L232 130 L232 140"
            fill="none"
            stroke="rgb(var(--amber))"
            strokeWidth="2.4"
            className={run > 0 ? "trace run" : "trace"}
          />
          <rect
            x="222"
            y="138"
            width="20"
            height="16"
            fill="rgb(var(--surface))"
            stroke="rgb(var(--ink))"
            strokeWidth="1.2"
          />
          <text x="214" y="150" className="bp-text" textAnchor="end">
            MAIN PANEL
          </text>
          <text x="126" y="108" className="bp-text">
            INSIDE THE WALL
          </text>
          <circle cx="196" cy="48" r="3" fill="rgb(var(--amber))" />
        </svg>
      </div>
      <button type="button" onClick={() => setRun(run + 1)} className="btn-sm btn-outline w-fit">
        Trace the route
      </button>
    </>
  );
}
