import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, Group, LineBasicMaterial, LineSegments, Points, PointsMaterial } from "three";
import { drift, type Sky } from "./weather";

type Box = { x0: number; x1: number; z0: number; z1: number };
const TOP = 16;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Rain, snow and lightning around the house. Drops never fall inside the house, so they are not seen through the ceiling. */
export class WeatherFx {
  group = new Group();
  private rain: LineSegments<BufferGeometry, LineBasicMaterial>;
  private snow: Points<BufferGeometry, PointsMaterial>;
  private bolt: LineSegments<BufferGeometry, LineBasicMaterial>;
  private drops: Float32Array; private flakes: Float32Array; private seeds: Float32Array;
  private box: Box = { x0: -10, x1: 10, z0: -10, z1: 10 };
  private indoors: (x: number, z: number) => boolean = () => false;
  private sky?: Sky; private north = 0; private wind: [number, number] = [0, 0];
  private next = 3; private flashLeft = 0; private time = 0;
  /** How bright the flash of lightning is now: 0 to 1. */
  flash = 0;

  constructor(private maxDrops = 2600, private maxFlakes = 1800) {
    this.drops = new Float32Array(maxDrops * 6); this.flakes = new Float32Array(maxFlakes * 3); this.seeds = new Float32Array(maxFlakes);
    const rainGeometry = new BufferGeometry(); rainGeometry.setAttribute("position", new BufferAttribute(this.drops, 3));
    this.rain = new LineSegments(rainGeometry, new LineBasicMaterial({ color: 0xc8d4e2, transparent: true, opacity: 0.5, depthWrite: false, fog: true }));
    const snowGeometry = new BufferGeometry(); snowGeometry.setAttribute("position", new BufferAttribute(this.flakes, 3));
    this.snow = new Points(snowGeometry, new PointsMaterial({ color: 0xffffff, size: 0.09, map: flake(), transparent: true, depthWrite: false, alphaTest: 0.02, fog: true }));
    const boltGeometry = new BufferGeometry(); boltGeometry.setAttribute("position", new BufferAttribute(new Float32Array(60 * 3), 3));
    this.bolt = new LineSegments(boltGeometry, new LineBasicMaterial({ color: 0xeef3ff, transparent: true, opacity: 1, blending: AdditiveBlending, depthWrite: false, fog: false }));
    for (const thing of [this.rain, this.snow, this.bolt]) { thing.frustumCulled = false; thing.visible = false; thing.renderOrder = 5; this.group.add(thing); }
  }

  /** The ground around the house where it rains: a margin around the plan, without the rooms inside. */
  place(box: Box, indoors: (x: number, z: number) => boolean, north: number) { this.box = box; this.indoors = indoors; this.north = north; this.fill(); }
  /** The weather now. Returns whether something moves, so the picture has to be drawn again. */
  set(sky: Sky, night: number) {
    const before = this.sky; this.sky = sky; this.wind = drift(sky, this.north);
    if (!before || before.rain !== sky.rain || before.snow !== sky.snow) this.fill();
    this.rain.material.color.set(new Color(0xc8d4e2).multiplyScalar(1 - night * 0.6)); this.rain.material.opacity = 0.32 + sky.rain * 0.3;
    this.snow.material.size = sky.hail ? 0.08 : 0.17; this.snow.material.color.set(new Color(0xffffff).multiplyScalar(1 - night * 0.45));
    if (!sky.storm) { this.flash = 0; this.bolt.visible = false; }
  }
  get moving() { const s = this.sky; return !!s && (s.rain > 0 || s.snow > 0 || s.storm); }

  private spot(): [number, number] {
    for (let tries = 0; tries < 12; tries++) { const x = rand(this.box.x0, this.box.x1), z = rand(this.box.z0, this.box.z1); if (!this.indoors(x, z)) return [x, z]; }
    return [this.box.x0, rand(this.box.z0, this.box.z1)];
  }
  private fill() {
    const s = this.sky, drops = Math.round((s?.rain || 0) * this.maxDrops), flakes = Math.round((s?.snow || 0) * this.maxFlakes);
    for (let i = 0; i < drops; i++) { const [x, z] = this.spot(), y = rand(0, TOP), k = i * 6; this.drops.set([x, y, z, x, y + 0.35, z], k); }
    for (let i = 0; i < flakes; i++) { const [x, z] = this.spot(), k = i * 3; this.flakes.set([x, rand(0, TOP), z], k); this.seeds[i] = Math.random() * 6.3; }
    this.rain.geometry.setDrawRange(0, drops * 2); this.snow.geometry.setDrawRange(0, flakes);
    this.rain.visible = drops > 0; this.snow.visible = flakes > 0;
    this.rain.geometry.attributes.position.needsUpdate = true; this.snow.geometry.attributes.position.needsUpdate = true;
  }

