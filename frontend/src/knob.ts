// The buttons in the 3D house: what they show and what a tap does. How they look is in knob-mesh.ts.
import { closedOf, isGone, itemOn, type State, type States } from "./devices";
import { covers, type House, type Item } from "./house";
import { isKnob, knobKinds } from "./items";
export { isKnob, knobKinds };

export type Knob = { on: boolean; gone: boolean; /** How bright a lamp is or how far a shutter is closed, from 0 to 1: the ring around it. */ level?: number; /** A shutter that moves. */ moving: boolean; icon: string };
export type Act = { domain: string; service: string; data: Record<string, unknown> };

/** What a button can be linked to. */
export const knobDomains = ["light", "switch", "cover", "scene", "script", "input_boolean", "fan", "media_player", "button", "input_button", "group", "humidifier", "siren", "climate", "lock", "vacuum", "alarm_control_panel"];
export const knobSizes: { w: number; en: string; nl: string }[] = [{ w: 0.34, en: "Small", nl: "Klein" }, { w: 0.5, en: "Normal", nl: "Normaal" }, { w: 0.7, en: "Large", nl: "Groot" }];
export const knobColors = ["#ffae3b", "#ff7a59", "#f26fa0", "#9b7bff", "#4aa8ff", "#2fc7b5", "#6ccf5f", "#f4f1ea"];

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

export function knobOf(states: States, item: Pick<Item, "entity" | "icon">, inverted = false): Knob {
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
  const on = itemOn(states, item), a = state.attributes, level = !on ? undefined : domainOf(entity) === "light" && typeof a.brightness === "number" ? Math.max(a.brightness / 255, 0.02) : domainOf(entity) === "fan" && typeof a.percentage === "number" ? a.percentage / 100 : 1;
  return show(on, { level });
}

/** Whether a tap can work this device at once. A lock, the alarm and a thermostat always open their card. */
export const canAct = (entity?: string) => !!entity && !["climate", "lock", "vacuum", "alarm_control_panel"].includes(domainOf(entity)) && knobDomains.includes(domainOf(entity));
/** Without a choice: everything at once, but a garage door or gate first shows its card. */
export const actsByItself = (states: States, item: Pick<Item, "entity" | "tap">) => canAct(item.entity) && (item.tap ? item.tap === "act" : !isEntrance(states[item.entity!]));
/** What a tap tells Home Assistant to do, or nothing when it shows the card. */
export function knobAct(states: States, item: Pick<Item, "entity" | "tap">): Act | undefined {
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
    default: return act("homeassistant", itemOn(states, item) ? "turn_off" : "turn_on");
  }
}
