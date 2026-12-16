import type { QuoteReceipt } from "@/lib/quote";

const NEXT_STEPS = [
  "Roof layout in your inbox within a day",
  "A 20-minute call to walk through it",
  "Site visit, only if you want one",
];

export function QuoteConfirmation({ receipt }: { receipt: QuoteReceipt }) {
  const system = [
    { value: receipt.kw, label: "kW" },
    { value: receipt.panels, label: "panels" },
    { value: receipt.storage, label: "batteries" },
  ];

  return (
    <section className="fade-in">
      <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r="30"
          fill="none"
          stroke="rgb(var(--amber))"
          strokeWidth="2"
          className="draw-ring"
          transform="rotate(-90 32 32)"
        />
        <path
          d="M20 33l8 8 16-17"
          fill="none"
          stroke="rgb(var(--amber))"
          strokeWidth="2.6"
          className="check-path draw"
        />
      </svg>
      <p className="label mt-8">
        Request received · <span className="text-ink">{receipt.reference}</span>
      </p>
      <h3 className="t-h3 mt-3">Thank you, {receipt.firstName}.</h3>
      <p className="mt-3 text-[16px] text-muted">
        {"We're pulling up satellite photos of "}
        <span className="text-ink">{receipt.address}</span> now.
      </p>
      <div className="theme-dark mt-8 rounded-[4px] bg-bg p-6">
        <p className="label">Preliminary system</p>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {system.map(({ value, label }) => (
            <div key={label}>
              <div className="num text-[30px]">{value}</div>
              <div className="text-[13px] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </div>
      <dl className="mt-2 text-[14.5px]">
        {receipt.summary.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4 border-b border-line py-3.5">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <ol className="mt-8 grid gap-5 border-t border-line pt-8 text-[15px]">
        {NEXT_STEPS.map((text, index) => (
          <li key={text} className="flex gap-4">
            <span className={`num ${index === 0 ? "text-amber" : "text-muted"}`}>{`0${index + 1}`}</span>
            {text}
          </li>
        ))}
      </ol>
    </section>
  );
}
