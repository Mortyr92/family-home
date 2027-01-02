// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
// The sources leave out the extension, as the build does.
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
const { emptyFloor, exampleHouse, inset, moveEdge, partsOf, placeOpenings, readHouse, roofFor, snap, wallRuns } = await import("../src/house.ts");
const { houseFile, parseHouseFile } = await import("../src/house-file.ts");
const { categories, findEntries } = await import("../src/catalog.ts");
const { automatic, homeGroups, roomAt, roomName, roomRows, rowState } = await import("../src/rooms.ts");
const { itemKinds } = await import("../src/items.ts");
const { moreKinds } = await import("../src/furniture-more.ts");
const { baseOf, bulbsOf, lampEntities, inTheWay, coverKinds, covers, coverSlot, itemHeights, lampKinds, openingKinds, setCover } = await import("../src/house.ts");
const { airOf, closedOf, lightOf, openOf, sunOf, tapToggles } = await import("../src/devices.ts");
const { actsByItself, arrange, dropAt, knobAct, knobIcon, knobOf, sizeOf, snapTo, toPoint, turnedAround } = await import("../src/buttons.ts");
const { fitDistance, tidy, towards } = await import("../src/start.ts");
const { coverPass, lightAt, openness, reach, sky, sources, sunReach, through } = await import("../src/light.ts");

const room = (id, x, y, w, d, more = {}) => ({ id, name: id, floor: "wood", wall: "#ffffff", points: [[x, y], [x + w, y], [x + w, y + d], [x, y + d]], ...more });
const floorOf = (...rooms) => ({ ...emptyFloor("f"), rooms });

test("two rooms share one wall, and the outside is known", () => {
  const runs = wallRuns(floorOf(room("a", 0, 0, 4, 3), room("b", 4, 0, 3, 3)));
  assert.equal(runs.filter(run => !run.exterior).length, 1);
  assert.equal(runs.filter(run => run.exterior).length, 4); // top and bottom are one wall each
  const total = runs.filter(run => run.exterior).reduce((sum, run) => sum + run.length, 0);
  assert.ok(Math.abs(total - 20) < 1e-6);
  for (const run of runs.filter(run => run.exterior)) { const x = (run.a[0] + run.b[0]) / 2 + run.out[0], y = (run.a[1] + run.b[1]) / 2 + run.out[1]; assert.ok(x < 0 || x > 7 || y < 0 || y > 3, "points outwards"); }
});

test("the direction in which a room is drawn makes no difference, and a garden has no walls", () => {
  const a = room("a", 0, 0, 4, 3), back = { ...a, points: [...a.points].reverse() }, look = floor => wallRuns(floor).map(run => [run.length, run.exterior, run.out.map(Math.round).join()]).sort().join("|");
  assert.equal(look(floorOf(a)), look(floorOf(back)));
  assert.equal(wallRuns(floorOf(room("g", 0, 0, 4, 3, { outdoor: true }))).length, 0);
  assert.deepEqual(inset(a.points, 0.1).map(p => p.map(v => Math.round(v * 100) / 100)), [[0.1, 0.1], [3.9, 0.1], [3.9, 2.9], [0.1, 2.9]]);
});

test("a window sits on its wall and moves along when a side of the room is moved", () => {
  const floor = floorOf(room("a", 0, 0, 4, 3), room("b", 4, 0, 3, 3));
  floor.openings = [{ id: "o", kind: "window", x: 4, y: 1.5, width: 1, height: 1, sill: 1 }]; floor.lamps = [{ id: "l", x: 1, y: 1 }];
  assert.equal(placeOpenings(floor)[0].run.exterior, false);
  assert.deepEqual([partsOf(floor, floor.rooms[0]).openings.length, partsOf(floor, floor.rooms[1]).lamps.length], [1, 0]);
  moveEdge(floor, floor.rooms[0], 1, 0.5, 0);
  assert.deepEqual([floor.rooms[0].points[1][0], floor.rooms[1].points[0][0], floor.openings[0].x], [4.5, 4.5, 4.5]);
  assert.deepEqual(snap(floor, [4.56, 2.94]), [4.5, 3]);
  const roof = roofFor(floor); assert.deepEqual([roof.x, roof.y, roof.w, roof.d], [3.5, 1.5, 7, 3]);
});

const wall = (holes = []) => [{ ax: 3, ay: -5, dx: 0, dy: 1, length: 10, height: 2.6, holes }];
const spot = (more = {}) => sources({ id: "s", kind: "spot", x: 0, y: 0, z: -0.02, beam: 120, angle: 0, length: 0, lumen: 500, ...more }, 2.6);
const on = (list, x, y, z = 0, walls = []) => list.reduce((sum, source) => sum + lightAt(source, walls, [], x, y, z, 0, 0, 1), 0);

