"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  advanceReplay,
  CHART_WIDTH,
  formatClock,
  homeAt,
  HOME_PATH,
  hourAt,
  HOURS_PER_SECOND,
  REPLAY_START,
  REPLAY_STILL,
  SOLAR_AREA_PATH,
  SOLAR_PATH,
  solarAt,
  xOf,
  yOf,
} from "@/lib/telemetry";

const SOLAR_DOT = "bg-[#E8713A]";
const HOME_DOT = "bg-[#86AA96]";

/** Plays the day back while `playing`, and holds its place when paused. */
function useReplay(playing: boolean) {
  const [replay, setReplay] = useState(REPLAY_START);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function play(now) {
      const seconds = Math.min(0.1, Math.max(0, now - last) / 1000);
      last = now;
      setReplay((state) => advanceReplay(state, seconds * HOURS_PER_SECOND));
      frame = requestAnimationFrame(play);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return replay;
}

function Stat({ label, dot, value, unit }: { label: string; dot?: string; value: string; unit: "kW" | "%" }) {
  return (
    <div>
      <dt className={dot ? "label flex items-center gap-1.5" : "label"}>
        {dot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
        {label}
      </dt>
      <dd className="num mt-1 text-[24px] sm:text-[30px]">
        {value}
        <span className={`${unit === "%" ? "ml-0.5" : "ml-1"} text-[14px] text-muted`}>{unit}</span>
      </dd>
    </div>
  );
}

function TipRow({
  dot,
  label,
  className,
  children,
}: {
  dot: string;
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <p className={`${className} flex items-center justify-between gap-5`}>
      <span className="flex items-center gap-2 text-muted">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {label}
      </span>
      <span className="num text-ink">{children}</span>
    </p>
  );
}

export function TelemetryDemo({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState({ x: 0, visible: false });

  const replay = useReplay(active && !reduced && !hover.visible);
  const { hour, charge, gridKw } = reduced ? REPLAY_STILL : replay;
  const nowX = xOf(hour).toFixed(1);

  const hoverX = hover.x.toFixed(1);
  const hoverHour = hourAt(hover.x);
  const hoverSolar = solarAt(hoverHour);
  const hoverHome = homeAt(hoverHour);

  // Beside the guide line, flipping sides near the right edge, above the higher dot.
  useLayoutEffect(() => {
    const tip = tipRef.current;
    const width = svgRef.current?.getBoundingClientRect().width;
    if (!tip || !width || !hover.visible) return;
    const scale = width / CHART_WIDTH;
    const x = hover.x * scale;
    const fitsRight = x + 14 + tip.offsetWidth <= width;
    const left = fitsRight ? x + 14 : x - 14 - tip.offsetWidth;
    const highest = Math.min(yOf(hoverSolar), yOf(hoverHome)) * scale;
    const top = Math.max(0, highest - tip.offsetHeight - 10);
    tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  }, [hover, hoverSolar, hoverHome]);

  function showHover(event: PointerEvent) {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * CHART_WIDTH;
    setHover({ x: Math.max(0, Math.min(CHART_WIDTH, x)), visible: true });
  }
  const hideHover = () => setHover((current) => ({ ...current, visible: false }));

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="label">{"Yesterday's solar report"}</p>
        <p className="num text-[22px]">{formatClock(hour)}</p>
      </div>
      <div className="flex flex-1 items-center">
        <div
          className="relative w-full cursor-crosshair touch-none"
          onPointerMove={showHover}
          onPointerDown={showHover}
          onPointerLeave={hideHover}
          onPointerCancel={hideHover}
          onPointerUp={(event) => {
            if (event.pointerType !== "mouse") hideHover();
          }}
        >
          <svg ref={svgRef} viewBox="0 0 400 130" className="block w-full" aria-hidden="true">
            <defs>
              <linearGradient id="teleGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E8713A" stopOpacity=".5" />
                <stop offset="1" stopColor="#E8713A" stopOpacity="0" />
              </linearGradient>
              <clipPath id="teleClip">
                <rect x="0" y="0" width={nowX} height="130" />
              </clipPath>
            </defs>
            <g stroke="rgba(255,255,255,.06)">
              <line x1="0" y1="30" x2="400" y2="30" />
              <line x1="0" y1="65" x2="400" y2="65" />
              <line x1="0" y1="100" x2="400" y2="100" />
            </g>
            <path
              d={SOLAR_PATH}
              fill="none"
              stroke="rgba(255,255,255,.16)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d={HOME_PATH}
              fill="none"
              stroke="rgba(134,170,150,.3)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path d={HOME_PATH} fill="none" stroke="#86AA96" strokeWidth="1.5" clipPath="url(#teleClip)" />
            <path d={SOLAR_AREA_PATH} fill="url(#teleGrad)" clipPath="url(#teleClip)" />
            <path d={SOLAR_PATH} fill="none" stroke="#E8713A" strokeWidth="2" clipPath="url(#teleClip)" />
            <line x1={nowX} y1="8" x2={nowX} y2="118" stroke="rgba(255,255,255,.3)" strokeDasharray="2 3" />
            <circle
              cx={nowX}
              cy={yOf(solarAt(hour)).toFixed(1)}
              r="4.5"
              fill="#E8713A"
              stroke="#121312"
              strokeWidth="2"
            />
            <g className="bp-text" style={{ fill: "rgba(255,255,255,.35)" }}>
              <text x="0" y="128">
                6A
              </text>
              <text x="133" y="128">
                11A
              </text>
              <text x="266" y="128">
                4P
              </text>
              <text x="384" y="128">
                9P
              </text>
            </g>
            <g opacity={hover.visible ? 1 : 0} style={{ transition: "opacity .15s ease" }}>
              <line x1={hoverX} y1="8" x2={hoverX} y2="118" stroke="rgba(255,255,255,.55)" strokeWidth="1" />
              <circle
                cx={hoverX}
                cy={yOf(hoverHome).toFixed(1)}
                r="4"
                fill="#86AA96"
                stroke="#121312"
                strokeWidth="2"
              />
              <circle
                cx={hoverX}
                cy={yOf(hoverSolar).toFixed(1)}
                r="4"
                fill="#E8713A"
                stroke="#121312"
                strokeWidth="2"
              />
            </g>
          </svg>
          <div
            ref={tipRef}
            className={`pointer-events-none absolute left-0 top-0 z-10 min-w-[168px] rounded-[3px] border border-white/10 bg-[#0B0C0B]/95 px-3.5 py-3 text-[13px] shadow-2xl transition-opacity duration-150 ${hover.visible ? "opacity-100" : "opacity-0"}`}
            role="status"
            aria-live="polite"
          >
            <p className="label">{formatClock(hoverHour)}</p>
            <TipRow dot={SOLAR_DOT} label="Solar input" className="mt-2">
              {hoverSolar.toFixed(1)} kW
            </TipRow>
            <TipRow dot={HOME_DOT} label="Home use" className="mt-1.5">
              {hoverHome.toFixed(1)} kW
            </TipRow>
          </div>
        </div>
      </div>
      <dl className="grid grid-cols-4 items-end gap-x-3 border-t border-line pt-5">
        <Stat label="Solar input" dot={SOLAR_DOT} value={solarAt(hour).toFixed(1)} unit="kW" />
        <Stat label="Home use" dot={HOME_DOT} value={homeAt(hour).toFixed(1)} unit="kW" />
        <Stat label="Battery" value={String(Math.round(charge))} unit="%" />
        <Stat
          label={gridKw > 0.05 ? "To grid" : gridKw < -0.05 ? "From grid" : "Grid idle"}
          value={Math.abs(gridKw).toFixed(1)}
          unit="kW"
        />
      </dl>
    </>
  );
}
