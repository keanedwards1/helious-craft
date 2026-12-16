import type { ReactNode } from "react";

function House({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 1200 600" className="block h-auto w-full" role="img" aria-label={label}>
      <rect width="1200" height="600" className="ba-sky" />
      <rect y="520" width="1200" height="80" className="ba-ground" />
      <line x1="0" y1="520" x2="1200" y2="520" className="ba-stroke" strokeWidth="1.5" />
      <g className="ba-tree">
        <circle cx="100" cy="455" r="48" />
        <circle cx="62" cy="478" r="34" />
        <circle cx="1135" cy="470" r="44" />
      </g>
      <path d="M100 503V520M1135 514V520" className="ba-stroke" strokeWidth="1.5" />
      <rect x="220" y="300" width="760" height="220" className="ba-wall" />
      <polygon points="190,300 1010,300 950,150 250,150" className="ba-roof" />
      <path d="M250 150H950" className="ba-stroke" strokeWidth="2.5" />
      <rect x="690" y="110" width="44" height="52" className="ba-wall" />
      <rect x="262" y="350" width="150" height="110" className="ba-glass" />
      <path d="M337 350V460" className="ba-stroke" strokeWidth="1.2" />
      <rect x="452" y="350" width="80" height="170" className="ba-wall" />
      <circle cx="518" cy="440" r="3" fill="rgb(var(--ink))" />
      <rect x="572" y="350" width="320" height="110" className="ba-glass" />
      <path d="M652 350V460M732 350V460M812 350V460" className="ba-stroke" strokeWidth="1.2" />
      <path d="M200 300H1000" className="ba-stroke" strokeWidth="3" />
      {children}
    </svg>
  );
}

/** Mismatched rows of panels, wherever they happened to fit. */
const TYPICAL_PANELS = [
  ...[
    { row: 0, count: 6, left: 330 },
    { row: 1, count: 8, left: 300 },
    { row: 2, count: 4, left: 395 },
  ].flatMap(({ row, count, left }) =>
    Array.from({ length: count }, (_, i) => ({ x: left + i * 67, y: 168 + row * 42, w: 64, h: 39 })),
  ),
  { x: 760, y: 168, w: 39, h: 39 },
  { x: 820, y: 252, w: 64, h: 39 },
];

export function TypicalInstall() {
  return (
    <House label="Typical install: silver-framed panels in an uneven layout and exposed conduit down the wall">
      {TYPICAL_PANELS.map(({ x, y, w, h }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={w} height={h} fill="#2D4F7C" stroke="#D3D8DE" strokeWidth="2.5" />
          <path
            d={`M${x + w / 3} ${y}V${y + h}M${x + (2 * w) / 3} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}`}
            stroke="#7E9CC4"
            strokeWidth=".8"
            opacity=".7"
          />
        </g>
      ))}
      <path d="M890 287H930" stroke="#B9BEC4" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M300 230 H268 L238 300 V470 H268"
        fill="none"
        stroke="#9AA0A6"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#B9BEC4" stroke="#6B7177" strokeWidth="1">
        {[330, 370, 410, 450].map((y) => (
          <rect key={y} x="232" y={y} width="12" height="6" />
        ))}
      </g>
      <rect x="256" y="452" width="34" height="40" fill="#C6CACE" stroke="#6B7177" />
      <rect x="292" y="222" width="20" height="16" fill="#C6CACE" stroke="#6B7177" />
      <g>
        <path className="ba-lead" d="M232 390 H180" />
        <circle className="ba-lead-dot" cx="232" cy="390" r="3.5" />
        <text className="ba-note" x="174" y="386" textAnchor="end">
          PIPE DOWN
        </text>
        <text className="ba-note" x="174" y="403" textAnchor="end">
          THE SIDING
        </text>
      </g>
      <g>
        <path className="ba-lead" d="M362 168 V110 H330" />
        <circle className="ba-lead-dot" cx="362" cy="170" r="3.5" />
        <text className="ba-note" x="324" y="114" textAnchor="end">
          SILVER FRAMES
        </text>
      </g>
      <g>
        <path className="ba-lead" d="M330 272 H150 V250" />
        <circle className="ba-lead-dot" cx="330" cy="272" r="3.5" />
        <text className="ba-note" x="40" y="226">
          PANELS WHEREVER
        </text>
        <text className="ba-note" x="40" y="243">
          {"THEY'D FIT"}
        </text>
      </g>
    </House>
  );
}

const HELIOS_PANELS = Array.from({ length: 27 }, (_, i) => ({
  x: 300 + (i % 9) * 67,
  y: 168 + Math.floor(i / 9) * 42,
}));

export function HeliosInstall() {
  return (
    <House label="Helios Craft install: a uniform all-black array with an edge skirt and no visible conduit">
      <defs>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A2D2C" />
          <stop offset=".55" stopColor="#121413" />
          <stop offset="1" stopColor="#1B1E1D" />
        </linearGradient>
      </defs>
      {HELIOS_PANELS.map(({ x, y }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width="64"
          height="39"
          fill="url(#sheen)"
          stroke="#0B0C0C"
          strokeWidth="1"
        />
      ))}
      <rect x="298" y="292" width="604" height="5" fill="#0B0C0C" />
      <g>
        <path className="ba-lead" d="M600 168 V100 H650" />
        <circle className="ba-lead-dot" cx="600" cy="170" r="3.5" />
        <text className="ba-note" x="656" y="104">
          TIGHT, ALL-BLACK, SQUARED UP
        </text>
      </g>
      <g>
        <path className="ba-lead" d="M900 294 V330 H1020" />
        <circle className="ba-lead-dot" cx="900" cy="294" r="3.5" />
        <text className="ba-note" x="1026" y="334">
          BLACK SKIRT
        </text>
        <text className="ba-note" x="1026" y="351">
          TRIM
        </text>
      </g>
      <g>
        <path className="ba-lead" d="M975 400 H1020" />
        <circle className="ba-lead-dot" cx="975" cy="400" r="3.5" />
        <text className="ba-note" x="1026" y="396">
          WIRING RUN
        </text>
        <text className="ba-note" x="1026" y="413">
          THROUGH ATTIC
        </text>
      </g>
    </House>
  );
}