test("a spot of 120 degrees shines 60 degrees to each side and not above that", () => {
  const list = spot(), high = 2.58, edge = Math.tan(60 * Math.PI / 180) * high;
  assert.ok(on(list, 0, 0) > on(list, 1.5, 0) && on(list, 1.5, 0) > on(list, 3, 0));
  assert.ok(on(list, edge - 0.6, 0) > 0, "just inside the beam");
  assert.equal(on(list, edge + 0.3, 0), 0, "just outside the beam");
  const narrow = spot({ beam: 40 }); assert.equal(on(narrow, 1.4, 0), 0); assert.ok(on(narrow, 0, 0) > on(list, 0, 0), "a narrow beam is brighter in the middle");
});

test("light stops at a wall, goes through a door, and a half closed shutter stops the upper half", () => {
  const list = spot({ x: 2, z: 1.5, beam: 360, kind: "floor" }), hole = pass => wall([{ from: 4.5, to: 5.5, low: 0, high: 2, pass }]);
  assert.equal(on(list, 4, 0, 0, wall()), 0);
  assert.ok(on(list, 4, 0, 0, hole(() => 1)) > 0);
  assert.equal(on(list, 4, 0, 0, hole(() => 0)), 0);
  const half = [{ ax: 3, ay: -5, dx: 0, dy: 1, length: 10, height: 2.6, holes: [{ from: 4, to: 6, low: 1, high: 2, pass: (s, z) => coverPass("shutter", 0.5, (s - 4) / 2, z - 1) }] }];
  assert.equal(through(half, [], 0, 0, 1.25, 6, 0, 1.25), 1); assert.equal(through(half, [], 0, 0, 1.75, 6, 0, 1.75), 0); assert.equal(through(half, [], 0, 0, 0.5, 6, 0, 0.5), 0);
  assert.equal(coverPass("curtain", 0.5, 0.5, 0.5), 1); assert.ok(coverPass("curtain", 0.5, 0.05, 0.5) < 0.2); assert.equal(coverPass("shutter", 0, 0.5, 0.99), 1);
});

test("a table gives shade, and the sun only comes in through the window", () => {
  const points = list => ({ count: list.length, position: Float32Array.from(list.flatMap(p => p.slice(0, 3))), normal: Float32Array.from(list.flatMap(() => [0, 0, 1])), item: new Int32Array(list.length).fill(-1) });
  const table = [{ x: 0, y: 0, cos: 1, sin: 0, w: 0.6, d: 0.6, low: 0.7, high: 0.75, item: 0 }], at = points([[0, 0, 0], [2, 0, 0]]), found = reach(spot(), [], table, at);
  assert.deepEqual([...found.index], [1]);
  assert.ok(openness([], table, at)[0] < openness([], table, at)[1]);
  const open = wall([{ from: 4, to: 6, low: 0.5, high: 2, pass: () => 1 }]), sun = [Math.cos(0.7), 0, Math.sin(0.7)], indoors = x => x < 3, floor = points([[2, 0, 0], [0.2, 0, 0], [2, 3, 0], [5, 0, 0]]);
  assert.deepEqual([...sunReach(sun, open, [], floor, 2.6, indoors).index], [0, 3]);
  assert.ok(sky(40)[0] > sky(-20)[0] * 4 && sky(40, 1)[0] > sky(40, 0)[0]);
});

test("the states of Home Assistant become light, and closed is counted the right way around", () => {
  const states = { "cover.a": { state: "open", attributes: { current_position: 30 } }, "cover.b": { state: "closed", attributes: {} }, "cover.c": { state: "unavailable", attributes: { current_position: 0 } }, "light.a": { state: "on", attributes: { brightness: 128, rgb_color: [0, 0, 255], color_mode: "hs" } }, "light.b": { state: "off", attributes: {} }, "switch.a": { state: "on", attributes: {} }, "binary_sensor.d": { state: "on", attributes: {} } };
  assert.ok(Math.abs(closedOf(states, "cover.a") - 0.7) < 1e-9); assert.ok(Math.abs(closedOf(states, "cover.a", true) - 0.3) < 1e-9);
  assert.deepEqual(["cover.b", "cover.c", "cover.gone", undefined].map(id => closedOf(states, id)), [1, 0, 0, 0]);
  const blue = lightOf(states, { entity: "light.a" }); assert.ok(Math.abs(blue.level - 0.5) < 0.01 && blue.color[2] > blue.color[0] * 3);
  assert.deepEqual(["light.b", "switch.a", "light.gone", undefined].map(entity => lightOf(states, { entity }).level), [0, 1, 0, 0]);
  assert.deepEqual([openOf(states, { kind: "door", entity: "binary_sensor.d" }), openOf(states, { kind: "door" }), openOf(states, { kind: "gap" }), openOf(states, { kind: "garage", entity: "cover.b" })], [1, 0, 1, 0]);
  assert.equal(sunOf({}).elevation, 35);
  assert.deepEqual(["light.a", "switch.a", "cover.a", "lock.a", "alarm_control_panel.a"].map(tapToggles), [true, true, false, false, false]);
});

