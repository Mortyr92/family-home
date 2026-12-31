import { LitElement, css, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { controlStyles } from "./controls";
import { active, ago, tell, worst, type Device, type Issue, type Level, type MatterDevice, type Report, type Zigbee } from "./health";
import { layout, quality, strength, type NetworkMap } from "./network";

type Hass = { user?: { is_admin?: boolean }; callWS<T>(message: Record<string, unknown>): Promise<T>; loadBackendTranslation?(category: string, integrations?: string | string[]): Promise<(key: string, values?: Record<string, string>) => string> };
const LEVELS: Level[] = ["high", "medium", "low"], KINDS = [["zigbee", "mdi:zigbee", "Zigbee"], ["matter", "mdi:vector-triangle", "Matter"], ["other", "mdi:lan", ""]] as const;

/** All devices, and behind a button what needs attention, with the Zigbee and the Matter network. */
@customElement("family-home-devices")
export class FamilyHomeDevices extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property() language = "en";
  @state() private report?: Report;
  @state() private failed = false;
  @state() private tab: "all" | "attention" = "all";
  @state() private find = "";
  @state() private kind = "";
  @state() private busy = "";
  @state() private showIgnored = false;
  @state() private problem = "";
  /** The device that is pointed out in the picture of a network, by the network and its address. */
  @state() private chosen: Record<string, string> = {};
  @state() private titles: Record<string, string> = {};
  private timer = 0; private loading = false; private asked = 0;

  private s = (en: string, nl: string) => this.language.startsWith("nl") ? nl : en;
  private get admin() { return !!this.hass?.user?.is_admin; }
  connectedCallback() { super.connectedCallback(); this.timer = window.setInterval(() => { if (this.report?.zigbee.some(net => net.scanning) || Date.now() - this.asked > 55000) void this.load(); }, 10000); }
  disconnectedCallback() { clearInterval(this.timer); super.disconnectedCallback(); }
  protected willUpdate(changed: PropertyValues) { if (changed.has("hass") && this.hass && !this.asked) void this.load(); }

  private async load(message: Record<string, unknown> = { type: "family_home/health" }) {
    if (this.loading) return false; this.loading = true; this.asked = Date.now();
    try { this.report = await this.hass!.callWS<Report>(message); this.failed = false; void this.name(); return true; }
    catch { if (message.type === "family_home/health") this.failed = true; return false; } finally { this.loading = false; }
  }
  /** The words of a repair are with the integration it came from. */
  private async name() {
    const repairs = this.report!.issues.filter(issue => issue.kind === "repair" && !(issue.id in this.titles)); if (!repairs.length || !this.hass?.loadBackendTranslation) return;
    try {
      const say = await this.hass.loadBackendTranslation("issues", [...new Set(repairs.map(issue => issue.domain!))]), titles = { ...this.titles };
      for (const issue of repairs) titles[issue.id] = say(`component.${issue.domain}.issues.${issue.translation_key}.title`, issue.placeholders || {}) || "";
      this.titles = titles;
    } catch { /* The general words are enough. */ }
  }
  private async ignore(issue: Issue) {
    this.busy = issue.id; this.problem = "";
    if (!await this.load({ type: "family_home/health_ignore", issue: issue.id, ignore: !issue.ignored })) this.problem = this.s("That could not be saved. Try again.", "Dat kon niet worden opgeslagen. Probeer het opnieuw.");
    this.busy = "";
  }
  private async scan(base: string) {
    this.busy = base; this.problem = "";
    if (!await this.load({ type: "family_home/zigbee_map", base })) this.problem = this.s("The map could not be made. Is Zigbee2MQTT running?", "De kaart kon niet worden gemaakt. Draait Zigbee2MQTT?");
    this.busy = "";
  }
  private go(path: string) { history.pushState(null, "", path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }

  render() {
    const title = html`<h1><span class="title"><ha-icon icon="mdi:devices"></ha-icon></span>${this.s("Devices", "Apparaten")}</h1>`, report = this.report;
    if (!report) return html`${title}<p class=${this.failed ? "problem" : "muted"} role="status">${this.failed ? this.s("The devices could not be read. It tries again in a minute.", "De apparaten konden niet worden gelezen. Over een minuut opnieuw.") : this.s("Loading…", "Laden…")}</p>`;
    const issues = active(report.issues), level = worst(issues);
    return html`${title}<nav class="pages" role="tablist" aria-label=${this.s("Devices", "Apparaten")}>
        <button role="tab" aria-selected=${this.tab === "all"} class=${this.tab === "all" ? "active" : ""} @click=${() => { this.tab = "all"; }}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("All devices", "Alle apparaten")}</button>
        <button role="tab" aria-selected=${this.tab === "attention"} class=${this.tab === "attention" ? "active" : ""} @click=${() => { this.tab = "attention"; }}><ha-icon icon=${level ? "mdi:alert-outline" : "mdi:check-circle-outline"}></ha-icon>${this.s("Needs attention", "Aandacht nodig")}${level ? html`<span class="count ${level}">${issues.length}</span>` : nothing}</button></nav>
      ${this.failed ? html`<p class="problem" role="alert">${this.s("No connection just now; this is how it was.", "Even geen verbinding; dit is hoe het was.")}</p>` : nothing}${this.problem ? html`<p class="problem" role="alert">${this.problem}</p>` : nothing}
      ${this.tab === "all" ? this.all(report) : this.attention(report, issues)}`;
  }

  // All devices

  private all(report: Report) {
    const find = this.find.trim().toLowerCase(), kindOf = (device: Device) => device.network || "other", kinds = KINDS.filter(([id]) => report.devices.some(device => kindOf(device) === id));
    const shown = report.devices.filter(device => (!this.kind || kindOf(device) === this.kind) && (!find || [device.name, device.area, device.maker, device.model, ...device.integration].join(" ").toLowerCase().includes(find)));
    const areas = [...new Set(shown.map(device => device.area))].sort((a, b) => a === null ? 1 : b === null ? -1 : a.localeCompare(b, this.language)), wrong = new Map<string, Issue[]>();
    for (const issue of active(report.issues)) if (issue.device_id) wrong.set(issue.device_id, [...wrong.get(issue.device_id) || [], issue]);
    return html`<div class="filter"><label class="find"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" .value=${this.find} placeholder=${this.s("Search a device", "Zoek een apparaat")} aria-label=${this.s("Search a device", "Zoek een apparaat")} @input=${(e: Event) => { this.find = (e.target as HTMLInputElement).value; }}></label>
        ${kinds.length > 1 ? html`<div class="pages small" role="group" aria-label=${this.s("Connection", "Verbinding")}>${[["", "", this.s("All", "Alles")], ...kinds].map(([id, , name]) => html`<button class=${this.kind === id ? "active" : ""} aria-pressed=${this.kind === id} @click=${() => { this.kind = id; }}>${name || this.s("Other", "Overig")}</button>`)}</div>` : nothing}
        <span class="muted">${shown.length} ${shown.length === 1 ? this.s("device", "apparaat") : this.s("devices", "apparaten")}</span></div>
      ${areas.length ? html`<div class="rooms">${areas.map(area => html`<section class="card"><h3>${area || this.s("Without a room", "Zonder kamer")}</h3><ul class="list">${shown.filter(device => device.area === area).map(device => this.row(device, wrong.get(device.id)))}</ul></section>`)}</div>` : html`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}`;
  }
  private row(device: Device, issues: Issue[] = []) {
    const level = worst(issues), about = [device.maker, device.model].filter(Boolean).join(" ") || device.integration.join(", "), told = issues[0] && tell(issues[0], this.s, this.titles[issues[0].id]);
    const inside = html`<span class="dot ${level || (device.available ? "good" : "off")}"></span><span class="what"><b>${device.name}</b><small>${told ? told.text : device.available ? about : this.s("Not available now", "Nu niet beschikbaar")}</small></span>
      ${device.battery !== null ? html`<span class="fact" title=${this.s("Battery", "Batterij")}><ha-icon icon=${device.battery <= 20 ? "mdi:battery-20" : device.battery <= 60 ? "mdi:battery-50" : "mdi:battery"}></ha-icon>${Math.round(device.battery)}%</span>` : nothing}
      ${device.signal !== null ? html`<span class="fact" title=${this.s("Signal", "Signaal")}>${this.bars(device.network === "matter" ? strength(device.signal, device.signal > -60) : quality(device.signal))}</span>` : nothing}`;
    return html`<li>${this.admin ? html`<button @click=${() => this.go(`/config/devices/device/${device.id}`)}>${inside}</button>` : html`<div class="plain">${inside}</div>`}</li>`;
  }
  private bars(level: string) { const on = { good: 3, fair: 2, poor: 1, none: 0 }[level] || 0, word = { good: this.s("good", "goed"), fair: this.s("fair", "matig"), poor: this.s("poor", "slecht"), none: "?" }[level]; return html`<span class="bars ${level}" role="img" aria-label=${`${this.s("Signal", "Signaal")}: ${word}`}>${[1, 2, 3].map(i => html`<i class=${i <= on ? "on" : ""}></i>`)}</span>`; }

  // What needs attention

  private attention(report: Report, issues: Issue[]) {
    const words: Record<Level, string> = { high: this.s("Now", "Nu doen"), medium: this.s("Soon", "Binnenkort"), low: this.s("Good to know", "Goed om te weten") }, own = issues.filter(issue => !["zigbee", "matter"].includes(issue.group)), ignored = report.issues.filter(issue => issue.ignored);
    return html`<div class="tiles">${LEVELS.map(level => { const n = issues.filter(issue => issue.level === level).length; return html`<div class="tile ${n ? level : ""}"><b>${n}</b><span>${words[level]}</span></div>`; })}</div>
      ${report.starting ? html`<p class="muted">${this.s("Home Assistant is still starting; the list is not complete yet.", "Home Assistant start nog op; de lijst is nog niet compleet.")}</p>` : nothing}
      <div class="split"><div class="column"><section class="card"><h3><ha-icon icon="mdi:home-assistant"></ha-icon>${this.s("House and Home Assistant", "Huis en Home Assistant")}</h3>
          ${own.length ? this.list(own) : this.fine(this.s("Everything works.", "Alles werkt."))}</section>
        ${ignored.length ? html`<section class="card"><button class="more" aria-expanded=${this.showIgnored} @click=${() => { this.showIgnored = !this.showIgnored; }}><ha-icon icon=${this.showIgnored ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>${this.s("Ignored", "Genegeerd")} (${ignored.length})</button>${this.showIgnored ? this.list(ignored) : nothing}</section>` : nothing}</div>
      <div class="column">${report.zigbee.map(net => this.zigbee(net, issues, report.zigbee.length > 1))}${report.matter ? this.matter(report.matter, issues) : nothing}
        ${!report.zigbee.length && !report.matter ? html`<section class="card"><h3><ha-icon icon="mdi:zigbee"></ha-icon>${this.s("Zigbee and Matter", "Zigbee en Matter")}</h3><p class="muted">${this.s("No network found. Zigbee shows up here with Zigbee2MQTT and MQTT, Matter with the Matter integration.", "Geen netwerk gevonden. Zigbee komt hier met Zigbee2MQTT en MQTT, Matter met de Matter-integratie.")}</p></section>` : nothing}</div></div>`;
  }
  private fine(text: string) { return html`<p class="fine"><ha-icon icon="mdi:check-circle"></ha-icon>${text}</p>`; }
  private list(issues: Issue[]) {
    return html`<ul class="issues">${issues.map(issue => { const told = tell(issue, this.s, this.titles[issue.id]); return html`<li class=${issue.level}><span class="mark"><ha-icon icon=${told.icon}></ha-icon></span>
      <div><b>${issue.title}</b>${issue.area ? html` <small class="muted">${issue.area}</small>` : nothing}<p>${told.text}</p>${told.todo ? html`<p class="muted">${told.todo}</p>` : nothing}
        ${this.admin ? html`<div class="acts">${told.path ? html`<button @click=${() => this.go(told.path!)}>${this.s("Open", "Openen")}</button>` : nothing}<button class="quiet" ?disabled=${this.busy === issue.id} @click=${() => void this.ignore(issue)}>${issue.ignored ? this.s("Show again", "Weer tonen") : this.s("Ignore", "Negeren")}</button></div>` : nothing}</div></li>`; })}</ul>`;
  }

  // The networks

  private facts(items: [string, string | number | null | undefined][]) { return html`<dl>${items.filter(([, value]) => value !== null && value !== undefined && value !== "").map(([name, value]) => html`<div><dt>${name}</dt><dd>${value}</dd></div>`)}</dl>`; }
  private zigbee(net: Zigbee, all: Issue[], several: boolean) {
    const issues = all.filter(issue => issue.group === "zigbee" && (issue.base === net.base)), routers = net.devices.filter(device => device.router).length, weak = net.devices.filter(device => device.signal !== null && device.available).sort((a, b) => a.signal! - b.signal!).slice(0, 5);
    const at = net.map?.at, there = net.devices.filter(device => device.available).length;
    return html`<section class="card"><h3><ha-icon icon="mdi:zigbee"></ha-icon>${several ? `Zigbee · ${net.base}` : "Zigbee"}<small class="state ${net.online === false ? "high" : "good"}">${net.online === false ? this.s("Not running", "Draait niet") : this.s("Running", "Draait")}</small></h3>
      ${this.facts([[this.s("Connected", "Verbonden"), `${there} / ${net.devices.length}`], [this.s("Pass on signals", "Geven signaal door"), routers], [this.s("Channel", "Kanaal"), net.channel], ["Zigbee2MQTT", net.version]])}
      ${issues.length ? this.list(issues) : this.fine(this.s("No problems in this network.", "Geen problemen in dit netwerk."))}
      ${weak.length ? html`<h4>${this.s("Weakest connections", "Zwakste verbindingen")}</h4><ul class="weak">${weak.map(device => html`<li>${this.bars(quality(device.signal))}<span>${device.title}</span><small class="muted">${device.signal} · ${ago(device.seen, this.s)}</small></li>`)}</ul>` : nothing}
      <h4>${this.s("Map", "Kaart")}${at ? html`<small class="muted">${ago(at, this.s)}</small>` : nothing}</h4>
      ${net.map ? this.picture(net.base, net.map, id => net.devices.find(device => device.id === id)?.model) : html`<p class="muted">${this.s("The map shows which device passes on the signal of which.", "De kaart laat zien welk apparaat het signaal van welk apparaat doorgeeft.")}</p>`}
      ${net.scanning ? html`<p class="muted" role="status"><span class="spin"></span>${this.s("Making the map. Every device is asked for its neighbours; that can take some minutes.", "Kaart maken. Elk apparaat wordt naar zijn buren gevraagd; dat kan een paar minuten duren.")}</p>` : this.admin && net.online !== false ? html`<button class="wide" ?disabled=${this.busy === net.base} @click=${() => void this.scan(net.base)}><ha-icon icon="mdi:refresh"></ha-icon>${net.map ? this.s("Make a new map", "Nieuwe kaart maken") : this.s("Make the map", "Kaart maken")}</button><p class="muted tiny">${this.s("Zigbee can be a little slower while it is made.", "Zigbee kan even wat trager zijn terwijl hij wordt gemaakt.")}</p>` : nothing}</section>`;
  }
  private matter(net: NonNullable<Report["matter"]>, all: Issue[]) {
    const issues = all.filter(issue => issue.group === "matter"), kinds: Record<string, string> = { thread: "Thread", wifi: this.s("Wi-Fi", "Wifi"), ethernet: this.s("Cable", "Kabel") }, roles: Record<string, string> = { leader: this.s("leads the network", "leidt het netwerk"), router: this.s("passes on signals", "geeft signaal door"), sleepy: this.s("on a battery", "op batterij"), end: "" };
    const about = (node: MatterDevice) => [node.network ? kinds[node.network] : "", node.bridge ? "bridge" : node.role ? roles[node.role] : ""].filter(Boolean).join(", ");
    return html`<section class="card"><h3><ha-icon icon="mdi:vector-triangle"></ha-icon>Matter<small class="state good">${this.s("Running", "Draait")}</small></h3>
      ${this.facts([[this.s("Connected", "Verbonden"), `${net.devices.filter(node => node.available).length} / ${net.devices.length}`], ["Thread", net.devices.filter(node => node.network === "thread").length], [this.s("Wi-Fi", "Wifi"), net.devices.filter(node => node.network === "wifi").length]])}
      ${issues.length ? this.list(issues) : this.fine(this.s("No problems in this network.", "Geen problemen in dit netwerk."))}
      <h4>${this.s("Devices", "Apparaten")}</h4><ul class="weak">${net.devices.map(node => html`<li>${this.bars(node.available ? strength(node.rssi, node.network === "wifi") : "none")}<span>${node.title}</span><small class="muted">${node.available ? about(node) : this.s("no connection", "geen verbinding")}</small></li>`)}</ul>
      ${net.map ? html`<h4>${this.s("Thread map", "Kaart van Thread")}</h4>${this.picture("matter", net.map, () => undefined)}` : nothing}</section>`;
  }
  private picture(key: string, map: NetworkMap, model: (id: string) => string | undefined) {
    const { spots, rings } = layout(map), R = 150, at = (value: number) => (value * R).toFixed(1), chosen = this.chosen[key], spot = chosen ? spots.get(chosen) : undefined, name = (id: string) => { const node = spots.get(id)?.node; return node?.type === "Coordinator" ? this.s("Zigbee stick", "Zigbee-stick") : node?.name || this.s("Thread router", "Thread-router"); };
    // From the chosen device to the middle: the way its messages go.
    const way = new Set<string>(); for (let id = chosen; id && spots.has(id) && !way.has(id); id = spots.get(id)!.parent!) way.add(id);
    const pick = (id: string) => { this.chosen = { ...this.chosen, [key]: this.chosen[key] === id ? "" : id }; };
    const size = (type?: string) => type === "Coordinator" ? 11 : type === "EndDevice" ? 5 : 8;
    return html`<svg class="map ${chosen ? "picked" : ""} ${spots.size < 10 ? "few" : ""}" viewBox="-172 -172 344 344" role="group" aria-label=${this.s("Map of the network", "Kaart van het netwerk")}>
      ${rings.map(ring => svg`<circle class="ring" r=${at(ring)}></circle>`)}
      ${[...spots].filter(([, value]) => value.parent).map(([id, value]) => { const up = spots.get(value.parent!)!; return svg`<line class="${quality(value.lqi)} ${way.has(id) ? "way" : ""}" x1=${at(value.x)} y1=${at(value.y)} x2=${at(up.x)} y2=${at(up.y)}></line>`; })}
      ${[...spots].map(([id, value]) => svg`<g class="node ${value.node.type === "EndDevice" ? "end" : value.node.type === "Coordinator" ? "middle" : "router"} ${value.depth < 0 || value.node.failed ? "lost" : ""} ${way.has(id) ? "way" : ""}" transform=${`translate(${at(value.x)} ${at(value.y)})`} tabindex="0" role="button" aria-label=${name(id)} aria-pressed=${chosen === id} @click=${() => pick(id)} @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(id); } }}><circle class="hit" r="13"></circle><circle r=${size(value.node.type)}></circle></g>`)}</svg>
      <p class="caption" role="status">${spot ? html`<b>${name(chosen)}</b> ${spot.parent ? html`${this.s("via", "via")} ${[...way].slice(1).map(name).join(" → ")} · ${this.s("signal", "signaal")} ${this.bars(quality(spot.lqi))}` : spot.depth < 0 ? this.s("is not heard by any other device", "wordt door geen enkel ander apparaat gehoord") : this.s("is the middle of the network", "is het midden van het netwerk")}${model(chosen) ? html`<br><small class="muted">${model(chosen)}</small>` : nothing}` : html`<span class="muted">${this.s("Tap a dot to see what it is.", "Tik op een stip om te zien wat het is.")}</span>`}</p>
      <p class="key muted"><span><i class="router"></i>${this.s("passes on", "geeft door")}</span><span><i class="end"></i>${this.s("does not pass on", "geeft niet door")}</span><span><i class="lost"></i>${this.s("not heard", "niet gehoord")}</span><span><i class="bar good"></i>${this.s("good", "goed")}</span><span><i class="bar fair"></i>${this.s("fair", "matig")}</span><span><i class="bar poor"></i>${this.s("poor", "slecht")}</span></p>` as TemplateResult;
  }

  static styles = [controlStyles, css`
    :host { --good:var(--green); --fair:#e0932f; --poor:#e5484d; }
    h1 { display:flex; align-items:center; gap:10px; margin:0 0 16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--blue); background:color-mix(in srgb,var(--blue) 18%,transparent); }
    h3 { display:flex; align-items:center; gap:9px; font-size:16px; } h3 ha-icon { color:var(--muted); } h4 { display:flex; justify-content:space-between; align-items:baseline; margin:6px 0 0; font-size:13.5px; } h4 small { font-weight:500; }
    .problem { margin:12px 0 0; color:var(--poor); } .small { font-size:12.5px; } .tiny { font-size:12px; }
    .pages { display:flex; width:fit-content; max-width:100%; gap:4px; padding:4px; border-radius:16px; background:var(--panel,var(--surface)); border:1px solid var(--line); overflow-x:auto; scrollbar-width:none; } .pages button { min-height:44px; padding:0 14px; border:0; border-radius:12px; background:transparent; color:var(--muted); font-weight:650; white-space:nowrap; } .pages button.active { background:var(--orange-soft); color:var(--orange); } .pages.small button { min-height:38px; }
    .count { display:grid; place-items:center; min-width:24px; height:24px; padding:0 7px; border-radius:12px; color:#fff; font-size:13px; background:#7b8494; } .count.high { background:#c93a40; } .count.medium { background:#a8600f; }
    .card { display:flex; flex-direction:column; gap:12px; min-width:0; padding:18px 20px; border:1px solid var(--line); border-radius:var(--radius,20px); background:var(--panel,var(--surface)); box-shadow:var(--shadow); }
    .filter { display:flex; flex-wrap:wrap; align-items:center; gap:10px 14px; margin:16px 0; } .find { display:flex; align-items:center; gap:8px; flex:0 1 300px; padding-left:12px; border:1px solid var(--line); border-radius:14px; background:var(--panel,var(--surface)); } .find:focus-within { outline:3px solid var(--orange); outline-offset:2px; } .find input { border:0; background:transparent; outline:none; } .find ha-icon { color:var(--muted); }
    .rooms { columns:3 300px; column-gap:16px; } .rooms .card { break-inside:avoid; margin-bottom:16px; gap:6px; }
    ul { list-style:none; margin:0; padding:0; } .list { margin:0 -8px; } .list button,.plain { display:flex; align-items:center; justify-content:flex-start; gap:11px; width:100%; min-height:50px; padding:6px 8px; border:0; border-radius:12px; background:transparent; text-align:left; font-weight:400; } .list button:hover { background:var(--row,var(--soft)); }
    .what { flex:1; min-width:0; display:grid; } .what b { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600; } .what small { color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .fact { display:flex; align-items:center; gap:3px; flex:none; color:var(--muted); font-size:12.5px; } .fact ha-icon { --mdc-icon-size:16px; }
    .dot { width:9px; height:9px; border-radius:50%; flex:none; background:var(--good); } .dot.off,.dot.low { background:var(--muted); } .dot.high { background:var(--poor); } .dot.medium { background:var(--fair); }
    .bars { display:inline-flex; align-items:flex-end; gap:2px; height:14px; flex:none; vertical-align:-2px; } .bars i { width:4px; height:5px; border-radius:1.5px; background:color-mix(in srgb,var(--muted) 35%,transparent); } .bars i:nth-child(2) { height:9px; } .bars i:nth-child(3) { height:13px; } .bars.good .on { background:var(--good); } .bars.fair .on { background:var(--fair); } .bars.poor .on { background:var(--poor); }
    .tiles { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin:16px 0; max-width:620px; } .tile { display:flex; align-items:baseline; gap:10px; padding:12px 16px; border:1px solid var(--line); border-radius:16px; background:var(--panel,var(--surface)); } .tile b { font-size:26px; line-height:1.1; color:var(--muted); } .tile span { color:var(--muted); font-weight:600; font-size:13px; } .tile.high b { color:var(--poor); } .tile.medium b { color:var(--fair); } .tile.low b { color:var(--text); }
    .split { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; align-items:start; margin-top:16px; } .column { display:grid; gap:16px; min-width:0; }
    .issues { display:grid; gap:2px; } .issues li { display:flex; gap:12px; padding:12px 0; border-top:1px solid var(--line); } .issues li:first-child { border-top:0; padding-top:2px; } .issues li>div { flex:1; min-width:0; overflow-wrap:anywhere; } .issues b { font-size:14.5px; } .issues p { margin-top:2px; font-size:13.5px; } .mark { display:grid; place-items:center; width:38px; height:38px; flex:none; border-radius:12px; color:var(--muted); background:var(--soft); } .high>.mark { color:var(--poor); background:color-mix(in srgb,var(--poor) 14%,transparent); } .medium>.mark { color:var(--fair); background:color-mix(in srgb,var(--fair) 16%,transparent); }
    .acts { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; } .acts button { min-height:38px; padding:0 14px; border-radius:11px; } .acts .quiet { border-color:transparent; background:transparent; color:var(--muted); } .more { align-self:flex-start; border-color:transparent; background:transparent; color:var(--muted); padding:0 6px; }
    .fine { display:flex; align-items:center; gap:9px; font-weight:600; } .fine ha-icon { color:var(--good); } .state { margin-left:auto; font-size:12.5px; font-weight:650; } .state.good { color:var(--good); } .state.high { color:var(--poor); }
    dl { display:flex; flex-wrap:wrap; gap:8px; margin:0; } dl div { flex:1 1 90px; padding:9px 12px; border:1px solid var(--line); border-radius:14px; background:var(--row,var(--soft)); } dt { color:var(--muted); font-size:12px; } dd { margin:0; font-weight:700; font-size:15px; }
    .weak { display:grid; gap:7px; } .weak li { display:flex; align-items:center; gap:10px; font-size:13.5px; } .weak span:nth-child(2) { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .weak small { white-space:nowrap; }
    .map { width:100%; max-width:460px; margin:0 auto; overflow:visible; touch-action:manipulation; } .map.few { max-width:300px; } .map .ring { fill:none; stroke:var(--line); stroke-width:1; stroke-dasharray:2 5; } .map line { stroke-width:2; } line.good { stroke:var(--good); } line.fair { stroke:var(--fair); } line.poor { stroke:var(--poor); stroke-dasharray:5 4; }
    .node { cursor:pointer; outline:none; } .node circle { fill:var(--blue); stroke:var(--panel,var(--surface)); stroke-width:2; } .node.end circle { fill:var(--muted); } .node.middle circle { fill:var(--orange); } .node.lost circle:last-child { fill:var(--panel,var(--surface)); stroke:var(--poor); stroke-width:2.5; } .node .hit { fill:transparent !important; stroke:none; } .node:focus-visible circle:last-child { stroke:var(--text); stroke-width:3; } .picked line:not(.way) { opacity:.22; } .picked .node:not(.way) { opacity:.38; } .picked line.way { stroke-width:3.5; }
    .caption { min-height:42px; text-align:center; font-size:13.5px; } .key { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 14px; font-size:12px; } .key span { display:flex; align-items:center; gap:6px; } .key i { width:11px; height:11px; border-radius:50%; box-sizing:border-box; } .key .router { background:var(--blue); } .key .end { width:8px; height:8px; background:var(--muted); } .key .lost { border:2.5px solid var(--poor); } .key .bar { width:16px; height:3px; border-radius:2px; } .key .bar.good { background:var(--good); } .key .bar.fair { background:var(--fair); } .key .bar.poor { background:var(--poor); }
    .wide { align-self:stretch; } .spin { display:inline-block; width:14px; height:14px; margin-right:8px; vertical-align:-2px; border:2px solid var(--line); border-top-color:var(--orange); border-radius:50%; animation:spin 1s linear infinite; } @keyframes spin { to { transform:rotate(1turn); } } @media (prefers-reduced-motion: reduce) { .spin { animation:none; } }
    @media (max-width: 960px) { .split { grid-template-columns:minmax(0,1fr); } } @media (max-width: 560px) { .tile { flex-direction:column; gap:2px; padding:10px 12px; } .find { flex:1 1 100%; } .pages:not(.small) { width:100%; } .pages:not(.small) button { flex:1; padding:0 8px; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-devices": FamilyHomeDevices } }
