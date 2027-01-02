// Linking the house to Home Assistant by itself: which area a room is, and which device a lamp, a washing machine or a shutter
// is. Only what is clear is suggested; the configurator shows it first, and nothing changes until it is accepted.
import { covers, hasGlass, lampEntities, placeOpenings, type Floor, type House, type Lamp, type LampKind } from "./house";
import { isKnob, itemKinds } from "./items";
import { MACHINES, machineOf, nameOf, type States } from "./devices";
import { airKind } from "./family-news";
import { roomAt, type Registry } from "./rooms";

export type Proposal =
  | { type: "room"; floor: string; id: string; area: string }
  | { type: "sensor"; floor: string; id: string; entity: string }
  | { type: "air"; floor: string; id: string; entities: string[] }
  | { type: "item"; floor: string; id: string; entity: string }
  | { type: "lamp"; floor: string; ids: string[]; entity: string }
  | { type: "cover"; floor: string; id: string; index: 0 | 1; entity: string };

/** Lowercase letters and digits only, so "Bijkeuken" and "bij-keuken" are the same. */
const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "");
const wordsOf = (text: string) => text.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(word => word.length > 1);

/** Other names a kind of thing goes by, in Dutch, English and German. */
const MORE: Record<string, string> = {
  washer: "wasmachine washing washer waschmaschine wasautomaat lave", dryer: "droger dryer trockner wasdroger condensdroger warmtepompdroger", dishwasher: "vaatwasser vaatwasmachine afwasmachine dishwasher spulmaschine geschirrspuler",
  fridge: "koelkast fridge refrigerator kuhlschrank", sidebyside: "koelkast fridge refrigerator", freezer: "vriezer vrieskist freezer", tv: "tv televisie television fernseher", airco: "airco ac airconditioning", aircofloor: "airco ac",
  mobileairco: "airco ac", oven: "oven", microwave: "magnetron microwave", coffeemaker: "koffie coffee espresso", hood: "afzuigkap kap hood", robotvacuum: "robot stofzuiger vacuum roborock", mower: "maaier mower",
  boiler: "cv ketel boiler", charger: "laadpaal charger wallbox", radiator: "radiator verwarming", thermostat: "thermostaat thermostat", camera: "camera", doorbell: "deurbel doorbell",
};
const LAMP_WORDS: Partial<Record<LampKind, string>> = {
  spot: "spot spots spotjes inbouwspot downlight", ceiling: "plafond plafondlamp ceiling", pendant: "hanglamp hang pendant pendel", wall: "wandlamp wand wall", floor: "staande vloerlamp floor",
  table: "tafellamp schemerlamp schemer table", strip: "led ledstrip strip lightstrip", chandelier: "kroonluchter chandelier", track: "rail track", tube: "tl tube", updown: "updown up down gevel buitenlamp",
  bollard: "tuinpaal paal bollard", string: "slinger lichtslinger string", column: "zuil column", gardenspot: "tuinspot tuin garden",
};
const kindWords = (kind: string) => { const k = itemKinds[kind]; return new Set(wordsOf(`${k ? `${k.en} ${k.nl} ${k.find || ""}` : ""} ${MORE[kind] || ""}`).filter(word => word.length > 2)); };
const says = (name: string, words: Set<string>) => { const own = wordsOf(name), joined = plain(name); return own.some(word => words.has(word)) || [...words].some(word => word.length > 4 && joined.includes(word)); };

/** Everything that the page knows about the entities, made easy to ask. */
function lookup(states: States, registry: Registry = {}) {
  const entries = registry.entities || {}, devices = registry.devices || {};
  const visible = (id: string) => { const entry = entries[id]; return !!states[id] && !entry?.hidden && !entry?.entity_category; };
  const areaOf = (id: string) => { const entry = entries[id]; return entry?.area_id || (entry?.device_id ? devices[entry.device_id]?.area_id : undefined) || undefined; };
  const deviceName = (id: string) => { const device = devices[entries[id]?.device_id || ""]; return [device?.name_by_user, device?.name, device?.model].filter(Boolean).join(" "); };
  return { entries, devices, visible, areaOf, deviceName, all: Object.keys(states).filter(visible) };
}

