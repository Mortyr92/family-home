// The weather outside, as the 3D house shows it: clouds, rain, snow, fog and thunder. Pure, so it can be tested.

export type Kind = "clear" | "partly" | "cloudy" | "rain" | "pour" | "snow" | "sleet" | "hail" | "fog" | "storm" | "wind" | "none";
/** `cloud`, `rain`, `snow` and `fog` go from 0 to 1. `wind` is in meters per second, `bearing` where it comes from (compass degrees). */
export type Sky = { kind: Kind; entity?: string; cloud: number; rain: number; snow: number; fog: number; storm: boolean; wind: number; bearing: number; hail?: boolean };
type State = { entity_id: string; state: string; attributes: Record<string, unknown> };
type States = Record<string, State | undefined>;

export const CLEAR: Sky = { kind: "none", cloud: 0.15, rain: 0, snow: 0, fog: 0, storm: false, wind: 0, bearing: 270 };

/** What each condition of Home Assistant looks like. */
const LOOKS: Record<string, Omit<Sky, "entity" | "wind" | "bearing">> = {
  sunny: { kind: "clear", cloud: 0.05, rain: 0, snow: 0, fog: 0, storm: false },
  "clear-night": { kind: "clear", cloud: 0.05, rain: 0, snow: 0, fog: 0, storm: false },
  partlycloudy: { kind: "partly", cloud: 0.45, rain: 0, snow: 0, fog: 0, storm: false },
  cloudy: { kind: "cloudy", cloud: 0.88, rain: 0, snow: 0, fog: 0, storm: false },
  fog: { kind: "fog", cloud: 0.8, rain: 0, snow: 0, fog: 0.85, storm: false },
  rainy: { kind: "rain", cloud: 0.92, rain: 0.5, snow: 0, fog: 0.1, storm: false },
  pouring: { kind: "pour", cloud: 1, rain: 1, snow: 0, fog: 0.25, storm: false },
  lightning: { kind: "storm", cloud: 0.95, rain: 0, snow: 0, fog: 0, storm: true },
  "lightning-rainy": { kind: "storm", cloud: 1, rain: 0.85, snow: 0, fog: 0.15, storm: true },
  snowy: { kind: "snow", cloud: 0.92, rain: 0, snow: 0.7, fog: 0.15, storm: false },
  "snowy-rainy": { kind: "sleet", cloud: 0.95, rain: 0.4, snow: 0.4, fog: 0.1, storm: false },
  hail: { kind: "hail", cloud: 0.95, rain: 0.3, snow: 0.6, fog: 0, storm: false, hail: true },
  windy: { kind: "wind", cloud: 0.3, rain: 0, snow: 0, fog: 0, storm: false },
  "windy-variant": { kind: "wind", cloud: 0.65, rain: 0, snow: 0, fog: 0, storm: false },
  exceptional: { kind: "cloudy", cloud: 0.75, rain: 0, snow: 0, fog: 0, storm: false },
};

/** The weather entity to show: the one chosen, none when it is switched off, else the one that looks like the forecast for home. */
export function weatherEntity(states: States, chosen?: string): string | undefined {
  if (chosen === "off") return undefined;
  if (chosen) return chosen;
  const all = Object.keys(states).filter(id => id.startsWith("weather.") && states[id]?.state !== "unavailable").sort();
  return all.find(id => /home|thuis|forecast/.test(id)) || all[0];
}

const SPEED: Record<string, number> = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 };
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

/** The weather right now. Without a weather entity it is a light sky without rain. */
export function skyOf(states: States, chosen?: string): Sky {
  const entity = weatherEntity(states, chosen), state = entity ? states[entity] : undefined, look = state && LOOKS[state.state];
  if (!state || !look) return { ...CLEAR, entity };
  const a = state.attributes, sky: Sky = { ...look, entity, wind: 0, bearing: 270 };
  const cover = Number(a.cloud_coverage); if (a.cloud_coverage !== undefined && a.cloud_coverage !== null && Number.isFinite(cover)) sky.cloud = clamp(Math.max(cover / 100, sky.rain || sky.snow ? 0.8 : 0));
  const wind = Number(a.wind_speed); if (Number.isFinite(wind)) sky.wind = wind * (SPEED[String(a.wind_speed_unit || "km/h")] ?? 1 / 3.6);
  if (look.kind === "wind" && sky.wind < 8) sky.wind = 10;
  const bearing = Number(a.wind_bearing); if (Number.isFinite(bearing)) sky.bearing = bearing; else if (typeof a.wind_bearing === "string") sky.bearing = compass(a.wind_bearing);
  const seen = Number(a.visibility), unit = String(a.visibility_unit || "km"); if (Number.isFinite(seen) && seen > 0) { const km = unit === "mi" ? seen * 1.609 : unit === "m" ? seen / 1000 : seen; if (km < 1) sky.fog = Math.max(sky.fog, clamp(1 - km)); }
  return sky;
}
const POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const compass = (text: string) => { const i = POINTS.indexOf(text.toUpperCase().replace(/O/g, "E").replace(/Z/g, "S")); return i < 0 ? 270 : i * 22.5; };

/** How much of the direct sun gets through the clouds, and how bright the sky is around the house. */
export const sunThrough = (sky: Sky) => clamp(1 - sky.cloud * 0.88 - sky.fog * 0.3);
export const daylight = (sky: Sky) => (1 - sky.cloud * 0.28 - sky.rain * 0.12 - sky.fog * 0.05) * (sky.snow > 0.3 ? 1.1 : 1);

/** Where rain and snow move to, on the plan, in meters per second: the wind blows from its bearing. */
export function drift(sky: Sky, north: number): [number, number] {
  const to = (sky.bearing + 180 - north) * Math.PI / 180, speed = Math.min(sky.wind, 25);
  return [Math.sin(to) * speed, -Math.cos(to) * speed];
}

/** Where north points on the plan: 0 is up, 90 is to the right. */
export const northOnPlan = (north: number) => ((-north % 360) + 360) % 360;
