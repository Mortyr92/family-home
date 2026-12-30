// The energy page reads what the Energy dashboard of Home Assistant already knows: which meters are the grid, the solar
// panels, the gas and the devices, and what they cost. Plain functions here, so they can be tested; the page is energy-page.ts.
import type { State, States } from "./devices";

type Flow = { stat_energy_from?: string; stat_energy_to?: string; stat_cost?: string | null; stat_compensation?: string | null; entity_energy_price?: string | null; number_energy_price?: number | null; entity_energy_price_export?: string | null };
type Power = { stat_rate?: string };
export type Source = Flow & { type: string; name?: string; flow_from?: Flow[]; flow_to?: Flow[]; stat_rate?: string; power?: Power[] | Power; power_config?: { stat_rate?: string; stat_rate_from?: string; stat_rate_to?: string }; config_entry_solar_forecast?: string[] | null };
export type Prefs = { energy_sources?: Source[]; device_consumption?: { stat_consumption: string; name?: string | null; stat_rate?: string | null; included_in_stat?: string | null }[] };
export type Info = { cost_sensors?: Record<string, string> };
type Registry = { entities?: Record<string, { device_id?: string | null; area_id?: string | null; hidden?: boolean; entity_category?: string | null } | undefined>; devices?: Record<string, { area_id?: string | null; name?: string | null; name_by_user?: string | null } | undefined> };

/** The meters of the house, as the Energy dashboard has them. */
export type Meters = {
  gridIn: string[]; gridOut: string[]; solar: string[]; gas: string[]; batteryIn: string[]; batteryOut: string[];
  /** Statistics of what it cost. */ costIn: string[]; gasCost: string[];
  /** The price of electricity and of gas: an entity, or a fixed number. */ price?: string | number; gasPrice?: string | number;
  power: { grid?: string; gridOut?: string; solar: string[]; battery?: string };
  /** The devices at the top; each may have devices inside it, as "included in" in the Energy dashboard. */
  devices: Device[];
  water: string[]; waterCost: string[]; waterPrice?: string | number;
  /** What going back to the grid paid. */ compensation: string[];
  /** Every meter with its kind and what it cost, for the table of sources. */ rows: Row[];
  /** Config entries of solar forecasts. */ forecasts: string[];
};
export type Device = { stat: string; name?: string; rate?: string; parent?: string; children: Device[] };
export type Kind = "grid-in" | "grid-out" | "solar" | "battery-in" | "battery-out" | "gas" | "water";
export type Row = { kind: Kind; stat: string; cost?: string; name?: string };
const list = <T>(value: T | T[] | undefined | null): T[] => value == null ? [] : Array.isArray(value) ? value : [value];
const rateOf = (source: Source) => source.stat_rate || list(source.power)[0]?.stat_rate || source.power_config?.stat_rate || source.power_config?.stat_rate_from || undefined;

