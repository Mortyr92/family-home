// The buttons on the screen, over the picture of the house: what they show, what a tap does and where they are.
// They are not part of the 3D, so they stay where they are when you turn the house. How they look is in button-layer.ts.
import { closedOf, isGone, itemOn, type State, type States } from "./devices";
import { covers, type House } from "./house";

export type ButtonShape = "round" | "square" | "push";
export type ButtonSize = "s" | "m" | "l";
/** `x` and `y` are where its middle is, from 0 to 1 of the free part of the screen: 0 and 1 are at the edge, on every screen. */
export type HouseButton = { id: string; shape: ButtonShape; size: ButtonSize; color: string; x: number; y: number; entity?: string; name?: string; icon?: string; /** Its name below it. */ label?: boolean; /** Whether a tap works the device at once or shows its card. */ tap?: "act" | "card" };
type Linked = Pick<HouseButton, "entity" | "tap" | "icon">;

export type Knob = { on: boolean; gone: boolean; /** How bright a lamp is or how far a shutter is closed, from 0 to 1: the ring around it. */ level?: number; /** A shutter that moves. */ moving: boolean; icon: string };
export type Act = { domain: string; service: string; data: Record<string, unknown> };

/** What a button can be linked to. */
export const buttonDomains = ["light", "switch", "cover", "scene", "script", "input_boolean", "fan", "media_player", "button", "input_button", "group", "humidifier", "siren", "climate", "lock", "vacuum", "alarm_control_panel"];
export const buttonSizes: Record<ButtonSize, { px: number; en: string; nl: string }> = { s: { px: 46, en: "Small", nl: "Klein" }, m: { px: 58, en: "Normal", nl: "Normaal" }, l: { px: 74, en: "Large", nl: "Groot" } };
export const buttonShapes: Record<ButtonShape, { en: string; nl: string; color: string; icon: string }> = { round: { en: "Round button", nl: "Ronde knop", color: "#ffae3b", icon: "mdi:lightbulb-on" }, square: { en: "Square button", nl: "Vierkante knop", color: "#4aa8ff", icon: "mdi:window-shutter" }, push: { en: "Push button", nl: "Drukknop", color: "#ff7a59", icon: "mdi:power" } };
/** To choose from; any other icon of Home Assistant can be typed in. */
export const buttonIcons = "lightbulb lightbulb-group ceiling-light floor-lamp desk-lamp lamp chandelier wall-sconce led-strip-variant string-lights outdoor-lamp window-shutter curtains blinds roller-shade storefront garage gate door-open power power-socket-eu toggle-switch fan television speaker music movie-open sofa bed coffee shower pine-tree weather-night white-balance-sunny palette star home play thermostat robot-vacuum air-humidifier bullhorn lock shield-home cctv gesture-tap-button".split(" ").map(name => `mdi:${name}`);
export const buttonColors = ["#ffae3b", "#ff7a59", "#f26fa0", "#9b7bff", "#4aa8ff", "#2fc7b5", "#6ccf5f", "#f4f1ea"];

const domainOf = (entity: string) => entity.split(".")[0];
/** These have no state of their own: Home Assistant says "unknown" until they are used for the first time. */
const stateless = (entity: string) => ["scene", "button", "input_button"].includes(domainOf(entity));
const missing = (states: States, entity?: string) => !!entity && (stateless(entity) ? !states[entity] || states[entity]!.state === "unavailable" : isGone(states, entity));
/** Opening these by accident lets somebody in. */
const isEntrance = (state?: State) => ["garage", "gate", "door"].includes(state?.attributes.device_class);

/** The icon that belongs to a device, also by how it is right now. */
export function knobIcon(states: States, entity?: string, on = false): string {
  const state = entity ? states[entity] : undefined, kind = state?.attributes.device_class; if (!entity) return "mdi:link-variant-plus";
  if (state?.attributes.icon) return state.attributes.icon;
  switch (domainOf(entity)) {
    case "light": return Array.isArray(state?.attributes.entity_id) ? "mdi:lightbulb-group" : on ? "mdi:lightbulb-on" : "mdi:lightbulb";
    case "cover": { const open = state?.state !== "closed"; return ({ garage: open ? "mdi:garage-open" : "mdi:garage", gate: open ? "mdi:gate-open" : "mdi:gate", door: open ? "mdi:door-open" : "mdi:door-closed", curtain: open ? "mdi:curtains" : "mdi:curtains-closed", awning: "mdi:storefront", blind: open ? "mdi:blinds-open" : "mdi:blinds", shade: open ? "mdi:roller-shade" : "mdi:roller-shade-closed" } as Record<string, string>)[kind] || (open ? "mdi:window-shutter-open" : "mdi:window-shutter"); }
    case "switch": return kind === "outlet" ? "mdi:power-socket-eu" : "mdi:power";
    case "media_player": return kind === "tv" ? "mdi:television" : "mdi:speaker";
    case "lock": return state?.state === "locked" ? "mdi:lock" : "mdi:lock-open-variant";
    default: return ({ scene: "mdi:palette", script: "mdi:play", input_boolean: "mdi:toggle-switch", fan: "mdi:fan", group: "mdi:lightbulb-group", humidifier: "mdi:air-humidifier", siren: "mdi:bullhorn", climate: "mdi:thermostat", vacuum: "mdi:robot-vacuum", alarm_control_panel: "mdi:shield-home", camera: "mdi:cctv" } as Record<string, string>)[domainOf(entity)] || "mdi:gesture-tap-button";
  }
}
/** Shutters that say open when they are closed. */
export const turnedAround = (house?: House) => new Set((house?.floors || []).flatMap(floor => floor.openings.flatMap(opening => covers(opening).filter(cover => cover?.invert && cover.entity).map(cover => cover!.entity!))));

