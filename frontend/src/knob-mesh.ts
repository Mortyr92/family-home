// A button that floats in the house: a real shape that turns along with you, goes in when you press it, lights up with its
// device and has a ring for how bright a lamp is or how far a shutter is closed.
import { BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, Group, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3, type PerspectiveCamera, type Texture } from "three";
import type { Item } from "./house";
import type { Knob } from "./knob";
import { iconPath } from "./knob-icons";

type Line = [number, number][];
/** How square it is: 2 is round. */
const corner = (kind: string) => kind === "tile" ? 5 : 2;
// The outline from the edge to the middle, as [radius, height], for a button of one meter wide.
const PLATE: Line = [[0.44, 0], [0.485, 0.012], [0.5, 0.04], [0.5, 0.105], [0.492, 0.135], [0.472, 0.158], [0.445, 0.168], [0.415, 0.168], [0.392, 0.16], [0.378, 0.146], [0.37, 0.14], [0, 0.134]];
const COLLAR: Line = [[0.47, 0], [0.5, 0.015], [0.5, 0.06], [0.488, 0.085], [0.462, 0.098], [0.4, 0.1], [0.385, 0.092], [0.38, 0.05]];
const CAP: Line = [[0.35, 0.03], [0.35, 0.2], [0.343, 0.232], [0.322, 0.256], [0.285, 0.272], [0.2, 0.284], [0.1, 0.29], [0, 0.292]];

const shapes = new Map<string, BufferGeometry>();
/** An outline turned around its middle. The shapes are shared by all buttons, so they stay. */
function turned(name: string, line: Line, power: number): BufferGeometry {
  let shape = shapes.get(name); if (shape) return shape;
  const turns = power > 2 ? 72 : 48, position: number[] = [], index: number[] = [];
  for (const [r, z] of line) for (let i = 0; i < turns; i++) { const a = i / turns * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** power + Math.abs(s) ** power) ** (-1 / power) * r; position.push(c * k, s * k, z); }
  for (let j = 0; j + 1 < line.length; j++) for (let i = 0; i < turns; i++) { const a = j * turns + i, b = j * turns + (i + 1) % turns; index.push(a, b, a + turns, b, b + turns, a + turns); }
  shape = new BufferGeometry(); shape.setAttribute("position", new BufferAttribute(new Float32Array(position), 3)); shape.setIndex(index); shape.computeVertexNormals();
  shapes.set(name, shape); return shape;
}

// Seen from above a button is never hidden by a wall or a cupboard: it is moved to the front half of the depth.
const FRONT = "uniform float front; void forward() { if (front > .5) gl_Position.z = (gl_Position.z + gl_Position.w) * .5 - gl_Position.w; }";
const BODY_VERTEX = `${FRONT} varying vec3 n; varying float r; void main() { n = normalMatrix * normal; r = length(position.xy); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); forward(); }`;
const BODY_FRAGMENT = `uniform vec3 tint; uniform float on; uniform float over; uniform float gone; uniform float kind; varying vec3 n; varying float r;
void main() { vec3 m = normalize(n), l = normalize(vec3(-.42, .72, .62)); float d = max(dot(m, l), 0.), s = pow(max(dot(m, normalize(l + vec3(0., 0., 1.))), 0.), 46.);
 vec3 dark = vec3(.105, .122, .165), face = mix(dark, tint, on), edge = mix(vec3(.235, .26, .325), tint * .62 + .12, on * .8);
 vec3 c = kind < .5 ? mix(face, edge, smoothstep(.365, .385, r)) : kind < 1.5 ? vec3(.62, .645, .69) : mix(tint * .42 + vec3(.03), tint, on);
 c = mix(c, vec3(.3, .31, .34), gone * .75); c += over * .07; float lit = kind < 1.5 && r < .37 ? on * .5 : kind > 1.5 ? on * .35 : 0.;
 c *= mix(.42 + .74 * d, 1.02, lit); c += s * (kind < .5 ? .34 : .5) * (1. - gone * .6); c += pow(1. - max(m.z, 0.), 3.) * .16;
 gl_FragColor = vec4(c, 1.); }`;
