// The house as it is built in the configurator. Everything is in meters: x to the right and y down on the floor plan.
// Only rooms are drawn; the walls follow from their edges, so two rooms next to each other share one wall.

import type { HouseButton } from "./buttons";
import { itemHeights, itemKinds } from "./items";
import type { Starts } from "./start";
export { itemHeights, itemKinds } from "./items";

export type Vec = [number, number];
export type RoomFloor = "wood" | "tile" | "carpet" | "concrete" | "grass" | "paving" | "slate" | "planks";
export type Room = { id: string; name: string; points: Vec[]; outdoor?: boolean; floor: RoomFloor; wall: string; sensor?: string;
  /** Sensors for the air: CO₂, fine dust, VOC, humidity. */ air?: string[];
  /** The area of Home Assistant that it is; the name then comes from there. */ area?: string;
  /** Do not show its name in the picture. */ hidden?: boolean;
  /** What is shown after a tap on the room: lamps, and own groups as "group:<id>". Without it, its own lamps. */ lights?: string[] };
/** Lamps that are used together. */
export type LampGroup = { id: string; name: string; entities: string[] };
export type OpeningKind = "window" | "door" | "frontdoor" | "doubledoor" | "slidingdoor" | "glassdoor" | "french" | "gardendoor" | "gap" | "garage";
export type CoverKind = "shutter" | "screen" | "awning" | "curtain" | "sheer" | "blind" | "pleated" | "venetian" | "vertical";
export type Cover = { kind: CoverKind; entity?: string; invert?: boolean };
export type Opening = {
  id: string; kind: OpeningKind; x: number; y: number; width: number; height: number; sill: number;
  /** A contact (binary_sensor), or the cover of a garage door. */
  entity?: string; open?: boolean;
  /** Mirrored: hinges, or slides, to the other side. */ flip?: boolean;
  /** Opens to the other side of the wall. */ swing?: boolean;
  /** Small panes with bars between them; a garden door then has a closed panel at the bottom. */ bars?: boolean;
  /** A window can have one on the outside and one on the inside. */ cover?: Cover; cover2?: Cover;
};
export type LampKind = "spot" | "ceiling" | "pendant" | "wall" | "floor" | "table" | "strip" | "chandelier" | "track" | "tube" | "updown" | "bollard" | "string" | "column" | "gardenspot";
export type Lamp = { id: string; kind: LampKind; x: number; y: number; z: number; beam: number; angle: number; length: number; lumen: number; entity?: string;
  /** Where it shines: 0 is down, 90 sideways (to where `angle` points) and 180 up. Without it, the way its kind does. */ tilt?: number;
  /** The bulbs of a column lamp from top to bottom, each with its own device. Without one it goes along with the lamp itself. */ parts?: string[] };
export type Item = { id: string; kind: string; x: number; y: number; w: number; d: number; h: number; angle: number; color: string; z?: number; /** Mirrored. */ flip?: boolean; entity?: string; name?: string; icon?: string;
  /** A boiler: its gas split into heating and hot water, by a rule or by entities such as those of EMS-ESP. */ gas?: GasSplit };
export type GasSplit = { meter: string; mode: "rule" | "entity"; /** Rule: heating while one of these thermostats heats. */ climates?: string[]; /** Rule: the boiler burns above this power. */ power?: string; watts?: number; /** Entity: on while heating, and while making hot water. */ heating?: string; tapwater?: string };
/** A roof lies on top of its floor. `angle` turns the ridge, which runs along `w`. */
export type Roof = { id: string; kind: "gable" | "hip" | "shed" | "flat"; x: number; y: number; w: number; d: number; angle: number; pitch: number; color: string; chimney?: boolean };
export type Outside = { wall: "brick" | "plaster" | "boards"; color: string; frame: string; door: string };
export type Underlay = { src: string; x: number; y: number; width: number; ratio: number };
export type Floor = { id: string; name: string; height: number; rooms: Room[]; openings: Opening[]; lamps: Lamp[]; items: Item[]; roofs: Roof[]; underlay?: Underlay };
/** `north`: the direction of the compass, in degrees, that the top of the floor plan points to. */
export type House = { version: 1; north: number; outside: Outside; floors: Floor[]; groups?: LampGroup[]; /** False: no names of rooms in the picture. */ names?: boolean; /** The weather entity for the 3D picture; "off" for none, empty for the one that looks like home. */ weather?: string; /** Where the 3D picture starts, on every device. */ start?: Starts; /** Buttons on the screen, over the picture. */ buttons?: HouseButton[] };

