// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
globalThis.window = globalThis;
const { AlarmLink, happenings, lookOf, modeOf, modesOf, needsCode, watched } = await import("../src/alarm.ts");

const state = (value, attributes = {}) => ({ entity_id: "alarm_control_panel.alarmo", state: value, attributes });
const wait = (ms = 5) => new Promise(resolve => setTimeout(resolve, ms));
/** Alarmo as far as this page sees it: a service always succeeds, and what happened comes as a separate message. */
function home(options = {}) {
  const told = [], calls = [], hass = {
    states: { "alarm_control_panel.alarmo": state("disarmed", { supported_features: 11, code_format: null, code_arm_required: false }) },
    callWS: async ({ type }) => { calls.push(type); if (options.missing) throw { code: "unknown_command" }; if (options.starting) throw { code: "unknown_error" }; return { "alarmo/entities": options.entities || [{ entity_id: "alarm_control_panel.alarmo", area_id: "1" }], "alarmo/sensors": { "binary_sensor.window": { entity_id: "binary_sensor.window", type: "window", modes: ["armed_away"] } }, "alarmo/countdown": { delay: 60, remaining: 42.5 } }[type]; },
    callService: async (domain, service, data) => { calls.push([domain, service, data]); if (options.offline) throw new Error("lost"); },
    connection: { subscribeMessage: async (callback, { type }) => { if (type === "alarmo_updated") told.push(callback); return () => told.splice(told.indexOf(callback), 1); } },
  };
  return { hass, calls, told, say: data => told.forEach(callback => callback({ data })) };
}
const context = calls => calls.at(-1)[2].context_id;

test("the screen locks with the alarm, and a restart does not open it", async () => {
  const source = (await import("node:fs")).readFileSync(new URL("../src/alarm-lock.ts", import.meta.url), "utf8"), body = source.slice(source.indexOf("export function locks"), source.indexOf("/** The whole screen"));
  const locks = new Function(`${(await import("node:module")).stripTypeScriptTypes(body).replace("export ", "")}; return locks`)(), lock = { action: "lock" }, some = { action: "lock", modes: ["away", "night"] };
  assert.equal(locks(lock, "yes", "off", undefined, true), false); for (const look of ["on", "busy", "alarm"]) assert.equal(locks(lock, "yes", look, "away", false), true);
  assert.equal(locks({ action: "nothing" }, "yes", "on", "away", true), false);
  assert.equal(locks(some, "yes", "on", "home", false), false); assert.equal(locks(some, "yes", "busy", "night", false), true);
  // Alarmo or Home Assistant is away for a moment: as it was. Alarmo is gone for good: open.
  for (const was of [true, false]) { assert.equal(locks(lock, "searching", "gone", undefined, was), was); assert.equal(locks(lock, "wait", "gone", undefined, was), was); assert.equal(locks(lock, "yes", "gone", undefined, was), was); } assert.equal(locks(lock, "no", "gone", undefined, true), false);
  assert.equal(locks(lock, "yes", "alarm", undefined, false), false, "a smoke alarm while the alarm was off");
});

test("the state, the mode and whether a code is needed", () => {
  assert.deepEqual(["disarmed", "armed_night", "arming", "pending", "triggered", "unavailable"].map(value => lookOf(state(value))), ["off", "on", "busy", "busy", "alarm", "gone"]); assert.equal(lookOf(undefined), "gone");
  assert.deepEqual(["armed_away", "arm_home", "armed_custom_bypass", "disarmed", undefined].map(value => modeOf(value)?.id), ["away", "home", "custom", undefined, undefined]);
  assert.deepEqual(modesOf(state("disarmed", { supported_features: 15 })).map(mode => mode.id), ["away", "home", "night"]);
  assert.equal(needsCode(state("disarmed", { code_format: "number", code_arm_required: true }), "away"), true); assert.equal(needsCode(state("disarmed", { code_format: null, code_arm_required: false }), "away"), false);
  assert.equal(needsCode(state("armed_away", { code_format: "number", code_arm_required: false }), "disarm"), true); assert.equal(needsCode(state("armed_away", { code_format: null }), "disarm"), false);
});

