import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from "three";

// Drawn materials, so nothing has to be downloaded. Each one is light, and gets its color from the points of the house.
// The number is how many meters one picture covers.
type Draw = (c: CanvasRenderingContext2D, size: number, random: () => number) => void;
const grey = (value: number, alpha = 1) => `rgba(${value | 0},${value | 0},${value | 0},${alpha})`;
const speckle = (amount: number, low: number, high: number, grain: number): Draw => (c, size, random) => { for (let i = 0; i < amount; i++) { c.fillStyle = grey(low + random() * (high - low), 0.5); c.fillRect(random() * size, random() * size, grain * (0.5 + random()), grain * (0.5 + random())); } };
const bricks = (rows: number, columns: number, joint: string): Draw => (c, size, random) => {
  c.fillStyle = joint; c.fillRect(0, 0, size, size);
  const h = size / rows, w = size / columns;
  for (let r = 0; r < rows; r++) for (let k = -1; k <= columns; k++) { const v = 178 + random() * 60; c.fillStyle = `rgb(${v | 0},${v * (0.94 + random() * 0.06) | 0},${v * (0.92 + random() * 0.08) | 0})`; const x = (k + (r % 2) / 2) * w; c.fillRect(x + 3, r * h + 3, w - 5, h - 5); }
};
const kinds: Record<string, [number, Draw]> = {
  wood: [1.6, (c, size, random) => {
    const rows = 10, h = size / rows;
    for (let r = 0; r < rows; r++) { let x = -random() * size * 0.6; while (x < size) {
      const w = size * (0.45 + random() * 0.35), v = 200 + random() * 50; c.fillStyle = `rgb(${v | 0},${v * 0.95 | 0},${v * 0.88 | 0})`; c.fillRect(x, r * h, w, h);
      for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(90,55,25,${0.05 + random() * 0.09})`; c.beginPath(); const y = r * h + random() * h; c.moveTo(x, y); c.bezierCurveTo(x + w / 3, y + random() * 5 - 2.5, x + w * 0.6, y + random() * 5 - 2.5, x + w, y); c.stroke(); }
      c.fillStyle = "rgba(50,28,12,.5)"; c.fillRect(x, r * h, 1.5, h); x += w; }
      c.fillStyle = "rgba(50,28,12,.45)"; c.fillRect(0, r * h, size, 1.5); }
  }],
  grain: [1.2, (c, size, random) => { c.fillStyle = "#eee6da"; c.fillRect(0, 0, size, size); for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(80,45,20,${0.05 + random() * 0.12})`; c.lineWidth = 0.6 + random() * 2; c.beginPath(); const y = random() * size; c.moveTo(0, y); c.bezierCurveTo(size / 3, y + random() * 14 - 7, size * 0.6, y + random() * 14 - 7, size, y); c.stroke(); } }],
  tile: [1.2, (c, size, random) => { const n = 2, w = size / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = grey(222 + random() * 22); c.fillRect(i * w, j * w, w, w); } speckle(2600, 170, 250, 2)(c, size, random); c.fillStyle = "rgba(90,90,90,.55)"; for (let i = 0; i < n; i++) { c.fillRect(i * w, 0, 2, size); c.fillRect(0, i * w, size, 2); } }],
  slate: [1.2, (c, size, random) => { const n = 2, w = size / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = grey(222 + random() * 22); c.fillRect(i * w, j * w, w, w); } speckle(2600, 170, 250, 2)(c, size, random); c.fillStyle = "rgba(90,90,90,.55)"; for (let i = 0; i < n; i++) { c.fillRect(i * w, 0, 2, size); c.fillRect(0, i * w, size, 2); } }],
  carpet: [0.6, (c, size, random) => { c.fillStyle = "#ddd"; c.fillRect(0, 0, size, size); speckle(16000, 180, 255, 2.4)(c, size, random); }],
  concrete: [2, (c, size, random) => { c.fillStyle = "#e2e2e0"; c.fillRect(0, 0, size, size); speckle(9000, 170, 255, 3)(c, size, random); }],
  grass: [1.4, (c, size, random) => { c.fillStyle = "#cfd6c0"; c.fillRect(0, 0, size, size); for (let i = 0; i < 9000; i++) { const v = 130 + random() * 125; c.strokeStyle = `rgba(${v * 0.93 | 0},${v | 0},${v * 0.8 | 0},.6)`; c.beginPath(); const x = random() * size, y = random() * size; c.moveTo(x, y); c.lineTo(x + random() * 5 - 2.5, y - 2 - random() * 6); c.stroke(); } }],
  paving: [1.2, (c, size, random) => { bricks(8, 4, "#8d8a86")(c, size, random); }],
  brick: [0.96, (c, size, random) => { bricks(14, 4, "#efe9df")(c, size, random); speckle(1600, 150, 220, 1.6)(c, size, random); }],
  boards: [1.2, (c, size, random) => { const n = 8, h = size / n; for (let i = 0; i < n; i++) { c.fillStyle = grey(222 + random() * 26); c.fillRect(0, i * h, size, h); c.fillStyle = "rgba(40,40,40,.5)"; c.fillRect(0, i * h, size, 3); } }],
  roof: [1.2, (c, size) => { const n = 5, m = 4, w = size / n, h = size / m; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const g = c.createLinearGradient(i * w, 0, (i + 1) * w, 0); g.addColorStop(0, "#777"); g.addColorStop(0.4, "#fff"); g.addColorStop(1, "#8a8a8a"); c.fillStyle = g; c.fillRect(i * w, j * h, w, h); } for (let j = 0; j < m; j++) { const g = c.createLinearGradient(0, j * h, 0, (j + 1) * h); g.addColorStop(0, "rgba(0,0,0,.65)"); g.addColorStop(0.22, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, j * h, size, h); } }],
  marble: [1.6, (c, size, random) => { c.fillStyle = "#f4f3f1"; c.fillRect(0, 0, size, size); for (let i = 0; i < 26; i++) { c.strokeStyle = grey(130 + random() * 70, 0.12 + random() * 0.2); c.lineWidth = 0.5 + random() * 2.5; c.beginPath(); let x = random() * size, y = random() * size; c.moveTo(x, y); for (let k = 0; k < 6; k++) c.lineTo(x += random() * 70 - 20, y += random() * 60 - 30); c.stroke(); } }],
  slats: [0.4, (c, size) => { const n = 8, h = size / n; for (let i = 0; i < n; i++) { const g = c.createLinearGradient(0, i * h, 0, (i + 1) * h); g.addColorStop(0, "#777"); g.addColorStop(0.25, "#fff"); g.addColorStop(0.8, "#d8d8d8"); g.addColorStop(1, "#555"); c.fillStyle = g; c.fillRect(0, i * h, size, h); } }],
};
// The same planks, running from the top to the bottom of the floor plan.
kinds.planks = [kinds.wood[0], (c, size, random) => { c.translate(size, 0); c.rotate(Math.PI / 2); kinds.wood[1](c, size, random); c.setTransform(1, 0, 0, 1, 0, 0); }];
export const textureNames = Object.keys(kinds);
export const textureSize = (name: string) => kinds[name.split("@")[0]]?.[0] ?? 1;
const made = new Map<string, Texture>();
export function texture(name: string): Texture | null {
  name = name.split("@")[0];
  const kind = kinds[name];
  if (!kind) return null;
  let map = made.get(name);
  if (!map) {
    const size = 512, canvas = document.createElement("canvas"); canvas.width = canvas.height = size;
    let seed = 7; const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const c = canvas.getContext("2d")!; c.fillStyle = "#fff"; c.fillRect(0, 0, size, size); kind[1](c, size, random);
    map = new CanvasTexture(canvas); map.wrapS = map.wrapT = RepeatWrapping; map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
    made.set(name, map);
  }
  return map;
}
export function forgetTextures() { for (const map of made.values()) map.dispose(); made.clear(); }
