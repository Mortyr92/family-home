import { CLEAR, daylight, sunThrough, type Sky } from "./weather";
import { AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, FrontSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, ShaderMaterial, ShapeUtils, SphereGeometry, Sprite, SpriteMaterial, TorusGeometry, Vector2, Vector3, type BufferGeometry as Geometry, type Object3D, type Texture } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HALF, OUTER, aimOf, area, beamOf, baseOf, bulbsOf, covers, floorKinds, hasGlass, inset, inside, isDoor, isLine, itemKinds, placeOpenings, wallRuns, type Floor, type House, type Item, type Lamp, type Opening, type Placed, type Room, type Vec } from "./house";
import { bounce, coverLight, coverPass, openness, opennessJob, reachJob, sky, sources, sunColor, sunJob, type Block, type Hole, type Job, type Points, type Reach, type Wall } from "./light";
import { blocksOf, drawItem } from "./furniture";
import { MeshBuilder, linear, type P3, type Paint } from "./mesh";
import { texture } from "./textures";
import { AirWaves, Glow } from "./air";
import { MACHINES, type Air, type Light, type Machine, type Rgb } from "./devices";
import { isKnob } from "./items";
import type { Knob } from "./knob";
import { KnobModel } from "./knob-mesh";

/** Where the picture gets the state of the devices from: Home Assistant, or the tryout in the configurator. */
export type Source = { light(lamp: Lamp): Light; /** How far the first or the second cover is closed. */ cover(opening: Opening, index: number): number; open(opening: Opening): number; on(item: Item): boolean; /** What a button shows. */ knob(item: Item): Knob; air(item: Item): Air | undefined; machine(item: Item): Machine; /** How bad the air in a room is: 0, 1 or 2. */ quality(room: Room): number; sun(): { elevation: number; azimuth: number } ; /** The weather outside; without it, a light sky. */ weather?(): Sky };
export type Pick = { type: "lamp" | "opening" | "item"; id: string; /** Only there when the roof is. */ roof?: boolean; /** Hangs over other things: those go first when tapped. */ over?: boolean; /** A button: it goes before everything else. */ knob?: boolean };
type Moving = { material: MeshBasicMaterial; color: Rgb; at: P3; room: number };
type LampState = { lamp: Lamp; room: number; now: Rgb; aim: Rgb; reach?: Reach; /** The light is that of before a shutter or door moved. */ old?: boolean; job?: Job; bulb: Mesh<Geometry, MeshBasicMaterial>; halo: Sprite; /** The light in the air outside. */ rays?: Mesh<Geometry, ShaderMaterial>; moving: Moving };
type OpeningState = { placed: Placed; closed: number; closedAim: number; closed2: number; closed2Aim: number; open: number; openAim: number; show: () => void };

const WALL = HALF + OUTER;
/** The tops of the cut walls are part of the drawing, not of the house: day and night the same. */
const EVEN: Rgb = [0.62, 0.63, 0.66];
let glow: Texture | undefined;
function halo() {
  if (!glow) { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d")!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,.9)"); r.addColorStop(0.25, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); glow = new CanvasTexture(c); }
  return glow;
}
/** A beam of light in the air, brightest at the lamp and in the middle. It opens to where the lamp shines. */
function beam(aims: P3[], half: number, long: number) {
  const near = 0.02, wide = near + long * Math.tan(half), cones = aims.map(d => new CylinderGeometry(wide, near, long, 40, 8, true).translate(0, long / 2 + 0.05, 0).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(d[0], d[2], d[1]))));
  const material = new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { color: { value: new Color() }, strength: { value: 0 } },
    vertexShader: "varying vec3 n; varying vec3 e; varying float s; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; e = -p.xyz; s = uv.y; gl_Position = projectionMatrix * p; }",
    fragmentShader: "uniform vec3 color; uniform float strength; varying vec3 n; varying vec3 e; varying float s; void main() { float face = abs(dot(normalize(n), normalize(e))); gl_FragColor = vec4(color, strength * pow(face, 2.2) * pow(1.0 - s, 1.7)); }" });
  return new Mesh(mergeGeometries(cones), material);
}
const triangles = (shape: [number, number][]) => ShapeUtils.triangulateShape(shape.map(([x, y]) => new Vector2(x, y)), []);

/** One floor: its shapes, its lamps and everything on it that moves. */
export class FloorModel {
  group = new Group();
  picks: Mesh[] = [];
  /** What you cannot look through. */
  get solid() { return this.layers.filter(({ mesh }) => mesh.visible && !(mesh.material as MeshBasicMaterial).transparent).map(({ mesh }) => mesh); }
  private lamps: LampState[] = [];
  private openings: OpeningState[] = [];
  private screens: { item: Item; material: MeshBasicMaterial; on: boolean }[] = [];
  private shades: { color: BufferAttribute; own: MeshBasicMaterial; bulbs: LampState[]; step: number }[] = [];
  knobs: KnobModel[] = [];
  private waves: AirWaves[] = [];
  private glows: Glow[] = [];
  private machines: { item: Item; drum?: Group; screen: MeshBasicMaterial; canvas: HTMLCanvasElement; texture: CanvasTexture; shown: string; turning: boolean; speed: number }[] = [];
  private spinners: { item: Item; group: Group; on: boolean; speed: number; axis: "y" | "z" }[] = [];
  private moving: Moving[] = [];
  private walls: Wall[] = [];
  private blocks: Block[] = [];
  private points!: Points;
  private base!: Float32Array; private color!: Float32Array; private light!: Float32Array; private free!: Float32Array; private rooms!: Int16Array;
  private attributes: BufferAttribute[] = [];
  private staticCount = 0;
  private sun?: Reach; private sunJob?: Job; private jobDirection = ""; /** A shutter or door moved, so the sun falls in differently. */ private sunOld = false; private sunKey = ""; private sunDirection = ""; private sunAt = 0; private sunNow = { elevation: 0, azimuth: 0 }; private skyNow: Sky = CLEAR;
  private stale = false; private started = false;
  private layers: { mesh: Mesh; layer: string; start: number }[] = [];

