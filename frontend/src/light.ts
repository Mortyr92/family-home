// The light in the house. For every point of the floors, walls and furniture it is worked out which lamps reach it, with
// the walls, doors, shutters and furniture in between. A lamp is worked out once; switching or dimming it only adds up.
import { aimOf, beamOf, isLine, type Lamp } from "./house";
import type { Rgb } from "./devices";

export type Hole = { from: number; to: number; low: number; high: number; /** How much light comes through at a place in the hole. */ pass: (s: number, z: number) => number };
export type Wall = { ax: number; ay: number; dx: number; dy: number; length: number; height: number; holes: Hole[] };
export type Block = { x: number; y: number; cos: number; sin: number; w: number; d: number; low: number; high: number; item: number };
export type Points = { count: number; position: Float32Array; normal: Float32Array; /** The furniture a point is on, or -1. */ item: Int32Array };
export type Source = { x: number; y: number; z: number; lumen: number; /** A large lamp is less bright from close by: the square of about its size. */ soft?: number; shine: (x: number, y: number, z: number) => number };
export type Reach = { index: Uint32Array; value: Float32Array };

const UNIT = 1 / 62; // One unit of light in the picture is about 62 lumen per square meter.
const smooth = (a: number, b: number, v: number) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

/** The light a lamp gives in a direction, for one lumen. A beam of 120 degrees goes 60 degrees to each side.
 *  Under a ceiling, what shines up comes back down from there. */
export function sources(lamp: Lamp, ceiling: number, indoors = false): Source[] {
  const list = direct(lamp, ceiling), up = aimOf(lamp)?.[2] ?? 0;
  if (!indoors || up <= 0.25) return list;
  const back = list.map(({ x, y, z, lumen }): Source => ({ x, y, z: ceiling - 0.03, lumen: lumen * up * 0.6, soft: 0.15 + (ceiling - z) ** 2, shine: (_x, _y, zz) => Math.max(-zz, 0) / Math.PI }));
  return [...list, ...back];
}
function direct(lamp: Lamp, ceiling: number): Source[] {
  const z = lamp.z < 0 ? ceiling + lamp.z : Math.min(lamp.z, ceiling - 0.02), turn = lamp.angle * Math.PI / 180;
  const aim = aimOf(lamp), wide = aim ? beamOf(lamp) : lamp.beam, half = Math.min(wide, 360) / 2 * Math.PI / 180, edge = Math.cos(half), soft = Math.cos(Math.max(half - 0.22, 0));
  let shine: Source["shine"];
  if (aim) {
    const [ax, ay, az] = aim, power = 1 / (2 * Math.PI * (1 - edge));
    shine = wide >= 175 ? (x, y, zz) => Math.max(x * ax + y * ay + zz * az, 0) / Math.PI : (x, y, zz) => power * smooth(edge, Math.max(soft, edge + 1e-4), x * ax + y * ay + zz * az);
  } else if (lamp.beam >= 330) shine = () => 1 / (4 * Math.PI);
  else if (lamp.kind === "wall") { const dx = Math.cos(turn), dy = Math.sin(turn); shine = (x, y, zz) => Math.max(x * dx + y * dy, 0) / Math.PI * (1 + Math.abs(zz) * 0.6); }
  else if (lamp.kind === "updown") { const power = 1 / (4 * Math.PI * (1 - edge)); shine = (_x, _y, zz) => power * smooth(edge, Math.max(soft, edge + 1e-4), Math.abs(zz)); }
  else if (lamp.beam >= 175) shine = (_x, _y, zz) => Math.max(-zz, 0) / Math.PI;
  else { const power = 1 / (2 * Math.PI * (1 - edge)); shine = (_x, _y, zz) => power * smooth(edge, Math.max(soft, edge + 1e-4), -zz); }
  if (lamp.kind === "pendant") { const down = shine; shine = (x, y, zz) => down(x, y, zz) * 0.85 + 0.15 / (4 * Math.PI); }
  // A lamp is a bit larger than a point, which makes the edge of a shadow soft.
  if (lamp.kind === "column") return [{ x: lamp.x, y: lamp.y, z, lumen: lamp.lumen, soft: 0.3, shine }];
  if (!isLine(lamp.kind)) return [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 + 0.6, r = 0.075; return { x: lamp.x + Math.cos(a) * r, y: lamp.y + Math.sin(a) * r, z: z - (i % 2) * 0.03, lumen: lamp.lumen / 4, shine }; });
  const n = Math.max(2, Math.round(lamp.length / (lamp.kind === "track" ? 0.5 : 0.4)));
  return Array.from({ length: n }, (_, i) => { const s = ((i + 0.5) / n - 0.5) * lamp.length; return { x: lamp.x + Math.cos(turn) * s, y: lamp.y + Math.sin(turn) * s, z, lumen: lamp.lumen / n, shine }; });
}

