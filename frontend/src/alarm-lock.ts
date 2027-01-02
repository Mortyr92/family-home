import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import { AlarmLink, alarmIcon, lookOf, modeOf, needsCode, type AlarmHass, type Look, type Mode } from "./alarm";
import { controlStyles } from "./controls";
import { readOnAlarm } from "./device";
import { padStyles } from "./pad-styles";
import { paletteStyles } from "./palette-styles";
import { paletteLook, readLook } from "./look";
import { houseStyles } from "./styles";
import { toJudge, type Sighting } from "./watch";

const LOCKED = "family-home-locked";
/** Fully Kiosk Browser, when its JavaScript interface is switched on. */
type Fully = { stopScreensaver?(): void; bind?(event: string, code: string): void };
const fully = () => (window as { fully?: Fully }).fully;

/** Whether the screen is locked. As long as the alarm cannot be reached, it stays as it was: a restart does not open it. */
export function locks(setting: { action: string; modes?: Mode[] }, found: AlarmLink["found"], look: Look, mode: Mode | undefined, was: boolean) {
  if (setting.action !== "lock" || found === "no") return false;
  if (found !== "yes" || look === "gone") return was;
  if (look === "off") return false;
  // A smoke alarm while the alarm was off has no mode, and is no reason to lock.
  if (!mode) return look === "on" || was;
  return !setting.modes || setting.modes.includes(mode);
}

/** The whole screen: only the code. */
@customElement("family-home-lock")
export class FamilyHomeLock extends LitElement {
  @state() private code = "";
  @state() private now = Date.now();
  @state() private shut = localStorage.getItem(LOCKED) === "1";
  private link = new AlarmLink(() => this.requestUpdate()); private hass?: AlarmHass & { language?: string; themes?: { darkMode?: boolean } }; private timer = 0; private awake = 0; private seen = "";

  private s(en: string, nl: string) { return (this.hass?.language || document.documentElement.lang || navigator.language).startsWith("nl") ? nl : en; }
  connectedCallback() {
    super.connectedCallback(); this.timer = window.setInterval(() => this.tick(), 400); window.addEventListener("keydown", this.key, true);
    (window as { familyHomeAwake?: () => void }).familyHomeAwake = () => { if (this.shut) fully()?.stopScreensaver?.(); };
    try { fully()?.bind?.("onScreensaverStart", "window.familyHomeAwake&&window.familyHomeAwake()"); } catch { /* Then its own screensaver stays as it is. */ }
    this.tick();
  }
  disconnectedCallback() { clearInterval(this.timer); window.removeEventListener("keydown", this.key, true); this.link.stop(); super.disconnectedCallback(); }

  private tick() {
    this.now = Date.now(); const setting = readOnAlarm(); if (setting.action !== "lock") { localStorage.removeItem(LOCKED); this.remove(); return; }
    const hass = (document.querySelector("home-assistant") as { hass?: AlarmHass } | null)?.hass; if (hass) { this.hass = hass; this.link.update(hass); }
    const alarm = this.link.state, shut = locks(setting, this.link.found, lookOf(alarm), (modeOf(alarm?.state) || modeOf(alarm?.attributes.arm_mode))?.id, this.shut);
    if (shut !== this.shut) { this.shut = shut; this.code = ""; if (shut) localStorage.setItem(LOCKED, "1"); else localStorage.removeItem(LOCKED); if (shut) fully()?.stopScreensaver?.(); else if (alarm?.state === "disarmed") void this.photos(); }
    if (alarm && alarm.state !== this.seen) { this.seen = alarm.state; this.code = ""; if (shut && ["pending", "triggered"].includes(alarm.state)) fully()?.stopScreensaver?.(); }
    if (shut) this.keep();
  }
  /** The cameras saw somebody: Family Home then asks who that was, also when this screen shows another page. */
  private async photos() {
    if (location.pathname.startsWith("/family-home")) return;
    try { const { sightings } = await this.hass!.callWS<{ sightings: Sighting[] }>({ type: "family_home/sightings" }); if (!toJudge(sightings).length) return; } catch { return; }
    history.pushState(null, "", "/family-home"); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }
  /** Stay on top, and let nothing think that nobody is here: a photo frame then does not start behind or over the lock. */
  private keep() {
    if (this.now - this.awake > 10000) { this.awake = this.now; window.dispatchEvent(new Event("touchmove")); }
    const dialog = this.renderRoot.querySelector("dialog"); if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    else if (document.elementFromPoint(innerWidth / 2, innerHeight / 2) !== this) { dialog.close(); dialog.showModal(); }
  }
  protected updated() { const dialog = this.renderRoot.querySelector("dialog"); if (dialog && !dialog.open) dialog.showModal(); }