/** What a house could be linked to. Nothing that is already linked is changed, and no device is used twice. */
export function proposals(house: House, states: States, registry: Registry = {}): Proposal[] {
  const out: Proposal[] = [], R = lookup(states, registry), used = new Set<string>(), areasUsed = new Set<string>();
  for (const floor of house.floors) {
    for (const room of floor.rooms) { if (room.area) areasUsed.add(room.area); if (room.sensor) used.add(room.sensor); for (const id of room.air || []) used.add(id); }
    for (const thing of [...floor.items, ...floor.openings]) if (thing.entity) used.add(thing.entity);
    for (const lamp of floor.lamps) for (const id of lampEntities(lamp)) used.add(id);
    for (const opening of floor.openings) for (const cover of covers(opening)) if (cover?.entity) used.add(cover.entity);
    for (const item of floor.items) if (item.entity && MACHINES.includes(item.kind)) for (const id of machineOf(states, registry, item.entity).ids) used.add(id);
  }
  const free = (id: string) => !used.has(id), take = (id: string) => { used.add(id); return id; };

  // Rooms: an area with the same name.
  const areas = Object.values(registry.areas || {}).filter((area): area is { area_id: string; name: string } => !!area);
  const areaOf = new Map<string, string>();
  for (const floor of house.floors) for (const room of floor.rooms) {
    if (room.area) { areaOf.set(room.id, room.area); continue; }
    const name = plain(room.name), found = areas.filter(area => !areasUsed.has(area.area_id) && (plain(area.name) === name || plain(area.area_id) === name));
    if (name.length > 2 && found.length === 1) { areasUsed.add(found[0].area_id); areaOf.set(room.id, found[0].area_id); out.push({ type: "room", floor: floor.id, id: room.id, area: found[0].area_id }); }
  }
  const inArea = (floor: Floor, x: number, y: number) => { const room = roomAt(floor, [x, y]); return room && areaOf.get(room.id); };

  for (const floor of house.floors) {
    // A thermometer for the name of a room, when its area has one.
    for (const room of floor.rooms) {
      const area = areaOf.get(room.id); if (!area || room.sensor || room.outdoor) continue;
      const found = R.all.filter(id => free(id) && id.startsWith("sensor.") && states[id]!.attributes.device_class === "temperature" && R.areaOf(id) === area && !/cpu|battery|batterij|device|chip|water|outdoor|buiten|fridge|koelkast|freezer|vriezer|oven/i.test(`${id} ${nameOf(states, id)} ${R.deviceName(id)}`));
      if (found.length === 1) out.push({ type: "sensor", floor: floor.id, id: room.id, entity: take(found[0]) });
    }
    // The air: CO₂, fine dust, VOC and humidity sensors of its area, one of each kind.
    for (const room of floor.rooms) {
      const area = areaOf.get(room.id); if (!area || room.air?.length || room.outdoor) continue;
      const kinds = new Map<string, string[]>();
      for (const id of R.all) { const kind = airKind(states[id]); if (kind && free(id) && R.areaOf(id) === area && !/outdoor|buiten|fridge|koelkast|freezer|vriezer|weather|weer/i.test(`${id} ${nameOf(states, id)} ${R.deviceName(id)}`)) kinds.set(kind, [...(kinds.get(kind) || []), id]); }
      const entities = [...kinds.values()].filter(list => list.length === 1).map(list => list[0]);
      // Humidity alone says little; only with a real air sensor.
      if (entities.some(id => airKind(states[id]) !== "humidity")) out.push({ type: "air", floor: floor.id, id: room.id, entities: entities.map(take) });
    }

    // Furniture with a device: a washing machine, a TV, an air conditioner.
    const loose = floor.items.filter(item => !item.entity && itemKinds[item.kind]?.device && !isKnob(item.kind));
    for (const item of loose) {
      const kind = itemKinds[item.kind], domains = Array.isArray(kind.device) ? kind.device : undefined, words = kindWords(item.kind), area = inArea(floor, item.x, item.y), machine = MACHINES.includes(item.kind);
      const named = (id: string) => says(`${nameOf(states, id)} ${R.deviceName(id)} ${id.split(".")[1]}`, words);
      let found = R.all.filter(id => free(id) && (!domains || domains.includes(id.split(".")[0])) && (machine ? ["sensor", "binary_sensor", "switch"].includes(id.split(".")[0]) : true));
      // A machine is one device with many entities: its status counts, so it is found once.
      if (machine) found = [...new Set(found.filter(named).map(id => machineOf(states, registry, id).status || id))].filter(free);
      const near = found.filter(id => area && R.areaOf(id) === area), pick = (list: string[]) => {
        const byName = list.filter(named); if (byName.length === 1) return byName[0];
        // Without a name: only the one device of its kind in the room, and only for a kind that says which devices fit.
        const same = loose.filter(other => other.kind === item.kind && inArea(floor, other.x, other.y) === area);
        return !machine && domains && !byName.length && list.length === 1 && same.length === 1 && area ? list[0] : undefined;
      };
      const best = pick(near) ?? (found.filter(named).length === 1 && !found.filter(named).some(id => R.areaOf(id) && area && R.areaOf(id) !== area) ? found.filter(named)[0] : undefined);
      if (best) { out.push({ type: "item", floor: floor.id, id: item.id, entity: take(best) }); if (machine) for (const id of machineOf(states, registry, best).ids) used.add(id); }
    }

    // Lamps: a light of the area whose name says what kind of lamp it is; or the one light left for the one lamp left.
    const lights = (area: string) => R.all.filter(id => free(id) && id.startsWith("light.") && R.areaOf(id) === area && !(states[id]!.attributes.entity_id?.length));
    const rooms = new Map<string, Lamp[]>();
    for (const lamp of floor.lamps) { if (lampEntities(lamp).length) continue; const room = roomAt(floor, [lamp.x, lamp.y]); if (room && areaOf.get(room.id)) rooms.set(room.id, [...(rooms.get(room.id) || []), lamp]); }
    for (const [roomId, lamps] of rooms) {
      const area = areaOf.get(roomId)!; let left = [...lamps];
      for (const id of lights(area)) {
        const name = `${nameOf(states, id)} ${id.split(".")[1]}`, kinds = [...new Set(left.map(lamp => lamp.kind))].filter(kind => LAMP_WORDS[kind] && says(name, new Set(wordsOf(LAMP_WORDS[kind]!))));
        if (kinds.length !== 1) continue;
        const ids = left.filter(lamp => lamp.kind === kinds[0]).map(lamp => lamp.id); left = left.filter(lamp => !ids.includes(lamp.id));
        out.push({ type: "lamp", floor: floor.id, ids, entity: take(id) });
      }
      const rest = lights(area);
      if (left.length && rest.length === 1 && new Set(left.map(lamp => lamp.kind)).size === 1) out.push({ type: "lamp", floor: floor.id, ids: left.map(lamp => lamp.id), entity: take(rest[0]) });
    }

    // Shutters and curtains: only when a room has one window to cover and its area one cover left.
    const slots = new Map<string, { id: string; index: 0 | 1 }[]>();
    for (const placed of placeOpenings(floor)) {
      const o = placed.opening; if (!hasGlass(o.kind)) continue;
      const room = roomAt(floor, [placed.x - placed.run.out[0] * 0.3, placed.y - placed.run.out[1] * 0.3]); if (!room || !areaOf.get(room.id)) continue;
      covers(o).forEach((cover, index) => { if (cover && !cover.entity) slots.set(room.id, [...(slots.get(room.id) || []), { id: o.id, index: index as 0 | 1 }]); });
    }
    for (const [roomId, list] of slots) {
      const found = R.all.filter(id => free(id) && id.startsWith("cover.") && R.areaOf(id) === areaOf.get(roomId) && !/garage|poort|gate/i.test(`${id} ${nameOf(states, id)}`));
      if (list.length === 1 && found.length === 1) out.push({ type: "cover", floor: floor.id, id: list[0].id, index: list[0].index, entity: take(found[0]) });
    }
  }
  return out;
}