/** How much light gets from one place to another: 1 is everything and 0 is nothing. */
export function through(walls: Wall[], blocks: Block[], x: number, y: number, z: number, tx: number, ty: number, tz: number, skip = -1) {
  const vx = tx - x, vy = ty - y, vz = tz - z;
  let light = 1;
  for (const wall of walls) {
    const cross = vx * wall.dy - vy * wall.dx;
    if (cross > -1e-9 && cross < 1e-9) continue;
    const ox = wall.ax - x, oy = wall.ay - y, t = (ox * wall.dy - oy * wall.dx) / cross;
    if (t <= 0 || t >= 1) continue;
    const s = (ox * vy - oy * vx) / cross;
    if (s < 0 || s > wall.length) continue;
    const h = z + vz * t;
    if (h > wall.height) continue;
    let pass = 0;
    for (const hole of wall.holes) if (s > hole.from && s < hole.to && h > hole.low && h < hole.high) { pass = hole.pass(s, h); break; }
    if (pass === 0) return 0;
    light *= pass;
  }
  for (const block of blocks) {
    if (block.item === skip) continue;
    const ox = x - block.x, oy = y - block.y, px = ox * block.cos + oy * block.sin, py = -ox * block.sin + oy * block.cos, wx = vx * block.cos + vy * block.sin, wy = -vx * block.sin + vy * block.cos;
    let a = 0, b = 1;
    if (Math.abs(wx) < 1e-9) { if (Math.abs(px) > block.w) continue; } else { const p = (-block.w - px) / wx, q = (block.w - px) / wx; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); }
    if (Math.abs(wy) < 1e-9) { if (Math.abs(py) > block.d) continue; } else { const p = (-block.d - py) / wy, q = (block.d - py) / wy; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); }
    if (Math.abs(vz) < 1e-9) { if (z < block.low || z > block.high) continue; } else { const p = (block.low - z) / vz, q = (block.high - z) / vz; a = Math.max(a, Math.min(p, q)); b = Math.min(b, Math.max(p, q)); }
    if (a < b - 1e-6) return 0;
  }
  return light;
}

const CELL = 0.6, CORNER = CELL * Math.SQRT1_2 + 0.03;
const toSegment = (px: number, py: number, ax: number, ay: number, bx: number, by: number) => { const vx = bx - ax, vy = by - ay, t = Math.min(Math.max(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0), 1); return Math.hypot(ax + vx * t - px, ay + vy * t - py); };
const between = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number) => {
  const side = (px: number, py: number, qx: number, qy: number, rx: number, ry: number) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
  if (side(ax, ay, bx, by, cx, cy) * side(ax, ay, bx, by, dx, dy) < 0 && side(cx, cy, dx, dy, ax, ay) * side(cx, cy, dx, dy, bx, by) < 0) return 0;
  return Math.min(toSegment(ax, ay, cx, cy, dx, dy), toSegment(bx, by, cx, cy, dx, dy), toSegment(cx, cy, ax, ay, bx, by), toSegment(dx, dy, ax, ay, bx, by));
};
export type Between = { walls: Wall[]; blocks: Block[] };
/** What can be in the way on lines that start in the same small square of the plan. Most walls and furniture never are, so
 *  they are left out once for each square instead of for every point. It leaves out only what no line of the square can touch. */
export function corridor(walls: Wall[], blocks: Block[], end: (x: number, y: number) => [number, number], wide: number): (x: number, y: number) => Between {
  const known = new Map<number, Between>(), size = blocks.map(block => Math.hypot(block.w, block.d));
  return (x, y) => {
    const i = Math.floor(x / CELL), j = Math.floor(y / CELL), key = i * 65536 + j; let found = known.get(key);
    if (!found) {
      const cx = (i + 0.5) * CELL, cy = (j + 0.5) * CELL, [ex, ey] = end(cx, cy), far = Math.max(CORNER, wide);
      known.set(key, found = { walls: walls.filter(w => between(cx, cy, ex, ey, w.ax, w.ay, w.ax + w.dx * w.length, w.ay + w.dy * w.length) <= far), blocks: blocks.filter((block, n) => toSegment(block.x, block.y, cx, cy, ex, ey) <= size[n] + far) });
    }
    return found;
  };
}

