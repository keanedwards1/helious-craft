import { formatInteger } from "./format";

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "residential", label: "Residential" },
  { id: "estate", label: "Custom Estates" },
  { id: "commercial", label: "Commercial" },
  { id: "offgrid", label: "Off-Grid + Battery" },
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number]["id"];
export type ProjectCategory = Exclude<ProjectFilter, "all">;

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  residential: "Residential",
  estate: "Custom Estate",
  commercial: "Commercial",
  offgrid: "Off-Grid + Battery",
};

export type Project = {
  id: string;
  name: string;
  location: string;
  category: ProjectCategory;
  year: number;
  panels: number;
  watts: number;
  /** Null for solar-only systems. */
  battery: string | null;
  /** A shorter battery label for the project card. */
  batteryShort?: string;
  offsetPercent: number;
  /** Pexels photo id. */
  photo: number;
  roof: string;
  days: number;
  story: string;
};

export const PROJECTS: Project[] = [
  {
    id: "hillcrest",
    name: "Hillcrest Bungalow",
    location: "Berkeley, CA",
    category: "residential",
    year: 2025,
    panels: 18,
    watts: 430,
    battery: "1× Powerwall 3",
    offsetPercent: 94,
    photo: 12243093,
    roof: "Clay tile · 6:12",
    days: 2,
    story:
      "A 1920s tile roof in the hills. Tile hooks under every mount, so not one tile was cracked or replaced.",
  },
  {
    id: "oak",
    name: "Oak Hollow Ranch",
    location: "Templeton, CA",
    category: "estate",
    year: 2025,
    panels: 40,
    watts: 430,
    battery: "3× Powerwall 3",
    offsetPercent: 100,
    photo: 4320481,
    roof: "Ground mount · lower pasture",
    days: 3,
    story:
      "A ground array in the lower pasture, wired underground to the house and both barns. Three batteries carry the whole property through fire-season shutoffs, well pump included.",
  },
  {
    id: "feed",
    name: "Hollister Feed & Supply",
    location: "Hollister, CA",
    category: "commercial",
    year: 2024,
    panels: 120,
    watts: 430,
    battery: "1× 215 kWh cabinet",
    batteryShort: "215 kWh storage",
    offsetPercent: 88,
    photo: 9799994,
    roof: "Flat TPO · 14,000 sq ft",
    days: 5,
    story:
      "Installed in five days without closing the store. Storage keeps the walk-in coolers and registers running when the county loses power.",
  },
  {
    id: "cambria",
    name: "Cambria Pines Cabin",
    location: "Cambria, CA",
    category: "offgrid",
    year: 2024,
    panels: 14,
    watts: 430,
    battery: "2× Powerwall 3 + generator",
    batteryShort: "2× Powerwall 3",
    offsetPercent: 100,
    photo: 4501786,
    roof: "Metal · 4:12",
    days: 2,
    story:
      "Fully off-grid under the pines. Two batteries cover the nights; a propane generator starts itself if they ever dip below 15%.",
  },
  {
    id: "ridge",
    name: "The Ridge House",
    location: "Ojai, CA",
    category: "estate",
    year: 2025,
    panels: 33,
    watts: 430,
    battery: "3× Powerwall 3",
    offsetPercent: 98,
    photo: 9875683,
    roof: "Composition shingle · 5:12",
    days: 2,
    story:
      "Five roof planes, one clean layout. Every wire runs inside, and from the drive the arrays read as part of the roof.",
  },
  {
    id: "maple",
    name: "Maple Lane House",
    location: "Dublin, CA",
    category: "residential",
    year: 2024,
    panels: 22,
    watts: 430,
    battery: null,
    offsetPercent: 92,
    photo: 9875680,
    roof: "Concrete tile · 5:12",
    days: 1,
    story:
      "Split across the south and west slopes to catch the afternoon sun, when utility rates are highest.",
  },
  {
    id: "valle",
    name: "Valle Verde Winery",
    location: "Paso Robles, CA",
    category: "commercial",
    year: 2025,
    panels: 900,
    watts: 545,
    battery: "2× 1 MWh containers",
    batteryShort: "2 MWh storage",
    offsetPercent: 91,
    photo: 35425766,
    roof: "Ground mount · single-axis",
    days: 18,
    story:
      "Trackers between the vineyard blocks, paired with containerized storage to run crush-season refrigeration through the evening peak.",
  },
  {
    id: "redhill",
    name: "Red Hill Homestead",
    location: "Shandon, CA",
    category: "offgrid",
    year: 2025,
    panels: 28,
    watts: 430,
    battery: "3× Powerwall 3",
    offsetPercent: 100,
    photo: 15751124,
    roof: "Ground mount · fixed 30°",
    days: 3,
    story:
      "Three miles from the nearest pole. A ground array feeds batteries sized for four cloudy days, well-pump starts included.",
  },
  {
    id: "mesa",
    name: "Mesa Courtyard",
    location: "Scottsdale, AZ",
    category: "residential",
    year: 2025,
    panels: 26,
    watts: 440,
    battery: "2× Powerwall 3",
    offsetPercent: 98,
    photo: 8457868,
    roof: "Concrete tile · 4:12",
    days: 2,
    story: "Two batteries carry the pool pump and AC through monsoon-season outages.",
  },
];

const systemKw = ({ panels, watts }: Project) => (panels * watts) / 1000;

export function formatSystemSize(project: Project) {
  const kw = systemKw(project);
  return `${kw >= 100 ? formatInteger(Math.round(kw)) : kw.toFixed(1)} kW`;
}

export function formatAnnualOutput(project: Project) {
  const kwhPerKw = project.location.endsWith("AZ") ? 1700 : 1500;
  return `${formatInteger(Math.round((systemKw(project) * kwhPerKw) / 100) * 100)} kWh/yr`;
}

export const storageLabel = ({ battery, batteryShort }: Project) => batteryShort ?? battery ?? "Solar only";
