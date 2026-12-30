// Rooms and lamps together: which area of Home Assistant a room is, and which lamps and groups belong to it.
import { area, inside, lampEntities, type Floor, type House, type LampGroup, type Room, type Vec } from "./house";
import { isGone, nameOf, type State, type States } from "./devices";

/** What Home Assistant tells the page about its areas and devices. */
export type Registry = {
  areas?: Record<string, { area_id: string; name: string } | undefined>;
  devices?: Record<string, { area_id?: string | null; name?: string | null; name_by_user?: string | null; model?: string | null; manufacturer?: string | null } | undefined>;
  entities?: Record<string, { area_id?: string | null; device_id?: string | null; hidden?: boolean; entity_category?: string | null; translation_key?: string | null; platform?: string } | undefined>;
};
const lights = (id: string) => ["light", "switch", "input_boolean", "group"].includes(id.split(".")[0]);

/** The name of the area it is linked to; the own name when it is not linked, or the area is gone. */
export const roomName = (room: Room, registry?: Registry) => room.area && registry?.areas?.[room.area]?.name || room.name;
/** The smallest room at a place, so a room in a garden or a room goes first. */
export const roomAt = (floor: Floor, point: Vec) => floor.rooms.filter(room => inside(point, room.points)).sort((a, b) => Math.abs(area(a.points)) - Math.abs(area(b.points)))[0] as Room | undefined;

/** The members of a group of Home Assistant; nothing for an ordinary lamp. */
export function membersOf(state?: State): string[] {
  const members = state?.attributes.entity_id; return Array.isArray(members) ? members.filter((id): id is string => typeof id === "string") : [];
}
/** All groups of lamps that Home Assistant has, by name. */
export const homeGroups = (states: States) => Object.values(states).filter((state): state is State => !!state && ["light", "switch", "group"].includes(state.entity_id.split(".")[0]) && (membersOf(state).some(lights) || !!state.attributes.is_hue_group || !!state.attributes.is_deconz_group)).sort((a, b) => nameOf(states, a.entity_id).localeCompare(nameOf(states, b.entity_id)));

/** A lamp, a group of Home Assistant or an own group, as it is shown and used. */
export type LampRow = { ref: string; name: string; entities: string[]; group: boolean; own: boolean };
export const groupRef = (group: LampGroup) => `group:${group.id}`;
export function rowOf(ref: string, house: House, states: States): LampRow | undefined {
  if (!ref.startsWith("group:")) return { ref, name: nameOf(states, ref), entities: [ref], group: membersOf(states[ref]).length > 0, own: false };
  const group = house.groups?.find(group => groupRef(group) === ref); return group && { ref, name: group.name, entities: group.entities, group: true, own: true };
}

/** The lamps of a room when nothing is chosen: those drawn in it and those of its area, with groups instead of their members. */
export function automatic(room: Room, floor: Floor, house: House, states: States, registry?: Registry): string[] {
  const drawn = floor.lamps.filter(lamp => roomAt(floor, [lamp.x, lamp.y])?.id === room.id).flatMap(lampEntities);
  const placed = room.area ? Object.entries(registry?.entities || {}).filter(([id, entry]) => entry && id.startsWith("light.") && states[id] && !entry.hidden && !entry.entity_category && (entry.area_id || (entry.device_id && registry?.devices?.[entry.device_id]?.area_id)) === room.area).map(([id]) => id).sort((a, b) => nameOf(states, a).localeCompare(nameOf(states, b))) : [];
  let refs = [...new Set([...drawn, ...placed])];
  const inside = new Set(refs.flatMap(id => membersOf(states[id]))); refs = refs.filter(id => !inside.has(id));
  for (const group of house.groups || []) if (group.entities.length > 1 && group.entities.every(id => refs.includes(id))) { const at = refs.findIndex(id => group.entities.includes(id)); refs[at] = groupRef(group); refs = refs.filter(id => !group.entities.includes(id)); }
  return refs;
}
export const roomRows = (room: Room, floor: Floor, house: House, states: States, registry?: Registry) => (room.lights || automatic(room, floor, house, states, registry)).map(ref => rowOf(ref, house, states)).filter((row): row is LampRow => !!row);

/** Whether a lamp or group is on, and how bright its lamps are together, in percent. */
export function rowState(row: LampRow, states: States) {
  const all = row.entities.map(id => states[id]), on = all.filter(state => state?.state === "on") as State[], bright = on.filter(state => typeof state.attributes.brightness === "number");
  const dimmable = row.entities.filter(id => id.startsWith("light.") && ((states[id]?.attributes.supported_color_modes as string[] | undefined) || []).some(mode => mode !== "onoff"));
  return { on: on.length > 0, gone: row.entities.every(id => isGone(states, id)), dimmable, level: on.length ? bright.length ? Math.max(1, Math.round(bright.reduce((sum, state) => sum + state.attributes.brightness, 0) / bright.length / 2.55)) : 100 : 0 };
}