test("the example is a house that can be saved, and an incomplete one still opens", () => {
  const house = exampleHouse(true), floor = house.floors[0];
  assert.equal(placeOpenings(floor).length, floor.openings.length, "every door and window has a wall");
  assert.deepEqual(readHouse(JSON.parse(JSON.stringify(house))), JSON.parse(JSON.stringify(house)));
  assert.deepEqual(readHouse({ floors: [{ id: "f", name: "x" }] }).floors[0].lamps, []);
  assert.equal(readHouse(null), undefined); assert.equal(readHouse({ floors: [] }), undefined);
});

test("a house comes back the same from its file, and a wrong file says what is wrong", () => {
  const house = exampleHouse(true);
  assert.deepEqual(parseHouseFile(houseFile(house)), house);
  const broken = change => { const copy = JSON.parse(houseFile(house)); change(copy); return () => parseHouseFile(JSON.stringify(copy)); };
  assert.throws(broken(h => h.floors[0].rooms[0].wall = "red"), /floors\[0\]\.rooms\[0\]\.wall/);
  assert.throws(broken(h => delete h.floors[0].openings[0].sill), /sill: is missing/);
  assert.throws(broken(h => h.floors[0].items[0].kind = "spaceship"), /items\[0\]\.kind/);
  assert.throws(broken(h => h.floors[0].underlay = { src: "https://example.com/a.jpg", x: 0, y: 0, width: 5, ratio: 1 }), /underlay\.src/);
  assert.throws(broken(h => h.floors[0].lamps[1].id = h.floors[0].lamps[0].id), /used twice/);
  assert.throws(() => parseHouseFile("not json"), /valid JSON/);
});

test("everything in the catalogue can be found, and has a shape", async () => {
  const listed = new Set(categories.flatMap(category => category.entries.map(({ tool }) => `${tool.type}/${tool.kind}`)));
  for (const [type, kinds] of Object.entries({ item: itemKinds, opening: openingKinds, cover: coverKinds, lamp: lampKinds })) for (const kind of Object.keys(kinds)) if (kind !== "device") /* only in houses of before the buttons on the screen */ assert.ok(listed.has(`${type}/${kind}`), `${type} ${kind} is in no category`);
  const drawn = (await import("node:fs")).readFileSync(new URL("../src/furniture.ts", import.meta.url), "utf8");
  for (const kind of Object.keys(itemKinds)) { assert.ok(kind.length <= 30); if (kind !== "block") assert.ok(moreKinds.includes(kind) || drawn.includes(`case "${kind}"`), `${kind} has no shape`); }
  assert.deepEqual(findEntries("rolluik")[0].tool, { type: "cover", kind: "shutter" });
  assert.equal(findEntries("roller shutter")[0].tool.kind, "shutter");
  assert.ok(findEntries("airco").filter(({ tool }) => tool.kind.includes("airco")).length === 3);
  const all = findEntries("kast").map(({ tool }) => `${tool.type}/${tool.kind}`); assert.equal(new Set(all).size, all.length);
  assert.deepEqual(findEntries("  "), []);
});

test("a window has a shutter outside and curtains inside at the same time", () => {
  const o = { id: "o", kind: "window", x: 0, y: 0, width: 1, height: 1, sill: 1, cover: { kind: "curtain", entity: "cover.gordijn" } };
  setCover(o, true, "shutter"); assert.deepEqual(covers(o).map(c => c.kind), ["curtain", "shutter"]); assert.equal(coverSlot(o, true), "cover2");
  setCover(o, false, "blind"); assert.deepEqual(o.cover, { kind: "blind", entity: "cover.gordijn" });
  setCover(o, false, ""); assert.equal(o.cover, undefined); assert.equal(coverSlot(o, true), "cover2");
  setCover(o, false, "sheer"); assert.deepEqual(covers(o).map(c => c.kind), ["sheer", "shutter"]);
  assert.deepEqual(covers({ ...o, kind: "door" }), []);
});

