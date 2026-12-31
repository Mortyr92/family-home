// The picture of a Zigbee or Thread network: who passes on the messages of whom. Only plain functions here.

export type Node = { ieee: string; name: string | null; type?: string; failed?: boolean };
export type Link = { from: string; to: string; lqi: number; relation?: number | null };
export type NetworkMap = { at?: number; nodes: Node[]; links: Link[] };
export type Spot = { node: Node; x: number; y: number; /** Steps from the middle; -1 when nothing hears it. */ depth: number; parent?: string; lqi?: number; angle: number };

/** How good a connection is. A route that hangs on a number under 50 often loses messages. */
export const quality = (lqi: number | null | undefined): "good" | "fair" | "poor" | "none" => lqi == null ? "none" : lqi >= 100 ? "good" : lqi >= 50 ? "fair" : "poor";
/** The same for a radio that says dBm. */
export const strength = (rssi: number | null | undefined, wifi: boolean): "good" | "fair" | "poor" | "none" => rssi == null ? "none" : rssi >= (wifi ? -67 : -75) ? "good" : rssi > (wifi ? -80 : -90) ? "fair" : "poor";

/** The best way from every device to the middle, drawn as rings around it. Returns places between -1 and 1. */
export function layout(map: NetworkMap): { spots: Map<string, Spot>; /** How far out each ring is. */ rings: number[] } {
  const nodes = new Map(map.nodes.map(node => [node.ieee, node])), near = new Map<string, Map<string, number>>();
  // Both ends say how well they hear the other; the worst of the two is what counts.
  for (const { from, to, lqi } of map.links) if (nodes.has(from) && nodes.has(to) && from !== to) for (const [a, b] of [[from, to], [to, from]]) {
    if (!near.has(a)) near.set(a, new Map());
    near.get(a)!.set(b, Math.min(lqi, near.get(a)!.get(b) ?? 255));
  }
  const relays = (id: string) => nodes.get(id)?.type !== "EndDevice";
  // Without a coordinator, as in Thread, the best connected router goes in the middle.
  const middle = map.nodes.find(node => node.type === "Coordinator") || [...map.nodes].filter(node => relays(node.ieee)).sort((a, b) => (near.get(b.ieee)?.size || 0) - (near.get(a.ieee)?.size || 0))[0] || map.nodes[0];
  const spots = new Map<string, Spot>(); if (!middle) return { spots, rings: [] };
  const cost = new Map([[middle.ieee, 0]]), parent = new Map<string, string>(), done = new Set<string>();
  for (;;) {
    let at: string | undefined; for (const [id, value] of cost) if (!done.has(id) && (at === undefined || value < cost.get(at)!)) at = id;
    if (at === undefined) break; done.add(at);
    // A device on a battery does not pass on messages of others.
    if (at !== middle.ieee && !relays(at)) continue;
    for (const [other, lqi] of near.get(at) || []) { const value = cost.get(at)! + 1 + (255 / Math.max(lqi, 5)) ** 1.5; if (value < (cost.get(other) ?? Infinity)) { cost.set(other, value); parent.set(other, at); } }
  }
  const children = new Map<string, string[]>(); for (const [id, up] of parent) children.set(up, [...children.get(up) || [], id]);
  const leaves = new Map<string, number>(), count = (id: string): number => { const value = (children.get(id) || []).reduce((sum, child) => sum + count(child), 0) || 1; leaves.set(id, value); return value; }; count(middle.ieee);
  let rings = 0; const lost = map.nodes.filter(node => !cost.has(node.ieee));
  const place = (id: string, depth: number, start: number, end: number) => {
    rings = Math.max(rings, depth); const angle = (start + end) / 2, up = parent.get(id);
    spots.set(id, { node: nodes.get(id)!, x: 0, y: 0, depth, angle, ...(up ? { parent: up, lqi: near.get(up)!.get(id) } : {}) });
    let from = start; const all = (children.get(id) || []).sort((a, b) => leaves.get(b)! - leaves.get(a)! || a.localeCompare(b)), sum = all.reduce((s, child) => s + leaves.get(child)!, 0);
    for (const child of all) { const to = from + (end - start) * leaves.get(child)! / sum; place(child, depth + 1, from, to); from = to; }
  };
  place(middle.ieee, 0, -Math.PI / 2, Math.PI * 1.5);
  lost.forEach((node, i) => spots.set(node.ieee, { node, x: 0, y: 0, depth: -1, angle: -Math.PI / 2 + (i + .5) / lost.length * Math.PI * 2 }));
  // What nobody hears hangs just outside the rings.
  const total = Math.max(rings + (lost.length ? .5 : 0), 1);
  for (const spot of spots.values()) { const r = (spot.depth < 0 ? total : spot.depth) / total; spot.x = Math.cos(spot.angle) * r; spot.y = Math.sin(spot.angle) * r; }
  return { spots, rings: Array.from({ length: rings }, (_, i) => (i + 1) / total) };
}