/** Half the thickness of a wall, and how much further an outer wall goes to the outside. */
export const HALF = 0.06, OUTER = 0.18;

export const newId = () => Math.random().toString(36).slice(2, 10);
export const round = (value: number, step = 0.01) => Math.round(value / step) * step;
const clean = (value: number) => Math.round(value * 1000) / 1000;
export const emptyFloor = (name: string): Floor => ({ id: newId(), name, height: 2.6, rooms: [], openings: [], lamps: [], items: [], roofs: [] });
export const outsideStart: Outside = { wall: "brick", color: "#a98577", frame: "#2c2e33", door: "#2f4f49" };
export const emptyHouse = (name: string): House => ({ version: 1, north: 0, outside: { ...outsideStart }, floors: [emptyFloor(name)] });
export const isEmpty = (house?: House) => !house?.floors?.some(floor => floor.rooms.length);

/* ---- what can be placed ---- */

type Named = { en: string; nl: string; icon: string };
export const openingKinds: Record<OpeningKind, Named & { width: number; height: number; sill: number }> = {
  window: { en: "Window", nl: "Raam", icon: "mdi:window-closed-variant", width: 1.4, height: 1.3, sill: 0.9 },
  door: { en: "Door", nl: "Deur", icon: "mdi:door", width: 0.9, height: 2.1, sill: 0 },
  frontdoor: { en: "(Front) door with glass", nl: "(Voor)deur met glas", icon: "mdi:door-closed-lock", width: 1, height: 2.15, sill: 0 },
  doubledoor: { en: "Double door", nl: "Dubbele deur", icon: "mdi:door-open", width: 1.6, height: 2.1, sill: 0 },
  slidingdoor: { en: "Sliding door", nl: "Schuifdeur", icon: "mdi:door-sliding", width: 0.95, height: 2.1, sill: 0 },
  french: { en: "French doors", nl: "Openslaande tuindeuren", icon: "mdi:door-sliding-open", width: 1.8, height: 2.2, sill: 0 },
  gardendoor: { en: "Glass garden door (single)", nl: "Tuindeur / keukendeur (enkel)", icon: "mdi:door", width: 0.95, height: 2.15, sill: 0 },
  glassdoor: { en: "Sliding glass door", nl: "Glazen pui / schuifpui", icon: "mdi:window-closed", width: 2.4, height: 2.2, sill: 0 },
  gap: { en: "Open passage", nl: "Open doorgang", icon: "mdi:arch", width: 1.2, height: 2.2, sill: 0 },
  garage: { en: "Garage door", nl: "Garagedeur", icon: "mdi:garage", width: 2.4, height: 2.1, sill: 0 },
};
export const coverKinds: Record<CoverKind, Named & { outside?: true; find?: string }> = {
  shutter: { en: "Roller shutter", nl: "Rolluik", icon: "mdi:window-shutter", outside: true, find: "rolluiken luik" },
  screen: { en: "Screen", nl: "Screen (doek buiten)", icon: "mdi:roller-shade", outside: true, find: "zonwering ritsscreen" },
  awning: { en: "Awning", nl: "Zonnescherm", icon: "mdi:storefront-outline", outside: true, find: "zonwering markies uitvalscherm" },
  curtain: { en: "Curtains", nl: "Gordijnen", icon: "mdi:curtains" },
  sheer: { en: "Net curtains", nl: "Vitrage", icon: "mdi:curtains-closed", find: "gordijn inbetween" },
  blind: { en: "Roller blind", nl: "Rolgordijn", icon: "mdi:roller-shade-closed", find: "verduistering" },
  pleated: { en: "Pleated blind", nl: "Plisségordijn", icon: "mdi:blinds-horizontal", find: "plisse duette vouwgordijn" },
  venetian: { en: "Venetian blind", nl: "Jaloezie", icon: "mdi:blinds", find: "lamellen luxaflex" },
  vertical: { en: "Vertical blind", nl: "Verticale lamellen", icon: "mdi:blinds-vertical", find: "lamelgordijn" },
};
/** Windows and glass doors can have shutters and curtains. */
export const hasGlass = (kind: OpeningKind) => kind === "window" || kind === "glassdoor" || kind === "french" || kind === "gardendoor";
/** Glass that can be divided into small panes. */
export const canHaveBars = (kind: OpeningKind) => kind === "window" || kind === "french" || kind === "gardendoor" || kind === "frontdoor";
export const isDoor = (kind: OpeningKind) => kind === "door" || kind === "frontdoor" || kind === "doubledoor" || kind === "slidingdoor";
export const covers = (opening: Opening): (Cover | undefined)[] => hasGlass(opening.kind) ? [opening.cover, opening.cover2] : [];
/** Which of the two places holds the cover on the outside, or on the inside. */
export const coverSlot = (opening: Opening, outside: boolean) => (["cover", "cover2"] as const).find(slot => opening[slot] && !!coverKinds[opening[slot]!.kind].outside === outside);
/** The door or window that is already in this place; one above the other is fine. */
export const inTheWay = (floor: Floor, opening: Opening) => { const all = placeOpenings({ ...floor, openings: [...floor.openings, opening] }), own = all.find(p => p.opening === opening); return own && all.find(p => p !== own && p.run === own.run && Math.min(p.to, own.to) - Math.max(p.from, own.from) > 0.1 && Math.min(p.opening.sill + p.opening.height, opening.sill + opening.height) - Math.max(p.opening.sill, opening.sill) > 0.1)?.opening; };
/** Put a cover on its side of the window; the one that was there keeps its device. */
export function setCover(opening: Opening, outside: boolean, kind: CoverKind | "") {
  const slot = coverSlot(opening, outside) || (opening.cover ? "cover2" : "cover");
  if (kind) opening[slot] = { ...(coverSlot(opening, outside) ? opening[slot] : {}), kind }; else delete opening[slot];
}
/** `z` is the height above the floor; a lamp at the ceiling has a negative one, counted from the ceiling. */
export const lampKinds: Record<LampKind, Named & { z: number; beam: number; lumen: number; length: number; tilt?: number }> = {
  spot: { en: "Ceiling spot", nl: "Inbouwspot", icon: "mdi:light-recessed", z: -0.02, beam: 120, lumen: 450, length: 0 },
  ceiling: { en: "Ceiling lamp", nl: "Plafondlamp", icon: "mdi:ceiling-light", z: -0.1, beam: 180, lumen: 1200, length: 0 },
  pendant: { en: "Hanging lamp", nl: "Hanglamp", icon: "mdi:ceiling-light-outline", z: 1.7, beam: 150, lumen: 900, length: 0 },
  wall: { en: "Wall lamp", nl: "Wandlamp", icon: "mdi:wall-sconce", z: 1.8, beam: 180, lumen: 500, length: 0 },
  floor: { en: "Floor lamp", nl: "Staande lamp", icon: "mdi:floor-lamp", z: 1.55, beam: 360, lumen: 700, length: 0 },
  table: { en: "Table lamp", nl: "Tafellamp", icon: "mdi:lamp", z: 1.0, beam: 360, lumen: 400, length: 0 },
  strip: { en: "LED strip", nl: "Ledstrip", icon: "mdi:led-strip-variant", z: -0.05, beam: 180, lumen: 1200, length: 2 },
  chandelier: { en: "Chandelier", nl: "Kroonluchter", icon: "mdi:chandelier", z: 1.75, beam: 360, lumen: 1400, length: 0 },
  track: { en: "Track with spots", nl: "Railverlichting", icon: "mdi:track-light", z: -0.12, beam: 60, lumen: 1500, length: 1.8 },
  tube: { en: "Tube light", nl: "Tl-balk", icon: "mdi:lightbulb-fluorescent-tube-outline", z: -0.08, beam: 180, lumen: 2500, length: 1.5 },
  updown: { en: "Wall lamp up and down", nl: "Up-downlight", icon: "mdi:wall-sconce-flat-variant", z: 1.7, beam: 60, lumen: 500, length: 0 },
  bollard: { en: "Garden lamp", nl: "Tuinpaal", icon: "mdi:outdoor-lamp", z: 0.6, beam: 360, lumen: 300, length: 0 },
  string: { en: "String lights", nl: "Lichtslinger", icon: "mdi:string-lights", z: 2.3, beam: 360, lumen: 350, length: 4 },
  column: { en: "Column lamp (up to 6 bulbs)", nl: "Zuillamp (tot 6 lampen)", icon: "mdi:floor-lamp-torchiere-variant", z: 1.25, beam: 360, lumen: 1200, length: 0 },
  gardenspot: { en: "Garden spot", nl: "Tuinspot", icon: "mdi:spotlight-beam", z: 0.2, beam: 50, lumen: 350, length: 0, tilt: 180 },
};
/** The bulbs above each other in a column lamp, each as a lamp of its own; every other lamp is just itself. */
export function bulbsOf(lamp: Lamp): Lamp[] {
  if (lamp.kind !== "column") return [lamp];
  const parts = lamp.parts?.length ? lamp.parts : [""], low = 0.06, step = Math.max(lamp.z - low * 2, 0.1) / parts.length;
  return parts.map((entity, i) => ({ ...lamp, z: lamp.z - low - step * (i + 0.5), lumen: lamp.lumen / parts.length, entity: entity || lamp.entity, parts: undefined }));
}
/** Every device of a lamp once; the lamp itself goes first. */
export const lampEntities = (lamp: Lamp) => [...new Set([lamp.entity, ...(lamp.kind === "column" ? lamp.parts || [] : [])].filter((id): id is string => !!id))];
/** The height of the underside of a thing. What hangs from the ceiling goes along when that is made higher. */
export const baseOf = (item: Item, ceiling: number) => item.z ?? (itemKinds[item.kind]?.top ? Math.max(ceiling - item.h, 0) : itemHeights[item.kind] ?? 0);
/** Lamps that are a line instead of a point. */
export const isLine = (kind: LampKind) => kind === "strip" || kind === "track" || kind === "tube" || kind === "string";
/** Lamps that can be turned to shine another way. */
export const canAim = (kind: LampKind) => !["ceiling", "string", "column"].includes(kind);
/** The direction a turned lamp shines in, or nothing when it shines the way its kind does. A line turns around its own length. */
export function aimOf(lamp: Lamp): [number, number, number] | undefined {
  if (lamp.tilt === undefined || !canAim(lamp.kind)) return;
  const turn = (lamp.angle + (isLine(lamp.kind) ? 90 : 0)) * Math.PI / 180, tilt = lamp.tilt * Math.PI / 180, side = Math.sin(tilt);
  return [Math.cos(turn) * side, Math.sin(turn) * side, -Math.cos(tilt)];
}
/** How wide a turned lamp shines; one that shines all around gets a shade. */
export const beamOf = (lamp: Lamp) => lamp.beam >= 330 ? 120 : lamp.beam;
export const floorKinds: Record<RoomFloor, { en: string; nl: string; color: string }> = {
  planks: { en: "Parquet, top to bottom", nl: "Parket, van boven naar onder", color: "#a2745a" },
  slate: { en: "Dark tiles", nl: "Donkere tegels", color: "#4b4c50" },
  wood: { en: "Wood", nl: "Hout", color: "#b59a7a" }, tile: { en: "Tiles", nl: "Tegels", color: "#c4c4c1" }, carpet: { en: "Carpet", nl: "Tapijt", color: "#a39c92" },
  concrete: { en: "Concrete", nl: "Beton", color: "#a9a8a4" }, grass: { en: "Grass", nl: "Gras", color: "#84966f" }, paving: { en: "Paving", nl: "Bestrating", color: "#a19a90" },
};

