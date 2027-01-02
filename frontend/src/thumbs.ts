import { AmbientLight, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, Mesh, MeshLambertMaterial, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { drawItem } from "./furniture";
import { isKnob, itemKinds } from "./items";
import { KnobModel } from "./knob-mesh";
import { MeshBuilder } from "./mesh";
import { texture } from "./textures";

// Small pictures of the furniture for the list of the configurator, made from the same shapes as in the house.
const SIZE = 112, made = new Map<string, string>();
let studio: { renderer: WebGLRenderer; scene: Scene; camera: PerspectiveCamera } | undefined;
function open() {
  if (!studio) {
    const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), scene = new Scene(), sun = new DirectionalLight(0xffffff, 2.3); renderer.setSize(SIZE, SIZE, false);
    sun.position.set(-1.5, 3, 2.4); scene.add(sun, new AmbientLight(0xffffff, 1.5)); studio = { renderer, scene, camera: new PerspectiveCamera(24, 1, 0.01, 100) };
  }
  return studio;
}
/** A picture of a kind of furniture, or nothing when it has to be shown with an icon. */
export function thumb(kind: string): string | undefined {
  if (made.has(kind)) return made.get(kind) || undefined;
  const shape = itemKinds[kind]; let picture = "";
  if (isKnob(kind)) try {
    const { renderer, scene, camera } = open(), knob = new KnobModel({ id: "", kind, x: 0, y: 0, w: shape.w, d: shape.d, h: shape.h, color: shape.color, angle: 0 }, 0);
    knob.set({ on: true, gone: false, level: 0.7, moving: false, icon: kind === "tile" ? "mdi:window-shutter" : kind === "buzzer" ? "mdi:power" : "mdi:lightbulb-on" }); scene.add(knob.group);
    camera.position.set(0.35, 1.5, 1.05); camera.near = 0.1; camera.far = 10; camera.updateProjectionMatrix(); camera.lookAt(0, 0.02, 0); camera.updateMatrixWorld(); knob.face(camera, SIZE, "cut", 0);
    renderer.render(scene, camera); picture = renderer.domElement.toDataURL("image/png"); knob.group.removeFromParent(); knob.dispose();
  } catch { /* without 3D the icon stays */ }
  else if (shape) try {
    const { renderer, scene, camera } = open(), m = new MeshBuilder(1), meshes: Mesh[] = [];
    drawItem(m, { id: "", kind, x: 0, y: 0, w: shape.w, d: shape.d, h: shape.h, color: shape.color, angle: 0 }, 0, 0, 0);
    if (kind === "tv" || kind === "tablet") m.at(0, 0, 0, 0, () => m.box(0, shape.d / 2 + 0.004, 0.02, shape.w - 0.04, 0.004, shape.h - 0.04, { color: "#6fa3c4", room: 0 }, 0.001));
    // The blades of a fan turn in the house, so they are not part of its fixed shape.
    if (kind === "fan" || kind === "ceilingfan") for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = shape.w / 2, z = kind === "fan" ? shape.h - r : 0.06, wide = 0.07, paint = { color: kind === "fan" ? "#b9c4cb" : shape.color, room: 0 };
      if (kind === "fan") { m.quad([-s * 0.05, 0.02, z + c * 0.05], [s * 0.05, 0.02, z - c * 0.05], [c * r - s * wide, 0.02, z + s * r + c * wide], [c * r + s * wide, 0.02, z + s * r - c * wide], [0, 1, 0], paint, 1); }
      else m.at(0, 0, 0, i * 72, () => m.box(r / 2 + 0.05, 0, z, r - 0.1, 0.14, 0.014, paint)); }
    for (const [name, part] of m.parts) {
      const geometry = new BufferGeometry(), turn = (list: number[]) => new Float32Array(list.map((_, i) => list[i % 3 === 0 ? i : i % 3 === 1 ? i + 1 : i - 1]));
      geometry.setAttribute("position", new BufferAttribute(turn(part.position), 3)); geometry.setAttribute("normal", new BufferAttribute(turn(part.normal), 3)); geometry.setAttribute("uv", new BufferAttribute(new Float32Array(part.uv), 2)); geometry.setAttribute("color", new BufferAttribute(new Float32Array(part.color), 3)); geometry.setIndex(part.index);
      const glass = name === "glass", mesh = new Mesh(geometry, new MeshLambertMaterial({ vertexColors: true, map: texture(name), side: DoubleSide, emissive: new Color(name === "leaves" ? 0x1a2414 : 0x101010), transparent: glass, opacity: glass ? 0.35 : 1 })); scene.add(mesh); meshes.push(mesh);
    }
    // Everything fits: also a tree is as large as a chair here.
    const low = [1e9, 1e9, 1e9], high = [-1e9, -1e9, -1e9]; for (const part of m.parts.values()) part.position.forEach((v, i) => { low[i % 3] = Math.min(low[i % 3], v); high[i % 3] = Math.max(high[i % 3], v); });
    const [cx, cy, cz] = low.map((v, i) => (v + high[i]) / 2), r = Math.hypot(...low.map((v, i) => high[i] - v)) / 2, far = r / Math.sin(12 * Math.PI / 180) * 1.0, under = shape.top ? -0.3 : 0.42;
    camera.position.set(cx + far * 0.5, cz + far * under, cy + far * 0.78); camera.lookAt(cx, cz, cy); camera.near = far / 50; camera.far = far * 3; camera.updateProjectionMatrix();
    renderer.render(scene, camera); picture = renderer.domElement.toDataURL("image/png");
    for (const mesh of meshes) { mesh.removeFromParent(); mesh.geometry.dispose(); (mesh.material as MeshLambertMaterial).dispose(); }
  } catch { /* without 3D the icon stays */ }
  made.set(kind, picture); return picture || undefined;
}
/** The pictures stay, what made them goes. */
export function closeStudio() { studio?.renderer.dispose(); studio?.renderer.forceContextLoss(); studio = undefined; }
