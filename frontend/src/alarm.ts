// The connection with Alarmo, the alarm center in Home Assistant. Alarmo decides and guards; this only asks and shows.
import { isGone, nameOf, type State, type States } from "./devices";
import type { WatchSettings } from "./watch";

export type AlarmHass = {
  states: States;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown>;
  connection?: { subscribeMessage(callback: (message: any) => void, message: Record<string, unknown>): Promise<() => void> };
};
/** A door, window or other sensor as it is set in Alarmo. */
export type Sensor = { entity_id: string; type: string; modes: string[]; always_on?: boolean; enabled?: boolean; allow_open?: boolean };
export type AlarmSettings = { cameras?: string[]; watch?: WatchSettings };
export type Mode = "away" | "home" | "night" | "vacation" | "custom";

/** The ways to switch on, with the number Home Assistant gives each of them. */
export const modes: { id: Mode; bit: number; icon: string; en: string; nl: string }[] = [
  { id: "away", bit: 2, icon: "mdi:shield-lock", en: "Away", nl: "Weg" }, { id: "home", bit: 1, icon: "mdi:shield-home", en: "Home", nl: "Thuis" }, { id: "night", bit: 4, icon: "mdi:shield-moon", en: "Night", nl: "Nacht" },
  { id: "vacation", bit: 32, icon: "mdi:shield-airplane", en: "Vacation", nl: "Vakantie" }, { id: "custom", bit: 16, icon: "mdi:shield-half-full", en: "Custom", nl: "Aangepast" },
];
export const modesOf = (state?: State) => modes.filter(mode => (Number(state?.attributes.supported_features) || 0) & mode.bit);
/** "armed_away", "arm_away" and "armed_custom_bypass" are all a mode. */
export const modeOf = (value?: string | null) => modes.find(mode => value?.replace(/^arm(ed)?_/, "").replace("_bypass", "") === mode.id);

export type Look = "off" | "on" | "busy" | "alarm" | "gone";
export function lookOf(state?: State): Look {
  if (!state || ["unavailable", "unknown"].includes(state.state)) return "gone";
  return state.state === "triggered" ? "alarm" : state.state === "arming" || state.state === "pending" ? "busy" : state.state === "disarmed" ? "off" : "on";
}
export const alarmIcon = (state?: State) => ({ off: "mdi:shield-off-outline", on: modeOf(state?.state)?.icon || "mdi:shield-lock", busy: "mdi:shield-alert-outline", alarm: "mdi:alarm-light", gone: "mdi:shield-home-outline" })[lookOf(state)];
/** Whether Alarmo wants a code. It says so for what can be done now. */
export function needsCode(state: State | undefined, action: Mode | "disarm") {
  const a = state?.attributes || {}; return action === "disarm" ? !!a.code_format : !!a.code_arm_required;
}

export type Watched = { id: string; name: string; type: string; open: boolean; gone: boolean; modes: string[]; always: boolean };
/** Every sensor of the alarm with its state now; what needs attention goes first. */
export function watched(sensors: Record<string, Sensor>, states: States): Watched[] {
  return Object.entries(sensors).filter(([, sensor]) => sensor.enabled !== false).map(([id, sensor]) => ({ id, name: nameOf(states, id), type: sensor.type, open: ["on", "open", "unlocked"].includes(states[id]?.state || ""), gone: isGone(states, id), modes: sensor.modes || [], always: !!sensor.always_on }))
    .sort((a, b) => Number(b.gone) - Number(a.gone) || Number(b.open) - Number(a.open) || a.name.localeCompare(b.name));
}

export type Happening = { at: number; state: string; by?: string; sensors: string[] };
/** What happened to the alarm, newest first, from the history of Home Assistant. */
export function happenings(list: { s: string; a?: Record<string, any>; lc?: number; lu?: number }[] = []): Happening[] {
  const out: Happening[] = []; let last = "";
  for (const { s, a, lc, lu } of list) { if (s === last || ["unavailable", "unknown", "arming", ""].includes(s)) continue; const first = !last; last = s; if (first && s === "disarmed") continue; out.push({ at: (lc ?? lu ?? 0) * 1000, state: s, by: a?.changed_by || undefined, sensors: Object.keys(a?.open_sensors || {}) }); }
  return out.reverse();
}

/** What went wrong with the last request; Alarmo sends it separately, the request itself always seems fine. */
export type Refusal = { why: "code" | "open" | "busy" | "silent" | "failed"; mode?: Mode; sensors: string[] };
type AlarmoEvent = { event: string; area_id?: string | null; context_id?: number | null; command?: string; open_sensors?: Record<string, string> };

/** One for the whole page, so a warning is there on every page. */
export class AlarmLink {
  found: "searching" | "yes" | "no" | "wait" = "searching";
  entity?: string; sensors: Record<string, Sensor> = {}; refusal?: Refusal; busy = false;
  /** Until when the time to leave or to come in runs, on the clock of this device. */
  until?: number; total = 0;
  private area?: string | null; private stops: (() => void)[] = []; private request = 0; private timer = 0; private again = 0; private seen = ""; private run = 0; private lost = false; private hass?: AlarmHass;
  private changed: () => void;
  constructor(changed: () => void) { this.changed = changed; }