test("an open window and a wrong code are told, though the service itself succeeds", async () => {
  const { hass, calls, say } = home(), link = new AlarmLink(() => {}); link.update(hass); await wait(); assert.equal(link.found, "yes"); assert.ok(link.sensors["binary_sensor.window"]);
  await link.arm("away"); assert.equal(link.busy, true); say({ event: "failed_to_arm", area_id: "1", context_id: context(calls), command: "arm_away", open_sensors: { "binary_sensor.window": "open" } }); assert.deepEqual(link.refusal, { why: "open", mode: "away", sensors: ["binary_sensor.window"] }); assert.equal(link.busy, false);
  await link.arm("away", "1234", true); assert.deepEqual([calls.at(-1)[2].force, calls.at(-1)[2].code, link.refusal], [true, "1234", undefined]); say({ event: "arm", area_id: "1", context_id: context(calls) }); assert.equal(link.busy, false);
  await link.disarm("9999"); say({ event: "invalid_code_provided", area_id: "1", context_id: 1 }); assert.equal(link.refusal, undefined, "a wrong code on another device is not ours"); say({ event: "invalid_code_provided", area_id: "1", context_id: context(calls) }); assert.equal(link.refusal.why, "code");
  // The alarm that fails after the time to leave has no request to belong to, and is told to everyone.
  link.clear(); say({ event: "failed_to_arm", area_id: "1", context_id: null, command: "arm_night", open_sensors: {} }); assert.equal(link.refusal.mode, "night"); link.stop();
});

test("with several areas the alarm above them is used", async () => {
  const { hass, calls, say } = home({ entities: [{ entity_id: "alarm_control_panel.boven", area_id: "1" }, { entity_id: "alarm_control_panel.alarmo", area_id: 0 }] }), link = new AlarmLink(() => {}); link.update(hass); await wait(); assert.equal(link.entity, "alarm_control_panel.alarmo");
  await link.arm("home"); say({ event: "failed_to_arm", area_id: "1", open_sensors: {} }); assert.equal(link.refusal, undefined); say({ event: "failed_to_arm", area_id: null, context_id: context(calls), command: "arm_home", open_sensors: {} }); assert.equal(link.refusal.mode, "home"); link.stop();
});

test("no Alarmo, one that is starting, and no connection", async () => {
  for (const [options, found] of [[{ missing: true }, "no"], [{ starting: true }, "wait"], [{ entities: [] }, "wait"]]) { const link = new AlarmLink(() => {}); link.update(home(options).hass); await wait(); assert.equal(link.found, found); link.stop(); }
  const { hass } = home({ offline: true }), link = new AlarmLink(() => {}); link.update(hass); await wait(); await link.arm("away"); assert.deepEqual([link.refusal.why, link.busy], ["failed", false]); link.stop();
});

test("the clock runs while leaving, skipping it is never possible while coming in, and a restart is noticed", async () => {
  const { hass, calls, told } = home(), link = new AlarmLink(() => {}), set = (value, a = {}) => link.update({ ...hass, states: value ? { "alarm_control_panel.alarmo": state(value, a) } : {} }); link.update(hass); await wait();
  set("arming"); await wait(); assert.ok(Math.abs(link.until - Date.now() - 42500) < 200); await link.now(); assert.deepEqual(calls.at(-1), ["alarmo", "skip_delay", { entity_id: "alarm_control_panel.alarmo" }]);
  set("pending"); const before = calls.filter(Array.isArray).length; await link.now(); assert.equal(calls.filter(Array.isArray).length, before, "this would set off the alarm");
  set("armed_away"); assert.equal(link.until, undefined); const asked = calls.filter(call => call === "alarmo/entities").length; set(undefined); set("armed_away"); await wait(); assert.equal(calls.filter(call => call === "alarmo/entities").length, asked + 1); assert.equal(told.length, 1, "not told twice"); link.stop(); assert.equal(told.length, 0);
});

test("sensors that need attention go first, and the history leaves out what says nothing", () => {
  const sensor = (type, more = {}) => ({ type, modes: ["armed_away"], ...more }), s = (id, value) => [id, { entity_id: id, state: value, attributes: { friendly_name: id.split(".")[1] } }];
  const list = watched({ "binary_sensor.a": sensor("door"), "binary_sensor.b": sensor("window"), "binary_sensor.c": sensor("window"), "binary_sensor.off": sensor("window", { enabled: false }), "binary_sensor.weg": sensor("door") }, Object.fromEntries([s("binary_sensor.a", "off"), s("binary_sensor.b", "on"), s("binary_sensor.c", "off"), s("binary_sensor.off", "on")]));
  assert.deepEqual(list.map(item => [item.id.split(".")[1], item.open, item.gone]), [["weg", false, true], ["b", true, false], ["a", false, false], ["c", false, false]]);
  const past = happenings([{ s: "disarmed", lu: 1 }, { s: "arming", lu: 2 }, { s: "armed_away", lu: 3, a: { changed_by: "Alex" } }, { s: "unavailable", lu: 4 }, { s: "armed_away", lu: 5 }, { s: "triggered", lu: 6, a: { open_sensors: { "binary_sensor.b": "open" } } }, { s: "disarmed", lu: 7 }]);
  assert.deepEqual(past.map(item => [item.state, item.at, item.by, item.sensors.length]), [["disarmed", 7000, undefined, 0], ["triggered", 6000, undefined, 1], ["armed_away", 3000, "Alex", 0]]);
});