export function knobOf(states: States, item: Linked, inverted = false): Knob {
  const { entity } = item, state = entity ? states[entity] : undefined, gone = !entity || missing(states, entity), show = (on: boolean, more: Partial<Knob> = {}): Knob => ({ on, gone, moving: false, icon: item.icon || knobIcon(states, entity, on), ...more });
  if (!entity || !state || gone) return show(false);
  if (domainOf(entity) === "cover") {
    const closed = closedOf(states, entity, inverted), level = isEntrance(state) ? 1 - closed : closed;
    return show(level > 0.01, { level, moving: state.state === "opening" || state.state === "closing" });
  }
  if (stateless(entity)) return show(false);
  if (domainOf(entity) === "lock") return show(state.state === "unlocked" || state.state === "open");
  if (domainOf(entity) === "alarm_control_panel") return show(state.state !== "disarmed");
  if (domainOf(entity) === "vacuum") return show(["cleaning", "returning"].includes(state.state));
  const on = itemOn(states, { entity }), a = state.attributes, level = !on ? undefined : domainOf(entity) === "light" && typeof a.brightness === "number" ? Math.max(a.brightness / 255, 0.02) : domainOf(entity) === "fan" && typeof a.percentage === "number" ? a.percentage / 100 : 1;
  return show(on, { level });
}

/** Whether a tap can work this device at once. A lock, the alarm and a thermostat always open their card. */
export const canAct = (entity?: string) => !!entity && !["climate", "lock", "vacuum", "alarm_control_panel"].includes(domainOf(entity)) && buttonDomains.includes(domainOf(entity));
/** Without a choice: everything at once, but a garage door or gate first shows its card. */
export const actsByItself = (states: States, item: Linked) => canAct(item.entity) && (item.tap ? item.tap === "act" : !isEntrance(states[item.entity!]));
/** What a tap tells Home Assistant to do, or nothing when it shows the card. */
export function knobAct(states: States, item: Linked): Act | undefined {
  const entity = item.entity, state = entity ? states[entity] : undefined; if (!entity || !state || missing(states, entity) || !actsByItself(states, item)) return undefined;
  const act = (domain: string, service: string): Act => ({ domain, service, data: { entity_id: entity } }), features = Number(state.attributes.supported_features) || 0;
  switch (domainOf(entity)) {
    case "cover": {
      // The same button stops it, as on a remote control.
      if (["opening", "closing"].includes(state.state) && features & 8) return act("cover", "stop_cover");
      if (state.state === "opening") return act("cover", "close_cover"); if (state.state === "closing") return act("cover", "open_cover");
      return act("cover", closedOf(states, entity) > 0.5 ? "open_cover" : "close_cover");
    }
    case "scene": case "script": return act(domainOf(entity), state.state === "on" ? "turn_off" : "turn_on");
    case "button": case "input_button": return act(domainOf(entity), "press");
    case "media_player": return ["off", "standby"].includes(state.state) ? act("media_player", "turn_on") : features & 256 ? act("media_player", "turn_off") : act("media_player", "media_play_pause");
    default: return act("homeassistant", itemOn(states, { entity }) ? "turn_off" : "turn_on");
  }
}

/* ---- where they are ---- */