/* ---- geometry ---- */

export const area = (points: Vec[]) => points.reduce((sum, [x, y], i) => { const [u, v] = points[(i + 1) % points.length]; return sum + x * v - u * y; }, 0) / 2;
export function inside([x, y]: Vec, points: Vec[]) {
  let hit = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [a, b] = points[i], [c, d] = points[j];
    if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) hit = !hit;
  }
  return hit;
}
export function center(points: Vec[]): Vec {
  const size = area(points);
  if (Math.abs(size) < 1e-6) return points[0] || [0, 0];
  let x = 0, y = 0;
  points.forEach(([a, b], i) => { const [c, d] = points[(i + 1) % points.length], k = a * d - c * b; x += (a + c) * k; y += (b + d) * k; });
  const middle: Vec = [x / (6 * size), y / (6 * size)];
  return inside(middle, points) ? middle : [(points[0][0] + points[1][0] + points[2][0]) / 3, (points[0][1] + points[1][1] + points[2][1]) / 3];
}
export const roomAt = (floor: Floor, point: Vec) => floor.rooms.filter(room => inside(point, room.points)).sort((a, b) => Number(!!a.outdoor) - Number(!!b.outdoor) || Math.abs(area(a.points)) - Math.abs(area(b.points)))[0];

export type Run = { a: Vec; b: Vec; dir: Vec; length: number; exterior: boolean; out: Vec };

