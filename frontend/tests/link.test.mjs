// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
const { emptyFloor } = await import("../src/house.ts");
const { machineOf, stageOf } = await import("../src/devices.ts");
const { accept, proposals } = await import("../src/link.ts");

const state = (id, value, attributes = {}) => [id, { entity_id: id, state: String(value), attributes: { friendly_name: id, ...attributes } }];
// A washing machine with WashData, as Home Assistant gives it.
const wash = (value = "running", more = {}) => Object.fromEntries([
  state("sensor.wasmachine_state", value), state("binary_sensor.wasmachine_running", value === "running" ? "on" : "off"), state("sensor.wasmachine_program", "Katoen 40", {}), state("sensor.wasmachine_current_phase", "Spin"),
  state("sensor.wasmachine_time_remaining", 42, { unit_of_measurement: "min" }), state("sensor.wasmachine_progress", 65, { unit_of_measurement: "%" }), state("sensor.wasmachine_current_power", 1800, { device_class: "power", unit_of_measurement: "W" }), ...Object.entries(more)]);
const registry = { entities: Object.fromEntries(["sensor.wasmachine_state", "binary_sensor.wasmachine_running", "sensor.wasmachine_program", "sensor.wasmachine_current_phase", "sensor.wasmachine_time_remaining", "sensor.wasmachine_progress", "sensor.wasmachine_current_power"].map(id => [id, { device_id: "wm", platform: "ha_washdata" }])), devices: { wm: { name: "Wasmachine", area_id: "bijkeuken" } }, areas: { bijkeuken: { area_id: "bijkeuken", name: "Bijkeuken" } } };

test("what a washing machine does, from WashData", () => {
  const now = machineOf(wash(), registry, "binary_sensor.wasmachine_running");
  assert.deepEqual({ ...now, ids: now.ids.length }, { stage: "run", status: "sensor.wasmachine_state", left: 42, progress: 65, program: "Katoen 40", phase: "Spin", ids: 7 });
  for (const [value, stage] of [["idle", "idle"], ["off", "off"], ["user_paused", "pause"], ["clean", "done"], ["finished", "done"], ["anti_wrinkle", "run"], ["delay_wait", "wait"], ["starting", "run"]]) assert.equal(machineOf(wash(value), registry, "sensor.wasmachine_state").stage, stage, value);
  assert.equal(machineOf(wash("finished"), registry, "sensor.wasmachine_state").left, undefined); assert.equal(machineOf(wash("finished"), registry, "sensor.wasmachine_state").progress, 100);
  assert.equal(machineOf(wash("detecting"), registry, "sensor.wasmachine_state").program, "Katoen 40"); assert.equal(stageOf("Program Running"), "run");
});

test("a machine on a smart plug, or with a brand of its own", () => {
  const plug = Object.fromEntries([state("switch.droger", "on"), state("sensor.droger_power", 4, { device_class: "power", unit_of_measurement: "W" })]), reg = { entities: { "switch.droger": { device_id: "d" }, "sensor.droger_power": { device_id: "d" } } };
  assert.equal(machineOf(plug, reg, "switch.droger").stage, "idle"); plug["sensor.droger_power"].state = "650"; assert.equal(machineOf(plug, reg, "switch.droger").stage, "run"); plug["switch.droger"].state = "off"; plug["sensor.droger_power"].state = "0"; assert.equal(machineOf(plug, reg, "switch.droger").stage, "off");
  // Home Connect: an operation state, and a time when it is ready.
  const ready = new Date(Date.now() + 30 * 60000).toISOString(), hc = Object.fromEntries([state("sensor.vaatwasser_operation_state", "run"), state("sensor.vaatwasser_program_finish_time", ready, { device_class: "timestamp" })]);
  const at = machineOf(hc, { entities: { "sensor.vaatwasser_operation_state": { device_id: "v", translation_key: "operation_state" }, "sensor.vaatwasser_program_finish_time": { device_id: "v", translation_key: "program_finish_time" } } }, "sensor.vaatwasser_operation_state");
  assert.equal(at.stage, "run"); assert.ok(Math.abs(at.left - 30) < 0.2);
  assert.deepEqual(machineOf({}, {}, "sensor.gone").stage, "off"); assert.deepEqual(machineOf(wash(), registry, undefined).stage, "off");
});

const square = (id, name, x, y, w, d, more = {}) => ({ id, name, floor: "wood", wall: "#ffffff", points: [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], ...more });
function house() {
  const floor = { ...emptyFloor("Begane grond"), id: "f" };
  floor.rooms = [square("r1", "Woonkamer", 0, 0, 5, 4), square("r2", "Bijkeuken", 5, 0, 3, 4), square("r3", "Hal", 0, 4, 3, 2)];
  floor.items = [{ id: "w", kind: "washer", x: 6, y: 1, w: 0.6, d: 0.6, h: 0.85, angle: 0, color: "#eee" }, { id: "tv", kind: "tv", x: 2, y: 0.2, w: 1.3, d: 0.08, h: 0.75, angle: 0, color: "#111" }, { id: "a", kind: "airco", x: 2.5, y: 3.8, w: 0.9, d: 0.23, h: 0.3, angle: 180, color: "#fff" }];
  floor.lamps = [1, 2, 3].map(i => ({ id: `s${i}`, kind: "spot", x: i, y: 2, z: -0.02, beam: 120, angle: 0, length: 0, lumen: 400 })).concat([{ id: "p", kind: "pendant", x: 4, y: 3, z: 1.7, beam: 150, angle: 0, length: 0, lumen: 900 }, { id: "h", kind: "ceiling", x: 1.5, y: 5, z: -0.1, beam: 180, angle: 0, length: 0, lumen: 900 }]);
  floor.openings = [{ id: "o", kind: "window", x: 2, y: 0, width: 1.4, height: 1.3, sill: 0.9, cover: { kind: "shutter" } }];
  return { version: 1, north: 0, outside: { wall: "brick", color: "#a67466", frame: "#2c2e33", door: "#2f4f49" }, floors: [floor] };
}

