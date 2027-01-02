import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { lookOf, modesOf, type AlarmHass, type AlarmSettings, type Mode } from "./alarm";
import { controlStyles } from "./controls";
import { nameOf, type State } from "./devices";
import { blindOf, delays, guardOf, toJudge, type Action, type Sighting, type Source, type WatchInfo, type WatchSettings } from "./watch";

/** On the alarm page: what the cameras do while the alarm is on, and who they saw. */
@customElement("family-home-watch")
export class FamilyHomeWatch extends LitElement {
  @property({ attribute: false }) hass?: AlarmHass;
  @property({ attribute: false }) alarm?: State;
  @property({ attribute: false }) settings: AlarmSettings = {};
  @property({ attribute: false }) sightings: Sighting[] = [];
  @property({ type: Boolean }) admin = false;
  @property({ type: Boolean }) twelve = false;
  @property() language = "en";
  @property({ attribute: false }) save!: (settings: AlarmSettings) => Promise<boolean>;
  @state() private info?: WatchInfo;
  @state() private draft?: Required<Omit<WatchSettings, "modes">> & { modes?: Mode[] };
  @state() private notice = "";
  @state() private busy = false;
  @state() private more = false;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  protected firstUpdated() { void this.read(); }
  private async read() { try { this.info = await this.hass!.callWS<WatchInfo>({ type: "family_home/watch_info" }); return true; } catch { return false; } }
  private get watch() { return this.settings.watch; }

  private async open() {
    // Frigate may have a new camera or zone since this page was opened.
    if (!await this.read()) { this.notice = this.s("Home Assistant does not answer. Try again.", "Home Assistant geeft geen antwoord. Probeer het opnieuw."); return; }
    const known = this.info!.sources, now = this.watch; this.notice = "";
    this.draft = { on: now?.on ?? true, sources: now ? [...now.sources || []] : known.map(({ entity }) => ({ entity, action: "message" as Action })), phones: [...now?.phones || []], modes: now?.modes && [...now.modes], delay: now?.delay ?? 30 };
  }
  private async store() {
    const { modes: chosen, ...draft } = this.draft!, all = modesOf(this.alarm).map(mode => mode.id); this.busy = true;
    // A phone or zone that is gone goes along, so it works again when it is back.
    const good = await this.save({ ...this.settings, watch: { ...draft, ...(chosen && !all.every(mode => chosen.includes(mode)) ? { modes: chosen } : {}) } }); this.busy = false;
    if (good) { this.draft = undefined; this.notice = ""; } else this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
  }
  private async test() {
    const { phones, sources } = this.draft!; this.busy = true;
    try { const { sent } = await this.hass!.callWS<{ sent: number }>({ type: "family_home/watch_test", phones, ...(sources[0] ? { source: sources[0].entity } : {}) }); this.notice = sent ? this.s("Sent. Look at your phone.", "Verstuurd. Kijk op je telefoon.") : this.s("The phone could not be reached.", "De telefoon is niet bereikbaar."); }
    catch { this.notice = this.s("Sending did not work.", "Versturen is niet gelukt."); } this.busy = false;
  }