/** The walls: the edges of all rooms, with edges on one line put together and split where the outside begins. */
export function wallRuns(floor: Pick<Floor, "rooms">): Run[] {
  const lines = new Map<string, { dir: Vec; offset: number; parts: { from: number; to: number; side: number }[] }>();
  for (const room of floor.rooms) {
    if (room.outdoor) continue;
    const turn = Math.sign(area(room.points)) || 1;
    room.points.forEach((p, i) => {
      const q = room.points[(i + 1) % room.points.length], length = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (length < 0.02) return;
      let dir: Vec = [(q[0] - p[0]) / length, (q[1] - p[1]) / length], side = -turn;
      if (dir[0] < -1e-4 || (Math.abs(dir[0]) <= 1e-4 && dir[1] < 0)) { dir = [-dir[0], -dir[1]]; side = -side; }
      // `side` is where the outside of this room is: along the normal (-dir.y, dir.x), or against it.
      const offset = -p[0] * dir[1] + p[1] * dir[0];
      let line = [...lines.values()].find(l => Math.abs(l.dir[0] * dir[1] - l.dir[1] * dir[0]) < 0.004 && Math.abs(l.offset - offset) < 0.03);
      if (!line) lines.set(`${lines.size}`, line = { dir, offset, parts: [] });
      const s = p[0] * line.dir[0] + p[1] * line.dir[1], t = q[0] * line.dir[0] + q[1] * line.dir[1];
      line.parts.push({ from: Math.min(s, t), to: Math.max(s, t), side });
    });
  }
  const runs: Run[] = [];
  for (const { dir, offset, parts } of lines.values()) {
    const cuts = [...new Set(parts.flatMap(part => [clean(part.from), clean(part.to)]))].sort((a, b) => a - b);
    let last: { from: number; to: number; exterior: boolean; side: number } | undefined;
    const done = () => {
      if (!last || last.to - last.from < 0.02) return;
      const at = (s: number): Vec => [clean(s * dir[0] - offset * dir[1]), clean(s * dir[1] + offset * dir[0])];
      runs.push({ a: at(last.from), b: at(last.to), dir, length: last.to - last.from, exterior: last.exterior, out: [-dir[1] * last.side, dir[0] * last.side] });
    };
    for (let i = 0; i + 1 < cuts.length; i++) {
      const middle = (cuts[i] + cuts[i + 1]) / 2, here = parts.filter(part => part.from - 0.005 < middle && part.to + 0.005 > middle);
      if (cuts[i + 1] - cuts[i] < 0.02) { if (last && here.length) last.to = cuts[i + 1]; continue; }
      const exterior = new Set(here.map(part => part.side)).size === 1, side = here[0]?.side ?? 1;
      if (here.length && last && last.to === cuts[i] && last.exterior === exterior && (!exterior || last.side === side)) last.to = cuts[i + 1];
      else { done(); last = here.length ? { from: cuts[i], to: cuts[i + 1], exterior, side } : undefined; }
    }
    done();
  }
  return runs;
}

