// The house as it is built in the configurator. Everything is in meters: x to the right and y down on the floor plan.
// Only rooms are drawn; the walls follow from their edges, so two rooms next to each other share one wall.

export type Vec = [number, number];
export type RoomFloor = "wood" | "tile" | "carpet" | "concrete" | "grass" | "paving" | "slate" | "planks";
export type Room = { id: string; name: string; points: Vec[]; outdoor?: boolean; floor: RoomFloor; wall: string; sensor?: string };
export type OpeningKind = "window" | "door" | "glassdoor" | "gap" | "garage";
export type CoverKind = "shutter" | "blind" | "curtain" | "awning";
export type Opening = {
  id: string; kind: OpeningKind; x: number; y: number; width: number; height: number; sill: number;
  /** A contact (binary_sensor), or the cover of a garage door. */
  entity?: string; open?: boolean; flip?: boolean;
  /** Colors of a door: `color` faces the bottom or left of the floor plan, `back` the top or right. `panes` gives it windows. */
  color?: string; back?: string; panes?: boolean;
  cover?: { kind: CoverKind; entity?: string; invert?: boolean };
};
export type LampKind = "spot" | "ceiling" | "pendant" | "wall" | "floor" | "table" | "strip";
export type Lamp = { id: string; kind: LampKind; x: number; y: number; z: number; beam: number; angle: number; length: number; lumen: number; entity?: string };
export type Item = { id: string; kind: string; x: number; y: number; w: number; d: number; h: number; angle: number; color: string; z?: number; entity?: string; name?: string; icon?: string };
/** A roof lies on top of its floor. `angle` turns the ridge, which runs along `w`. */
export type Roof = { id: string; kind: "gable" | "hip" | "shed" | "flat"; x: number; y: number; w: number; d: number; angle: number; pitch: number; color: string; chimney?: boolean };
export type Outside = { wall: "brick" | "plaster" | "boards"; color: string; frame: string; door: string };
export type Underlay = { src: string; x: number; y: number; width: number; ratio: number };
export type Floor = { id: string; name: string; height: number; rooms: Room[]; openings: Opening[]; lamps: Lamp[]; items: Item[]; roofs: Roof[]; underlay?: Underlay };
/** `north`: the direction of the compass, in degrees, that the top of the floor plan points to. */
export type House = { version: 1; north: number; outside: Outside; floors: Floor[] };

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
  glassdoor: { en: "Glass door", nl: "Glazen pui", icon: "mdi:door-sliding", width: 2.4, height: 2.2, sill: 0 },
  gap: { en: "Open passage", nl: "Open doorgang", icon: "mdi:arch", width: 1.2, height: 2.2, sill: 0 },
  garage: { en: "Garage door", nl: "Garagedeur", icon: "mdi:garage", width: 2.4, height: 2.1, sill: 0 },
};
export const coverKinds: Record<CoverKind, Named> = {
  shutter: { en: "Roller shutter", nl: "Rolluik", icon: "mdi:window-shutter" },
  blind: { en: "Blind", nl: "Rolgordijn", icon: "mdi:roller-shade" },
  curtain: { en: "Curtains", nl: "Gordijnen", icon: "mdi:curtains" },
  awning: { en: "Awning", nl: "Zonnescherm", icon: "mdi:storefront-outline" },
};
/** `z` is the height above the floor; a lamp at the ceiling has a negative one, counted from the ceiling. */
export const lampKinds: Record<LampKind, Named & { z: number; beam: number; lumen: number; length: number }> = {
  spot: { en: "Ceiling spot", nl: "Inbouwspot", icon: "mdi:light-recessed", z: -0.02, beam: 120, lumen: 450, length: 0 },
  ceiling: { en: "Ceiling lamp", nl: "Plafondlamp", icon: "mdi:ceiling-light", z: -0.1, beam: 180, lumen: 1200, length: 0 },
  pendant: { en: "Hanging lamp", nl: "Hanglamp", icon: "mdi:ceiling-light-outline", z: 1.7, beam: 150, lumen: 900, length: 0 },
  wall: { en: "Wall lamp", nl: "Wandlamp", icon: "mdi:wall-sconce", z: 1.8, beam: 180, lumen: 500, length: 0 },
  floor: { en: "Floor lamp", nl: "Staande lamp", icon: "mdi:floor-lamp", z: 1.55, beam: 360, lumen: 700, length: 0 },
  table: { en: "Table lamp", nl: "Tafellamp", icon: "mdi:lamp", z: 1.0, beam: 360, lumen: 400, length: 0 },
  strip: { en: "LED strip", nl: "Ledstrip", icon: "mdi:led-strip-variant", z: -0.05, beam: 180, lumen: 1200, length: 2 },
};
type ItemKind = Named & { w: number; d: number; h: number; color: string; device?: boolean };
export const itemKinds: Record<string, ItemKind> = {
  sofa: { en: "Sofa", nl: "Bank", icon: "mdi:sofa", w: 2.2, d: 0.95, h: 0.8, color: "#7d8a94" },
  armchair: { en: "Armchair", nl: "Fauteuil", icon: "mdi:sofa-single", w: 0.85, d: 0.85, h: 0.85, color: "#a4745a" },
  table: { en: "Table", nl: "Tafel", icon: "mdi:table-furniture", w: 1.8, d: 0.9, h: 0.75, color: "#a87f56" },
  coffee: { en: "Coffee table", nl: "Salontafel", icon: "mdi:table-picnic", w: 1.1, d: 0.6, h: 0.4, color: "#8f6a48" },
  oval: { en: "Oval table", nl: "Ovale tafel", icon: "mdi:ellipse-outline", w: 1.9, d: 1, h: 0.76, color: "#a87f56" },
  highchair: { en: "High chair", nl: "Kinderstoel", icon: "mdi:seat", w: 0.46, d: 0.55, h: 0.86, color: "#b9b7b0" },
  aquarium: { en: "Aquarium", nl: "Aquarium", icon: "mdi:fishbowl-outline", w: 0.75, d: 0.5, h: 0.7, color: "#4f8f4a" },
  chair: { en: "Chair", nl: "Stoel", icon: "mdi:chair-rolling", w: 0.45, d: 0.48, h: 0.88, color: "#5d5f63" },
  bed: { en: "Bed", nl: "Bed", icon: "mdi:bed", w: 1.6, d: 2.1, h: 0.55, color: "#dcd6cc" },
  cabinet: { en: "Cabinet", nl: "Kast", icon: "mdi:wardrobe", w: 1.2, d: 0.45, h: 2, color: "#d8d2c6" },
  sideboard: { en: "Sideboard", nl: "Dressoir", icon: "mdi:dresser", w: 1.8, d: 0.45, h: 0.55, color: "#8f6a48" },
  kitchen: { en: "Kitchen unit", nl: "Keukenblok", icon: "mdi:countertop", w: 2.4, d: 0.62, h: 0.92, color: "#e4e2dc" },
  tv: { en: "Television", nl: "Televisie", icon: "mdi:television", w: 1.3, d: 0.08, h: 0.75, color: "#1b1c20", device: true },
  toilet: { en: "Toilet", nl: "Toilet", icon: "mdi:toilet", w: 0.4, d: 0.65, h: 0.42, color: "#f1f1ee" },
  island: { en: "Kitchen island", nl: "Kookeiland", icon: "mdi:countertop-outline", w: 1.8, d: 0.9, h: 0.92, color: "#6f4a30" },
  upper: { en: "Wall cabinet", nl: "Bovenkastje", icon: "mdi:cupboard-outline", w: 1.8, d: 0.35, h: 0.7, color: "#e4e2dc" },
  fridge: { en: "Fridge", nl: "Koelkast", icon: "mdi:fridge", w: 0.62, d: 0.65, h: 1.85, color: "#d7dadb", device: true },
  desk: { en: "Desk", nl: "Bureau", icon: "mdi:desk", w: 1.4, d: 0.7, h: 0.75, color: "#c4a27a" },
  picture: { en: "Picture", nl: "Schilderij", icon: "mdi:image-frame", w: 0.9, d: 0.04, h: 0.65, color: "#6d8794" },
  sink: { en: "Washbasin", nl: "Wastafel", icon: "mdi:faucet", w: 0.7, d: 0.48, h: 0.85, color: "#f1f1ee" },
  bath: { en: "Bath", nl: "Bad", icon: "mdi:bathtub", w: 1.7, d: 0.75, h: 0.58, color: "#f1f1ee" },
  shower: { en: "Shower", nl: "Douche", icon: "mdi:shower", w: 0.9, d: 0.9, h: 2, color: "#cfdde2" },
  washer: { en: "Washing machine", nl: "Wasmachine", icon: "mdi:washing-machine", w: 0.6, d: 0.6, h: 0.85, color: "#eceded", device: true },
  stairs: { en: "Stairs", nl: "Trap", icon: "mdi:stairs", w: 0.9, d: 2.6, h: 2.5, color: "#b08a62" },
  rug: { en: "Rug", nl: "Vloerkleed", icon: "mdi:rug", w: 2.4, d: 1.6, h: 0.02, color: "#b9a58c" },
  plant: { en: "Plant", nl: "Plant", icon: "mdi:flower", w: 0.45, d: 0.45, h: 1.1, color: "#4f7a4a" },
  tree: { en: "Tree", nl: "Boom", icon: "mdi:tree", w: 1.6, d: 1.6, h: 2.6, color: "#4a7244" },
  hedge: { en: "Hedge", nl: "Heg", icon: "mdi:grass", w: 3, d: 0.6, h: 1.2, color: "#3f6238" },
  car: { en: "Car", nl: "Auto", icon: "mdi:car-side", w: 1.8, d: 4.3, h: 1.45, color: "#5f7386" },
  block: { en: "Block", nl: "Blok", icon: "mdi:cube-outline", w: 1, d: 1, h: 1, color: "#b9b4aa" },
  device: { en: "Device button", nl: "Apparaatknop", icon: "mdi:gesture-tap-button", w: 0.3, d: 0.3, h: 1.3, color: "#4f7fb5", device: true },
};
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
/** Items on a wall or on something else have their underside at this height. */
export const itemHeights: Record<string, number> = { upper: 1.45, picture: 1.3, tv: 0.65 };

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
      opening("glassdoor", 2.6, 0, { cover: { kind: "curtain" } }), opening("window", 7.1, 0, { cover: { kind: "shutter" } }), opening("window", 0, 2.3, { width: 1.8, cover: { kind: "shutter" } }),
      opening("gap", 5.4, 1.6, { width: 1.6 }), opening("door", 1.4, 4.6, { open: true }), opening("door", 4.3, 4.6), opening("door", 6, 4.6), opening("door", 1.2, 6.6, { flip: true }), opening("window", 6.9, 6.6, { cover: { kind: "blind" } }),
    ],
    lamps: [
      ...[1.2, 2.7, 4.2].flatMap(x => [1.2, 3.4].map(y => lamp("spot", x, y))), lamp("floor", 0.45, 0.5), lamp("pendant", 7, 2.7), lamp("strip", 7.1, 4.2, { length: 2.6, z: 1.45, beam: 180 }),
      lamp("ceiling", 1.8, 5.6), lamp("spot", 4.3, 5.6), lamp("ceiling", 6.9, 5.6), lamp("wall", 4.4, -0.2, { angle: 270 }),
    ],
    items: [
      item("rug", 2.5, 2.5), item("sofa", 2.5, 3.9, 180), item("coffee", 2.5, 2.6), item("armchair", 4.5, 2.6, 90), item("sideboard", 4, 0.35, 0, { w: 1.5 }), item("plant", 0.45, 4.1),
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
  return { version: 1, north: house.north || 0, outside: { ...outsideStart, ...house.outside }, floors: house.floors.map(floor => ({ ...emptyFloor(""), ...floor, rooms: (floor.rooms || []).filter(room => room.points?.length > 2), openings: floor.openings || [], lamps: floor.lamps || [], items: floor.items || [], roofs: floor.roofs || [] })) };
}