  get state() { return this.entity ? this.hass?.states[this.entity] : undefined; }
  update(hass: AlarmHass) {
    const first = !this.hass; this.hass = hass; if (first) void this.start();
    const now = this.state?.state || "";
    // After a restart of Home Assistant or Alarmo the old subscriptions may be gone without a word.
    if (this.found === "yes") { if (!now || now === "unavailable") this.lost = true; else if (this.lost) { this.lost = false; void this.start(); return; } }
    if (now !== this.seen) { this.seen = now; if (["arming", "pending"].includes(now)) void this.countdown(); else this.until = undefined; if (this.busy) this.done(); }
  }
  /** Look for Alarmo, and keep listening to it. */
  async start() {
    const run = ++this.run, hass = this.hass; this.halt(); if (!hass) return;
    try {
      const all = await hass.callWS<{ entity_id: string; area_id: string | number }[]>({ type: "alarmo/entities" }); if (run !== this.run) return;
      // With several areas there is one alarm above them, which has number 0.
      const one = all.find(entry => entry.area_id === 0) || all[0]; if (!one) throw new Error("no alarm yet");
      this.entity = one.entity_id; this.area = one.area_id === 0 ? null : String(one.area_id); this.found = "yes"; this.seen = "";
      await this.readSensors();
      const listen = async (type: string, callback: (message: any) => void) => { const stop = await hass.connection?.subscribeMessage(callback, { type }); if (stop) { if (run === this.run) this.stops.push(stop); else stop(); } };
      await listen("alarmo_updated", message => this.told(message?.data)); await listen("alarmo_config_updated", () => void this.readSensors());
      if (run === this.run) this.update(this.hass!);
    } catch (error) {
      if (run !== this.run) return; this.found = (error as { code?: string })?.code === "unknown_command" ? "no" : "wait";
      // Home Assistant is still starting, or Alarmo is being installed.
      this.again = window.setTimeout(() => void this.start(), this.found === "no" ? 60000 : 10000);
    }
    this.changed();
  }
  stop() { this.run++; this.halt(); this.hass = undefined; this.busy = false; }
  private halt() { clearTimeout(this.again); clearTimeout(this.timer); for (const stop of this.stops) stop(); this.stops = []; }
  private async readSensors() { try { this.sensors = await this.hass!.callWS<Record<string, Sensor>>({ type: "alarmo/sensors" }); this.changed(); } catch { /* The state of the alarm itself is enough to go on. */ } }
  private async countdown() {
    try { const { delay, remaining } = await this.hass!.callWS<{ delay: number | null; remaining: number }>({ type: "alarmo/countdown", entity_id: this.entity }); this.until = remaining > 0 ? Date.now() + remaining * 1000 : undefined; this.total = delay || remaining; this.changed(); } catch { /* No clock then. */ }
  }
  private told(data?: AlarmoEvent) {
    if (!data || (data.area_id ?? null) !== this.area) return;
    const mine = !!data.context_id && data.context_id === this.request;
    if (data.event === "failed_to_arm") this.refuse({ why: "open", mode: modeOf(data.command)?.id, sensors: Object.keys(data.open_sensors || {}) });
    else if (!mine) return;
    else if (data.event === "invalid_code_provided" || data.event === "no_code_provided") this.refuse({ why: "code", sensors: [] });
    else if (data.event === "command_not_allowed") this.refuse({ why: "busy", sensors: [] });
    else if (data.event === "arm" || data.event === "disarm") this.done();
  }
  private refuse(refusal: Refusal) { clearTimeout(this.timer); this.busy = false; this.refusal = refusal; this.changed(); }
  private done() { clearTimeout(this.timer); this.busy = false; this.refusal = undefined; this.changed(); }
  clear() { this.refusal = undefined; this.changed(); }

  private async ask(service: string, data: Record<string, unknown>) {
    const request = this.request = Math.floor(Math.random() * 2 ** 30) + 1; this.busy = true; this.refusal = undefined; clearTimeout(this.timer); this.changed();
    // No answer is said out loud: nobody may think that the alarm is on when it is not.
    this.timer = window.setTimeout(() => { if (this.busy && request === this.request) this.refuse({ why: "silent", sensors: [] }); }, 8000);
    try { await this.hass!.callService("alarmo", service, { entity_id: this.entity, ...(service === "skip_delay" ? {} : { context_id: request }), ...data }); } catch { if (request === this.request) this.refuse({ why: "failed", sensors: [] }); }
  }
  arm(mode: Mode, code = "", force = false) { return this.ask("arm", { mode, ...(code ? { code } : {}), ...(force ? { force } : {}) }); }
  disarm(code = "") { return this.ask("disarm", code ? { code } : {}); }
  /** Do not wait for the time to leave. Never during the time to come in: then it would set off the alarm. */
  now() { return this.state?.state === "arming" ? this.ask("skip_delay", {}) : Promise.resolve(); }
}