/** Make the change that a proposal describes. */
export function accept(house: House, proposal: Proposal) {
  const floor = house.floors.find(floor => floor.id === proposal.floor); if (!floor) return;
  if (proposal.type === "room") { const room = floor.rooms.find(room => room.id === proposal.id); if (room) room.area = proposal.area; }
  else if (proposal.type === "sensor") { const room = floor.rooms.find(room => room.id === proposal.id); if (room) room.sensor = proposal.entity; }
  else if (proposal.type === "air") { const room = floor.rooms.find(room => room.id === proposal.id); if (room) room.air = [...proposal.entities]; }
  else if (proposal.type === "item") { const item = floor.items.find(item => item.id === proposal.id); if (item) item.entity = proposal.entity; }
  else if (proposal.type === "lamp") { for (const lamp of floor.lamps) if (proposal.ids.includes(lamp.id)) lamp.entity = proposal.entity; }
  else { const opening = floor.openings.find(opening => opening.id === proposal.id), cover = opening && covers(opening)[proposal.index]; if (cover) cover.entity = proposal.entity; }
}
/** The key of a proposal, to remember which ones are ticked. */
export const keyOf = (proposal: Proposal) => `${proposal.type}/${proposal.floor}/${"ids" in proposal ? proposal.ids.join(",") : proposal.id}/${"index" in proposal ? proposal.index : ""}`;

