"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { BATTERY_STEP_MS, INITIAL_BATTERY, runtimeHours, stepBattery } from "@/lib/battery-sim";

const LEVEL_HEIGHT = 17;

export function BatteryDemo() {
  const [battery, setBattery] = useState(INITIAL_BATTERY);
  const { outage, charge, flow } = battery;
  const level = (LEVEL_HEIGHT * charge) / 100;
  const flowOpacity = outage ? 1 : flow === "idle" ? 0.12 : 0.35;

  useEffect(() => {
    const interval = setInterval(() => setBattery(stepBattery), BATTERY_STEP_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="flex items-center justify-between">
        <span
          className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em]"
          style={{ color: outage ? "#F0A479" : "#6FD3A0" }}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          <span>{outage ? "Grid down · on battery" : "Grid online"}</span>
        </span>
        <button
          type="button"
          aria-pressed={outage}
          onClick={() => setBattery((state) => stepBattery({ ...state, outage: !state.outage }))}
          className="btn-sm btn-white"
        >
          <Icon name="zap" className="h-4 w-4" />
          <span>{outage ? "Restore the grid" : "Simulate an outage"}</span>
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg viewBox="-12 0 324 92" className="w-full max-w-[620px]" aria-hidden="true">
          <line x1="44" y1="38" x2="128" y2="38" stroke="rgb(var(--line))" strokeWidth="2.5" />
          <line
            x1="44"
            y1="38"
            x2="128"
            y2="38"
            stroke="#86AA96"
            strokeWidth="2.5"
            className="flow"
            style={{ opacity: outage ? 0 : 1 }}
          />
          <line x1="172" y1="38" x2="256" y2="38" stroke="rgb(var(--line))" strokeWidth="2.5" />
          <line
            x1="172"
            y1="38"
            x2="256"
            y2="38"
            stroke="rgb(var(--amber))"
            strokeWidth="2.5"
            className={`flow${flow === "discharging" ? " rev" : ""}`}
            opacity={flowOpacity}
          />
          <g opacity={outage ? 1 : 0}>
            <circle cx="86" cy="38" r="9" fill="rgb(var(--bg))" stroke="#E5533D" strokeWidth="1.5" />
            <path d="M82 34l8 8M90 34l-8 8" stroke="#E5533D" strokeWidth="1.8" />
          </g>
          <circle cx="24" cy="38" r="20" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
          <path
            d="M24 26 L18 50 M24 26 L30 50 M19 34 H29 M17 42 H31"
            stroke="rgb(var(--ink))"
            strokeWidth="1.3"
            fill="none"
          />
          <circle
            cx="150"
            cy="38"
            r="24"
            fill="rgb(var(--surface))"
            stroke="rgb(var(--ink))"
            strokeWidth="1"
          />
          <path
            d="M139 40 L150 30 L161 40 V49 H139 Z"
            fill="none"
            stroke="rgb(var(--ink))"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <rect x="147" y="41" width="6" height="8" fill="rgb(var(--amber))" />
          <circle cx="276" cy="38" r="20" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
          <rect
            x="268"
            y="27"
            width="16"
            height="22"
            rx="2"
            fill="none"
            stroke="rgb(var(--ink))"
            strokeWidth="1.3"
          />
          <rect
            x="270.5"
            y={(29.5 + LEVEL_HEIGHT - level).toFixed(2)}
            width="11"
            height={level.toFixed(2)}
            fill="rgb(var(--amber))"
          />
          <text x="24" y="82" textAnchor="middle" className="bp-text">
            GRID
          </text>
          <text x="150" y="82" textAnchor="middle" className="bp-text">
            HOME
          </text>
          <text x="276" y="82" textAnchor="middle" className="bp-text">
            BATTERY
          </text>
        </svg>
      </div>
      <dl className="grid grid-cols-2 border-t border-line pt-5">
        <div>
          <dt className="label">Charge</dt>
          <dd className="num mt-1 text-[34px]">{Math.round(charge)}%</dd>
        </div>
        <div>
          <dt className="label">Runtime</dt>
          <dd className="num mt-1 text-[34px]">{runtimeHours(battery)} h</dd>
        </div>
      </dl>
    </>
  );
}
