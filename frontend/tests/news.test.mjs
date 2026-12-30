// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
const { airOfRoom, airWords, barChips, familyNews, homeNews, reading } = await import("../src/family-news.ts");
const nl = (en, nl_) => nl_;
const state = (id, value, attributes = {}) => [id, { entity_id: id, state: String(value), attributes: { friendly_name: id.split(".")[1], ...attributes } }];

test("the air in a room: good, not so good and bad, with advice", () => {
  const states = Object.fromEntries([state("sensor.slaapkamer_co2", 1520, { device_class: "carbon_dioxide", unit_of_measurement: "ppm" }), state("sensor.slaapkamer_vocht", 55, { device_class: "humidity", unit_of_measurement: "%" }), state("sensor.badkamer_vocht", 83, { device_class: "humidity", unit_of_measurement: "%" }),
    state("sensor.kamer_pm25", 20, { device_class: "pm25", unit_of_measurement: "µg/m³" }), state("sensor.voc_index", 90), state("sensor.droog", 24, { device_class: "humidity", unit_of_measurement: "%" }), state("sensor.temp", 21, { device_class: "temperature" })]);
  const bed = airOfRoom(states, ["sensor.slaapkamer_co2", "sensor.slaapkamer_vocht"]);
  assert.deepEqual([bed.level, bed.worst.kind, bed.readings.length], [2, "co2", 2]); assert.equal(airWords(bed.worst, nl).advice, "Te veel CO₂: zet nu een raam open");
  assert.equal(airOfRoom(states, ["sensor.badkamer_vocht"]).level, 2); assert.match(airWords(airOfRoom(states, ["sensor.badkamer_vocht"]).worst, nl).advice, /Te vochtig/);
  assert.equal(airOfRoom(states, ["sensor.kamer_pm25"]).level, 1); assert.equal(reading(states, "sensor.voc_index").level, 0); assert.equal(reading(states, "sensor.temp"), undefined);
  const dry = reading(states, "sensor.droog"); assert.deepEqual([dry.level, dry.low], [1, true]); assert.match(airWords(dry, nl).advice, /droog/);
  assert.deepEqual(airOfRoom(states, []), { level: 0, readings: [], worst: undefined }); assert.equal(airOfRoom({}, ["sensor.gone"]).level, 0);
});

test("news of the house: machines, bad air and the alarm, worst first", () => {
  const states = Object.fromEntries([state("sensor.wm_state", "running"), state("sensor.wm_time_remaining", 140, { unit_of_measurement: "min" }), state("sensor.wm_program", "Katoen 40"), state("sensor.dr_state", "clean"),
    state("sensor.co2", 1100, { device_class: "carbon_dioxide", unit_of_measurement: "ppm" }), state("alarm_control_panel.alarmo", "armed_away")]);
  const registry = { entities: { "sensor.wm_state": { device_id: "w" }, "sensor.wm_time_remaining": { device_id: "w" }, "sensor.wm_program": { device_id: "w" }, "sensor.dr_state": { device_id: "d" } }, areas: { slaap: { name: "Slaapkamer" } } };
  const house = { floors: [{ rooms: [{ id: "r", name: "Kamer", area: "slaap", air: ["sensor.co2"] }], items: [{ id: "a", kind: "washer", entity: "sensor.wm_state" }, { id: "b", kind: "dryer", entity: "sensor.dr_state" }, { id: "c", kind: "sofa" }] }] };
  const news = homeNews(house, states, registry, nl);
  assert.deepEqual(news.map(n => [n.tone, n.text, n.detail]), [["warn", "Slaapkamer: CO₂ 1100 ppm", "Ventileren: zet een raam open of de ventilatie hoger"], ["run", "Wasmachine: nog 2:20", "Katoen 40"], ["done", "Droger is klaar", "Haal de was eruit"], ["info", "Alarm staat aan", "Weg"]]);
  assert.deepEqual(homeNews(undefined, {}, undefined, nl), []);
});

test("news of the family: what is now, what is next, and the tasks", () => {
  const at = minutes => new Date(Date.now() + minutes * 60000).toISOString();
  const states = Object.fromEntries([state("sensor.family_agenda_today", 3, { events: [{ id: "a", title: "Zwemles", start: at(-20), end: at(25), people: ["Riley"] }, { id: "b", title: "Tandarts", start: at(10), end: at(40), people: ["Jamie"], location: "Centrum" }, { id: "c", title: "Etentje", start: at(300), end: at(400) }, { id: "d", title: "Verjaardag oma", all_day: true, start: at(-60), end: at(600) }], next_event: null }),
    state("sensor.family_tasks_today", 2, { tasks: [{ title: "Planten water geven", people: ["Riley"] }, { title: "Vaatwasser uitruimen", done: false }, { title: "Bed opmaken", done: true }] })]);
  const news = familyNews(states, nl, "nl-NL");
  assert.deepEqual(news.map(n => n.text.replace(/\d\d?:\d\d /, "")), ["Nu: Zwemles", "Tandarts", "2 taken te doen"]); assert.match(news[1].detail, /over 10 min · Jamie · Centrum/); assert.equal(news[1].tone, "warn"); assert.equal(news[2].detail, "Planten water geven, Vaatwasser uitruimen");
  assert.deepEqual(familyNews({}, nl, "nl"), []);
  assert.deepEqual(familyNews(Object.fromEntries([state("sensor.family_agenda_today", 0, { events: [], next_event: null })]), nl, "nl").map(n => n.text), ["Vandaag niets gepland"]);
});

test("the buttons: weather, doors and windows, inside and the climate", () => {
  const states = Object.fromEntries([state("weather.home", "rainy", { temperature: 9, humidity: 96, temperature_unit: "°C" }), state("binary_sensor.voordeur", "off", { device_class: "door" }), state("binary_sensor.keukenraam", "on", { device_class: "window", friendly_name: "Keukenraam" }), state("binary_sensor.beweging", "on", { device_class: "motion" }),
    state("climate.woonkamer", "heat", { current_temperature: 19.5, hvac_action: "heating" }), state("climate.slaapkamer", "off", { current_temperature: 17 }), state("climate.airco", "cool", { current_temperature: 22, hvac_action: "cooling" })]);
  const chips = barChips(states, { entities: {} }, nl);
  assert.deepEqual(chips.map(c => [c.key, c.text, c.detail || ""]), [["weather", "9°", "Regenachtig · 96%"], ["openings", "Keukenraam staat open", ""], ["inside", "19,5° binnen", ""], ["climate", "2 aan", "1 verwarmt · 1 koelt"]]);
  assert.deepEqual(chips[1].list.map(r => r.entity), ["binary_sensor.keukenraam"]); assert.equal(chips[1].tone, "warn");
  states["binary_sensor.keukenraam"].state = "off"; assert.equal(barChips(states, {}, nl)[1].text, "Alle deuren gesloten");
  // The thermometers of the rooms go first, and bad air takes the place of the climate.
  const air = [{ key: "r", icon: "mdi:air-filter", text: "Slaapkamer: CO₂ 1500 ppm", detail: "Te veel CO₂", tone: "bad" }];
  const own = barChips({ ...states, ...Object.fromEntries([state("sensor.t1", 20), state("sensor.t2", 21)]) }, {}, nl, ["sensor.t1", "sensor.t2"], air);
  assert.deepEqual(own.slice(2).map(c => c.text), ["20,5° binnen", "Slaapkamer: CO₂ 1500 ppm"]);
  assert.deepEqual(barChips({}, {}, nl), []);
});
