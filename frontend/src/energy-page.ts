import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { controlStyles } from "./controls";
import { nameOf, type States } from "./devices";
import { baseLoad, cheapest, metersOf, perPeriod, powerNow, priceNow, pricesOf, range, roomPower, topUsers, total, livePower, type Info, type Meters, type Period, type Prefs, type Stats } from "./energy-data";
import { bounds, type House } from "./house";

type Hass = { states: States; language?: string; locale?: { time_format?: string }; entities?: Record<string, any>; devices?: Record<string, any>; areas?: Record<string, any>; callWS<T>(message: Record<string, unknown>): Promise<T> };
const HEAT = "sensor.family_home_gas_heating", HOT = "sensor.family_home_gas_hot_water";
const day = (at = new Date()) => new Date(at.getFullYear(), at.getMonth(), at.getDate());

/** The energy of the house: now, today, the price, what uses it, per room, the gas, what is always on, and looking back. */
@customElement("family-home-energy")
export class FamilyHomeEnergy extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) house?: House;
  @property() language = "en";
  @state() private prefs?: Prefs | null;
  @state() private info?: Info | null;
  @state() private hours: Stats = {};
  @state() private days: Stats = {};
  @state() private months: Stats = {};
  @state() private history: Stats = {};
  @state() private period: Period = "week";
  @state() private failed = false;
  private timer = 0;
  private loading = false;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  private n(value: number, digits = 0) { return value.toLocaleString(this.language, { minimumFractionDigits: digits, maximumFractionDigits: digits }); }
  private money(value: number) { return value.toLocaleString(this.language, { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  private time(at: number) { return new Date(at).toLocaleTimeString(this.language, { hour: "2-digit", minute: "2-digit", ...(this.hass?.locale?.time_format === "12" ? { hour12: true } : { hourCycle: "h23" }) }); }
  private get meters(): Meters { return metersOf(this.prefs, this.info); }

  connectedCallback() { super.connectedCallback(); this.timer = window.setInterval(() => void this.loadStats(), 5 * 60000); }
  disconnectedCallback() { clearInterval(this.timer); super.disconnectedCallback(); }
  protected willUpdate(changed: PropertyValues) { if (changed.has("hass") && this.hass && this.prefs === undefined && !this.loading) void this.load(); }

  private async load() {
    this.loading = true;
    try {
      const [prefs, info] = await Promise.all([this.hass!.callWS<Prefs>({ type: "energy/get_prefs" }).catch(() => null), this.hass!.callWS<Info>({ type: "energy/info" }).catch(() => null)]);
      this.prefs = prefs; this.info = info;
      await this.loadStats();
    } finally { this.loading = false; }
  }
  private async stats(start: Date, end: Date, period: "hour" | "day" | "month", ids: string[]): Promise<Stats> {
    const wanted = [...new Set(ids.filter(Boolean))]; if (!wanted.length || !this.hass) return {};
    return this.hass.callWS<Stats>({ type: "recorder/statistics_during_period", start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: wanted, period, types: ["change"] });
  }
  private async loadStats() {
    if (!this.hass || !this.prefs) return;
    const m = this.meters, all = [...m.gridIn, ...m.gridOut, ...m.solar, ...m.gas, ...m.costIn, ...m.gasCost, ...m.batteryIn, ...m.batteryOut], now = new Date(), week = day(now); week.setDate(week.getDate() - 7);
    const month = new Date(now.getFullYear(), now.getMonth(), 1), year = new Date(now.getFullYear(), 0, 1), end = new Date(now.getTime() + 3600000);
    try {
      [this.hours, this.days, this.months] = await Promise.all([this.stats(week, end, "hour", all), this.stats(month, end, "day", all), this.stats(year, end, "month", [...m.gas, HEAT, HOT])]);
      await this.loadHistory(); this.failed = false;
    } catch { this.failed = true; }
  }
  private async loadHistory() {
    const m = this.meters, r = range(this.period);
    this.history = await this.stats(r.start, r.end, r.step, [...m.gridIn, ...m.gridOut, ...m.solar, ...m.gas, ...m.costIn, ...m.gasCost]);
  }
  private async choose(period: Period) { this.period = period; try { await this.loadHistory(); } catch { this.failed = true; } }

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
    let sum = 0;
    for (const [start, value] of perPeriod(stats, ids)) {
      if ((from !== undefined && start < from) || (to !== undefined && start >= to)) continue;
      const slot = slots.find(s => s.start <= start && s.end > start); if (!slot) return undefined;
      sum += value * slot.price;
    }
    return sum;
  }
  /** An average price, for estimates: the fixed price, or the average of the prices known for today. */
  private averagePrice(): number | undefined {
    const price = this.meters.price; if (typeof price === "number") return price;
    const slots = price ? pricesOf(this.hass!.states[price]) : []; return slots.length ? slots.reduce((a, s) => a + s.price, 0) / slots.length : priceNow(price, this.hass!.states);
  }

  render() {
    if (!this.hass) return nothing;
    const title = html`<h1><span class="title"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>${this.s("Energy", "Energie")}</h1>`;
    if (this.prefs === undefined) return html`${title}<p class="muted">${this.s("Loading…", "Laden…")}</p>`;
    const m = this.meters;
    if (!m.gridIn.length && !m.gas.length && !m.solar.length) return html`${title}<section class="card lone"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("Set up the Energy dashboard first", "Stel eerst het Energie-dashboard in")}</h3><p>${this.s("This page uses the meters of the Energy dashboard of Home Assistant: the grid (your smart meter), solar panels, gas and devices. Nothing needs to be set up twice.", "Deze pagina gebruikt de meters van het Energie-dashboard van Home Assistant: het net (je slimme meter), zonnepanelen, gas en apparaten. Je hoeft niets dubbel in te stellen.")}</p><a class="button primary" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>`;
    return html`${title}${this.failed ? html`<p class="problem" role="alert">${this.s("The history could not be read. It tries again in a few minutes.", "De geschiedenis kon niet worden gelezen. Over een paar minuten opnieuw.")}</p>` : nothing}
      <div class="grid">
        <div class="wide2">${this.now()}</div>${this.today()}
        ${this.priceCard() ?? nothing}${this.users()}
        ${this.rooms()}${this.gasCard()}${this.always()}
        <div class="wide3">${this.back()}</div>
      </div>`;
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

  private today() {
    const m = this.meters, start = day().getTime(), hour = new Date().getHours(), el = this.used(this.hours, start), gas = total(this.hours, m.gas, start);
    // The same hours of the seven days before: what is normal at this time of day.
    const normal = (fn: (from: number, to: number) => number | undefined) => { const list: number[] = []; for (let i = 1; i <= 7; i++) { const from = new Date(start); from.setDate(from.getDate() - i); const to = new Date(from); to.setHours(hour + 1); const v = fn(from.getTime(), to.getTime()); if (v !== undefined) list.push(v); } return list.length ? list.reduce((a, b) => a + b, 0) / list.length : undefined; };
    const elNormal = normal((f, t) => this.used(this.hours, f, t)), gasNormal = normal((f, t) => total(this.hours, m.gas, f, t));
    const elCost = this.cost(this.hours, m.costIn, el, m.price, start, undefined, m.gridIn), gasCost = this.cost(this.hours, m.gasCost, gas, m.gasPrice, start);
    const compare = (now?: number, usual?: number) => { if (now === undefined || !usual) return nothing; const diff = Math.round((now / usual - 1) * 100); return Math.abs(diff) < 3 ? html`<small class="same">${this.s("as usual", "zoals gewoonlijk")}</small>` : html`<small class=${diff < 0 ? "less" : "more"}>${diff < 0 ? this.s(`${-diff}% less than usual`, `${-diff}% minder dan gewoonlijk`) : this.s(`${diff}% more than usual`, `${diff}% meer dan gewoonlijk`)}</small>`; };
    const tile = (icon: string, tone: string, name: string, value: number | undefined, unit: string, cost: number | undefined, usual?: number) => html`<div class="tile"><span class="label"><ha-icon icon=${icon} style=${`color:${tone}`}></ha-icon>${name}</span><b class="value">${value === undefined ? "—" : this.n(value, unit === "m³" ? 2 : 1)} <span>${unit}</span></b>${cost !== undefined ? html`<small class="muted">${this.money(cost)}</small>` : nothing}${compare(value, usual)}</div>`;
    const month = new Date(); month.setDate(1); month.setHours(0, 0, 0, 0);
    const elMonth = this.cost(this.days, m.costIn, this.used(this.days, month.getTime()), m.price, month.getTime()), gasMonth = this.cost(this.days, m.gasCost, total(this.days, m.gas, month.getTime()), m.gasPrice, month.getTime());
    const sum = (a?: number, b?: number) => a === undefined && b === undefined ? undefined : (a ?? 0) + (b ?? 0), now = new Date(), length = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), passed = (now.getDate() - 1 + (now.getHours() + 1) / 24) / length;
    const complete = (!m.gridIn.length || elCost !== undefined) && (!m.gas.length || gasCost !== undefined), todayCost = complete ? sum(elCost, gasCost) : undefined, monthCost = (!m.gridIn.length || elMonth !== undefined) && (!m.gas.length || gasMonth !== undefined) ? sum(elMonth, gasMonth) : undefined;
    return html`<section class="card"><h3><ha-icon icon="mdi:calendar-today"></ha-icon>${this.s("Today", "Vandaag")}</h3>
      <div class="tiles">${m.gridIn.length ? tile("mdi:lightning-bolt", "var(--blue)", this.s("Electricity", "Stroom"), el, "kWh", elCost, elNormal) : nothing}${m.gas.length ? tile("mdi:fire", "var(--gas)", "Gas", gas, "m³", gasCost, gasNormal) : nothing}</div>
      ${todayCost !== undefined ? html`<p class="line"><span>${this.s("Today so far", "Vandaag tot nu")}</span><b class="sum">${this.money(todayCost)}</b></p>` : nothing}
      ${monthCost !== undefined ? html`<p class="line"><span>${this.s("This month", "Deze maand")}</span><b>${this.money(monthCost)} <span class="muted">· ${this.s("expected", "verwacht")} ${this.money(monthCost / Math.max(passed, 0.03))}</span></b></p>` : todayCost === undefined ? html`<p class="muted small">${this.s("Add prices in the Energy settings to see the costs.", "Voeg prijzen toe in de Energie-instellingen om de kosten te zien.")}</p>` : nothing}</section>`;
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
      <div class="axis">${[0, 6, 12, 18].map(h => html`<small>${h}:00</small>`)}</div>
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

  private back() {
    const m = this.meters, r = range(this.period), el = new Map<number, number>(), add = (ids: string[], sign: number) => { for (const [at, v] of perPeriod(this.history, ids)) el.set(at, (el.get(at) || 0) + v * sign); };
    add(m.gridIn, 1); add(m.solar, 1); add(m.gridOut, -1);
    const gas = perPeriod(this.history, m.gas), costs = m.costIn.length || m.gasCost.length ? perPeriod(this.history, [...m.costIn, ...m.gasCost]) : undefined;
    const elMax = Math.max(0.01, ...r.slots.map(at => el.get(at.getTime()) || 0)), gasMax = Math.max(0.01, ...r.slots.map(at => gas.get(at.getTime()) || 0));
    const label = (at: Date, i: number) => r.step === "hour" ? (i % 3 ? "" : `${at.getHours()}`) : r.step === "month" ? at.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? at.toLocaleDateString(this.language, { weekday: "short" }) : ((i + 1) % 5 ? "" : `${at.getDate()}`);
    const sum = (map: Map<number, number>) => [...map.values()].reduce((a, b) => a + b, 0);
    const tabs: [Period, string][] = [["day", this.s("Day", "Dag")], ["week", this.s("Week", "Week")], ["month", this.s("Month", "Maand")], ["year", this.s("Year", "Jaar")]];
    return html`<section class="card"><h3><ha-icon icon="mdi:chart-bar"></ha-icon>${this.s("Looking back", "Terugkijken")}<span class="tabs" role="group" aria-label=${this.s("Period", "Periode")}>${tabs.map(([id, name]) => html`<button class=${this.period === id ? "active" : ""} aria-pressed=${this.period === id} @click=${() => void this.choose(id)}>${name}</button>`)}</span></h3>
      <div class="bars history">${r.slots.map((at, i) => html`<div class="col" title=${`${el.get(at.getTime()) !== undefined ? `${this.n(el.get(at.getTime())!, 1)} kWh` : ""}${gas.get(at.getTime()) !== undefined ? ` · ${this.n(gas.get(at.getTime())!, 2)} m³` : ""}`}><div class="pair">${m.gridIn.length ? html`<span class="el" style=${`height:${Math.max(0, el.get(at.getTime()) || 0) / elMax * 100}%`}></span>` : nothing}${m.gas.length ? html`<span class="gas" style=${`height:${(gas.get(at.getTime()) || 0) / gasMax * 100}%`}></span>` : nothing}</div><small>${label(at, i)}</small></div>`)}</div>
      <div class="legend">${m.gridIn.length ? html`<span><i class="el"></i>${this.s("Electricity", "Stroom")} <b>${this.n(sum(el), 1)} kWh</b></span>` : nothing}${m.gas.length ? html`<span><i class="gas"></i>Gas <b>${this.n(sum(gas), 1)} m³</b></span>` : nothing}${costs ? html`<span class="push">${this.s("Costs", "Kosten")} <b>${this.money(sum(costs))}</b></span>` : nothing}</div></section>`;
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
    @media (max-width: 1100px) { .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .wide2,.wide3 { grid-column:1/-1; } }
    @media (max-width: 700px) { .grid { grid-template-columns:minmax(0,1fr); } .wide2,.wide3 { grid-column:auto; } .flow { justify-content:space-between; } .node { width:auto; flex:1; } .node b { font-size:15px; } .node .ring { width:52px; height:52px; } .stats { flex-wrap:wrap; } .stats div { flex:1 1 40%; } h3 { flex-wrap:wrap; } .tabs { margin-left:0; } .big { font-size:34px; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-energy": FamilyHomeEnergy } }