  private key = (event: KeyboardEvent) => {
    if (!this.shut) return; const letters = this.link.state?.attributes.code_format === "text";
    // Shortcuts of Home Assistant do not work behind the lock.
    if (!letters || event.key === "Escape") { event.preventDefault(); } event.stopPropagation();
    if (letters) { if (event.key === "Enter") this.enter(); return; }
    this.link.refusal = undefined; if (/^\d$/.test(event.key)) this.code += event.key; else if (event.key === "Backspace") this.code = this.code.slice(0, -1); else if (event.key === "Enter") this.enter();
  };
  private enter() { if (this.link.busy || (!this.code && needsCode(this.link.state, "disarm"))) return; const code = this.code; this.code = ""; void this.link.disarm(code); }

  render() {
    if (!this.shut) return nothing;
    const alarm = this.link.state, look = lookOf(alarm), ready = this.link.found === "yes" && look !== "gone", why = this.link.refusal?.why, letters = alarm?.attributes.code_format === "text", coded = needsCode(alarm, "disarm"), left = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1000)) : undefined, ring = left !== undefined && this.link.total ? left / this.link.total : 0;
    const title = !ready ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : look === "alarm" ? this.s("Alarm!", "Alarm!") : alarm!.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : alarm!.state === "arming" ? this.s("Alarm is switching on", "Alarm wordt ingeschakeld") : this.s("Alarm is on", "Alarm staat aan");
    const text = !ready ? this.s("Wait a moment, this goes on by itself.", "Even wachten, dit gaat vanzelf verder.") : why === "code" ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : why ? this.s("No answer. The alarm is still on, try again.", "Geen antwoord. Het alarm staat nog aan, probeer het opnieuw.") : coded ? this.s("Enter your code", "Voer je code in") : "";
    const colors = paletteLook(readLook().palette, readLook().theme, !!this.hass?.themes?.darkMode), press = (digit: string) => () => { this.link.refusal = undefined; this.code += digit; };
    return html`<dialog aria-label=${title} @cancel=${(e: Event) => e.preventDefault()}><div class=${`app look-${look}`} data-skin=${colors.skin || nothing} data-theme=${colors.look}><div class=${`ask ${why === "code" ? "wrong" : ""}`}>
      <div class="shield">${left !== undefined && ready ? html`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle>${svg`<circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${ring} 1`}></circle>`}</svg><b role="timer">${left}</b>` : html`<ha-icon icon=${alarmIcon(alarm)}></ha-icon>`}</div>
      <h1>${title}</h1><p role=${why ? "alert" : "status"}>${text}</p>
      ${!ready ? nothing : !coded ? html`<button class="primary wide" ?disabled=${this.link.busy} @click=${() => this.enter()}>${this.s("Switch off", "Uitschakelen")}</button>`
        : letters ? html`<input class="code" type="password" autocomplete="off" aria-label=${this.s("Code", "Code")} .value=${this.code} @input=${(e: Event) => { this.link.refusal = undefined; this.code = (e.target as HTMLInputElement).value; }}><button class="primary wide" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>`
        : html`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (_, i) => html`<i class=${i < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(digit => html`<button @click=${press(digit)}>${digit}</button>`)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button><button @click=${press("0")}>0</button><button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
    </div></div></dialog>`;
  }
  static styles = [houseStyles, paletteStyles, controlStyles, padStyles, css`
    :host { min-height:0; }
    dialog { position:fixed; inset:0; box-sizing:border-box; width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; margin:0; padding:0; border:0; overflow:auto; background:#000; } dialog:focus { outline:0; }
    .app { display:grid; place-items:center; box-sizing:border-box; width:100%; min-height:100%; height:auto; margin:0; padding:20px; color:var(--text); }
    .ask { margin:auto; } h1 { margin:0; font-size:26px; text-align:center; } .ask p { min-height:1.5em; margin:0; text-align:center; } .wide { min-width:240px; min-height:62px; font-size:18px; }
    .pad { grid-template-columns:repeat(3,min(96px,26vw)); gap:12px; } .pad button { min-height:min(76px,11vh); font-size:26px; user-select:none; touch-action:manipulation; } .app { --c:var(--muted); } .look-on { --c:var(--green); } .look-busy { --c:#e0932f; } .app.look-alarm { --c:#e5484d; background:color-mix(in srgb,#e5484d 26%,var(--bg)); }
    @media(max-height:640px) and (min-width:700px) { .ask { grid-template-columns:auto auto; column-gap:60px; } .ask .shield { grid-row:1/3; align-self:end; } .ask h1 { grid-column:1; } .ask p { grid-column:1; align-self:start; } .ask .shield { grid-row:1; } .dots { grid-column:2; grid-row:1; align-self:end; } .pad { grid-column:2; grid-row:2/5; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-lock": FamilyHomeLock } }
export function startLock() { if (!document.querySelector("family-home-lock")) document.body.append(document.createElement("family-home-lock")); }
