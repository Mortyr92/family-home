import { LitElement, css, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { controlStyles } from "./controls";
import { nameOf, type States } from "./devices";
import { averageCost, balance, baseLoad, cheapest, csvOf, flatDevices, forecastOf, fossilSensor, metersOf, otherMeters, perPeriod, powerNow, priceNow, pricesOf, range, roomPower, series, shifted, soFar, topUsers, total, livePower, watts, type Device, type Info, type Kind, type Listed, type Meters, type Period, type Prefs, type Stats } from "./energy-data";
import { bounds, type House } from "./house";

type Hass = { states: States; language?: string; locale?: { time_format?: string }; entities?: Record<string, any>; devices?: Record<string, any>; areas?: Record<string, any>; callWS<T>(message: Record<string, unknown>): Promise<T> };
type Tab = "overview" | "electricity" | "gas" | "water" | "devices";
type Stack = { name: string; tone: string; values: number[]; below?: boolean };
const HEAT = "sensor.family_home_gas_heating", HOT = "sensor.family_home_gas_hot_water";
const day = (at = new Date()) => new Date(at.getFullYear(), at.getMonth(), at.getDate());
const sum = (values: Iterable<number>) => { let s = 0; for (const v of values) s += v; return s; };
const TONES = ["var(--amber)", "#f6c453", "#e8a33b", "#ffd98a"], DEVICE_TONES = ["#60a5fa", "#34d399", "#f472b6", "#a78bfa", "#fbbf24", "#22d3ee", "#fb7185", "#a3e635"];

/** The energy of the house in tabs: an overview, electricity, gas, water and the devices, for a day, week, month or year. */
@customElement("family-home-energy")
export class FamilyHomeEnergy extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) house?: House;
  @property() language = "en";
  @state() private prefs?: Prefs | null;
  @state() private info?: Info | null;
  @state() private hours: Stats = {};
  @state() private months: Stats = {};
  /** The chosen period, and the one before it to compare. */
  @state() private now_: Stats = {};
  @state() private prior: Stats = {};
  @state() private fossil?: Map<number, number>;
  @state() private forecast?: Map<number, number>;
  @state() private tab: Tab = "overview";
  @state() private period: Period = "day";
  @state() private at = new Date();
  @state() private compare = false;
  @state() private failed = false;
  @state() private busy = false;
  /** The device whose own chart is open, by its statistic. */
  @state() private device?: string;
  /** Every energy statistic of Home Assistant, to find meters that are not in the Energy dashboard. */
  private listed?: Listed[] | null;
  private turn = 0;
  private timer = 0;
  private loading = false;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  private n(value: number, digits = 0) { return value.toLocaleString(this.language, { minimumFractionDigits: digits, maximumFractionDigits: digits }); }
  private money(value: number) { return value.toLocaleString(this.language, { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  private time(at: number) { return new Date(at).toLocaleTimeString(this.language, { hour: "2-digit", minute: "2-digit", ...(this.hass?.locale?.time_format === "12" ? { hour12: true } : { hourCycle: "h23" }) }); }
  private kwh(value: number) { const size = Math.abs(value); return `${this.n(value, size < 10 ? 2 : size < 1000 ? 1 : 0)} kWh`; }
  private get meters(): Meters { return metersOf(this.prefs, this.info); }
  private get range() { return range(this.period, this.at); }

  connectedCallback() { super.connectedCallback(); this.timer = window.setInterval(() => void this.loadStats(), 5 * 60000); }
  disconnectedCallback() { clearInterval(this.timer); super.disconnectedCallback(); }
  protected willUpdate(changed: PropertyValues) { if (changed.has("hass") && this.hass && this.prefs === undefined && !this.loading) void this.load(); }

  private async load() {
    this.loading = true;
    try {
      const [prefs, info] = await Promise.all([this.hass!.callWS<Prefs>({ type: "energy/get_prefs" }).catch(() => null), this.hass!.callWS<Info>({ type: "energy/info" }).catch(() => null)]);
      this.listed = await this.hass!.callWS<Listed[]>({ type: "recorder/list_statistic_ids", statistic_type: "sum" }).catch(() => null);
      this.prefs = prefs; this.info = info;
      await this.loadStats();
    } finally { this.loading = false; }
  }
  private async stats(start: Date, end: Date, period: "hour" | "day" | "month", ids: string[]): Promise<Stats> {
    const wanted = [...new Set(ids.filter(Boolean))]; if (!wanted.length || !this.hass) return {};
    return this.hass.callWS<Stats>({ type: "recorder/statistics_during_period", start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: wanted, period, types: ["change"], units: { energy: "kWh" } });
  }
  private others() { return otherMeters(this.listed, this.meters, this.hass!.states, this.hass); }
  private ids() {
    const m = this.meters;
    return [...m.gridIn, ...m.gridOut, ...m.solar, ...m.gas, ...m.costIn, ...m.gasCost, ...m.batteryIn, ...m.batteryOut, ...m.water, ...m.waterCost, ...m.compensation, ...flatDevices(m.devices).map(d => d.device.stat), ...this.others().map(d => d.stat), HEAT, HOT];
  }
  private async loadStats() {
    if (!this.hass || !this.prefs) return;
    const m = this.meters, now = new Date(), week = day(now); week.setDate(week.getDate() - 7);
    const year = new Date(now.getFullYear(), 0, 1), end = new Date(now.getTime() + 3600000);
    try {
      [this.hours, this.months] = await Promise.all([this.stats(week, end, "hour", [...m.gridIn, ...m.gridOut, ...m.solar, ...m.gas, ...m.costIn, ...m.gasCost, ...m.batteryIn, ...m.batteryOut]), this.stats(year, end, "month", [...m.gas, HEAT, HOT])]);
      await this.loadPeriod(); this.failed = false;
    } catch { this.failed = true; }
  }
  /** The statistics of the chosen period and of the one before, the fossil part of the grid and the solar forecast. */
  private async loadPeriod() {
    // Tapping on quickly asks for several periods; only the last one counts.
    const turn = ++this.turn, m = this.meters, r = this.range, back = shifted(this.period, -1, this.at), ids = this.ids(), co2 = fossilSensor(this.hass!.states);
    const [now, before, fossil, forecast] = await Promise.all([
      this.stats(r.start, r.end, r.step, ids), this.stats(back.start, back.end, back.step, ids),
      co2 && m.gridIn.length ? this.hass!.callWS<Record<string, number>>({ type: "energy/fossil_energy_consumption", start_time: r.start.toISOString(), end_time: r.end.toISOString(), energy_statistic_ids: m.gridIn, co2_statistic_id: co2, period: r.step === "month" ? "month" : r.step }).catch(() => undefined) : undefined,
      m.forecasts.length && this.period === "day" ? this.hass!.callWS<Record<string, { wh_hours?: Record<string, number> }>>({ type: "energy/solar_forecast" }).catch(() => undefined) : undefined,
    ]);
    if (turn !== this.turn) return;
    this.now_ = now; this.prior = before;
    this.fossil = fossil ? new Map(Object.entries(fossil).map(([k, v]) => [Number.isFinite(Number(k)) ? Number(k) : Date.parse(k), v])) : undefined;
    this.forecast = forecast ? forecastOf(forecast, m.forecasts) : undefined;
  }
  private async go(change: Partial<{ period: Period; at: Date }>) {
    if (change.period) this.period = change.period; if (change.at) this.at = change.at;
    this.busy = true;
    try { await this.loadPeriod(); this.failed = false; } catch { this.failed = true; } finally { this.busy = false; }
  }

  /** Electricity the house used: from the grid, plus the sun, minus what went back. */
  private used(stats: Stats, from?: number, to?: number) {
    const m = this.meters, value = (ids: string[]) => total(stats, ids, from, to) ?? 0, any = total(stats, m.gridIn, from, to);
    return any === undefined ? undefined : value(m.gridIn) + value(m.solar) - value(m.gridOut) + value(m.batteryOut) - value(m.batteryIn);
  }
  private cost(stats: Stats, costs: string[], amount: number | undefined, price: string | number | undefined, from?: number, to?: number, ids: string[] = []) {
    if (costs.length) return total(stats, costs, from, to);
    if (typeof price === "number") return amount !== undefined ? amount * price : undefined;
    // A price that changes every hour: each hour of use at the price of that hour, as long as the prices reach back that far.
    const slots = price ? pricesOf(this.hass!.states[price]) : [];
    if (!slots.length || !ids.length) return undefined;
    let total_ = 0;
    for (const [start, value] of perPeriod(stats, ids)) {
      if ((from !== undefined && start < from) || (to !== undefined && start >= to)) continue;
      const slot = slots.find(s => s.start <= start && s.end > start); if (!slot) return undefined;
      total_ += value * slot.price;
    }
    return total_;
  }
  /** An average price, for estimates: the fixed price, or the average of the prices known for today. */
  private averagePrice(): number | undefined {
    const price = this.meters.price; if (typeof price === "number") return price;
    const slots = price ? pricesOf(this.hass!.states[price]) : []; return slots.length ? slots.reduce((a, s) => a + s.price, 0) / slots.length : priceNow(price, this.hass!.states);
  }
  /** The totals of a period. */
  private totals(stats: Stats) {
    const m = this.meters, v = (ids: string[]) => total(stats, ids) ?? 0;
    const t = { gridIn: v(m.gridIn), gridOut: v(m.gridOut), solar: v(m.solar), batteryIn: v(m.batteryIn), batteryOut: v(m.batteryOut), gas: v(m.gas), water: v(m.water) };
    const elCost = m.gridIn.length ? this.cost(stats, m.costIn, t.gridIn, m.price, undefined, undefined, m.gridIn) : undefined, back = m.compensation.length ? total(stats, m.compensation) : undefined;
    return { ...t, ...balance(t), elCost, back, gasCost: m.gas.length ? this.cost(stats, m.gasCost, t.gas, m.gasPrice) : undefined, waterCost: m.water.length ? this.cost(stats, m.waterCost, t.water, m.waterPrice) : undefined, any: total(stats, [...m.gridIn, ...m.gas, ...m.water, ...m.solar]) !== undefined };
  }
  private unit(stat: string, fallback: string) { const u = this.hass!.states[stat]?.attributes.unit_of_measurement; return typeof u === "string" && u ? (/^[kMGT]?(Wh|J|cal)$/.test(u) ? "kWh" : u) : fallback; }
  private name(stat: string, own?: string) { return own || nameOf(this.hass!.states, stat) || stat; }

  render() {
    if (!this.hass) return nothing;
    const title = html`<span class="title"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>${this.s("Energy", "Energie")}`;
    if (this.prefs === undefined) return html`<h1>${title}</h1><p class="muted">${this.s("Loading…", "Laden…")}</p>`;
    const m = this.meters;
    if (!m.gridIn.length && !m.gas.length && !m.solar.length && !m.water.length) return html`<h1>${title}</h1><section class="card lone"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("Set up the Energy dashboard first", "Stel eerst het Energie-dashboard in")}</h3><p>${this.s("This page uses the meters of the Energy dashboard of Home Assistant: the grid (your smart meter), solar panels, gas and devices. Nothing needs to be set up twice.", "Deze pagina gebruikt de meters van het Energie-dashboard van Home Assistant: het net (je slimme meter), zonnepanelen, gas en apparaten. Je hoeft niets dubbel in te stellen.")}</p><a class="button primary" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>`;
    const tabs: [Tab, string, string, boolean][] = [["overview", "mdi:view-dashboard-outline", this.s("Overview", "Overzicht"), true], ["electricity", "mdi:lightning-bolt", this.s("Electricity", "Stroom"), !!(m.gridIn.length || m.solar.length)], ["gas", "mdi:fire", "Gas", !!m.gas.length], ["water", "mdi:water", this.s("Water", "Water"), !!m.water.length], ["devices", "mdi:power-plug-outline", this.s("Devices", "Apparaten"), true]];
    const tab = tabs.find(([id, , , shown]) => id === this.tab && shown) ? this.tab : "overview";
    return html`<h1>${title}<a class="settings" href="/config/energy" title=${this.s("Energy settings of Home Assistant", "Energie-instellingen van Home Assistant")}><ha-icon icon="mdi:cog-outline"></ha-icon></a></h1>
      <div class="top"><nav class="pages" role="tablist" aria-label=${this.s("Energy", "Energie")}>${tabs.filter(([, , , shown]) => shown).map(([id, icon, name]) => html`<button role="tab" aria-selected=${tab === id} class=${tab === id ? "active" : ""} @click=${() => { this.tab = id; }}><ha-icon icon=${icon}></ha-icon>${name}</button>`)}</nav>${this.picker()}</div>
      ${this.failed ? html`<p class="problem" role="alert">${this.s("The history could not be read. It tries again in a few minutes.", "De geschiedenis kon niet worden gelezen. Over een paar minuten opnieuw.")}</p>` : nothing}
      <div class=${this.busy ? "body busy" : "body"} aria-busy=${this.busy}>${tab === "overview" ? this.overview() : tab === "electricity" ? this.electricity() : tab === "gas" ? this.gas() : tab === "water" ? this.water() : this.devicesTab()}</div>`;
  }

  /** Day, week, month or year; back and forth; and comparing with the period before. */
  private picker() {
    const r = this.range, now = new Date(), current = now >= r.start && now < r.end, last = new Date(r.end.getTime() - 1);
    const label = this.period === "day" ? r.start.toLocaleDateString(this.language, { weekday: "long", day: "numeric", month: "long", ...(r.start.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {}) })
      : this.period === "week" ? `${r.start.toLocaleDateString(this.language, { day: "numeric", month: "short" })} – ${last.toLocaleDateString(this.language, { day: "numeric", month: "short", ...(last.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {}) })}`
      : this.period === "month" ? r.start.toLocaleDateString(this.language, { month: "long", year: "numeric" }) : String(r.start.getFullYear());
    const periods: [Period, string][] = [["day", this.s("Day", "Dag")], ["week", this.s("Week", "Week")], ["month", this.s("Month", "Maand")], ["year", this.s("Year", "Jaar")]];
    return html`<div class="picker"><span class="tabs" role="group" aria-label=${this.s("Period", "Periode")}>${periods.map(([id, name]) => html`<button class=${this.period === id ? "active" : ""} aria-pressed=${this.period === id} @click=${() => void this.go({ period: id })}>${name}</button>`)}</span>
      <span class="when"><button class="round" aria-label=${this.s("Earlier", "Eerder")} @click=${() => void this.go({ at: shifted(this.period, -1, this.at).start })}><ha-icon icon="mdi:chevron-left"></ha-icon></button><b>${label}</b><button class="round" aria-label=${this.s("Later", "Later")} ?disabled=${current} @click=${() => void this.go({ at: shifted(this.period, 1, this.at).start })}><ha-icon icon="mdi:chevron-right"></ha-icon></button>${current ? nothing : html`<button class="now-btn" @click=${() => void this.go({ at: new Date() })}>${this.s("Now", "Nu")}</button>`}</span>
      <label class="compare"><input type="checkbox" .checked=${this.compare} @change=${(e: Event) => { this.compare = (e.target as HTMLInputElement).checked; }}>${this.s("Compare with before", "Vergelijk met ervoor")}</label><button class="round" title=${this.s("Download for a spreadsheet", "Downloaden voor Excel")} aria-label=${this.s("Download for a spreadsheet", "Downloaden voor Excel")} @click=${() => this.download()}><ha-icon icon="mdi:download"></ha-icon></button></div>`;
  }
  private get current() { const r = this.range, now = new Date(); return now >= r.start && now < r.end; }
  private beforeName() { return ({ day: this.s("the day before", "de dag ervoor"), week: this.s("the week before", "de week ervoor"), month: this.s("the month before", "de maand ervoor"), year: this.s("the year before", "het jaar ervoor") } as Record<Period, string>)[this.period]; }
  /** How much more or less than the period before; for a period that is not over yet, only the same part of the one before. */
  private delta(now: number | undefined, before: number | undefined, lessIsGood = true) {
    if (now === undefined || before === undefined || Math.abs(before) < 1e-6) return nothing;
    const diff = Math.round((now / before - 1) * 100); if (Math.abs(diff) < 2) return html`<small class="same">${this.s(`same as ${this.beforeName()}`, `gelijk aan ${this.beforeName()}`)}</small>`;
    const good = lessIsGood ? diff < 0 : diff > 0;
    return html`<small class=${good ? "less" : "more"}>${diff < 0 ? "▼" : "▲"} ${Math.abs(diff)}% ${this.s(`than ${this.beforeName()}`, `t.o.v. ${this.beforeName()}`)}</small>`;
  }
  /** The period before, up to the same moment when the chosen period is still going on. */
  private beforeSoFar(): Stats {
    if (!this.current) return this.prior;
    // Home Assistant adds up the statistics after every full hour.
    return soFar(this.prior, shifted(this.period, -1, this.at).start.getTime() + (Math.floor(Date.now() / 3600000) * 3600000 - this.range.start.getTime()));
  }

  private label(at: Date, i: number) {
    const r = this.range;
    return r.step === "hour" ? (i % 3 ? "" : `${at.getHours()}`) : r.step === "month" ? at.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? at.toLocaleDateString(this.language, { weekday: "short" }) : ((i + 1) % 5 && i ? "" : `${at.getDate()}`);
  }
  /** A bar chart with stacks above and below the line; `ghost` marks the period before, `line` a forecast. Tap a bar for that day or month. */
  private chart(stacks: Stack[], unit: string, digits: number, before?: number[], forecast?: number[], name = "") {
    const r = this.range, slots = r.slots, ghost = before && slots.map((_, i) => before[i] ?? 0), line = forecast && slots.map((_, i) => forecast[i] ?? 0), up = slots.map((_, i) => sum(stacks.filter(s => !s.below).map(s => Math.max(0, s.values[i])))), down = slots.map((_, i) => sum(stacks.filter(s => s.below).map(s => Math.max(0, s.values[i]))));
    const top = Math.max(1e-6, ...up, ...(ghost || []), ...(line || [])), bottom = Math.max(0, ...down), share = bottom ? top / (top + bottom) : 1, drill = r.step !== "hour";
    const tip = (i: number) => [`${this.slotName(slots[i])}`, ...stacks.filter(s => s.values[i]).map(s => `${s.name}: ${this.n(s.values[i], digits)} ${unit}`), ...(ghost ? [`${this.s("Before", "Ervoor")}: ${this.n(ghost[i], digits)} ${unit}`] : []), ...(line && line[i] ? [`${this.s("Forecast", "Verwachting")}: ${this.n(line[i], digits)} ${unit}`] : [])].join("\n");
    return html`<div class="chart" role="img" aria-label=${name}><div class="scale"><small>${this.n(top, top < 10 ? 1 : 0)} ${unit}</small>${bottom ? html`<small style=${`top:${share * 100}%`}>0</small><small class="low">−${this.n(bottom, bottom < 10 ? 1 : 0)}</small>` : nothing}</div>
      <div class="cols">${slots.map((at, i) => html`<button class=${`c ${drill ? "drill" : ""} ${at.getTime() <= Date.now() && at.getTime() + 3600000 > Date.now() && r.step === "hour" ? "here" : ""}`} title=${tip(i)} aria-label=${tip(i).replace(/\n/g, ", ")} tabindex=${drill ? 0 : -1} @click=${() => { if (drill) void this.go({ period: r.step === "month" ? "month" : "day", at }); }}>
        <span class="up" style=${`height:${share * 100}%`}>${stacks.filter(s => !s.below).map(s => html`<i style=${`height:${Math.max(0, s.values[i]) / top * 100}%;background:${s.tone}`}></i>`)}${ghost ? html`<em class="ghost" style=${`bottom:${ghost[i] / top * 100}%`}></em>` : nothing}${line && line[i] ? html`<em class="line" style=${`bottom:${line[i] / top * 100}%`}></em>` : nothing}</span>
        ${bottom ? html`<span class="down" style=${`height:${(1 - share) * 100}%`}>${stacks.filter(s => s.below).map(s => html`<i style=${`height:${Math.max(0, s.values[i]) / bottom * 100}%;background:${s.tone}`}></i>`)}</span>` : nothing}
        <small>${this.label(at, i)}</small></button>`)}</div></div>
      <div class="legend">${stacks.map(s => html`<span><i style=${`background:${s.tone}`}></i>${s.name} <b>${this.n(sum(s.values), digits)} ${unit}</b></span>`)}${ghost ? html`<span><i class="ghost-key"></i>${this.beforeName()} <b>${this.n(sum(ghost), digits)} ${unit}</b></span>` : nothing}${line ? html`<span><i class="line-key"></i>${this.s("Forecast", "Verwachting")} <b>${this.n(sum(line), digits)} ${unit}</b></span>` : nothing}</div>`;
  }
  private slotName(at: Date) { const step = this.range.step; return step === "hour" ? `${this.time(at.getTime())}` : step === "day" ? at.toLocaleDateString(this.language, { weekday: "short", day: "numeric", month: "short" }) : at.toLocaleDateString(this.language, { month: "long", year: "numeric" }); }
  private ghostOf(ids: string[], sign = 1) { if (!this.compare) return undefined; const back = shifted(this.period, -1, this.at), values = series(this.prior, ids, back.slots); return this.range.slots.map((_, i) => (values[i] ?? 0) * sign); }

  // ——— Overview ———
  private overview() {
    const m = this.meters;
    return html`<div class="grid">
      <div class="wide2">${this.now()}</div>${this.summary()}
      ${m.gridIn.length || m.solar.length ? html`<div class="wide2">${this.distribution()}</div>${this.gauges()}` : nothing}
      <div class="wide2">${this.deviceCard()}</div>${this.highlights()}
      <div class="wide3">${this.together()}</div>
      ${this.priceCard() ?? nothing}${this.users()}
      ${this.rooms()}${this.gasCard()}${this.always()}</div>`;
  }
  private summary() {
    const m = this.meters, t = this.totals(this.now_), b = this.totals(this.beforeSoFar());
    const tile = (icon: string, tone: string, name: string, value: number | undefined, unit: string, cost: number | undefined, then: number | undefined, lessIsGood = true, costWord = "") => html`<div class="tile"><span class="label"><ha-icon icon=${icon} style=${`color:${tone}`}></ha-icon>${name}</span><b class="value">${value === undefined ? "—" : this.n(value, unit === "kWh" ? 1 : unit === "L" ? 0 : 2)} <span>${unit}</span></b>${cost !== undefined ? html`<small class="muted">${costWord}${this.money(cost)}</small>` : nothing}${this.delta(value, then, lessIsGood)}</div>`;
    const el = t.elCost !== undefined ? t.elCost - (t.back ?? 0) : undefined, costs = [m.gridIn.length ? el : 0, m.gas.length ? t.gasCost : 0, m.water.length ? t.waterCost : 0], known = costs.every(c => c !== undefined), all = known ? sum(costs as number[]) : undefined;
    const r = this.range, passed = this.current ? (Date.now() - r.start.getTime()) / (r.end.getTime() - r.start.getTime()) : 1;
    const word = ({ day: this.s("This day", "Deze dag"), week: this.s("This week", "Deze week"), month: this.s("This month", "Deze maand"), year: this.s("This year", "Dit jaar") } as Record<Period, string>)[this.period];
    return html`<section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.current ? word : this.s("In this period", "In deze periode")}</h3>
      <div class="tiles wrap">${m.gridIn.length ? tile("mdi:lightning-bolt", "var(--blue)", this.s("Used", "Verbruik"), t.any ? t.home : undefined, "kWh", el, b.home) : nothing}
        ${m.gridOut.length ? tile("mdi:transmission-tower-export", "var(--green)", this.s("Back to grid", "Teruggeleverd"), t.gridOut, "kWh", t.back, b.gridOut, false, "+ ") : nothing}
        ${m.solar.length ? tile("mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), t.solar, "kWh", undefined, b.solar, false) : nothing}
        ${m.gas.length ? tile("mdi:fire", "var(--gas)", "Gas", t.gas, this.unit(m.gas[0], "m³"), t.gasCost, b.gas) : nothing}
        ${m.water.length ? tile("mdi:water", "#38bdf8", this.s("Water", "Water"), t.water, this.unit(m.water[0], "L"), t.waterCost, b.water) : nothing}</div>
      ${all !== undefined ? html`<p class="line"><span>${this.s("Costs", "Kosten")}${this.current ? ` ${this.s("so far", "tot nu")}` : ""}</span><b class="sum">${this.money(all)}</b></p>${this.current && passed > 0.04 && this.period !== "day" ? html`<p class="line small"><span class="muted">${this.s("Expected for the whole period", "Verwacht voor de hele periode")}</span><b>${this.money(all / passed)}</b></p>` : nothing}` : html`<p class="muted small">${this.s("Add prices in the Energy settings to see the costs.", "Voeg prijzen toe in de Energie-instellingen om de kosten te zien.")}</p>`}</section>`;
  }
  /** Where the energy of the period came from and went to, as the Energy dashboard draws it. */
  private distribution() {
    const m = this.meters, t = this.totals(this.now_), solarGrid = Math.max(0, Math.min(t.gridOut, t.solar)), solarBattery = Math.max(0, Math.min(t.batteryIn, t.solar - solarGrid)), gridBattery = Math.max(0, t.batteryIn - solarBattery);
    const node = (cls: string, icon: string, tone: string, name: string, lines: (string | TemplateResult)[]) => html`<div class=${`dn ${cls}`} style=${`--c:${tone}`}><span class="ring"><ha-icon icon=${icon}></ha-icon></span><b>${lines[0]}</b>${lines.slice(1).map(l => html`<small>${l}</small>`)}<small class="nm">${name}</small></div>`;
    const wire = (d: string, tone: string, on: boolean, value?: number) => svg`<path d=${d} class=${on ? "on" : ""} style=${`--c:${tone}`}></path>${on && value ? svg`` : nothing}`;
    const hasBattery = !!(m.batteryIn.length || m.batteryOut.length), hasSolar = !!m.solar.length;
    return html`<section class="card"><h3><ha-icon icon="mdi:transit-connection-variant"></ha-icon>${this.s("Where it came from and went", "Waar het vandaan kwam en heen ging")}</h3>
      <div class="dist">
        <svg viewBox="0 0 300 396" preserveAspectRatio="none" aria-hidden="true">
          ${hasSolar ? wire("M150 100 L150 168", "var(--amber)", t.solarHome > 0.01) : nothing}
          ${hasSolar && m.gridOut.length ? wire("M150 29 Q 50 29 50 168", "var(--amber)", solarGrid > 0.01) : nothing}
          ${hasSolar && hasBattery ? wire("M150 29 Q 250 29 250 168", "var(--amber)", solarBattery > 0.01) : nothing}
          ${m.gridIn.length ? wire("M50 168 L150 168", "var(--blue)", t.fromGrid > 0.01) : nothing}
          ${hasBattery ? wire("M250 168 L150 168", "var(--violet)", t.batteryOut > 0.01) : nothing}
          ${hasBattery && gridBattery > 0.01 ? wire("M50 168 Q 150 262 250 168", "var(--violet)", true) : nothing}
          ${m.gas.length ? wire("M50 293 L150 168", "var(--gas)", t.gas > 0) : nothing}
          ${m.water.length ? wire("M250 293 L150 168", "#38bdf8", t.water > 0) : nothing}
        </svg>
        ${hasSolar ? node("d-sun", "mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), [this.kwh(t.solar)]) : nothing}
        ${m.gridIn.length ? node("d-grid", "mdi:transmission-tower", "var(--blue)", this.s("Grid", "Net"), [`↓ ${this.kwh(t.gridIn)}`, ...(m.gridOut.length ? [`↑ ${this.kwh(t.gridOut)}`] : [])]) : nothing}
        ${node("d-home", "mdi:home", "var(--green)", this.s("House", "Huis"), [this.kwh(t.home), ...(hasSolar ? [`${this.s("sun", "zon")} ${this.kwh(t.solarHome)}`] : [])])}
        ${hasBattery ? node("d-battery", "mdi:home-battery", "var(--violet)", this.s("Battery", "Batterij"), [`↓ ${this.kwh(t.batteryIn)}`, `↑ ${this.kwh(t.batteryOut)}`]) : nothing}
        ${m.gas.length ? node("d-gas", "mdi:fire", "var(--gas)", "Gas", [`${this.n(t.gas, 2)} ${this.unit(m.gas[0], "m³")}`]) : nothing}
        ${m.water.length ? node("d-water", "mdi:water", "#38bdf8", this.s("Water", "Water"), [`${this.n(t.water, 0)} ${this.unit(m.water[0], "L")}`]) : nothing}
      </div></section>`;
  }
  private gauge(name: string, value: number | undefined, tone: string, text: string, help: string) {
    const v = value === undefined ? 0 : Math.min(Math.max(value, 0), 1), a = Math.PI * (1 - v), x = 50 + 40 * Math.cos(a), y = 50 - 40 * Math.sin(a);
    return html`<div class="gauge" title=${help}><svg viewBox="0 0 100 58" role="img" aria-label=${`${name}: ${value === undefined ? "—" : `${Math.round(v * 100)}%`}`}><path d="M10 50 A40 40 0 0 1 90 50" class="track"></path>${value !== undefined && v > 0.001 ? svg`<path d=${`M10 50 A40 40 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`} style=${`stroke:${tone}`} class="fill"></path>` : nothing}<text x="50" y="47" text-anchor="middle">${value === undefined ? "—" : `${Math.round(v * 100)}%`}</text></svg><b>${name}</b><small>${text}</small></div>`;
  }
  private gauges() {
    const m = this.meters, t = this.totals(this.now_), fossil = this.fossil ? sum(this.fossil.values()) : undefined, low = fossil !== undefined && t.gridIn > 0 ? Math.max(0, 1 - fossil / t.gridIn) : undefined;
    const net = t.net, list: TemplateResult[] = [];
    if (m.solar.length || m.batteryOut.length) list.push(this.gauge(this.s("Self-sufficient", "Zelfvoorzienend"), t.selfSufficient, "var(--green)", this.s("of the use not from the grid", "van het verbruik niet van het net"), this.s("How much of what the house used came from your own sun or battery.", "Hoeveel van wat het huis gebruikte uit eigen zon of batterij kwam.")));
    if (m.solar.length) list.push(this.gauge(this.s("Solar used", "Zon zelf gebruikt"), t.solarUsed, "var(--amber)", this.s("of the sun used in the house", "van de zon in huis gebruikt"), this.s("How much of the solar energy the house used itself, instead of sending it back.", "Hoeveel van de zonne-energie het huis zelf gebruikte in plaats van terug te leveren.")));
    if (m.gridOut.length) list.push(this.gauge(this.s("Grid neutral", "Netneutraal"), t.gridIn + t.gridOut > 0 ? t.gridOut / Math.max(t.gridIn, 1e-6) : undefined, "var(--blue)", net >= 0 ? this.s(`net ${this.kwh(net)} taken`, `netto ${this.kwh(net)} afgenomen`) : this.s(`net ${this.kwh(-net)} back`, `netto ${this.kwh(-net)} teruggeleverd`), this.s("100% means as much went back to the grid as came from it.", "100% betekent dat er evenveel terugging naar het net als ervan kwam.")));
    if (low !== undefined) list.push(this.gauge(this.s("Low-carbon", "CO₂-arm"), low, "#34d399", this.s(`${this.kwh(t.gridIn * low)} of the grid`, `${this.kwh(t.gridIn * low)} van het net`), this.s("How much of the electricity from the grid was not made with fossil fuel.", "Hoeveel van de stroom van het net niet met fossiele brandstof is gemaakt.")));
    if (!list.length) return this.always();
    return html`<section class="card"><h3><ha-icon icon="mdi:gauge"></ha-icon>${this.s("How self-sufficient", "Hoe zelfvoorzienend")}</h3><div class="gauges">${list}</div>${low === undefined && m.gridIn.length ? html`<p class="muted small">${this.s("Add the Electricity Maps (CO2 Signal) integration to see how green the grid was.", "Voeg de integratie Electricity Maps (CO2 Signal) toe om te zien hoe groen het net was.")}</p>` : nothing}</section>`;
  }
  /** Electricity and gas together over the period. */
  private together() {
    const m = this.meters, r = this.range, stacks: Stack[] = [];
    const home = this.homeSeries(this.now_, r.slots);
    if (m.gridIn.length) stacks.push({ name: this.s("Electricity", "Stroom"), tone: "var(--blue)", values: home });
    const gas = series(this.now_, m.gas, r.slots);
    return html`<section class="card"><h3><ha-icon icon="mdi:chart-bar"></ha-icon>${this.s("Over the period", "Over de periode")}<small class="muted">${this.s("tap a bar for more detail", "tik op een staaf voor meer detail")}</small></h3>
      ${m.gridIn.length ? this.chart(stacks, "kWh", 1, this.compare ? this.homeSeries(this.prior, shifted(this.period, -1, this.at).slots) : undefined, undefined, this.s("Electricity used", "Stroomverbruik")) : nothing}
      ${m.gas.length ? this.chart([{ name: "Gas", tone: "var(--gas)", values: gas }], this.unit(m.gas[0], "m³"), 2, this.ghostOf(m.gas), undefined, this.s("Gas used", "Gasverbruik")) : nothing}</section>`;
  }
  private homeSeries(stats: Stats, slots: Date[]) {
    const m = this.meters, a = series(stats, m.gridIn, slots), s = series(stats, m.solar, slots), o = series(stats, m.gridOut, slots), bo = series(stats, m.batteryOut, slots), bi = series(stats, m.batteryIn, slots);
    return slots.map((_, i) => Math.max(0, a[i] + s[i] + bo[i] - o[i] - bi[i]));
  }

  // ——— Electricity ———
  private electricity() {
    const m = this.meters, r = this.range, a = series(this.now_, m.gridIn, r.slots), s = series(this.now_, m.solar, r.slots), o = series(this.now_, m.gridOut, r.slots), bo = series(this.now_, m.batteryOut, r.slots), bi = series(this.now_, m.batteryIn, r.slots);
    const sunHome = r.slots.map((_, i) => Math.max(0, s[i] - o[i] - bi[i]));
    const stacks: Stack[] = [{ name: this.s("From the grid", "Van het net"), tone: "var(--blue)", values: a }];
    if (m.solar.length) stacks.push({ name: this.s("Own sun", "Eigen zon"), tone: "var(--amber)", values: sunHome });
    if (m.batteryOut.length) stacks.push({ name: this.s("From the battery", "Uit de batterij"), tone: "var(--violet)", values: bo });
    if (m.gridOut.length) stacks.push({ name: this.s("Back to the grid", "Terug naar het net"), tone: "var(--green)", values: o, below: true });
    if (m.batteryIn.length) stacks.push({ name: this.s("Into the battery", "In de batterij"), tone: "color-mix(in srgb,var(--violet) 55%,transparent)", values: bi, below: true });
    const solarRows = m.rows.filter(row => row.kind === "solar"), forecast = this.forecast && r.step === "hour" ? r.slots.map(at => this.forecast!.get(at.getTime()) ?? 0) : undefined;
    return html`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:lightning-bolt"></ha-icon>${this.s("Electricity", "Stroom")}<small class="muted">${this.s("above the line used, below it delivered", "boven de lijn verbruikt, eronder geleverd")}</small></h3>${this.chart(stacks, "kWh", 2, this.compare ? this.homeSeries(this.prior, shifted(this.period, -1, this.at).slots) : undefined, undefined, this.s("Electricity", "Stroom"))}</section></div>
      ${solarRows.length ? html`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:solar-power-variant"></ha-icon>${this.s("Solar production", "Zonne-opbrengst")}</h3>${this.chart(solarRows.map((row, i) => ({ name: this.name(row.stat, row.name), tone: TONES[i % TONES.length], values: series(this.now_, [row.stat], r.slots) })), "kWh", 2, this.ghostOf(m.solar), forecast, this.s("Solar production", "Zonne-opbrengst"))}${m.forecasts.length ? nothing : html`<p class="muted small">${this.s("Add a solar forecast (such as Forecast.Solar) to the solar panels in the Energy settings to see what was expected.", "Voeg een zonneverwachting (zoals Forecast.Solar) toe aan de zonnepanelen in de Energie-instellingen om te zien wat verwacht werd.")}</p>`}</section></div>${this.gauges()}` : html`<div class="wide2">${this.distribution()}</div>${this.gauges()}`}
      <div class="wide2">${this.sources(["grid-in", "grid-out", "solar", "battery-in", "battery-out"])}</div>${this.always()}
      ${this.priceCard() ?? nothing}${this.co2Card()}
      </div>`;
  }
  private co2Card() {
    const id = fossilSensor(this.hass!.states); if (!id) return nothing;
    const now = Number(this.hass!.states[id]?.state); if (!Number.isFinite(now)) return nothing;
    return html`<section class="card"><h3><ha-icon icon="mdi:molecule-co2"></ha-icon>${this.s("The grid now", "Het net nu")}</h3><p class="big">${this.n(100 - now)}<span>%</span></p><p class="muted">${this.s("of the electricity of the grid is made without fossil fuel right now.", "van de stroom op het net wordt nu zonder fossiele brandstof gemaakt.")}</p>${now > 60 ? html`<p class="tip warm"><ha-icon icon="mdi:clock-outline"></ha-icon><span>${this.s("A lot of fossil fuel right now: wait with the washing machine if you can.", "Nu veel fossiel: wacht met de wasmachine als het kan.")}</span></p>` : nothing}</section>`;
  }
  /** The meters of the Energy dashboard, each with what it measured and cost in the period. */
  private sources(kinds: Kind[]) {
    const m = this.meters, rows = m.rows.filter(row => kinds.includes(row.kind)); if (!rows.length) return nothing;
    const icon: Record<Kind, [string, string, string]> = { "grid-in": ["mdi:transmission-tower-import", "var(--blue)", this.s("From the grid", "Van het net")], "grid-out": ["mdi:transmission-tower-export", "var(--green)", this.s("Back to the grid", "Terug naar het net")], solar: ["mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon")], "battery-in": ["mdi:battery-arrow-down", "var(--violet)", this.s("Into the battery", "In de batterij")], "battery-out": ["mdi:battery-arrow-up", "var(--violet)", this.s("From the battery", "Uit de batterij")], gas: ["mdi:fire", "var(--gas)", "Gas"], water: ["mdi:water", "#38bdf8", this.s("Water", "Water")] };
    const back = this.beforeSoFar();
    const line = (row: (typeof rows)[number]) => { const [ic, tone, kind] = icon[row.kind], amount = total(this.now_, [row.stat]), then = total(back, [row.stat]), money = row.cost ? total(this.now_, [row.cost]) : undefined, unit = this.unit(row.stat, row.kind === "gas" ? "m³" : row.kind === "water" ? "L" : "kWh");
      return html`<tr><td><ha-icon icon=${ic} style=${`color:${tone}`}></ha-icon></td><td><b>${this.name(row.stat, row.name)}</b><small>${kind}</small></td><td class="num">${amount === undefined ? "—" : `${this.n(amount, row.kind === "water" ? 0 : 2)} ${unit}`}${this.compare && then !== undefined ? html`<small>${this.n(then, row.kind === "water" ? 0 : 2)} ${this.s("before", "ervoor")}</small>` : nothing}</td><td class="num">${money === undefined ? "" : row.kind === "grid-out" ? `+ ${this.money(money)}` : this.money(money)}</td></tr>`; };
    const paid = sum(rows.filter(r => r.cost && r.kind !== "grid-out").map(r => total(this.now_, [r.cost!]) ?? 0)), earned = sum(rows.filter(r => r.cost && r.kind === "grid-out").map(r => total(this.now_, [r.cost!]) ?? 0)), anyCost = rows.some(r => r.cost), complete = rows.every(r => r.cost || !["grid-in", "gas", "water"].includes(r.kind));
    return html`<section class="card"><h3><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Meters", "Meters")}<small class="muted">${this.s("as in the Energy dashboard", "zoals in het Energie-dashboard")}</small></h3>
      <table class="sources"><thead><tr><th></th><th>${this.s("Meter", "Meter")}</th><th class="num">${this.s("Amount", "Hoeveelheid")}</th><th class="num">${this.s("Costs", "Kosten")}</th></tr></thead><tbody>${rows.map(line)}</tbody>
      ${anyCost && complete ? html`<tfoot><tr><td></td><td><b>${this.s("Total", "Totaal")}</b></td><td></td><td class="num"><b>${this.money(paid - earned)}</b></td></tr></tfoot>` : nothing}</table></section>`;
  }

  // ——— Gas ———
  private gas() {
    const m = this.meters, r = this.range, unit = this.unit(m.gas[0], "m³"), all = series(this.now_, m.gas, r.slots), heat = series(this.now_, [HEAT], r.slots), hot = series(this.now_, [HOT], r.slots), split = total(this.now_, [HEAT, HOT]) !== undefined;
    const stacks: Stack[] = split ? [{ name: this.s("Heating", "Verwarming"), tone: "var(--gas)", values: heat }, { name: this.s("Hot water", "Warm water"), tone: "var(--blue)", values: hot }, { name: this.s("Not split", "Niet verdeeld"), tone: "color-mix(in srgb,var(--muted) 55%,transparent)", values: all.map((v, i) => Math.max(0, v - heat[i] - hot[i])) }] : [{ name: "Gas", tone: "var(--gas)", values: all }];
    const t = this.totals(this.now_), b = this.totals(this.beforeSoFar()), price = priceNow(m.gasPrice, this.hass!.states), heatT = total(this.now_, [HEAT]) ?? 0, hotT = total(this.now_, [HOT]) ?? 0;
    return html`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:fire"></ha-icon>Gas${split ? html`<small class="muted">${this.s("split at the boiler", "verdeeld bij de cv-ketel")}</small>` : nothing}</h3>${this.chart(stacks, unit, 2, this.ghostOf(m.gas), undefined, "Gas")}</section></div>
      <section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.s("In this period", "In deze periode")}</h3><p class="big">${this.n(t.gas, 2)} <span>${unit}</span></p>${this.delta(t.gas, b.gas)}${t.gasCost !== undefined ? html`<p class="line"><span>${this.s("Costs", "Kosten")}</span><b class="sum">${this.money(t.gasCost)}</b></p>` : nothing}${price !== undefined ? html`<p class="line small"><span class="muted">${this.s("Price", "Prijs")}</span><b>${this.money(price)} / ${unit}</b></p>` : nothing}
        ${split && t.gas > 0 ? html`<div class="splitbar"><i style=${`width:${heatT / t.gas * 100}%;background:var(--gas)`}></i><i style=${`width:${hotT / t.gas * 100}%;background:var(--blue)`}></i></div><div class="legend"><span><i class="heat"></i>${this.s("Heating", "Verwarming")} <b>${this.n(heatT / t.gas * 100)}%</b></span><span><i class="hot"></i>${this.s("Hot water", "Warm water")} <b>${this.n(hotT / t.gas * 100)}%</b></span></div>` : nothing}</section>
      ${this.gasCard()}${this.sources(["gas"])}</div>`;
  }

  // ——— Water ———
  private water() {
    const m = this.meters, r = this.range, unit = this.unit(m.water[0], "L"), rows = m.rows.filter(row => row.kind === "water"), t = this.totals(this.now_), b = this.totals(this.beforeSoFar()), days = Math.max(1, (Math.min(Date.now(), r.end.getTime()) - r.start.getTime()) / 86400000);
    return html`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:water"></ha-icon>${this.s("Water", "Water")}</h3>${this.chart(rows.map((row, i) => ({ name: this.name(row.stat), tone: ["#38bdf8", "#0ea5e9", "#7dd3fc"][i % 3], values: series(this.now_, [row.stat], r.slots) })), unit, 0, this.ghostOf(m.water), undefined, this.s("Water", "Water"))}</section></div>
      <section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.s("In this period", "In deze periode")}</h3><p class="big">${this.n(t.water)} <span>${unit}</span></p>${this.delta(t.water, b.water)}${this.period !== "day" ? html`<p class="line small"><span class="muted">${this.s("Per day", "Per dag")}</span><b>${this.n(t.water / days)} ${unit}</b></p>` : nothing}${t.waterCost !== undefined ? html`<p class="line"><span>${this.s("Costs", "Kosten")}</span><b class="sum">${this.money(t.waterCost)}</b></p>` : nothing}</section>
      <div class="wide2">${this.sources(["water"])}</div></div>`;
  }

  // ——— Devices ———
  /** What the chosen period is called: today, week 53, December 2026 or 2026. */
  private when() { const r = this.range; return this.period === "year" ? String(r.start.getFullYear()) : this.period === "month" ? r.start.toLocaleDateString(this.language, { month: "long", year: "numeric" }) : this.period === "week" ? `${r.start.toLocaleDateString(this.language, { day: "numeric", month: "short" })} – ${new Date(r.end.getTime() - 1).toLocaleDateString(this.language, { day: "numeric", month: "short" })}` : r.start.toLocaleDateString(this.language, { day: "numeric", month: "long" }); }
  private amount(stat: string, stats = this.now_) { return total(stats, [stat]) ?? 0; }
  /** What a kWh cost in this period; without the costs of the period, the price of now. */
  private unitPrice() { const t = this.totals(this.now_); return averageCost(t.elCost, t.gridIn) ?? this.averagePrice(); }
  private sorted(devices: Device[], depth = 0): { device: Device; depth: number }[] { return [...devices].sort((a, b) => this.amount(b.stat) - this.amount(a.stat)).flatMap(device => [{ device, depth }, ...this.sorted(device.children, depth + 1)]); }
  private tone(stat: string) { const i = this.meters.devices.map(d => ({ stat: d.stat, v: this.amount(d.stat) })).sort((a, b) => b.v - a.v).findIndex(d => d.stat === stat); return i >= 0 && i < 7 ? DEVICE_TONES[i] : "color-mix(in srgb,var(--muted) 70%,transparent)"; }
  private open(stat: string) { this.tab = "devices"; this.device = this.device === stat ? undefined : stat; if (this.device) void this.updateComplete.then(() => this.renderRoot.querySelector(".one")?.scrollIntoView({ block: "nearest", behavior: "smooth" })); }

  /** The devices with what they used in the chosen period, the biggest first, and what no device measured. */
  private deviceList(count = Infinity) {
    const m = this.meters, t = this.totals(this.now_), price = this.unitPrice(), before = this.beforeSoFar(), all = this.sorted(m.devices), measured = sum(m.devices.map(d => this.amount(d.stat))), rest = t.any && m.gridIn.length ? Math.max(0, t.home - measured) : undefined;
    const rows = count === Infinity ? all : all.filter(row => !row.depth).slice(0, count), max = Math.max(1e-6, rest ?? 0, ...rows.map(row => this.amount(row.device.stat)));
    const share = (v: number) => t.home > 0 ? html` <small class="muted">${this.n(v / t.home * 100)}%</small>` : nothing;
    return html`<ul class="devlist">${rows.map(({ device, depth }) => { const v = this.amount(device.stat), then = total(before, [device.stat]); return html`<li style=${`--d:${depth}`}><button class=${`plain ${this.tab === "devices" && this.device === device.stat ? "chosen" : ""}`} aria-pressed=${this.tab === "devices" && this.device === device.stat} @click=${() => this.open(device.stat)}><span class="name"><b>${depth ? "↳ " : ""}${this.name(device.stat, device.name)}</b><b>${this.kwh(v)}${depth ? nothing : share(v)}${price !== undefined ? html` <small class="muted">· ${this.money(v * price)}</small>` : nothing}</b></span><span class="meter"><i style=${`width:${Math.max(1, v / max * 100)}%;background:${depth ? "var(--muted)" : this.tone(device.stat)}`}></i></span>${this.compare ? this.delta(v, then) : nothing}</button></li>`; })}
      ${rest !== undefined ? html`<li><div class="plainrow"><span class="name"><b class="muted">${this.s("Not measured", "Niet gemeten")}</b><b>${this.kwh(rest)}${share(rest)}</b></span><span class="meter"><i style=${`width:${Math.max(1, rest / max * 100)}%;background:color-mix(in srgb,var(--muted) 45%,transparent)`}></i></span></div></li>` : nothing}</ul>`;
  }
  private deviceCard() {
    const m = this.meters; if (!m.devices.length) return this.noDevices();
    return html`<section class="card" data-card="devices"><h3><ha-icon icon="mdi:format-list-numbered"></ha-icon>${this.s("Used per device", "Verbruik per apparaat")}<small class="muted">${this.when()}</small></h3>${this.deviceList(8)}
      <button class="all" @click=${() => { this.tab = "devices"; this.device = undefined; }}>${m.devices.length > 8 ? this.s(`All ${flatDevices(m.devices).length} devices`, `Alle ${flatDevices(m.devices).length} apparaten`) : this.s("More about the devices", "Meer over de apparaten")}<ha-icon icon="mdi:chevron-right"></ha-icon></button></section>`;
  }
  private noDevices() {
    return html`<section class="card"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("No devices in the Energy dashboard yet", "Nog geen apparaten in het Energie-dashboard")}</h3><p class="muted">${this.s("Add devices with an energy sensor (kWh), such as smart plugs, under Individual devices in the Energy settings. Devices inside another (a group, a sub-meter) can be set as part of it.", "Voeg apparaten met een energiesensor (kWh), zoals slimme stekkers, toe onder Individuele apparaten in de Energie-instellingen. Apparaten die in een ander zitten (een groep, een tussenmeter) kun je daar onderdeel van maken.")}</p><a class="button" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>`;
  }
  /** The slots of the period that have begun. */
  private passed() { return this.range.slots.filter(at => at.getTime() <= Date.now()); }
  private slotWord() { const step = this.range.step; return step === "hour" ? this.s("per hour", "per uur") : step === "day" ? this.s("per day", "per dag") : this.s("per month", "per maand"); }
  /** The highest and lowest of the period, the average, and the device that changed the most. */
  private highlights() {
    const m = this.meters, r = this.range, slots = this.passed(), drill = r.step !== "hour"; if (!m.gridIn.length || !slots.length) return this.always();
    const home = this.homeSeries(this.now_, slots), has = perPeriod(this.now_, m.gridIn), rows = slots.map((at, i) => ({ at, v: home[i] })).filter(row => has.has(row.at.getTime())); if (!rows.length) return this.always();
    // The slot that is still going on is never the lowest.
    const last = r.slots[slots.length]?.getTime() ?? r.end.getTime(), whole = rows.filter(row => row.at !== slots.at(-1) || last <= Date.now()), high = rows.reduce((a, b) => b.v > a.v ? b : a), low = whole.length > 1 ? whole.reduce((a, b) => b.v < a.v ? b : a) : undefined;
    const before = this.beforeSoFar(), moved = m.devices.map(d => ({ d, now: this.amount(d.stat), then: total(before, [d.stat]) })).filter(x => x.then !== undefined && Math.abs(x.now - x.then!) > Math.max(0.1, x.then! * 0.05)).sort((a, b) => Math.abs(b.now - b.then!) - Math.abs(a.now - a.then!))[0];
    const line = (icon: string, name: string, value: string, sub: string, go?: () => void) => html`<li><button class="plain" ?disabled=${!go} @click=${go}><ha-icon icon=${icon}></ha-icon><span><small>${name}</small><b>${value}</b></span><small class="sub">${sub}</small></button></li>`;
    const open = (at: Date) => drill ? () => void this.go({ period: r.step === "month" ? "month" : "day", at }) : undefined;
    return html`<section class="card"><h3><ha-icon icon="mdi:star-four-points-outline"></ha-icon>${this.s("Worth knowing", "Opvallend")}<small class="muted">${this.when()}</small></h3><ul class="facts">
      ${line("mdi:arrow-up-bold-circle-outline", this.s("Most electricity", "Meeste stroom"), this.kwh(high.v), this.slotName(high.at), open(high.at))}
      ${low ? line("mdi:arrow-down-bold-circle-outline", this.s("Least electricity", "Minste stroom"), this.kwh(low.v), this.slotName(low.at), open(low.at)) : nothing}
      ${whole.length ? line("mdi:approximately-equal", this.s("On average", "Gemiddeld"), this.kwh(sum(whole.map(row => row.v)) / whole.length), this.slotWord()) : nothing}
      ${moved ? line(moved.now > moved.then! ? "mdi:trending-up" : "mdi:trending-down", this.name(moved.d.stat, moved.d.name), `${moved.now > moved.then! ? "+" : "−"} ${this.kwh(Math.abs(moved.now - moved.then!))}`, this.s(`than ${this.beforeName()}`, `t.o.v. ${this.beforeName()}`), () => this.open(moved.d.stat)) : nothing}</ul></section>`;
  }
  /** One device over the chosen period. */
  private one() {
    const stat = this.device, m = this.meters; if (!stat) return nothing;
    const device = flatDevices(m.devices).find(d => d.device.stat === stat)?.device, other = this.others().find(d => d.stat === stat); if (!device && !other) return nothing;
    const r = this.range, v = this.amount(stat), then = total(this.beforeSoFar(), [stat]), price = this.unitPrice(), t = this.totals(this.now_), days = Math.max(1 / 24, (Math.min(Date.now(), r.end.getTime()) - r.start.getTime()) / 86400000), name = device ? this.name(stat, device.name) : other!.name;
    const live = device?.rate ? watts(this.hass!.states[device.rate]) : undefined;
    const box = (label: string, value: string) => html`<div><small>${label}</small><b>${value}</b></div>`;
    return html`<div class="wide3 one"><section class="card"><h3><ha-icon icon="mdi:power-plug-outline"></ha-icon>${name}<small class="muted">${this.when()}</small><button class="round" aria-label=${this.s("Close", "Sluiten")} @click=${() => { this.device = undefined; }}><ha-icon icon="mdi:close"></ha-icon></button></h3>
      <div class="stats">${box(this.s("Used", "Verbruik"), this.kwh(v))}${price !== undefined ? box(this.s("Costs, about", "Kosten, ongeveer"), this.money(v * price)) : nothing}${this.period !== "day" ? box(this.s("Per day", "Per dag"), this.kwh(v / days)) : nothing}${t.home > 0 ? box(this.s("Of the house", "Van het huis"), `${this.n(v / t.home * 100)}%`) : nothing}${live !== undefined ? box(this.s("Now", "Nu"), `${this.n(live)} W`) : nothing}</div>
      ${this.delta(v, then)}${this.chart([{ name, tone: device ? this.tone(stat) : DEVICE_TONES[0], values: series(this.now_, [stat], r.slots) }], "kWh", 2, this.ghostOf([stat]), undefined, name)}
      <button class="all" @click=${() => this.more(device?.rate || stat)}>${this.s("Open in Home Assistant", "Openen in Home Assistant")}<ha-icon icon="mdi:open-in-new"></ha-icon></button></section></div>`;
  }
  /** Every device against every month, day or hour of the period. */
  private table() {
    const m = this.meters, r = this.range, slots = this.passed(), all = this.sorted(m.devices); if (!all.length || slots.length < 2) return nothing;
    const drill = r.step !== "hour", home = this.homeSeries(this.now_, slots), rest = slots.map((_, i) => home[i]);
    const head = (at: Date) => r.step === "hour" ? String(at.getHours()) : r.step === "month" ? at.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? at.toLocaleDateString(this.language, { weekday: "short", day: "numeric" }) : String(at.getDate());
    const digits = r.step === "month" ? 0 : r.step === "day" ? 1 : 2, row = (name: string, values: number[], cls = "", tone = "var(--blue)") => { const top = Math.max(1e-6, ...values); return html`<tr class=${cls}><th scope="row">${name}</th>${values.map(v => html`<td style=${cls ? "" : `background:color-mix(in srgb,${tone} ${Math.round(Math.max(0, v) / top * 45)}%,transparent)`}>${v > 0 && v < 0.5 * 10 ** -digits ? "<" + this.n(10 ** -digits, digits) : this.n(v, digits)}</td>`)}<td class="tot">${this.n(sum(values), digits || (sum(values) < 100 ? 1 : 0))}</td></tr>`; };
    const rows = all.map(({ device, depth }) => { const values = series(this.now_, [device.stat], slots); if (!depth) values.forEach((v, i) => { rest[i] -= v; }); return row(`${depth ? "↳ " : ""}${this.name(device.stat, device.name)}`, values, "", depth ? "var(--muted)" : this.tone(device.stat)); });
    return html`<div class="wide3"><section class="card"><h3><ha-icon icon="mdi:table"></ha-icon>${r.step === "month" ? this.s("Per device per month", "Per apparaat per maand") : r.step === "day" ? this.s("Per device per day", "Per apparaat per dag") : this.s("Per device per hour", "Per apparaat per uur")}<small class="muted">kWh</small></h3>
      <div class="scroll" tabindex="0" role="region" aria-label=${this.s("Use per device", "Verbruik per apparaat")}><table class="heat-table"><thead><tr><th>${this.s("Device", "Apparaat")}</th>${slots.map(at => html`<th scope="col">${drill ? html`<button class="plain" title=${this.slotName(at)} @click=${() => void this.go({ period: r.step === "month" ? "month" : "day", at })}>${head(at)}</button>` : head(at)}</th>`)}<th class="tot">${this.s("Total", "Totaal")}</th></tr></thead>
        <tbody>${rows}${m.gridIn.length ? html`${row(this.s("Not measured", "Niet gemeten"), rest.map(v => Math.max(0, v)), "quiet")}${row(this.s("Whole house", "Hele huis"), home, "total")}` : nothing}</tbody></table></div></section></div>`;
  }
  /** Energy meters that Home Assistant has but the Energy dashboard does not. */
  private otherCard() {
    const rows = this.others().map(d => ({ ...d, v: this.amount(d.stat) })).sort((a, b) => b.v - a.v); if (!rows.length) return nothing;
    return html`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:magnify"></ha-icon>${this.s("Other energy meters found", "Andere energiemeters gevonden")}<small class="muted">${this.when()}</small></h3><p class="muted small">${this.s("These are in Home Assistant but not in the Energy dashboard, so they do not count in the totals. Add them under Individual devices in the Energy settings if you want that.", "Deze staan wel in Home Assistant maar niet in het Energie-dashboard, dus ze tellen niet mee in de totalen. Wil je dat wel, voeg ze dan toe onder Individuele apparaten in de Energie-instellingen.")}</p>
      <ul class="devlist others">${rows.slice(0, 30).map(row => html`<li><button class=${`plain ${this.device === row.stat ? "chosen" : ""}`} aria-pressed=${this.device === row.stat} @click=${() => this.open(row.stat)}><span class="name"><b>${row.name}</b><b>${this.kwh(row.v)}</b></span></button></li>`)}</ul><a class="button" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section></div>`;
  }
  private devicesTab() {
    const m = this.meters, r = this.range, tops = [...m.devices].sort((a, b) => this.amount(b.stat) - this.amount(a.stat));
    const stacks: Stack[] = tops.slice(0, 7).map(d => ({ name: this.name(d.stat, d.name), tone: this.tone(d.stat), values: series(this.now_, [d.stat], r.slots) }));
    if (tops.length > 7) stacks.push({ name: this.s("Other devices", "Andere apparaten"), tone: "color-mix(in srgb,var(--muted) 55%,transparent)", values: series(this.now_, tops.slice(7).map(d => d.stat), r.slots) });
    return html`<div class="grid">${this.one()}
      ${tops.length ? html`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:format-list-numbered"></ha-icon>${this.s("Used per device", "Verbruik per apparaat")}<small class="muted">${this.when()}</small></h3><p class="muted small">${this.s("Tap a device for its own chart.", "Tik op een apparaat voor de eigen grafiek.")}</p>${this.deviceList()}</section></div>${this.users()}
        <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:chart-bar-stacked"></ha-icon>${this.s("Devices over the period", "Apparaten over de periode")}</h3>${this.chart(stacks, "kWh", 2, undefined, undefined, this.s("Devices", "Apparaten"))}</section></div>${this.table()}` : html`<div class="wide2">${this.noDevices()}</div>${this.users()}`}
      ${this.otherCard()}${this.rooms()}${this.always()}</div>`;
  }
  /** Everything of the chosen period in a file for a spreadsheet: a line for each hour, day or month. */
  private download() {
    const m = this.meters, slots = this.passed(), nl = this.language.startsWith("nl"), pad = (v: number) => String(v).padStart(2, "0"), step = this.range.step;
    const kind: Record<Kind, string> = { "grid-in": this.s("From the grid", "Van het net"), "grid-out": this.s("Back to the grid", "Terug naar het net"), solar: this.s("Solar", "Zon"), "battery-in": this.s("Into the battery", "In de batterij"), "battery-out": this.s("From the battery", "Uit de batterij"), gas: "Gas", water: "Water" };
    const cols: { name: string; stat: string; stats?: string[] }[] = m.rows.flatMap(row => [{ name: `${kind[row.kind]}: ${this.name(row.stat, row.name)} (${this.unit(row.stat, row.kind === "gas" ? "m³" : row.kind === "water" ? "L" : "kWh")})`, stat: row.stat }, ...(row.cost ? [{ name: `${kind[row.kind]}: ${this.name(row.stat, row.name)} (EUR)`, stat: row.cost }] : [])]);
    for (const [id, name] of [[HEAT, this.s("Gas heating", "Gas verwarming")], [HOT, this.s("Gas hot water", "Gas warm water")]]) if (total(this.now_, [id]) !== undefined) cols.push({ name: `${name} (m³)`, stat: id });
    for (const { device } of flatDevices(m.devices)) cols.push({ name: `${this.name(device.stat, device.name)} (kWh)`, stat: device.stat });
    const maps = cols.map(col => perPeriod(this.now_, [col.stat])), stamp = (at: Date) => `${at.getFullYear()}-${pad(at.getMonth() + 1)}${step === "month" ? "" : `-${pad(at.getDate())}`}${step === "hour" ? ` ${pad(at.getHours())}:00` : ""}`;
    const text = csvOf([[step === "hour" ? this.s("Hour", "Uur") : step === "day" ? this.s("Day", "Dag") : this.s("Month", "Maand"), ...cols.map(col => col.name)], ...slots.map(at => [stamp(at), ...maps.map(map => map.get(at.getTime()))])], nl);
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" })), link = document.createElement("a"), s = this.range.start;
    link.href = url; link.download = `${nl ? "energie" : "energy"}-${s.getFullYear()}${this.period === "year" ? "" : `-${pad(s.getMonth() + 1)}`}${this.period === "day" || this.period === "week" ? `-${pad(s.getDate())}` : ""}.csv`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  private now() {
    const m = this.meters, states = this.hass!.states, p = powerNow(m, states, this.hass), price = priceNow(m.price, states);
    const w = (value?: number) => value === undefined ? "—" : Math.abs(value) >= 1000 ? `${this.n(value / 1000, 2)} kW` : `${this.n(value)} W`;
    const gasToday = total(this.hours, m.gas, day().getTime());
    const node = (icon: string, tone: string, name: string, value: string, sub: string, off = false) => html`<div class=${`node ${off ? "off" : ""}`} style=${`--c:${tone}`}><span class="ring"><ha-icon icon=${icon}></ha-icon></span><b>${value}</b><small>${name}<br>${sub}</small></div>`;
    const wire = (tone: string, text: string, on: boolean, back = false) => html`<div class=${`wire ${on ? "on" : ""} ${back ? "back" : ""}`} style=${`--c:${tone}`}><small>${text}</small><i></i></div>`;
    const back = p.grid !== undefined && p.grid < 0;
    return html`<section class="card now"><div class="head"><div><small class="eyebrow">${this.s("NOW IN THE HOUSE", "NU IN HUIS")}</small><div class="big">${p.home === undefined ? "—" : html`${this.n(p.home)} <span>W</span>`}</div></div>
      ${price !== undefined && p.grid !== undefined ? html`<p class="muted right"><b>${this.money(Math.max(0, p.grid) / 1000 * price)}</b> ${this.s("per hour now", "per uur nu")}<br>${this.s("electricity", "stroom")} ${this.money(price)} ${this.s("per kWh", "per kWh")}</p>` : nothing}</div>
      <div class="flow">
        ${p.solar !== undefined ? html`${node("mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), w(p.solar), this.s("now", "nu"))}${wire("var(--amber)", "", (p.solar ?? 0) > 5)}` : nothing}
        ${node("mdi:transmission-tower", "var(--blue)", this.s("Grid", "Stroomnet"), w(p.grid === undefined ? undefined : Math.abs(p.grid)), back ? this.s("going back", "teruglevering") : this.s("taken", "afname"))}
        ${wire("var(--blue)", back ? "←" : "→", Math.abs(p.grid ?? 0) > 5, back)}
        ${node("mdi:home", "var(--green)", this.s("House", "Huis"), w(p.home), this.s("uses", "verbruik"))}
        ${p.battery !== undefined ? html`${wire("var(--violet)", "", Math.abs(p.battery) > 5, p.battery < 0)}${node("mdi:home-battery", "var(--violet)", this.s("Battery", "Thuisbatterij"), w(Math.abs(p.battery)), p.battery < 0 ? this.s("charging", "laden") : this.s("supplying", "leveren"))}` : nothing}
        ${m.gas.length ? html`${wire("var(--gas)", "", false)}${node("mdi:fire", "var(--gas)", this.s("Gas", "Gas"), gasToday === undefined ? "—" : `${this.n(gasToday, 2)} m³`, this.s("today", "vandaag"))}` : nothing}
      </div>
      ${livePower(m, states, this.hass).grid ? nothing : html`<p class="muted small">${this.s("No power sensor of the grid found. Add one in the Energy settings for the live use.", "Geen vermogenssensor van het net gevonden. Voeg er een toe in de Energie-instellingen voor het verbruik van nu.")}</p>`}</section>`;
  }

  private priceCard() {
    const m = this.meters; if (typeof m.price !== "string") return undefined;
    const slots = pricesOf(this.hass!.states[m.price]); if (slots.length < 12) return undefined;
    const today = day().getTime(), tomorrow = today + 86400000, shown = slots.filter(slot => slot.start >= today && slot.start < tomorrow); if (!shown.length) return undefined;
    const now = Date.now(), max = Math.max(...shown.map(slot => slot.price)), min = Math.min(0, ...shown.map(slot => slot.price)), avg = shown.reduce((a, slot) => a + slot.price, 0) / shown.length;
    const best = cheapest(slots, 3, now), expensive = [...shown].sort((a, b) => b.price - a.price)[0], current = shown.find(slot => slot.start <= now && slot.end > now), soon = slots.some(slot => slot.start >= tomorrow);
    const tone = (slot: { start: number; end: number; price: number }) => slot === current ? "now" : best && slot.start >= best.start && slot.start < best.end ? "cheap" : slot.price >= avg * 1.25 ? "dear" : "";
    return html`<section class="card wide2"><h3><ha-icon icon="mdi:cash-clock"></ha-icon>${this.s("Electricity price today", "Stroomprijs vandaag")}<small class="muted">${soon ? this.s("tomorrow is known", "morgen is bekend") : this.s("tomorrow follows in the afternoon", "morgen volgt in de middag")}</small></h3>
      <div class="bars prices" role="img" aria-label=${this.s(`Prices today from ${this.money(min)} to ${this.money(max)}`, `Prijzen vandaag van ${this.money(min)} tot ${this.money(max)}`)}>${shown.map(slot => html`<span class=${`bar ${tone(slot)}`} style=${`height:${Math.max(4, (slot.price - min) / (max - min || 1) * 100)}%`} title=${`${this.time(slot.start)} ${this.money(slot.price)}`}></span>`)}</div>
      <div class="axis">${[0, 6, 12, 18, 24].map(h => html`<small>${h}:00</small>`)}</div>
      <div class="legend"><span><i class="cheap"></i>${this.s("cheapest 3 hours", "goedkoopste 3 uur")}</span><span><i class="dear"></i>${this.s("expensive", "duur")}</span><span><i class="now"></i>${this.s("now", "nu")}</span></div>
      <div class="stats">${[[this.s("Now", "Nu"), current ? this.money(current.price) : "—"], [this.s("Average today", "Gemiddeld vandaag"), this.money(avg)], [this.s("Most expensive", "Duurst"), `${this.money(expensive.price)} · ${this.time(expensive.start)}`]].map(([a, b]) => html`<div><small>${a}</small><b>${b}</b></div>`)}</div>
      ${best ? html`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span><b>${this.s(`Cheapest: ${this.time(best.start)}–${this.time(best.end)}`, `Goedkoopst: ${this.time(best.start)}–${this.time(best.end)}`)}</b> (${this.money(best.price)} ${this.s("on average", "gemiddeld")}). ${this.s("A good time for the washing machine, dryer or dishwasher.", "Een goed moment voor de wasmachine, droger of vaatwasser.")}</span></p>` : nothing}</section>`;
  }

  private skip() { const m = this.meters, live = livePower(m, this.hass!.states, this.hass); return [live.grid, live.gridOut, ...m.power.solar, m.power.battery].filter((id): id is string => !!id); }
  private users() {
    const m = this.meters, states = this.hass!.states, rows = topUsers(m, states, this.hass, this.skip()), home = powerNow(m, states, this.hass).home, max = Math.max(1, ...rows.map(row => row.watts));
    const rest = home !== undefined ? Math.max(0, home - rows.reduce((a, row) => a + row.watts, 0)) : undefined;
    return html`<section class="card"><h3><ha-icon icon="mdi:power-plug-outline"></ha-icon>${this.s("Using the most now", "Nu het meest")}${home !== undefined ? html`<small class="muted">${this.s("of", "van")} ${this.n(home)} W</small>` : nothing}</h3>
      ${rows.length ? html`<ul class="users">${rows.map(row => html`<li><button class="plain" @click=${() => this.more(row.entity)}><span class="name"><b>${row.name}</b><b>${this.n(row.watts)} W</b></span><span class="meter"><i style=${`width:${Math.max(3, row.watts / max * 100)}%`}></i></span></button></li>`)}</ul>
        ${rest !== undefined ? html`<p class="line small"><span class="muted">${this.s("Other and not measured", "Overig en niet gemeten")}</span><b>${this.n(rest)} W</b></p>` : nothing}`
        : html`<p class="muted">${this.s("No devices with a power sensor yet. Smart plugs that measure power show up here, or add devices in the Energy settings.", "Nog geen apparaten met een vermogenssensor. Slimme stekkers die stroom meten komen hier vanzelf, of voeg apparaten toe in de Energie-instellingen.")}</p>`}</section>`;
  }
  private more(entity: string) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: entity } })); }

  private rooms() {
    const floor = this.house?.floors[0]; if (!floor?.rooms.length) return nothing;
    const power = roomPower(floor.rooms, this.hass!.states, this.hass, this.skip()), rooms = floor.rooms.filter(room => !room.outdoor), [x0, y0, x1, y1] = bounds({ rooms: rooms.length ? rooms : floor.rooms }), pad = 0.2;
    const level = (w?: number) => w === undefined ? 0 : w < 100 ? 1 : w < 500 ? 2 : 3;
    const linked = floor.rooms.some(room => room.area);
    return html`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Per room", "Per kamer")}<small class="muted">${this.s("now", "nu")}</small></h3>
      <svg class="plan" viewBox=${`${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}`} role="img" aria-label=${this.s("Power per room", "Vermogen per kamer")}>
        ${rooms.map(room => { const w = power.get(room.id), c = room.points.reduce((a, p) => [a[0] + p[0] / room.points.length, a[1] + p[1] / room.points.length], [0, 0]); return svg`<g><polygon class=${`level-${level(w)}`} points=${room.points.map(p => p.join(",")).join(" ")}></polygon>${w !== undefined ? svg`<text x=${c[0]} y=${c[1]} text-anchor="middle" dominant-baseline="middle">${this.n(w)} W</text>` : nothing}</g>`; })}
      </svg>
      <div class="legend"><span><i class="level-1"></i>${this.s("little", "weinig")}</span><span><i class="level-2"></i>${this.s("some", "gemiddeld")}</span><span><i class="level-3"></i>${this.s("a lot", "veel")}</span></div>
      ${linked ? nothing : html`<p class="muted small">${this.s("Link the rooms to areas of Home Assistant in Build house to see this.", "Koppel de kamers aan ruimtes van Home Assistant in Huis bouwen om dit te zien.")}</p>`}</section>`;
  }

  private gasCard() {
    const m = this.meters; if (!m.gas.length) return nothing;
    const states = this.hass!.states, split = [HEAT, HOT].every(id => states[id] && states[id]!.state !== "unavailable"), year = new Date().getFullYear(), months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1).getTime());
    const heat = perPeriod(this.months, [HEAT]), hot = perPeriod(this.months, [HOT]), all = perPeriod(this.months, m.gas), max = Math.max(0.1, ...months.map(at => split ? (heat.get(at) || 0) + (hot.get(at) || 0) : all.get(at) || 0));
    const sum = (map: Map<number, number>) => [...map.values()].reduce((a, b) => a + b, 0);
    const name = (at: number) => new Date(at).toLocaleDateString(this.language, { month: "short" }).replace(".", "");
    return html`<section class="card"><h3><ha-icon icon="mdi:fire"></ha-icon>${this.s("Gas this year", "Gas dit jaar")}<small class="muted">${this.n(sum(all), 0)} m³</small></h3>
      <div class="bars months">${months.map(at => html`<div class="col"><div class="stack">${split ? html`<span class="heat" style=${`height:${(heat.get(at) || 0) / max * 100}%`}></span><span class="hot" style=${`height:${(hot.get(at) || 0) / max * 100}%`}></span>` : html`<span class="heat" style=${`height:${(all.get(at) || 0) / max * 100}%`}></span>`}</div><small>${name(at)}</small></div>`)}</div>
      ${split ? html`<div class="legend"><span><i class="heat"></i>${this.s("Heating", "Verwarming")} <b>${this.n(sum(heat), 1)} m³</b></span><span><i class="hot"></i>${this.s("Hot water", "Warm water")} <b>${this.n(sum(hot), 1)} m³</b></span></div><p class="muted small">${this.s("Counted since the split was switched on at the boiler.", "Geteld sinds het verdelen bij de cv-ketel aan staat.")}</p>`
        : html`<p class="muted small">${this.s("Split it into heating and hot water: Build house, the central heating boiler, Gas.", "Verdelen in verwarming en warm water: Huis bouwen, de cv-ketel, Gas.")}</p>`}</section>`;
  }

  private always() {
    const m = this.meters; if (!m.gridIn.length) return nothing;
    const base = baseLoad(this.hours, m.gridIn, m.solar, m.gridOut), week = day(); week.setDate(week.getDate() - 7);
    const kwh = this.used(this.hours, week.getTime()), cost = m.costIn.length ? this.cost(this.hours, m.costIn, kwh, m.price, week.getTime()) : undefined, price = kwh && cost !== undefined ? cost / kwh : this.averagePrice();
    return html`<section class="card"><h3><ha-icon icon="mdi:power-sleep"></ha-icon>${this.s("Always on", "Sluipverbruik")}<small class="muted">${this.s("at night", "'s nachts")}</small></h3>
      ${base === undefined ? html`<p class="muted">${this.s("Known after a few nights.", "Bekend na een paar nachten.")}</p>` : html`<p class="big">${this.n(base)} <span>W</span></p>
        <p class="muted">≈ ${this.n(base * 8.76)} kWh ${this.s("a year", "per jaar")}${price !== undefined ? html` · <b>${this.money(base * 8.76 * price)}</b>` : nothing}</p>
        ${price !== undefined ? html`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span>${this.s(`Every 10 W less saves about ${this.money(87.6 * price)} a year.`, `Elke 10 W minder scheelt ongeveer ${this.money(87.6 * price)} per jaar.`)}</span></p>` : nothing}`}</section>`;
  }

  static styles = [controlStyles, css`
    :host { --gas:#f59e4b; }
    h1 { display:flex; align-items:center; gap:10px; margin:0 0 16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--amber); background:color-mix(in srgb,var(--amber) 18%,transparent); }
    .grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; align-items:stretch; } .wide2 { grid-column:span 2; } .wide3 { grid-column:1/-1; } .grid>div { display:flex; } .grid>div>.card { flex:1; }
    .card { display:flex; flex-direction:column; gap:12px; min-width:0; padding:18px 20px; border:1px solid var(--line); border-radius:var(--radius,20px); background:var(--panel,var(--surface)); box-shadow:var(--shadow); box-sizing:border-box; }
    h3 { display:flex; align-items:center; gap:9px; margin:0; font-size:16px; } h3 ha-icon { color:var(--muted); } h3 small { margin-left:auto; font-weight:500; font-size:12.5px; }
    p { margin:0; } .muted { color:var(--muted); } .small { font-size:12.5px; } .problem { margin:0 0 12px; color:#e5484d; } .lone { max-width:640px; } .lone .button { align-self:flex-start; }
    .head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; } .eyebrow { color:var(--muted); font-weight:700; letter-spacing:.06em; font-size:12px; } .big { font-size:40px; font-weight:700; letter-spacing:-1.5px; line-height:1.1; } .big span { font-size:18px; color:var(--muted); font-weight:600; } .right { text-align:right; font-size:13px; line-height:1.5; }
    .flow { display:flex; align-items:flex-start; justify-content:space-around; gap:6px; padding-top:6px; } .node { display:flex; flex-direction:column; align-items:center; gap:4px; width:120px; text-align:center; } .node .ring { display:grid; place-items:center; width:62px; height:62px; border-radius:50%; color:var(--c); border:1px solid color-mix(in srgb,var(--c) 50%,transparent); background:color-mix(in srgb,var(--c) 14%,transparent); } .node ha-icon { --mdc-icon-size:28px; } .node b { font-size:19px; white-space:nowrap; } .node small { color:var(--muted); font-size:12.5px; line-height:1.3; }
    .wire { flex:1; display:flex; flex-direction:column; align-items:center; gap:5px; margin-top:16px; min-width:30px; } .wire small { color:var(--muted); font-size:12px; height:15px; } .wire i { width:100%; height:3px; border-radius:3px; background:var(--line); } .wire.on i { background:linear-gradient(90deg,color-mix(in srgb,var(--c) 20%,transparent),var(--c)); background-size:200% 100%; animation:run 1.6s linear infinite; } .wire.back.on i { animation-direction:reverse; }
    @keyframes run { from { background-position:100% 0; } to { background-position:-100% 0; } } @media (prefers-reduced-motion: reduce) { .wire.on i { animation:none; } }
    .tiles { display:flex; gap:10px; } .tile { flex:1; min-width:0; display:flex; flex-direction:column; gap:3px; padding:12px 14px; border-radius:16px; border:1px solid var(--line); background:var(--row,var(--soft)); } .label { display:flex; gap:7px; align-items:center; color:var(--muted); font-size:12.5px; font-weight:600; } .label ha-icon { --mdc-icon-size:16px; } .value { font-size:24px; letter-spacing:-.5px; } .value span { font-size:13px; color:var(--muted); } .less { color:var(--green); font-weight:600; } .more { color:#e0932f; font-weight:600; } .same { color:var(--muted); }
    .line { display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:13.5px; } .sum { font-size:22px; }
    .bars { display:flex; align-items:flex-end; gap:3px; height:120px; } .bar { flex:1; border-radius:4px 4px 2px 2px; background:color-mix(in srgb,var(--muted) 45%,transparent); } .bar.cheap { background:var(--green); } .bar.dear { background:var(--pink); } .bar.now { background:var(--text); }
    .axis { display:flex; justify-content:space-between; margin-top:-6px; color:var(--muted); } .axis small { font-size:11px; }
    .legend { display:flex; flex-wrap:wrap; gap:6px 14px; font-size:12.5px; color:var(--muted); } .legend span { display:flex; align-items:center; gap:6px; } .legend b { color:var(--text); } .legend i { width:10px; height:10px; border-radius:3px; } .legend .push { margin-left:auto; }
    i.cheap { background:var(--green); } i.dear { background:var(--pink); } i.now { background:var(--text); } i.heat,.heat { background:var(--gas); } i.hot,.hot { background:var(--blue); } i.el,.el { background:var(--blue); } i.gas,.gas { background:var(--gas); }
    .stats { display:flex; gap:8px; } .stats div { flex:1; display:grid; padding:9px 12px; border-radius:14px; border:1px solid var(--line); background:var(--row,var(--soft)); } .stats small { color:var(--muted); font-size:12px; } .stats b { font-size:15px; }
    .tip { display:flex; gap:9px; align-items:flex-start; padding:10px 12px; border-radius:14px; background:color-mix(in srgb,var(--green) 13%,transparent); font-size:13px; } .tip ha-icon { flex:none; color:var(--green); --mdc-icon-size:18px; }
    .users { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .users button { display:grid; justify-items:stretch; justify-content:stretch; gap:5px; width:100%; min-height:48px; padding:6px 4px; text-align:left; border-color:transparent; background:transparent; } .users button:hover { background:var(--row,var(--soft)); } .name { display:flex; justify-content:space-between; gap:8px; font-size:13.5px; } .name b:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .meter { height:5px; border-radius:5px; background:var(--soft); } .meter i { display:block; height:100%; border-radius:5px; background:var(--gas); }
    .plan { width:100%; height:180px; } .plan polygon { stroke:var(--bg,#0a1020); stroke-width:.06; fill:color-mix(in srgb,var(--muted) 14%,transparent); } .plan .level-1 { fill:color-mix(in srgb,#f59e0b 25%,transparent); } .plan .level-2 { fill:color-mix(in srgb,#f59e0b 48%,transparent); } .plan .level-3 { fill:color-mix(in srgb,#f97316 78%,transparent); } .plan text { fill:var(--text); font-size:.32px; font-weight:700; }
    i.level-1 { background:color-mix(in srgb,#f59e0b 25%,transparent); } i.level-2 { background:color-mix(in srgb,#f59e0b 48%,transparent); } i.level-3 { background:color-mix(in srgb,#f97316 78%,transparent); }
    .col { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; align-items:center; gap:4px; } .col small { color:var(--muted); font-size:10.5px; height:13px; white-space:nowrap; } .stack { flex:1; width:100%; display:flex; flex-direction:column-reverse; gap:2px; } .stack span { border-radius:3px; } .pair { flex:1; width:100%; display:flex; align-items:flex-end; gap:2px; } .pair span { flex:1; border-radius:3px 3px 1px 1px; } .months { height:130px; } .history { height:150px; }
    .tabs { margin-left:auto; display:flex; gap:4px; padding:3px; border-radius:14px; background:var(--row,var(--soft)); } .tabs button { min-height:36px; padding:0 13px; border:0; background:transparent; color:var(--muted); font-weight:600; } .tabs button.active { background:var(--orange-soft); color:var(--orange); }
    h1 { justify-content:flex-start; } .settings { margin-left:auto; display:grid; place-items:center; width:40px; height:40px; border-radius:12px; color:var(--muted); border:1px solid var(--line); background:var(--row,var(--soft)); } .settings:hover { color:var(--text); }
    .top { display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px; margin:0 0 16px; }
    .pages { display:flex; gap:4px; padding:4px; border-radius:16px; background:var(--panel,var(--surface)); border:1px solid var(--line); overflow-x:auto; scrollbar-width:none; } .pages button { display:flex; align-items:center; gap:7px; min-height:40px; padding:0 14px; border:0; border-radius:12px; background:transparent; color:var(--muted); font-weight:650; white-space:nowrap; } .pages button ha-icon { --mdc-icon-size:18px; } .pages button.active { background:var(--orange-soft); color:var(--orange); }
    .picker { display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; margin-left:auto; } .picker .tabs { margin-left:0; } .when { display:flex; align-items:center; gap:6px; } .when b { min-width:150px; text-align:center; font-size:14px; } .when b::first-letter { text-transform:uppercase; } .when .round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .now-btn { min-height:34px; padding:0 12px; border-radius:999px; } .compare { display:flex; align-items:center; gap:7px; color:var(--muted); font-size:13px; cursor:pointer; } .compare input { width:17px; height:17px; accent-color:var(--orange); }
    .tiles.wrap { flex-wrap:wrap; } .tiles.wrap .tile { flex:1 1 120px; }
    .chart { position:relative; display:flex; gap:8px; height:190px; } .scale { position:relative; width:44px; flex:none; } .scale small { position:absolute; right:0; top:0; color:var(--muted); font-size:10.5px; white-space:nowrap; transform:translateY(-2px); } .scale small.low { top:auto; bottom:16px; }
    .cols { flex:1; min-width:0; display:flex; gap:2px; } .c { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; align-items:stretch; padding:0; margin:0; border:0; border-radius:4px; background:transparent; cursor:default; min-height:0; } .c.drill { cursor:pointer; } .c.drill:hover { background:var(--row,var(--soft)); } .c.here { background:color-mix(in srgb,var(--orange) 8%,transparent); }
    .c .up { position:relative; display:flex; flex-direction:column-reverse; justify-content:flex-start; gap:1px; border-bottom:1px solid var(--line); } .c .down { display:flex; flex-direction:column; gap:1px; padding-bottom:16px; box-sizing:content-box; flex:none; } .c:not(:has(.down)) .up { margin-bottom:16px; } .c i { display:block; width:72%; margin:0 auto; border-radius:3px; min-height:0; } .c .down i { border-radius:2px 2px 3px 3px; }
    .c small { position:absolute; bottom:0; color:var(--muted); font-size:10px; height:13px; white-space:nowrap; width:100%; text-align:center; } .c { position:relative; }
    .ghost { position:absolute; left:8%; right:8%; height:0; border-top:2px dashed color-mix(in srgb,var(--text) 55%,transparent); } .line { } em.line { position:absolute; left:20%; right:20%; height:0; border-top:3px dotted var(--amber); }
    i.ghost-key { border:0; border-top:2px dashed var(--text); height:0 !important; width:14px !important; border-radius:0 !important; } i.line-key { border-top:3px dotted var(--amber); height:0 !important; width:14px !important; border-radius:0 !important; background:none !important; }
    .dist { position:relative; display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,132px); } .dist svg { position:absolute; inset:0; width:100%; height:396px; overflow:visible; } .dist path { fill:none; stroke:var(--line); stroke-width:3; vector-effect:non-scaling-stroke; } .dist path.on { stroke:var(--c); stroke-dasharray:6 7; animation:dash 1.4s linear infinite; } @keyframes dash { to { stroke-dashoffset:-26; } } @media (prefers-reduced-motion: reduce) { .dist path.on { animation:none; } }
    .dn { position:relative; z-index:1; display:flex; flex-direction:column; align-items:center; gap:2px; text-align:center; } .dn .ring { display:grid; place-items:center; width:58px; height:58px; border-radius:50%; color:var(--c); border:2px solid var(--c); background:var(--panel,var(--surface)); } .dn b { font-size:15px; white-space:nowrap; } .dn small { font-size:12px; color:var(--muted); white-space:nowrap; } .dn .nm { font-weight:600; color:var(--text); }
    .dn.d-sun { grid-area:1/2; } .dn.d-grid { grid-area:2/1; } .dn.d-home { grid-area:2/2; } .dn.d-home .ring { width:72px; height:72px; } .dn.d-grid,.dn.d-battery { margin-top:7px; } .dn.d-battery { grid-area:2/3; } .dn.d-gas { grid-area:3/1; } .dn.d-water { grid-area:3/3; }
    .gauges { display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:12px; } .gauge { display:flex; flex-direction:column; align-items:center; text-align:center; gap:2px; } .gauge svg { width:100%; max-width:150px; } .gauge .track { fill:none; stroke:var(--soft); stroke-width:9; stroke-linecap:round; } .gauge .fill { fill:none; stroke-width:9; stroke-linecap:round; } .gauge text { fill:var(--text); font-size:15px; font-weight:700; } .gauge b { font-size:13.5px; } .gauge small { color:var(--muted); font-size:12px; }
    .sources { width:100%; border-collapse:collapse; font-size:13.5px; } .sources th { color:var(--muted); font-weight:600; font-size:12px; text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); } .sources td { padding:8px; border-bottom:1px solid var(--line); vertical-align:middle; } .sources td:first-child { width:24px; } .sources td small { display:block; color:var(--muted); font-size:11.5px; } .sources .num { text-align:right; white-space:nowrap; } .sources tfoot td { border-bottom:0; }
    .splitbar { display:flex; height:10px; border-radius:6px; overflow:hidden; background:var(--soft); }
    .devlist { list-style:none; margin:0; padding:0; display:grid; gap:2px; } .devlist li { padding-left:calc(var(--d,0) * 18px); } .devlist button,.plainrow { display:grid; justify-items:stretch; justify-content:stretch; gap:5px; width:100%; min-height:44px; padding:6px 6px; text-align:left; border:0; background:transparent; border-radius:10px; box-sizing:border-box; } .devlist button:hover { background:var(--row,var(--soft)); } .devlist .name small { font-weight:500; }
    .now .flow { margin:auto 0; } a.button:not(.primary) { align-self:flex-start; display:inline-flex; align-items:center; min-height:40px; padding:0 14px; border:1px solid var(--line); border-radius:12px; background:var(--row,var(--soft)); color:var(--text); font-weight:600; text-decoration:none; box-sizing:border-box; }
    .body { transition:opacity .15s; } .body.busy { opacity:.55; } .grid { grid-auto-flow:row dense; }
    .devlist .chosen { background:var(--orange-soft); } .devlist .name b { min-width:0; } .devlist .name b:last-child { flex:none; } .others button { min-height:38px; } .all { align-self:flex-start; display:flex; align-items:center; gap:6px; min-height:40px; } .all ha-icon { --mdc-icon-size:18px; } .one .round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .picker>.round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .one .stats { flex-wrap:wrap; } .one .stats div { flex:1 1 110px; }
    .facts { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .facts button { display:flex; align-items:center; justify-content:flex-start; gap:11px; width:100%; min-height:52px; padding:6px; border:0; background:transparent; border-radius:10px; text-align:left; color:var(--text); opacity:1; } .facts button:not(:disabled):hover { background:var(--row,var(--soft)); } .facts button>span { display:grid; flex:1; min-width:0; } .facts ha-icon { color:var(--orange); } .facts small { color:var(--muted); font-weight:500; } .facts .sub { text-align:right; } .facts b { font-size:16px; }
    .scroll { overflow-x:auto; } .heat-table { width:100%; border-collapse:separate; border-spacing:2px; font-size:12.5px; } .heat-table th { font-weight:600; text-align:right; color:var(--muted); white-space:nowrap; } .heat-table thead th:first-child,.heat-table tbody th { position:sticky; left:0; z-index:1; text-align:left; padding:0 10px 0 0; background:var(--surface); max-width:180px; overflow:hidden; text-overflow:ellipsis; } .heat-table tbody th { color:var(--text); } .heat-table td { min-width:38px; padding:8px 6px; border-radius:6px; text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; } .heat-table .tot { padding-left:10px; font-weight:700; color:var(--text); } .heat-table thead button { min-height:32px; padding:0 6px; border:0; background:transparent; color:var(--orange); font:inherit; font-weight:650; } .heat-table .quiet { color:var(--muted); } .heat-table .total td,.heat-table .total th { border-top:1px solid var(--line); border-radius:0; font-weight:700; }
    .tip.warm { background:color-mix(in srgb,var(--amber) 14%,transparent); } .tip.warm ha-icon { color:var(--amber); }
    @media (max-width: 700px) { .picker { margin-left:0; width:100%; } .when { flex:1; justify-content:space-between; } .when b { min-width:0; flex:1; font-size:13px; } .chart { height:170px; } .scale { width:34px; } .dn b { font-size:13px; } .dn small { font-size:11px; } .dn b { font-size:13px; } .sources { font-size:12.5px; } }
    @media (max-width: 1100px) { .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .wide2,.wide3 { grid-column:1/-1; } }
    @media (max-width: 700px) { .grid { grid-template-columns:minmax(0,1fr); } .wide2,.wide3 { grid-column:auto; } .flow { justify-content:space-between; } .node { width:auto; flex:1; } .node b { font-size:15px; } .node .ring { width:52px; height:52px; } .stats { flex-wrap:wrap; } .stats div { flex:1 1 40%; } h3 { flex-wrap:wrap; } .tabs { margin-left:0; } .big { font-size:34px; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-energy": FamilyHomeEnergy } }
