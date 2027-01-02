import { ShapeUtils, Vector2 } from "three";
import { itemKinds, type Item } from "./house";
import { drawMore, shade } from "./furniture-more";
import type { MeshBuilder, Paint } from "./mesh";
import type { Block } from "./light";

// How each piece of furniture is built up. A shape faces the bottom of the floor plan: the back of a sofa is at the top.

export function drawItem(m: MeshBuilder, item: Item, room: number, index: number, z: number) {
  const { w, d, h, color } = item, p = (color_: string, mat?: string): Paint => ({ color: color_, mat, room, item: index });
  const main = p(color), wood = p(color, "grain"), dark = p("#2a2b2e"), metal = p("#9a9da1"), white = p("#f2f1ee");
  const legs = (x: number, y: number, height: number, size = 0.05, paint = dark) => { for (const i of [-1, 1]) for (const j of [-1, 1]) m.box(i * x, j * y, 0, size, size, height, paint, 0.008, 0.5); };
  m.at(item.x, item.y, z, item.angle, () => {
    switch (item.kind) {
      case "sofa": case "armchair": {
        const arm = Math.min(0.2, w * 0.18), back = 0.24, seat = Math.min(0.42, h * 0.55), inner = w - arm * 2, n = Math.max(1, Math.round(inner / 0.75));
        for (const i of [-1, 1]) for (const j of [-1, 1]) m.box(i * (w / 2 - 0.09), j * (d / 2 - 0.09), 0, 0.05, 0.05, 0.1, p("#5a4030"), 0.01, 0.5);
        m.box(0, 0, 0.1, w, d, seat - 0.24, p(shade(color, 0.92)), 0.05);
        for (const i of [-1, 1]) m.box(i * (w / 2 - arm / 2), 0, 0.1, arm, d, seat + 0.08, main, 0.07);
        m.box(0, -d / 2 + back / 2, 0.1, w, back, h - 0.1, main, 0.08);
        for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * inner - inner / 2, s = inner / n - 0.015; m.box(x, back / 2, seat - 0.15, s, d - back - 0.01, 0.17, p(shade(color, 1.07)), 0.06); m.box(x, -d / 2 + back + 0.08, seat, s, 0.18, h - seat - 0.02, p(shade(color, 1.04)), 0.08); }
        if (item.kind === "sofa") { m.box(-w / 2 + arm + 0.22, -d / 2 + back + 0.24, seat + 0.03, 0.4, 0.13, 0.36, p("#c0743f"), 0.06); m.box(w / 2 - arm - 0.22, -d / 2 + back + 0.24, seat + 0.03, 0.4, 0.13, 0.36, p("#d8cdbb"), 0.06); }
        break;
      }
      case "table": case "desk": case "coffee":
        m.box(0, 0, h - 0.045, w, d, 0.045, wood, 0.012, 0.12); legs(w / 2 - 0.07, d / 2 - 0.07, h - 0.045, 0.055);
        if (item.kind === "table") { m.lathe(0.12, 0.05, h, [[0, 0.002], [0.15, 0.008], [0.17, 0.03], [0.15, 0.022], [0, 0.014]], white); m.lathe(-0.22, -0.06, h, [[0.045, 0], [0.06, 0.1], [0.035, 0.2], [0.045, 0.22]], p("#7e9a8c")); m.leaves(-0.22, -0.06, h + 0.3, [0.11, 0.11, 0.13], 26, 0.05, p("#5b8653")); }
        if (item.kind === "coffee") m.box(-0.15, 0, h, 0.3, 0.21, 0.03, p("#e6ddcf"), 0.004, 0.5);
        if (item.kind === "desk") { m.box(0, -d / 2 + 0.16, h, 0.2, 0.14, 0.015, dark, 0.004, 0.5); m.box(0, -d / 2 + 0.16, h, 0.03, 0.03, 0.14, dark, 0.004, 0.5); m.box(0, -d / 2 + 0.17, h + 0.12, 0.58, 0.025, 0.34, dark, 0.008); m.box(0, 0.08, h, 0.42, 0.13, 0.015, p("#d8d8d6"), 0.004, 0.5); }
        break;
      case "oval": {
        const count = 40, rim = Array.from({ length: count }, (_, i) => { const t = i / count * Math.PI * 2; return [Math.cos(t) * w / 2, Math.sin(t) * d / 2] as [number, number]; }), low = h - 0.045;
        const fan = (shape: [number, number][]) => ShapeUtils.triangulateShape(shape.map(([x, y]) => new Vector2(x, y)), []);
        m.polygon(rim, h, true, wood, fan); m.polygon(rim, low, false, wood, fan);
        rim.forEach(([x, y], i) => { const [u, v] = rim[(i + 1) % count]; m.quad([x, y, low], [u, v, low], [x, y, h], [u, v, h], [(x + u) / (w * w), (y + v) / (d * d), 0], wood, 0.2); });
        for (const i of [-1, 1]) m.box(i * w * 0.18, 0, 0, 0.09, 0.09, low, dark, 0.02, 0.4);
        m.box(0, 0, 0, w * 0.55, 0.09, 0.04, dark, 0.01, 0.4); m.box(0, 0, 0, 0.09, d * 0.6, 0.04, dark, 0.01, 0.4);
        break;
      }
      case "aquarium":
        // An open frame, so the plants inside can be seen.
        m.box(0, 0, 0, w, d, 0.05, dark, 0.008); m.box(0, 0, 0.05, w - 0.04, d - 0.04, 0.05, p("#b8a684"), 0.01); m.box(0, 0, h - 0.06, w, d, 0.06, dark, 0.008);
        for (const i of [-1, 1]) for (const j of [-1, 1]) m.box(i * (w / 2 - 0.01), j * (d / 2 - 0.01), 0.05, 0.02, 0.02, h - 0.1, dark, 0.003, 0.5);
        for (const [x, y, z_] of [[-0.25, -0.1, 0.35], [0.18, 0.08, 0.28], [0.02, -0.12, 0.45]]) m.leaves(x * w, y * d, z_ * h, [w * 0.2, d * 0.25, h * 0.22], 70, 0.05, main);
        break;
      case "highchair":
        legs(w / 2 - 0.03, d / 2 - 0.03, 0.55, 0.035, main); m.box(0, 0, 0.55, w - 0.04, d - 0.15, 0.045, main, 0.015); m.box(0, d / 2 - 0.08, 0.25, w - 0.08, 0.16, 0.03, main, 0.01);
        for (const i of [-1, 1]) m.box(i * (w / 2 - 0.04), -d / 2 + 0.07, 0.55, 0.035, 0.035, h - 0.55, main, 0.01);
        m.box(0, -d / 2 + 0.07, h - 0.1, w - 0.06, 0.03, 0.1, main, 0.012); m.box(0, d / 2 - 0.09, 0.72, w - 0.04, 0.03, 0.035, main, 0.012); break;
      case "chair":
        legs(w / 2 - 0.05, d / 2 - 0.05, 0.42, 0.032); m.box(0, 0.01, 0.42, w, d - 0.02, 0.07, main, 0.03); m.box(0, -d / 2 + 0.035, 0.5, w, 0.055, h - 0.5, main, 0.026); break;
      case "bed": {
        m.box(0, 0, 0.08, w, d, 0.2, p("#8b6a4c", "grain"), 0.02); m.box(0, -d / 2 + 0.04, 0, w + 0.06, 0.08, h + 0.45, p("#8b6a4c", "grain"), 0.02); m.box(0, 0.04, 0.28, w - 0.05, d - 0.1, h - 0.3, white, 0.06);
        m.box(0, d * 0.16, h - 0.07, w + 0.03, d * 0.66, 0.1, main, 0.045); const n = w > 1.2 ? 2 : 1; for (let i = 0; i < n; i++) m.box((i + 0.5) / n * w - w / 2, -d / 2 + 0.33, h - 0.02, w / n - 0.14, 0.4, 0.13, p("#f6f4f0"), 0.06); break;
      }
      case "cabinet": case "fridge": case "upper": {
        m.box(0, 0, item.kind === "upper" ? 0 : 0.04, w, d, h - (item.kind === "upper" ? 0 : 0.04), main, 0.01); const n = item.kind === "fridge" ? 1 : Math.max(1, Math.round(w / 0.55));
        for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * w - w / 2; m.box(x, d / 2 + 0.008, 0.07, w / n - 0.012, 0.018, h - 0.1, p(shade(color, 1.04)), 0.006, 0.4); m.box(x + (i % 2 ? -1 : 1) * (w / n / 2 - 0.06), d / 2 + 0.03, h * 0.42, 0.015, 0.02, Math.min(0.3, h * 0.3), dark, 0.005, 0.5); }
        if (item.kind === "fridge") m.box(0, d / 2 + 0.012, h * 0.36, w, 0.012, 0.008, dark, 0.002, 0.5); break;
      }
      case "sideboard": { m.box(0, 0, 0.12, w, d, h - 0.12, wood, 0.012); legs(w / 2 - 0.1, d / 2 - 0.07, 0.12, 0.035); const n = Math.max(2, Math.round(w / 0.6)); for (let i = 1; i < n; i++) m.box(i / n * w - w / 2, d / 2, 0.15, 0.006, 0.006, h - 0.2, dark, 0.002, 0.5); break; }
      case "kitchen": case "island": {
        const island = item.kind === "island", n = Math.max(1, Math.round(w / 0.6));
        m.box(0, 0, 0, w - 0.03, d - 0.08, 0.1, dark, 0.004, 0.5); m.box(0, 0, 0.1, w, d - 0.03, h - 0.14, p(color, island ? "grain" : undefined), 0.008);
        for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * w - w / 2; m.box(x, d / 2 - 0.008, 0.12, w / n - 0.012, 0.018, h - 0.18, p(shade(color, 1.05), island ? "grain" : undefined), 0.005, 0.4); m.box(x, d / 2 + 0.012, h - 0.12, w / n * 0.5, 0.016, 0.014, metal, 0.005, 0.5); }
        m.box(0, 0, h - 0.04, w + 0.03, d + 0.03, 0.04, p("#efeeeb", "marble"), 0.006, 0.12);
        if (w > 1.5) { m.box(w * 0.24, 0, h, 0.58, 0.5 * Math.min(1, d / 0.6), 0.006, p("#17181a"), 0.003, 0.3); if (!island) { m.box(-w * 0.24, 0.02, h, 0.5, 0.38, 0.004, p("#b9bcbf"), 0.002, 0.3); m.box(-w * 0.24, 0.02, h + 0.002, 0.42, 0.3, 0.004, p("#6d7073"), 0.002, 0.3); m.lathe(-w * 0.24, -0.22, h, [[0.018, 0], [0.018, 0.28], [0, 0.29]], metal, 8); m.box(-w * 0.24, -0.14, h + 0.27, 0.025, 0.18, 0.025, metal, 0.01, 0.5); } } break;
      }
      case "tv": m.box(0, 0, 0, w, Math.min(d, 0.05), h, p("#101114"), 0.008); break;
      case "picture": m.box(0, 0, 0, w, Math.min(d, 0.035), h, dark, 0.004); m.box(0, 0.012, 0.03, w - 0.06, 0.02, h - 0.06, p("#f1eee6"), 0.002); m.box(0, 0.018, 0.1, w - 0.2, 0.02, h - 0.2, main, 0.002); m.box(w * 0.08, 0.02, 0.1, w * 0.3, 0.02, h * 0.35, p(shade(color, 0.65)), 0.002); break;
      case "toilet": m.box(0, -d / 2 + 0.09, 0, w * 0.95, 0.18, h + 0.36, white, 0.03); m.lathe(0, 0.08, 0, [[w * 0.28, 0], [w * 0.32, 0.12], [w * 0.47, h - 0.05], [w * 0.48, h], [w * 0.36, h], [w * 0.2, h - 0.16], [0, h - 0.18]], main, 18, [1, 1.25]); break;
      case "sink": m.box(0, 0, 0.3, w, d, h - 0.42, p("#a98560", "grain"), 0.01); m.box(0, 0, h - 0.12, w + 0.02, d + 0.02, 0.12, main, 0.03); m.lathe(0, 0.03, h, [[w * 0.32, 0.003], [w * 0.2, 0.002], [0, 0.001]], p("#cfd3d4"), 18, [1, 0.62]); m.lathe(0, -d / 2 + 0.07, h, [[0.018, 0], [0.018, 0.16], [0, 0.17]], metal, 8); m.box(0, -d / 2 + 0.12, h + 0.14, 0.024, 0.12, 0.02, metal, 0.008, 0.5); break;
      case "bath": m.box(0, -d / 2 + 0.035, 0, w, 0.07, h, main, 0.03); m.box(0, d / 2 - 0.035, 0, w, 0.07, h, main, 0.03); for (const i of [-1, 1]) m.box(i * (w / 2 - 0.05), 0, 0, 0.1, d, h, main, 0.03); m.box(0, 0, 0, w - 0.1, d - 0.08, 0.16, p("#e6eaea"), 0.03); break;
      case "shower": m.box(0, 0, 0, w, d, 0.05, white, 0.02); { const glass = { ...main, color: "#cfe2ea", mat: "glass" }; m.box(0, d / 2 - 0.01, 0.05, w, 0.012, h - 0.05, glass, 0.003, 0.6); m.box(w / 2 - 0.01, 0, 0.05, 0.012, d, h - 0.05, glass, 0.003, 0.6); m.box(0, d / 2 - 0.01, h - 0.01, w, 0.03, 0.03, metal, 0.005, 0.5); m.box(w / 2 - 0.01, 0, h - 0.01, 0.03, d, 0.03, metal, 0.005, 0.5); m.box(w / 2 - 0.01, d / 2 - 0.01, 0.05, 0.03, 0.03, h - 0.05, metal, 0.005, 0.5); } m.lathe(0, 0, 0.05, [[0.05, 0.002], [0, 0.003]], metal); m.box(-w / 2 + 0.03, -d / 2 + 0.06, 0.9, 0.03, 0.03, h - 0.9, metal, 0.01, 0.4); m.lathe(-w / 2 + 0.2, -d / 2 + 0.2, h - 0.06, [[0, 0], [0.12, 0], [0.12, 0.015], [0, 0.03]], metal); break;
      case "washer": m.box(0, 0, 0, w, d, h, main, 0.02); m.at_front(0, d / 2, h * 0.45, 0.19, p("#c3c7ca")); m.at_front(0, d / 2 + 0.012, h * 0.45, 0.14, p("#25282c")); m.box(0, d / 2, h - 0.13, w - 0.06, 0.012, 0.08, p("#d5d7d8"), 0.004, 0.5); break;
      case "stairs": { const n = Math.max(4, Math.round(h / 0.19)); for (let i = 0; i < n; i++) { const y = d / 2 - (i + 0.5) / n * d; m.box(0, y, i / n * h, w, d / n + 0.02, h / n, wood, 0.012); } m.box(-w / 2 + 0.02, 0, 0, 0.04, d, 0.02, dark, 0.005, 0.5); break; }
      case "rug": m.box(0, 0, 0, w, d, 0.014, p(color, "carpet"), 0.006, 0.12); break;
      case "plant": m.lathe(0, 0, 0, [[w * 0.26, 0], [w * 0.36, h * 0.3], [w * 0.32, h * 0.3], [0, h * 0.27]], p("#d9d4ca")); m.lathe(0, 0, h * 0.27, [[0.018, 0], [0.012, h * 0.4]], p("#6b5138"), 6); m.leaves(0, 0, h * 0.68, [w * 0.62, w * 0.62, h * 0.34], 130, 0.12, main); break;
      case "tree": m.lathe(0, 0, 0, [[0.11, 0], [0.07, h * 0.55]], p("#6b5138"), 8); m.leaves(0, 0, h * 0.64, [w / 2, d / 2, h * 0.36], 520, 0.13, main); break;
      case "hedge": m.box(0, 0, 0, w - 0.1, d - 0.1, h - 0.06, p(shade(color, 0.6)), 0.08); m.hedge(w, d, h, main); break;
      case "car": {
        for (const i of [-1, 1]) for (const j of [-0.31, 0.3]) m.wheel(i * (w / 2 - 0.09), j * d, 0.32, 0.32, 0.2, p("#1a1a1c"), metal);
        m.box(0, 0, 0.26, w, d, h * 0.38, main, 0.14); m.box(0, d * 0.03, h * 0.55, w * 0.86, d * 0.52, h * 0.42, p("#22262b"), 0.2); m.box(0, d * 0.03, h * 0.93, w * 0.78, d * 0.4, h * 0.06, main, 0.04);
        for (const i of [-1, 1]) { m.box(i * w * 0.34, d / 2 - 0.01, 0.52, 0.3, 0.04, 0.1, p("#f4f2e8"), 0.02, 0.5); m.box(i * w * 0.36, -d / 2 + 0.01, 0.55, 0.24, 0.04, 0.1, p("#a02a24"), 0.02, 0.5); } break;
      }
      case "device": case "tile": case "buzzer": break;
      default: if (!drawMore(m, item, room, index)) m.box(0, 0, 0, w, d, h, main, 0.02);
    }
  }, item.flip);
}

