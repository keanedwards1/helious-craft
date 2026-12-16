const SUN = {
  moderate: { yield: 1250, offset: 0.88 },
  good: { yield: 1450, offset: 0.94 },
  ideal: { yield: 1650, offset: 0.98 },
} as const;

export type SunExposure = keyof typeof SUN;

const RATE = 0.32; // $/kWh
const RATE_ESCALATION = 0.04;
const PANEL_DEGRADATION = 0.005;
const PRICE_PER_WATT = 2.95;
const PANEL_WATTS = 430;
const LOAN_APR = 0.0649;
const LOAN_MONTHS = 300;
const TAX_CREDIT = 0.3;
const YEARS = 25;

type SystemInput = { bill: number; sun: SunExposure; battery: boolean };

/** System size for a monthly bill. */
export function sizeSystem({ bill, sun, battery }: SystemInput) {
  const annualUse = (bill * 12) / RATE;
  const { yield: sunYield, offset } = SUN[sun];
  const panels = Math.ceil((Math.max(3, (annualUse * offset) / sunYield) * 1000) / PANEL_WATTS);
  const kw = (panels * PANEL_WATTS) / 1000;
  const batteries = battery ? Math.max(1, Math.ceil(kw / 8)) : 0;
  return { annualUse, panels, kw, batteries, production: kw * sunYield };
}

/** System size plus 25-year financials. */
export function estimateSavings(input: SystemInput & { taxCredit: boolean }) {
  const { annualUse, panels, kw, batteries, production } = sizeSystem(input);
  const gross = kw * 1000 * PRICE_PER_WATT + (batteries ? 14500 + (batteries - 1) * 11000 : 0);
  const credit = input.taxCredit ? gross * TAX_CREDIT : 0;
  const net = gross - credit;
  const valueShare = input.battery ? 0.96 : 0.78;

  let lifetime = 0;
  let payback: number | null = null;
  for (let year = 0; year < YEARS; year++) {
    const used = Math.min(production * Math.pow(1 - PANEL_DEGRADATION, year), annualUse);
    const value = used * RATE * Math.pow(1 + RATE_ESCALATION, year) * valueShare;
    const before = lifetime;
    lifetime += value;
    if (payback === null && lifetime >= net) payback = year + (net - before) / value;
  }

  const monthlyRate = LOAN_APR / 12;
  const payment = (net * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -LOAN_MONTHS));
  const offset = Math.min(1, production / annualUse) * valueShare;

  return {
    kw,
    panels,
    credit,
    savings: lifetime - net,
    payback: payback ?? YEARS,
    payment,
    remainingBill: Math.max(15, input.bill * (1 - offset)),
  };
}
