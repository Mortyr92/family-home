import test from "node:test";
import assert from "node:assert/strict";
import { active, ago, tell, worst } from "../src/health.ts";
import { layout, quality, strength } from "../src/network.ts";
import { frameMinutes, frameOn, listPhotos, nextEvents, shuffled } from "../src/photos.ts";

const nl = (en, dutch) => dutch, en = english => english;

test("a device goes to the middle over the best way, not the shortest", () => {
  const node = (ieee, type = "Router") => ({ ieee, name: ieee, type });
  const { spots, rings } = layout({ nodes: [node("c", "Coordinator"), node("near"), node("far"), node("leaf", "EndDevice"), node("lost", "EndDevice")], links: [
    { from: "near", to: "c", lqi: 200 }, { from: "far", to: "c", lqi: 20 }, { from: "far", to: "near", lqi: 160 }, { from: "leaf", to: "far", lqi: 120 }, { from: "c", to: "far", lqi: 150 }, { from: "leaf", to: "gone", lqi: 9 }] });
  assert.equal(spots.get("near").parent, "c"); assert.equal(spots.get("far").parent, "near"); assert.equal(spots.get("leaf").parent, "far");
  assert.deepEqual([spots.get("c").depth, spots.get("far").depth, spots.get("leaf").depth, spots.get("lost").depth, rings.length], [0, 2, 3, -1, 3]);
  for (const spot of spots.values()) assert.ok(Math.hypot(spot.x, spot.y) <= 1.0001);
});
test("a device on a battery passes on nothing, and Thread has no stick", () => {
  const { spots } = layout({ nodes: [{ ieee: "a", type: "EndDevice" }, { ieee: "b", type: "EndDevice" }, { ieee: "r", type: "Router" }], links: [{ from: "a", to: "r", lqi: 255 }, { from: "a", to: "b", lqi: 255 }] });
  assert.equal(spots.get("r").depth, 0); assert.equal(spots.get("a").depth, 1); assert.equal(spots.get("b").depth, -1);
  assert.equal(layout({ nodes: [], links: [] }).spots.size, 0);
});
test("how good a signal is", () => {
  assert.deepEqual([200, 60, 10, null].map(quality), ["good", "fair", "poor", "none"]);
  assert.deepEqual([[-60, true], [-75, true], [-85, true], [-70, false], [-95, false]].map(([v, wifi]) => strength(v, wifi)), ["good", "fair", "poor", "good", "poor"]);
});
test("every problem has words and a place to solve it", () => {
  const base = { id: "x", level: "low", group: "device", title: "Raam", device_id: "d1" };
  for (const kind of ["battery", "unavailable", "orphan", "integration", "login", "repair", "lost", "invalid", "failed", "off", "bridge", "bridge_restart", "bridge_join", "zigbee_offline", "silent", "interview", "weak", "left", "matter_offline", "matter_weak"])
    for (const s of [nl, en]) { const told = tell({ ...base, kind, domain: "automation", edit: "a", signal: 12, times: 3, since: Date.now() / 1000 - 7200 }, s); assert.ok(told.text.length > 10 && !/undefined|null|NaN/.test(told.text + (told.todo || "")), `${kind}: ${told.text}`); }
  const lost = tell({ ...base, group: "automation", kind: "lost", domain: "automation", edit: "abc", missing: ["light.a", "light.b", "light.c", "light.d"] }, nl);
  assert.equal(lost.text, "Deze automatisering gebruikt iets dat er niet meer is: light.a, light.b, light.c en nog 1."); assert.equal(lost.path, "/config/automation/edit/abc");
  assert.equal(tell({ ...base, group: "script", kind: "lost", missing: [], devices: 2 }, nl).text, "Dit script gebruikt 2 apparaten die er niet meer zijn.");
  assert.equal(tell({ ...base, kind: "battery", battery: 0 }, nl).text, "De batterij is leeg.");
  assert.equal(tell({ ...base, kind: "repair" }, nl, "Titel").text, "Titel");
});
test("ignored problems do not count", () => {
  const issues = [{ level: "high", ignored: true }, { level: "low" }, { level: "medium" }];
  assert.equal(active(issues).length, 2); assert.equal(worst(active(issues)), "medium"); assert.equal(worst([]), undefined);
  const now = 1e12; assert.deepEqual([null, 0.5, 5, 120, 60 * 24 * 3].map(min => ago(min === null ? null : now / 1000 - min * 60, nl, now)), ["nog niet gehoord", "zojuist", "5 min geleden", "2 uur geleden", "3 dagen geleden"]);
});
test("the photo frame does the same as in Family Organizer", async () => {
  assert.equal(frameOn("", ["wall"], "wall"), true); assert.equal(frameOn("", ["wall"], "me"), false); assert.equal(frameOn("true", [], "me"), true); assert.equal(frameOn("false", ["wall"], "wall"), false); assert.equal(frameOn("", undefined, "wall"), false);
  assert.deepEqual([frameMinutes({}), frameMinutes({}, 2), frameMinutes({ photo_frame_minutes: 10 }, 2)], [5, 2, 10]);
  const tree = { root: [{ media_content_id: "a.jpg", media_class: "image" }, { media_content_id: "sub", can_expand: true }, { media_content_id: "x.mp4", media_class: "video" }], sub: [{ media_content_id: "b.jpg", media_content_type: "image/jpeg" }, { media_content_id: "deep", can_expand: true }], deep: [{ media_content_id: "c.jpg", media_class: "image" }] };
  assert.deepEqual(await listPhotos({ callWS: async ({ media_content_id }) => ({ children: tree[media_content_id] }) }, "root"), ["a.jpg", "b.jpg"]);
  assert.deepEqual(shuffled([1, 2, 3, 4]).sort(), [1, 2, 3, 4]);
  const now = Date.parse("2026-12-31T12:00:00Z"), at = hour => `2026-12-31T${hour}:00:00Z`;
  const states = { "calendar.x": { entity_id: "calendar.x", attributes: {} }, "sensor.a": { entity_id: "sensor.a", attributes: { next_event: null, events: [{ title: "Later", start: at("15"), end: at("16") }, { title: "Voorbij", start: at("08"), end: at("09") }, { title: "Oudjaar", start: "2026-12-31", end: "2027-01-01", all_day: true }, { title: "Nu", start: at("11"), end: at("13") }] } } };
  assert.deepEqual(nextEvents(states, now).map(event => event.title), ["Oudjaar", "Nu", "Later"]); assert.deepEqual(nextEvents({}, now), []);
});
