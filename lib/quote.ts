import { sizeSystem } from "./estimate";

export const PROPERTY_TYPES = [
  { value: "Residential", detail: "Home, ranch, or ADU", icon: "home" },
  { value: "Commercial", detail: "Shop, farm, winery, or warehouse", icon: "building" },
  { value: "New Build / Architect", detail: "Plan solar in before you build", icon: "compass" },
] as const;

export const BILL_RANGES = [
  { value: "Under $150", label: "< $150", typical: 120 },
  { value: "$150–$300", label: "$150–300", typical: 225 },
  { value: "$300–$500", label: "$300–500", typical: 400 },
  { value: "$500+", label: "$500+", typical: 650 },
] as const;

export const BATTERY_OPTIONS = [
  { value: "Solar only", label: "Solar only" },
  { value: "Solar + whole-home battery", label: "Solar + whole-home battery" },
  { value: "Not sure — advise me", label: "Not sure yet" },
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number]["value"];
export type BillRange = (typeof BILL_RANGES)[number]["value"];
export type BatteryOption = (typeof BATTERY_OPTIONS)[number]["value"];

export type QuoteAnswers = {
  property: PropertyType | null;
  bill: BillRange | null;
  battery: BatteryOption | null;
};

export type QuoteContact = {
  street: string;
  city: string;
  zip: string;
  name: string;
  email: string;
  phone: string;
  text: boolean;
};

export type ContactField = Exclude<keyof QuoteContact, "text">;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type QuoteRequest = {
  property: PropertyType;
  bill: BillRange;
  battery: BatteryOption;
  contact: QuoteContact;
};

export type QuoteReceipt = {
  reference: string;
  firstName: string;
  address: string;
  kw: string;
  panels: string;
  storage: string;
  summary: { label: string; value: string }[];
};

export function billRangeFor(bill: number): BillRange {
  if (bill < 150) return "Under $150";
  if (bill < 300) return "$150–$300";
  if (bill < 500) return "$300–$500";
  return "$500+";
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export const cleanZip = (value: string) => value.replace(/\D/g, "").slice(0, 5);

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length > 6) return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  if (digits.length > 3) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return digits;
}

export function validateContact({ street, zip, name, email }: QuoteContact): ContactErrors {
  return {
    ...(street.trim().length < 4 && { street: "Enter the street address." }),
    ...(!/^\d{5}$/.test(zip) && { zip: "5-digit ZIP." }),
    ...(name.trim().length < 2 && { name: "Please add your name." }),
    ...(!isEmail(email.trim()) && { email: "Enter a valid email." }),
  };
}

/**
 * DEMO ONLY: nothing is sent or stored. This waits, then returns a made-up reference number and a
 * rough system size. Replace the body with a real request (a route handler, CRM, or email) before
 * launch. The drawer only depends on the returned receipt.
 */
export async function submitQuote({ property, bill, battery, contact }: QuoteRequest): Promise<QuoteReceipt> {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const typicalBill = BILL_RANGES.find((range) => range.value === bill)?.typical ?? 0;
  const wantsBattery = battery !== "Solar only";
  const system = sizeSystem({ bill: typicalBill, sun: "good", battery: wantsBattery });
  const scale = property === "Commercial" ? 4 : 1;
  const city = contact.city.trim();

  return {
    reference: `HC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    firstName: contact.name.trim().split(/\s+/)[0],
    address: contact.street.trim() + (city && `, ${city}`),
    kw: `~${(system.kw * scale).toFixed(1)}`,
    panels: `~${system.panels * scale}`,
    storage: wantsBattery ? String(system.batteries * scale) : "None",
    summary: [
      { label: "Property", value: property },
      { label: "Bill", value: bill },
      { label: "Battery", value: battery },
      { label: "Contact", value: contact.email.trim() + (contact.phone && ` · ${contact.phone}`) },
      { label: "Follow-up", value: contact.text ? "Text" : "Call or email" },
    ],
  };
}
