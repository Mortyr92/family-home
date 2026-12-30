// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
const { baseLoad, cheapest, livePower, metersOf, powerNow, priceNow, pricesOf, range, roomPower, topUsers, total } = await import("../src/energy-data.ts");
const state = (id, value, attributes = {}) => [id, { entity_id: id, state: String(value), attributes }];

const prefs = { energy_sources: [
  { type: "grid", flow_from: [{ stat_energy_from: "sensor.p1_in_low", entity_energy_price: "sensor.price" }, { stat_energy_from: "sensor.p1_in_high", stat_cost: "sensor.p1_cost" }], flow_to: [{ stat_energy_to: "sensor.p1_out" }] },
  { type: "solar", stat_energy_from: "sensor.solar_energy", power: [{ stat_rate: "sensor.solar_power" }] },
  { type: "gas", stat_energy_from: "sensor.gas", number_energy_price: 1.3 },
], device_consumption: [{ stat_consumption: "sensor.washer_energy", name: "Wasmachine", stat_rate: "sensor.washer_power" }, { stat_consumption: "sensor.in_washer", included_in_stat: "sensor.washer_energy" }] };

test("the meters come from the Energy dashboard, old and new style", () => {
  const m = metersOf(prefs, { cost_sensors: { "sensor.p1_in_low": "sensor.p1_in_low_cost" } });
  assert.deepEqual([m.gridIn, m.gridOut, m.solar, m.gas, m.costIn, m.price, m.gasPrice, m.power.solar, m.devices.length], [["sensor.p1_in_low", "sensor.p1_in_high"], ["sensor.p1_out"], ["sensor.solar_energy"], ["sensor.gas"], ["sensor.p1_in_low_cost", "sensor.p1_cost"], "sensor.price", 1.3, ["sensor.solar_power"], 1]);
  const flat = metersOf({ energy_sources: [{ type: "grid", stat_energy_from: "sensor.in", stat_energy_to: "sensor.out", power_config: { stat_rate: "sensor.net_power" } }] });
  assert.deepEqual([flat.gridIn, flat.gridOut, flat.power.grid], [["sensor.in"], ["sensor.out"], "sensor.net_power"]);
  assert.deepEqual(metersOf(null).gridIn, []);
});

test("the power now, also from the power sensors of a P1 meter", () => {
  const m = metersOf(prefs), registry = { entities: { "sensor.p1_in_low": { device_id: "p1" }, "sensor.p1_power_consumption": { device_id: "p1" }, "sensor.p1_power_production": { device_id: "p1" }, "sensor.p1_power_consumption_phase_l1": { device_id: "p1" } } };
  const states = Object.fromEntries([state("sensor.p1_power_consumption", 0.4, { device_class: "power", unit_of_measurement: "kW" }), state("sensor.p1_power_production", 0, { device_class: "power", unit_of_measurement: "kW" }), state("sensor.p1_power_consumption_phase_l1", 0.2, { device_class: "power", unit_of_measurement: "kW" }), state("sensor.solar_power", 1500, { device_class: "power", unit_of_measurement: "W" })]);
  assert.deepEqual(livePower(m, states, registry), { grid: "sensor.p1_power_consumption", gridOut: "sensor.p1_power_production" });
  assert.deepEqual(powerNow(m, states, registry), { grid: 400, solar: 1500, battery: undefined, home: 1900 });
  states["sensor.p1_power_consumption"].state = "0"; states["sensor.p1_power_production"].state = "0.9";
  assert.deepEqual(powerNow(m, states, registry).grid, -900); assert.equal(powerNow(m, states, registry).home, 600);
  assert.equal(priceNow(1.3, {}), 1.3); assert.equal(priceNow("sensor.price", Object.fromEntries([state("sensor.price", "0.214")])), 0.214); assert.equal(priceNow("sensor.price", {}), undefined);
});

test("prices per hour from Nord Pool, ENTSO-e and Zonneplan, and the cheapest three hours", () => {
  const at = h => new Date(2026, 11, 30, h).toISOString(), list = [0.2, 0.18, 0.15, 0.12, 0.13, 0.14, 0.3, 0.35];
  const nord = pricesOf({ entity_id: "sensor.np", state: "0.2", attributes: { raw_today: list.map((v, h) => ({ start: at(h), end: at(h + 1), value: v })) } });
  assert.equal(nord.length, 8); assert.equal(nord[3].price, 0.12);
  const best = cheapest(nord, 3, Date.parse(at(0))); assert.equal(new Date(best.start).getHours(), 3); assert.ok(Math.abs(best.price - 0.13) < 1e-9);
  const entsoe = pricesOf({ entity_id: "sensor.e", state: "1", attributes: { prices_today: list.map((v, h) => ({ time: at(h), price: v })) } });
  assert.equal(entsoe.length, 8); assert.equal(new Date(entsoe[0].end).getHours(), 1);
  const zonneplan = pricesOf({ entity_id: "sensor.z", state: "1", attributes: { forecast: list.map((v, h) => ({ datetime: at(h), electricity_price: v * 1e7 })) } });
  assert.ok(Math.abs(zonneplan[7].price - 0.35) < 1e-9);
  assert.deepEqual(pricesOf({ entity_id: "sensor.x", state: "1", attributes: {} }), []);
  assert.equal(cheapest(nord, 3, Date.parse(at(7))), undefined, "not enough hours left");
});