export function metersOf(prefs?: Prefs | null, info?: Info | null): Meters {
  const out: Meters = { gridIn: [], gridOut: [], solar: [], gas: [], batteryIn: [], batteryOut: [], costIn: [], gasCost: [], power: { solar: [] }, devices: [], water: [], waterCost: [], compensation: [], rows: [], forecasts: [] }, cost = info?.cost_sensors || {};
  const costOf = (flow: Flow, stat?: string) => flow.stat_cost || (stat && cost[stat]) || undefined;
  const row = (kind: Kind, stat: string | undefined, money?: string, name?: string) => { if (stat) out.rows.push({ kind, stat, ...(money ? { cost: money } : {}), ...(name ? { name } : {}) }); };
  for (const source of prefs?.energy_sources || []) {
    if (source.type === "grid") {
      // Older versions keep the meters in flow_from and flow_to, newer ones on the source itself.
      const from = source.flow_from?.length ? source.flow_from : source.stat_energy_from ? [source] : [], to = source.flow_to?.length ? source.flow_to : source.stat_energy_to ? [source] : [];
      for (const flow of from) { if (!flow.stat_energy_from) continue; out.gridIn.push(flow.stat_energy_from); const c = costOf(flow, flow.stat_energy_from); if (c) out.costIn.push(c); row("grid-in", flow.stat_energy_from, c); out.price ??= flow.entity_energy_price || flow.number_energy_price || undefined; }
      for (const flow of to) { if (!flow.stat_energy_to) continue; out.gridOut.push(flow.stat_energy_to); const c = flow.stat_compensation || cost[flow.stat_energy_to] || undefined; if (c) out.compensation.push(c); row("grid-out", flow.stat_energy_to, c); }
      out.power.grid ??= rateOf(source); out.power.gridOut ??= source.power_config?.stat_rate_to || undefined;
    } else if (source.type === "solar") { if (source.stat_energy_from) { out.solar.push(source.stat_energy_from); row("solar", source.stat_energy_from, undefined, source.name); } const rate = rateOf(source); if (rate) out.power.solar.push(rate); out.forecasts.push(...(source.config_entry_solar_forecast || [])); }
    else if (source.type === "battery") { if (source.stat_energy_from) out.batteryOut.push(source.stat_energy_from); if (source.stat_energy_to) out.batteryIn.push(source.stat_energy_to); row("battery-out", source.stat_energy_from); row("battery-in", source.stat_energy_to); out.power.battery ??= rateOf(source); }
    else if (source.type === "gas") { if (!source.stat_energy_from) continue; out.gas.push(source.stat_energy_from); const c = costOf(source, source.stat_energy_from); if (c) out.gasCost.push(c); row("gas", source.stat_energy_from, c); out.gasPrice ??= source.entity_energy_price || source.number_energy_price || undefined; }
    else if (source.type === "water") { if (!source.stat_energy_from) continue; out.water.push(source.stat_energy_from); const c = costOf(source, source.stat_energy_from); if (c) out.waterCost.push(c); row("water", source.stat_energy_from, c); out.waterPrice ??= source.entity_energy_price || source.number_energy_price || undefined; }
  }
  out.forecasts = [...new Set(out.forecasts)];
  const all = (prefs?.device_consumption || []).map((d): Device => ({ stat: d.stat_consumption, name: d.name || undefined, rate: d.stat_rate || undefined, parent: d.included_in_stat || undefined, children: [] })), byStat = new Map(all.map(d => [d.stat, d]));
  for (const device of all) { const parent = device.parent && device.parent !== device.stat ? byStat.get(device.parent) : undefined; if (parent) parent.children.push(device); }
  out.devices = all.filter(d => !d.parent || !byStat.has(d.parent) || d.parent === d.stat);
  return out;
}
/** Every device, the ones inside others too, with how deep it is. */
export function flatDevices(devices: Device[], depth = 0): { device: Device; depth: number }[] { return devices.flatMap(device => [{ device, depth }, ...flatDevices(device.children, depth + 1)]); }