/** An opening on its wall: `from` and `to` are measured along the wall from `run.a`. */
export type Placed = { opening: Opening; run: Run; from: number; to: number; x: number; y: number };
export function nearestRun(runs: Run[], [x, y]: Vec, width = 0, reach = 0.45): { run: Run; at: number; x: number; y: number; distance: number } | undefined {
  let best: ReturnType<typeof nearestRun>;
  for (const run of runs) {
    const along = (x - run.a[0]) * run.dir[0] + (y - run.a[1]) * run.dir[1], half = Math.min(width, run.length) / 2;
    if (along < -0.3 || along > run.length + 0.3) continue;
    const at = Math.min(Math.max(along, half), run.length - half), px = run.a[0] + run.dir[0] * at, py = run.a[1] + run.dir[1] * at;
    const distance = Math.abs(-(x - run.a[0]) * run.dir[1] + (y - run.a[1]) * run.dir[0]);
    if (distance <= reach && (!best || distance + Math.abs(along - at) * 0.5 < best.distance)) best = { run, at, x: px, y: py, distance: distance + Math.abs(along - at) * 0.5 };
  }
  return best;
}
export function placeOpenings(floor: Floor, runs = wallRuns(floor)): Placed[] {
  return floor.openings.flatMap(opening => {
    const found = nearestRun(runs, [opening.x, opening.y], opening.width);
    if (!found) return [];
    const half = Math.min(opening.width, found.run.length - 0.04) / 2;
    return [{ opening, run: found.run, from: found.at - half, to: found.at + half, x: found.x, y: found.y }];
  });
}