test("totals, what is always on, and periods", () => {
  const hour = h => new Date(2026, 11, 29, h).getTime(), stats = { "sensor.in": Array.from({ length: 24 }, (_, h) => ({ start: hour(h), change: h >= 1 && h < 5 ? [0.21, 0.18, 0.19, 0.2][h - 1] : 0.5 })), "sensor.out": [{ start: hour(12), change: 0.3 }] };
  assert.ok(Math.abs(total(stats, ["sensor.in"], hour(0), hour(2)) - 0.71) < 1e-9); assert.equal(total(stats, ["sensor.none"]), undefined);
  assert.equal(Math.round(baseLoad(stats, ["sensor.in"])), 190, "the second lowest hour of the night");
  assert.equal(baseLoad({}, ["sensor.in"]), undefined);
  const week = range("week", new Date(2026, 11, 30, 15)); assert.deepEqual([week.start.getDate(), week.slots.length, week.step], [28, 7, "day"]);
  assert.deepEqual([range("day", new Date(2026, 11, 30)).slots.length, range("month", new Date(2026, 1, 3)).slots.length, range("year").slots.length], [24, 28, 12]);
});

test("power per room and the biggest users", () => {
  const states = Object.fromEntries([state("sensor.washer_power", 1800, { device_class: "power", unit_of_measurement: "W", friendly_name: "Wasmachine vermogen" }), state("sensor.tv_power", 120, { device_class: "power", unit_of_measurement: "W" }), state("sensor.tv_power_2", 80, { device_class: "power", unit_of_measurement: "W" }), state("sensor.p1_power", 2500, { device_class: "power", unit_of_measurement: "W" }), state("sensor.diag_power", 3, { device_class: "power", unit_of_measurement: "W" })]);
  const registry = { entities: { "sensor.washer_power": { area_id: "bijkeuken" }, "sensor.tv_power": { device_id: "tv" }, "sensor.tv_power_2": { device_id: "tv" }, "sensor.diag_power": { entity_category: "diagnostic", area_id: "woon" } }, devices: { tv: { area_id: "woon", name: "TV" } } };
  const rooms = roomPower([{ id: "a", area: "bijkeuken" }, { id: "b", area: "woon" }, { id: "c" }], states, registry, ["sensor.p1_power"]);
  assert.deepEqual([...rooms], [["a", 1800], ["b", 200]]);
  const top = topUsers(metersOf({}), states, registry, ["sensor.p1_power"]);
  assert.deepEqual(top.map(row => [row.name, row.watts]), [["Wasmachine vermogen", 1800], ["TV", 120]]);
  assert.deepEqual(topUsers(metersOf(prefs), states, registry, []).map(row => row.name), ["Wasmachine"]);
});

test("devices over a period: the same part of the period before, other meters and a spreadsheet file", async () => {
  const { soFar, otherMeters, csvOf, averageCost } = await import("../src/energy-data.ts");
  const at = (m, d = 1) => new Date(2025, m, d).getTime(), before = { "sensor.tv": [0, 1, 2].map(m => ({ start: at(m), end: at(m + 1), change: 31 })) };
  const cut = soFar(before, at(0, 11)); assert.equal(cut["sensor.tv"].length, 1); assert.ok(Math.abs(total(cut, ["sensor.tv"]) - 10) < 1e-9, "ten of the 31 days of January");
  assert.equal(total(soFar(before, at(3)), ["sensor.tv"]), 93); assert.equal(before["sensor.tv"][0].change, 31, "the original stays as it is");
  const meters = metersOf({ energy_sources: [{ type: "grid", stat_energy_from: "sensor.p1_in" }], device_consumption: [{ stat_consumption: "sensor.washer_energy" }] });
  const states = Object.fromEntries(["p1_in", "p1_in_t1", "washer_energy", "plug_energy_today", "plug_energy_total", "loose_kwh", "gas"].map(id => state(`sensor.${id}`, 1, { friendly_name: id })));
  const registry = { entities: { "sensor.p1_in": { device_id: "p1" }, "sensor.p1_in_t1": { device_id: "p1" }, "sensor.plug_energy_today": { device_id: "plug" }, "sensor.plug_energy_total": { device_id: "plug" } }, devices: { plug: { name: "Droger" } } };
  const list = Object.keys(states).map(statistic_id => ({ statistic_id, has_sum: true, unit_class: statistic_id === "sensor.gas" ? "volume" : "energy" }));
  assert.deepEqual(otherMeters(list, meters, states, registry), [{ stat: "sensor.plug_energy_total", name: "Droger" }, { stat: "sensor.loose_kwh", name: "loose_kwh" }]);
  assert.deepEqual(otherMeters(null, meters, states, registry), []);
  assert.equal(csvOf([["Maand", "TV; groot"], ["2026-01", 1.5], ["2026-02", undefined]], true), '\ufeffMaand;"TV; groot"\r\n2026-01;1,5\r\n2026-02;\r\n');
  assert.equal(csvOf([["a", 1.5]], false), "\ufeffa,1.5\r\n");
  assert.equal(averageCost(2, 10), 0.2); assert.equal(averageCost(undefined, 10), undefined); assert.equal(averageCost(2, 0), undefined);
});
