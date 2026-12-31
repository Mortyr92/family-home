import { Color } from "three";
import { textureSize } from "./textures";

// Collects the shapes of the house as many small faces. The light is worked out for every corner of them.
// Positions are those of the floor plan with z up: [x, y, z].
export type P3 = [number, number, number];
type Part = { position: number[]; normal: number[]; uv: number[]; color: number[]; room: number[]; item: number[]; index: number[] };
export type Paint = { mat?: string; color: string; room: number; item?: number };
const colors = new Map<string, [number, number, number]>();
export function linear(hex: string): [number, number, number] {
  let value = colors.get(hex);
  if (!value) { const c = new Color(hex); colors.set(hex, value = [c.r, c.g, c.b]); }
  return value;
}
const span = (length: number, cell: number) => Math.max(1, Math.round(length / cell));

export class MeshBuilder {
  parts = new Map<string, Part>();
  /** Where furniture stands: shapes are given around its middle and turned along with it. */
  private place?: { x: number; y: number; z: number; cos: number; sin: number; side: number };
  constructor(public cell: number) {}
  at(x: number, y: number, z: number, degrees: number, draw: () => void, mirrored = false) { const a = degrees * Math.PI / 180; this.place = { x, y, z, cos: Math.cos(a), sin: Math.sin(a), side: mirrored ? -1 : 1 }; draw(); this.place = undefined; }

