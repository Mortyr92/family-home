import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DoubleSide, FrontSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, ShapeUtils, SphereGeometry, Sprite, SpriteMaterial, Vector2, type BufferGeometry as Geometry, type Object3D, type Texture } from "three";
import { HALF, OUTER, area, floorKinds, inset, inside, itemHeights, placeOpenings, wallRuns, type Floor, type House, type Item, type Lamp, type Opening, type Placed, type Vec } from "./house";
import { bounce, coverPass, openness, reach, sky, sources, sunColor, sunReach, type Block, type Hole, type Points, type Reach, type Wall } from "./light";
import { blocksOf, drawItem } from "./furniture";
import { MeshBuilder, linear, type P3, type Paint } from "./mesh";
import { texture } from "./textures";
import type { Light, Rgb } from "./devices";

/** Where the picture gets the state of the devices from: Home Assistant, or the tryout in the configurator. */
export type Source = { light(lamp: Lamp): Light; cover(opening: Opening): number; open(opening: Opening): number; on(item: Item): boolean; sun(): { elevation: number; azimuth: number } };
export type Pick = { type: "lamp" | "opening" | "item"; id: string };
type Moving = { material: MeshBasicMaterial; color: Rgb; at: P3; room: number };
type LampState = { lamp: Lamp; room: number; now: Rgb; aim: Rgb; reach?: Reach; bulb: Mesh<Geometry, MeshBasicMaterial>; halo: Sprite; moving: Moving };
type OpeningState = { placed: Placed; closed: number; closedAim: number; open: number; openAim: number; show: () => void };

const WALL = HALF + OUTER;
/** The tops of the cut walls are part of the drawing, not of the house: day and night the same. */
const EVEN: Rgb = [0.62, 0.63, 0.66];
let glow: Texture | undefined;
function halo() {
  if (!glow) { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d")!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,.9)"); r.addColorStop(0.25, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); glow = new CanvasTexture(c); }
  return glow;
}
const triangles = (shape: [number, number][]) => ShapeUtils.triangulateShape(shape.map(([x, y]) => new Vector2(x, y)), []);

/** One floor: its shapes, its lamps and everything on it that moves. */
export class FloorModel {
  group = new Group();
  picks: Mesh[] = [];
  private lamps: LampState[] = [];
  private openings: OpeningState[] = [];
  private screens: { item: Item; material: MeshBasicMaterial; on: boolean }[] = [];
  private moving: Moving[] = [];
  private walls: Wall[] = [];
  private blocks: Block[] = [];
  private points!: Points;
  private base!: Float32Array; private color!: Float32Array; private light!: Float32Array; private free!: Float32Array; private rooms!: Int16Array;
  private attributes: BufferAttribute[] = [];
  private staticCount = 0;
  private sun?: Reach; private sunKey = ""; private sunAt = 0; private sunNow = { elevation: 0, azimuth: 0 };
  private stale = false; private started = false;
  private layers: { mesh: Mesh; layer: string; start: number }[] = [];

