/**
 * A compressed day for the battery demo. Solar rises and falls with passing clouds, home use
 * wanders, and the battery charges on surplus or covers the shortfall down to a backup reserve.
 * During an outage it powers the whole home on its own.
 */
const CAPACITY_KWH = 27;
const RESERVE_PERCENT = 30;
const MAX_KW = 7.6;
const STEP_HOURS = 0.08;

export const BATTERY_STEP_MS = 300;

export type BatteryState = {
  outage: boolean;
  charge: number; // percent
  dayPhase: number; // 0–1
  cloud: number;
  homeKw: number;
  flow: "charging" | "discharging" | "idle";
};

export const INITIAL_BATTERY: BatteryState = {
  outage: false,
  charge: 92,
  dayPhase: 0.56,
  cloud: 1,
  homeKw: 1.2,
  flow: "charging",
};

const wander = (value: number, step: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value + (Math.random() - 0.5) * step));

function batteryPower({ outage, charge, homeKw }: BatteryState, solarKw: number) {
  if (outage) return -homeKw;
  const net = solarKw - homeKw;
  if (net > 0) return charge < 100 ? Math.min(net, MAX_KW) : 0;
  return charge > RESERVE_PERCENT ? Math.max(net, -MAX_KW) : 0;
}

export function stepBattery(state: BatteryState): BatteryState {
  const dayPhase = (state.dayPhase + STEP_HOURS / 24) % 1;
  const cloud = wander(state.cloud, 0.35, 0.2, 1);
  const evening = Math.exp(-((dayPhase - 0.78) ** 2) / 0.004);
  const homeKw = wander(state.homeKw, 0.3, 0.7, 2.4) * 0.9 + (1.1 + 1.6 * evening) * 0.1;
  const solarKw = Math.max(0, Math.sin((Math.PI * (dayPhase - 0.25)) / 0.5)) * 7 * cloud;

  const power = batteryPower({ ...state, homeKw }, solarKw);
  const floor = state.outage ? 5 : RESERVE_PERCENT;
  const charge = Math.max(floor, Math.min(100, state.charge + ((power * STEP_HOURS) / CAPACITY_KWH) * 100));
  const flow = power < -0.05 ? "discharging" : power > 0.05 ? "charging" : "idle";

  return { outage: state.outage, charge, dayPhase, cloud, homeKw, flow };
}

export const runtimeHours = ({ charge, homeKw }: BatteryState) =>
  Math.max(0, Math.floor((CAPACITY_KWH * charge) / 100 / homeKw));
