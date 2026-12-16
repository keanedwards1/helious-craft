/** A replayed day of solar production and home use, plotted on a 400-unit-wide chart. */
const START_HOUR = 6;
const END_HOUR = 21;
const PEAK_KW = 11.2;
const MAX_KW = 12;
const BATTERY_KWH = 27;
const BATTERY_MAX_KW = 7.6;

export const CHART_WIDTH = 400;

/** Replay speed: the whole chart plays in 24 seconds. */
export const HOURS_PER_SECOND = (END_HOUR - START_HOUR) / 24;

export const solarAt = (hour: number) =>
  hour <= 6 || hour >= 20 ? 0 : PEAK_KW * Math.pow(Math.sin((Math.PI * (hour - 6)) / 14), 1.35);

export const homeAt = (hour: number) =>
  0.85 +
  1.1 * Math.exp(-((hour - 7.5) ** 2) / 0.8) +
  2.4 * Math.exp(-((hour - 18.8) ** 2) / 2.2) +
  0.35 * Math.sin(hour * 2.3) ** 2;

export const xOf = (hour: number) => ((hour - START_HOUR) / (END_HOUR - START_HOUR)) * CHART_WIDTH;
export const hourAt = (x: number) => START_HOUR + (x / CHART_WIDTH) * (END_HOUR - START_HOUR);
export const yOf = (kw: number) => 112 - (kw / MAX_KW) * 100;

function pathFor(kwAt: (hour: number) => number) {
  let d = "";
  for (let hour = START_HOUR; hour <= END_HOUR + 1e-6; hour += 0.1) {
    d += `${d ? "L" : "M"}${xOf(hour).toFixed(1)} ${yOf(kwAt(hour)).toFixed(1)}`;
  }
  return d;
}

export const SOLAR_PATH = pathFor(solarAt);
export const SOLAR_AREA_PATH = `${SOLAR_PATH}L${CHART_WIDTH} ${yOf(0)}L0 ${yOf(0)}Z`;
export const HOME_PATH = pathFor(homeAt);

export function formatClock(hour: number) {
  const h = Math.floor(hour);
  const minutes = Math.floor((hour - h) * 60);
  return `${h % 12 || 12}:${String(minutes).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export type Replay = { hour: number; charge: number; gridKw: number };

export function advanceReplay(replay: Pick<Replay, "hour" | "charge">, hours: number): Replay {
  let hour = replay.hour + hours;
  let charge = replay.charge;
  if (hour > END_HOUR) {
    hour = START_HOUR;
    charge = 38;
  }
  const net = solarAt(hour) - homeAt(hour);
  let batteryKw = 0;
  if (net > 0 && charge < 100) batteryKw = Math.min(net, BATTERY_MAX_KW);
  else if (net < 0 && charge > 10) batteryKw = Math.max(net, -BATTERY_MAX_KW);
  return {
    hour,
    charge: Math.max(10, Math.min(100, charge + ((batteryKw * hours) / BATTERY_KWH) * 100)),
    gridKw: net - batteryKw,
  };
}

export const REPLAY_START = advanceReplay({ hour: START_HOUR, charge: 38 }, 0);
/** The still frame shown when the visitor prefers reduced motion. */
export const REPLAY_STILL = advanceReplay({ hour: 13.2, charge: 74 }, 0);
