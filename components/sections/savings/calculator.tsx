"use client";

import { useState, type ReactNode } from "react";
import { useOpenQuote } from "@/components/quote/quote-provider";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Icon } from "@/components/ui/icon";
import { estimateSavings, type SunExposure } from "@/lib/estimate";
import { formatUsd } from "@/lib/format";
import { billRangeFor } from "@/lib/quote";

const MIN_BILL = 100;
const MAX_BILL = 800;

const SUN_OPTIONS: { value: SunExposure; label: string }[] = [
  { value: "moderate", label: "Moderate" },
  { value: "good", label: "Good" },
  { value: "ideal", label: "Ideal" },
];

const BATTERY_OPTIONS = [
  { value: false, label: "Solar only" },
  { value: true, label: "Solar + battery" },
];

const perMonth = (value: number) => `${formatUsd(value)}/mo`;
const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

function Result({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <div className={className}>
      <dt className="label">{label}</dt>
      {children}
    </div>
  );
}

export function Calculator() {
  const [bill, setBill] = useState(250);
  const [sun, setSun] = useState<SunExposure>("good");
  const [battery, setBattery] = useState(false);
  const [taxCredit, setTaxCredit] = useState(true);
  const openQuote = useOpenQuote();

  const estimate = estimateSavings({ bill, sun, battery, taxCredit });
  const newTotal = estimate.payment + estimate.remainingBill;
  const monthlySavings = bill - newTotal;
  const saves = monthlySavings >= 0;
  const widest = Math.max(bill, newTotal);
  const atMax = bill >= MAX_BILL;

  return (
    <>
      <div className="bg-bg p-7 sm:p-12 lg:col-span-5">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor="billRange" className="label">
            Monthly electric bill
          </label>
          <output htmlFor="billRange" className="num text-[48px] leading-none sm:text-[60px]">
            {atMax ? "$800+" : formatUsd(bill)}
          </output>
        </div>
        <input
          id="billRange"
          type="range"
          min={MIN_BILL}
          max={MAX_BILL}
          step={10}
          value={bill}
          onChange={(event) => setBill(event.target.valueAsNumber)}
          className="range mt-10"
          style={{ "--pct": percent(bill - MIN_BILL, MAX_BILL - MIN_BILL) }}
          aria-describedby="billHint"
          aria-valuetext={atMax ? "$800 or more per month" : `${formatUsd(bill)} per month`}
        />
        <div className="mt-4 flex justify-between text-[13px] text-muted" id="billHint">
          <span>$100</span>
          <span>$800+</span>
        </div>

        <p className="label mt-12">Sun exposure</p>
        <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Sun exposure">
          {SUN_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={sun === value}
              onClick={() => setSun(value)}
              className="choice rounded-[3px] py-3 text-[14px] font-medium"
            >
              {label}
            </button>
          ))}
        </div>

        <p className="label mt-10">Battery backup</p>
        <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Battery backup">
          {BATTERY_OPTIONS.map(({ value, label }) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={battery === value}
              onClick={() => setBattery(value)}
              className="choice rounded-[3px] py-3 text-[14px] font-medium"
            >
              {label}
            </button>
          ))}
        </div>

        <label className="mt-10 flex cursor-pointer items-center justify-between gap-6 border-t border-line pt-8">
          <span className="text-[15px]">
            30% federal tax credit <span className="text-muted">(if eligible)</span>
          </span>
          <span className="relative inline-flex shrink-0">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={taxCredit}
              onChange={(event) => setTaxCredit(event.target.checked)}
            />
            <span className="h-7 w-12 rounded-[3px] bg-line transition peer-checked:bg-amber peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber" />
            <span className="absolute left-1 top-1 h-5 w-5 rounded-[3px] bg-white transition peer-checked:translate-x-5" />
          </span>
        </label>
        <details className="group mt-6 text-[13.5px] text-muted">
          <summary className="flex cursor-pointer list-none items-center gap-2 hover:text-ink">
            <Icon name="plus" className="h-4 w-4 transition group-open:rotate-45" /> How we estimate
          </summary>
          <p className="mt-3 leading-relaxed">
            $0.32/kWh rising 4%/yr · 1,250–1,650 kWh per kW · $2.95/W · battery $14.5k first, $11k each added
            · net-billing value 78% solar only, 96% with storage · 25-yr loan at 6.49% APR · 0.5%/yr
            degradation. Illustrative, not a quote.
          </p>
        </details>
      </div>

      <div className="flex flex-col bg-bg p-7 sm:p-12 lg:col-span-7" aria-live="polite">
        <p className="label">Estimated 25-year savings</p>
        <p className="num mt-4 text-[clamp(4rem,9vw,9rem)] leading-[.85] tracking-[-0.055em]">
          <AnimatedNumber
            value={Math.max(0, estimate.savings)}
            format={(value) => formatUsd(Math.round(value / 10) * 10)}
          />
        </p>

        <dl className="mt-12 grid grid-cols-3 border-y border-line">
          <Result label="System" className="py-6 pr-4">
            <dd className="num mt-2 text-[26px] sm:text-[32px]">
              <AnimatedNumber value={estimate.kw} format={(value) => value.toFixed(1)} />
              <span className="text-[15px] text-muted"> kW</span>
            </dd>
            <dd className="mt-0.5 text-[13px] text-muted">
              <AnimatedNumber value={estimate.panels} format={(value) => String(Math.round(value))} /> panels
            </dd>
          </Result>
          <Result label="Tax credit" className="border-l border-line py-6 pl-5 pr-4">
            <dd className="num mt-2 text-[26px] text-amber sm:text-[32px]">
              <AnimatedNumber value={estimate.credit} format={formatUsd} />
            </dd>
            <dd className="mt-0.5 text-[13px] text-muted">{taxCredit ? "30% ITC" : "Not applied"}</dd>
          </Result>
          <Result label="Payback" className="border-l border-line py-6 pl-5">
            <dd className="num mt-2 text-[26px] sm:text-[32px]">
              <AnimatedNumber
                value={estimate.payback}
                format={(value) => (estimate.payback >= 25 ? "25+" : value.toFixed(1))}
              />
              <span className="text-[15px] text-muted"> yrs</span>
            </dd>
          </Result>
        </dl>

        <div className="mt-10 grid gap-5">
          <div>
            <div className="mb-2 flex justify-between text-[14px]">
              <span className="text-muted">{"Today's bill"}</span>
              <span className="num">
                <AnimatedNumber value={bill} format={perMonth} />
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/5">
              <div
                className="h-full rounded-[3px] bg-white/35 transition-[width] duration-700 ease-out"
                style={{ width: percent(bill, widest) }}
              />
            </div>
          </div>
          <div>
            <div className="mb-2 flex justify-between text-[14px]">
              <span className="text-muted">With Helios Craft</span>
              <span className="num">
                <AnimatedNumber value={newTotal} format={perMonth} />
              </span>
            </div>
            <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full bg-amber transition-[width] duration-700 ease-out"
                style={{ width: percent(estimate.payment, widest) }}
              />
              <div
                className="h-full bg-amber/40 transition-[width] duration-700 ease-out"
                style={{ width: percent(estimate.remainingBill, widest) }}
              />
            </div>
            <p className="mt-2 text-[13px] text-muted">
              Loan{" "}
              <span className="num text-ink">
                <AnimatedNumber value={estimate.payment} format={formatUsd} />
              </span>{" "}
              + remaining bill{" "}
              <span className="num text-ink">
                <AnimatedNumber value={estimate.remainingBill} format={formatUsd} />
              </span>
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-5 pt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[17px]">
            {saves ? "You save" : "You pay"}{" "}
            <span className={`num ${saves ? "text-[#7FDDA9]" : "text-[#F0A479]"}`}>
              <AnimatedNumber value={Math.abs(monthlySavings)} format={formatUsd} />
            </span>
            {saves ? " a month from day one." : " more a month for backup power."}
          </p>
          <button
            type="button"
            onClick={() =>
              openQuote({
                fallbackProperty: "Residential",
                bill: billRangeFor(bill),
                battery: battery ? "Solar + whole-home battery" : "Solar only",
                step: 3,
              })
            }
            className="btn btn-white group shrink-0"
          >
            Lock in this estimate{" "}
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </>
  );
}