test("an air conditioner shows what it does, not only what it is set to", () => {
  const air = (state, attributes = {}, id = "climate.a") => airOf({ [id]: { entity_id: id, state, attributes } }, id);
  assert.equal(air("heat"), "heat"); assert.equal(air("cool"), "cool"); assert.equal(air("off"), undefined); assert.equal(air("unavailable"), undefined); assert.equal(air("fan_only"), "fan");
  assert.equal(air("heat", { hvac_action: "idle" }), undefined); assert.equal(air("heat_cool", { hvac_action: "cooling" }), "cool"); assert.equal(air("off", { hvac_action: "heating" }), undefined);
  assert.equal(air("heat_cool", { current_temperature: 18, temperature: 21 }), "heat"); assert.equal(air("auto", { current_temperature: 26, target_temp_low: 19, target_temp_high: 23 }), "cool"); assert.equal(air("auto"), undefined);
  assert.equal(airOf({}, undefined), undefined);
});

test("what hangs from the ceiling goes along with it", () => {
  assert.equal(baseOf({ kind: "smoke", h: 0.04 }, 2.6), 2.56); assert.equal(baseOf({ kind: "smoke", h: 0.04, z: 1 }, 2.6), 1); assert.equal(baseOf({ kind: "airco", h: 0.3 }, 2.6), itemHeights.airco); assert.equal(baseOf({ kind: "sofa", h: 1 }, 2.6), 0);
});

test("a mirrored door, mirrored furniture and two covers stay in the house file", () => {
  const house = exampleHouse(false), floor = house.floors[0]; Object.assign(floor.openings.find(o => o.kind === "door"), { flip: true, swing: true, bars: true }); floor.items[0].flip = true;
  assert.deepEqual(parseHouseFile(houseFile(house)), house);
});

test("no second window in the same place, but one above a door is fine", () => {
  const o = (id, x, more = {}) => ({ id, kind: "window", x, y: 0, width: 1.4, height: 1.3, sill: 0.9, ...more }), floor = { ...floorOf(room("a", 0, 0, 6, 4)), openings: [o("one", 2)] };
  assert.equal(inTheWay(floor, o("two", 2.05))?.id, "one"); assert.equal(inTheWay(floor, o("two", 4.5)), undefined); assert.equal(inTheWay(floor, o("two", 2, { sill: 2.2, height: 0.3 })), undefined); assert.equal(inTheWay(floor, o("two", 2, { y: 4 })), undefined);
});

test("a column lamp is six lamps above each other, each with its own device", () => {
  const lamp = { id: "l", kind: "column", x: 1, y: 1, z: 1.25, beam: 360, angle: 0, length: 0, lumen: 1500, entity: "light.group", parts: ["light.a", "", "light.c", "", "", "light.a"] }, bulbs = bulbsOf(lamp);
  assert.deepEqual(bulbs.map(b => b.entity), ["light.a", "light.group", "light.c", "light.group", "light.group", "light.a"]); assert.equal(bulbs.reduce((sum, b) => sum + b.lumen, 0), 1500);
  assert.ok(bulbs[0].z < 1.25 && bulbs[5].z > 0 && bulbs.every((b, i) => !i || b.z < bulbs[i - 1].z)); assert.deepEqual(lampEntities(lamp), ["light.group", "light.a", "light.c"]);
  assert.deepEqual(bulbsOf({ ...lamp, kind: "spot" }).length, 1); assert.equal(bulbsOf({ ...lamp, parts: undefined }).length, 1);
  const house = exampleHouse(false); house.floors[0].lamps.push(lamp); assert.deepEqual(parseHouseFile(houseFile(house)), house);
  house.floors[0].lamps.at(-1).parts = Array(7).fill(""); assert.throws(() => parseHouseFile(houseFile(house)), /parts/);
});

const lampState = (id, state = "off", attributes = {}) => [id, { entity_id: id, state, attributes: { friendly_name: id.split(".")[1], ...attributes } }];
const drawn = (id, x, y, entity) => ({ id, kind: "spot", x, y, z: -0.02, beam: 120, angle: 0, length: 0, lumen: 350, entity });