/** The light of one lamp at one place; without a normal it is that of a small ball. */
function shineAt(source: Source, way: (x: number, y: number) => Between, x: number, y: number, z: number, nx = 0, ny = 0, nz = 0, skip = -1) {
  const dx = source.x - x, dy = source.y - y, dz = source.z - z, square = dx * dx + dy * dy + dz * dz, distance = Math.sqrt(square) || 1e-3;
  const facing = nx || ny || nz ? (dx * nx + dy * ny + dz * nz) / distance : 0.5;
  if (facing <= 0) return 0;
  const value = source.lumen * UNIT * source.shine(-dx / distance, -dy / distance, -dz / distance) * facing / Math.max(square + (source.soft || 0), 0.06);
  if (value < 0.0015) return 0;
  const o = 0.015, { walls, blocks } = way(x, y);
  return value * through(walls, blocks, x + nx * o, y + ny * o, z + nz * o, source.x, source.y, source.z, skip);
}

export const lightAt = (source: Source, walls: Wall[], blocks: Block[], x: number, y: number, z: number, nx = 0, ny = 0, nz = 0, skip = -1) => shineAt(source, () => ({ walls, blocks }), x, y, z, nx, ny, nz, skip);

/** Work that goes in small parts, so the picture can move on in between. Gives the result when it is done. */
export type Job = (milliseconds: number) => Reach | undefined;
const PART = 2048;
/** Go along all points, `one` gives the light on a point. */
function along(count: number, one: (i: number) => number, least: number): Job {
  const index: number[] = [], value: number[] = []; let i = 0;
  return milliseconds => {
    const until = performance.now() + milliseconds;
    while (i < count) { for (const end = Math.min(i + PART, count); i < end; i++) { const light = one(i); if (light > least) { index.push(i); value.push(light); } } if (i < count && performance.now() > until) return undefined; }
    return { index: Uint32Array.from(index), value: Float32Array.from(value) };
  };
}

/** All points a lamp reaches. */
export const reach = (list: Source[], walls: Wall[], blocks: Block[], points: Points): Reach => reachJob(list, walls, blocks, points)(Infinity)!;
export function reachJob(list: Source[], walls: Wall[], blocks: Block[], points: Points): Job {
  // A lamp that stands in or on a piece of furniture is not hidden by it.
  const near = blocks.filter(block => !list.some(({ x, y, z }) => { const ox = x - block.x, oy = y - block.y; return Math.abs(ox * block.cos + oy * block.sin) <= block.w && Math.abs(-ox * block.sin + oy * block.cos) <= block.d && z >= block.low && z <= block.high; }));
  const { position: p, normal: n } = points;
  // The parts of a small lamp are so close together that they share what is in the way.
  const one = list[0], apart = Math.max(0, ...list.map(s => Math.hypot(s.x - one.x, s.y - one.y))), shared = apart < 0.25 ? corridor(walls, near, () => [one.x, one.y], apart + 0.01) : undefined, ways = list.map(s => shared || corridor(walls, near, () => [s.x, s.y], 0));
  return along(points.count, i => {
    const k = i * 3; let sum = 0;
    for (let s = 0; s < list.length; s++) sum += shineAt(list[s], ways[s], p[k], p[k + 1], p[k + 2], n[k], n[k + 1], n[k + 2], points.item[i]);
    return sum;
  }, 0);
}

/** Where the sun shines: outside, and inside only through the glass. `indoors` tells if there is a ceiling above a place. */
export const sunReach = (...from: Parameters<typeof sunJob>): Reach => sunJob(...from)(Infinity)!;
export function sunJob(direction: [number, number, number], walls: Wall[], blocks: Block[], points: Points, ceiling: number, indoors: (x: number, y: number) => boolean): Job {
  const { position: p, normal: n } = points, [sx, sy, sz] = direction;
  const reachable = Math.min((ceiling + 0.5) / Math.max(sz, 0.02), 60), way = corridor(walls, blocks, (x, y) => [x + sx * reachable, y + sy * reachable], 0);
  return along(sz > 0.02 ? points.count : 0, i => {
    const k = i * 3, facing = n[k] * sx + n[k + 1] * sy + n[k + 2] * sz;
    if (facing <= 0) return 0;
    const x = p[k] + n[k] * 0.015, y = p[k + 1] + n[k + 1] * 0.015, z = p[k + 2] + n[k + 2] * 0.015, far = Math.min(Math.max((ceiling - z) / sz, 0), 60), tx = x + sx * far, ty = y + sy * far;
    if (z < ceiling && indoors(tx, ty)) return 0;
    const near = way(p[k], p[k + 1]); return through(near.walls, near.blocks, x, y, z, tx, ty, z + sz * far, points.item[i]) * facing;
  }, 0.004);
}