/** The inside of the walls of a room: its outline moved inwards by half a wall. */
export function inset(points: Vec[], by = HALF): Vec[] {
  const turn = Math.sign(area(points)) || 1, n = points.length;
  return points.map((p, i) => {
    const before = points[(i + n - 1) % n], after = points[(i + 1) % n];
    const normal = (a: Vec, b: Vec): Vec => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l * turn, (b[0] - a[0]) / l * turn]; };
    const u = normal(before, p), v = normal(p, after), k = 1 + u[0] * v[0] + u[1] * v[1];
    const s = by / Math.max(k, 0.3);
    return [p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s] as Vec;
  });
}

export function bounds(floor: Pick<Floor, "rooms">): [number, number, number, number] {
  const all = floor.rooms.flatMap(room => room.points);
  if (!all.length) return [0, 0, 8, 6];
  return [Math.min(...all.map(p => p[0])), Math.min(...all.map(p => p[1])), Math.max(...all.map(p => p[0])), Math.max(...all.map(p => p[1]))];
}

/** A roof that fits the rooms of a floor. */
export function roofFor(floor: Floor): Roof {
  const [a, b, c, d] = bounds({ rooms: floor.rooms.filter(room => !room.outdoor) }), wide = c - a >= d - b;
  return { id: newId(), kind: "gable", x: clean((a + c) / 2), y: clean((b + d) / 2), w: clean(wide ? c - a : d - b), d: clean(wide ? d - b : c - a), angle: wide ? 0 : 90, pitch: 40, color: "#5a5d64" };
}