const FLAT_VERTEX = `${FRONT} varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); forward(); }`;
const RING_FRAGMENT = `uniform vec3 tint; uniform float on; uniform float level; uniform float power; uniform float radius; uniform float spin; uniform float wave; uniform float chosen; uniform float over; uniform float gone; uniform float soft; varying vec2 p;
float band(float r, float at, float half_) { return smoothstep(half_ + soft, half_, abs(r - at)); }
void main() { float r = pow(pow(abs(p.x), power) + pow(abs(p.y), power), 1. / power), a = atan(p.x, p.y) / 6.2831853; a = a < 0. ? a + 1. : a;
 vec3 c = vec3(1.); float o = band(r, radius, .013) * .2 * (1. - gone);
 float full = band(r, radius, .018) * (level >= .999 ? 1. : smoothstep(level + .004, level - .004, a)) * step(.004, level); vec3 bright = min(tint * 1.15 + .22, vec3(1.)); c = mix(c, bright, full); o = max(o, full * .96);
 if (spin >= 0.) { float run = pow(fract(a - spin), 3.) * band(r, radius, .02); c = mix(c, vec3(1.), run); o = max(o, run); }
 if (r > .5) { float g = exp(-(r - .5) * 11.) * on * .5 * smoothstep(.95, .7, r); c = mix(c, tint, step(o, g)); o = max(o, g); }
 if (wave > 0.) { float w = band(r, .5 + wave * .36, .012 + .03 * (1. - wave)) * (1. - wave) * .9; c = mix(c, bright, step(o, w)); o = max(o, w); }
 if (chosen > .5) { float w = band(r, .58, .022); c = mix(c, vec3(1., .54, .24), w); o = max(o, w); }
 if (o < .004) discard; gl_FragColor = vec4(c, o); }`;
const ICON_VERTEX = `${FRONT} varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); forward(); }`;
const ICON_FRAGMENT = "uniform sampler2D map; uniform vec3 color; uniform float strength; varying vec2 u; void main() { float a = texture2D(map, u).a * strength; if (a < .01) discard; gl_FragColor = vec4(color, a); }";

