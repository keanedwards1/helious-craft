import { Photo } from "@/components/ui/photo";
import type { ProcessStep } from "@/lib/process-steps";

/** Sun exposure across the roof, fading away from the shaded corner by the tree. */
const AUDIT_CELLS = Array.from({ length: 54 }, (_, i) => {
  const column = i % 9;
  const row = Math.floor(i / 9);
  const shade = Math.max(0, 1 - Math.hypot(column - 1, row - 0.5) / 4.2);
  return {
    x: 132 + column * 24,
    y: 92 + row * 22,
    opacity: Math.max(0.12, 0.92 - shade * 0.8 - row * 0.03).toFixed(2),
  };
});

const DESIGN_PANELS = Array.from({ length: 21 }, (_, i) => ({
  x: 120 + (i % 7) * 34,
  y: 104 + Math.floor(i / 7) * 52,
}));

const PHONE_BARS = [18, 30, 48, 66, 84, 96, 100, 92, 74, 52, 30, 14];

function AuditVisual() {
  return (
    <svg
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Satellite roof survey with a sun-exposure heat map"
    >
      <rect width="480" height="320" fill="#171a18" />
      <g opacity=".25" stroke="#3A413D">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="320" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" y1={i * 40} x2="480" y2={i * 40} />
        ))}
      </g>
      <circle cx="120" cy="80" r="58" fill="#2C3E35" opacity=".9" />
      <circle cx="96" cy="104" r="34" fill="#334A3F" />
      <polygon points="120,80 360,80 360,236 120,236" fill="#2A2E2C" stroke="#59615C" />
      <path d="M120 80 L240 158 L360 80 M240 158 V236" stroke="#59615C" fill="none" />
      {AUDIT_CELLS.map(({ x, y, opacity }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="22" height="20" fill="#E8713A" opacity={opacity} />
      ))}
      <defs>
        <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0A479" stopOpacity="0" />
          <stop offset="1" stopColor="#F0A479" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <g className="scan">
        <rect x="110" y="70" width="260" height="2" fill="#F0A479" opacity=".85" />
        <rect x="110" y="56" width="260" height="14" fill="url(#scanGrad)" />
      </g>
      <g
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        fontSize="10"
        fill="rgba(255,255,255,.6)"
        letterSpacing="1.2"
      >
        <text x="380" y="96">
          SUN ACCESS
        </text>
        <text x="380" y="117" fill="#F0A479" fontSize="20" letterSpacing="0">
          91%
        </text>
        <text x="380" y="146">
          FACING
        </text>
        <text x="380" y="167" fill="#fff" fontSize="20" letterSpacing="0">
          South
        </text>
        <text x="380" y="196">
          PITCH
        </text>
        <text x="380" y="217" fill="#fff" fontSize="20" letterSpacing="0">
          5 / 12
        </text>
      </g>
    </svg>
  );
}

function DesignVisual() {
  return (
    <svg
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Roof plan with the panel layout and dimensions"
    >
      <rect width="480" height="320" fill="rgb(var(--sand))" />
      <g className="bp-faint">
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={i * 20} y1="0" x2={i * 20} y2="320" />
        ))}
        {Array.from({ length: 17 }, (_, i) => (
          <line key={i} x1="0" y1={i * 20} x2="480" y2={i * 20} />
        ))}
      </g>
      <polygon points="96,84 384,84 384,276 96,276" className="bp-line" strokeWidth="1.6" />
      <rect x="112" y="96" width="256" height="172" className="bp-line" strokeDasharray="4 4" />
      {DESIGN_PANELS.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="32" height="50" className="bp-panel" />
      ))}
      <path d="M120 66 H356 M120 60 V72 M356 60 V72" className="bp-line" />
      <text x="238" y="56" className="bp-text" textAnchor="middle">
        23′-4″
      </text>
      <path d="M70 104 V258 M64 104 H76 M64 258 H76" className="bp-line" />
      <text x="56" y="184" className="bp-text" textAnchor="middle" transform="rotate(-90 56 184)">
        13′-1″
      </text>
      <path
        d="M368 268 C 390 268, 400 290, 420 290"
        stroke="rgb(var(--amber))"
        strokeWidth="1.8"
        fill="none"
        strokeDasharray="5 4"
      />
      <text x="20" y="28" className="bp-text">
        ROOF PLAN · SOUTH SLOPE · 21 PANELS
      </text>
    </svg>
  );
}

function AppVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2C3E35] to-[#121312] p-6">
      <div className="w-[220px] rounded-[2.2rem] border-[6px] border-[#0B0C0C] bg-[#0F1110] p-5 text-white shadow-2xl">
        <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/15"></div>
        <div className="flex items-center justify-between text-[9.5px] font-medium uppercase tracking-[0.12em] text-white/50">
          <span>The Ranch</span>
          <span className="flex items-center gap-1 text-[#6FD3A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-current"></span>Online
          </span>
        </div>
        <div className="mt-3">
          <div className="text-[9.5px] uppercase tracking-[0.12em] text-white/50">Today</div>
          <div className="num text-[32px]">
            38.2<span className="text-sm text-white/50"> kWh</span>
          </div>
        </div>
        <div className="mt-3 flex h-16 items-end gap-1">
          {PHONE_BARS.map((height, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === 6 ? "bg-[#E8713A]" : "bg-[#E8713A]/45"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white/5 p-2.5">
            <div className="text-[8.5px] uppercase tracking-[0.1em] text-white/50">Battery</div>
            <div className="num text-lg">86%</div>
          </div>
          <div className="rounded-xl bg-white/5 p-2.5">
            <div className="text-[8.5px] uppercase tracking-[0.1em] text-white/50">Saved</div>
            <div className="num text-lg">$11.40</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StepVisual({ kind }: { kind: ProcessStep["visual"] }) {
  switch (kind) {
    case "audit":
      return <AuditVisual />;
    case "design":
      return <DesignVisual />;
    case "install":
      return (
        <Photo
          id={29206488}
          alt="An installer working on a residential roof"
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      );
    case "app":
      return <AppVisual />;
  }
}