test("a room shows its own lamps, those of its area, and groups instead of their members", () => {
  const living = room("living", 0, 0, 4, 4, { area: "woonkamer" }), other = room("other", 4, 0, 4, 4), floor = { ...floorOf(living, other), lamps: [drawn("1", 1, 1, "light.group"), drawn("2", 2, 1, "light.group"), drawn("3", 3, 1, "light.c"), drawn("4", 6, 1, "light.d"), drawn("5", 1, 3)] }, house = { floors: [floor] };
  const states = Object.fromEntries([lampState("light.group", "on", { entity_id: ["light.a", "light.b"] }), lampState("light.a", "on"), lampState("light.b"), lampState("light.c"), lampState("light.d"), lampState("light.e"), lampState("light.hidden"), lampState("switch.plug")]);
  const registry = { areas: { woonkamer: { area_id: "woonkamer", name: "Woonkamer" } }, devices: { dev: { area_id: "woonkamer" } }, entities: { "light.a": { area_id: "woonkamer" }, "light.e": { device_id: "dev" }, "light.hidden": { area_id: "woonkamer", hidden: true }, "switch.plug": { area_id: "woonkamer" }, "light.d": { area_id: "keuken", device_id: "dev" } } };
  assert.deepEqual(automatic(living, floor, house, states, registry), ["light.group", "light.c", "light.e"]);
  assert.deepEqual(automatic(other, floor, house, states, registry), ["light.d"]);
  assert.deepEqual(automatic(living, floor, house, states, undefined), ["light.group", "light.c"]);
  // An own group takes the place of its lamps, but only when all of them are there.
  house.groups = [{ id: "g", name: "Sfeer", entities: ["light.c", "light.e"] }, { id: "h", name: "Half", entities: ["light.group", "light.d"] }];
  assert.deepEqual(automatic(living, floor, house, states, registry), ["light.group", "group:g"]);
  // What was chosen counts; a group that is gone is left out.
  living.lights = ["light.d", "group:h", "group:gone"]; assert.deepEqual(roomRows(living, floor, house, states, registry).map(row => [row.name, row.entities.length, row.group]), [["d", 1, false], ["Half", 2, true]]);
  living.lights = []; assert.deepEqual(roomRows(living, floor, house, states, registry), []);
  assert.deepEqual(homeGroups(states).map(state => state.entity_id), ["light.group"]);
});

test("a room has the name of its area, and its own when that is gone", () => {
  const areas = { a: { area_id: "a", name: "Zitkamer" } }; assert.equal(roomName({ name: "Kamer 1", area: "a" }, { areas }), "Zitkamer"); assert.equal(roomName({ name: "Kamer 1", area: "b" }, { areas }), "Kamer 1"); assert.equal(roomName({ name: "Kamer 1" }, { areas }), "Kamer 1"); assert.equal(roomName({ name: "Kamer 1", area: "a" }), "Kamer 1");
  const big = room("big", 0, 0, 9, 9), small = room("small", 1, 1, 2, 2); assert.equal(roomAt(floorOf(big, small), [2, 2]).id, "small"); assert.equal(roomAt(floorOf(big, small), [20, 2]), undefined);
});

test("a group is on when one lamp is on, with the brightness of the lamps that are on", () => {
  const dim = { supported_color_modes: ["brightness"] }, states = Object.fromEntries([lampState("light.a", "on", { ...dim, brightness: 255 }), lampState("light.b", "on", { ...dim, brightness: 127.5 }), lampState("light.c", "off", dim), lampState("switch.d", "unavailable")]), row = (...entities) => ({ entities });
  assert.deepEqual(rowState(row("light.a", "light.b", "light.c", "switch.d"), states), { on: true, gone: false, dimmable: ["light.a", "light.b", "light.c"], level: 75 });
  assert.deepEqual(rowState(row("light.c"), states), { on: false, gone: false, dimmable: ["light.c"], level: 0 }); assert.equal(rowState(row("switch.d", "light.weg"), states).gone, true);
});

test("groups, areas and hidden names stay in the house file", () => {
  const house = exampleHouse(false); house.groups = [{ id: "g", name: "Sfeer", entities: ["light.a", "switch.b"] }]; house.names = false; Object.assign(house.floors[0].rooms[0], { area: "woonkamer", hidden: true, lights: ["group:g", "light.a"] });
  assert.deepEqual(parseHouseFile(houseFile(house)), house); const again = readHouse(house); assert.deepEqual([again.groups, again.names], [house.groups, false]);
  house.floors[0].rooms[0].lights = ["group:g; drop"]; assert.throws(() => parseHouseFile(houseFile(house)), /lights/);
});