test("rooms, a washing machine, lamps, a TV and a shutter are found by their area and names", () => {
  const states = { ...wash(), ...Object.fromEntries([state("light.woonkamer_spots", "on"), state("light.eettafel_hanglamp", "off"), state("light.hal", "off"), state("media_player.lg_tv", "off"), state("climate.daikin", "cool"),
    state("cover.rolluik_voorkant", "open"), state("sensor.woonkamer_temperatuur", 20.5, { device_class: "temperature" }), state("sensor.wasmachine_plug_temperature", 30, { device_class: "temperature" }), state("light.hue_group", "on", { entity_id: ["light.woonkamer_spots"] })]) };
  const reg = { ...registry, areas: { ...registry.areas, woonkamer: { area_id: "woonkamer", name: "Woonkamer" }, hal: { area_id: "hal", name: "Hal" } },
    entities: { ...registry.entities, ...Object.fromEntries(["light.woonkamer_spots", "light.eettafel_hanglamp", "media_player.lg_tv", "climate.daikin", "cover.rolluik_voorkant", "sensor.woonkamer_temperatuur", "light.hue_group"].map(id => [id, { area_id: "woonkamer" }])), "light.hal": { area_id: "hal" } } };
  const h = house(), list = proposals(h, states, reg), short = list.map(p => [p.type, "ids" in p ? p.ids.join() : p.id, p.area || p.entity]);
  assert.deepEqual(short, [["room", "r1", "woonkamer"], ["room", "r2", "bijkeuken"], ["room", "r3", "hal"], ["sensor", "r1", "sensor.woonkamer_temperatuur"], ["item", "w", "sensor.wasmachine_state"], ["item", "tv", "media_player.lg_tv"], ["item", "a", "climate.daikin"],
    ["lamp", "s1,s2,s3", "light.woonkamer_spots"], ["lamp", "p", "light.eettafel_hanglamp"], ["lamp", "h", "light.hal"], ["cover", "o", "cover.rolluik_voorkant"]]);
  for (const p of list) accept(h, p);
  const f = h.floors[0]; assert.deepEqual([f.rooms.map(r => r.area), f.rooms[0].sensor, f.items.map(i => i.entity), f.lamps.map(l => l.entity), f.openings[0].cover.entity], [["woonkamer", "bijkeuken", "hal"], "sensor.woonkamer_temperatuur", ["sensor.wasmachine_state", "media_player.lg_tv", "climate.daikin"], ["light.woonkamer_spots", "light.woonkamer_spots", "light.woonkamer_spots", "light.eettafel_hanglamp", "light.hal"], "cover.rolluik_voorkant"]);
  // Once linked there is nothing more to find, and what was linked by hand is not changed.
  assert.deepEqual(proposals(h, states, reg), []);
});

test("nothing is guessed when it is not clear", () => {
  const states = Object.fromEntries([state("light.a", "on"), state("light.b", "on"), state("media_player.one", "off"), state("media_player.two", "off"), state("cover.one", "open"), state("cover.two", "open")]);
  const reg = { areas: { woonkamer: { area_id: "woonkamer", name: "Woonkamer" } }, entities: Object.fromEntries(Object.keys(states).map(id => [id, { area_id: "woonkamer" }])) };
  const h = house(); h.floors[0].rooms[0].area = "woonkamer"; h.floors[0].rooms[0].name = "Zitkamer";
  const list = proposals(h, states, reg);
  assert.deepEqual(list.filter(p => p.type !== "room").map(p => p.type), [], "two lights without a kind in their name, two TVs, two shutters");
  // A washing machine elsewhere in the house is found by its name, also without an area.
  const far = proposals(house(), wash(), { entities: Object.fromEntries(Object.entries(registry.entities)), devices: { wm: { name: "Wasmachine" } } }).filter(p => p.type === "item");
  assert.deepEqual(far.map(p => p.entity), ["sensor.wasmachine_state"]);
});

test("air sensors of an area go to its room, one of each kind, and not humidity alone", () => {
  const states = Object.fromEntries([state("sensor.slaap_co2", 800, { device_class: "carbon_dioxide" }), state("sensor.slaap_vocht", 50, { device_class: "humidity" }), state("sensor.buiten_pm25", 9, { device_class: "pm25" }), state("sensor.hal_vocht", 55, { device_class: "humidity" })]);
  const reg = { areas: { woonkamer: { area_id: "woonkamer", name: "Woonkamer" }, hal: { area_id: "hal", name: "Hal" } }, entities: { "sensor.slaap_co2": { area_id: "woonkamer" }, "sensor.slaap_vocht": { area_id: "woonkamer" }, "sensor.buiten_pm25": { area_id: "woonkamer" }, "sensor.hal_vocht": { area_id: "hal" } } };
  const h = house(), air = proposals(h, states, reg).filter(p => p.type === "air");
  assert.deepEqual(air.map(p => [p.id, p.entities]), [["r1", ["sensor.slaap_co2", "sensor.slaap_vocht"]]]);
  accept(h, air[0]); assert.deepEqual(h.floors[0].rooms[0].air, ["sensor.slaap_co2", "sensor.slaap_vocht"]);
});
