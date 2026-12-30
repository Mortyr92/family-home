// What the devices of Home Assistant say, in the terms of the house: how bright a lamp is, how far a shutter is closed.
import { covers, type Item, type Lamp, type Opening } from "./house";

export type State = { entity_id: string; state: string; attributes: Record<string, any> };
export type States = Record<string, State | undefined>;
export type Rgb = [number, number, number];
export type Light = { level: number; color: Rgb };

const GONE = ["unavailable", "unknown"];
export const nameOf = (states: States, entity?: string) => entity ? String(states[entity]?.attributes.friendly_name || entity) : "";
export const isGone = (states: States, entity?: string) => !!entity && (!states[entity] || GONE.includes(states[entity]!.state));

/** The color of white light, from warm (2000) to cold (6500). */
export function kelvin(value: number): Rgb {
  const t = Math.min(Math.max(value, 1500), 9000) / 100;
  const r = t <= 66 ? 255 : 329.7 * (t - 60) ** -0.1332, g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.1 * (t - 60) ** -0.0755, b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305.04;
  return even([r, g, b].map(v => Math.min(Math.max(v, 0), 255) / 255) as Rgb, 0.62);
}
/** To linear light of the same brightness for every color, with a bit of white in it: also a pure blue lamp lights a room. */
function even(color: Rgb, white = 0.12): Rgb {
  const linear = color.map(v => v ** 2.2 * (1 - white) + white) as Rgb, bright = linear[0] * 0.3 + linear[1] * 0.55 + linear[2] * 0.15;
  return linear.map(v => v / Math.max(bright, 0.25)) as Rgb;
}
export function lightOf(states: States, lamp: Pick<Lamp, "entity">): Light {
  const state = lamp.entity ? states[lamp.entity] : undefined, a = state?.attributes || {};
  const warm = kelvin(2800);
  if (state?.state !== "on") return { level: 0, color: warm };
  const level = typeof a.brightness === "number" ? Math.max(a.brightness / 255, 0.03) : 1;
  const white = a.color_mode === "color_temp" || a.color_mode === "white" || !Array.isArray(a.rgb_color);
  const temperature = a.color_temp_kelvin || (a.color_temp ? 1e6 / a.color_temp : 2800);
  return { level, color: white ? kelvin(temperature) : even(a.rgb_color.slice(0, 3).map((v: number) => v / 255) as Rgb) };
}

/** How far something is closed: 0 is open and 1 is closed. Home Assistant counts the other way: position 100 is open. */
export function closedOf(states: States, entity?: string, invert = false): number {
  const state = entity ? states[entity] : undefined;
  if (!state || GONE.includes(state.state)) return 0;
  const position = state.attributes.current_position;
  const closed = typeof position === "number" ? 1 - Math.min(Math.max(position, 0), 100) / 100 : state.state === "closed" || state.state === "closing" ? 1 : 0;
  return invert ? 1 - closed : closed;
}
export const coverOf = (states: States, opening: Opening, index = 0) => { const cover = covers(opening)[index]; return cover ? closedOf(states, cover.entity, cover.invert) : 0; };
/** How far a door, or a garage door, is open. */
export function openOf(states: States, opening: Opening): number {
  if (opening.kind === "gap") return 1;
  if (!opening.entity) return opening.open ? 1 : 0;
  if (opening.entity.startsWith("cover.")) return states[opening.entity] ? 1 - closedOf(states, opening.entity) : 0;
  return ["on", "open", "opening"].includes(states[opening.entity]?.state || "") ? 1 : 0;
}
export const itemOn = (states: States, item: Pick<Item, "entity">) => !!item.entity && !["off", "standby", "idle", "closed", "locked", "not_home", ...GONE].includes(states[item.entity]?.state || "off");

export type Air = "heat" | "cool" | "fan" | "dry";
/** What an air conditioner or radiator blows right now. A device that is on but has reached its temperature blows nothing. */
export function airOf(states: States, entity?: string): Air | undefined {
  const state = entity ? states[entity] : undefined; if (!state || state.state === "off" || GONE.includes(state.state)) return undefined;
  const a = state.attributes, domain = state.entity_id.split(".")[0];
  if (domain === "fan") return state.state === "on" ? "fan" : undefined;
  if (domain === "water_heater") return "heat";
  if (domain !== "climate") return state.state === "on" ? "heat" : undefined;
  if (a.hvac_action) return ({ heating: "heat", preheating: "heat", cooling: "cool", drying: "dry", fan: "fan" } as Record<string, Air>)[a.hvac_action];
  const known = ({ heat: "heat", cool: "cool", dry: "dry", fan_only: "fan" } as Record<string, Air>)[state.state]; if (known) return known;
  // On automatic, and it does not say what it is doing: look at the temperatures.
  const now = Number(a.current_temperature), low = Number(a.target_temp_low ?? a.temperature), high = Number(a.target_temp_high ?? a.temperature);
  return now < low - 0.2 ? "heat" : now > high + 0.2 ? "cool" : undefined;
}

/** Where the sun is, in degrees: the height above the horizon and the direction of the compass. Without a sun it is day. */
export function sunOf(states: States) {
  const sun = states["sun.sun"]?.attributes;
  return typeof sun?.elevation === "number" ? { elevation: sun.elevation as number, azimuth: Number(sun.azimuth) || 180 } : { elevation: 35, azimuth: 150 };
}
/** What a tap does: lamps and switches change at once, everything else opens first, so no shutter or lock moves by accident. */
export const tapToggles = (entity: string) => ["light", "switch", "input_boolean", "fan"].includes(entity.split(".")[0]);

export { MACHINES, deviceOf, machineOf, stageOf, type Known, type Machine, type Stage } from "./family-news";