/** The balance of a period, in kWh: what the house used and where it came from. Fractions go from 0 to 1. */
export function balance(t: { gridIn: number; gridOut: number; solar: number; batteryIn: number; batteryOut: number }) {
  const home = Math.max(0, t.gridIn + t.solar + t.batteryOut - t.gridOut - t.batteryIn);
  const solarHome = Math.max(0, Math.min(t.solar - t.gridOut - t.batteryIn, home)), fromGrid = Math.min(t.gridIn, home);
  return {
    home, solarHome, fromGrid, net: t.gridIn - t.gridOut,
    /** Of the sun, how much the house used itself (also via the battery). */ solarUsed: t.solar > 0 ? Math.min(Math.max((t.solar - t.gridOut) / t.solar, 0), 1) : undefined,
    /** Of what the house used, how much did not come from the grid. */ selfSufficient: home > 0 ? Math.min(Math.max(1 - fromGrid / home, 0), 1) : undefined,
  };
}
/** One value per slot, for a chart. */
export const series = (stats: Stats, ids: string[], slots: Date[]) => { const map = perPeriod(stats, ids); return slots.map(at => map.get(at.getTime()) ?? 0); };
/** The period that is `offset` periods before (negative) or after the one with `now` in it. */
export function shifted(period: Period, offset: number, now = new Date()) {
  const at = new Date(now);
  if (period === "day") at.setDate(at.getDate() + offset); else if (period === "week") at.setDate(at.getDate() + offset * 7); else if (period === "month") { at.setDate(1); at.setMonth(at.getMonth() + offset); } else { at.setMonth(0, 1); at.setFullYear(at.getFullYear() + offset); }
  return range(period, at);
}
/** A sensor that says how much of the electricity of the grid is fossil, in percent: CO2 Signal or Electricity Maps. */
export function fossilSensor(states: States): string | undefined {
  return Object.keys(states).sort().find(id => id.startsWith("sensor.") && states[id]?.attributes.unit_of_measurement === "%" && /fossil|grid_fossil|fossiel/.test(id));
}
/** The forecast of the solar panels, per hour, added up over the forecasts: start of the hour to kWh. */
export function forecastOf(result: Record<string, { wh_hours?: Record<string, number> } | undefined> | null | undefined, ids: string[]): Map<number, number> {
  const out = new Map<number, number>();
  for (const id of ids) for (const [at, wh] of Object.entries(result?.[id]?.wh_hours || {})) { const t = Date.parse(at); if (Number.isFinite(t) && Number.isFinite(wh)) { const hour = Math.floor(t / 3600000) * 3600000; out.set(hour, (out.get(hour) || 0) + wh / 1000); } }
  return out;
}

const GONE = ["unavailable", "unknown", ""];
export const watts = (state?: State) => { if (!state || GONE.includes(state.state)) return undefined; const value = Number(state.state); if (!Number.isFinite(value)) return undefined; const unit = String(state.attributes.unit_of_measurement || "W"); return unit === "kW" ? value * 1000 : unit === "MW" ? value * 1e6 : value; };
const isPower = (state?: State) => !!state && state.entity_id.startsWith("sensor.") && (state.attributes.device_class === "power" || ["W", "kW"].includes(state.attributes.unit_of_measurement));

/** Without power sensors in the Energy dashboard: the power sensors of the meter's own device, as a P1 meter has them. */
export function livePower(meters: Meters, states: States, registry?: Registry): { grid?: string; gridOut?: string } {
  if (meters.power.grid) return { grid: meters.power.grid, gridOut: meters.power.gridOut };
  const device = registry?.entities?.[meters.gridIn[0]]?.device_id; if (!device) return {};
  const own = Object.keys(states).filter(id => registry?.entities?.[id]?.device_id === device && isPower(states[id]) && !/phase|_l[123](_|$)|fase/.test(id));
  const take = own.find(id => /consum|deliver.*to.*client|afname|verbruik|import|usage/.test(id)) || own.find(id => !/produc|return|teruglever|export|injection/.test(id));
  const back = own.find(id => /produc|return|teruglever|export|injection/.test(id));
  return { grid: take, gridOut: back };
}

/** The power now: from and to the grid, of the solar panels and the battery, and what the house uses. */
export function powerNow(meters: Meters, states: States, registry?: Registry) {
  const live = livePower(meters, states, registry), grid = (watts(states[live.grid || ""]) ?? undefined), back = watts(states[live.gridOut || ""]) ?? 0;
  const solar = meters.power.solar.reduce((sum, id) => sum + Math.max(0, watts(states[id]) ?? 0), 0), battery = watts(states[meters.power.battery || ""]) ?? 0;
  const net = grid === undefined ? undefined : grid - back;
  return { grid: net, solar: meters.power.solar.length ? solar : undefined, battery: meters.power.battery ? battery : undefined, home: net === undefined ? undefined : Math.max(0, net + solar + battery) };
}