  /** Work the light out in small parts, so the picture is there at once. In the configurator it is done in one go. */
  constructor(private house: House, public floor: Floor, cell: number, readonly level: number, private patient = false, private redraw: () => void = () => {}) {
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
    floor.items.forEach((item, i) => { const z = baseOf(item, high); drawItem(m, item, roomIndex([item.x, item.y]), i, z); this.blocks.push(...blocksOf(item, i, z)); });
    for (const p of placed) this.opening(m, p, this.walls[runs.indexOf(p.run)], roomIndex([p.x - p.run.out[0] * 0.3, p.y - p.run.out[1] * 0.3]), roomIndex([p.x + p.run.out[0] * 0.3, p.y + p.run.out[1] * 0.3]));
    for (const lamp of floor.lamps) this.lamp(m, lamp, roomIndex([lamp.x, lamp.y]));
    for (const item of floor.items) this.item(item);
    this.roofs(m);
    if (!level) this.ground(m);
    this.finish(m);
    floor.rooms.forEach(room => { if (room.air?.length && !room.outdoor) this.haze(room); });
    this.group.position.y = level;
    this.indoors = isIndoor;
  }
  private indoors: (x: number, y: number) => boolean;
  private hazes: { room: Room; material: MeshBasicMaterial; group: Group }[] = [];
  /** A soft colored haze in a room with bad air, only seen from above. */
  private haze(room: Room) {
    const shape = inset(room.points, -0.02), flat = shape.map(([x, y]) => new Vector2(x, y)), cuts = ShapeUtils.triangulateShape(flat, []);
    const material = new MeshBasicMaterial({ color: 0xe0932f, transparent: true, opacity: 0.14, depthWrite: false, side: DoubleSide }), group = new Group();
    for (const height of [0.08, 0.7, 1.35]) {
      const geometry = new BufferGeometry(); geometry.setAttribute("position", new BufferAttribute(new Float32Array(shape.flatMap(([x, y]) => [x, height, y])), 3)); geometry.setIndex(cuts.flat());
      const mesh = new Mesh(geometry, material); mesh.renderOrder = 4; mesh.userData.air = true; group.add(mesh);
    }
    group.visible = false; group.name = `air_${room.id}`; this.group.add(group); this.hazes.push({ room, material, group });
  }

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
  private leaf(w: number, h: number, d: number, color: string, front: [P3, number], back: [P3, number]) {
    const mesh = new Mesh(new BoxGeometry(w, h, d)), [one, two] = [front, back].map(([at, room]) => { const material = new MeshBasicMaterial(); this.moving.push({ material, color: linear(color), at, room }); return material; });
    mesh.material = [one, one, one, one, one, two]; return mesh;
  }
  private pick(type: Pick["type"], id: string, w: number, h: number, d: number, x: number, y: number, z: number, angle: number, roof = false) {
    const mesh = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ visible: false }));
    mesh.position.set(x, z, y); mesh.rotation.y = -angle; mesh.userData = { type, id, roof } satisfies Pick; this.group.add(mesh); this.picks.push(mesh);
  }

  private opening(m: MeshBuilder, placed: Placed, wall: Wall, room: number, beyond: number) {
    const { opening: o, run, x, y } = placed, w = placed.to - placed.from, top = Math.min(o.sill + o.height, this.floor.height), h = top - o.sill, low = o.sill;
    const angle = Math.atan2(run.dir[1], run.dir[0]), degrees = angle * 180 / Math.PI, side = Math.sign(-run.dir[1] * run.out[0] + run.dir[0] * run.out[1]) || 1, outer = run.exterior ? WALL : HALF, deep = outer + HALF;
    const frame = this.house.outside.frame, glass = hasGlass(o.kind), door = isDoor(o.kind), flip = o.flip ? -1 : 1, swing = o.swing ? -1 : 1, place = (t: number): P3 => [x + run.out[0] * t, y + run.out[1] * t, low + h / 2];
    const at = (t: number) => side * t, paint: Paint = { color: "#edeae3", room };
    const state: OpeningState = { placed, closed: 0, closedAim: 0, closed2: 0, closed2Aim: 0, open: 0, openAim: 0, show: () => {} }, moves: (() => void)[] = [];
    state.show = () => moves.forEach(move => move());
    this.openings.push(state);

    m.at(x, y, 0, degrees, () => {
      const y0 = at(-HALF), dy = side * deep;
      for (const s of [-1, 1]) m.patch([s * w / 2, y0, low], [0, dy, 0], [0, 0, h], [-s, 0, 0], paint, [0, 0], 0.15);
      m.patch([-w / 2, y0, top], [w, 0, 0], [0, dy, 0], [0, 0, -1], paint, [0, 0], 0.15);
      m.patch([-w / 2, y0, low + 0.001], [w, 0, 0], [0, dy, 0], [0, 0, 1], low > 0.05 ? paint : { color: "#8d8a84", room }, [0, 0], 0.15);
      if (o.kind === "gap") return;
      const f = 0.055, t = at(run.exterior ? 0.08 : 0), dark: Paint = { color: door && !run.exterior ? "#f1efe9" : frame, room };
      for (const s of [-1, 1]) m.box(s * (w / 2 - f / 2), t, low, f, 0.09, h, dark, 0.006, 0.4);
      m.box(0, t, top - f, w, 0.09, f, dark, 0.006, 0.4);
      if (o.kind === "slidingdoor") m.box(flip * w / 2, at(swing < 0 ? outer + 0.045 : -HALF - 0.045), top + 0.02, w * 2 + 0.05, 0.05, 0.05, { color: "#3a3b3e", room: swing < 0 ? (run.exterior ? -1 : beyond) : room }, 0.008, 0.4);
      if (glass) {
        m.box(0, t, low, w, 0.09, f, dark, 0.006, 0.4);
        const n = o.kind === "french" || o.kind === "gardendoor" ? 1 : o.kind === "glassdoor" ? Math.max(2, Math.round(w / 1.2)) : Math.max(1, Math.round(w / 0.95)); for (let i = 1; i < n; i++) m.box(i / n * w - w / 2, t, low, f, 0.075, h, dark, 0.006, 0.4);
        if (run.exterior && low > 0.1) { m.box(0, at(outer + 0.02), low - 0.05, w + 0.1, 0.14, 0.05, { color: "#b9b7b1", room: -1 }, 0.008, 0.4); m.box(0, at(-HALF - 0.05), low - 0.02, w + 0.08, 0.17, 0.03, { color: "#f4f2ed", room }, 0.008, 0.2); }
      }
      if (run.exterior && low < 0.05) m.box(0, at(outer + 0.12), -0.1, w + 0.2, 0.36, 0.09, { color: "#a7a5a0", room: -1, mat: "concrete" }, 0.01, 0.4);
    });

    const holder = new Group(); holder.name = `${o.kind}_${o.id}`; holder.position.set(x, 0, y); holder.rotation.y = -angle; this.group.add(holder);
    const add = (mesh: Mesh | Group, px: number, py: number, pz: number, parent: Group = holder) => { mesh.position.set(px, pz, py); parent.add(mesh); return mesh; };
    const depth = at(run.exterior ? 0.08 : 0), clear = (wide: number, tall: number) => new Mesh(new PlaneGeometry(wide, tall), new MeshBasicMaterial({ color: "#a9c4d2", transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false }));
    const front: [P3, number] = [place(side * 0.14), side > 0 ? beyond : room], back: [P3, number] = [place(-side * 0.14), side > 0 ? room : beyond];
    /** A frame of four bars with glass in it, from x = 0 to its width. */
    const glazed = (parent: Group, wide: number, tall: number, way: number, bar: number, color: string, from = 0, panes?: [number, number]) => {
      // Small panes: upright and level bars on both sides of the glass.
      if (panes) { const [across, up] = panes, iw = wide - bar * 2, ih = tall - bar * 2; for (let i = 1; i < across; i++) add(this.leaf(0.024, ih, 0.034, color, front, back), way * (bar + iw * i / across), 0, from + tall / 2, parent); for (let j = 1; j < up; j++) add(this.leaf(iw, 0.024, 0.033, color, front, back), way * wide / 2, 0, from + bar + ih * j / up, parent); }
      for (const [px, pz, bw, bh] of [[bar / 2, tall / 2, bar, tall], [wide - bar / 2, tall / 2, bar, tall], [wide / 2, bar / 2, wide - bar * 2, bar], [wide / 2, tall - bar / 2, wide - bar * 2, bar]]) add(this.leaf(bw, bh, 0.045, color, front, back), way * px, 0, from + pz, parent);
      add(clear(wide - bar * 2, tall - bar * 2), way * wide / 2, 0, from + tall / 2, parent);
    };
    const handle = (parent: Group, px: number) => { for (const s of [-1, 1]) add(this.mesh(new BoxGeometry(0.13, 0.022, 0.022), "#8e9194", place(-0.1), room), px, s * 0.05, h * 0.49, parent); };
    /** A leaf on hinges: `way` is the side it reaches to. */
    const hinged = (way: number, wide: number) => {
      const hinge = new Group(), tall = h - 0.06, garden = o.kind === "french" || o.kind === "gardendoor", panes: [number, number] | undefined = o.bars ? [Math.max(2, Math.round(wide / 0.42)), 3] : undefined, color = garden ? frame : run.exterior ? this.house.outside.door : "#f4f2ec"; add(hinge, -way * (w / 2 - 0.055), depth, low);
      if (garden && panes) { const split = tall * 0.2; add(this.leaf(wide, split, 0.045, color, front, back), way * wide / 2, 0, split / 2, hinge); add(this.leaf(wide - 0.24, split - 0.16, 0.056, color, front, back), way * wide / 2, 0, split / 2 + 0.03, hinge); glazed(hinge, wide, tall - split, way, 0.1, color, split, panes); }
      else if (garden) glazed(hinge, wide, tall, way, 0.075, color);
      else if (o.kind === "frontdoor") { const split = h * 0.36; add(this.leaf(wide, split, 0.045, color, front, back), way * wide / 2, 0, split / 2, hinge); glazed(hinge, wide, tall - split, way, 0.13, color, split, panes); }
      else { add(this.leaf(wide, tall, 0.045, color, front, back), way * wide / 2, 0, tall / 2, hinge); for (const [pz, ph] of [[h * 0.28, h * 0.36], [h * 0.72, h * 0.38]]) add(this.leaf(wide * 0.68, ph, 0.054, run.exterior ? color : "#e9e6df", front, back), way * wide / 2, 0, pz, hinge); }
      handle(hinge, way * (wide - 0.12)); moves.push(() => { hinge.rotation.y = side * way * swing * state.open * 1.4; });
    };
    if (o.kind === "window" || o.kind === "glassdoor") {
      const pane = new Group(), n = Math.max(2, Math.round(w / 1.2)), one = w / n; add(pane, 0, depth, low);
      if (o.kind === "window") { add(clear(w - 0.1, h - 0.1), 0, 0, h / 2, pane); if (o.bars) { const across = Math.max(2, Math.round(w / 0.42)), up = Math.max(2, Math.round(h / 0.45)); for (let i = 1; i < across; i++) add(this.leaf(0.024, h - 0.11, 0.034, frame, front, back), (i / across - 0.5) * (w - 0.11), 0, h / 2, pane); for (let j = 1; j < up; j++) add(this.leaf(w - 0.11, 0.024, 0.033, frame, front, back), 0, 0, 0.055 + (h - 0.11) * j / up, pane); } if (o.entity) for (const [px, pz, bw, bh] of [[-w / 2 + 0.08, h / 2, 0.04, h - 0.12], [w / 2 - 0.08, h / 2, 0.04, h - 0.12], [0, 0.08, w - 0.12, 0.04], [0, h - 0.08, w - 0.12, 0.04]]) add(this.mesh(new BoxGeometry(bw, bh, 0.05), frame, place(0), room), px, 0, pz, pane); moves.push(() => { pane.rotation.x = -side * state.open * 0.24; }); }
      else { for (let i = 0; i < n; i++) if (i !== (flip > 0 ? 0 : n - 1)) add(clear(one - 0.05, h - 0.1), (i + 0.5) * one - w / 2, 0, h / 2, pane); const slide = new Group(); add(slide, 0, at(-0.045), 0.03, pane); glazed(slide, one, h - 0.07, flip, 0.06, frame); moves.push(() => { slide.position.x = flip * (-w / 2 + state.open * (one - 0.06)); }); }
    }
    if (o.kind === "door" || o.kind === "frontdoor" || o.kind === "gardendoor") hinged(flip, w - 0.11);
    if (o.kind === "doubledoor" || o.kind === "french") for (const way of [-1, 1]) hinged(way, (w - 0.115) / 2);
    if (o.kind === "slidingdoor") {
      const slide = new Group(), wide = w + 0.04, color = run.exterior ? this.house.outside.door : "#f4f2ec"; add(slide, 0, at(swing < 0 ? outer + 0.04 : -HALF - 0.04), low);
      add(this.leaf(wide, h + 0.02, 0.04, color, front, back), 0, 0, h / 2 + 0.012, slide); for (const px of [-0.3, 0, 0.3]) add(this.leaf(0.012, h - 0.1, 0.046, "#d9d5cb", front, back), px * wide, 0, h / 2, slide); handle(slide, -flip * (wide / 2 - 0.1));
      moves.push(() => { slide.position.x = flip * state.open * (w - 0.03); });
    }
    const sheet = (color: string, name: string, t: number, wide: number, tall: number, amount: () => number, from: number, options: Record<string, unknown> = {}) => {
      const map = texture(name)!.clone(); map.needsUpdate = true; const mesh = this.mesh(new BoxGeometry(wide, 1, 0.025).translate(0, -0.5, 0), color, place(t), run.exterior && t > 0.1 ? -1 : room, map, options); add(mesh, 0, at(t), from);
      moves.push(() => { const c = Math.max(amount(), 0.02) * tall; mesh.scale.y = c; map.repeat.set(1, c / 0.4); });
    };
    if (o.kind === "garage") sheet(shadeOf(frame), "slats", 0.06, w - 0.08, h - 0.05, () => 1 - state.open, top - 0.04);
    const all = covers(o); all.forEach((cover, index) => {
      if (!cover) return;
      const closed = () => index ? state.closed2 : state.closed, box = (t: number, z: number, wide: number, big: number, color: string, where: number, r = 0.01, tall = big) => m.at(x, y, 0, degrees, () => m.box(0, at(t), z, wide, big, tall, { color, room: where }, r, 0.4));
      const down = (color: string, name: string, options: Record<string, unknown> = {}) => { sheet(color, name, -HALF - 0.05, w + 0.06, h + 0.06, closed, top + 0.04, options); box(-HALF - 0.05, top + 0.02, w + 0.1, 0.07, "#efece5", room, 0.02); };
      const outdoors = run.exterior ? -1 : beyond;
      switch (cover.kind) {
        case "shutter": sheet("#a9adb1", "slats", outer - 0.05, w - 0.02, h, closed, top); box(outer - 0.03, top - 0.1, w, 0.1, "#8f9397", outdoors); break;
        case "screen": sheet("#4d5258", "carpet", outer - 0.04, w - 0.02, h, closed, top, { transparent: true, opacity: 0.86 }); box(outer - 0.02, top - 0.09, w, 0.1, frame, outdoors); break;
        case "blind": down("#d9cdb9", "carpet"); break;
        case "pleated": down("#e6dfd0", "slats"); break;
        case "venetian": down("#c9b393", "slats", { transparent: true, opacity: 0.92 }); break;
        case "awning": {
          const cloth = this.mesh(new BoxGeometry(w + 0.4, 0.02, 1).translate(0, 0, 0.5), "#b98a5a", place(outer + 0.6), outdoors, texture("boards")!); add(cloth, 0, at(outer), top + 0.12); cloth.rotation.x = side * 0.32; if (side < 0) cloth.rotation.y = Math.PI;
          moves.push(() => { cloth.scale.z = 0.08 + 1.7 * closed(); }); box(outer + 0.06, top + 0.06, w + 0.44, 0.12, "#d6d3cc", outdoors, 0.03); break;
        }
        default: {
          const [color, folds, options]: [string, number, Record<string, unknown>] = cover.kind === "sheer" ? ["#fbfaf6", 10, { transparent: true, opacity: 0.55, depthWrite: false }] : cover.kind === "vertical" ? ["#e4ded1", 9, {}] : ["#cfc3b0", 7, {}];
          const hang = low > 0.1 ? 0.18 : 0.09, bottom = low > 0.5 ? low - 0.2 : 0.02, tall = Math.min(top + 0.14, this.floor.height - 0.03) - bottom, wide = w / 2 + 0.16, step = cover.kind === "vertical", bend = (u: number) => step ? ((u * folds) % 1) * 2 - 1 : Math.sin(u * Math.PI * 2 * folds);
          for (const s of [-1, 1]) {
            const cloth = new PlaneGeometry(1, tall, folds * 8, 1), p = cloth.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, bend(p.getX(i) + 0.5) * (step ? 0.02 : 0.035));
            const shades = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) shades.fill(0.8 + 0.2 * (step ? bend(p.getX(i) + 0.5) : Math.sin((p.getX(i) + 0.5) * Math.PI * 2 * folds + 0.7)), i * 3, i * 3 + 3); cloth.setAttribute("color", new BufferAttribute(shades, 3));
            const mesh = this.mesh(cloth.translate(-s * 0.5, 0, 0), color, place(-0.15), room, null, { vertexColors: true, ...options }); add(mesh, s * wide, at(-HALF - hang), bottom + tall / 2);
            moves.push(() => { mesh.scale.x = wide * (0.2 + 0.8 * closed()); });
          }
          box(-HALF - hang, bottom + tall, wide * 2, 0.025, "#3a3b3e", room);
        }
      }
    });
    this.pick("opening", o.id, w, h, 0.4, x, y, low + h / 2, angle);
    const hole: Hole = { from: placed.from, to: placed.to, low, high: top, pass: (s, z) => {
      const u = (s - placed.from) / w, v = (z - low) / h;
      if (o.kind === "slidingdoor") return (flip > 0 ? u < state.open : u > 1 - state.open) ? 1 : 0;
      if (o.kind === "frontdoor" && state.open <= 0.4) return u > 0.18 && u < 0.82 && v > 0.42 && v < 0.92 ? 0.75 : 0;
      if (door) return state.open > 0.4 ? 1 : 0;
      if (o.bars && (o.kind === "french" || o.kind === "gardendoor") && state.open <= 0.4 && v < 0.2) return 0;
      if (o.kind === "garage") return v < state.open ? 1 : 0;
      return coverPass(all[0]?.kind, state.closed, u, v) * coverPass(all[1]?.kind, state.closed2, u, v);
    } };
    wall.holes.push(hole);
  }

  /** A round paper shade with bulbs above each other: every part of the shade has the color of the bulb behind it. */
  private column(m: MeshBuilder, lamp: Lamp, room: number) {
    const { x, y, z: high } = lamp, r = 0.11, dark: Paint = { color: "#2b2826", room }, parts = bulbsOf(lamp), step = parts.length > 1 ? parts[0].z - parts[1].z : high, bulbs: LampState[] = [];
    m.lathe(x, y, 0, [[r + 0.004, 0], [r + 0.004, 0.03], [0, 0.03]], dark, 28);
    for (const z of [high / 3, high * 2 / 3]) m.lathe(x, y, z - 0.009, [[r, 0], [r + 0.005, 0], [r + 0.005, 0.018], [r, 0.018]], dark, 28);
    m.lathe(x, y, high - 0.03, [[r + 0.004, 0], [r + 0.004, 0.03], [r * 0.62, 0.03], [r * 0.62, 0.012]], dark, 28); for (const a of [0, 90]) m.at(x, y, high - 0.012, a, () => m.box(0, 0, 0, r * 1.3, 0.012, 0.01, dark, 0.002, 0.5));
    const shade = new CylinderGeometry(r, r, high - 0.06, 28, 48, true), count = shade.attributes.position.count, color = new BufferAttribute(new Float32Array(count * 3).fill(1), 3); shade.setAttribute("color", color);
    const mesh = new Mesh(shade, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })); mesh.position.set(x, high / 2, y); mesh.name = `lamp_${lamp.id}`; this.group.add(mesh);
    // How the shade looks without its bulbs: it gets the light of the room as everything else.
    const own = new MeshBasicMaterial(); this.moving.push({ material: own, color: linear("#f1e9da"), at: [x, y, high * 0.5], room });
    for (const part of parts) {
      const bulb = this.mesh(new SphereGeometry(0.03, 10, 8), "#f2eee4", [x, y, part.z], room) as LampState["bulb"]; bulb.position.set(x, part.z, y); this.group.add(bulb);
      const sprite = new Sprite(new SpriteMaterial({ map: halo(), blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); sprite.scale.setScalar(0.01); sprite.position.set(x, part.z, y); this.group.add(sprite);
      const state: LampState = { lamp: part, room, now: [0, 0, 0], aim: [0, 0, 0], bulb, halo: sprite, moving: this.moving[this.moving.length - 1] }; this.lamps.push(state); bulbs.push(state);
    }
    this.shades.push({ color, own, bulbs, step }); this.pick("lamp", lamp.id, r * 2 + 0.06, high, r * 2 + 0.06, x, y, high / 2, 0);
  }
  private lamp(m: MeshBuilder, lamp: Lamp, room: number) {
    if (lamp.kind === "column") return this.column(m, lamp, room);
    const top = this.floor.height, z = lamp.z < 0 ? top + lamp.z : Math.min(lamp.z, top - 0.02), dark: Paint = { color: "#26272a", room }, white: Paint = { color: "#efeeea", room }, { x, y } = lamp, a = lamp.angle * Math.PI / 180;
    let bulb: Geometry, bz = z, size = 0.55, bx = x, by = y;
    const aim = aimOf(lamp), small = lamp.kind === "spot" || lamp.kind === "updown" || lamp.kind === "gardenspot";
    if (aim && small) {
      // A small round spot that can be turned: on a wall, on a pin in the ground or under the ceiling.
      const long = 0.11, head = new CylinderGeometry(0.04, 0.036, long, 18), to = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(aim[0], aim[2], aim[1])), shell = this.mesh(head, "#2c2d31", [x - aim[0] * 0.15, y - aim[1] * 0.15, z - aim[2] * 0.15], room);
      shell.quaternion.copy(to); shell.position.set(x, z, y); this.group.add(shell);
      if (lamp.kind === "updown") m.at(x, y, z, lamp.angle, () => m.box(-0.05, 0, -0.03, 0.05, 0.05, 0.06, dark, 0.005, 0.5)); else if (z < 1) m.lathe(x, y, 0, [[0.03, 0], [0.03, 0.012], [0.009, 0.018], [0.009, z]], dark, 10); else if (top - z < 0.6) m.lathe(x, y, z, [[0.009, 0], [0.009, top - z]], dark, 8);
      bulb = new CylinderGeometry(0.031, 0.031, 0.006, 16).applyQuaternion(to); bx += aim[0] * (long / 2 + 0.002); by += aim[1] * (long / 2 + 0.002); bz += aim[2] * (long / 2 + 0.002); size = 0.4;
    } else switch (lamp.kind) {
      case "spot": m.lathe(x, y, top, [[0.045, -0.012], [0.062, -0.012], [0.062, 0]], white, 14); bulb = new CylinderGeometry(0.044, 0.044, 0.008, 18); bz = top - 0.008; size = 0.4; break;
      case "ceiling": bulb = new SphereGeometry(0.17, 24, 10).scale(1, 0.36, 1); bz = top - 0.045; size = 0.9; break;
      case "pendant": m.lathe(x, y, z, [[0.17, -0.02], [0.13, 0.08], [0.04, 0.15], [0.02, 0.2]], dark); m.lathe(x, y, z, [[0.02, 0.19], [0.125, 0.075], [0.165, -0.02]], { color: "#e9dcc0", room }); m.lathe(x, y, z, [[0.005, 0.2], [0.005, top - z]], dark, 5); bulb = new SphereGeometry(0.055, 14, 10); bz = z + 0.03; break;
      case "wall": m.at(x, y, z, lamp.angle, () => m.box(-0.045, 0, -0.06, 0.03, 0.1, 0.12, dark, 0.01, 0.5)); bulb = new CylinderGeometry(0.05, 0.05, 0.22, 16); break;
      case "floor": case "table": {
        const foot = lamp.kind === "floor" ? 0 : Math.max(z - 0.45, 0), wide = lamp.kind === "floor" ? 0.2 : 0.14; m.lathe(x, y, foot, [[wide * 0.7, 0], [wide * 0.7, 0.02], [0.012, 0.03], [0.012, z - foot - 0.08]], dark, 14);
        bulb = new CylinderGeometry(wide * 0.68, wide, wide * 1.35, 20, 1, true); size = 0.9; break;
      }
      case "chandelier": { m.lathe(x, y, z, [[0.004, 0.1], [0.004, top - z]], dark, 5); m.lathe(x, y, z, [[0.05, 0], [0.03, 0.1], [0, 0.12]], dark, 12); const parts: Geometry[] = []; for (let i = 0; i < 6; i++) { const b = i / 6 * Math.PI * 2, c = Math.cos(b), s = Math.sin(b); m.at(x, y, z, b * 180 / Math.PI, () => m.box(0.17, 0, 0.02, 0.32, 0.016, 0.016, dark, 0.005, 0.5)); m.lathe(x + c * 0.33, y + s * 0.33, z, [[0.012, 0.02], [0.012, 0.07]], white, 8); parts.push(new SphereGeometry(0.042, 12, 9).translate(c * 0.33, 0.1, s * 0.33)); } bulb = mergeGeometries(parts); size = 1.1; break; }
      case "updown": m.at(x, y, z, lamp.angle, () => { m.box(-0.05, 0, -0.03, 0.03, 0.06, 0.06, dark, 0.005, 0.5); m.box(0, 0, -0.08, 0.075, 0.075, 0.16, dark, 0.01, 0.5); }); bulb = mergeGeometries([-0.084, 0.084].map(v => new CylinderGeometry(0.026, 0.026, 0.006, 14).translate(0, v, 0))); size = 0.45; break;
      case "bollard": m.lathe(x, y, 0, [[0.055, 0], [0.055, Math.max(z - 0.09, 0.02)]], dark, 14); m.lathe(x, y, z + 0.06, [[0, 0], [0.07, 0], [0.07, 0.025], [0, 0.03]], dark, 14); bulb = new CylinderGeometry(0.047, 0.047, 0.14, 14); break;
      case "track": { const n = Math.max(2, Math.round(lamp.length / 0.5)), parts: Geometry[] = []; m.at(x, y, 0, lamp.angle, () => { m.box(0, 0, top - 0.025, lamp.length, 0.035, 0.025, dark, 0.004, 0.4); for (let i = 0; i < n; i++) { const s = ((i + 0.5) / n - 0.5) * lamp.length; m.lathe(s, 0, z, [[0.038, 0], [0.038, 0.09], [0.012, 0.1], [0.012, Math.max(top - z - 0.02, 0.1)]], dark, 12); parts.push(new CylinderGeometry(0.032, 0.032, 0.006, 14).translate(s, 0.004, 0)); } }); bulb = mergeGeometries(parts); size = 0.35; break; }
      case "tube": m.at(x, y, 0, lamp.angle, () => m.box(0, 0, z + 0.02, lamp.length, 0.08, Math.max(top - z - 0.02, 0.03), white, 0.008, 0.4)); bulb = new CylinderGeometry(0.018, 0.018, lamp.length - 0.06, 12).rotateZ(Math.PI / 2); size = 0.5; break;
      case "string": { const n = Math.max(3, Math.round(lamp.length / 0.35)), parts: Geometry[] = [], sag = (u: number) => -Math.min(0.28, lamp.length * 0.07) * (1 - (u * 2 - 1) ** 2); m.at(x, y, z, lamp.angle, () => { for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, l = lamp.length, p: P3 = [(u - 0.5) * l, 0, sag(u)], q: P3 = [(v - 0.5) * l, 0, sag(v)], up = (o: P3, k: number): P3 => [o[0], 0, o[2] + k]; for (const s of [-1, 1]) m.quad(p, q, up(p, 0.012), up(q, 0.012), [0, s, 0], dark, 1); } }); for (let i = 0; i <= n; i++) parts.push(new SphereGeometry(0.03, 10, 8).translate((i / n - 0.5) * lamp.length, sag(i / n) - 0.03, 0)); bulb = mergeGeometries(parts); size = 0.4; break; }
      default: m.at(x, y, z, lamp.angle, () => m.box(0, 0, 0, lamp.length, 0.03, 0.015, { color: "#c9cacb", room }, 0.003, 0.4)); bulb = new BoxGeometry(lamp.length, 0.012, 0.022); size = 0.35;
        // The light is on the side it shines to.
        if (aim) { bx += aim[0] * 0.016; by += aim[1] * 0.016; bz += 0.0075 + aim[2] * 0.0125; }
    }
    const mesh = this.mesh(bulb, "#f2eee4", [x, y, bz - 0.12], room) as LampState["bulb"]; mesh.name = `lamp_${lamp.id}`; mesh.position.set(bx, bz, by); if (!(aim && small)) mesh.rotation.y = -a; this.group.add(mesh);
    const sprite = new Sprite(new SpriteMaterial({ map: halo(), blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); sprite.scale.setScalar(size); sprite.position.set(bx + (aim?.[0] ?? 0) * 0.02, bz + (aim ? aim[2] : -1) * 0.02, by + (aim?.[1] ?? 0) * 0.02); if (isLine(lamp.kind)) sprite.scale.set(lamp.length, 0.3, 1); this.group.add(sprite);
    // Outside there is often nothing for the light to fall on, so there the beam itself shows where it goes.
    let rays: LampState["rays"]; const wide = beamOf(lamp), aims: P3[] = aim ? [aim] : lamp.kind === "updown" ? [[0, 0, 1], [0, 0, -1]] : [];
    if (room < 0 && aims.length && !isLine(lamp.kind) && wide < 175) { rays = beam(aims, Math.min(wide, 90) / 2 * Math.PI / 180, 1.8); rays.position.set(x, z, y); rays.userData.air = true; rays.renderOrder = 3; rays.visible = false; this.group.add(rays); }
    this.lamps.push({ lamp, room, now: [0, 0, 0], aim: [0, 0, 0], bulb: mesh, halo: sprite, rays, moving: this.moving[this.moving.length - 1] });
    const p = isLine(lamp.kind) ? lamp.length : 0.4; this.pick("lamp", lamp.id, p, lamp.kind === "floor" ? z + 0.2 : 0.42, 0.4, x, y, lamp.kind === "floor" ? z / 2 : bz, a);
  }

  private item(item: Item) {
    if (isKnob(item.kind)) { const knob = new KnobModel(item, baseOf(item, this.floor.height) + item.h, () => this.redraw()); knob.pick.userData = { type: "item", id: item.id, knob: true } satisfies Pick; this.group.add(knob.group); this.picks.push(knob.pick); this.knobs.push(knob); return; }
    const z = baseOf(item, this.floor.height), a = item.angle * Math.PI / 180;
    const holder = new Group(), mirrored = item.flip ? -1 : 1; holder.position.set(item.x, z, item.y); holder.rotation.y = -a; const put = (object: Object3D, px: number, py: number, pz: number) => { object.position.set(px * mirrored, pz, py); holder.add(object); return object; };
    const show = ({ tv: [0.04, Math.min(item.d, 0.05) / 2 + 0.004, 0.02, item.h - 0.02], monitor: [0.03, 0.019, item.h * 0.24 + 0.015, item.h - 0.015], tablet: [0.024, item.d / 2 + 0.006, 0.012, item.h - 0.012] } as Record<string, number[]>)[item.kind];
    if (show) {
      const c = document.createElement("canvas"); c.width = 64; c.height = 36; const g = c.getContext("2d")!, r = g.createLinearGradient(0, 0, 64, 36); r.addColorStop(0, "#3a6ea8"); r.addColorStop(0.5, "#9cc4d8"); r.addColorStop(1, "#d99a62"); g.fillStyle = r; g.fillRect(0, 0, 64, 36);
      const [edge, t, low, high] = show, material = new MeshBasicMaterial({ map: new CanvasTexture(c), color: 0x000000, side: DoubleSide }); put(new Mesh(new PlaneGeometry(item.w - edge, high - low), material), 0, t, (low + high) / 2); this.screens.push({ item, material, on: false });
    }
    const waves = AirWaves.of(item); if (waves) { put(waves.mesh, 0, 0, 0); this.waves.push(waves); }
    const glows = Glow.of(item, halo()); if (glows) { for (const sprite of glows.sprites) put(sprite, sprite.position.x, sprite.position.z, sprite.position.y); this.glows.push(glows); }
    if (item.kind === "fan" || item.kind === "ceilingfan") {
      const blades = new Group(), high = item.kind === "fan", r = item.w / 2, room = this.floor.rooms.findIndex(room => !room.outdoor && inside([item.x, item.y], room.points)), at: P3 = [item.x, item.y, z + (high ? item.h - r : 0.03)];
      for (let i = 0; i < (high ? 3 : 5); i++) { const arm = new Group(), blade = this.mesh(high ? new BoxGeometry(r * 0.78, r * 0.42, 0.008).translate(r * 0.46, 0, 0) : new BoxGeometry(r - 0.1, 0.012, 0.14).translate(r / 2 + 0.05, 0, 0), high ? "#b9c4cb" : item.color, at, room); blade.rotation[high ? "y" : "x"] = 0.22; arm.add(blade); arm.rotation[high ? "z" : "y"] = i / (high ? 3 : 5) * Math.PI * 2; blades.add(arm); }
      if (high) for (const [ring, depth] of [[r, 0.07], [r, -0.03], [r * 0.55, 0.075], [0.05, 0.08]]) { const wire = this.mesh(new TorusGeometry(ring, 0.006, 5, 30), "#d5d8da", at, room); put(wire, 0, depth, item.h - r); }
      put(blades, 0, high ? 0.02 : 0, high ? item.h - r : 0.06); this.spinners.push({ item, group: blades, on: false, speed: high ? 14 : 5, axis: high ? "z" : "y" });
    }
    if (MACHINES.includes(item.kind)) this.machine(item, put, z);
    if (holder.children.length) this.group.add(holder);
    this.pick("item", item.id, item.w, Math.max(item.h, 0.1), Math.max(item.d, 0.15), item.x, item.y, z + item.h / 2, a, item.kind === "solar"); this.picks[this.picks.length - 1].userData.over = !!itemKinds[item.kind]?.over;
  }

  /** A washing machine, dryer or dishwasher: a display that lights up, and a drum with laundry that turns while it runs. */
  private machine(item: Item, put: (object: Object3D, x: number, y: number, z: number) => Object3D, z: number) {
    const { w, d, h } = item, room = this.floor.rooms.findIndex(room => !room.outdoor && inside([item.x, item.y], room.points)), canvas = document.createElement("canvas"); canvas.width = 128; canvas.height = 48;
    const texture = new CanvasTexture(canvas), screen = new MeshBasicMaterial({ map: texture, color: 0x050505 });
    // The display sits on the panel above the door; on a dishwasher on its front at the top.
    const front = item.kind === "dishwasher" ? d / 2 - 0.005 + 0.011 : d / 2 + 0.0075, high = item.kind === "dishwasher" ? h - 0.09 : h - 0.09;
    put(new Mesh(new PlaneGeometry(Math.min(0.13, w * 0.24), 0.045), screen), Math.min(w * 0.2, 0.14), front, high);
    let drum: Group | undefined;
    if (item.kind !== "dishwasher") {
      // Clothes behind the glass: a few colored pieces that tumble round.
      drum = new Group(); const at: P3 = [item.x, item.y, z + h * 0.45], colors = item.kind === "dryer" ? ["#f4f1ea", "#8fc3e6", "#f0a6b4", "#c9d6a3"] : ["#e5487a", "#3d8fd6", "#f2c447", "#f4f1ea"];
      colors.forEach((color, i) => { const a = i / colors.length * Math.PI * 2 + 0.4, r = 0.075, piece = this.mesh(new BoxGeometry(0.1, 0.055, 0.006), color, at, room); piece.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); piece.rotation.z = a + 0.9; drum!.add(piece); });
      put(drum, 0, d / 2 + 0.027, h * 0.45);
    }
    this.machines.push({ item, drum, screen, canvas, texture, shown: "", turning: false, speed: item.kind === "dryer" ? 3.2 : 4.6 });
  }

  private roofs(m: MeshBuilder) {
    const out = this.house.outside;
    // Roofs that overlap lie a hair above each other, so they do not flicker.
    this.floor.roofs.forEach((roof, index) => m.at(roof.x, roof.y, this.floor.height + index * 0.004, roof.angle, () => {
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
    }));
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
      const mesh = new Mesh(geometry, new MeshBasicMaterial({ vertexColors: true, map: texture(name), side: name === "leaves" || name === "glass" || name.endsWith("@roof") ? DoubleSide : FrontSide, ...(name === "glass" ? { transparent: true, opacity: 0.24, depthWrite: false } : {}) }));
      this.attributes.push(color); this.group.add(mesh); this.layers.push({ mesh, layer: name.split("@")[1] || "", start: at }); at += count;
    }
    this.moving.forEach((moving, i) => { position.set(moving.at, (n + i) * 3); this.base.set(moving.color, (n + i) * 3); this.rooms[n + i] = moving.room; });
    // While something is dragged the corners are not worked out.
    const all = { ...this.points, count: n }, free = new Float32Array(total).fill(1); this.free = free;
    if (m.cell > 0.3 || this.patient) free.fill(0.9, 0, n); else free.set(openness(this.walls, this.blocks, all));
    if (m.cell <= 0.3 && this.patient) this.corners = opennessJob(this.walls, this.blocks, all);
  }

  /** A copy with ordinary materials and everything open, without ground, cut tops, lamp glow or tap areas. */
  plain(): Group {
    for (const state of this.openings) { state.closed = 0; state.closed2 = 0; state.open = 0; state.show(); }
    const movingColors = new Map(this.moving.map(moving => [moving.material, moving.color]));
    const standard = (material: MeshBasicMaterial) => {
      const color = movingColors.get(material), copy = new MeshStandardMaterial({ map: material.map, side: material.side, vertexColors: material.vertexColors, transparent: material.transparent, opacity: material.opacity, roughness: 0.9, metalness: 0 });
      if (color) copy.color.setRGB(...color); else copy.color.copy(material.color);
      return copy;
    };
    const copy = (object: Object3D): Object3D | undefined => {
      if ((object as Sprite).isSprite || object.userData.air || this.picks.includes(object as Mesh)) return;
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
  private view: "cut" | "outside" | "inside" = "cut"; private lastSource?: Source;
  show(view: "cut" | "outside" | "inside") { this.view = view; /* From the outside only what is in the garden. */ for (const knob of this.knobs) knob.group.visible = view !== "outside" || !this.indoors(knob.item.x, knob.item.y); for (const haze of this.hazes) haze.group.visible = view === "cut" && !!this.lastSource && this.lastSource.quality(haze.room) > 0; for (const { mesh, layer } of this.layers) mesh.visible = !layer || (layer === "cut" ? view === "cut" : view !== "cut"); }

  /** Take over the states of the devices. The first time at once, later with a short movement. */
  aim(source: Source) {
    this.lastSource = source;
    for (const state of this.lamps) { const { level, color } = source.light(state.lamp); state.aim = color.map(v => v * level) as Rgb; }
    for (const state of this.openings) { state.closedAim = source.cover(state.placed.opening, 0); state.closed2Aim = source.cover(state.placed.opening, 1); state.openAim = source.open(state.placed.opening); }
    for (const thing of [...this.screens, ...this.spinners]) thing.on = source.on(thing.item);
    for (const knob of this.knobs) knob.set(source.knob(knob.item));
    for (const waves of this.waves) waves.set(source.air(waves.item));
    for (const glows of this.glows) glows.set(source.on(glows.item));
    for (const machine of this.machines) this.display(machine, source.machine(machine.item));
    for (const haze of this.hazes) { const level = source.quality(haze.room); haze.group.visible = level > 0 && this.view === "cut"; haze.material.color.set(level > 1 ? 0xe5484d : 0xe0932f); haze.material.opacity = level > 1 ? 0.11 : 0.08; }
    this.sunNow = source.sun(); this.skyNow = source.weather?.() ?? CLEAR;
    if (!this.started) { this.started = true; for (const s of this.lamps) s.now = [...s.aim]; for (const s of this.openings) { s.closed = s.closedAim; s.closed2 = s.closed2Aim; s.open = s.openAim; s.show(); } this.compose(true); }
  }

  /** Air, flames and fans. They only need a new picture, not new light. Returns whether something moves. */
  stir(seconds: number, still: boolean): boolean {
    let busy = false; for (const knob of this.knobs) busy = knob.stir(seconds, still) || busy;
    for (const thing of [...this.waves, ...this.glows]) busy = thing.step(seconds, still) || busy;
    if (!still) for (const machine of this.machines) if (machine.turning && machine.drum) { machine.drum.rotation.z = (machine.drum.rotation.z - seconds * machine.speed) % (Math.PI * 2); busy = true; }
    if (!still) for (const { group, on, speed, axis } of this.spinners) if (on) { group.rotation[axis] = (group.rotation[axis] + seconds * speed) % (Math.PI * 2); busy = true; }
    return busy;
  }
  /** What the display of a machine says: the time left while it runs, End when it is done. */
  private display(machine: FloorModel["machines"][number], now: Machine) {
    const lit = now.stage !== "off", text = now.stage === "run" || now.stage === "pause" || now.stage === "wait" ? now.left !== undefined ? `${Math.floor(now.left / 60)}:${String(Math.round(now.left % 60)).padStart(2, "0")}` : now.stage === "pause" ? "II" : "- -" : now.stage === "done" ? "End" : now.stage === "error" ? "Err" : lit ? "- -" : "";
    machine.turning = now.stage === "run";
    machine.screen.color.setScalar(lit ? 1 : 0.02);
    if (text === machine.shown) return; machine.shown = text;
    const g = machine.canvas.getContext("2d")!; g.fillStyle = "#0d0f12"; g.fillRect(0, 0, 128, 48);
    if (lit) { g.fillStyle = now.stage === "error" ? "#ff5a4f" : now.stage === "done" ? "#7ee08a" : "#ffb547"; g.font = "bold 34px ui-monospace, Menlo, Consolas, monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 64, 26); if (now.stage === "run") { g.fillRect(8, 40, Math.max(4, 112 * (now.progress ?? 0) / 100), 4); } }
    machine.texture.needsUpdate = true;
  }
  /** Move everything a bit closer to its state. Returns whether there is more to come. */
  step(seconds: number, still = false): boolean {
    let busy = false, lit = false, moved = false; for (const knob of this.knobs) busy = knob.step(seconds, still) || busy;
    for (const state of this.lamps) for (let c = 0; c < 3; c++) { const gap = state.aim[c] - state.now[c]; if (gap) { lit = true; if (Math.abs(gap) < 0.01) state.now[c] = state.aim[c]; else { state.now[c] += gap * Math.min(seconds * 9, 1); busy = true; } } }
    for (const state of this.openings) for (const [now, aim, speed] of [["closed", "closedAim", 0.45], ["closed2", "closed2Aim", 0.45], ["open", "openAim", 1.6]] as const) { const gap = state[aim] - state[now]; if (gap) { state[now] = Math.abs(gap) <= speed * seconds ? state[aim] : state[now] + Math.sign(gap) * speed * seconds; moved = true; state.show(); if (state[now] !== state[aim]) busy = true; } }
    if (moved) this.stale = true;
    const done = this.stale && !this.openings.some(s => s.closed !== s.closedAim || s.closed2 !== s.closed2Aim || s.open !== s.openAim);
    if (done) { for (const lamp of this.lamps) { lamp.old = true; lamp.job = undefined; } this.stale = false; }
    // The sun through a moving shutter: a few times per second is enough, and always at the end.
    if (moved && performance.now() - this.sunAt > 90 || done) { this.sunKey = ""; this.sunOld = true; this.sunAt = performance.now(); }
    if (lit || moved || done || this.sunKey !== this.keyOfSun()) this.compose(done);
    return busy;
  }
  /** Whether there is light to work out: of the sun, or of lamps that are on. */
  get dark() { return this.started && (!!this.corners || !!this.sunJob || this.lamps.some(state => this.waits(state))); }
  private waits(state: LampState) { return (!state.reach || !!state.old) && state.now.some(v => v > 0.002); }
  private shineOf(state: LampState) { return reachJob(sources(state.lamp, this.floor.height, state.room >= 0), this.walls, this.blocks, this.points); }
  /** Work on the light for some milliseconds. Shows it a few times per second and when it is complete. */
  work(milliseconds: number): boolean {
    const until = performance.now() + milliseconds; let fresh = this.fresh;
    while (this.dark && performance.now() < until) {
      const left = until - performance.now();
      if (this.corners) { if (this.corners(left)) { this.free.set(this.corners.out); this.corners = undefined; fresh = true; } }
      else if (this.sunJob) { const sun = this.sunJob(left); if (sun) { this.sun = sun; this.sunJob = undefined; this.sunDirection = this.jobDirection; fresh = true; } }
      else { const state = this.lamps.find(state => this.waits(state))!; const result = (state.job ??= this.shineOf(state))(left); if (result) { state.reach = result; state.old = false; state.job = undefined; fresh = true; } }
    }
    if (fresh && (!this.dark || performance.now() - this.shownAt > 500)) { this.compose(false); fresh = false; this.shownAt = performance.now(); this.fresh = false; return true; }
    this.fresh = fresh; return false;
  }
  private corners?: ReturnType<typeof opennessJob>; private fresh = false; private shownAt = 0;
  private keyOfSun() { return `${Math.round(this.sunNow.elevation)}/${Math.round(this.sunNow.azimuth / 2)}/${Math.round(sunThrough(this.skyNow) * 20)}/${Math.round(daylight(this.skyNow) * 20)}/${Math.round(this.skyNow.snow * 10)}`; }

  /** How much light the windows of a room let in, compared with its size. */
  private windows() {
    const open = new Float32Array(this.floor.rooms.length);
    for (const { placed: p, closed, closed2, open: door } of this.openings) {
      const o = p.opening; if (!p.run.exterior || isDoor(o.kind) && o.kind !== "frontdoor" && door < 0.4) continue;
      const list = covers(o), free = o.kind === "garage" ? door : o.kind === "frontdoor" ? Math.max(door, 0.3) : (list[0] ? coverLight(list[0].kind, closed) : 1) * (list[1] ? coverLight(list[1].kind, closed2) : 1), i = this.floor.rooms.findIndex(room => !room.outdoor && inside([p.x - p.run.out[0] * 0.3, p.y - p.run.out[1] * 0.3], room.points));
      if (i >= 0) open[i] += (p.to - p.from) * o.height * free;
    }
    // A bit of daylight goes on to the next room through open doors.
    const own = this.floor.rooms.map((room, i) => Math.min(1, open[i] / Math.max(Math.abs(area(room.points)) * 0.12, 0.5)));
    for (const { placed: p, open: door } of this.openings) { if (p.run.exterior || door < 0.4) continue; const at = [0.3, -0.3].map(t => this.floor.rooms.findIndex(room => !room.outdoor && inside([p.x + p.run.out[0] * t, p.y + p.run.out[1] * t], room.points))); if (at.includes(-1)) continue; const share = Math.min(0.7, (p.to - p.from) * 0.4), [a, b] = [own[at[0]], own[at[1]]]; own[at[0]] = Math.max(a, b * share); own[at[1]] = Math.max(b, a * share); }
    return own;
  }

  private compose(fresh: boolean) {
    void fresh;
    const { light, base, color, points, rooms, free } = this, outside = sky(this.sunNow.elevation).map(v => 0.07 + v * 0.95 * daylight(this.skyNow)) as Rgb, own = this.windows(), n = points.count, normal = points.normal;
    const ambient = this.floor.rooms.map((_, i) => sky(this.sunNow.elevation, own[i]).slice() as Rgb);
    for (const state of this.lamps) {
      const on = state.now.some(v => v > 0.002); if (!on) continue;
      if (!this.patient && this.waits(state)) { state.reach = this.shineOf(state)(Infinity); state.old = false; }
      if (state.room >= 0) { const shape = this.floor.rooms[state.room].points, size = Math.abs(area(shape)), around = shape.reduce((sum, p, i) => sum + Math.hypot(shape[(i + 1) % shape.length][0] - p[0], shape[(i + 1) % shape.length][1] - p[1]), 0), back = bounce(state.lamp.lumen, size * 2 + around * this.floor.height); for (let c = 0; c < 3; c++) ambient[state.room][c] += back * state.now[c] * 1.6; }
    }
    for (const { item, on } of this.screens) if (on) { const r = this.floor.rooms.findIndex(room => !room.outdoor && inside([item.x, item.y], room.points)); if (r >= 0) { ambient[r][0] += 0.015; ambient[r][1] += 0.022; ambient[r][2] += 0.035; } }
    for (let i = 0, k = 0; i < n; i++, k += 3) {
      const from = rooms[i] === -2 ? EVEN : rooms[i] < 0 ? outside : ambient[rooms[i]], side = 0.86 + 0.1 * normal[k + 2] + 0.05 * normal[k] - 0.03 * normal[k + 1], f = free[i] * side;
      light[k] = from[0] * f; light[k + 1] = from[1] * f; light[k + 2] = from[2] * f;
    }
    for (const { reach: r, now } of this.lamps) if (r && now.some(v => v > 0.002)) for (let j = 0; j < r.index.length; j++) { const k = r.index[j] * 3, v = r.value[j]; light[k] += v * now[0]; light[k + 1] += v * now[1]; light[k + 2] += v * now[2]; }
    const key = this.keyOfSun(), direction = key.split("/").slice(0, 2).join("/"); this.sunKey = key;
    if (this.sunDirection !== direction || !this.sun || this.sunOld) {
      const up = this.sunNow.elevation * Math.PI / 180, a = (this.sunNow.azimuth - this.house.north) * Math.PI / 180;
      // While a part is being worked out the sun stays where it was; with moving shutters it starts again after that.
      if (!this.sunJob) { this.sunJob = sunJob([Math.sin(a) * Math.cos(up), -Math.cos(a) * Math.cos(up), Math.sin(up)], this.walls, this.blocks, points, this.floor.height, this.indoors); this.jobDirection = direction; this.sunOld = false; }
      if (!this.patient) { this.sun = this.sunJob(Infinity); this.sunJob = undefined; this.sunDirection = direction; }
    }
    const through = sunThrough(this.skyNow), s = sunColor(this.sunNow.elevation).map(v => v * through) as Rgb; if (s[0] > 0.003) if (this.sun) for (let j = 0; j < this.sun.index.length; j++) { const k = this.sun.index[j] * 3, v = this.sun.value[j]; light[k] += v * s[0]; light[k + 1] += v * s[1]; light[k + 2] += v * s[2]; }
    for (let k = 0; k < n * 3; k++) color[k] = base[k] * light[k];
    // Snow stays on what faces up outside: the ground, the garden and the roof.
    const cover = this.skyNow.snow > 0.25 ? Math.min(this.skyNow.snow * 1.15, 0.92) : 0;
    if (cover) for (let i = 0, k = 0; i < n; i++, k += 3) { const r = rooms[i], up = normal[k + 2]; if (up < 0.55 || (r >= 0 && !this.floor.rooms[r]?.outdoor) || r === -2) continue; const a = cover * Math.min((up - 0.55) / 0.3, 1); for (let c = 0; c < 3; c++) color[k + c] = color[k + c] * (1 - a) + 0.93 * light[k + c] * a; }
    for (const attribute of this.attributes) attribute.needsUpdate = true;
    this.moving.forEach((moving, i) => { const k = (this.staticCount + i) * 3; moving.material.color.setRGB(color[k] * 1.15, color[k + 1] * 1.15, color[k + 2] * 1.15); });
    for (const { now, bulb, halo: h, lamp, rays } of this.lamps) { const level = Math.max(...now); if (level > 0.004) { const v = 0.55 + 0.75 * Math.min(level, 1), top = Math.max(...now); bulb.material.color.setRGB(now[0] / top * v, now[1] / top * v, now[2] / top * v); h.material.color.setRGB(now[0] / top, now[1] / top, now[2] / top); } h.material.opacity = Math.min(level, 1) * (isLine(lamp.kind) ? 0.25 : 0.5); h.visible = level > 0.004; if (rays) { rays.material.uniforms.color.value.copy(h.material.color); rays.material.uniforms.strength.value = Math.min(level, 1) * 0.5; rays.visible = level > 0.004; } }
    for (const { color: shown, own, bulbs, step } of this.shades) {
      const mesh = shown.array as Float32Array, rows = 49, wide = mesh.length / 3 / rows, high = bulbs[0].lamp.z + bulbs[bulbs.length - 1].lamp.z, room = [own.color.r, own.color.g, own.color.b], tall = bulbs[0].lamp.z - bulbs[bulbs.length - 1].lamp.z + step;
      for (let row = 0; row < rows; row++) {
        const z = high / 2 + tall / 2 - row / (rows - 1) * tall, sum = room.map(v => Math.min(v * 0.5, 0.3));
        for (const { lamp, now } of bulbs) { const top = Math.max(...now); if (top < 0.004) continue; const far = (z - lamp.z) / Math.max(step, 0.16), v = Math.min(top, 1) * (0.07 + 0.62 * Math.exp(-far * far * 3.2)); for (let c = 0; c < 3; c++) sum[c] += now[c] / top * v; }
        for (let i = 0; i < wide; i++) for (let c = 0; c < 3; c++) mesh[(row * wide + i) * 3 + c] = sum[c];
      }
      shown.needsUpdate = true;
    }
    for (const { material, on } of this.screens) material.color.setScalar(on ? 0.95 : 0.012);
  }

  /** For tests: the light on a place on the floor. */
  lightOn(x: number, y: number, z = 0) { let best = 0, gap = Infinity; for (let i = 0, k = 0; i < this.staticCount; i++, k += 3) { const p = this.points.position, d = Math.hypot(p[k] - x, p[k + 1] - y, p[k + 2] - z); if (d < gap) { gap = d; best = k; } } return [this.light[best], this.light[best + 1], this.light[best + 2]]; }
  get size() { return this.staticCount; }
  dispose() { for (const knob of this.knobs) knob.dispose(); this.group.traverse(object => { const mesh = object as Mesh; mesh.geometry?.dispose?.(); for (const material of [mesh.material].flat() as (MeshBasicMaterial | undefined)[]) if (material) { if (material.map && (material.map as Texture & { isCanvasTexture?: boolean }).isCanvasTexture && !this.layers.some(l => l.mesh === mesh) && material.map !== glow) material.map.dispose(); material.dispose(); } }); this.group.removeFromParent(); }
}
const shadeOf = (hex: string) => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * 1.9 + 20)).toString(16).padStart(2, "0")).join("");
