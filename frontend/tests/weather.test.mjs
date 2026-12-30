// @ts-nocheck
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve: (name, context, next) => next(/^\.\.?\//.test(name) && !/\.\w+$/.test(name) ? `${name}.ts` : name, context) });
const { skyOf, weatherEntity, drift, sunThrough, daylight, CLEAR } = await import("../src/weather.ts");
const S = (id, state, attributes = {}) => ({ [id]: { entity_id: id, state, attributes } });

test("the weather entity: chosen, off, or the one for home", () => {
  const states = { ...S("weather.zee", "sunny"), ...S("weather.forecast_thuis", "rainy"), ...S("weather.kapot", "unavailable") };
  assert.equal(weatherEntity(states), "weather.forecast_thuis");
  assert.equal(weatherEntity(states, "weather.zee"), "weather.zee");
  assert.equal(weatherEntity(states, "off"), undefined);
  assert.equal(weatherEntity({}), undefined);
});

test("rain, snow, fog and thunder from the condition", () => {
  assert.deepEqual(skyOf({}), { ...CLEAR, entity: undefined });
  const rain = skyOf(S("weather.home", "pouring", { wind_speed: 36, wind_speed_unit: "km/h", wind_bearing: 225 }));
  assert.equal(rain.kind, "pour"); assert.equal(rain.rain, 1); assert.equal(rain.wind, 10); assert.equal(rain.bearing, 225);
  assert.ok(skyOf(S("weather.home", "lightning-rainy")).storm);
  assert.ok(skyOf(S("weather.home", "snowy")).snow > 0.5);
  const sleet = skyOf(S("weather.home", "snowy-rainy")); assert.ok(sleet.rain > 0 && sleet.snow > 0);
  assert.ok(skyOf(S("weather.home", "fog")).fog > 0.5);
  assert.equal(skyOf(S("weather.home", "sunny", { visibility: 0.3, visibility_unit: "km" })).fog, 0.7);
  assert.equal(skyOf(S("weather.home", "partlycloudy", { cloud_coverage: 20 })).cloud, 0.2);
  assert.equal(skyOf(S("weather.home", "rainy", { cloud_coverage: 20 })).cloud, 0.8, "rain comes from clouds");
  assert.equal(skyOf(S("weather.home", "windy", { wind_speed: 3, wind_speed_unit: "m/s" })).wind, 10);
  assert.equal(skyOf(S("weather.home", "rainy", { wind_bearing: "ZW" })).bearing, 225);
});

test("clouds take the sun away, and the wind blows the rain", () => {
  assert.ok(sunThrough(skyOf(S("weather.home", "sunny"))) > 0.9);
  assert.ok(sunThrough(skyOf(S("weather.home", "cloudy"))) < 0.25);
  assert.ok(daylight(skyOf(S("weather.home", "pouring"))) < daylight(skyOf(S("weather.home", "sunny"))));
  const [x, y] = drift({ ...CLEAR, wind: 10, bearing: 270 }, 0); assert.ok(Math.abs(x - 10) < 1e-9 && Math.abs(y) < 1e-9, "a west wind blows to the east, to the right of the plan");
  const [u, v] = drift({ ...CLEAR, wind: 10, bearing: 270 }, 90); assert.ok(Math.abs(u) < 1e-9 && Math.abs(v + 10) < 1e-9, "with east at the top of the plan, a west wind blows the rain up the plan");
});