/** A price now, from an entity or a fixed number, in money per unit. */
export function priceNow(price: string | number | undefined, states: States): number | undefined {
  if (typeof price === "number") return price;
  const state = price ? states[price] : undefined; if (!state || GONE.includes(state.state)) return undefined;
  const value = Number(state.state); return Number.isFinite(value) ? value : undefined;
}

/** Prices for each hour or quarter of today and tomorrow, from the attributes that price integrations use. */
export type Slot = { start: number; end: number; price: number };
export function pricesOf(state?: State): Slot[] {
  if (!state) return [];
  const a = state.attributes, out: Slot[] = [];
  const add = (start: unknown, end: unknown, price: unknown, scale = 1) => { const s = typeof start === "number" ? start : Date.parse(String(start)), p = Number(price) * scale; if (Number.isFinite(s) && Number.isFinite(p)) out.push({ start: s, end: typeof end === "number" ? end : Number.isFinite(Date.parse(String(end))) ? Date.parse(String(end)) : NaN, price: p }); };
  // Nord Pool: raw_today and raw_tomorrow with start, end and value.
  for (const key of ["raw_today", "raw_tomorrow"]) for (const p of list(a[key])) add(p?.start, p?.end, p?.value);
  // ENTSO-e: prices_today and prices_tomorrow, or prices, with time and price.
  if (!out.length) for (const key of ["prices_today", "prices_tomorrow", "prices"]) for (const p of list(a[key])) add(p?.time ?? p?.from ?? p?.start ?? p?.startsAt, p?.till ?? p?.end, p?.price ?? p?.value ?? p?.total);
  // EnergyZero, Frank and others: today_prices / tomorrow_prices, or a forecast list (Zonneplan, in tenth-millionths).
  if (!out.length) for (const key of ["today_prices", "tomorrow_prices", "today", "tomorrow"]) for (const p of list(a[key])) if (p && typeof p === "object") add(p.time ?? p.from ?? p.start ?? p.startsAt ?? p.datetime, p.till ?? p.end, p.price ?? p.value ?? p.total);
  if (!out.length) for (const p of list(a.forecast)) if (p && typeof p === "object") add(p.datetime ?? p.start, p.end, p.electricity_price ?? p.price, p.electricity_price !== undefined && Math.abs(Number(p.electricity_price)) > 1000 ? 1e-7 : 1);
  out.sort((x, y) => x.start - y.start);
  for (let i = 0; i < out.length; i++) if (!Number.isFinite(out[i].end)) out[i].end = out[i + 1]?.start ?? out[i].start + 3600000;
  return out.filter((slot, i) => i === 0 || slot.start !== out[i - 1].start);
}
/** The cheapest stretch of `hours` hours that is still to come today or tomorrow. */
export function cheapest(slots: Slot[], hours: number, now = Date.now()): { start: number; end: number; price: number } | undefined {
  const coming = slots.filter(slot => slot.end > now); if (!coming.length) return undefined;
  let best: { start: number; end: number; price: number } | undefined;
  for (let i = 0; i < coming.length; i++) {
    let j = i, sum = 0, weight = 0;
    while (j < coming.length && coming[j].start < coming[i].start + hours * 3600000) { const length = coming[j].end - coming[j].start; sum += coming[j].price * length; weight += length; j++; }
    if (weight < hours * 3600000 * 0.99) break;
    const average = sum / weight; if (!best || average < best.price) best = { start: coming[i].start, end: coming[i].start + hours * 3600000, price: average };
  }
  return best;
}

