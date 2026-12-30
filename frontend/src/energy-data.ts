// The energy page reads what the Energy dashboard of Home Assistant already knows: which meters are the grid, the solar
// panels, the gas and the devices, and what they cost. Plain functions here, so they can be tested; the page is energy-page.ts.
import type { State, States } from "./devices";

type Flow = { stat_energy_from?: string; stat_energy_to?: string; stat_cost?: string | null; stat_compensation?: string | null; entity_energy_price?: string | null; number_energy_price?: number | null; entity_energy_price_export?: string | null };
type Power = { stat_rate?: string };
export type Source = Flow & { type: string; flow_from?: Flow[]; flow_to?: Flow[]; stat_rate?: string; power?: Power[] | Power; power_config?: { stat_rate?: string; stat_rate_from?: string; stat_rate_to?: string } };
export type Prefs = { energy_sources?: Source[]; device_consumption?: { stat_consumption: string; name?: string | null; stat_rate?: string | null; included_in_stat?: string | null }[] };
export type Info = { cost_sensors?: Record<string, string> };
type Registry = { entities?: Record<string, { device_id?: string | null; area_id?: string | null; hidden?: boolean; entity_category?: string | null } | undefined>; devices?: Record<string, { area_id?: string | null; name?: string | null; name_by_user?: string | null } | undefined> };

/** The meters of the house, as the Energy dashboard has them. */
export type Meters = {
  gridIn: string[]; gridOut: string[]; solar: string[]; gas: string[]; batteryIn: string[]; batteryOut: string[];
  /** Statistics of what it cost. */ costIn: string[]; gasCost: string[];
  /** The price of electricity and of gas: an entity, or a fixed number. */ price?: string | number; gasPrice?: string | number;
  power: { grid?: string; gridOut?: string; solar: string[]; battery?: string };
  devices: { stat: string; name?: string; rate?: string }[];
};
const list = <T>(value: T | T[] | undefined | null): T[] => value == null ? [] : Array.isArray(value) ? value : [value];
const rateOf = (source: Source) => source.stat_rate || list(source.power)[0]?.stat_rate || source.power_config?.stat_rate || source.power_config?.stat_rate_from || undefined;

export function metersOf(prefs?: Prefs | null, info?: Info | null): Meters {
  const out: Meters = { gridIn: [], gridOut: [], solar: [], gas: [], batteryIn: [], batteryOut: [], costIn: [], gasCost: [], power: { solar: [] }, devices: [] }, cost = info?.cost_sensors || {};
  const costOf = (flow: Flow, stat?: string) => flow.stat_cost || (stat && cost[stat]) || undefined;
  for (const source of prefs?.energy_sources || []) {
    if (source.type === "grid") {
      // Older versions keep the meters in flow_from and flow_to, newer ones on the source itself.
      const from = source.flow_from?.length ? source.flow_from : source.stat_energy_from ? [source] : [], to = source.flow_to?.length ? source.flow_to : source.stat_energy_to ? [source] : [];
      for (const flow of from) { if (flow.stat_energy_from) out.gridIn.push(flow.stat_energy_from); const c = costOf(flow, flow.stat_energy_from); if (c) out.costIn.push(c); out.price ??= flow.entity_energy_price || flow.number_energy_price || undefined; }
      for (const flow of to) if (flow.stat_energy_to) out.gridOut.push(flow.stat_energy_to);
      out.power.grid ??= rateOf(source); out.power.gridOut ??= source.power_config?.stat_rate_to || undefined;
    } else if (source.type === "solar") { if (source.stat_energy_from) out.solar.push(source.stat_energy_from); const rate = rateOf(source); if (rate) out.power.solar.push(rate); }
    else if (source.type === "battery") { if (source.stat_energy_from) out.batteryOut.push(source.stat_energy_from); if (source.stat_energy_to) out.batteryIn.push(source.stat_energy_to); out.power.battery ??= rateOf(source); }
    else if (source.type === "gas") { if (source.stat_energy_from) out.gas.push(source.stat_energy_from); const c = costOf(source, source.stat_energy_from); if (c) out.gasCost.push(c); out.gasPrice ??= source.entity_energy_price || source.number_energy_price || undefined; }
  }
  out.devices = (prefs?.device_consumption || []).filter(d => !d.included_in_stat).map(d => ({ stat: d.stat_consumption, name: d.name || undefined, rate: d.stat_rate || undefined }));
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
