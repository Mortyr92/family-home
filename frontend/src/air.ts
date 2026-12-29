import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Mesh, NormalBlending, ShaderMaterial, Sprite, SpriteMaterial, Vector3, type Texture } from "three";
import type { Item } from "./house";
import type { Air } from "./devices";

// Small waves of air: red when it heats, blue when it cools. Every wave is a line that is always turned to the camera,
// so it can be seen from above and from inside the room. Only the time changes; the house is not lit again for it.
const COLORS: Record<Air, string> = { heat: "#ff3d2a", cool: "#2f9dff", fan: "#dbe6ee", dry: "#e8c46a" };
const STEPS = 26;
type Jet = { from: [number, number]; /** Out into the room, and up. */ way: [number, number]; bend: number; long: number; wide: number; lanes: number; only?: Air[] };
/** Where the air comes out: seen from the middle of the thing, with the front at +y. */
function jet({ kind, w, d, h }: Item): Jet | undefined {
  const lanes = (wide: number) => Math.max(3, Math.min(14, Math.round(wide / 0.11)));
  switch (kind) {
    case "airco": return { from: [d / 2, 0.02], way: [1, -0.34], bend: -0.42, long: 1.35, wide: w * 0.82, lanes: lanes(w) };
    case "aircofloor": return { from: [d / 2, h - 0.06], way: [1, 0.3], bend: -0.12, long: 1.15, wide: w * 0.8, lanes: lanes(w) };
    case "mobileairco": return { from: [d / 2, h * 0.76], way: [1, 0.14], bend: -0.05, long: 1.1, wide: w * 0.72, lanes: 5 };
    case "outdoorunit": return { from: [d / 2, h * 0.52], way: [1, 0], bend: 0.05, long: 0.8, wide: w * 0.5, lanes: 5 };
    case "fan": return { from: [0.05, h - 0.2], way: [1, 0], bend: -0.05, long: 1.2, wide: w * 0.8, lanes: 4 };
    case "radiator": case "columnradiator": case "towelrail": return { from: [d * 0.2, h], way: [0.1, 0.62], bend: 0.05, long: 1, wide: w * 0.85, lanes: lanes(w), only: ["heat"] };
    case "heater": return { from: [d / 2, h * 0.55], way: [0.7, 0.28], bend: 0.2, long: 1, wide: w * 0.8, lanes: 5, only: ["heat"] };
    default: return undefined;
  }
}