/** Statistics from Home Assistant: per statistic a list of periods with what changed in them. */
export type Stats = Record<string, { start: number | string; end?: number | string; change?: number | null }[] | undefined>;
const time = (value: number | string) => typeof value === "number" ? value : Date.parse(value);
/** What changed in each period, added up over several statistics, keyed by the start of the period. */
export function perPeriod(stats: Stats, ids: string[]): Map<number, number> {
  const out = new Map<number, number>();
  for (const id of ids) for (const row of stats[id] || []) if (row.change != null) out.set(time(row.start), (out.get(time(row.start)) || 0) + row.change);
  return out;
}
export const total = (stats: Stats, ids: string[], from = -Infinity, to = Infinity) => { let sum = 0, any = false; for (const [start, value] of perPeriod(stats, ids)) if (start >= from && start < to) { sum += value; any = true; } return any ? sum : undefined; };

/** What is always on: the lowest use in an hour of the night, over the nights of the statistics, in watts. */
export function baseLoad(stats: Stats, gridIn: string[], solar: string[] = [], gridOut: string[] = []): number | undefined {
  const use = perPeriod(stats, gridIn), sun = perPeriod(stats, solar), back = perPeriod(stats, gridOut), night: number[] = [];
  for (const [start, value] of use) { const hour = new Date(start).getHours(); if (hour >= 1 && hour < 5) night.push(value + (sun.get(start) || 0) - (back.get(start) || 0)); }
  if (night.length < 3) return undefined;
  night.sort((a, b) => a - b);
  // Not the very lowest hour, which may be a moment without a reading: the second lowest.
  return Math.max(0, night[Math.min(1, night.length - 1)] * 1000);
}

/** The power of each room now, from the power sensors in its area. The meters of the house itself are left out. */
export function roomPower(rooms: { id: string; area?: string }[], states: States, registry: Registry | undefined, skip: string[]): Map<string, number> {
  const out = new Map<string, number>(), areaOf = (id: string) => { const entry = registry?.entities?.[id]; return entry?.area_id || (entry?.device_id ? registry?.devices?.[entry.device_id]?.area_id : undefined) || undefined; };
  const byArea = new Map<string, number>();
  for (const id of Object.keys(states)) {
    const state = states[id], entry = registry?.entities?.[id];
    if (!isPower(state) || skip.includes(id) || entry?.hidden || entry?.entity_category) continue;
    const area = areaOf(id), value = watts(state); if (!area || value === undefined || value <= 0) continue;
    byArea.set(area, (byArea.get(area) || 0) + value);
  }
  for (const room of rooms) if (room.area && byArea.has(room.area)) out.set(room.id, byArea.get(room.area)!);
  return out;
}

/** What uses the most now: the devices of the Energy dashboard with a power sensor, or else every power sensor in the house. */
export function topUsers(meters: Meters, states: States, registry: Registry | undefined, skip: string[], count = 6): { entity: string; name: string; watts: number }[] {
  const named = (id: string, own?: string) => { const device = registry?.devices?.[registry?.entities?.[id]?.device_id || ""]; return own || device?.name_by_user || device?.name || String(states[id]?.attributes.friendly_name || id); };
  let rows = meters.devices.filter(d => d.rate).map(d => ({ entity: d.rate!, name: named(d.rate!, d.name), watts: watts(states[d.rate!]) ?? 0 }));
  if (!rows.length) rows = Object.keys(states).filter(id => isPower(states[id]) && !skip.includes(id) && !registry?.entities?.[id]?.hidden && !registry?.entities?.[id]?.entity_category).map(id => ({ entity: id, name: named(id), watts: watts(states[id]) ?? 0 }));
  // One device once, by its biggest sensor.
  const seen = new Set<string>();
  return rows.filter(row => row.watts > 0.5).sort((a, b) => b.watts - a.watts).filter(row => { const device = registry?.entities?.[row.entity]?.device_id || row.entity; if (seen.has(device)) return false; seen.add(device); return true; }).slice(0, count);
}

