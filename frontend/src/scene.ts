import { CanvasTexture, Sprite, SpriteMaterial, BackSide, BoxGeometry, Color, ConeGeometry, EdgesGeometry, Fog, FogExp2, Group, LineBasicMaterial, LineSegments, Mesh, NeutralToneMapping, PerspectiveCamera, Plane, Raycaster, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, WebGLRenderer, type Object3D } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { aimOf, beamOf, bounds, center, inside, baseOf, isLine, type Floor, type House, type Item, type Lamp, type Placed, type Vec, placeOpenings } from "./house";
import { FloorModel, type Pick, type Source } from "./floor";
import { CLEAR, type Sky } from "./weather";
import { WeatherFx } from "./weather-fx";
import { fitDistance, tidy, towards, type Start } from "./start";

export type View = "cut" | "outside" | "inside";
export type Hit = { pick?: Pick; floor: string; point?: Vec; /** The place on the plan that is under the finger at some height. */ at?: (z: number) => Vec | undefined };

/** The picture of the house. It only draws when something changes, so a tablet on the wall stays cool. */
export class HouseScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(36, 1, 0.05, 220);
  private controls: OrbitControls;
  private models = new Map<string, FloorModel>();
  private house?: House;
  private levels = new Map<string, number>();
  private cell = 0.12;
  private active = "";
  view: View = "cut";
  private source?: Source;
  private frame = 0; private last = 0; private drawing = false;
  private dome: Mesh<SphereGeometry, ShaderMaterial>;
  private marks = new Group();
  private fx = new WeatherFx(); private sky: Sky = CLEAR;
  /** N, E, S and W on the ground around the house, so you see where the sun comes from. */
  private compass = new Group();
  /** Only in Build house, where the direction of the house is set. */
  showCompass = false;
  private eye = { yaw: 0, pitch: 0 }; private walk?: Vector3;
  private down?: { x: number; y: number; moved: boolean; id: number; grab?: Pick };
  private pointers = new Set<number>();
  private size = [1, 1];
  onTap?: (hit: Hit) => void;
  /** A finger that stays on a button. */
  onHold?: (hit: Hit) => void;
  onDraw?: () => void;
  /** Lets the configurator move something: return true to take the finger over from the camera. */
  onGrab?: (pick: Pick, floor: string) => boolean;
  onMove?: (pick: Pick, point: Vec) => void;
  onDrop?: () => void;

  /** `patient`: show the house at once and let the light follow, for the live view. */
  constructor(readonly canvas: HTMLCanvasElement, private patient = false) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.toneMapping = NeutralToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.controls = new OrbitControls(this.camera, canvas); this.controls.enableDamping = true; this.controls.dampingFactor = 0.12; this.controls.screenSpacePanning = false;
    this.controls.addEventListener("change", () => this.draw());
    this.dome = new Mesh(new SphereGeometry(110, 32, 20), new ShaderMaterial({ side: BackSide, depthWrite: false, fog: false, uniforms: { low: { value: new Color() }, high: { value: new Color() }, sun: { value: new Vector3(0, 1, 0) }, glow: { value: 0 }, cloud: { value: 0 }, grey: { value: new Color() }, stars: { value: 0 }, flash: { value: 0 } }, vertexShader: DOME_VERTEX, fragmentShader: DOME_FRAGMENT }));
    // The sky comes last: then it is only worked out where the house does not cover it.
    this.dome.renderOrder = 1;
    // A tablet can drop the picture when memory is short; it comes back by itself, but has to be drawn.
    canvas.addEventListener("webglcontextrestored", () => this.draw());
    this.scene.add(this.dome, this.marks, this.fx.group, this.compass);
    canvas.addEventListener("pointerdown", this.pointerDown); canvas.addEventListener("pointermove", this.pointerMove); canvas.addEventListener("pointerup", this.pointerUp); canvas.addEventListener("pointercancel", this.pointerUp); canvas.addEventListener("wheel", this.wheel, { passive: true });
  }

  resize(width: number, height: number) {
    if (!width || !height || (width === this.size[0] && height === this.size[1])) return;
    const first = this.size[0] === 1; this.size = [width, height];
    this.ratio = this.sharp; this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height; this.camera.updateProjectionMatrix();
    if (first) this.look(); this.draw();
  }
  /** `quick` is for while something is dragged: with larger faces, so it stays smooth. */
  setHouse(house: House, quick = false) {
    const first = !this.house; this.house = house; this.cell = quick ? 0.35 : 0.12;
    for (const model of this.models.values()) model.dispose(); this.models.clear(); this.levels.clear();
    let level = 0; for (const floor of house.floors) { this.levels.set(floor.id, level); level += floor.height + 0.28; }
    if (!house.floors.some(floor => floor.id === this.active)) this.active = house.floors[0]?.id || "";
    this.placeWeather(); this.refresh();
    // Another start position, set on any device, shows at once.
    if (first || this.startKey !== JSON.stringify(house.start)) this.look();
  }
  /** Draw one floor again after a small change; the others stay as they are. */
  updateFloor(house: House, id: string, quick = false) { if (this.view !== "cut" || !this.house) return this.setHouse(house, quick); this.house = house; this.startKey = JSON.stringify(house.start); if (!quick) this.placeWeather(); this.cell = quick ? 0.35 : 0.12; const old = this.models.get(id); this.models.delete(id); this.refresh(); old?.dispose(); }
  setFloor(id: string) { if (id === this.active) return; this.active = id; this.refresh(); this.look(); }
  get floor(): Floor | undefined { return this.house?.floors.find(floor => floor.id === this.active); }
  setView(view: View, at?: Vec) {
    this.view = view; this.refresh();
    if (view === "inside") this.enter(at); else this.look();
  }
  setStates(source: Source) {
    this.source = source; this.sky = source.weather?.() ?? CLEAR; for (const model of this.models.values()) model.aim(source);
    this.fx.set(this.sky, this.night()); this.fog(); this.paintSky(); this.draw();
  }
  /** 0 by day, 1 deep in the night. */
  private night() { const e = this.source?.sun().elevation ?? 35; return Math.min(Math.max((2 - e) / 12, 0), 1); }
  /** Rain falls around the house, not in it. */
  private placeWeather() {
    const house = this.house; if (!house) return;
    const rooms = house.floors.flatMap(floor => floor.rooms.filter(room => !room.outdoor)), all = house.floors.flatMap(floor => floor.rooms), [a, b, c, d] = bounds({ rooms: all.length ? all : [{ points: [[0, 0], [1, 1]] }] } as unknown as Floor);
    this.fx.place({ x0: a - 9, x1: c + 9, z0: b - 9, z1: d + 9 }, (x, z) => rooms.some(room => inside([x, z], room.points)), house.north || 0);
    for (const child of [...this.compass.children]) { const s = child as Sprite; s.material.map?.dispose(); s.material.dispose(); s.removeFromParent(); }
    const cx = (a + c) / 2, cz = (b + d) / 2, radius = Math.hypot(c - a, d - b) / 2 + 1.6, n = (house.north || 0) * Math.PI / 180, nl = document.documentElement.lang?.startsWith("nl") || navigator.language.startsWith("nl");
    this.compass.visible = this.showCompass && this.view !== "inside";
    (nl ? ["N", "O", "Z", "W"] : ["N", "E", "S", "W"]).forEach((letter, i) => { const angle = i * Math.PI / 2 - n, sprite = new Sprite(new SpriteMaterial({ map: letterTexture(letter, i === 0), transparent: true, depthWrite: false, fog: false })); sprite.position.set(cx + Math.sin(angle) * radius, 0.35, cz - Math.cos(angle) * radius); sprite.scale.setScalar(i === 0 ? 0.85 : 0.65); sprite.renderOrder = 6; this.compass.add(sprite); });
  }
  private fog() {
    const all = this.view !== "cut", f = this.sky.fog, wet = Math.max(this.sky.rain, this.sky.snow) * 0.5;
    if (all) this.scene.fog = new Fog(0xffffff, Math.max(26 - f * 22 - wet * 8, 3), Math.max(85 - f * 68 - wet * 25, 14));
    else this.scene.fog = f > 0.2 ? new FogExp2(0xffffff, f * 0.035) : null;
  }
  /** Where north is in the picture, in degrees: 0 is up, 90 to the right. */
  northOnScreen(): number | undefined {
    const house = this.house; if (!house) return undefined;
    const n = (house.north || 0) * Math.PI / 180, at = this.controls.target.clone(), to = at.clone().add(new Vector3(-Math.sin(n), 0, -Math.cos(n)));
    if (this.view === "inside") { at.copy(this.camera.position).add(new Vector3(0, -1.2, 0).add(this.camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(2))); to.copy(at).add(new Vector3(-Math.sin(n), 0, -Math.cos(n)).multiplyScalar(0.5)); }
    const p = at.project(this.camera), q = to.project(this.camera), dx = (q.x - p.x) * this.size[0], dy = -(q.y - p.y) * this.size[1];
    return Math.hypot(dx, dy) < 1e-6 ? 0 : Math.atan2(dx, -dy) * 180 / Math.PI;
  }

  private model(floor: Floor) {
    let model = this.models.get(floor.id);
    const level = this.view === "cut" ? 0 : this.levels.get(floor.id) || 0;
    // A floor made for the view from above has its own ground: higher up it would hide the floors below.
    if (model && !model.level !== !level) { model.dispose(); model.group.removeFromParent(); this.models.delete(floor.id); model = undefined; }
    if (!model) { model = new FloorModel(this.house!, floor, this.cell, level, this.patient, () => this.draw()); this.models.set(floor.id, model); this.scene.add(model.group); if (this.source) model.aim(this.source); }
    return model;
  }
  private refresh() {
    const all = this.view !== "cut";
    for (const floor of this.house?.floors || []) {
      const shown = all || floor.id === this.active;
      if (shown) { const model = this.model(floor); model.group.visible = true; model.group.position.y = all ? this.levels.get(floor.id) || 0 : 0; model.show(this.view); } else if (this.models.has(floor.id)) this.models.get(floor.id)!.group.visible = false;
    }
    this.dome.visible = all; this.compass.visible = this.showCompass && this.view !== "inside"; this.fog(); /* Not while something is dragged, or the house turns along. */ this.controls.enabled = this.view !== "inside" && !this.down?.grab; this.paintSky(); this.draw();
  }
  private paintSky() {
    const sun = this.source?.sun() ?? { elevation: 35, azimuth: 150 }, elevation = sun.elevation, mix = (stops: [number, string][]) => { let i = 0; while (i < stops.length - 2 && elevation > stops[i + 1][0]) i++; const [a, u] = stops[i], [b, v] = stops[i + 1]; return new Color(u).lerp(new Color(v), Math.min(Math.max((elevation - a) / (b - a), 0), 1)); };
    const sky = this.sky, grey = mix([[-14, "#0b0d14"], [-5, "#3a3d48"], [0, "#7d7f86"], [10, "#a7abb2"], [25, "#b4b8be"]]), cloudy = Math.min(sky.cloud * 0.9 + sky.fog * 0.6, 1);
    const low = mix([[-14, "#141a2b"], [-5, "#8c6a75"], [0, "#eda983"], [8, "#d8dfe6"], [25, "#d3e3ef"]]).lerp(grey, cloudy * 0.85), high = mix([[-14, "#05070f"], [-5, "#1d2b50"], [0, "#3f6199"], [8, "#6d9acb"], [25, "#5f97d3"]]).lerp(grey.clone().multiplyScalar(0.92), cloudy * 0.9);
    const up = elevation * Math.PI / 180, a = (sun.azimuth - (this.house?.north || 0)) * Math.PI / 180, u = this.dome.material.uniforms;
    // The sky is drawn as it is, without the exposure of the house.
    const show = (c: Color) => c.clone().convertLinearToSRGB(); u.low.value = show(low); u.high.value = show(high); u.grey.value = show(grey);
    (u.sun.value as Vector3).set(Math.sin(a) * Math.cos(up), Math.sin(up), -Math.cos(a) * Math.cos(up)); u.glow.value = Math.max(0, 1 - cloudy * 1.05) * Math.min(Math.max((elevation + 4) / 8, 0), 1); u.cloud.value = sky.kind === "none" ? 0.18 : sky.cloud; u.stars.value = this.night() * Math.max(0, 1 - sky.cloud * 1.2 - sky.fog);
    if (this.scene.fog) this.scene.fog.color = low.clone().lerp(new Color(0xffffff), sky.fog * 0.25);
  }

  /** Put the camera where the whole house is in the picture. */
  look() {
    const floor = this.floor; this.startKey = JSON.stringify(this.house?.start); if (!floor || this.view === "inside") return;
    const [a, b, c, d] = bounds(this.view === "outside" ? { rooms: floor.rooms.filter(room => !room.outdoor) } : floor), w = c - a, h = d - b, outside = this.view === "outside", up = outside ? [...this.levels.values()].at(-1)! + 4 : 0;
    // What is left of the last swipe would turn the house away again.
    this.controls.enableDamping = false; this.controls.update();
    this.camera.fov = 36; this.camera.updateProjectionMatrix();
    const tan = Math.tan(this.camera.fov / 2 * Math.PI / 180), fit = outside ? Math.max((w + h) * 0.95 / this.camera.aspect, up * 2.05) / 2 / tan + h / 2 : Math.max((w * 1.14 + 1.6) / this.camera.aspect, h * 0.95 + 2.6) / 2 / tan;
    const target = new Vector3((a + c) / 2, outside ? up * 0.42 : 0.2, (b + d) / 2), polar = outside ? 1.36 : 0.42, turn = outside ? 0.55 : 0, start = this.house?.start?.[outside ? "outside" : "cut"];
    this.controls.target.copy(target); this.controls.minDistance = 2; this.controls.maxDistance = Math.max(fit * 2.2, 14); this.controls.maxPolarAngle = outside ? 1.53 : 1.25;
    this.camera.position.set(target.x + Math.sin(turn) * Math.sin(polar) * fit, target.y + Math.cos(polar) * fit, target.z + Math.cos(turn) * Math.sin(polar) * fit);
    if (start) { const far = this.whole(start.turn, start.tilt) * start.zoom, [x, y, z] = towards(start.turn, start.tilt); target.x += start.x; target.z += start.y; this.controls.target.copy(target); this.controls.maxDistance = Math.max(this.controls.maxDistance, far * 1.3); this.camera.position.set(target.x + x * far, target.y + y * far, target.z + z * far); }
    this.controls.update(); this.controls.enableDamping = true; this.draw();
  }
  private startKey?: string;
  /** What `look` has in the middle, and how far away the camera has to be for all of it. */
  private middle() { const floor = this.floor!, outside = this.view === "outside", [a, b, c, d] = bounds(outside ? { rooms: floor.rooms.filter(room => !room.outdoor) } : floor), up = outside ? [...this.levels.values()].at(-1)! + 4 : 0; return { x: (a + c) / 2, z: (b + d) / 2, w: (c - a) / 2, d: (d - b) / 2, high: outside ? up : floor.height, target: outside ? up * 0.42 : 0.2 }; }
  private whole(turn: number, tilt: number) { const { w, d, high, target } = this.middle(); return fitDistance({ w, d, low: 0, high, target }, turn, tilt, this.camera.aspect, 36); }
  /** How you look at the house right now, to start with on every device. Not from the inside: there you walk. */
  get start(): Start | undefined {
    if (!this.floor || this.view === "inside") return undefined;
    const middle = this.middle(), turn = this.controls.getAzimuthalAngle() * 180 / Math.PI, tilt = this.controls.getPolarAngle() * 180 / Math.PI;
    return tidy({ turn, tilt, zoom: this.controls.getDistance() / this.whole(turn, tilt), x: this.controls.target.x - middle.x, y: this.controls.target.z - middle.z });
  }
  private enter(at?: Vec) {
    const floor = this.floor; if (!floor) return;
    const rooms = floor.rooms.filter(room => !room.outdoor), room = at ? undefined : [...rooms].sort((a, b) => size(b.points) - size(a.points))[0], [x, y] = at || (room ? center(room.points) : [0, 0]);
    // Start near a corner and look across the room.
    const own = rooms.find(r => inside([x, y], r.points)); let from: Vec = [x, y];
    if (own && !at) { const far = [...own.points].sort((p, q) => Math.hypot(q[0] - x, q[1] - y) - Math.hypot(p[0] - x, p[1] - y))[0]; from = [x + (far[0] - x) * 0.72, y + (far[1] - y) * 0.72]; this.eye = { yaw: Math.atan2(-(x - from[0]), -(y - from[1])), pitch: -0.12 }; }
    this.camera.position.set(from[0], (this.levels.get(floor.id) || 0) + 1.6, from[1]); this.camera.fov = 64; this.camera.updateProjectionMatrix(); this.turn();
  }
  private turn() { this.camera.rotation.set(this.eye.pitch, this.eye.yaw, 0, "YXZ"); this.draw(); }

  private ray(x: number, y: number) { const r = this.canvas.getBoundingClientRect(), ray = new Raycaster(); ray.setFromCamera(new Vector2((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2), this.camera); return ray; }
  hit(x: number, y: number): Hit {
    const ray = this.ray(x, y), shown = [...this.models.entries()].filter(([, model]) => model.group.visible), all = ray.intersectObjects(shown.flatMap(([, model]) => model.picks.filter(pick => this.view !== "cut" || !pick.userData.roof)), false), under = all.filter(f => !f.object.userData.over), found = under.length ? under : all;
    // A button goes before everything, but not through a wall. A lamp or window goes before the table around it; of those, the closest.
    const knob = all.find(f => f.object.userData.knob && this.knob(f.object.userData.id)?.group.visible && (this.view === "cut" || !this.behind(ray, f.distance)));
    const first = knob || found.filter(f => !f.object.userData.knob).find(f => f.object.userData.type === "lamp" && f.distance < found[0].distance + 1.2) || found.find(f => !f.object.userData.knob), level = this.view === "cut" ? 0 : this.levels.get(this.active) || 0, spot = ray.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), -level), new Vector3());
    const owner = first && shown.find(([, model]) => model.picks.includes(first.object as Mesh));
    return { pick: first?.object.userData as Pick | undefined, floor: owner?.[0] || this.active, point: spot ? [spot.x, spot.z] : undefined, at: z => this.plan(x, y, z + level) };
  }
  private behind(ray: Raycaster, distance: number) { return [...this.models.values()].some(model => model.group.visible && ray.intersectObjects(model.solid, false).some(f => f.distance < distance - 0.25)); }
  private knob(id?: string) { if (!id) return undefined; for (const model of this.models.values()) { const knob = model.knobs.find(knob => knob.item.id === id); if (knob) return knob; } return undefined; }
  /** A button did something: show that. */
  pulse(id: string) { this.knob(id)?.pulse(); this.draw(); }
  /** Half the width of a button on the screen. */
  sizeOf(id: string) { return this.knob(id)?.radius ?? 24; }
  /** The place on the plan below the finger, at a height. */
  plan(x: number, y: number, z: number): Vec | undefined { const p = this.ray(x, y).ray.intersectPlane(new Plane(new Vector3(0, 1, 0), -z), new Vector3()); return p ? [p.x, p.z] : undefined; }
  private grabbed = 0;
  private finger?: { id: string; timer: number };
  private lift() { if (!this.finger) return; clearTimeout(this.finger.timer); this.knob(this.finger.id)?.hold(false); this.finger = undefined; this.draw(); }
  private hovered?: string;
  /** A mouse over a button: it comes a bit closer. */
  private hover(event: PointerEvent) {
    if (event.pointerType !== "mouse" || ![...this.models.values()].some(model => model.group.visible && model.knobs.length)) return;
    const pick = this.hit(event.clientX, event.clientY).pick, id = pick?.knob ? pick.id : undefined; if (id === this.hovered) return;
    this.knob(this.hovered)?.point(false); this.knob(id)?.point(true); this.hovered = id; this.canvas.style.cursor = id ? "pointer" : ""; this.draw();
  }

  private pointerDown = (event: PointerEvent) => {
    this.pointers.add(event.pointerId); this.lift(); if (this.pointers.size > 1) { this.down = undefined; return; }
    const down = this.down = { x: event.clientX, y: event.clientY, moved: false, id: event.pointerId } as NonNullable<HouseScene["down"]>, touched = this.hit(event.clientX, event.clientY);
    if (touched.pick?.knob) { this.knob(touched.pick.id)?.hold(true); this.draw(); this.finger = { id: touched.pick.id, timer: this.onHold ? window.setTimeout(() => { if (this.down !== down || down.moved) return; down.moved = true; this.lift(); this.onHold?.(touched); }, 480) : 0 }; }
    if (this.onGrab && this.view === "cut") { const hit = this.hit(event.clientX, event.clientY); if (hit.pick && this.onGrab(hit.pick, hit.floor)) { this.down.grab = hit.pick; this.controls.enabled = false; const floor = this.floor, lamp = floor?.lamps.find(l => l.id === hit.pick!.id), knob = hit.pick.knob && floor?.items.find(i => i.id === hit.pick!.id); this.grabbed = knob ? baseOf(knob, floor!.height) + knob.h : lamp ? (lamp.z < 0 ? floor!.height + lamp.z : lamp.z) : hit.pick.type === "opening" ? 1 : 0.3; } }
    this.canvas.setPointerCapture?.(event.pointerId);
  };
  private pointerMove = (event: PointerEvent) => {
    const d = this.down; if (!d) this.hover(event); if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x, dy = event.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 7) return; d.moved = true; this.lift();
    if (d.grab) { const p = this.plan(event.clientX, event.clientY, this.grabbed); if (p) this.onMove?.(d.grab, p); return; }
    if (this.view === "inside") { this.eye.yaw += dx * 0.0042; this.eye.pitch = Math.min(Math.max(this.eye.pitch + dy * 0.0036, -1.2), 1.2); d.x = event.clientX; d.y = event.clientY; this.turn(); }
  };
  private pointerUp = (event: PointerEvent) => {
    this.pointers.delete(event.pointerId); this.lift(); const d = this.down; if (!d || d.id !== event.pointerId) return; this.down = undefined;
    if (d.grab) { this.controls.enabled = true; if (d.moved) { this.onDrop?.(); return; } }
    if (d.moved || event.type === "pointercancel") return;
    const hit = this.hit(event.clientX, event.clientY);
    if (this.view === "inside" && !hit.pick && hit.point) { const floor = this.floor; if (floor?.rooms.some(room => inside(hit.point!, room.points))) { this.walk = new Vector3(hit.point[0], this.camera.position.y, hit.point[1]); this.draw(); return; } }
    this.onTap?.(hit);
  };
  private wheel = (event: WheelEvent) => { if (this.view !== "inside") return; this.camera.fov = Math.min(Math.max(this.camera.fov + event.deltaY * 0.03, 32), 80); this.camera.updateProjectionMatrix(); this.draw(); };

  /** Where a place of the active floor is in the picture. */
  project(x: number, y: number, z: number): [number, number] | undefined {
    const p = new Vector3(x, z + (this.view === "cut" ? 0 : this.levels.get(this.active) || 0), y).project(this.camera);
    return p.z > 1 || p.z < -1 ? undefined : [(p.x + 1) / 2 * this.size[0], (1 - p.y) / 2 * this.size[1]];
  }
  /** Mark what is selected in the configurator; for a lamp also how wide it shines. */
  mark(pick?: Pick) {
    for (const model of this.models.values()) for (const knob of model.knobs) knob.choose(knob.item.id === pick?.id);
    for (const child of [...this.marks.children]) { (child as LineSegments).geometry.dispose(); child.removeFromParent(); }
    const floor = this.floor, line = (geometry: BoxGeometry | ConeGeometry, x: number, y: number, z: number, angle: number, color = 0xff8a3c) => { const l = new LineSegments(new EdgesGeometry(geometry, 1), new LineBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.9 })); l.position.set(x, z, y); l.rotation.y = -angle; l.renderOrder = 9; this.marks.add(l); };
    if (pick && floor) {
      if (pick.type === "lamp") { const lamp = floor.lamps.find(l => l.id === pick.id) as Lamp | undefined; if (lamp) { const z = lamp.z < 0 ? floor.height + lamp.z : lamp.z; line(new BoxGeometry(Math.max(0.25, lamp.length), 0.2, 0.25), lamp.x, lamp.y, z, lamp.angle * Math.PI / 180); const aim = aimOf(lamp);
        if (aim) { const h = 0.9, to = new Vector3(aim[0], aim[2], aim[1]), cone = new LineSegments(new EdgesGeometry(new ConeGeometry(Math.tan(Math.min(beamOf(lamp), 100) / 360 * Math.PI) * h, h, 16, 1, true), 1), new LineBasicMaterial({ color: 0xffc56b, depthTest: false, transparent: true, opacity: 0.9 })); cone.quaternion.setFromUnitVectors(new Vector3(0, -1, 0), to); cone.position.set(lamp.x, z, lamp.y).addScaledVector(to, h / 2); cone.renderOrder = 9; this.marks.add(cone); }
        else if (lamp.beam < 175 && !isLine(lamp.kind) && lamp.kind !== "wall" && lamp.kind !== "updown") { const h = Math.min(z, 0.9); line(new ConeGeometry(Math.tan(lamp.beam / 360 * Math.PI) * h, h, 24, 1, true), lamp.x, lamp.y, z - h / 2, 0, 0xffc56b); } } }
      if (pick.type === "item" && !this.knob(pick.id)) { const item = floor.items.find(i => i.id === pick.id) as Item | undefined; if (item) line(new BoxGeometry(item.w + 0.06, item.h + 0.04, item.d + 0.06), item.x, item.y, baseOf(item, floor.height) + item.h / 2, item.angle * Math.PI / 180); }
      if (pick.type === "opening") { const p = placeOpenings(floor).find(p => p.opening.id === pick.id) as Placed | undefined; if (p) line(new BoxGeometry(p.to - p.from + 0.05, p.opening.height + 0.05, 0.4), p.x, p.y, p.opening.sill + p.opening.height / 2, Math.atan2(p.run.dir[1], p.run.dir[0])); }
    }
    this.draw();
  }

  private calm = matchMedia("(prefers-reduced-motion: reduce)"); private rest = 0;
  /** Stop everything while the house is not on the screen, and go on later. */
  pause() { this.paused = true; clearTimeout(this.rest); clearTimeout(this.sharpen); clearTimeout(this.lighting); this.lighting = 0; cancelAnimationFrame(this.frame); this.drawing = false; this.before = this.last = 0; }
  resume() { if (!this.paused) return; this.paused = false; this.draw(); }
  private paused = false;

  /** Work on the light next to the drawing, in parts of 16 milliseconds. */
  private lighting = 0;
  private light = () => {
    this.lighting = 0; const model = [...this.models.values()].find(model => model.group.visible && model.dark); if (!model || this.paused) return;
    if (model.work(16)) this.draw(); this.before = 0; this.lighting = window.setTimeout(this.light);
  };
  /** Whether light is still being worked out. */
  get dim() { return [...this.models.values()].some(model => model.group.visible && model.dark); }

  // A slow screen gets fewer pixels while something moves, and a sharp picture as soon as it stands still.
  private ratio = 1; private lower = 0; private pace = 0; private before = 0; private sharpen = 0;
  private get sharp() { return Math.min(window.devicePixelRatio || 1, 2); }
  private use(ratio: number) { if (ratio === this.ratio) return; this.ratio = ratio; this.renderer.setPixelRatio(ratio); }
  /** `gap` is how long a picture in a movement took. */
  private measure(gap: number) {
    this.pace = this.pace ? this.pace * 0.8 + gap * 0.2 : gap;
    if (++this.paced < 10 || this.pace < 45 || this.lower >= 3) return;
    this.lower++; this.pace = this.paced = 0;
  }
  private paced = 0;
  /** For tests. */
  get tempo() { return { lower: this.lower, ratio: this.ratio }; }

  draw() { if (this.drawing || this.paused) return; clearTimeout(this.rest); this.drawing = true; this.frame = requestAnimationFrame(this.tick); }
  private tick = (time: number) => {
    this.drawing = false; clearTimeout(this.sharpen);
    if (this.before && time - this.before < 1000) this.measure(time - this.before - this.waited);
    const seconds = Math.min(this.last ? (time - this.last) / 1000 : 0.016, 0.25); let busy = false, stirred = false;
    for (const model of this.models.values()) if (model.group.visible) busy = model.step(seconds, this.calm.matches) || busy;
    if (this.walk) { const gap = this.walk.clone().sub(this.camera.position); if (gap.length() < 0.02) this.walk = undefined; else { this.camera.position.addScaledVector(gap, Math.min(seconds * 5, 1)); busy = true; } }
    if (this.controls.enabled) this.controls.update();
    for (const model of this.models.values()) if (model.group.visible) stirred = model.stir(seconds, this.calm.matches) || stirred;
    if (this.fx.step(seconds, this.calm.matches) && !this.calm.matches) stirred = true;
    const flash = this.fx.flash; this.renderer.toneMappingExposure = 1.05 + flash * 1.6; this.dome.material.uniforms.flash.value = flash;
    // Moving on its own accord or by a finger: fewer pixels if the last movements were slow.
    const moving = busy || stirred || this.drawing; this.use(moving ? Math.min(this.sharp, [9, 1.25, 1, 0.75][this.lower]) : this.settled ? this.sharp : this.ratio); this.settled = false;
    this.camera.updateMatrixWorld(); for (const model of this.models.values()) if (model.group.visible) for (const knob of model.knobs) knob.face(this.camera, this.size[1], this.view, model.group.position.y);
    this.dome.position.copy(this.camera.position); this.renderer.render(this.scene, this.camera); this.onDraw?.();
    this.last = busy || stirred ? time : 0; this.before = moving ? time : 0; this.waited = 0;
    if (!moving && this.ratio !== this.sharp) this.sharpen = window.setTimeout(() => { this.settled = true; this.draw(); }, 200);
    if (this.patient && !this.lighting && this.dim) this.lighting = window.setTimeout(this.light);
    if (busy) this.draw();
    // Moving air is drawn 30 times per second, which is easier on a tablet on the wall.
    // On a screen that cannot keep up it is half of that.
    else if (stirred && !this.drawing) { clearTimeout(this.rest); this.waited = this.lower >= 3 ? 58 : 24; this.rest = window.setTimeout(() => this.draw(), this.waited); }
  };
  private waited = 0; private settled = false;
  /** For tests. */
  lightOn(x: number, y: number, z = 0) { return this.models.get(this.active)?.lightOn(x, y, z); }
  get points() { return [...this.models.values()].reduce((sum, model) => sum + model.size, 0); }

  dispose() {
    this.lift(); this.pause(); this.fx.dispose(); for (const model of this.models.values()) model.dispose(); this.controls.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss();
    for (const [name, handler] of [["pointerdown", this.pointerDown], ["pointermove", this.pointerMove], ["pointerup", this.pointerUp], ["pointercancel", this.pointerUp]] as const) this.canvas.removeEventListener(name, handler); this.canvas.removeEventListener("wheel", this.wheel);
  }
}
/** The sky: a gradient, the glow of the sun, clouds as many as the weather says, stars at night, and the flash of lightning. */
const DOME_VERTEX = "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}";
const DOME_FRAGMENT = `uniform vec3 low;uniform vec3 high;uniform vec3 sun;uniform float glow;uniform float cloud;uniform vec3 grey;uniform float stars;uniform float flash;varying vec3 p;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(q);q*=2.03;a*=.5;}return v;}
void main(){float t=pow(clamp(p.y*1.7+.02,0.,1.),.62);vec3 c=mix(low,high,t);
 float s=max(dot(p,normalize(sun)),0.);c+=vec3(1.,.86,.62)*glow*(pow(s,600.)*3.+pow(s,24.)*.28);
 if(p.y>0.){vec2 q=p.xz/(p.y+.18)*1.6;float d=fbm(q)+fbm(q*2.7+7.)*.35;float k=smoothstep(1.05-cloud*.95,1.25-cloud*.8,d)*smoothstep(0.,.12,p.y);vec3 lit=mix(grey,vec3(1.),.35+glow*.4);c=mix(c,mix(grey*.85,lit,clamp(d-.4,0.,1.)),k*.92);
  vec2 g=floor(p.xz/(p.y+.05)*140.);float st=step(.9965,h(g))*smoothstep(.05,.4,p.y)*stars;c+=vec3(st*.9);}
 c=mix(c,vec3(.86,.9,1.),flash*.7);gl_FragColor=vec4(c,1.);}`;
function letterTexture(letter: string, north: boolean) {
  const canvas = document.createElement("canvas"); canvas.width = canvas.height = 64; const g = canvas.getContext("2d")!;
  g.fillStyle = north ? "rgba(224,72,60,.92)" : "rgba(20,24,34,.62)"; g.beginPath(); g.arc(32, 32, 28, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff"; g.font = "700 34px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(letter, 32, 34);
  return new CanvasTexture(canvas);
}
const size = (points: Vec[]) => Math.abs(points.reduce((sum, [x, y], i) => { const [u, v] = points[(i + 1) % points.length]; return sum + x * v - u * y; }, 0) / 2);
export type { Object3D };
