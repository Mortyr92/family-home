import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { alarmIcon, happenings, lookOf, modeOf, modes, modesOf, needsCode, watched, type AlarmHass, type AlarmLink, type AlarmSettings, type Happening, type Mode, type Watched } from "./alarm";
import { controlStyles } from "./controls";
import { isGone, nameOf } from "./devices";
import { bounds, placeOpenings, wallRuns, type House } from "./house";

/** The alarm: switch it on and off, and see what is open. Alarmo does the work. */
@customElement("family-home-alarm")
export class FamilyHomeAlarm extends LitElement {
  @property({ attribute: false }) hass?: AlarmHass;
  @property({ attribute: false }) link!: AlarmLink;
  @property({ attribute: false }) house?: House;
  @property({ attribute: false }) settings: AlarmSettings = {};
  @property({ type: Boolean }) admin = false;
  @property() language = "en";
  @property({ attribute: false }) save!: (settings: AlarmSettings) => Promise<boolean>;
  /** Goes up when something about the alarm changed that is not in the states of Home Assistant. */
  @property({ type: Number }) tick = 0;
  @state() private asking?: { action: Mode | "disarm"; force?: boolean };
  @state() private code = "";
  @state() private past?: Happening[];
  @state() private now = Date.now();
  @state() private chosen?: string[];
  @state() private notice = "";
  private seen = ""; private clock = 0; private reading = 0;
  /** Kept for a moment, to go on without typing it again when a window is still open. */
  private used = ""; private usedAt = 0;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  private name(value: { en: string; nl: string }) { return this.s(value.en, value.nl); }
  connectedCallback() { super.connectedCallback(); this.clock = window.setInterval(() => { this.now = Date.now(); if (this.used && this.now - this.usedAt > 60000) this.used = ""; }, 1000); window.addEventListener("keydown", this.key); if (this.hasUpdated && this.link.found !== "yes") void this.link.start(); }
  disconnectedCallback() { clearInterval(this.clock); clearTimeout(this.reading); window.removeEventListener("keydown", this.key); this.code = this.used = ""; this.asking = undefined; super.disconnectedCallback(); }
  willUpdate() {
    this.now = Date.now();
    const state = this.link.state, key = `${this.link.entity}/${state?.state}`;
    if (key !== this.seen) { this.seen = key; if (!this.link.busy) { this.asking = undefined; this.code = this.used = ""; } clearTimeout(this.reading); this.reading = window.setTimeout(() => void this.readPast(), this.past ? 1500 : 0); }
    if (this.link.refusal && this.link.refusal.why !== "code") { this.asking = undefined; this.code = ""; }
    if (this.link.refusal?.why === "code" && this.code) { this.code = ""; this.used = ""; }
  }
  private async readPast() {
    const entity = this.link.entity; if (!entity || !this.hass) return;
    try { const data = await this.hass.callWS<Record<string, any[]>>({ type: "history/history_during_period", start_time: new Date(Date.now() - 14 * 864e5).toISOString(), entity_ids: [entity], minimal_response: false, no_attributes: false, significant_changes_only: false }); this.past = happenings(data[entity]); } catch { this.past = []; }
  }