/** Snap to the corners and lines of other rooms, and else to the grid. */
export function snap(floor: Floor, [x, y]: Vec, grid = 0.1, skip?: string): Vec {
  const others = floor.rooms.filter(room => room.id !== skip).flatMap(room => room.points);
  const near = (value: number, axis: 0 | 1) => { let best = round(value, grid), gap = 0.12; for (const p of others) if (Math.abs(p[axis] - value) < gap) { gap = Math.abs(p[axis] - value); best = p[axis]; } return clean(best); };
  return [near(x, 0), near(y, 1)];
}

const onEdge = (x: number, y: number, a: Vec, b: Vec) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, s = (x - a[0]) * dx + (y - a[1]) * dy;
  return s > -0.05 && s < l + 0.05 && Math.abs(-(x - a[0]) * dy + (y - a[1]) * dx) < 0.1;
};
/** What belongs to a room: it moves along with it. */
export function partsOf(floor: Floor, room: Room) {
  const within = (thing: { x: number; y: number }) => inside([thing.x, thing.y], room.points);
  return {
    lamps: floor.lamps.filter(within), items: floor.items.filter(within),
    openings: floor.openings.filter(opening => room.points.some((p, i) => onEdge(opening.x, opening.y, p, room.points[(i + 1) % room.points.length]))),
  };
}
/** Move one side of a room; corners of other rooms on the same line, and its doors and windows, go along. */
export function moveEdge(floor: Floor, room: Room, index: number, dx: number, dy: number) {
  const a = room.points[index], b = room.points[(index + 1) % room.points.length], from: [Vec, Vec] = [[...a], [...b]];
  for (const opening of floor.openings) if (onEdge(opening.x, opening.y, ...from)) { opening.x = clean(opening.x + dx); opening.y = clean(opening.y + dy); }
  for (const other of floor.rooms) for (const p of other.points) if (onEdge(p[0], p[1], ...from)) { p[0] = clean(p[0] + dx); p[1] = clean(p[1] + dy); }
}
/** Move a corner, and the corners of other rooms at the same place. */
export function moveCorner(floor: Floor, room: Room, index: number, to: Vec) {
  const [x, y] = room.points[index];
  for (const other of floor.rooms) for (const p of other.points) if (Math.hypot(p[0] - x, p[1] - y) < 0.02) { p[0] = clean(to[0]); p[1] = clean(to[1]); }
}