  constructor(private house: House, public floor: Floor, cell: number, readonly level: number) {
    const m = new MeshBuilder(cell), runs = wallRuns(floor), placed = placeOpenings(floor, runs), high = floor.height, out = house.outside;
    const indoor = floor.rooms.filter(room => !room.outdoor), roomIndex = (p: Vec) => { let best = -1, size = Infinity; floor.rooms.forEach((room, i) => { const a = Math.abs(area(room.points)); if (!room.outdoor && a < size && inside(p, room.points)) { best = i; size = a; } }); return best; };
    const isIndoor = (x: number, y: number) => indoor.some(room => inside([x, y], room.points));

    // Floors, ceilings and the inside of the walls.
    floor.rooms.forEach((room, r) => {
      const shape = room.outdoor ? room.points : inset(room.points), index = room.outdoor ? -1 : r, turn = Math.sign(area(room.points)) || 1;
      m.polygon(shape, room.outdoor ? -0.02 - r * 0.0004 : 0, true, { mat: room.floor, color: floorKinds[room.floor].color, room: index }, triangles);
      if (room.outdoor) return;
      m.polygon(shape, high, false, { mat: "plain@inside", color: "#f3f1ec", room: r }, triangles);
      shape.forEach((p, i) => {
        const q = shape[(i + 1) % shape.length], a = room.points[i], b = room.points[(i + 1) % shape.length], length = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (length < 0.02) return;
        const d: Vec = [(q[0] - p[0]) / length, (q[1] - p[1]) / length], n: P3 = [-d[1] * turn, d[0] * turn, 0];
        const holes = placed.flatMap(({ opening: o, x, y, from, to }) => { const off = Math.abs(-(x - a[0]) * d[1] + (y - a[1]) * d[0]), s = (x - p[0]) * d[0] + (y - p[1]) * d[1], half = (to - from) / 2; return off < 0.05 && s + half > 0 && s - half < length ? [{ from: s - half, to: s + half, low: o.sill, high: Math.min(o.sill + o.height, high) }] : []; });
        this.wall(m, [p[0], p[1]], d, n, length, 0, high, holes, { color: room.wall, room: r });
        // A skirting board, where the wall reaches the floor.
        const cuts = holes.filter(h => h.low < 0.05).sort((u, v) => u.from - v.from); let s = 0;
        for (const cut of [...cuts, { from: length, to: length }]) { if (cut.from - s > 0.05) m.patch([p[0] + d[0] * s + n[0] * 0.012, p[1] + d[1] * s + n[1] * 0.012, 0], [d[0] * (cut.from - s), d[1] * (cut.from - s), 0], [0, 0, 0.09], n, { color: "#f6f5f1", room: r }, [0, 0], 0.3); s = cut.to; }
      });
    });

    // The outside of the walls, their tops, and the walls that stop light.
    for (const run of runs) {
      const here = placed.filter(p => p.run === run), holes = here.map(p => ({ from: p.from, to: p.to, low: p.opening.sill, high: Math.min(p.opening.sill + p.opening.height, high) }));
      const corner = (p: Vec, sign: number) => { const probe = (o: number) => isIndoor(p[0] + run.dir[0] * sign * 0.1 + run.out[0] * o, p[1] + run.dir[1] * sign * 0.1 + run.out[1] * o); return !probe(0.1) && !probe(-0.1); };
      const e0 = run.exterior ? (corner(run.a, -1) ? WALL : 0) : 0, e1 = run.exterior ? (corner(run.b, 1) ? WALL : 0) : 0, l = run.length + e0 + e1, d = run.dir, o = run.out, x = run.a[0] - d[0] * e0, y = run.a[1] - d[1] * e0;
      if (run.exterior) this.wall(m, [x + o[0] * WALL, y + o[1] * WALL], d, [o[0], o[1], 0], l, level ? -0.3 : -0.12, high, holes.map(h => ({ ...h, from: h.from + e0, to: h.to + e0 })), { mat: out.wall === "plaster" ? "plain" : out.wall, color: out.color, room: -1 });
      const w0 = -HALF, w1 = run.exterior ? WALL : HALF;
      m.patch([x + o[0] * w0, y + o[1] * w0, high], [d[0] * l, d[1] * l, 0], [o[0] * (w1 - w0), o[1] * (w1 - w0), 0], [0, 0, 1], { mat: "plain@cut", color: "#666e7d", room: -2 }, [0, 0], 0.5);
      this.walls.push({ ax: run.a[0], ay: run.a[1], dx: d[0], dy: d[1], length: run.length, height: high, holes: [] });
    }
    floor.items.forEach((item, i) => { const z = item.z ?? itemHeights[item.kind] ?? 0; drawItem(m, item, roomIndex([item.x, item.y]), i, z); this.blocks.push(...blocksOf(item, i, z)); });
    for (const p of placed) this.opening(m, p, this.walls[runs.indexOf(p.run)], roomIndex([p.x - p.run.out[0] * 0.3, p.y - p.run.out[1] * 0.3]), roomIndex([p.x + p.run.out[0] * 0.3, p.y + p.run.out[1] * 0.3]));
    for (const lamp of floor.lamps) this.lamp(m, lamp, roomIndex([lamp.x, lamp.y]));
    for (const item of floor.items) this.item(item);
    this.roofs(m);
    if (!level) this.ground(m);
    this.finish(m);
    this.group.position.y = level;
    this.indoors = isIndoor;
  }
  private indoors: (x: number, y: number) => boolean;