  /** Move everything on; `still` is for people who asked for less movement: then the drops stand still and there is no flash. */
  step(seconds: number, still: boolean): boolean {
    const s = this.sky; if (!s || !this.moving) return false;
    this.time += seconds; const [wx, wz] = this.wind;
    if (!still && this.rain.visible) {
      const fall = 7.5 + s.rain * 3, n = this.rain.geometry.drawRange.count / 2, d = this.drops, lean = 0.35 / fall;
      for (let i = 0; i < n; i++) {
        const k = i * 6; let y = d[k + 1] - fall * seconds, x = d[k] + wx * seconds, z = d[k + 2] + wz * seconds;
        if (y < 0 || x < this.box.x0 - 4 || x > this.box.x1 + 4 || z < this.box.z0 - 4 || z > this.box.z1 + 4) { [x, z] = this.spot(); y += TOP; if (y < 0) y = TOP; x -= wx * (TOP - y) / fall; z -= wz * (TOP - y) / fall; }
        d[k] = x; d[k + 1] = y; d[k + 2] = z; d[k + 3] = x - wx * lean; d[k + 4] = y + 0.35; d[k + 5] = z - wz * lean;
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    if (!still && this.snow.visible) {
      const fall = s.hail ? 6 : 0.9, n = this.snow.geometry.drawRange.count, f = this.flakes;
      for (let i = 0; i < n; i++) {
        const k = i * 3, sway = s.hail ? 0 : Math.sin(this.time * 1.3 + this.seeds[i]) * 0.25; let x = f[k] + (wx * 0.6 + sway) * seconds, y = f[k + 1] - fall * seconds, z = f[k + 2] + (wz * 0.6 + Math.cos(this.time + this.seeds[i]) * 0.15) * seconds;
        if (y < 0 || x < this.box.x0 - 4 || x > this.box.x1 + 4 || z < this.box.z0 - 4 || z > this.box.z1 + 4) { [x, z] = this.spot(); y = TOP; }
        f[k] = x; f[k + 1] = y; f[k + 2] = z;
      }
      this.snow.geometry.attributes.position.needsUpdate = true;
    }
    if (s.storm && !still) {
      this.next -= seconds;
      if (this.next <= 0) { this.next = rand(4, 11); this.flashLeft = 0.5; this.strike(); }
      if (this.flashLeft > 0) { this.flashLeft -= seconds; const t = 0.5 - this.flashLeft; this.flash = Math.max(0, t < 0.08 ? 1 : t < 0.14 ? 0.25 : t < 0.22 ? 0.8 : 1 - t * 2); this.bolt.visible = this.flash > 0.3; this.bolt.material.opacity = this.flash; }
      else { this.flash = 0; this.bolt.visible = false; }
    }
    return true;
  }
  /** A bolt in the distance, from the clouds down. */
  private strike() {
    const p = this.bolt.geometry.attributes.position.array as Float32Array, angle = rand(0, Math.PI * 2), far = 38, cx = (this.box.x0 + this.box.x1) / 2, cz = (this.box.z0 + this.box.z1) / 2;
    let x = cx + Math.cos(angle) * far, y = 34, z = cz + Math.sin(angle) * far, n = 0;
    while (y > 0 && n < 30) { const nx = x + rand(-1.6, 1.6), ny = y - rand(1.2, 2.4), nz = z + rand(-1.6, 1.6); p.set([x, y, z, nx, Math.max(ny, 0), nz], n * 6); x = nx; y = ny; z = nz; n++; }
    this.bolt.geometry.setDrawRange(0, n * 2); this.bolt.geometry.attributes.position.needsUpdate = true;
  }
  dispose() { for (const thing of [this.rain, this.snow, this.bolt]) { thing.geometry.dispose(); thing.material.dispose(); } this.snow.material.map?.dispose(); }
}

function flake() {
  const canvas = document.createElement("canvas"); canvas.width = canvas.height = 32; const g = canvas.getContext("2d")!;
  const glow = g.createRadialGradient(16, 16, 0, 16, 16, 16); glow.addColorStop(0, "rgba(255,255,255,1)"); glow.addColorStop(0.45, "rgba(255,255,255,.75)"); glow.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = glow; g.fillRect(0, 0, 32, 32); return new CanvasTexture(canvas);
}