  /* ---- settings ---- */
  private act(source: Source, action?: Action) { const others = this.draft!.sources.filter(item => item.entity !== source.entity); this.draft = { ...this.draft!, sources: action ? [...others, { entity: source.entity, action }] : others }; }
  private blind(source: Source) {
    const why = blindOf(this.hass!.states, source); if (!why) return nothing;
    return html`<small class="blind"><ha-icon icon="mdi:alert-outline"></ha-icon>${why === "gone" ? this.s("Frigate cannot be reached: sees nobody now", "Frigate is niet bereikbaar: ziet nu niemand") : this.s("Detection is off in Frigate: sees nobody", "Detectie staat uit in Frigate: ziet niemand")}</small>`;
  }
  private sourceRow(source: Source) {
    const now = this.draft!.sources.find(item => item.entity === source.entity)?.action, choices: [Action | undefined, string][] = [[undefined, this.s("Nothing", "Niets")], ["message", this.s("Message", "Melding")], ["alarm", "Alarm"]];
    return html`<li><span><b>${source.name}</b><small class="muted">${source.zone ? this.s(`Zone at ${source.cameras.map(camera => camera.name).join(", ") || "Frigate"}`, `Zone bij ${source.cameras.map(camera => camera.name).join(", ") || "Frigate"}`) : this.s("Whole picture", "Hele beeld")}</small>${this.blind(source)}</span>
      <div class="seg" role="group" aria-label=${source.name}>${choices.map(([action, name]) => html`<button type="button" class=${now === action ? `active ${action || ""}` : ""} aria-pressed=${now === action} @click=${() => this.act(source, action)}>${name}</button>`)}</div></li>`;
  }
  private form() {
    const draft = this.draft!, info = this.info!, all = modesOf(this.alarm), chosen = draft.modes || all.map(mode => mode.id), known = draft.sources.filter(item => info.sources.some(source => source.entity === item.entity)), alarms = known.some(item => item.action === "alarm");
    const toggle = <T,>(list: T[], value: T) => list.includes(value) ? list.filter(other => other !== value) : [...list, value];
    return html`<label class="tick main"><input type="checkbox" .checked=${draft.on} @change=${(e: Event) => this.draft = { ...draft, on: (e.target as HTMLInputElement).checked }}>${this.s("Cameras guard along while the alarm is on", "Camera's bewaken mee als het alarm aan staat")}</label>
      ${draft.on ? html`<h4>${this.s("When somebody is seen", "Als er iemand wordt gezien")}</h4>
        ${info.sources.length ? html`<ul class="sources">${info.sources.map(source => this.sourceRow(source))}</ul><p class="muted small">${this.s("Alarm also sends a message. You draw zones in Frigate.", "Bij Alarm krijg je ook een bericht. Zones teken je in Frigate.")}</p>` : html`<p class="muted">${this.s("No cameras of Frigate were found that see persons. Install the Frigate integration and let a camera track person.", "Geen camera's van Frigate gevonden die personen zien. Installeer de Frigate-integratie en laat een camera person volgen.")}</p>`}
        ${alarms ? html`<h4>${this.s("Time to switch it off yourself", "Tijd om zelf uit te schakelen")}</h4><div class="chips" role="group" aria-label=${this.s("Time to switch it off yourself", "Tijd om zelf uit te schakelen")}>${delays.map(delay => html`<button type="button" class=${draft.delay === delay ? "active" : ""} aria-pressed=${draft.delay === delay} @click=${() => this.draft = { ...draft, delay }}>${delay ? `${delay} s` : this.s("None", "Geen")}</button>`)}</div><p class="muted small">${draft.delay ? this.s("You get the message at once, the siren comes after this time. So you can come home without setting it off.", "Het bericht komt meteen, de sirene pas na deze tijd. Zo kun je thuiskomen zonder dat hij afgaat.") : this.s("The siren starts as soon as somebody is seen, also when you come home yourself.", "De sirene gaat af zodra er iemand wordt gezien, ook als je zelf thuiskomt.")}</p>` : nothing}
        <h4>${this.s("Message to", "Bericht naar")}</h4>${info.phones.length ? html`<div class="chips">${info.phones.map(phone => html`<button type="button" class=${draft.phones.includes(phone.id) ? "active" : ""} aria-pressed=${draft.phones.includes(phone.id)} @click=${() => this.draft = { ...draft, phones: toggle(draft.phones, phone.id) }}><ha-icon icon=${draft.phones.includes(phone.id) ? "mdi:check" : "mdi:cellphone"}></ha-icon>${phone.name}</button>`)}</div>
          ${draft.phones.length ? nothing : html`<p class="small warn">${this.s("No phone chosen: nobody gets a message.", "Geen telefoon gekozen: niemand krijgt bericht.")}</p>`}` : html`<p class="muted">${this.s("No phone has the Home Assistant app yet.", "Nog geen telefoon heeft de Home Assistant-app.")}</p>`}
        ${all.length > 1 ? html`<h4>${this.s("With the alarm on", "Bij alarmstand")}</h4><div class="chips">${all.map(mode => html`<button type="button" class=${chosen.includes(mode.id) ? "active" : ""} aria-pressed=${chosen.includes(mode.id)} ?disabled=${chosen.length === 1 && chosen.includes(mode.id)} @click=${() => this.draft = { ...draft, modes: toggle(chosen, mode.id) }}><ha-icon icon=${mode.icon}></ha-icon>${this.s(mode.en, mode.nl)}</button>`)}</div>` : nothing}` : nothing}
      ${this.notice ? html`<p class="small" role="status">${this.notice}</p>` : nothing}
      <div class="row"><button type="button" class="primary" ?disabled=${this.busy} @click=${() => void this.store()}>${this.s("Save", "Opslaan")}</button>${draft.on && draft.phones.length ? html`<button type="button" ?disabled=${this.busy} @click=${() => void this.test()}><ha-icon icon="mdi:send-outline"></ha-icon>${this.s("Send a test", "Proefbericht")}</button>` : nothing}<button type="button" @click=${() => { this.draft = undefined; this.notice = ""; }}>${this.s("Cancel", "Annuleren")}</button></div>`;
  }