/** The screen in pixels; `top` and `bottom` are taken by other things. */
export type Area = { w: number; h: number; top: number; bottom: number };
type Point = [number, number];
const EDGE = 12, GAP = 8, NAME = 22, WIDE = 92;
export const sizeOf = (button: Pick<HouseButton, "size">) => buttonSizes[button.size]?.px ?? buttonSizes.m.px;
/** As wide as its name can be. With names all buttons are in one line along the edge, also those without. */
const column = (all: HouseButton[]) => Math.max(...all.map(button => button.label ? WIDE : sizeOf(button)), 0);
/** How far the middle of a button can go. */
function range(button: HouseButton, all: HouseButton[], area: Area): [number, number, number, number] {
  const half = column(all.some(other => other.id === button.id) ? all : [...all, button]) / 2, tall = Math.max(...all.map(sizeOf), sizeOf(button)) / 2, x = EDGE + half, y = area.top + EDGE + tall;
  return [x, y, Math.max(area.w - EDGE - half, x), Math.max(area.h - area.bottom - EDGE - tall - (button.label ? NAME : 0), y)];
}
export const toPoint = (button: HouseButton, all: HouseButton[], area: Area): Point => { const [x0, y0, x1, y1] = range(button, all, area); return [x0 + (x1 - x0) * button.x, y0 + (y1 - y0) * button.y]; };
const part = (value: number, low: number, high: number) => high > low ? Math.round(Math.min(Math.max((value - low) / (high - low), 0), 1) * 10000) / 10000 : 0;
export const toPart = (button: HouseButton, [x, y]: Point, all: HouseButton[], area: Area) => { const [x0, y0, x1, y1] = range(button, all, area); return { x: part(x, x0, x1), y: part(y, y0, y1) }; };
type Box = { x: number; top: number; end: number; half: number };
const boxOf = (button: HouseButton, [x, y]: Point): Box => { const r = sizeOf(button) / 2; return { x, top: y - r, end: y + r + (button.label ? NAME : 0), half: button.label ? WIDE / 2 : r }; };
const meets = (a: Box, b: Box) => Math.abs(a.x - b.x) < a.half + b.half + GAP - 0.5 && a.top < b.end + GAP - 0.5 && b.top < a.end + GAP - 0.5;
/** The closest free place. A button at an edge moves along that edge first. */
function settle(button: HouseButton, want: Point, taken: Box[], all: HouseButton[], area: Area): Point {
  const fits = (at: Point) => { const box = boxOf(button, at); return !taken.some(other => meets(box, other)); }; if (fits(want)) return want;
  const [x0, y0, x1, y1] = range(button, all, area), side = want[0] - x0 < 2 || x1 - want[0] < 2, flat = !side && (want[1] - y0 < 2 || y1 - want[1] < 2), steps = (low: number, high: number, at: number) => { const list = [at, low, high]; for (let v = low; v < high; v += 6) list.push(v); return list; };
  // Right next to another one is a good place, so those are tried too.
  const r = sizeOf(button) / 2, name = button.label ? NAME : 0, half = button.label ? WIDE / 2 : r, inside = (v: number, low: number, high: number) => v >= low && v <= high, xs = [...steps(x0, x1, want[0]), ...taken.flatMap(b => [b.x, b.x - b.half - GAP - half, b.x + b.half + GAP + half])].filter(x => inside(x, x0, x1)), ys = [...steps(y0, y1, want[1]), ...taken.flatMap(b => [b.end + GAP + r, b.top - GAP - name - r])].filter(y => inside(y, y0, y1));
  let best: Point | undefined, least = Infinity;
  for (const x of xs) for (const y of ys) { const dx = Math.abs(x - want[0]), dy = Math.abs(y - want[1]), cost = side ? dy + dx * 4 : flat ? dx + dy * 4 : Math.hypot(dx, dy); if (cost < least && fits([x, y])) { least = cost; best = [x, y]; } }
  return best || want;
}
/** Where every button is on this screen. On a small one they would lie on top of each other, so there they make room. */
export function arrange(all: HouseButton[], area: Area): Map<string, Point> {
  const out = new Map<string, Point>(), taken: Box[] = []; for (const button of all) { const at = settle(button, toPoint(button, all, area), taken, all, area); out.set(button.id, at); taken.push(boxOf(button, at)); } return out;
}
/** Where a button ends up when it is let go here: not on top of another one. */
export function dropAt(button: HouseButton, at: Point, all: HouseButton[], area: Area) {
  const others = all.filter(other => other.id !== button.id), places = arrange(others, area), list = [...others, button], [x0, y0, x1, y1] = range(button, list, area), want: Point = [Math.min(Math.max(at[0], x0), x1), Math.min(Math.max(at[1], y0), y1)];
  return toPart(button, settle(button, want, others.map(other => boxOf(other, places.get(other.id)!)), list, area), list, area);
}
/** While it is dragged it clicks to the edge, and in line with the others. */
export function snapTo(button: HouseButton, [x, y]: Point, all: HouseButton[], area: Area): Point {
  const others = all.filter(other => other.id !== button.id), [x0, y0, x1, y1] = range(button, all, area), places = [...arrange(others, area).values()], near = (value: number, low: number, high: number, lines: number[]) => { value = Math.min(Math.max(value, low), high); if (value - low < 18) return low; if (high - value < 18) return high; const line = lines.filter(l => Math.abs(l - value) < 8 && l >= low && l <= high).sort((a, b) => Math.abs(a - value) - Math.abs(b - value))[0]; return line ?? value; };
  return [near(x, x0, x1, places.map(p => p[0])), near(y, y0, y1, places.map(p => p[1]))];
}
