// A house as a file: to keep a copy, to move it to another Home Assistant, or to have it made elsewhere.
// What is accepted here is the same as what custom_components/family_home/schema.py accepts.
import { coverKinds, itemKinds, lampKinds, openingKinds, type House } from "./house";

export const houseFile = (house: House) => JSON.stringify(house, null, 1);

type Check = (value: unknown, path: string) => unknown;
const fail = (path: string, what: string): never => { throw new Error(`${path || "file"}: ${what}`); };
const number = (low: number, high: number): Check => (v, path) => typeof v === "number" && Number.isFinite(v) && v >= low && v <= high ? v : fail(path, `expected a number from ${low} to ${high}`);
const text = (length: number): Check => (v, path) => typeof v === "string" && v.length <= length ? v : fail(path, `expected a text of at most ${length} characters`);
const match = (pattern: RegExp, what: string, length = 1000): Check => (v, path) => typeof v === "string" && v.length <= length && pattern.test(v) ? v : fail(path, `expected ${what}`);
const oneOf = (...values: unknown[]): Check => (v, path) => values.includes(v) ? v : fail(path, `expected one of ${values.join(", ")}`);
const bool: Check = (v, path) => typeof v === "boolean" ? v : fail(path, "expected true or false");
const list = (item: Check, max: number, min = 0): Check => (v, path) => Array.isArray(v) && v.length >= min && v.length <= max ? v.map((entry, i) => item(entry, `${path}[${i}]`)) : fail(path, `expected a list of ${min} to ${max}`);
const optional = (check: Check) => ({ optional: check });
/** Fields that are not known are left out, as when the house is saved. */
const shape = (fields: Record<string, Check | { optional: Check }>): Check => (v, path) => {
  if (!v || typeof v !== "object" || Array.isArray(v)) return fail(path, "expected an object");
  const out: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(fields)) {
    const value = (v as Record<string, unknown>)[key], where = path ? `${path}.${key}` : key;
    if (value === undefined) { if (typeof field === "function") fail(where, "is missing"); }
    else out[key] = (typeof field === "function" ? field : field.optional)(value, where);
  }
  return out;
};

const id = match(/^[A-Za-z0-9_-]{1,40}$/, "an id of letters, digits, _ or -");
const color = match(/^#[0-9a-fA-F]{6}$/, "a color like #a98577");
const entity = match(/^([a-z0-9_]+\.[a-z0-9_]+)?$/, "an entity like light.kitchen");
const icon = match(/^([a-z0-9]+:[a-z0-9-]+)?$/, "an icon like mdi:fan", 80);
const place = number(-500, 500), size = number(0, 100), angle = number(-3600, 3600);
const point: Check = list(place, 2, 2);

const room = shape({ id, name: text(80), floor: oneOf("wood", "tile", "carpet", "concrete", "grass", "paving", "slate", "planks"), wall: color, points: list(point, 60, 3), outdoor: optional(bool), sensor: optional(entity), air: optional(list(match(/^sensor\.[a-z0-9_]+$/, "a sensor like sensor.co2"), 8)), area: optional(text(100)), hidden: optional(bool), lights: optional(list(match(/^(group:[A-Za-z0-9_-]{1,40}|[a-z0-9_]+\.[a-z0-9_]+)$/, "a lamp like light.kitchen or a group"), 60)) });
const group = shape({ id, name: text(80), entities: list(entity, 100) });
const cover = shape({ kind: oneOf(...Object.keys(coverKinds)), entity: optional(entity), invert: optional(bool) });
const opening = shape({ id, kind: oneOf(...Object.keys(openingKinds)), x: place, y: place, width: size, height: size, sill: size, entity: optional(entity), open: optional(bool), flip: optional(bool), swing: optional(bool), bars: optional(bool), cover: optional(cover), cover2: optional(cover) });
const lamp = shape({ id, kind: oneOf(...Object.keys(lampKinds)), x: place, y: place, z: number(-10, 20), beam: number(5, 360), angle, tilt: optional(number(0, 180)), length: size, lumen: number(0, 50000), entity: optional(entity), parts: optional(list(entity, 6)) });
const gasSplit = shape({ meter: match(/^sensor\.[a-z0-9_]+$/, "a sensor like sensor.gas"), mode: oneOf("rule", "entity"), climates: optional(list(match(/^climate\.[a-z0-9_]+$/, "a thermostat like climate.living"), 20)), power: optional(entity), watts: optional(number(0, 10000)), heating: optional(entity), tapwater: optional(entity) });
const item = shape({ id, kind: oneOf(...Object.keys(itemKinds)), x: place, y: place, w: size, d: size, h: size, angle, color, z: optional(number(0, 20)), flip: optional(bool), entity: optional(entity), name: optional(text(80)), icon: optional(icon), gas: optional(gasSplit) });
const start = shape({ turn: number(-360, 360), tilt: number(0, 90), zoom: number(0.05, 5), x: number(-100, 100), y: number(-100, 100) });
const button = shape({ id, shape: oneOf("round", "square", "push"), size: oneOf("s", "m", "l"), color, x: number(0, 1), y: number(0, 1), entity: optional(entity), name: optional(text(80)), icon: optional(icon), label: optional(bool), tap: optional(oneOf("act", "card")) });
const roof = shape({ id, kind: oneOf("gable", "hip", "shed", "flat"), x: place, y: place, w: size, d: size, angle, pitch: number(0, 75), color, chimney: optional(bool) });
// Only a picture that is in the file itself; never an address that would be loaded from somewhere else.
const underlay = shape({ src: match(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "a JPEG picture inside the file", 1_500_000), x: place, y: place, width: number(0.1, 500), ratio: number(0.01, 100) });
const floor = shape({ id, name: text(80), height: number(1, 10), rooms: list(room, 80), openings: list(opening, 200), lamps: list(lamp, 200), items: list(item, 400), roofs: optional(list(roof, 20)), underlay: optional(underlay) });
const house = shape({ version: oneOf(1), north: number(-360, 360), floors: list(floor, 8, 1), outside: shape({ wall: oneOf("brick", "plaster", "boards"), color, frame: color, door: color }), groups: optional(list(group, 60)), names: optional(bool), weather: optional(match(/^(off|weather\.[a-z0-9_]+)$/, "off or a weather entity like weather.home")), start: optional(shape({ cut: optional(start), outside: optional(start) })), buttons: optional(list(button, 40)) });

/** Read a house file. Throws an error that says which part is wrong. */
export function parseHouseFile(content: string): House {
  let value: unknown;
  try { value = JSON.parse(content); } catch { return fail("", "is not a house file (no valid JSON)"); }
  const result = house(value, "") as House;
  const floors = new Set<string>();
  for (const f of result.floors) {
    f.roofs ??= [];
    if (floors.has(f.id)) fail("floors", `id ${f.id} is used twice`);
    floors.add(f.id);
    const seen = new Set<string>();
    for (const thing of [...f.rooms, ...f.openings, ...f.lamps, ...f.items, ...f.roofs]) { if (seen.has(thing.id)) fail(f.name, `id ${thing.id} is used twice`); seen.add(thing.id); }
  }
  return result;
}