test("a lamp can shine up or sideways instead of down", () => {
  const strip = { kind: "strip", z: 2.1, beam: 180, length: 2 }, at = (list, x, y, z, n) => list.reduce((sum, s) => sum + lightAt(s, [], [], x, y, z, ...n), 0), floor = [0, 0, 1], ceiling = [0, 0, -1];
  const down = spot(strip), up = spot({ ...strip, tilt: 180 });
  assert.ok(at(down, 0, 0, 0, floor) > 0 && at(down, 0, 0, 2.6, ceiling) === 0); assert.ok(at(up, 0, 0, 2.6, ceiling) > 0 && at(up, 0, 0, 0, floor) === 0);
  assert.ok(Math.abs(at(spot({ ...strip, tilt: 0 }), 0.5, 1, 0, floor) - at(down, 0.5, 1, 0, floor)) < 1e-9, "tilt 0 is what a strip does");
  // Under a ceiling the light comes back, softer than straight down; outside it is gone.
  const lamp = { id: "s", x: 0, y: 0, angle: 0, lumen: 500, ...strip, tilt: 180 }, back = at(sources(lamp, 2.6, true), 0, 0, 0, floor); assert.ok(back > 0 && back < at(down, 0, 0, 0, floor)); assert.equal(sources({ ...lamp, tilt: 0 }, 2.6, true).length, sources(lamp, 2.6).length);
  // Sideways to where it is turned; a strip across its length.
  const garden = { kind: "gardenspot", z: 0.2, beam: 50, tilt: 90 }, wall = (list, x, y) => at(list, x, y, 0.3, [-Math.sign(x), -Math.sign(y), 0]);
  assert.ok(wall(spot(garden), 2, 0) > 0 && wall(spot(garden), -2, 0) === 0 && wall(spot({ ...garden, angle: 90 }), 0, 2) > 0);
  const side = spot({ ...strip, tilt: 90 }); assert.ok(at(side, 0, 1, 2.1, [0, -1, 0]) > 0 && at(side, 0, -1, 2.1, [0, 1, 0]) === 0);
  // An up-downlight goes both ways until it is turned.
  const both = spot({ kind: "updown", z: 1.5, beam: 60 }), one = spot({ kind: "updown", z: 1.5, beam: 60, tilt: 180 }); assert.ok(at(both, 0, 0, 0, floor) > 0 && at(both, 0, 0, 2.6, ceiling) > 0); assert.ok(at(one, 0, 0, 0, floor) === 0 && at(one, 0, 0, 2.6, ceiling) > at(both, 0, 0, 2.6, ceiling));
  const house = exampleHouse(false); house.floors[0].lamps[0].tilt = 135; assert.deepEqual(parseHouseFile(houseFile(house)), house); house.floors[0].lamps[0].tilt = 200; assert.throws(() => parseHouseFile(houseFile(house)), /tilt/);
});

test("light worked out in small parts, and without what cannot be in the way, is exactly the same", async () => {
  const { through, lightAt, sources, reach, reachJob, sunReach, sunJob, openness, opennessJob } = await import("../src/light.ts");
  const walls = [{ ax: 0, ay: 0, dx: 1, dy: 0, length: 6, height: 2.6, holes: [{ from: 2, to: 3, low: 0, high: 2.1, pass: () => 0.7 }] }, { ax: 3, ay: -4, dx: 0, dy: 1, length: 8, height: 2.6, holes: [] }];
  const blocks = Array.from({ length: 30 }, (_, i) => ({ x: (i * 1.7) % 7, y: (i * 2.3) % 8 - 4, cos: Math.cos(i), sin: Math.sin(i), w: 0.2 + i % 3 * 0.2, d: 0.15, low: 0, high: 0.4 + i % 4 * 0.3, item: i }));
  const count = 9000, points = { count, position: new Float32Array(count * 3), normal: new Float32Array(count * 3), item: new Int32Array(count).fill(-1) };
  for (let i = 0; i < count; i++) { points.position.set([(i * 0.37) % 8 - 0.5, (i * 0.0131) % 9 - 4.5, (i % 7) * 0.4], i * 3); points.normal.set(i % 3 ? [0, 0, 1] : [0.6, 0.8, 0], i * 3); }
  for (const lamp of [{ kind: "spot", x: 1.5, y: 1.5, z: -0.02, beam: 120, angle: 0, length: 0, lumen: 500 }, { kind: "strip", x: 4.5, y: -2, z: 2.1, beam: 180, angle: 30, length: 3, lumen: 900 }]) {
    const list = sources(lamp, 2.6, true), all = reach(list, walls, blocks, points), near = blocks.filter(b => !list.some(({ x, y, z }) => { const ox = x - b.x, oy = y - b.y; return Math.abs(ox * b.cos + oy * b.sin) <= b.w && Math.abs(-ox * b.sin + oy * b.cos) <= b.d && z >= b.low && z <= b.high; })), index = [], value = [];
    for (let i = 0, k = 0; i < count; i++, k += 3) { let sum = 0; for (const s of list) sum += lightAt(s, walls, near, ...points.position.subarray(k, k + 3), ...points.normal.subarray(k, k + 3)); if (sum > 0) { index.push(i); value.push(sum); } }
    assert.ok(index.length > 500); assert.deepEqual([...all.index], index); assert.deepEqual(all.value, Float32Array.from(value));
    const job = reachJob(list, walls, blocks, points); let part, turns = 0; while (!(part = job(-1))) turns++; assert.ok(turns >= 3); assert.deepEqual(part, all);
  }
  const from = [[0.3, 0.5, 0.6], walls, blocks, points, 2.6, () => false], sun = sunReach(...from), job = sunJob(...from); let part; while (!(part = job(-1))); assert.deepEqual(part, sun); assert.ok(sun.index.length > 500);
  const corners = opennessJob(walls, blocks, points); while (!corners(-1)); assert.deepEqual(corners.out, openness(walls, blocks, points)); assert.ok(through(walls, [], 1, -1, 1, 1, 1, 1) === 0);
});