  /* ---- switching on and off ---- */
  private act(action: Mode | "disarm", force = false) {
    if (needsCode(this.link.state, action) && !this.used) { this.link.clear(); this.code = ""; this.asking = { action, force }; void this.updateComplete.then(() => this.renderRoot.querySelector<HTMLInputElement>("input.code")?.focus()); return; }
    this.send(action, this.used, force);
  }
  private send(action: Mode | "disarm", code: string, force = false) { this.used = code; this.usedAt = Date.now(); if (action === "disarm") void this.link.disarm(code); else void this.link.arm(action, code, force); }
  private enter() { const ask = this.asking; if (ask && this.code && !this.link.busy) this.send(ask.action, this.code, ask.force); }
  private key = (event: KeyboardEvent) => {
    if (!this.asking || this.link.state?.attributes.code_format === "text" || event.ctrlKey || event.metaKey || event.altKey) return;
    // First: an answer to Enter may come at once.
    this.link.refusal = undefined;
    if (/^\d$/.test(event.key)) this.code += event.key; else if (event.key === "Backspace") this.code = this.code.slice(0, -1); else if (event.key === "Enter") { event.preventDefault(); this.enter(); } else if (event.key === "Escape") this.asking = undefined;
  };
  private keypad() {
    const ask = this.asking!, letters = this.link.state?.attributes.code_format === "text", wrong = this.link.refusal?.why === "code", what = ask.action === "disarm" ? this.s("Code to switch off", "Code om uit te schakelen") : this.s("Code to switch on", "Code om in te schakelen");
    const key = (digit: string) => html`<button @click=${() => { this.link.refusal = undefined; this.code += digit; }}>${digit}</button>`;
    return html`<div class=${`ask ${wrong ? "wrong" : ""}`}><p role=${wrong ? "alert" : nothing}>${wrong ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : what}</p>
      ${letters ? html`<input class="code" type="password" autocomplete="off" aria-label=${what} .value=${this.code} @input=${(e: Event) => { this.link.refusal = undefined; this.code = (e.target as HTMLInputElement).value; }} @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter") this.enter(); }}>`
        : html`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (_, i) => html`<i class=${i < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(key)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button>${key("0")}<button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
      <div class="row">${letters ? html`<button class="primary" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : nothing}<button @click=${() => { this.asking = undefined; this.code = ""; this.link.clear(); }}>${this.s("Cancel", "Annuleren")}</button></div></div>`;
  }
  /** Why it did not work, in words that say what the alarm is doing now. */
  private refused() {
    const refusal = this.link.refusal; if (!refusal || refusal.why === "code") return nothing;
    if (refusal.why === "open") {
      const states = this.hass!.states, mode = modes.find(mode => mode.id === refusal.mode), gone = refusal.sensors.filter(id => isGone(states, id));
      return html`<div class="refused" role="alert"><strong>${this.s("Not switched on", "Niet ingeschakeld")}</strong><p>${gone.length === refusal.sensors.length ? this.s("These cannot be reached:", "Deze zijn niet bereikbaar:") : this.s("These are still open:", "Dit staat nog open:")}</p>
        <ul>${refusal.sensors.map(id => { const open = !["off", "closed", "locked"].includes(states[id]?.state || ""); return html`<li class=${open ? "" : "closed"}><ha-icon icon=${open ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>${nameOf(states, id)}</li>`; })}</ul>
        ${mode ? html`<div class="row"><button class="primary" ?disabled=${this.link.busy} @click=${() => this.act(mode.id)}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Try again", "Opnieuw proberen")}</button><button ?disabled=${this.link.busy} @click=${() => this.act(mode.id, true)}>${this.s("Switch on without these", "Inschakelen zonder deze")}</button></div><p class="muted small">${this.s("Without these: they are not guarded until the alarm has been off.", "Zonder deze: ze worden niet bewaakt tot het alarm weer uit is geweest.")}</p>` : nothing}</div>`;
    }
    const text = { busy: this.s("That is not possible right now. Switch the alarm off first.", "Dat kan nu niet. Schakel het alarm eerst uit."), silent: this.s("Alarmo does not answer. Look above whether the alarm is on before you leave.", "Alarmo geeft geen antwoord. Kijk hierboven of het alarm aan staat voordat je weggaat."), failed: this.s("No connection with Home Assistant. Nothing was changed.", "Geen verbinding met Home Assistant. Er is niets veranderd.") }[refusal.why as "busy" | "silent" | "failed"];
    return html`<div class="refused" role="alert"><p>${text}</p></div>`;
  }

  /* ---- the cards ---- */
  private status() {
    const alarm = this.link.state, look = lookOf(alarm), states = this.hass!.states, mode = modeOf(alarm?.state) || modeOf(alarm?.attributes.arm_mode), left = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1000)) : undefined;
    const title = look === "alarm" ? this.s("Alarm!", "Alarm!") : look === "off" ? this.s("Alarm is off", "Alarm staat uit") : look === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : alarm!.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : alarm!.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${mode ? this.name(mode) : ""}`, `Alarm staat aan: ${mode ? this.name(mode) : ""}`);
    const cause = Object.keys(alarm?.attributes.open_sensors || {}).map(id => nameOf(states, id)).join(", "), since = (alarm as { last_changed?: string } | undefined)?.last_changed, by = alarm?.attributes.changed_by, asleep = (alarm?.attributes.bypassed_sensors || []) as string[];
    const detail = look === "alarm" ? cause : alarm?.state === "pending" ? cause : alarm?.state === "arming" ? this.s(`${mode ? this.name(mode) : ""}: leave the house`, `${mode ? this.name(mode) : ""}: verlaat het huis`) : since && look !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(since))}${by ? ` (${by})` : ""}` : "";
    const list = modesOf(alarm), ring = left !== undefined && this.link.total ? left / this.link.total : 0;
    return html`<section class=${`card state ${look}`}><div class="now"><div class="shield">${left !== undefined ? html`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle><circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${ring} 1`}></circle></svg><b role="timer">${left}</b>` : html`<ha-icon icon=${alarmIcon(alarm)}></ha-icon>`}</div>
        <div role="status"><h2>${title}</h2>${detail ? html`<p>${detail}</p>` : nothing}</div></div>
      ${asleep.length && look !== "off" ? html`<p class="asleep"><ha-icon icon="mdi:shield-remove-outline"></ha-icon>${this.s("Not guarded:", "Niet bewaakt:")} ${asleep.map(id => nameOf(states, id)).join(", ")}</p>` : nothing}
      ${this.refused()}
      ${this.asking ? this.keypad() : look === "gone" ? nothing : html`
        ${look === "off" ? nothing : html`<button class="primary big off" ?disabled=${this.link.busy} @click=${() => this.act("disarm")}><ha-icon icon="mdi:shield-off-outline"></ha-icon>${alarm!.state === "arming" ? this.s("Cancel", "Annuleren") : this.s("Switch off", "Uitschakelen")}</button>`}
        ${alarm!.state === "arming" ? html`<button class="big" ?disabled=${this.link.busy} @click=${() => void this.link.now()}>${this.s("Switch on right away", "Nu meteen inschakelen")}</button>` : nothing}
        ${look === "off" ? html`<div class="modes">${list.map(mode => html`<button ?disabled=${this.link.busy} @click=${() => { this.used = ""; this.act(mode.id); }}><ha-icon icon=${mode.icon}></ha-icon><span>${this.name(mode)}</span></button>`)}</div>${list.length ? nothing : html`<p class="muted">${this.s("No way to switch on is set in Alarmo yet.", "In Alarmo is nog geen stand ingesteld.")}</p>`}` : nothing}`}</section>`;
  }
  private time(at: number) { const date = new Date(at), today = date.toDateString() === new Date(this.now).toDateString(); return date.toLocaleString(this.language, { ...(today ? {} : { weekday: "short", day: "numeric", month: "short" }), hour: "2-digit", minute: "2-digit" }); }

  private kind(sensor: Watched) {
    const icon = { door: ["mdi:door-closed", "mdi:door-open"], window: ["mdi:window-closed-variant", "mdi:window-open-variant"], motion: ["mdi:motion-sensor-off", "mdi:motion-sensor"], tamper: ["mdi:shield-check-outline", "mdi:shield-alert-outline"], environmental: ["mdi:smoke-detector-outline", "mdi:smoke-detector-alert"] }[sensor.type] || ["mdi:checkbox-blank-circle-outline", "mdi:alert-circle-outline"];
    const open = sensor.type === "motion" ? this.s("Motion", "Beweging") : sensor.type === "tamper" || sensor.type === "environmental" ? this.s("Warning", "Melding") : sensor.type === "door" || sensor.type === "window" ? this.s("Open", "Open") : this.s("Active", "Actief"), rest = sensor.type === "door" || sensor.type === "window" ? this.s("Closed", "Dicht") : this.s("Quiet", "Rustig");
    return { icon: sensor.gone ? "mdi:help-circle-outline" : icon[Number(sensor.open)], text: sensor.gone ? this.s("Cannot be reached", "Niet bereikbaar") : sensor.open ? open : rest };
  }
  private sensorRow(sensor: Watched) {
    const { icon, text } = this.kind(sensor), when = sensor.always ? this.s("Always", "Altijd") : sensor.modes.map(id => modeOf(id)).filter(mode => !!mode).map(mode => this.name(mode!)).join(", ");
    return html`<li class=${sensor.gone ? "gone" : sensor.open ? "open" : ""}><ha-icon icon=${icon}></ha-icon><span><b>${sensor.name}</b>${when ? html`<small class="muted">${when}</small>` : nothing}</span><em>${text}</em></li>`;
  }
  private sensorCard() {
    const all = watched(this.link.sensors, this.hass!.states), loud = all.filter(sensor => sensor.gone || sensor.open), rest = all.filter(sensor => !loud.includes(sensor)), open = all.filter(sensor => sensor.open && !sensor.gone && sensor.type !== "motion").length;
    return html`<section class="card"><h3><ha-icon icon="mdi:window-closed-variant"></ha-icon>${this.s("Doors, windows and sensors", "Deuren, ramen en sensoren")}</h3>
      ${all.length ? html`<p class=${`sum ${open || loud.some(sensor => sensor.gone) ? "bad" : "good"}`}><ha-icon icon=${open || loud.some(sensor => sensor.gone) ? "mdi:alert-circle-outline" : "mdi:check-circle"}></ha-icon>${open ? this.s(`${open} open`, `${open} open`) : this.s("Everything is closed", "Alles is dicht")}${loud.some(sensor => sensor.gone) ? this.s(`, ${loud.filter(sensor => sensor.gone).length} cannot be reached`, `, ${loud.filter(sensor => sensor.gone).length} niet bereikbaar`) : ""}</p>
        ${loud.length ? html`<ul class="sensors">${loud.map(sensor => this.sensorRow(sensor))}</ul>` : nothing}
        ${rest.length ? html`<details><summary>${loud.length ? this.s(`Show the other ${rest.length}`, `Toon de andere ${rest.length}`) : this.s(`Show all ${rest.length}`, `Toon alle ${rest.length}`)}</summary><ul class="sensors">${rest.map(sensor => this.sensorRow(sensor))}</ul></details>` : nothing}`
        : html`<p class="muted">${this.s("Alarmo guards nothing yet. Add the sensors of your doors and windows there.", "Alarmo bewaakt nog niets. Voeg daar de sensoren van je deuren en ramen toe.")}</p>${this.admin ? this.alarmoButton() : nothing}`}</section>`;
  }
  /** The floor plan with every door and window that has a sensor: red is open, green is closed. */
  private planCard() {
    const states = this.hass!.states, sensors = this.link.sensors, colour = (id: string) => isGone(states, id) ? "gone" : ["on", "open", "unlocked"].includes(states[id]?.state || "") ? "open" : "shut";
    const floors = (this.house?.floors || []).map(floor => { const runs = wallRuns(floor), openings = placeOpenings(floor, runs).filter(place => place.opening.entity), items = floor.items.filter(item => item.entity && sensors[item.entity]); return { floor, runs, openings, items }; }).filter(({ openings, items }) => openings.length || items.length);
    if (!floors.length) return this.house && this.admin ? html`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><p class="muted">${this.s("Link the doors and windows to their sensors in Build house. Then you see here which one is open.", "Koppel in Huis bouwen de deuren en ramen aan hun sensor. Dan zie je hier welke open staat.")}</p></section>` : nothing;
    return html`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><div class="plans">${floors.map(({ floor, runs, openings, items }) => { const rooms = floor.rooms.filter(room => !room.outdoor), [a, b, c, d] = bounds({ rooms }); return html`<figure><svg viewBox=${`${a - 0.7} ${b - 0.7} ${c - a + 1.4} ${d - b + 1.4}`} role="img" aria-label=${floor.name}>
      ${rooms.map(room => svg`<polygon points=${room.points.map(p => p.join(",")).join(" ")}></polygon>`)}${runs.map(run => svg`<line class="wall" x1=${run.a[0]} y1=${run.a[1]} x2=${run.b[0]} y2=${run.b[1]} stroke-width=${run.exterior ? 0.24 : 0.12}></line>`)}
      ${openings.map(({ opening, x, y, run, from, to }) => { const half = Math.max((to - from) / 2, 0.3), look = colour(opening.entity!); return svg`<g class=${look}>${look === "open" ? svg`<circle cx=${x} cy=${y} r="0.62"></circle>` : nothing}<line x1=${x - run.dir[0] * half} y1=${y - run.dir[1] * half} x2=${x + run.dir[0] * half} y2=${y + run.dir[1] * half}><title>${nameOf(states, opening.entity)}</title></line></g>`; })}
      ${items.map(item => svg`<g class=${colour(item.entity!)}><circle class="dot" cx=${item.x} cy=${item.y} r="0.2"><title>${nameOf(states, item.entity)}</title></circle></g>`)}</svg><figcaption>${floor.name}</figcaption></figure>`; })}</div>
      <p class="muted small legend"><i class="open"></i>${this.s("Open", "Open")}<i class="shut"></i>${this.s("Closed", "Dicht")}<i class="gone"></i>${this.s("Cannot be reached", "Niet bereikbaar")}</p></section>`;
  }

  private get cameras() { return this.settings.cameras || [...new Set((this.house?.floors || []).flatMap(floor => floor.items).map(item => item.entity || "").filter(id => id.startsWith("camera.")))]; }
  private cameraCard() {
    const states = this.hass!.states, all = Object.keys(states).filter(id => id.startsWith("camera.")).sort((a, b) => nameOf(states, a).localeCompare(nameOf(states, b))), shown = this.cameras.filter(id => states[id]), choose = this.admin && all.length;
    if (!shown.length && !choose) return nothing;
    return html`<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Cameras", "Camera's")}${choose && !this.chosen ? html`<button class="round plain" title=${this.s("Choose cameras", "Camera's kiezen")} aria-label=${this.s("Choose cameras", "Camera's kiezen")} @click=${() => this.chosen = [...shown]}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : nothing}</h3>
      ${this.chosen ? html`<div class="choice">${all.map(id => html`<label class="tick"><input type="checkbox" .checked=${this.chosen!.includes(id)} @change=${(e: Event) => this.chosen = (e.target as HTMLInputElement).checked ? [...this.chosen!, id] : this.chosen!.filter(other => other !== id)}><span>${nameOf(states, id)}<small class="muted">${id}</small></span></label>`)}</div><div class="row"><button class="primary" @click=${async () => { if (await this.save({ ...this.settings, cameras: this.chosen! })) { this.chosen = undefined; this.notice = ""; } else this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt."); }}>${this.s("Save", "Opslaan")}</button><button @click=${() => this.chosen = undefined}>${this.s("Cancel", "Annuleren")}</button></div>${this.notice ? html`<p role="alert">${this.notice}</p>` : nothing}`
        : shown.length ? html`<div class="cameras">${shown.map(id => { const picture = states[id]!.attributes.entity_picture as string | undefined, gone = isGone(states, id); return html`<button class="camera" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } }))}>${picture && !gone ? html`<img src=${`${picture}${picture.includes("?") ? "&" : "?"}t=${Math.floor(this.now / 10000)}`} alt=${nameOf(states, id)}>` : html`<ha-icon icon="mdi:cctv-off"></ha-icon>`}<span>${nameOf(states, id)}</span></button>`; })}</div>`
        : html`<p class="muted">${this.s("No cameras chosen yet.", "Nog geen camera's gekozen.")}</p>`}</section>`;
  }
  private pastCard() {
    if (!this.past?.length) return nothing; const states = this.hass!.states;
    return html`<section class="card"><h3><ha-icon icon="mdi:history"></ha-icon>${this.s("What happened", "Wat is er gebeurd")}</h3><ul class="past">${this.past.slice(0, 12).map(({ at, state, by, sensors }) => { const mode = modeOf(state), names = sensors.map(id => nameOf(states, id)).join(", "); return html`<li class=${state === "triggered" ? "alarm" : ""}><ha-icon icon=${state === "triggered" ? "mdi:alarm-light" : state === "disarmed" ? "mdi:shield-off-outline" : state === "pending" ? "mdi:door-open" : mode?.icon || "mdi:shield-lock"}></ha-icon><span>${state === "triggered" ? this.s("Alarm", "Alarm") : state === "disarmed" ? this.s("Switched off", "Uitgeschakeld") : state === "pending" ? this.s("Someone came in", "Iemand kwam binnen") : `${this.s("Switched on", "Ingeschakeld")}: ${mode ? this.name(mode) : ""}`}${names && (state === "triggered" || state === "pending") ? `: ${names}` : ""}${by ? ` (${by})` : ""}</span><time>${this.time(at)}</time></li>`; })}</ul></section>`;
  }
  private alarmoButton() { return html`<button class="primary" @click=${() => { history.pushState(null, "", "/alarmo"); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }}><ha-icon icon="mdi:cog-outline"></ha-icon>${this.s("Open the settings of Alarmo", "Instellingen van Alarmo openen")}</button>`; }
  private missing() {
    if (this.link.found === "searching") return html`<div class="middle"><p class="muted" role="status">${this.s("Looking for the alarm…", "Alarm zoeken…")}</p></div>`;
    if (this.link.found === "wait") return html`<section class="card lone"><h2>${this.s("The alarm is not ready yet", "Het alarm is nog niet klaar")}</h2><p class="muted">${this.s("Home Assistant or Alarmo may still be starting. This page keeps trying.", "Home Assistant of Alarmo start misschien nog op. Deze pagina blijft het proberen.")}</p></section>`;
    return html`<section class="card lone"><h2>${this.s("Alarmo is not installed yet", "Alarmo is nog niet geïnstalleerd")}</h2><p>${this.s("Alarmo is the alarm center in Home Assistant: it guards the sensors and sets off the siren. This page is how you use it.", "Alarmo is de alarmcentrale in Home Assistant: die bewaakt de sensoren en zet de sirene aan. Met deze pagina bedien je hem.")}</p>
      ${this.admin ? html`<ol><li>${this.s("Open HACS, search for Alarmo and download it.", "Open HACS, zoek naar Alarmo en download het.")}</li><li>${this.s("Restart Home Assistant.", "Start Home Assistant opnieuw op.")}</li><li>${this.s("Go to Settings > Devices & services > Add integration, and choose Alarmo.", "Ga naar Instellingen > Apparaten & diensten > Integratie toevoegen, en kies Alarmo.")}</li><li>${this.s("Open Alarmo in the sidebar and add your sensors.", "Open Alarmo in de zijbalk en voeg je sensoren toe.")}</li></ol><button class="primary" @click=${() => void this.link.start()}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Look again", "Opnieuw zoeken")}</button>` : html`<p class="muted">${this.s("An administrator of Home Assistant can install it.", "Een beheerder van Home Assistant kan het installeren.")}</p>`}</section>`;
  }

  render() {
    const heading = html`<h1><span class="title"><ha-icon icon="mdi:shield-home-outline"></ha-icon></span>${this.s("Alarm", "Alarm")}</h1>`;
    if (this.link.found !== "yes" || !this.hass) return html`${heading}${this.missing()}`;
    return html`${heading}<div class="grid"><div>${this.status()}${this.sensorCard()}</div><div>${this.planCard()}${this.cameraCard()}${this.pastCard()}${this.admin && Object.keys(this.link.sensors).length ? html`<p class="foot">${this.alarmoButton()}</p>` : nothing}</div></div>`;
  }

  static styles = [controlStyles, css`
    h1,h2 { margin:0; } h1 { display:flex; align-items:center; gap:10px; margin-bottom:16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--orange); background:var(--orange-soft); }
    .grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:18px; align-items:start; } .grid>div { display:grid; gap:18px; min-width:0; } .card { padding:20px; box-shadow:var(--shadow); background:var(--panel,var(--surface)); }
    h3 { display:flex; align-items:center; gap:9px; margin-bottom:12px; font-size:16px; } h3 .round { margin-left:auto; margin-block:-10px; } .small { font-size:12.5px; } .plain { border-color:transparent; background:transparent; }
    .lone { max-width:620px; } .lone p,.lone ol { margin:12px 0; } .lone li { margin:6px 0; }
    .state { --c:var(--muted); } .state.on { --c:var(--green); } .state.busy { --c:#e0932f; } .state.alarm { --c:#e5484d; border-color:var(--c); background:color-mix(in srgb,#e5484d 14%,var(--surface)); }
    .now { display:flex; align-items:center; gap:18px; } .now h2 { font-size:22px; line-height:1.2; } .now p { margin-top:4px; color:var(--muted); overflow-wrap:anywhere; } .alarm .now p { color:var(--text); font-weight:600; }
    .shield { position:relative; display:grid; place-items:center; flex:none; width:92px; height:92px; border-radius:50%; color:var(--c); background:color-mix(in srgb,var(--c) 15%,transparent); } .shield ha-icon { --mdc-icon-size:46px; } .shield b { font-size:32px; font-variant-numeric:tabular-nums; } .shield svg { position:absolute; inset:0; transform:rotate(-90deg); fill:none; stroke-width:7; } .shield circle { stroke:color-mix(in srgb,var(--c) 22%,transparent); } .shield .left { stroke:var(--c); transition:stroke-dasharray 1s linear; }
    .alarm .shield { animation:beat 1s ease-in-out infinite; } @keyframes beat { 50% { transform:scale(1.07); background:color-mix(in srgb,var(--c) 34%,transparent); } } @media(prefers-reduced-motion:reduce) { .alarm .shield { animation:none; } }
    .big { width:100%; min-height:58px; margin-top:16px; font-size:16px; } .big+.big { margin-top:8px; min-height:48px; font-size:14px; } .alarm .off,.busy .off { background:var(--c); border-color:var(--c); color:#fff; } .busy .off { color:#1d1204; }
    .modes { display:grid; grid-template-columns:repeat(auto-fit,minmax(92px,1fr)); gap:10px; margin-top:18px; } .modes button { flex-direction:column; min-height:92px; padding:10px 6px; font-size:15px; } .modes ha-icon { --mdc-icon-size:32px; color:var(--orange); }
    .asleep { display:flex; gap:8px; margin-top:14px; font-weight:600; } .refused { margin-top:16px; padding:14px; border:1px solid #e0932f; border-radius:16px; background:color-mix(in srgb,#e0932f 12%,transparent); } .refused p { margin-top:4px; } .refused ul { list-style:none; margin:8px 0; padding:0; display:grid; gap:5px; font-weight:600; } .refused li { display:flex; align-items:center; gap:8px; } .refused li ha-icon { color:#e0932f; } .refused .closed { opacity:.6; } .refused .closed ha-icon { color:var(--green); }
    .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; } .ask { display:grid; justify-items:center; gap:12px; margin-top:18px; } .ask p { font-weight:600; } .ask .row { margin:0; } .wrong p { color:#e5484d; } .wrong .dots { animation:shake .35s; } @keyframes shake { 25% { transform:translateX(-7px); } 75% { transform:translateX(7px); } }
    .dots { display:flex; gap:12px; min-height:16px; } .dots i { width:15px; height:15px; border:2px solid var(--muted); border-radius:50%; } .dots .full { background:var(--orange); border-color:var(--orange); } .pad { display:grid; grid-template-columns:repeat(3,72px); gap:10px; } .pad button { min-height:62px; padding:0; font-size:22px; border-radius:18px; } .code { max-width:260px; text-align:center; }
    .sum { display:flex; align-items:center; gap:8px; font-weight:600; } .sum.good { color:var(--green); } .sum.bad ha-icon { color:#e0932f; } ul.sensors,.past { list-style:none; margin:10px 0 0; padding:0; display:grid; gap:2px; } .sensors li,.past li { display:flex; align-items:center; gap:11px; min-height:46px; padding:4px 2px; border-top:1px solid var(--line); } .sensors span,.past span { flex:1; min-width:0; overflow-wrap:anywhere; } .sensors b { font-weight:600; } .sensors small { display:block; font-size:12px; line-height:1.3; } .sensors em { font-style:normal; font-size:13px; color:var(--muted); text-align:right; } .sensors ha-icon,.past ha-icon { color:var(--muted); } .sensors .open em,.sensors .open ha-icon { color:#e5484d; font-weight:700; } .sensors .gone em,.sensors .gone ha-icon { color:#e0932f; font-weight:700; }
    summary { padding:12px 2px 4px; cursor:pointer; font-weight:600; color:var(--orange); } .past time { font-size:12.5px; color:var(--muted); text-align:right; } .past .alarm { font-weight:700; } .past .alarm ha-icon { color:#e5484d; }
    .plans { display:flex; flex-wrap:wrap; gap:16px; justify-content:center; } figure { flex:1 1 180px; margin:0; text-align:center; } figure svg { width:100%; max-height:min(46vh,420px); } figcaption { margin-top:4px; font-size:12.5px; font-weight:600; color:var(--muted); } polygon { fill:var(--soft); } .wall { stroke:var(--text); stroke-opacity:.55; stroke-linecap:square; }
    figure g line { stroke-width:.34; stroke-linecap:round; } .shut line { stroke:var(--green); } .open line { stroke:#e5484d; } .gone line { stroke:#e0932f; } .open circle { fill:#e5484d; fill-opacity:.28; } .dot { fill-opacity:1 !important; } .shut .dot { fill:var(--green); } .gone .dot { fill:#e0932f; }
    .legend { display:flex; flex-wrap:wrap; align-items:center; gap:4px 6px; margin-top:12px; } .legend i { width:14px; height:6px; border-radius:3px; background:var(--green); } .legend i:not(:first-child) { margin-left:10px; } .legend .open { background:#e5484d; } .legend .gone { background:#e0932f; }
    .cameras { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr)); gap:10px; } .camera { position:relative; padding:0; overflow:hidden; aspect-ratio:16/9; border-radius:14px; background:#0d1017; color:#fff; } .camera img { width:100%; height:100%; object-fit:cover; } .camera span { position:absolute; left:8px; bottom:8px; padding:2px 9px; border-radius:999px; background:rgba(10,12,18,.66); font-size:12px; } .camera ha-icon { --mdc-icon-size:30px; opacity:.6; }
    .choice { display:grid; gap:2px; max-height:320px; overflow-y:auto; } .tick { display:flex; align-items:center; gap:10px; min-height:44px; font-weight:600; } .tick small { display:block; font-weight:500; overflow-wrap:anywhere; } .foot { display:flex; justify-content:flex-end; } .middle { display:grid; place-items:center; min-height:40vh; }
    @media(max-width:1000px) { .grid { grid-template-columns:1fr; } } @media(max-width:480px) { .card { padding:16px; } .shield { width:76px; height:76px; } .shield ha-icon { --mdc-icon-size:38px; } .now h2 { font-size:19px; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-alarm": FamilyHomeAlarm } }