  private part(name = "plain") { let part = this.parts.get(name); if (!part) this.parts.set(name, part = { position: [], normal: [], uv: [], color: [], room: [], item: [], index: [] }); return part; }
  vertex(part: Part, p: P3, n: P3, uv: [number, number], paint: Paint) {
    const w = this.place;
    if (w) { if (w.side < 0) { p = [-p[0], p[1], p[2]]; n = [-n[0], n[1], n[2]]; } p = [w.x + p[0] * w.cos - p[1] * w.sin, w.y + p[0] * w.sin + p[1] * w.cos, w.z + p[2]]; n = [n[0] * w.cos - n[1] * w.sin, n[0] * w.sin + n[1] * w.cos, n[2]]; }
    const c = linear(paint.color);
    part.position.push(p[0], p[1], p[2]); part.normal.push(n[0], n[1], n[2]); part.uv.push(uv[0], uv[1]); part.color.push(c[0], c[1], c[2]); part.room.push(paint.room); part.item.push(paint.item ?? -1);
    return part.position.length / 3 - 1;
  }
  /** A triangle that is seen from the side of its normal. */
  private face(part: Part, a: number, b: number, c: number) {
    const p = part.position, n = part.normal, i = a * 3, j = b * 3, k = c * 3;
    const ux = p[j] - p[i], uy = p[j + 1] - p[i + 1], uz = p[j + 2] - p[i + 2], vx = p[k] - p[i], vy = p[k + 1] - p[i + 1], vz = p[k + 2] - p[i + 2];
    const side = (uy * vz - uz * vy) * (n[i] + n[j] + n[k]) + (uz * vx - ux * vz) * (n[i + 1] + n[j + 1] + n[k + 1]) + (ux * vy - uy * vx) * (n[i + 2] + n[j + 2] + n[k + 2]);
    // The plan has y down, so the turn is the other way around in the picture.
    if (side > 0) part.index.push(a, c, b); else part.index.push(a, b, c);
  }
  private sheet(part: Part, rows: number[][]) { for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < rows[i].length; j++) { this.face(part, rows[i][j], rows[i][j + 1], rows[i + 1][j]); this.face(part, rows[i + 1][j], rows[i][j + 1], rows[i + 1][j + 1]); } }

  /** A flat rectangle from `o`, along `u` and `v`. */
  patch(o: P3, u: P3, v: P3, n: P3, paint: Paint, uv: [number, number] = [0, 0], cell = this.cell) {
    const part = this.part(paint.mat), lu = Math.hypot(...u), lv = Math.hypot(...v), nu = span(lu, cell), nv = span(lv, cell), size = textureSize(paint.mat || "");
    const rows: number[][] = [];
    for (let i = 0; i <= nv; i++) { const row: number[] = []; for (let j = 0; j <= nu; j++) { const a = j / nu, b = i / nv; row.push(this.vertex(part, [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b], n, [(uv[0] + lu * a) / size, (uv[1] + lv * b) / size], paint)); } rows.push(row); }
    this.sheet(part, rows);
  }
  /** A flat shape with four corners, `c` and `d` above `a` and `b`; `c` and `d` may be the same place. */
  quad(a: P3, b: P3, c: P3, d: P3, n: P3, paint: Paint, cell = this.cell) {
    const part = this.part(paint.mat), length = (p: P3, q: P3) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]), size = textureSize(paint.mat || ""), wide = length(a, b), tall = Math.max(length(a, c), length(b, d)), nu = span(wide, cell), nv = span(tall, cell), l = Math.hypot(...n), m = n.map(v => v / l) as P3, axis = b.map((v, i) => (v - a[i]) / (wide || 1));
    this.sheet(part, Array.from({ length: nv + 1 }, (_, i) => Array.from({ length: nu + 1 }, (_, j) => { const u = j / nu, v = i / nv, p = a.map((_, k) => (a[k] * (1 - u) + b[k] * u) * (1 - v) + (c[k] * (1 - u) + d[k] * u) * v) as P3; const s = p.reduce((sum, value, k) => sum + (value - a[k]) * axis[k], 0); return this.vertex(part, p, m, [s / size, tall * v / size], paint); })));
  }
  /** A flat shape with any number of corners, cut into small squares. */
  polygon(points: [number, number][], z: number, up: boolean, paint: Paint, triangles: (shape: [number, number][]) => number[][]) {
    const part = this.part(paint.mat), size = textureSize(paint.mat || ""), xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0, nx = span(w, this.cell), ny = span(h, this.cell), n: P3 = [0, 0, up ? 1 : -1];
    const add = (p: [number, number]) => this.vertex(part, [p[0], p[1], z], n, [p[0] / size, p[1] / size], paint);
    const clip = (shape: [number, number][], axis: 0 | 1, limit: number, keep: 1 | -1) => shape.flatMap((p, i) => {
      const q = shape[(i + 1) % shape.length], a = (p[axis] - limit) * keep, b = (q[axis] - limit) * keep, out: [number, number][] = a >= 0 ? [p] : [];
      if (a * b < 0) { const t = a / (a - b); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      return out;
    });
    for (let i = 0; i < nx; i++) {
      const strip = clip(clip(points, 0, x0 + w * i / nx, 1), 0, x0 + w * (i + 1) / nx, -1);
      for (let j = 0; j < ny && strip.length; j++) {
        const cell = clip(clip(strip, 1, y0 + h * j / ny, 1), 1, y0 + h * (j + 1) / ny, -1);
        if (cell.length < 3) continue;
        const at = cell.map(add);
        for (const [a, b, c] of cell.length === 4 ? [[0, 1, 2], [0, 2, 3]] : triangles(cell)) this.face(part, at[a], at[b], at[c]);
      }
    }
  }
  /** A box with round edges, standing on `z` around the place [x, y]. */
  box(x: number, y: number, z: number, w: number, d: number, h: number, paint: Paint, r = 0.015, cell = Math.max(this.cell * 1.6, 0.16)) {
    const part = this.part(paint.mat), size = textureSize(paint.mat || ""), half = [w / 2, d / 2, h / 2], mid = [x, y, z + h / 2];
    r = Math.min(r, ...half.map(v => v * 0.98));
    const steps = (l: number) => { const inner = l - r, n = span(inner * 2, cell); return [-l, ...Array.from({ length: n + 1 }, (_, i) => -inner + 2 * inner * i / n), l]; };
    for (let axis = 0; axis < 3; axis++) for (const side of [-1, 1]) {
      const a = (axis + 1) % 3, b = (axis + 2) % 3, rows: number[][] = [];
      for (const v of steps(half[b])) { const row: number[] = []; for (const u of steps(half[a])) {
        const p = [0, 0, 0]; p[axis] = side * half[axis]; p[a] = u; p[b] = v;
        const inner = p.map((value, i) => Math.min(Math.max(value, -half[i] + r), half[i] - r)), dir = p.map((value, i) => value - inner[i]), l = Math.hypot(...dir) || 1, n = dir.map(value => value / l) as P3;
        // The grain of wood runs along the longest side.
        const s = [inner[0] + mid[0], inner[1] + mid[1], inner[2]], [g, o] = axis === 2 ? (w >= d ? [s[0], s[1]] : [s[1], s[0]]) : axis === 0 ? [h > d ? s[2] : s[1], h > d ? s[1] : s[2]] : [h > w ? s[2] : s[0], h > w ? s[0] : s[2]];
        row.push(this.vertex(part, [mid[0] + inner[0] + n[0] * r, mid[1] + inner[1] + n[1] * r, mid[2] + inner[2] + n[2] * r], n, [g / size, o / size], paint));
      } rows.push(row); }
      this.sheet(part, rows);
    }
  }
  /** A round shape: a line of [radius, height] turned around its middle. */
  lathe(x: number, y: number, z: number, line: [number, number][], paint: Paint, turns = 16, stretch: [number, number] = [1, 1]) {
    const part = this.part(paint.mat);
    for (let i = 0; i + 1 < line.length; i++) {
      const [r0, z0] = line[i], [r1, z1] = line[i + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1, nr = (z1 - z0) / l, nz = -(r1 - r0) / l, rows: number[][] = [];
      for (const [r, h] of [[r0, z0], [r1, z1]]) rows.push(Array.from({ length: turns + 1 }, (_, k) => { const a = k / turns * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return this.vertex(part, [x + c * r * stretch[0], y + s * r * stretch[1], z + h], [c * nr, s * nr, nz], [k / turns * 2, h], paint); }));
      this.sheet(part, rows);
    }
  }
  /** A round disc that stands upright and faces the front. */
  at_front(x: number, y: number, z: number, radius: number, paint: Paint) {
    const part = this.part(paint.mat), n: P3 = [0, 1, 0], middle = this.vertex(part, [x, y + 0.012, z], n, [0, 0], paint), rim = Array.from({ length: 21 }, (_, i) => { const a = i / 20 * Math.PI * 2; return this.vertex(part, [x + Math.cos(a) * radius, y + 0.012, z + Math.sin(a) * radius], n, [0, 0], paint); });
    for (let i = 0; i < 20; i++) this.face(part, middle, rim[i], rim[i + 1]);
  }
  wheel(x: number, y: number, z: number, radius: number, width: number, tire: Paint, hub: Paint) {
    const ring = (paint: Paint, r: number, half: number) => {
      const part = this.part(paint.mat), rows = [-half, half].map(o => Array.from({ length: 19 }, (_, i) => { const a = i / 18 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return this.vertex(part, [x + o, y + c * r, z + s * r], [0, c, s], [0, 0], paint); }));
      this.sheet(part, rows);
      for (const o of [-half, half]) { const n: P3 = [Math.sign(o), 0, 0], m = this.vertex(part, [x + o, y, z], n, [0, 0], paint), rim = Array.from({ length: 19 }, (_, i) => { const a = i / 18 * Math.PI * 2; return this.vertex(part, [x + o, y + Math.cos(a) * r, z + Math.sin(a) * r], n, [0, 0], paint); }); for (let i = 0; i < 18; i++) this.face(part, m, rim[i], rim[i + 1]); }
    };
    ring(tire, radius, width / 2); ring(hub, radius * 0.6, width / 2 + 0.01);
  }
  /** Leaves all over a box. */
  hedge(w: number, d: number, h: number, paint: Paint) {
    const across = Math.max(1, Math.round(w / 0.3)), up = Math.max(1, Math.round(h / 0.28)), deep = Math.max(1, Math.round(d / 0.3)), tuft = (x: number, y: number, z: number, i: number) => this.leaves(x, y, z, [0.16, 0.13, 0.16], 7, 0.055 + (i % 3) * 0.008, paint);
    for (let i = 0; i < across; i++) { const x = (i + 0.5) / across * w - w / 2; for (let k = 0; k < up; k++) for (const s of [-1, 1]) tuft(x + (k % 2 ? 0.07 : -0.07), s * (d / 2 - 0.05), (k + 0.5) / up * h, i + k); for (let k = 0; k < deep; k++) tuft(x, (k + 0.5) / deep * d - d / 2, h - 0.05, i + k); }
    for (const s of [-1, 1]) for (let k = 0; k < up; k++) for (let i = 0; i < deep; i++) tuft(s * (w / 2 - 0.05), (i + 0.5) / deep * d - d / 2, (k + 0.5) / up * h, i + k);
  }
  /** Leaves around a middle, seen from both sides. */
  leaves(x: number, y: number, z: number, size: P3, count: number, leaf: number, paint: Paint) {
    const part = this.part("leaves"); let seed = 11 + Math.abs(Math.round(x * 977 + y * 613 + z * 389)); const random = () => (seed = seed * 16807 % 2147483647) / 2147483647, base = linear(paint.color);
    for (let i = 0; i < count; i++) {
      const u = random() * 2 - 1, a = random() * Math.PI * 2, s = Math.sqrt(1 - u * u), k = 0.55 + random() * 0.45, n: P3 = [Math.cos(a) * s, Math.sin(a) * s, u];
      const m: P3 = [x + n[0] * size[0] * k, y + n[1] * size[1] * k, z + n[2] * size[2] * k], t = random() * Math.PI, l = leaf * (0.7 + random() * 0.6), e: P3 = [Math.cos(t) * l, Math.sin(t) * l, (random() - 0.5) * l], f: P3 = [-Math.sin(t) * l * 0.45, Math.cos(t) * l * 0.45, (random() - 0.7) * l * 0.5];
      const at = ([[-1, 0], [0, -1], [0, 1], [1, 0]] as const).map(([p, q]) => this.vertex(part, [m[0] + e[0] * p + f[0] * q, m[1] + e[1] * p + f[1] * q, m[2] + e[2] * p + f[2] * q], [n[0] * 0.5, n[1] * 0.5, 0.5 + n[2] * 0.5], [0, 0], paint));
      const tint = 0.6 + random() * 0.7; for (const v of at) for (let c = 0; c < 3; c++) part.color[v * 3 + c] = base[c] * tint;
      part.index.push(at[0], at[1], at[2], at[2], at[1], at[3]);
    }
  }
}