test("a button works its device at once, and what lets somebody in only from its card", () => {
  const s = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes });
  const states = Object.fromEntries([s("light.a", "on", { brightness: 51 }), s("light.b", "off"), s("light.gone", "unavailable"), s("cover.a", "open", { current_position: 80, supported_features: 15 }), s("cover.low", "open", { current_position: 20, supported_features: 15 }), s("cover.moves", "closing", { current_position: 50, supported_features: 15 }), s("cover.nostop", "closing", { supported_features: 3 }), s("cover.garage", "closed", { device_class: "garage", supported_features: 3 }), s("scene.film", "unknown"), s("lock.door", "locked"), s("button.bell", "unknown"), s("script.night", "off"), s("sensor.x", "3")].map(state => [state.entity_id, state]));
  const act = (entity, more = {}) => { const a = knobAct(states, { entity, ...more }); return a && `${a.domain}.${a.service}`; };
  assert.equal(act("light.a"), "homeassistant.turn_off"); assert.equal(act("light.b"), "homeassistant.turn_on"); assert.equal(act("light.a", { tap: "card" }), undefined);
  assert.equal(act("cover.a"), "cover.close_cover"); assert.equal(act("cover.low"), "cover.open_cover"); assert.equal(act("cover.moves"), "cover.stop_cover"); assert.equal(act("cover.nostop"), "cover.open_cover");
  assert.equal(act("cover.garage"), undefined); assert.equal(act("cover.garage", { tap: "act" }), "cover.open_cover");
  assert.equal(act("lock.door"), undefined); assert.equal(act("lock.door", { tap: "act" }), undefined, "a lock never opens by a tap");
  assert.equal(act("scene.film"), "scene.turn_on"); assert.equal(act("button.bell"), "button.press"); assert.equal(act("script.night"), "script.turn_on");
  for (const entity of ["light.gone", "light.never", "sensor.x", undefined]) assert.equal(act(entity), undefined);
  assert.equal(actsByItself(states, { entity: "cover.a" }), true);
  assert.deepEqual(knobOf(states, { entity: "light.a" }), { on: true, gone: false, level: 0.2, moving: false, icon: "mdi:lightbulb-on" });
  assert.deepEqual([knobOf(states, { entity: "cover.a" }), knobOf(states, { entity: "cover.a" }, true)].map(k => Math.round(k.level * 100)), [20, 80]);
  assert.equal(knobOf(states, { entity: "cover.moves" }).moving, true); assert.equal(knobOf(states, { entity: "scene.film" }).gone, false, "a scene that was never used is not gone");
  assert.equal(knobOf(states, { entity: "light.gone" }).gone, true); assert.equal(knobOf(states, {}).gone, true); assert.equal(knobOf(states, { entity: "light.b", icon: "mdi:sofa" }).icon, "mdi:sofa");
  assert.equal(knobIcon(states, "cover.garage"), "mdi:garage");
  const house = exampleHouse(true); Object.assign(house.floors[0].openings.find(o => o.cover).cover, { entity: "cover.a", invert: true }); assert.deepEqual([...turnedAround(house)], ["cover.a"]);
});