  /** A wall with holes, cut into upright strips. */
  private wall(m: MeshBuilder, start: Vec, d: Vec, n: P3, length: number, low: number, high: number, holes: { from: number; to: number; low: number; high: number }[], paint: Paint) {
    const cuts = [...new Set([0, length, ...holes.flatMap(h => [h.from, h.to])])].filter(s => s >= 0 && s <= length).sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const s = cuts[i], t = cuts[i + 1], mid = (s + t) / 2; if (t - s < 0.002) continue;
      let z = low;
      for (const hole of [...holes.filter(h => h.from < mid && h.to > mid).sort((a, b) => a.low - b.low), { low: high, high }]) {
        if (hole.low - z > 0.004) m.patch([start[0] + d[0] * s, start[1] + d[1] * s, z], [d[0] * (t - s), d[1] * (t - s), 0], [0, 0, hole.low - z], n, paint, [s, z]);
        z = Math.max(z, hole.high);
      }
    }
  }

  private mesh(geometry: Geometry, color: string, at: P3, room: number, map?: Texture | null, options: Record<string, unknown> = {}) {
    const material = new MeshBasicMaterial({ map: map || null, side: DoubleSide, ...options }), mesh = new Mesh(geometry, material);
    this.moving.push({ material, color: linear(color), at, room });
    return mesh;
  }
  /** A door leaf: each side has the light of the room it faces. */
  private leaf(w: number, h: number, d: number, color: string, front: [P3, number], back: [P3, number], other = color) {
    const mesh = new Mesh(new BoxGeometry(w, h, d)), [one, two] = [front, back].map(([at, room], i) => { const material = new MeshBasicMaterial(); this.moving.push({ material, color: linear(i ? other : color), at, room }); return material; });
    mesh.material = [one, one, one, one, one, two]; return mesh;
  }
  private pick(type: Pick["type"], id: string, w: number, h: number, d: number, x: number, y: number, z: number, angle: number) {
    const mesh = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ visible: false }));
    mesh.position.set(x, z, y); mesh.rotation.y = -angle; mesh.userData = { type, id } satisfies Pick; this.group.add(mesh); this.picks.push(mesh);
  }

  private opening(m: MeshBuilder, placed: Placed, wall: Wall, room: number, beyond: number) {
    const { opening: o, run, x, y } = placed, w = placed.to - placed.from, top = Math.min(o.sill + o.height, this.floor.height), h = top - o.sill, low = o.sill;
    const angle = Math.atan2(run.dir[1], run.dir[0]), degrees = angle * 180 / Math.PI, side = Math.sign(-run.dir[1] * run.out[0] + run.dir[0] * run.out[1]) || 1, outer = run.exterior ? WALL : HALF, deep = outer + HALF;
    const frame = this.house.outside.frame, glass = o.kind === "window" || o.kind === "glassdoor", place = (t: number): P3 => [x + run.out[0] * t, y + run.out[1] * t, low + h / 2];
    const at = (t: number) => side * t, paint: Paint = { color: "#edeae3", room };
    const state: OpeningState = { placed, closed: 0, closedAim: 0, open: 0, openAim: 0, show: () => {} }, moves: (() => void)[] = [];
    state.show = () => moves.forEach(move => move());
    this.openings.push(state);

    m.at(x, y, 0, degrees, () => {
      const y0 = at(-HALF), dy = side * deep;
      for (const s of [-1, 1]) m.patch([s * w / 2, y0, low], [0, dy, 0], [0, 0, h], [-s, 0, 0], paint, [0, 0], 0.15);
      m.patch([-w / 2, y0, top], [w, 0, 0], [0, dy, 0], [0, 0, -1], paint, [0, 0], 0.15);
      m.patch([-w / 2, y0, low + 0.001], [w, 0, 0], [0, dy, 0], [0, 0, 1], low > 0.05 ? paint : { color: "#8d8a84", room }, [0, 0], 0.15);
      if (o.kind === "gap") return;
      const f = 0.055, t = at(run.exterior ? 0.08 : 0), dark: Paint = { color: o.kind === "door" && !run.exterior ? "#f1efe9" : frame, room };
      for (const s of [-1, 1]) m.box(s * (w / 2 - f / 2), t, low, f, 0.09, h, dark, 0.006, 0.4);
      m.box(0, t, top - f, w, 0.09, f, dark, 0.006, 0.4);
      if (glass) {
        m.box(0, t, low, w, 0.09, f, dark, 0.006, 0.4);
        const n = Math.max(1, Math.round(w / (o.kind === "window" ? 0.95 : 1.2))); for (let i = 1; i < n; i++) m.box(i / n * w - w / 2, t, low, f, 0.075, h, dark, 0.006, 0.4);
        if (run.exterior && low > 0.1) { m.box(0, at(outer + 0.02), low - 0.05, w + 0.1, 0.14, 0.05, { color: "#b9b7b1", room: -1 }, 0.008, 0.4); m.box(0, at(-HALF - 0.05), low - 0.02, w + 0.08, 0.17, 0.03, { color: "#f4f2ed", room }, 0.008, 0.2); }
      }
      if (run.exterior && low < 0.05) m.box(0, at(outer + 0.12), -0.1, w + 0.2, 0.36, 0.09, { color: "#a7a5a0", room: -1, mat: "concrete" }, 0.01, 0.4);
    });

    const holder = new Group(); holder.name = `${o.kind}_${o.id}`; holder.position.set(x, 0, y); holder.rotation.y = -angle; this.group.add(holder);
    const add = (mesh: Mesh | Group, px: number, py: number, pz: number, parent: Group = holder) => { mesh.position.set(px, pz, py); parent.add(mesh); return mesh; };
    if (glass) {
      const sash = new Group(); add(sash, 0, at(run.exterior ? 0.08 : 0), low);
      const pane = new Mesh(new PlaneGeometry(w - 0.1, h - 0.1), new MeshBasicMaterial({ color: "#a9c4d2", transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false })); add(pane, 0, 0, h / 2, sash);
      if (o.entity) for (const [px, pz, bw, bh] of [[-w / 2 + 0.08, h / 2, 0.04, h - 0.12], [w / 2 - 0.08, h / 2, 0.04, h - 0.12], [0, 0.08, w - 0.12, 0.04], [0, h - 0.08, w - 0.12, 0.04]]) add(this.mesh(new BoxGeometry(bw, bh, 0.05), frame, place(0), room), px, 0, pz, sash);
      moves.push(() => { sash.rotation.x = -side * state.open * 0.24; });
    }
    if (o.kind === "door") {
      const flip = o.flip ? -1 : 1, hinge = new Group(); add(hinge, -flip * (w / 2 - 0.055), at(run.exterior ? 0.08 : 0), low);
      const base = run.exterior ? this.house.outside.door : "#f4f2ec", color = o.color || base, other = o.back || base, front: [P3, number] = [place(side * 0.14), side > 0 ? beyond : room], back: [P3, number] = [place(-side * 0.14), side > 0 ? room : beyond];
      const wide = w - 0.11, tall = h - 0.06, part = (pw: number, ph: number, depth: number, px: number, pz: number, one = color, two = other) => add(this.leaf(pw, ph, depth, one, front, back, two), flip * px, 0, pz, hinge);
      if (o.panes) {
        // A frame with two columns of four windows.
        const edge = 0.09, bar = 0.035;
        for (const px of [edge / 2, wide - edge / 2]) part(edge, tall, 0.045, px, tall / 2);
        for (const pz of [edge / 2, tall - edge / 2]) part(wide - edge * 2, edge, 0.045, wide / 2, pz);
        part(bar, tall - edge * 2, 0.04, wide / 2, tall / 2);
        for (let i = 1; i < 4; i++) part(wide - edge * 2, bar, 0.04, wide / 2, edge + i * (tall - edge * 2) / 4);
        add(new Mesh(new BoxGeometry(wide - edge * 2, tall - edge * 2, 0.008), new MeshBasicMaterial({ color: "#a9c4d2", transparent: true, opacity: 0.18, depthWrite: false })), flip * wide / 2, 0, tall / 2, hinge);
      } else {
        part(wide, tall, 0.045, wide / 2, tall / 2);
        for (const [pz, ph] of [[h * 0.28, h * 0.36], [h * 0.72, h * 0.38]]) part(w * 0.62, ph, 0.054, wide / 2, pz, o.color || (run.exterior ? base : "#e9e6df"), o.back || (run.exterior ? base : "#e9e6df"));
      }
      for (const s of [-1, 1]) add(this.mesh(new BoxGeometry(0.13, 0.022, 0.022), "#8e9194", place(-0.1), room), flip * (w - 0.24), s * 0.05, h * 0.49, hinge);
      moves.push(() => { hinge.rotation.y = side * flip * state.open * 1.4; });
    }
    const sheet = (color: string, name: string, t: number, wide: number, tall: number, amount: () => number, from: number) => {
      const map = texture(name)!.clone(); map.needsUpdate = true; const mesh = this.mesh(new BoxGeometry(wide, 1, 0.025).translate(0, -0.5, 0), color, place(t), run.exterior && t > 0.1 ? -1 : room, map); add(mesh, 0, at(t), from);
      moves.push(() => { const c = Math.max(amount(), 0.02) * tall; mesh.scale.y = c; map.repeat.set(1, c / 0.4); });
    };
    if (o.kind === "garage") sheet(shadeOf(frame), "slats", 0.06, w - 0.08, h - 0.05, () => 1 - state.open, top - 0.04);
    const cover = o.cover;
    if (cover?.kind === "shutter") { sheet("#a9adb1", "slats", outer - 0.05, w - 0.02, h, () => state.closed, top); m.at(x, y, 0, degrees, () => m.box(0, at(outer - 0.03), top - 0.1, w, 0.1, 0.1, { color: "#8f9397", room: -1 }, 0.01, 0.4)); }
    if (cover?.kind === "blind") { sheet("#d9cdb9", "carpet", -HALF - 0.05, w + 0.06, h + 0.06, () => state.closed, top + 0.04); m.at(x, y, 0, degrees, () => m.box(0, at(-HALF - 0.05), top + 0.02, w + 0.1, 0.07, 0.07, { color: "#efece5", room }, 0.02, 0.4)); }
    if (cover?.kind === "curtain") {
      const bottom = low > 0.5 ? low - 0.2 : 0.02, tall = Math.min(top + 0.14, this.floor.height - 0.03) - bottom, wide = w / 2 + 0.16;
      for (const s of [-1, 1]) {
        const cloth = new PlaneGeometry(1, tall, 48, 1), p = cloth.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 0.5) * Math.PI * 14) * 0.035);
        const shades = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) shades.fill(0.78 + 0.22 * Math.sin((p.getX(i) + 0.5) * Math.PI * 14 + 0.7), i * 3, i * 3 + 3); cloth.setAttribute("color", new BufferAttribute(shades, 3));
        const mesh = this.mesh(cloth.translate(-s * 0.5, 0, 0), "#cfc3b0", place(-0.15), room, null, { vertexColors: true }); add(mesh, s * wide, at(-HALF - 0.09), bottom + tall / 2);
        moves.push(() => { mesh.scale.x = wide * (0.2 + 0.8 * state.closed); });
      }
      m.at(x, y, 0, degrees, () => m.box(0, at(-HALF - 0.09), bottom + tall, wide * 2, 0.025, 0.025, { color: "#3a3b3e", room }, 0.01, 0.5));
    }
    if (cover?.kind === "awning") {
      const cloth = this.mesh(new BoxGeometry(w + 0.4, 0.02, 1).translate(0, 0, 0.5), "#b98a5a", place(outer + 0.6), -1, texture("boards")!); add(cloth, 0, at(outer), top + 0.12); cloth.rotation.x = side * 0.32; if (side < 0) cloth.rotation.y = Math.PI, cloth.rotation.x = 0.32;
      if (side > 0) cloth.rotation.x = 0.32; moves.push(() => { cloth.scale.z = 0.08 + 1.7 * state.closed; });
      m.at(x, y, 0, degrees, () => m.box(0, at(outer + 0.06), top + 0.06, w + 0.44, 0.12, 0.12, { color: "#d6d3cc", room: -1 }, 0.03, 0.4));
    }
    this.pick("opening", o.id, w, h, 0.4, x, y, low + h / 2, angle);
    const hole: Hole = { from: placed.from, to: placed.to, low, high: top, pass: (s, z) => {
      const u = (s - placed.from) / w, v = (z - low) / h;
      if (o.kind === "door") return state.open > 0.4 ? 1 : 0;
      if (o.kind === "garage") return v < state.open ? 1 : 0;
      return coverPass(cover?.kind, state.closed, u, v);
    } };
    wall.holes.push(hole);
  }

  private lamp(m: MeshBuilder, lamp: Lamp, room: number) {
    const top = this.floor.height, z = lamp.z < 0 ? top + lamp.z : Math.min(lamp.z, top - 0.02), dark: Paint = { color: "#26272a", room }, white: Paint = { color: "#efeeea", room }, { x, y } = lamp, a = lamp.angle * Math.PI / 180;
    let bulb: Geometry, bz = z, size = 0.55;
    switch (lamp.kind) {
      case "spot": m.lathe(x, y, top, [[0.045, -0.012], [0.062, -0.012], [0.062, 0]], white, 14); bulb = new CylinderGeometry(0.044, 0.044, 0.008, 18); bz = top - 0.008; size = 0.4; break;
      case "ceiling": bulb = new SphereGeometry(0.17, 24, 10).scale(1, 0.36, 1); bz = top - 0.045; size = 0.9; break;
      case "pendant": m.lathe(x, y, z, [[0.17, -0.02], [0.13, 0.08], [0.04, 0.15], [0.02, 0.2]], dark); m.lathe(x, y, z, [[0.02, 0.19], [0.125, 0.075], [0.165, -0.02]], { color: "#e9dcc0", room }); m.lathe(x, y, z, [[0.005, 0.2], [0.005, top - z]], dark, 5); bulb = new SphereGeometry(0.055, 14, 10); bz = z + 0.03; break;
      case "wall": m.at(x, y, z, lamp.angle, () => m.box(-0.045, 0, -0.06, 0.03, 0.1, 0.12, dark, 0.01, 0.5)); bulb = new CylinderGeometry(0.05, 0.05, 0.22, 16); break;
      case "floor": case "table": {
        const foot = lamp.kind === "floor" ? 0 : Math.max(z - 0.45, 0), wide = lamp.kind === "floor" ? 0.2 : 0.14; m.lathe(x, y, foot, [[wide * 0.7, 0], [wide * 0.7, 0.02], [0.012, 0.03], [0.012, z - foot - 0.08]], dark, 14);
        bulb = new CylinderGeometry(wide * 0.68, wide, wide * 1.35, 20, 1, true); size = 0.9; break;
      }
      default: m.at(x, y, z, lamp.angle, () => m.box(0, 0, 0, lamp.length, 0.03, 0.015, { color: "#c9cacb", room }, 0.003, 0.4)); bulb = new BoxGeometry(lamp.length, 0.012, 0.022); size = 0.35;
    }
    const mesh = this.mesh(bulb, "#f2eee4", [x, y, bz - 0.12], room) as LampState["bulb"]; mesh.name = `lamp_${lamp.id}`; mesh.position.set(x, bz, y); mesh.rotation.y = -a; this.group.add(mesh);
    const sprite = new Sprite(new SpriteMaterial({ map: halo(), blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); sprite.scale.setScalar(size); sprite.position.set(x, bz - 0.02, y); if (lamp.kind === "strip") sprite.scale.set(lamp.length, 0.3, 1); this.group.add(sprite);
    this.lamps.push({ lamp, room, now: [0, 0, 0], aim: [0, 0, 0], bulb: mesh, halo: sprite, moving: this.moving[this.moving.length - 1] });
    const p = lamp.kind === "strip" ? lamp.length : 0.4; this.pick("lamp", lamp.id, p, lamp.kind === "floor" ? z + 0.2 : 0.42, 0.4, x, y, lamp.kind === "floor" ? z / 2 : bz, a);
  }

  private item(item: Item) {
    const z = item.z ?? itemHeights[item.kind] ?? 0, a = item.angle * Math.PI / 180;
    if (item.kind === "tv") {
      const c = document.createElement("canvas"); c.width = 64; c.height = 36; const g = c.getContext("2d")!, r = g.createLinearGradient(0, 0, 64, 36); r.addColorStop(0, "#3a6ea8"); r.addColorStop(0.5, "#9cc4d8"); r.addColorStop(1, "#d99a62"); g.fillStyle = r; g.fillRect(0, 0, 64, 36);
      const material = new MeshBasicMaterial({ map: new CanvasTexture(c), color: 0x000000, side: DoubleSide }), screen = new Mesh(new PlaneGeometry(item.w - 0.04, item.h - 0.04), material), t = Math.min(item.d, 0.05) / 2 + 0.004;
      screen.position.set(item.x - Math.sin(a) * t, z + item.h / 2, item.y + Math.cos(a) * t); screen.rotation.y = -a; this.group.add(screen); this.screens.push({ item, material, on: false });
    }
    this.pick("item", item.id, item.w, Math.max(item.h, 0.1), Math.max(item.d, 0.15), item.x, item.y, z + item.h / 2, a);
  }

  private roofs(m: MeshBuilder) {
    const out = this.house.outside;
    for (const roof of this.floor.roofs) m.at(roof.x, roof.y, this.floor.height, roof.angle, () => {
      const w = roof.w / 2 + WALL, d = roof.d / 2 + WALL, over = 0.32, t = Math.tan(roof.pitch * Math.PI / 180), tile: Paint = { mat: "roof@roof", color: roof.color, room: -1 }, under: Paint = { mat: "plain@roof", color: "#e9e7e1", room: -1 }, brick: Paint = { mat: `${out.wall === "plaster" ? "plain" : out.wall}@roof`, color: out.color, room: -1 }, edge: Paint = { mat: "plain@roof", color: "#dcdad4", room: -1 };
      const slab = (a: P3, b: P3, c: P3, e: P3, n: P3) => { m.quad(a, b, c, e, n, tile, 0.4); const low = (p: P3): P3 => [p[0], p[1], p[2] - 0.07]; m.quad(low(a), low(b), low(c), low(e), [-n[0], -n[1], -n[2]], under, 0.8); };
      let ridge = d * t;
      if (roof.kind === "flat") { ridge = 0.1; m.box(0, 0, 0.01, w * 2 + 0.3, d * 2 + 0.3, 0.2, edge, 0.01, 0.6); m.box(0, 0, 0.2, w * 2 + 0.1, d * 2 + 0.1, 0.015, { mat: "concrete@roof", color: roof.color, room: -1 }, 0.005, 0.6); }
      else if (roof.kind === "shed") {
        const s = d * 2 * t; slab([-w - over, d + over, -over * t + 0.06], [w + over, d + over, -over * t + 0.06], [-w - over, -d - over, s + over * t + 0.06], [w + over, -d - over, s + over * t + 0.06], [0, t, 1]);
        m.quad([-w, -d, 0], [w, -d, 0], [-w, -d, s], [w, -d, s], [0, -1, 0], brick, 0.3); for (const i of [-1, 1]) m.quad([i * w, d, 0], [i * w, -d, 0], [i * w, d, 0], [i * w, -d, s], [i, 0, 0], brick, 0.3); ridge = s * 0.5;
      } else {
        const hip = roof.kind === "hip" ? Math.min(d, w - 0.1) : 0, x0 = w + over, y0 = d + over, z0 = -over * t + 0.06, top = d * t + 0.06, rx = hip ? w - hip : x0;
        for (const s of [-1, 1]) slab([-x0, s * y0, z0], [x0, s * y0, z0], [-rx, 0, top], [rx, 0, top], [0, s * t, 1]);
        if (hip) for (const s of [-1, 1]) slab([s * x0, -y0, z0], [s * x0, y0, z0], [s * rx, 0, top], [s * rx, 0, top], [s * top / (x0 - rx), 0, 1]);
        else for (const s of [-1, 1]) { m.quad([s * w, -d, 0], [s * w, 0, 0], [s * w, -d, 0], [s * w, 0, d * t], [s, 0, 0], brick, 0.25); m.quad([s * w, 0, 0], [s * w, d, 0], [s * w, 0, d * t], [s * w, d, 0], [s, 0, 0], brick, 0.25);
          for (const v of [-1, 1]) m.quad([s * (x0 + 0.01), v * y0, z0 - 0.12], [s * (x0 + 0.01), 0, top - 0.12], [s * (x0 + 0.01), v * y0, z0 + 0.02], [s * (x0 + 0.01), 0, top + 0.02], [s, 0, 0], edge, 0.8); }
        m.box(0, 0, top - 0.03, rx * 2, 0.2, 0.09, tile, 0.04, 0.6);
        for (const s of [-1, 1]) m.box(0, s * (y0 + 0.05), z0 - 0.12, x0 * 2, 0.12, 0.12, { mat: "plain@roof", color: "#8d9194", room: -1 }, 0.03, 0.8);
      }
      if (roof.chimney) { const cx = w * 0.42; m.box(cx, 0, ridge * 0.5, 0.62, 0.5, ridge * 0.5 + 0.75, { mat: "brick@roof", color: "#a98577", room: -1 }, 0.01, 0.3); m.box(cx, 0, ridge + 0.75, 0.74, 0.62, 0.08, { mat: "concrete@roof", color: "#b9b6af", room: -1 }, 0.01, 0.4); m.lathe(cx, 0, ridge + 0.83, [[0.1, 0], [0.09, 0.22], [0.07, 0.22], [0.07, 0.05]], { mat: "plain@roof", color: "#8a5442", room: -1 }, 12); }
    });
  }
  private ground(m: MeshBuilder) {
    const all = this.floor.rooms.flatMap(room => room.points), xs = all.map(p => p[0]), ys = all.map(p => p[1]), a = (all.length ? Math.min(...xs) : 0) - 7, b = (all.length ? Math.min(...ys) : 0) - 7, c = (all.length ? Math.max(...xs) : 8) + 7, d = (all.length ? Math.max(...ys) : 6) + 7;
    const grass: Paint = { mat: "grass@ground", color: "#768760", room: -1 }, far = 70, add = (x: number, y: number, w: number, h: number, cell: number) => m.patch([x, y, -0.1], [w, 0, 0], [0, h, 0], [0, 0, 1], grass, [x, y], cell);
    add(a, b, c - a, d - b, 0.45); add(a - far, b - far, c - a + far * 2, far, 12); add(a - far, d, c - a + far * 2, far, 12); add(a - far, b, far, d - b, 12); add(c, b, far, d - b, 12);
  }

  /** Put all shapes together, with one long list of points for the light. */
  private finish(m: MeshBuilder) {
    const parts = [...m.parts.entries()], n = parts.reduce((sum, [, part]) => sum + part.position.length / 3, 0), total = n + this.moving.length;
    const position = new Float32Array(total * 3), normal = new Float32Array(total * 3), item = new Int32Array(total).fill(-1);
    this.points = { count: total, position, normal, item }; this.staticCount = n;
    this.base = new Float32Array(total * 3); this.color = new Float32Array(total * 3); this.light = new Float32Array(total * 3); this.rooms = new Int16Array(total).fill(-1);
    let at = 0;
    for (const [name, part] of parts) {
      const count = part.position.length / 3, k = at * 3, shown = new Float32Array(count * 3), facing = new Float32Array(count * 3);
      position.set(part.position, k); normal.set(part.normal, k); this.base.set(part.color, k); this.rooms.set(part.room, at); item.set(part.item, at);
      for (let i = 0; i < count * 3; i += 3) { shown[i] = part.position[i]; shown[i + 1] = part.position[i + 2]; shown[i + 2] = part.position[i + 1]; facing[i] = part.normal[i]; facing[i + 1] = part.normal[i + 2]; facing[i + 2] = part.normal[i + 1]; }
      const geometry = new BufferGeometry(), color = new BufferAttribute(this.color.subarray(k, k + count * 3), 3);
      geometry.setAttribute("position", new BufferAttribute(shown, 3)); geometry.setAttribute("uv", new BufferAttribute(new Float32Array(part.uv), 2)); geometry.setAttribute("color", color); geometry.setIndex(part.index);
      const mesh = new Mesh(geometry, new MeshBasicMaterial({ vertexColors: true, map: texture(name), side: name === "leaves" || name.endsWith("@roof") ? DoubleSide : FrontSide }));
      this.attributes.push(color); this.group.add(mesh); this.layers.push({ mesh, layer: name.split("@")[1] || "", start: at }); at += count;
    }
    this.moving.forEach((moving, i) => { position.set(moving.at, (n + i) * 3); this.base.set(moving.color, (n + i) * 3); this.rooms[n + i] = moving.room; });
    // While something is dragged the corners are not worked out.
    this.free = m.cell > 0.3 ? new Float32Array(n).fill(0.9) : openness(this.walls, this.blocks, { ...this.points, count: n });
    const free = new Float32Array(total).fill(1); free.set(this.free); this.free = free;
  }

  /** A copy with ordinary materials and everything open, without ground, cut tops, lamp glow or tap areas. */
  plain(): Group {
    for (const state of this.openings) { state.closed = 0; state.open = 0; state.show(); }
    const movingColors = new Map(this.moving.map(moving => [moving.material, moving.color]));
    const standard = (material: MeshBasicMaterial) => {
      const color = movingColors.get(material), copy = new MeshStandardMaterial({ map: material.map, side: material.side, vertexColors: material.vertexColors, transparent: material.transparent, opacity: material.opacity, roughness: 0.9, metalness: 0 });
      if (color) copy.color.setRGB(...color); else copy.color.copy(material.color);
      return copy;
    };
    const copy = (object: Object3D): Object3D | undefined => {
      if ((object as Sprite).isSprite || this.picks.includes(object as Mesh)) return;
      const layer = this.layers.find(l => l.mesh === object)?.layer;
      if (layer === "cut" || layer === "ground") return;
      let result: Object3D;
      const mesh = object as Mesh<Geometry, MeshBasicMaterial | MeshBasicMaterial[]>;
      if (mesh.isMesh) {
        const geometry = mesh.geometry.clone(), at = this.layers.find(l => l.mesh === object)?.start;
        if (at !== undefined) {
          // The shapes of the house hold the light of the moment: put their own colors and normals back.
          const count = geometry.attributes.position.count, normal = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) { const k = (at + i) * 3; normal.set([this.points.normal[k], this.points.normal[k + 2], this.points.normal[k + 1]], i * 3); }
          geometry.setAttribute("color", new BufferAttribute(this.base.slice(at * 3, (at + count) * 3), 3));
          geometry.setAttribute("normal", new BufferAttribute(normal, 3));
        }
        result = new Mesh(geometry, Array.isArray(mesh.material) ? mesh.material.map(standard) : standard(mesh.material));
      } else result = new Group();
      result.name = layer === "inside" ? "ceiling" : layer || object.name; result.position.copy(object.position); result.rotation.copy(object.rotation); result.scale.copy(object.scale);
      for (const child of object.children) { const next = copy(child); if (next) result.add(next); }
      return result;
    };
    return copy(this.group) as Group;
  }

  /** What to show: from above there is no roof or ground, from the outside no cut through the walls. */
  show(view: "cut" | "outside" | "inside") { for (const { mesh, layer } of this.layers) mesh.visible = !layer || (layer === "cut" ? view === "cut" : view !== "cut"); }

  /** Take over the states of the devices. The first time at once, later with a short movement. */
  aim(source: Source) {
    for (const state of this.lamps) { const { level, color } = source.light(state.lamp); state.aim = color.map(v => v * level) as Rgb; }
    for (const state of this.openings) { state.closedAim = source.cover(state.placed.opening); state.openAim = source.open(state.placed.opening); }
    for (const screen of this.screens) screen.on = source.on(screen.item);
    this.sunNow = source.sun();
    if (!this.started) { this.started = true; for (const s of this.lamps) s.now = [...s.aim]; for (const s of this.openings) { s.closed = s.closedAim; s.open = s.openAim; s.show(); } this.compose(true); }
  }

  /** Move everything a bit closer to its state. Returns whether there is more to come. */
  step(seconds: number): boolean {
    let busy = false, lit = false, moved = false;
    for (const state of this.lamps) for (let c = 0; c < 3; c++) { const gap = state.aim[c] - state.now[c]; if (gap) { lit = true; if (Math.abs(gap) < 0.01) state.now[c] = state.aim[c]; else { state.now[c] += gap * Math.min(seconds * 9, 1); busy = true; } } }
    for (const state of this.openings) for (const [now, aim, speed] of [["closed", "closedAim", 0.45], ["open", "openAim", 1.6]] as const) { const gap = state[aim] - state[now]; if (gap) { state[now] = Math.abs(gap) <= speed * seconds ? state[aim] : state[now] + Math.sign(gap) * speed * seconds; moved = true; state.show(); if (state[now] !== state[aim]) busy = true; } }
    if (moved) this.stale = true;
    const done = this.stale && !this.openings.some(s => s.closed !== s.closedAim || s.open !== s.openAim);
    if (done) { for (const lamp of this.lamps) lamp.reach = undefined; this.stale = false; }
    // The sun through a moving shutter: a few times per second is enough, and always at the end.
    if (moved && performance.now() - this.sunAt > 90 || done) this.sunKey = "";
    if (lit || moved || done || this.sunKey !== this.keyOfSun()) this.compose(done);
    return busy;
  }
  private keyOfSun() { return `${Math.round(this.sunNow.elevation)}/${Math.round(this.sunNow.azimuth / 2)}`; }

  /** How much light the windows of a room let in, compared with its size. */
  private windows() {
    const open = new Float32Array(this.floor.rooms.length);
    for (const { placed: p, closed, open: door } of this.openings) {
      const o = p.opening; if (!p.run.exterior || o.kind === "door" && door < 0.4) continue;
      const free = o.kind === "garage" ? door : !o.cover ? 1 : 1 - closed * (o.cover.kind === "shutter" ? 1 : o.cover.kind === "awning" ? 0.35 : 0.85), i = this.floor.rooms.findIndex(room => !room.outdoor && inside([p.x - p.run.out[0] * 0.3, p.y - p.run.out[1] * 0.3], room.points));
      if (i >= 0) open[i] += (p.to - p.from) * o.height * free;
    }
    // A bit of daylight goes on to the next room through open doors.
    const own = this.floor.rooms.map((room, i) => Math.min(1, open[i] / Math.max(Math.abs(area(room.points)) * 0.12, 0.5)));
    for (const { placed: p, open: door } of this.openings) { if (p.run.exterior || door < 0.4) continue; const at = [0.3, -0.3].map(t => this.floor.rooms.findIndex(room => !room.outdoor && inside([p.x + p.run.out[0] * t, p.y + p.run.out[1] * t], room.points))); if (at.includes(-1)) continue; const share = Math.min(0.7, (p.to - p.from) * 0.4), [a, b] = [own[at[0]], own[at[1]]]; own[at[0]] = Math.max(a, b * share); own[at[1]] = Math.max(b, a * share); }
    return own;
  }

  private compose(fresh: boolean) {
    void fresh;
    const { light, base, color, points, rooms, free } = this, outside = sky(this.sunNow.elevation).map(v => 0.07 + v * 0.95) as Rgb, own = this.windows(), n = points.count, normal = points.normal;
    const ambient = this.floor.rooms.map((_, i) => sky(this.sunNow.elevation, own[i]).slice() as Rgb);
    for (const state of this.lamps) {
      const on = state.now.some(v => v > 0.002); if (!on) continue;
      state.reach ??= reach(sources(state.lamp, this.floor.height), this.walls, this.blocks, points);
      if (state.room >= 0) { const shape = this.floor.rooms[state.room].points, size = Math.abs(area(shape)), around = shape.reduce((sum, p, i) => sum + Math.hypot(shape[(i + 1) % shape.length][0] - p[0], shape[(i + 1) % shape.length][1] - p[1]), 0), back = bounce(state.lamp.lumen, size * 2 + around * this.floor.height); for (let c = 0; c < 3; c++) ambient[state.room][c] += back * state.now[c] * 1.6; }
    }
    for (const { item, on } of this.screens) if (on) { const r = this.floor.rooms.findIndex(room => !room.outdoor && inside([item.x, item.y], room.points)); if (r >= 0) { ambient[r][0] += 0.015; ambient[r][1] += 0.022; ambient[r][2] += 0.035; } }
    for (let i = 0, k = 0; i < n; i++, k += 3) {
      const from = rooms[i] === -2 ? EVEN : rooms[i] < 0 ? outside : ambient[rooms[i]], side = 0.86 + 0.1 * normal[k + 2] + 0.05 * normal[k] - 0.03 * normal[k + 1], f = free[i] * side;
      light[k] = from[0] * f; light[k + 1] = from[1] * f; light[k + 2] = from[2] * f;
    }
    for (const { reach: r, now } of this.lamps) if (r && now.some(v => v > 0.002)) for (let j = 0; j < r.index.length; j++) { const k = r.index[j] * 3, v = r.value[j]; light[k] += v * now[0]; light[k + 1] += v * now[1]; light[k + 2] += v * now[2]; }
    const key = this.keyOfSun();
    if (this.sunKey !== key || !this.sun) {
      const up = this.sunNow.elevation * Math.PI / 180, a = (this.sunNow.azimuth - this.house.north) * Math.PI / 180;
      this.sun = sunReach([Math.sin(a) * Math.cos(up), -Math.cos(a) * Math.cos(up), Math.sin(up)], this.walls, this.blocks, points, this.floor.height, this.indoors); this.sunKey = key; this.sunAt = performance.now();
    }
    const s = sunColor(this.sunNow.elevation); if (s[0] > 0) for (let j = 0; j < this.sun.index.length; j++) { const k = this.sun.index[j] * 3, v = this.sun.value[j]; light[k] += v * s[0]; light[k + 1] += v * s[1]; light[k + 2] += v * s[2]; }
    for (let k = 0; k < n * 3; k++) color[k] = base[k] * light[k];
    for (const attribute of this.attributes) attribute.needsUpdate = true;
    this.moving.forEach((moving, i) => { const k = (this.staticCount + i) * 3; moving.material.color.setRGB(color[k] * 1.15, color[k + 1] * 1.15, color[k + 2] * 1.15); });
    for (const { now, bulb, halo: h, lamp } of this.lamps) { const level = Math.max(...now); if (level > 0.004) { const v = 0.55 + 0.75 * Math.min(level, 1), top = Math.max(...now); bulb.material.color.setRGB(now[0] / top * v, now[1] / top * v, now[2] / top * v); h.material.color.setRGB(now[0] / top, now[1] / top, now[2] / top); } h.material.opacity = Math.min(level, 1) * (lamp.kind === "strip" ? 0.25 : 0.5); h.visible = level > 0.004; }
    for (const { material, on } of this.screens) material.color.setScalar(on ? 0.95 : 0.012);
  }

  /** For tests: the light on a place on the floor. */
  lightOn(x: number, y: number, z = 0) { let best = 0, gap = Infinity; for (let i = 0, k = 0; i < this.staticCount; i++, k += 3) { const p = this.points.position, d = Math.hypot(p[k] - x, p[k + 1] - y, p[k + 2] - z); if (d < gap) { gap = d; best = k; } } return [this.light[best], this.light[best + 1], this.light[best + 2]]; }
  get size() { return this.staticCount; }
  dispose() { this.group.traverse(object => { const mesh = object as Mesh; mesh.geometry?.dispose?.(); for (const material of [mesh.material].flat() as (MeshBasicMaterial | undefined)[]) if (material) { if (material.map && (material.map as Texture & { isCanvasTexture?: boolean }).isCanvasTexture && !this.layers.some(l => l.mesh === mesh) && material.map !== glow) material.map.dispose(); material.dispose(); } }); this.group.removeFromParent(); }
}
const shadeOf = (hex: string) => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * 1.9 + 20)).toString(16).padStart(2, "0")).join("");