export class AirWaves {
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;
  private strength = 0; private aim?: Air; private fresh = true;
  constructor(readonly item: Item, private jet: Jet) {
    const { lanes, wide } = jet, rows = 2, along: number[] = [], lane: number[] = [], index: number[] = [];
    for (let l = 0; l < lanes; l++) for (let r = 0; r < rows; r++) {
      const start = along.length / 3, x = ((l + 0.5) / lanes - 0.5) * wide, seed = (l * 0.618 + r / rows + (l % 2) * 0.13) % 1;
      for (let i = 0; i <= STEPS; i++) for (const side of [-1, 1]) { along.push(i / STEPS, side, seed); lane.push(x, l); if (i < STEPS && side < 0) { const k = start + i * 2; index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    }
    const geometry = new BufferGeometry(); geometry.setAttribute("position", new BufferAttribute(new Float32Array(along), 3)); geometry.setAttribute("lane", new BufferAttribute(new Float32Array(lane), 2)); geometry.setIndex(index);
    const material = new ShaderMaterial({
      transparent: true, depthWrite: false, side: DoubleSide, blending: NormalBlending,
      uniforms: { time: { value: 0 }, strength: { value: 0 }, color: { value: new Color() }, from: { value: new Vector3(0, jet.from[1], jet.from[0]) }, way: { value: new Vector3(0, jet.way[1], jet.way[0]) }, bend: { value: jet.bend }, far: { value: jet.long }, spread: { value: 0.35 } },
      vertexShader: `
        attribute vec2 lane; uniform float time, bend, far, spread; uniform vec3 from, way; varying float fade; varying float edge;
        vec3 place(float t, float head) {
          float u = head - (1. - t) * .34, s = max(u, 0.) * far, wave = sin(u * 30. + lane.y * 1.7) * .034 * smoothstep(0., .12, u);
          return from + way * s + vec3(lane.x * (1. + u * spread) + wave, bend * u * u * far + wave * .8 + (fract(lane.y * .618) - .5) * .28 * u, 0.);
        }
        void main() {
          float t = position.x, head = fract(time * .42 + position.z) * 1.34, u = head - (1. - t) * .34;
          vec4 a = projectionMatrix * modelViewMatrix * vec4(place(t, head), 1.), b = projectionMatrix * modelViewMatrix * vec4(place(t + .02, head), 1.);
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 d = b.xy / b.w - a.xy / a.w; d.x *= aspect; d = length(d) > 1e-6 ? normalize(d) : vec2(1., 0.);
          float half_width = max(.013 * projectionMatrix[1][1] / a.w, .0034);
          a.xy += vec2(-d.y / aspect, d.x) * position.y * half_width * a.w * (.35 + .65 * sin(t * 3.1416));
          fade = smoothstep(0., .1, u) * (1. - smoothstep(.62, 1., u)) * smoothstep(0., .25, t) * (1. - smoothstep(.9, 1., t) * .5); edge = position.y; gl_Position = a;
        }`,
      fragmentShader: `uniform vec3 color; uniform float strength; varying float fade; varying float edge; void main() { gl_FragColor = vec4(color, fade * strength * (1. - pow(abs(edge), 4.) * .6)); if (gl_FragColor.a < .01) discard; }`,
    });
    this.mesh = new Mesh(geometry, material); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.visible = false; this.mesh.userData.air = true;
  }
  static of(item: Item) { const from = jet(item); return from && new AirWaves(item, from); }
  set(air?: Air) {
    if (air && this.jet.only && !this.jet.only.includes(air)) air = undefined;
    // The shader writes the color as it is shown, so no conversion to linear light.
    if (air) (this.mesh.material.uniforms.color.value as Color).set(COLORS[air]).convertLinearToSRGB();
    this.aim = air; if (this.fresh) { this.strength = air ? 1 : 0; this.fresh = false; }
    this.mesh.material.uniforms.strength.value = this.strength; this.mesh.visible = this.strength > 0 || !!air;
  }
  /** Returns whether the air is still moving. */
  step(seconds: number, still: boolean) {
    const u = this.mesh.material.uniforms, to = this.aim ? 1 : 0;
    this.strength = still ? to : to > this.strength ? Math.min(1, this.strength + seconds * 2) : Math.max(to, this.strength - seconds * 1.5);
    u.strength.value = this.strength; this.mesh.visible = this.strength > 0; if (!still) u.time.value += seconds;
    return this.mesh.visible && !still;
  }
}

/** Where flames and little lights are: [x, y, z, size, color]. */
const glowing: Record<string, (item: Item) => [number, number, number, number, string][]> = {
  fireplace: ({ d, h }) => [[-0.12, d / 2 - 0.05, h * 0.2, 0.42, "#ff8a2a"], [0.1, d / 2 - 0.05, h * 0.24, 0.5, "#ffa53a"], [0, d / 2 - 0.02, h * 0.15, 0.62, "#ff6a1a"]],
  woodstove: ({ d, h }) => [[0, d / 2 + 0.03, h * 0.6, 0.4, "#ff9a3a"], [0.03, d / 2 + 0.03, h * 0.54, 0.5, "#ff6a1a"]],
  firepit: ({ h }) => [[0, 0, h + 0.12, 0.7, "#ff8a2a"], [0.05, 0.04, h + 0.3, 0.45, "#ffb04a"]],
  candles: ({ h }) => [[-0.06, 0.01, h * 0.8 + 0.035, 0.13, "#ffc46a"], [0.02, -0.03, h * 0.55 + 0.035, 0.13, "#ffc46a"], [0.075, 0.025, h * 0.38 + 0.035, 0.13, "#ffc46a"]],
  christmastree: ({ w, h }) => Array.from({ length: 34 }, (_, i) => { const t = (i + 0.3) / 34, a = i * 2.4 + 1, r = w * 0.5 * (1 - t) + 0.05; return [Math.cos(a) * r, Math.sin(a) * r, h * (0.2 + t * 0.72), 0.14, "#ffd98a"]; }),
};
export class Glow {
  readonly sprites: Sprite[]; on = false; private time = 0;
  constructor(readonly item: Item, private spots: [number, number, number, number, string][], map: Texture) { this.sprites = spots.map(([x, y, z, size, color]) => { const sprite = new Sprite(new SpriteMaterial({ map, color, blending: AdditiveBlending, transparent: true, depthWrite: false })); sprite.position.set(x, z, y); sprite.scale.setScalar(size); sprite.visible = false; return sprite; }); }
  static of(item: Item, map: Texture) { const spots = glowing[item.kind]?.(item); return spots && new Glow(item, spots, map); }
  set(on: boolean) { this.on = on; for (const sprite of this.sprites) sprite.visible = on; }
  step(seconds: number, still: boolean) {
    if (!this.on || still || this.item.kind === "christmastree") return false;
    this.time += seconds; this.sprites.forEach((sprite, i) => { const [, , z, size] = this.spots[i], f = 1 + 0.13 * Math.sin(this.time * 9 + i * 2) + 0.08 * Math.sin(this.time * 17 + i * 5); sprite.scale.set(size * (2 - f), size * f, 1); sprite.position.y = z + (f - 1) * size * 0.2; });
    return true;
  }
}