/** How open the space around a point is, from 0 to 1: corners and the floor under a table get less light from everywhere. */
export function openness(walls: Wall[], blocks: Block[], points: Points): Float32Array { const job = opennessJob(walls, blocks, points); job(Infinity); return job.out; }
/** The same in small parts. Until it is done `out` holds an average. */
export function opennessJob(walls: Wall[], blocks: Block[], points: Points): ((milliseconds: number) => boolean) & { out: Float32Array } {
  const out = new Float32Array(points.count).fill(1), { position: p, normal: n } = points, far = 0.75, way = corridor(walls, blocks, (x, y) => [x, y], CORNER + far);
  const rays = Array.from({ length: 10 }, (_, i) => { const a = i * 2.4, u = 0.25 + 0.7 * ((i * 0.618) % 1), r = Math.sqrt(1 - u * u); return [Math.cos(a) * r, Math.sin(a) * r, u]; });
  const one = (i: number) => {
    const k = i * 3, nx = n[k], ny = n[k + 1], nz = n[k + 2];
    if (!nx && !ny && !nz) return;
    const x = p[k] + nx * 0.02, y = p[k + 1] + ny * 0.02, z = p[k + 2] + nz * 0.02;
    const near = way(p[k], p[k + 1]);
    // Two directions along the surface, to turn the rays to its side.
    let ax = -ny, ay = nx, az = 0; const l = Math.hypot(ax, ay); if (l < 0.01) { ax = 1; ay = 0; } else { ax /= l; ay /= l; }
    const bx = ny * az - nz * ay, by = nz * ax - nx * az, bz = nx * ay - ny * ax;
    let free = 0;
    for (const [u, v, w] of rays) {
      const dx = (ax * u + bx * v + nx * w) * far, dy = (ay * u + by * v + ny * w) * far, dz = (az * u + bz * v + nz * w) * far;
      if (z + dz < 0) { free += 0.35; continue; }
      free += through(near.walls, near.blocks, x, y, z, x + dx, y + dy, z + dz, points.item[i]) > 0 ? 1 : 0;
    }
    out[i] = 0.45 + 0.55 * free / rays.length;
  };
  let i = 0;
  return Object.assign((milliseconds: number) => { const until = performance.now() + milliseconds; while (i < points.count) { for (const end = Math.min(i + PART, points.count); i < end; i++) one(i); if (performance.now() > until) break; } return i >= points.count; }, { out });
}

/** The light that walls and floor throw back into the room of a lamp, everywhere the same. */
export const bounce = (lumen: number, surface: number) => lumen * UNIT * 0.42 / Math.max(surface, 8);

/** The light of the sky for the height of the sun, outside and in a room with this part of its windows open. */
export function sky(elevation: number, open = 1): Rgb {
  const day = smooth(-12, 13, elevation), into = day * (0.3 + 0.7 * open);
  return [0.085 + 0.6 * into, 0.095 + 0.61 * into, 0.135 + 0.6 * into];
}
export const sunColor = (elevation: number): Rgb => { const s = smooth(0, 24, elevation) * 0.95, warm = 1 - smooth(0, 30, elevation); return [s, s * (0.93 - 0.25 * warm), s * (0.8 - 0.45 * warm)]; };

/** How much light goes through a closed cover, and whether it closes from the side instead of from above. */
const cloth: Record<string, [number, boolean?]> = { shutter: [0], screen: [0.25], blind: [0.12], pleated: [0.2], venetian: [0.14], curtain: [0.1, true], sheer: [0.6, true], vertical: [0.15, true] };
/** How much light a cover on a window lets through at a place: `u` from 0 to 1 along the window, `v` from 0 (below) to 1. */
export function coverPass(kind: string | undefined, closed: number, u: number, v: number) {
  if (!kind || closed <= 0.005) return 1;
  if (kind === "awning") return 1 - 0.75 * closed;
  const [pass, side] = cloth[kind] || [0];
  return (side ? Math.abs(u - 0.5) * 2 > 1 - closed : v > 1 - closed) ? pass : 1;
}
/** The part of the daylight that is left with this cover. */
export const coverLight = (kind: string, closed: number) => 1 - closed * (kind === "awning" ? 0.35 : 1 - (cloth[kind]?.[0] ?? 0));
