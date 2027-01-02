// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
globalThis.window = globalThis;
const { blindOf, guardOf, seenNow, toJudge } = await import("../src/watch.ts");

const alarm = (state, attributes = {}) => ({ entity_id: "alarm_control_panel.alarmo", state, attributes }), sources = [{ entity: "binary_sensor.yard", action: "alarm" }];

test("whether the cameras guard along now", () => {
  const on = { on: true, sources }, night = { ...on, modes: ["night"] };
  assert.equal(guardOf(undefined, alarm("armed_away")), "off"); assert.equal(guardOf({ on: false, sources }, alarm("armed_away")), "off"); assert.equal(guardOf({ on: true }, alarm("armed_away")), "empty");
  for (const state of ["disarmed", "arming", "unavailable"]) assert.equal(guardOf(on, alarm(state, { arm_mode: "armed_away" })), "ready", state);
  assert.equal(guardOf(on, alarm("armed_away")), "on"); assert.equal(guardOf(on, alarm("triggered", { arm_mode: "armed_night" })), "on");
  assert.equal(guardOf(night, alarm("armed_away")), "rest"); assert.equal(guardOf(night, alarm("armed_night")), "on"); assert.equal(guardOf(on, alarm("triggered")), "ready", "a smoke alarm");
});

test("a camera that sees nobody is told", () => {
  const source = { entity: "binary_sensor.door", cameras: [{ entity: "camera.door", detect: "switch.door_detect" }] }, states = (sensor, detect) => ({ "binary_sensor.door": { state: sensor }, "switch.door_detect": { state: detect } });
  assert.equal(blindOf(states("off", "on"), source), undefined); assert.equal(blindOf(states("off", "off"), source), "detect"); assert.equal(blindOf(states("unavailable", "on"), source), "gone"); assert.equal(blindOf({}, source), "gone");
  // A zone in two cameras still sees somebody with one of them.
  assert.equal(blindOf({ ...states("off", "off"), "switch.other": { state: "on" } }, { ...source, cameras: [...source.cameras, { entity: "camera.other", detect: "switch.other" }] }), undefined);
});

test("what set off the alarm is judged first, and what was judged is not asked again", () => {
  const list = [{ id: "d", at: 40, until: 41, name: "Erf", alarm: false, verdict: null }, { id: "c", at: 30, until: 31, name: "Erf", alarm: true, verdict: null }, { id: "b", at: 20, until: 21, name: "Deur", alarm: true, verdict: "ok" }, { id: "a", at: 10, until: 11, name: "Garage", alarm: false, verdict: null }];
  assert.deepEqual(toJudge(list).map(item => item.id), ["c", "a", "d"]);
  assert.equal(seenNow(list, 60000), "Erf"); assert.equal(seenNow(list, 1e10), ""); assert.equal(seenNow(list.filter(item => item.verdict), 60000), "");
});