/** What stops light: only the solid parts, so light still gets under a table. */
export function blocksOf(item: Item, index: number, z: number): Block[] {
  const a = item.angle * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), { w, d, h } = item;
  const at = (x: number, y: number, wide: number, depth: number, low: number, high: number): Block => { x *= item.flip ? -1 : 1; return { x: item.x + x * cos - y * sin, y: item.y + x * sin + y * cos, cos, sin, w: wide / 2, d: depth / 2, low: z + low, high: z + high, item: index }; };
  const make = (y: number, depth: number, low: number, high: number): Block => at(0, y, w, depth, low, high);
  switch (item.kind) {
    case "table": case "oval": case "roundtable": case "desk": case "coffee": case "roundcoffee": case "sidetable": case "bench": return [make(0, d, h - 0.045, h)];
    case "chair": case "highchair": return [make(0, d, 0.42, 0.49), make(-d / 2 + 0.03, 0.06, 0.5, h)];
    case "officechair": return [at(0, 0, 0.5, 0.48, 0.43, 0.51), at(0, -0.23, 0.46, 0.07, 0.55, h)];
    case "sofa": case "armchair": return [make(0, d, 0.1, h * 0.5), make(-d / 2 + 0.15, 0.3, 0.1, h)];
    case "cornersofa": case "loungeset": { const s = Math.min(0.95, d * 0.55); return [make(-d / 2 + s / 2, s, 0.05, h * 0.55), at(-w / 2 + s / 2, s / 2, s, d - s, 0.05, h * 0.55), make(-d / 2 + 0.12, 0.24, 0.05, h), at(-w / 2 + 0.12, 0, 0.24, d, 0.05, h)]; }
    case "cornerdesk": return [make(-d / 2 + 0.35, 0.7, h - 0.035, h), at(-w / 2 + 0.35, 0.35, 0.7, d - 0.7, h - 0.035, h)];
    case "cornercabinet": return [make(-d / 2 + 0.3, 0.6, 0, h), at(-w / 2 + 0.3, 0.3, 0.6, d - 0.6, 0, h)];
    case "stairs": return [make(0, d, 0, 0.3), make(-d / 4, d / 2, 0.3, h * 0.6), make(-d / 2 + d / 8, d / 4, h * 0.6, h)];
    case "cornerstairs": return [at(-w / 2 + 0.45, 0, 0.9, d, 0, h * 0.3), make(-d / 2 + 0.45, 0.9, h * 0.3, h * 0.7)];
    case "bunkbed": return [make(0, d, 0.25, 0.5), make(0, d, h - 0.45, h - 0.2)];
    case "piano": return [make(-d * 0.18, d * 0.62, 0, h)];
    default: return itemKinds[item.kind]?.open ? [] : [make(0, d, 0, h)];
  }
}