/** The periods of the history: a day in hours, a week and a month in days, a year in months. */
export type Period = "day" | "week" | "month" | "year";
export function range(period: Period, now = new Date()): { start: Date; end: Date; step: "hour" | "day" | "month"; slots: Date[] } {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (period === "week") start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  if (period === "month") start.setDate(1);
  if (period === "year") { start.setMonth(0); start.setDate(1); }
  const end = new Date(start), step = period === "day" ? "hour" : period === "year" ? "month" : "day";
  if (period === "day") end.setDate(end.getDate() + 1); else if (period === "week") end.setDate(end.getDate() + 7); else if (period === "month") end.setMonth(end.getMonth() + 1); else end.setFullYear(end.getFullYear() + 1);
  const slots: Date[] = [];
  for (const at = new Date(start); at < end;) { slots.push(new Date(at)); if (step === "hour") at.setHours(at.getHours() + 1); else if (step === "day") at.setDate(at.getDate() + 1); else at.setMonth(at.getMonth() + 1); }
  return { start, end, step, slots };
}

/** A period that is still going on is compared with the same part of the one before. The slot that `until` falls in counts for the part that has passed. */
export function soFar(stats: Stats, until: number): Stats {
  const out: Stats = {};
  for (const [id, rows] of Object.entries(stats)) out[id] = rows?.filter(row => time(row.start) < until).map(row => {
    const start = time(row.start), end = row.end === undefined ? NaN : time(row.end);
    return row.change != null && end > until ? { ...row, change: row.change * (until - start) / (end - start) } : row;
  });
  return out;
}
/** What a kWh cost on average in a period, for the costs of each device. */
export const averageCost = (cost: number | undefined, kwh: number) => cost !== undefined && kwh > 0.01 ? cost / kwh : undefined;

/** Energy meters in Home Assistant that the Energy dashboard does not use yet: one for each device, without the meters it already has. */
export type Listed = { statistic_id: string; name?: string | null; has_sum?: boolean; unit_class?: string | null };
export function otherMeters(listed: Listed[] | undefined | null, meters: Meters, states: States, registry?: Registry): { stat: string; name: string }[] {
  const known = new Set([...meters.rows.map(row => row.stat), ...flatDevices(meters.devices).map(d => d.device.stat)]), deviceOf = (id: string) => registry?.entities?.[id]?.device_id || undefined;
  const taken = new Set([...known].map(deviceOf).filter(Boolean)), best = new Map<string, string>();
  // Of the sensors of one device, the one that counts on, not that of today or last month.
  const part = (id: string) => /today|daily|yesterday|week|month|year|vandaag|gisteren|maand|jaar|cost|return|export|produc|teruglever/.test(id) ? 1 : 0;
  for (const { statistic_id: id, has_sum, unit_class } of listed || []) {
    const entry = registry?.entities?.[id], device = deviceOf(id);
    if (!id.startsWith("sensor.") || has_sum === false || unit_class !== "energy" || known.has(id) || entry?.hidden || !states[id] || (device && taken.has(device))) continue;
    const key = device || id, old = best.get(key);
    if (!old || part(id) < part(old) || (part(id) === part(old) && id.length < old.length)) best.set(key, id);
  }
  return [...best].map(([key, stat]) => { const device = registry?.devices?.[key]; return { stat, name: device?.name_by_user || device?.name || String(states[stat]?.attributes.friendly_name || stat) }; }).sort((a, b) => a.name.localeCompare(b.name));
}

/** A file for a spreadsheet. In Dutch a spreadsheet expects a comma in numbers and a semicolon between columns. */
export function csvOf(rows: (string | number | undefined)[][], dutch: boolean): string {
  const cell = (value: string | number | undefined) => { if (value === undefined) return ""; if (typeof value === "number") { const text = String(Math.round(value * 1000) / 1000); return dutch ? text.replace(".", ",") : text; } const safe = /^[=+@-]/.test(value) ? `'${value}` : value; return /[";,\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe; };
  return `\ufeff${rows.map(row => row.map(cell).join(dutch ? ";" : ",")).join("\r\n")}\r\n`;
}
