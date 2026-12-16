import { Fragment } from "react";

const CLAIMS = [
  "All-black panels",
  "No pipes on the roof",
  "Two days on site",
  "25-year warranty",
  "Zero subcontractors",
];

const Claims = () => (
  <span className="flex items-center gap-12 pr-12">
    {CLAIMS.map((claim) => (
      <Fragment key={claim}>
        {claim} <i className="h-3 w-3 bg-amber" />
      </Fragment>
    ))}
  </span>
);

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line py-7" aria-hidden="true">
      {/* Two copies, so the loop has no seam. */}
      <div className="marquee font-display text-[clamp(2rem,4vw,3.6rem)] font-medium tracking-[-0.03em]">
        <Claims />
        <Claims />
      </div>
    </div>
  );
}
