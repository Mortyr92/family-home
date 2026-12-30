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

/* ---- Washing machines, dryers and dishwashers ---- */
/** What a machine is doing. */
export type Stage = "run" | "pause" | "wait" | "done" | "idle" | "off" | "error";
export type Machine = { stage: Stage; /** Minutes left. */ left?: number; /** Percent done. */ progress?: number; program?: string; phase?: string; /** The entity that says what it does. */ status?: string; /** All entities of the machine. */ ids: string[] };
/** The words that machines use for what they do: WashData, Home Connect, Miele, LG, Samsung, Electrolux and others. */
const STAGE_WORDS: Record<Exclude<Stage, "off"> | "off", string> = {
  error: "error failure fault alarm exception power_fail power_failure aborting program_interrupted blocked service actionrequired action_required",
  pause: "pause paused user_paused paused_program delay_paused smart_grid_pause rinse_hold hold stopping",
  wait: "delayedstart delayed_start delay_wait reserved reservation programmed waiting_to_start waiting_for_start delay_countdown smart_delay delay_wash scheduled_start appointing delay waiting scheduled",
  done: "finished finish complete completed done end ended end_of_cycle program_ended process_finished cycle_complete cycle_finished washing_complete drying_complete clean interrupted",
  off: "off power_off inactive not_running not_connected powered_off",
  idle: "idle ready standby stop stopped initial initializing ready_to_start none power_on on_idle setting force_stopped cancel cancelled sleep",
  run: "run start starting running ending in_use active working process_running program_running wash washing main_wash pre_wash prewash mainwash rinse rinsing spin spinning drain draining dry drying pre_drying timed_drying extra_dry anticrease anti_crease anti_wrinkle wrinkle_prevent wrinkle_care refreshing sanitizing hygiene soak soaking softening steam heating heat cooling cool_down detecting weight_sensing sensing filling cycle_filling cycle_rinsing cycle_spinning cycle_washing running_maincycle running_postcycle cleaning",
};
const STAGE_OF: Record<string, Stage> = Object.fromEntries(Object.entries(STAGE_WORDS).flatMap(([stage, words]) => words.split(" ").map(word => [word, stage as Stage])));
const word = (value: unknown) => String(value ?? "").trim().replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase().replace(/[\s.-]+/g, "_");
export const stageOf = (value: unknown): Stage | undefined => STAGE_OF[word(value)];

type Entry = { area_id?: string | null; device_id?: string | null; translation_key?: string | null; platform?: string; hidden?: boolean; entity_category?: string | null };
export type Known = { entities?: Record<string, Entry | undefined>; devices?: Record<string, { area_id?: string | null; name?: string | null; name_by_user?: string | null; model?: string | null } | undefined> };
/** The entities of the device an entity is part of, with the entity itself first. */
export function deviceOf(known: Known | undefined, states: States, entity: string): string[] {
  const device = known?.entities?.[entity]?.device_id, all = device ? Object.entries(known!.entities!).filter(([id, entry]) => entry?.device_id === device && states[id]).map(([id]) => id) : [];
  return [entity, ...all.filter(id => id !== entity)];
}
/** What an entity is, in a few words: its translation key when there is one, else its own name without the domain. */
const keyOf = (known: Known | undefined, id: string) => `${known?.entities?.[id]?.translation_key || ""} ${id.split(".")[1] || ""}`.toLowerCase();
const number = (state?: State) => state && !GONE.includes(state.state) && state.state !== "" && Number.isFinite(Number(state.state)) ? Number(state.state) : undefined;
/** Minutes from a duration in any unit, a text like 1:05, or a time when it will be ready. */
function minutes(state?: State): number | undefined {
  if (!state || GONE.includes(state.state)) return undefined;
  if (state.attributes.device_class === "timestamp") { const at = Date.parse(state.state); return Number.isFinite(at) ? Math.max(0, (at - Date.now()) / 60000) : undefined; }
  const clock = /^(\d+):([0-5]?\d)(?::([0-5]?\d))?$/.exec(state.state.trim()); if (clock) return Number(clock[1]) * 60 + Number(clock[2]) + (clock[3] ? Number(clock[3]) / 60 : 0);
  const value = number(state); if (value === undefined) return undefined;
  const unit = String(state.attributes.unit_of_measurement || "min").toLowerCase();
  return value * (/^(s|sec|seconds?)$/.test(unit) ? 1 / 60 : /^(h|hr|hours?)$/.test(unit) ? 60 : 1);
}
const NOTHING = ["detecting", "unknown", "none", "", "off", "idle"];
/** What a washing machine, dryer or dishwasher does, from the entity it is linked to and the other entities of its device. */
export function machineOf(states: States, known: Known | undefined, entity?: string): Machine {
  if (!entity || !states[entity]) return { stage: "off", ids: entity ? [entity] : [] };
  const ids = deviceOf(known, states, entity), key = (id: string) => keyOf(known, id), find = (test: RegExp, domains = ["sensor"]) => ids.find(id => domains.includes(id.split(".")[0]) && test.test(key(id)));
  const words = (id?: string) => !!id && number(states[id]) === undefined && !GONE.includes(states[id]!.state);
  // The entity that says best what it does: a status, then a running sensor, then the power.
  const status = [find(/(^|_|\s)(state|status|operation_state|operating_state|machine_state|run_state|appliance_state|toestand)(\s|$)/), entity].find(id => id && words(id) && ["sensor", "binary_sensor", "switch", "input_boolean"].includes(id.split(".")[0]))
    , running = find(/running|in_use|active|draait|bezig/, ["binary_sensor"]), power = ids.find(id => id.startsWith("sensor.") && (states[id]!.attributes.device_class === "power" || ["W", "kW"].includes(states[id]!.attributes.unit_of_measurement)));
  let stage: Stage = "off";
  const value = status ? states[status]!.state : undefined, domain = status?.split(".")[0];
  if (status && domain === "sensor") stage = stageOf(value) || (value === "unknown" || value === "detecting" ? (states[running || ""]?.state === "on" ? "run" : "off") : "idle");
  else if (status && domain === "binary_sensor") stage = value === "on" ? "run" : "off";
  if ((!status || domain === "switch" || domain === "binary_sensor" && !running && stage === "off") && power) { const watt = (number(states[power]) ?? 0) * (states[power]!.attributes.unit_of_measurement === "kW" ? 1000 : 1); stage = watt > 5 ? "run" : states[entity]?.state === "on" ? "idle" : "off"; }
  else if (status && domain === "switch") stage = value === "on" ? "idle" : "off";
  if (stage === "off" && running && states[running]?.state === "on") stage = "run";
  const left = minutes(states[find(/time_remaining|remaining|time_left|remain|resterend|tijd_over|finish|end_time|klaar/) || ""]), progress = number(states[find(/progress|voortgang/) || ""]);
  const text = (id?: string) => { const v = id ? states[id]!.state : ""; return id && !NOTHING.includes(word(v)) && number(states[id]) === undefined ? v : undefined; };
  return { stage, ids, status, left: stage === "run" || stage === "pause" || stage === "wait" ? left : undefined, progress: stage === "run" || stage === "pause" ? progress : stage === "done" ? 100 : undefined,
    program: text(find(/(^|_|\s)(program|programme|current_program|active_program|selected_program|programma|cycle_program)(\s|$)/, ["sensor", "select"])), phase: text(find(/phase|fase/)) };
}
/** Machines that come alive in the house. */
export const MACHINES = ["washer", "dryer", "dishwasher"];