  /* ---- the cards ---- */
  private summary() {
    const guard = guardOf(this.watch, this.alarm), list = this.watch?.sources || [], name = (id: string) => this.info?.sources.find(source => source.entity === id)?.name || nameOf(this.hass!.states, id);
    const text = { off: this.s("Off. The alarm works without cameras.", "Uit. Het alarm werkt zonder camera's."), empty: this.s("On, but no camera is chosen yet.", "Aan, maar er is nog geen camera gekozen."), ready: this.s("Ready: starts as soon as the alarm is on.", "Klaar: begint zodra het alarm aan staat."), rest: this.s("Not used with the alarm as it is on now.", "Doet niet mee in deze alarmstand."), on: this.s("The cameras are watching now.", "De camera's kijken nu mee.") }[guard];
    const line = (action: Action, icon: string, label: string) => { const names = list.filter(item => item.action === action).map(item => name(item.entity)); return names.length ? html`<p class="line"><ha-icon icon=${icon}></ha-icon><span><b>${label}</b> ${names.join(", ")}</span></p>` : nothing; };
    const blind = this.info?.sources.filter(source => list.some(item => item.entity === source.entity) && blindOf(this.hass!.states, source)) || [];
    return html`<p class=${`state ${guard}`}><ha-icon icon=${guard === "on" ? "mdi:eye" : guard === "off" ? "mdi:eye-off-outline" : guard === "empty" ? "mdi:alert-circle-outline" : "mdi:eye-outline"}></ha-icon>${text}</p>
      ${guard === "off" ? this.admin ? html`<div class="row"><button type="button" class="primary" @click=${() => void this.open()}>${this.s("Set up", "Instellen")}</button></div>` : nothing : html`${line("alarm", "mdi:alarm-light-outline", "Alarm:")}${line("message", "mdi:message-badge-outline", this.s("Message:", "Melding:"))}
        ${blind.map(source => html`<p class="line"><span><b>${source.name}</b>${this.blind(source)}</span></p>`)}`}
      ${this.notice ? html`<p class="small" role="alert">${this.notice}</p>` : nothing}`;
  }
  private time(seconds: number) { const date = new Date(seconds * 1000), today = date.toDateString() === new Date().toDateString(); return date.toLocaleString(this.language, { ...(today ? {} : { weekday: "short", day: "numeric", month: "short" }), hour: this.twelve ? "numeric" : "2-digit", minute: "2-digit", ...(this.twelve ? { hour12: true } : { hourCycle: "h23" }) }); }
  private seen() {
    if (!this.sightings.length) return nothing;
    const open = toJudge(this.sightings).length, shown = this.more ? this.sightings : this.sightings.slice(0, 6), look = (id?: string) => this.dispatchEvent(new CustomEvent("review", { detail: id, bubbles: true, composed: true }));
    return html`<section class="card"><h3><ha-icon icon="mdi:account-eye-outline"></ha-icon>${this.s("Seen by the cameras", "Gezien door de camera's")}</h3>
      ${open && lookOf(this.alarm) === "off" ? html`<button type="button" class="primary wide" @click=${() => look()}><ha-icon icon="mdi:image-search-outline"></ha-icon>${this.s(`Judge ${open}`, `${open} beoordelen`)}</button>` : nothing}
      <div class="visits">${shown.map(visit => html`<button type="button" class=${`visit ${visit.verdict || "new"}`} @click=${() => look(visit.id)}>${visit.photos[0] ? html`<img src=${visit.photos[0]} alt="" loading="lazy">` : html`<ha-icon icon="mdi:camera-off-outline"></ha-icon>`}
        <i class=${visit.alarm ? "alarm" : ""}>${visit.verdict === "suspicious" ? this.s("Suspicious", "Verdacht") : visit.verdict === "ok" ? this.s("All right", "In orde") : visit.alarm ? "Alarm" : this.s("New", "Nieuw")}</i><span><b>${visit.name}</b> ${this.time(visit.at)}</span></button>`)}</div>
      ${this.sightings.length > 6 ? html`<button type="button" class="plain" @click=${() => this.more = !this.more}>${this.more ? this.s("Show less", "Minder tonen") : this.s(`Show all ${this.sightings.length}`, `Toon alle ${this.sightings.length}`)}</button>` : nothing}
      <p class="muted small">${this.s("Photos are deleted after 30 days. What you call suspicious stays.", "Foto's worden na 30 dagen verwijderd. Wat je verdacht noemt, blijft bewaard.")}</p></section>`;
  }
  render() {
    if (!this.hass) return nothing;
    return html`${this.seen()}<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Camera guard", "Camerabewaking")}${this.admin && !this.draft && this.watch?.on ? html`<button type="button" class="round plain" title=${this.s("Settings", "Instellingen")} aria-label=${this.s("Settings of the camera guard", "Camerabewaking instellen")} @click=${() => void this.open()}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : nothing}</h3>${this.draft ? this.form() : this.summary()}</section>`;
  }

  static styles = [controlStyles, css`
    :host { display:grid; gap:18px; } .card { padding:20px; box-shadow:var(--shadow); background:var(--panel,var(--surface)); } h3 { display:flex; align-items:center; gap:9px; margin-bottom:12px; font-size:16px; } h3 .round { margin-left:auto; margin-block:-10px; } h4 { margin:18px 0 8px; font-size:13px; } .plain { border-color:transparent; background:transparent; } .small { margin-top:8px; font-size:12.5px; } .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
    .state { display:flex; align-items:center; gap:9px; font-weight:600; } .state.on { color:var(--green); } .state.empty ha-icon { color:#e0932f; } .state.off { color:var(--muted); font-weight:500; } .line { display:flex; gap:9px; margin-top:8px; } .line>ha-icon { color:var(--muted); } .line span { min-width:0; overflow-wrap:anywhere; }
    .tick { display:flex; align-items:center; gap:11px; min-height:44px; font-weight:600; cursor:pointer; } .tick input { width:24px; height:24px; min-height:0; }
    .sources { list-style:none; margin:0; padding:0; } .sources li { display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; padding:9px 0; border-top:1px solid var(--line); } .sources li>span { flex:1 1 130px; min-width:0; } .sources b,.sources small { display:block; } small { font-size:12px; line-height:1.35; } .seg { box-shadow:none; } .seg button { min-height:44px; padding:0 12px; } .seg button.active.alarm { color:#fff; background:#c9353b; }
    .blind { display:flex !important; align-items:flex-start; gap:5px; margin-top:3px; font-weight:600; } .blind ha-icon { --mdc-icon-size:16px; color:#e0932f; } .warn { font-weight:600; }
    .chips { display:flex; flex-wrap:wrap; gap:8px; } .wide { width:100%; min-height:52px; margin-bottom:12px; }
    .visits { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr)); gap:10px; } .visit { position:relative; padding:0; overflow:hidden; aspect-ratio:16/10; border-radius:14px; background:#0d1017 !important; color:#fff; } .visit img { width:100%; height:100%; object-fit:cover; } .visit>ha-icon { --mdc-icon-size:30px; opacity:.6; } .visit.ok img { opacity:.72; }
    .visit span { position:absolute; inset:auto 0 0; padding:22px 10px 7px; text-align:left; font-size:12.5px; font-weight:500; background:linear-gradient(transparent,#000c); } .visit i { position:absolute; left:8px; top:8px; padding:1px 9px; border-radius:999px; background:#14161bd9; font-size:12px; font-style:normal; font-weight:700; } .visit.new i { background:#8a4b08; } .visit i.alarm,.visit.suspicious i { background:#c9353b; } .visit.ok i { background:#237a4b; }
    @media(max-width:480px) { .card { padding:16px; } .seg { width:100%; } .seg button { flex:1; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-watch": FamilyHomeWatch } }