/** A small house to start with, or to try things out. */
export function exampleHouse(nl: boolean): House {
  const s = (en: string, dutch: string) => nl ? dutch : en;
  const room = (name: string, x: number, y: number, w: number, d: number, floor: RoomFloor, wall = "#ece7de", outdoor = false): Room => ({ id: newId(), name, points: [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], floor, wall, ...(outdoor ? { outdoor } : {}) });
  const opening = (kind: OpeningKind, x: number, y: number, more: Partial<Opening> = {}): Opening => { const { width, height, sill } = openingKinds[kind]; return { id: newId(), kind, x, y, width, height, sill, ...more }; };
  const lamp = (kind: LampKind, x: number, y: number, more: Partial<Lamp> = {}): Lamp => { const { z, beam, lumen, length } = lampKinds[kind]; return { id: newId(), kind, x, y, z, beam, lumen, length, angle: 0, ...more }; };
  const item = (kind: string, x: number, y: number, angle = 0, more: Partial<Item> = {}): Item => { const { w, d, h, color } = itemKinds[kind]; return { id: newId(), kind, x, y, w, d, h, color, angle, ...more }; };
  const ground: Floor = {
    ...emptyFloor(s("Ground floor", "Begane grond")),
    rooms: [
      room(s("Living room", "Woonkamer"), 0, 0, 5.4, 4.6, "wood"), room(s("Kitchen", "Keuken"), 5.4, 0, 3.4, 4.6, "tile", "#e6e9e4"),
      room(s("Hall", "Hal"), 0, 4.6, 3.6, 2, "tile"), room(s("Toilet", "Toilet"), 3.6, 4.6, 1.4, 2, "tile", "#dfe7ea"), room(s("Office", "Werkkamer"), 5, 4.6, 3.8, 2, "wood", "#dde3dc"),
      room(s("Garden", "Tuin"), 0, -2.6, 8.8, 2.6, "grass", "#ece7de", true),
    ],
    openings: [
      opening("glassdoor", 2.6, 0, { cover: { kind: "curtain" }, cover2: { kind: "awning" } }), opening("window", 7.1, 0, { cover: { kind: "shutter" } }), opening("window", 0, 2.3, { width: 1.8, cover: { kind: "shutter" } }),
      opening("gap", 5.4, 1.6, { width: 1.6 }), opening("door", 1.4, 4.6, { open: true }), opening("door", 4.3, 4.6), opening("door", 6, 4.6), opening("frontdoor", 1.2, 6.6, { flip: true }), opening("window", 6.9, 6.6, { cover: { kind: "blind" } }),
    ],
    lamps: [
      ...[1.2, 2.7, 4.2].flatMap(x => [1.2, 3.4].map(y => lamp("spot", x, y))), lamp("floor", 0.45, 0.5), lamp("pendant", 7, 2.7), lamp("strip", 7.1, 4.2, { length: 2.6, z: 1.45, beam: 180 }),
      lamp("ceiling", 1.8, 5.6), lamp("spot", 4.3, 5.6), lamp("ceiling", 6.9, 5.6), lamp("wall", 4.4, -0.2, { angle: 270 }),
    ],
    items: [
      item("rug", 2.5, 2.5), item("sofa", 2.5, 3.9, 180), item("coffee", 2.5, 2.6), item("armchair", 4.5, 2.6, 90), item("sideboard", 4, 0.35, 0, { w: 1.5 }), item("plant", 0.45, 4.1), item("airco", 3, 4.42, 180),
      item("table", 7, 2.7, 0, { w: 1.6 }), item("chair", 6.6, 2.05), item("chair", 7.4, 2.05), item("chair", 6.6, 3.35, 180), item("chair", 7.4, 3.35, 180), item("kitchen", 7.1, 4.2, 180, { w: 3 }),
      item("toilet", 4.3, 6.1, 180), item("table", 7.9, 5.9, 0, { w: 1.4, d: 0.7 }), item("chair", 7.9, 5.3), item("cabinet", 5.4, 6.2, 180, { w: 0.6 }), item("tree", 7.8, -1.6), item("tree", 0.9, -1.8, 0, { w: 1.2, d: 1.2, h: 1.9 }),
    ],
  };
  ground.roofs = [{ id: newId(), kind: "gable", x: 4.4, y: 3.3, w: 8.8, d: 6.6, angle: 0, pitch: 38, color: "#5a5d64", chimney: true }];
  return { version: 1, north: 0, outside: { ...outsideStart }, floors: [ground] };
}

/** Fill in what is missing, so a house of an older version still opens. */
export function readHouse(value: unknown): House | undefined {
  const house = value as House | undefined;
  if (!house || !Array.isArray(house.floors) || !house.floors.length) return undefined;
  return { version: 1, north: house.north || 0, ...(house.groups?.length ? { groups: house.groups } : {}), ...(house.names === false ? { names: false } : {}), ...(house.weather ? { weather: house.weather } : {}), ...(house.start?.cut || house.start?.outside ? { start: house.start } : {}), ...(house.buttons?.length ? { buttons: house.buttons } : {}), outside: { ...outsideStart, ...house.outside }, floors: house.floors.map(floor => ({ ...emptyFloor(""), ...floor, rooms: (floor.rooms || []).filter(room => room.points?.length > 2), openings: floor.openings || [], lamps: floor.lamps || [], items: floor.items || [], roofs: floor.roofs || [] })) };
}