test("the start position shows the whole house on every shape of screen, and is kept in the house file", () => {
  const frame = { w: 5, d: 4, low: 0, high: 2.6, target: 0.2 }, rad = Math.PI / 180;
  for (const aspect of [0.46, 1, 1.7]) for (const turn of [0, 35, 90, -140]) for (const tilt of [0, 24, 60]) {
    const far = fitDistance(frame, turn, tilt, aspect, 36, 1), [bx, by, bz] = towards(turn, tilt); let most = 0;
    for (const x of [-5, 5]) for (const z of [-4, 4]) for (const y of [-0.2, 2.4]) {
      const depth = far - (bx * x + by * y + bz * z), across = Math.cos(turn * rad) * x - Math.sin(turn * rad) * z, up = -by * Math.sin(turn * rad) * x + Math.sin(tilt * rad) * y - by * Math.cos(turn * rad) * z;
      most = Math.max(most, Math.abs(across) / depth / Math.tan(18 * rad) / aspect, Math.abs(up) / depth / Math.tan(18 * rad));
    }
    assert.ok(Math.abs(most - 1) < 1e-6, `${aspect} ${turn} ${tilt}: ${most}`);
  }
  assert.deepEqual(tidy({ turn: 190.04, tilt: 24.06, zoom: 0.9012, x: 0.123, y: -500 }), { turn: -170, tilt: 24.1, zoom: 0.9, x: 0.12, y: -100 });
  const house = exampleHouse(true); house.start = { cut: { turn: 35, tilt: 24, zoom: 0.9, x: 0, y: 1 } }; house.buttons = [{ id: "k", shape: "push", size: "l", x: 1, y: 0.25, color: "#ffae3b", entity: "light.a", label: true, tap: "card" }];
  const again = readHouse(parseHouseFile(houseFile(house))); assert.deepEqual(again.start, house.start); assert.deepEqual(again.buttons, house.buttons); assert.equal("buttons" in readHouse({ floors: [{ id: "f" }] }), false);
  house.start.cut.zoom = 9; assert.throws(() => parseHouseFile(houseFile(house)), /zoom/);
});

test("buttons stay at the edge on every screen, never on top of each other, and click in line while they are dragged", () => {
  const button = (id, x, y, more = {}) => ({ id, shape: "round", size: "m", color: "#ffae3b", x, y, ...more }), tablet = { w: 1200, h: 700, top: 66, bottom: 0 }, phone = { w: 370, h: 560, top: 120, bottom: 0 };
  const apart = (all, area) => { const places = arrange(all, area), boxes = all.map(b => { const [x, y] = places.get(b.id), r = sizeOf(b) / 2, half = b.label ? 46 : r; return [x - half, y - r, x + half, y + r + (b.label ? 22 : 0), b.id]; });
    for (const a of boxes) { assert.ok(a[0] >= 0 && a[1] >= area.top && a[2] <= area.w && a[3] <= area.h, `${a} on ${area.w}`); for (const b of boxes) if (a !== b) assert.ok(a[2] <= b[0] + 0.5 || b[2] <= a[0] + 0.5 || a[3] <= b[1] + 0.5 || b[3] <= a[1] + 0.5, `${a} and ${b}`); } return places; };
  const all = []; for (let i = 0; i < 14; i++) { const next = button(`b${i}`, 1, 0, i % 3 ? {} : { label: true }); Object.assign(next, dropAt(next, [1e6, 0], all, tablet)); all.push(next); }
  assert.equal(all[0].x, 1); assert.equal(all[1].x, 1); assert.ok(all[1].y > all[0].y, "the next one comes below it"); apart(all, tablet); apart(all, phone);
  const three = [button("a", 0, 0.5), button("b", 1, 0.5), button("c", 1, 1, { size: "l" })]; for (const area of [tablet, phone]) { const places = apart(three, area); assert.ok(places.get("a")[0] < 60 && places.get("b")[0] > area.w - 60 && places.get("c")[1] > area.h - 60); }
  assert.deepEqual(toPoint(three[0], three, tablet), arrange(three, tablet).get("a"), "where there is room it is where it was put");
  const [x] = snapTo(three[1], [1140, 300], three, tablet); assert.equal(x, arrange(three, tablet).get("c")[0]); assert.equal(snapTo(three[1], [600, arrange(three, tablet).get("a")[1] + 6], three, tablet)[1], arrange(three, tablet).get("a")[1]);
  const onto = { ...three[1], ...dropAt(three[1], arrange(three, tablet).get("a"), three, tablet) }; assert.equal(onto.x, 0, "let go on another one it comes next to it, at the same edge"); apart([three[0], onto, three[2]], tablet);
});