/** The colors here are those of the screen: nothing in the house shines on a button, so it reads the same day and night. */
const screen = (hex: string) => new Color().setHex(parseInt(hex.slice(1), 16), "srgb-linear");
const ring = new PlaneGeometry(1.9, 1.9), ball = new SphereGeometry(0.56, 12, 8), sign = new PlaneGeometry(1, 1), blob = new CircleGeometry(0.5, 24);
let shade: Texture | undefined;
function shadow() {
  if (!shade) { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d")!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(0,0,0,.75)"); r.addColorStop(0.45, "rgba(0,0,0,.36)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); shade = new CanvasTexture(c); }
  return shade;
}

export class KnobModel {
  group = new Group();
  pick: Mesh;
  /** Half its width on the screen, for its name and for the keyboard. */
  radius = 24;
  private turn = new Group(); private push: Group;
  private body: ShaderMaterial; private cap?: ShaderMaterial; private ring: ShaderMaterial; private icon: ShaderMaterial; private ground: Mesh<BufferGeometry, MeshBasicMaterial>;
  private canvas = document.createElement("canvas"); private picture = new CanvasTexture(this.canvas); private shown = "";
  private aim: Knob = { on: false, gone: false, moving: false, icon: "" }; private fresh = true;
  private held = false; private pressed = 0; private hover = 0; private over = false; private gone = 0; private closed = false;
  private front = { value: 0 }; private tint: { value: Color };

  /** `changed` is called when an icon arrives later. */
  constructor(readonly item: Item, private high: number, private changed: () => void = () => {}) {
    const kind = item.kind, power = corner(kind), buzzer = kind === "buzzer"; this.tint = { value: screen(item.color) };
    const body = (kind: number) => new ShaderMaterial({ vertexShader: BODY_VERTEX, fragmentShader: BODY_FRAGMENT, uniforms: { front: this.front, tint: this.tint, on: { value: 0 }, over: { value: 0 }, gone: { value: 0 }, kind: { value: kind } } });
    this.canvas.width = this.canvas.height = 128; this.picture.anisotropy = 4;
    this.body = body(buzzer ? 1 : 0); this.push = buzzer ? new Group() : this.turn;
    this.turn.add(new Mesh(buzzer ? turned("collar", COLLAR, 2) : turned(kind === "tile" ? "tile" : "plate", PLATE, power), this.body));
    if (buzzer) { this.cap = body(2); this.push.add(new Mesh(turned("cap", CAP, 2), this.cap)); this.turn.add(this.push); }
    this.ring = new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: FLAT_VERTEX, fragmentShader: RING_FRAGMENT, uniforms: { front: this.front, tint: this.tint, on: { value: 0 }, level: { value: 0 }, power: { value: power }, radius: { value: 0.43 }, spin: { value: -1 }, wave: { value: 0 }, chosen: { value: 0 }, over: { value: 0 }, gone: { value: 0 }, soft: { value: 0.012 } } });
    const around = new Mesh(ring, this.ring); around.position.z = buzzer ? 0.106 : 0.175; around.renderOrder = 7; this.turn.add(around);
    this.icon = new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: ICON_VERTEX, fragmentShader: ICON_FRAGMENT, uniforms: { front: this.front, map: { value: this.picture }, color: { value: new Color(1, 1, 1) }, strength: { value: 0.9 } } });
    const picture = new Mesh(sign, this.icon); picture.scale.setScalar(buzzer ? 0.4 : 0.5); picture.position.z = buzzer ? 0.302 : 0.15; picture.renderOrder = 8; this.push.add(picture);
    this.pick = new Mesh(ball, new MeshBasicMaterial({ visible: false })); this.pick.position.z = 0.1; this.turn.add(this.pick);
    // A soft shadow on the floor says where it is.
    this.ground = new Mesh(blob, new MeshBasicMaterial({ map: shadow(), transparent: true, depthWrite: false, opacity: 0.5 })); this.ground.rotation.x = -Math.PI / 2; this.ground.position.y = 0.035 - high; this.ground.scale.setScalar(item.w * 1.25); this.ground.renderOrder = 2;
    this.group.add(this.turn, this.ground); this.group.position.set(item.x, high, item.y); this.group.userData.air = true; this.group.name = `button_${item.id}`;
  }

  set(now: Knob) { this.aim = now; if (now.icon !== this.shown) { this.shown = now.icon; this.draw(now.icon); } if (this.fresh) { this.fresh = false; this.apply(1); } }
  private draw(name: string) {
    const path = iconPath(name), paint = (shape?: string) => { if (this.closed || this.shown !== name) return; const g = this.canvas.getContext("2d")!; g.clearRect(0, 0, 128, 128); g.save(); g.scale(128 / 24, 128 / 24); g.fillStyle = "#fff"; g.fill(new Path2D(shape || iconPath("mdi:gesture-tap-button") as string)); g.restore(); this.picture.needsUpdate = true; };
    if (typeof path === "string") paint(path); else void path.then(shape => { paint(shape); this.changed(); });
  }
  /** Goes in as long as a finger is on it. */
  hold(on: boolean) { this.held = on; }
  /** A wave goes out from it: it did something. */
  pulse() { this.pressed = Math.max(this.pressed, 0.85); this.ring.uniforms.wave.value = 0.001; }
  point(on: boolean) { const changed = this.over !== on; this.over = on; return changed; }
  choose(on: boolean) { this.ring.uniforms.chosen.value = on ? 1 : 0; }

  private apply(k: number): boolean {
    const { on, gone, level, moving } = this.aim, r = this.ring.uniforms, near = (now: number, aim: number, k: number) => Math.abs(aim - now) < 0.004 ? aim : now + (aim - now) * k;
    const lit = near(this.body.uniforms.on.value, on && !gone ? 1 : 0, k), full = near(r.level.value, gone ? 0 : level ?? (on ? 1 : 0), k); this.gone = near(this.gone, gone ? 1 : 0, k); this.hover = near(this.hover, this.over ? 1 : 0, Math.min(k * 1.6, 1)); this.pressed = near(this.pressed, this.held ? 1 : 0, Math.min(k * (this.held ? 2.4 : 1.1), 1));
    const busy = lit !== this.body.uniforms.on.value || full !== r.level.value || this.pressed !== (this.held ? 1 : 0) || this.hover !== (this.over ? 1 : 0) || this.gone !== (gone ? 1 : 0);
    for (const u of [this.body.uniforms, this.cap?.uniforms, r]) if (u) { u.on.value = lit; u.over.value = this.hover; u.gone.value = this.gone; }
    r.level.value = full; if (!moving) r.spin.value = -1;
    // Dark on a button that is lit, light on one that is not.
    const t = this.tint.value, dark = this.cap || lit > 0.5 ? lit : 0; (this.icon.uniforms.color.value as Color).setRGB(...([t.r, t.g, t.b].map(v => 0.94 * (1 - dark) + v * 0.16 * dark) as [number, number, number])); this.icon.uniforms.strength.value = 0.92 - this.gone * 0.5;
    if (this.cap) this.push.position.z = -0.13 * this.pressed;
    return busy;
  }
  /** A bit closer to how it should be. Returns whether there is more to come. */
  step(seconds: number, still: boolean): boolean {
    let busy = this.apply(still ? 1 : Math.min(seconds * 11, 1)); const r = this.ring.uniforms;
    if (r.wave.value > 0) { r.wave.value += seconds * 1.9; if (r.wave.value >= 1 || still) r.wave.value = 0; else busy = true; }
    return busy;
  }
  /** The ring runs round while a shutter moves. */
  stir(seconds: number, still: boolean): boolean { if (!this.aim.moving || still) return false; const s = this.ring.uniforms.spin; s.value = (Math.max(s.value, 0) + seconds * 0.7) % 1; return true; }

  /** Turn it to the camera, and keep it large enough for a finger. */
  face(camera: PerspectiveCamera, height: number, view: "cut" | "outside" | "inside", level: number) {
    const above = view === "cut", at = new Vector3(this.item.x, this.high + level, this.item.y), back = new Vector3(0, 0, 1).applyQuaternion(camera.quaternion), depth = Math.max(at.clone().sub(camera.position).dot(back) * -1, 0.3), w = Math.max(this.item.w, 0.2);
    const wide = w * height / (2 * Math.tan(camera.fov / 2 * Math.PI / 180) * depth), least = 22 + 52 * w, k = above ? wide < least ? least / wide : wide > 150 ? 150 / wide : 1 : Math.min(Math.max(least / wide, 1), 1.5), size = w * k * (1 + this.hover * 0.06 - (this.cap ? 0 : this.pressed * 0.08));
    // Not quite straight at you: then you see that it has a side.
    const n = new Vector3(0, 1, 0).lerp(back, above ? 0.72 : 0.96).normalize(), up = new Vector3(0, 1, 0).applyQuaternion(camera.quaternion), y = up.addScaledVector(n, -up.dot(n)).normalize(), x = new Vector3().crossVectors(y, n);
    this.turn.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(x, y, n)); this.turn.scale.setScalar(size); if (!this.cap) this.turn.position.copy(n).multiplyScalar(-0.07 * w * this.pressed);
    this.ground.scale.setScalar(w * Math.min(k, 1.6) * 1.25); this.front.value = above ? 1 : 0; this.radius = wide * k / 2; this.ring.uniforms.soft.value = Math.min(Math.max(1.3 / (wide * k), 0.006), 0.03);
  }
  dispose() { this.closed = true; this.picture.dispose(); }
}
