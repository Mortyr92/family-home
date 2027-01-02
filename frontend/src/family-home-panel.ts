import { LitElement, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { canKiosk, Kiosk, readKiosk, saveKiosk, type KioskHass } from "./kiosk";
import { type Look, menus, paletteLook, palettes, readLook, saveLook, themeModes, watchLook, type LookDefaults } from "./look";
import { paletteStyles } from "./palette-styles";
import { houseStyles } from "./styles";
import { isEmpty, readHouse, type House } from "./house";
import type { States } from "./devices";
import type { SaveResult } from "./house-builder";
import { AlarmLink, alarmIcon, lookOf, modesOf, type AlarmSettings, type Mode } from "./alarm";
import { nameOf } from "./devices";
import { seenNow, toJudge, type Sighting, type Verdict } from "./watch";
import "./review";
import type { Registry } from "./rooms";
import "./alarm-page";
import "./energy-page";
import "./devices-page";
import "./photo-frame";
import "./lock";
import { defineBar } from "./family-bar";
import { barChips, familyNews, homeNews } from "./family-news";
import { babycamOf, babycamOpen, babycamPage, defineBabycam, openBabycam, resumeBabycam, watchBabycam, type BabycamSetting } from "./babycam";
import { bellSeconds, cameraFor, defineDoorbell, findBells, readBell, saveBell, showBell, type BellChoice } from "./doorbell";

const BABYCAM = "family-home-babycam";
defineBar("family-home-bar"); defineDoorbell("family-home-doorbell"); defineBabycam(BABYCAM);
import { DEVICE_KEY, frameMinutes, frameOn, type FrameSettings } from "./photos";
import { readOnAlarm, saveOnAlarm, type OnAlarm } from "./device";

type Hass = Registry & {
  user?: { id?: string; name?: string; is_admin?: boolean };
  states: States;
  language?: string;
  locale?: { language?: string; time_format?: string };
  themes?: { darkMode?: boolean };
  panels?: Record<string, unknown>;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown>;
  connection?: { subscribeMessage(callback: (message: any) => void, message: Record<string, unknown>): Promise<() => void> };
};

const FAMILY = "family-organizer";
type Named = { id: string; icon: string; en: string; nl: string };
// The pages of Family Home. A new page gets a line here and a case in `renderPage`.
const pages: Named[] = [
  { id: "house", icon: "mdi:home-outline", en: "House", nl: "Huis" },
  { id: "alarm", icon: "mdi:shield-home-outline", en: "Alarm", nl: "Alarm" },
  { id: "energy", icon: "mdi:lightning-bolt", en: "Energy", nl: "Energie" },
  { id: "devices", icon: "mdi:devices", en: "Devices", nl: "Apparaten" },
  { id: "settings", icon: "mdi:cog", en: "Settings", nl: "Instellingen" },
];
/** Only there after an administrator opened them in the settings. */
const adminPages: Named[] = [
  { id: "build", icon: "mdi:home-edit-outline", en: "Build house", nl: "Huis bouwen" },
  { id: "menu", icon: "mdi:format-list-bulleted", en: "Edit menu", nl: "Menu aanpassen" },
];
/** What the administrator changed about the menu: the order, other names and icons, hidden pages and links of their own. */
type MenuEntry = { id: string; name?: string; icon?: string; hidden?: boolean; path?: string };
type Entry = { id: string; name: string; icon: string; path?: string; hidden: boolean };
/** Every page is in the menu, also one that is newer than the saved menu; the settings can never be hidden. */
export function menuEntries(saved: MenuEntry[], nl: boolean): Entry[] {
  const known = saved.filter(entry => entry.path || pages.some(page => page.id === entry.id)), all = [...known] as MenuEntry[];
  // A page that is newer than the saved menu comes after the page it follows here.
  pages.forEach((page, i) => { if (!all.some(entry => entry.id === page.id)) all.splice(i ? all.findIndex(entry => entry.id === pages[i - 1].id) + 1 : 0, 0, { id: page.id }); });
  return all.map(entry => { const page = pages.find(p => p.id === entry.id); return { id: entry.id, name: entry.name || (page ? nl ? page.nl : page.en : entry.path!), icon: entry.icon || page?.icon || "mdi:link-variant", path: page ? undefined : entry.path, hidden: !!entry.hidden && entry.id !== "settings" }; });
}

/** Open another page of Home Assistant without loading everything again. */
function openPath(path: string) {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

@customElement("family-home-panel")
export class FamilyHomePanel extends LitElement {
  @state() private look: Look = readLook();
  private kiosk = new Kiosk(this, () => this._hass as KioskHass | undefined);
  @state() private page = "";
  @state() private admin = false;
  @state() private house?: House;
  @state() private edited?: House;
  @state() private menu: MenuEntry[] = [];
  @state() private draft?: MenuEntry[];
  @state() private revision = 0;
  @state() private loaded = false;
  @state() private ready = false;
  @state() private problem = "";
  @state() private alarm: AlarmSettings = {};
  @state() private alarmTick = 0;
  @state() private onAlarm: OnAlarm = readOnAlarm();
  /** Who the cameras saw while the alarm was on. */
  @state() private sightings: Sighting[] = [];
  /** One visit that is looked at again. */
  @state() private visit = "";
  /** "Later" was pressed on this device; the next time that the alarm goes off or is switched off it is asked again. */
  @state() private later = false;
  private reading = 0;
  private link = new AlarmLink(() => this.alarmTick++);
  private unsubscribe?: () => void;
  @state() private now = new Date();
  private _hass?: Hass;
  private defaults: LookDefaults & FrameSettings = {};
  /** The photo frame is on the screen. */
  @state() private frame = false;
  /** The doorbell is on the screen. */
  @state() private bell = false;
  @state() private framePhotos = localStorage.getItem(DEVICE_KEY) || "";
  @state() private babycam: BabycamSetting = {};
  private stopBabycam?: () => void;
  private used = Date.now(); private asked = 0;
  private stopLook?: () => void;
  private clock?: number;

  set hass(value: Hass) {
    const first = !this._hass;
    this._hass = value;
    if (first) { this.kiosk.apply(); void this.loadDefaults(); void this.load(); if (this.isConnected) resumeBabycam(BABYCAM, value); }
    if (this.isConnected) this.link.update(value);
    if (this.link.state && !["disarmed", "unavailable", "unknown"].includes(this.link.state.state)) this.later = false;
    this.requestUpdate();
  }
  get hass() { return this._hass!; }
  /** A message on the phone opens the alarm page. */
  set route(value: { path?: string } | undefined) { if (value?.path !== "/alarm") return; this.page = "alarm"; history.replaceState(history.state, "", "/family-home"); }

  connectedCallback() {
    super.connectedCallback();
    this.syncLook();
    this.stopLook = watchLook(this.syncLook); this.kiosk.connect();
    this.stopBabycam = watchBabycam(this.babycamChanged); this.babycamChanged(); if (this._hass) resumeBabycam(BABYCAM, this._hass);
    this.now = new Date();
    this.clock = window.setInterval(() => { this.now = new Date(); this.checkIdle(); }, 5000);
    this.note(); for (const name of ["pointerdown", "keydown", "wheel", "touchmove"]) window.addEventListener(name, this.note, { passive: true });
    if (this._hass) { void this.loadDefaults(); void this.load(); this.link.update(this._hass); }
  }
  disconnectedCallback() {
    clearTimeout(this.reading); this.stopBabycam?.(); this.stopLook?.(); this.link.stop(); this.kiosk.disconnect();
    this.unsubscribe?.(); this.unsubscribe = undefined;
    this.admin = false; this.draft = undefined; if (adminPages.some(page => page.id === this.page)) this.page = "";
    window.clearInterval(this.clock); this.frame = false; for (const name of ["pointerdown", "keydown", "wheel", "touchmove"]) window.removeEventListener(name, this.note);
    super.disconnectedCallback();
  }

  /** The house and the menu, and from then on every change that is saved on another device. */
  private async load() {
    try {
      const data = await this._hass!.callWS<{ house?: unknown; menu: MenuEntry[]; alarm?: AlarmSettings; babycam?: BabycamSetting; revision: number }>({ type: "family_home/get" });
      const house = readHouse(data.house); if (JSON.stringify(house) !== JSON.stringify(this.house)) this.house = house;
      this.menu = data.menu || []; this.alarm = data.alarm || {}; this.babycam = data.babycam || {}; this.revision = data.revision; this.problem = "";
    } catch { this.problem = this.s("The house could not be loaded. Family Home may still be starting.", "Het huis kon niet worden geladen. Family Home start misschien nog op."); }
    this.loaded = true; void this.loadSightings();
    if (!this.unsubscribe && this.isConnected && this._hass?.connection) { this.unsubscribe = () => {}; try { const stop = await this._hass.connection.subscribeMessage(message => { if (message?.sightings) { clearTimeout(this.reading); this.reading = window.setTimeout(() => void this.loadSightings(), 300); } else void this.load(); }, { type: "family_home/subscribe" }); if (this.isConnected) this.unsubscribe = stop; else stop(); } catch { this.unsubscribe = undefined; } }
  }
  private async loadSightings() { try { this.sightings = (await this._hass!.callWS<{ sightings: Sighting[] }>({ type: "family_home/sightings" })).sightings; } catch { /* Then what was there stays. */ } }
  private judge = async (ids: string[], verdict: Verdict) => { try { await this._hass!.callWS({ type: "family_home/sighting_judge", ids, verdict }); this.sightings = this.sightings.map(item => ids.includes(item.id) ? { ...item, verdict } : item); return true; } catch { return false; } };
  private removeVisits = async (ids: string[]) => { try { await this._hass!.callWS({ type: "family_home/sighting_delete", ids }); this.sightings = this.sightings.filter(item => !ids.includes(item.id)); return true; } catch { return false; } };
  /** As soon as the alarm is off: the photos of who was there. Not in the middle of something else. */
  private review() {
    const alarm = this.link.found === "yes" ? this.link.state?.state : undefined, twelve = this._hass?.locale?.time_format === "12";
    if (this.frame || this.bell || babycamOpen()) return nothing;
    const again = this.visit ? this.sightings.filter(item => item.id === this.visit) : [], list = again.length ? again : alarm === "disarmed" && !this.later && !adminPages.some(page => page.id === this.current) ? toJudge(this.sightings) : [];
    return list.length ? html`<family-home-review .list=${list} ?again=${!!again.length} ?admin=${this.isAdmin} ?twelve=${twelve} .language=${this.language} .judge=${this.judge} .erase=${this.removeVisits} @close=${() => { if (this.visit) this.visit = ""; else this.later = true; }}></family-home-review>` : nothing;
  }
  /** The 3D part is large, so it is only fetched when it is needed. */
  private need(part: "view" | "build") {
    const name = part === "view" ? "family-home-view" : "family-home-builder"; if (customElements.get(name)) return true;
    (part === "view" ? import("./house-view") : import("./house-builder")).then(() => this.requestUpdate(), () => { this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina."); });
    return false;
  }
  private get isAdmin() { return !!this._hass?.user?.is_admin; }
  private get entries() { return menuEntries(this.menu, this.language.startsWith("nl")); }
  private get current() { return this.page || this.entries.find(entry => !entry.hidden && !entry.path)?.id || "settings"; }
  private async go(id: string) {
    if (id === "build") { this.ready = false; this.page = id; try { const data = await this._hass!.callWS<{ house?: unknown; revision: number }>({ type: "family_home/get", edit: true }); this.edited = readHouse(data.house); this.revision = data.revision; this.ready = true; } catch { this.problem = this.s("The house could not be loaded.", "Het huis kon niet worden geladen."); } return; }
    if (id === "menu") this.draft = this.entries.map(({ id, path, hidden }) => { const own = this.menu.find(entry => entry.id === id); return { id, name: own?.name || "", icon: own?.icon || "", hidden, ...(path ? { path } : {}) }; });
    this.page = id;
  }
  private saveHouse = async (house: House, revision?: number): Promise<SaveResult> => {
    try { const result = await this._hass!.callWS<{ revision: number }>({ type: "family_home/save_house", house, ...(revision === undefined ? {} : { revision }) }); this.edited = JSON.parse(JSON.stringify(house)); this.revision = result.revision; return result; }
    catch (error) { const code = (error as { code?: string })?.code; if (code === "changed") { const data = await this._hass!.callWS<{ house?: unknown; revision: number }>({ type: "family_home/get", edit: true }); this.edited = readHouse(data.house); this.revision = data.revision; return { error: "changed" }; } console.warn("Family Home:", error); return { error: "failed" }; }
  };
  private saveAlarm = async (alarm: AlarmSettings) => { try { await this._hass!.callWS({ type: "family_home/save_alarm", alarm }); this.alarm = alarm; return true; } catch { return false; } };
  private async saveBabycam(babycam: BabycamSetting) { const before = this.babycam; this.babycam = babycam; try { await this._hass!.callWS({ type: "family_home/save_babycam", babycam }); this.problem = ""; } catch { this.babycam = before; this.problem = this.s("The baby cam could not be saved.", "De babycam kon niet worden opgeslagen."); } }
  /** It starts or stops: this page becomes small or normal again, and the photo frame goes away. */
  private babycamChanged = () => { this.toggleAttribute("babycam", babycamOpen()); if (babycamOpen()) this.closeFrame(); this.requestUpdate(); };
  private openBabycam = () => { const camera = babycamOf(this.babycam); if (camera && this._hass) openBabycam(BABYCAM, this._hass, { camera, language: this.language }); };
  private closeAdmin() { this.admin = false; this.draft = undefined; if (adminPages.some(page => page.id === this.page)) this.page = "settings"; }
  private syncLook = () => { this.look = readLook(this.defaults); };
  private get hasFamily() { return !!this._hass?.panels?.[FAMILY]; }
  /** A device without a choice of its own starts with the look the household set in Family Organizer. */
  private async loadDefaults() {
    if (!this.hasFamily) return;
    try {
      this.asked = Date.now(); this.defaults = await this._hass!.callWS<LookDefaults & FrameSettings>({ type: "family_organizer/list", resource: "settings" });
      this.syncLook(); this.requestUpdate();
    } catch { /* No access, or Family Organizer is starting: the choice on this device is enough. */ }
  }

  // The photo frame, with the users, the folder and the minutes that are chosen in Family Organizer.
  private note = () => { this.used = Date.now(); };
  private get frameOn() { return this.hasFamily && frameOn(this.framePhotos, this.defaults.photo_frame_users, String(this._hass?.user?.id || "")); }
  private checkIdle() {
    const alarm = this.link.found === "yes" ? this.link.state?.state : undefined, idle = Date.now() - this.used;
    // Whoever walks in has to see the keys of the alarm.
    if (alarm && ["pending", "triggered"].includes(alarm)) { this.closeFrame(); return; }
    if (this.frame || babycamOpen() || this.current === "build" || this.current === "menu") return;
    // What was changed in the meantime on another device counts too.
    if (this.hasFamily && idle > 30000 && Date.now() - this.asked > 300000) void this.loadDefaults();
    if (this.frameOn && idle >= frameMinutes(this.defaults, Number(localStorage.getItem("family-organizer-idle-minutes")) || 0) * 60000) { this.page = ""; this.frame = true; }
  }
  private closeFrame = () => { if (this.frame) { this.frame = false; this.note(); } };
  private setFrame(value: string) { this.framePhotos = value; this.note(); if (value) localStorage.setItem(DEVICE_KEY, value); else localStorage.removeItem(DEVICE_KEY); }
  private frameChoice() {
    if (!this.hasFamily) return nothing;
    const follows = (this.defaults.photo_frame_users || []).includes(String(this._hass?.user?.id || "")), title = this.s("Photo frame", "Fotolijst"), minutes = frameMinutes(this.defaults, Number(localStorage.getItem("family-organizer-idle-minutes")) || 0);
    const choices = [["", "mdi:account", follows ? this.s("As the user (on)", "Als de gebruiker (aan)") : this.s("As the user (off)", "Als de gebruiker (uit)")], ["true", "mdi:image-frame", this.s("On", "Aan")], ["false", "mdi:image-off-outline", this.s("Off", "Uit")]];
    return html`<section class="surface"><h2>${this.icon("mdi:image-frame", "amber")}${title}</h2><p class="muted">${this.s(`Shows photos, the time and the agenda after ${minutes} min without touching the screen. The choice for this device also counts in Family Organizer.`, `Toont foto’s, de tijd en de agenda als het scherm ${minutes} min niet is aangeraakt. De keuze voor dit apparaat geldt ook in Family Organizer.`)}</p>
      <div class="options" style="margin-top:12px" role="group" aria-label=${title}>${choices.map(([value, icon, name]) => html`<button type="button" class=${this.framePhotos === value ? "active" : ""} aria-pressed=${this.framePhotos === value} @click=${() => this.setFrame(value)}><ha-icon icon=${icon} aria-hidden="true"></ha-icon>${name}</button>`)}</div>
      <p class="muted under">${this.defaults.photo_folder ? this.s(`Photo folder: ${this.defaults.photo_folder_name || ""}. `, `Fotomap: ${this.defaults.photo_folder_name || ""}. `) : this.s("No photo folder yet: only the time and the agenda are shown. ", "Nog geen fotomap: alleen de tijd en de agenda komen in beeld. ")}${this.s("Users, folder and minutes are in the settings of Family Organizer.", "Gebruikers, map en minuten staan in de instellingen van Family Organizer.")}</p>
      <div class="row"><button type="button" ?disabled=${babycamOpen()} @click=${() => { this.frame = true; }}><ha-icon icon="mdi:play"></ha-icon>${this.s("Show now", "Nu bekijken")}</button></div></section>`;
  }

  private get language() { return this._hass?.locale?.language || this._hass?.language || "en"; }
  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }

  private familyButton(className = "shell-button") {
    return this.hasFamily ? html`<button type="button" class=${className} style="--c:var(--pink)" @click=${() => openPath(`/${FAMILY}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : nothing;
  }
  private homeAssistantButton(className = "shell-button") {
    return html`<button type="button" class=${className} ?disabled=${babycamOpen()} aria-label=${this.kiosk.open ? this.s("Hide the menu of Home Assistant", "Menu van Home Assistant verbergen") : this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.kiosk.press()}><ha-icon icon=${this.kiosk.open ? "mdi:menu-open" : "mdi:menu"} aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
  }
  private pageButton(id: string, name: string, icon: string, path?: string) {
    const active = !path && this.current === id, alarm = id === "alarm" && this.link.found === "yes" ? this.link.state : undefined; if (alarm && icon === "mdi:shield-home-outline") icon = alarmIcon(alarm);
    return html`<button type="button" class=${`${active ? "active" : ""} ${alarm ? `alarm-${lookOf(alarm)}` : ""}`} aria-current=${active ? "page" : nothing} title=${name} @click=${() => path ? openPath(path) : void this.go(id)}><ha-icon icon=${icon} aria-hidden="true"></ha-icon><span>${name}</span></button>`;
  }
  private pageButtons() { return this.entries.filter(entry => !entry.hidden).map(entry => this.pageButton(entry.id, entry.name, entry.icon, entry.path)); }
  private adminButtons() { return this.admin ? adminPages.map(page => this.pageButton(page.id, this.s(page.en, page.nl), page.icon)) : nothing; }

  private sideMenu() {
    return html`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? html`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : nothing}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
  }
  private topMenu() {
    const hour = this.now.getHours(), name = this._hass?.user?.name?.split(/\s+/)[0];
    const greeting = hour < 12 ? this.s("Good morning", "Goedemorgen") : hour < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond");
    const twelve = this._hass?.locale?.time_format === "12";
    void greeting; void twelve;
    return html`<header class="top-header">${this.bar()}
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}<span class="tab-end">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</span></nav></header>`;
  }
  /** The bar at the top: the time, the agenda of Family Organizer, and the weather, doors and climate. */
  private bar() {
    const hass = this._hass; if (!hass) return nothing;
    const states = hass.states as States, s = (en: string, nl: string) => this.s(en, nl), rooms = this.house?.floors.flatMap(floor => floor.rooms) || [];
    const air = homeNews(this.house ? { floors: this.house.floors.map(floor => ({ rooms: floor.rooms, items: [] })) } : undefined, states, hass, s).filter(item => item.icon.startsWith("mdi:air") || item.icon.startsWith("mdi:water"));
    const { look } = paletteLook(this.look.palette, this.look.theme, hass.themes?.darkMode), dark = look === "dark";
    const inside = rooms.filter(room => !room.outdoor && room.sensor).map(room => room.sensor!);
    return html`<family-home-bar class="top-bar" ?babycam=${!!babycamOf(this.babycam)} ?dark=${dark} @babycam=${this.openBabycam} .hass=${hass} .language=${this.language} ?twelve=${hass.locale?.time_format === "12"} news-title="Family Organizer" .news=${this.hasFamily ? familyNews(states, s, this.language, hass.locale?.time_format === "12", `/${FAMILY}`) : []} .chips=${barChips(states, hass, s, inside, air)}></family-home-bar>`;
  }
  private bottomMenu(className: string) {
    return html`<nav class=${className} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
  }

  render() {
    const { skin, look } = paletteLook(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), menu = this.look.menu;
    return html`<div class="app" data-theme=${look} data-skin=${skin || nothing} data-menu=${menu}>
      ${menu === "top" ? this.topMenu() : menu === "bottom" ? nothing : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${menu === "top" ? nothing : this.bar()}${this.alarmBar()}${this.problem ? html`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : nothing}${this.renderPage()}</main>
      ${this.frame ? html`<family-home-photos .hass=${this._hass} .settings=${this.defaults} .language=${this.language} ?twelve=${this._hass?.locale?.time_format === "12"} @close=${this.closeFrame}></family-home-photos>` : nothing}
      <family-home-doorbell .hass=${this._hass} .language=${this.language} ?twelve=${this._hass?.locale?.time_format === "12"} @doorbell=${(e: CustomEvent<boolean>) => { this.bell = e.detail; }}></family-home-doorbell>
      ${this.review()}
      ${menu === "bottom" ? this.bottomMenu("floating-nav") : nothing}${menu === "top" ? nothing : this.bottomMenu("mobile-nav")}
    </div>`;
  }
  private renderPage() {
    switch (this.current) {
      case "house": return this.housePage();
      case "alarm": return html`<family-home-alarm .hass=${this._hass} .link=${this.link} .house=${this.house} .settings=${this.alarm} .sightings=${this.sightings} ?twelve=${this._hass?.locale?.time_format === "12"} @review=${(e: CustomEvent<string | undefined>) => { this.visit = e.detail || ""; if (!e.detail) this.later = false; }} .admin=${this.isAdmin} .language=${this.language} .save=${this.saveAlarm} .tick=${this.alarmTick}></family-home-alarm>`;
      case "energy": return html`<family-home-energy .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-energy>`;
      case "devices": return html`<family-home-devices .hass=${this._hass} .language=${this.language}></family-home-devices>`;
      case "build": return this.isAdmin && this.ready && this.need("build") ? html`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass!.states} .registry=${this._hass!} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
      case "menu": return this.menuPage();
      default: return this.settings();
    }
  }
  /** On every page: someone came in, or the alarm goes off. */
  private alarmBar() {
    const alarm = this.link.found === "yes" ? this.link.state : undefined; if (this.current === "alarm" || !alarm || !["pending", "triggered"].includes(alarm.state)) return nothing;
    const cause = Object.keys(alarm.attributes.open_sensors || {}).map(id => nameOf(this._hass!.states, id)).join(", ") || seenNow(this.sightings);
    return html`<div class="alarm-bar" role="alert"><ha-icon icon="mdi:alarm-light"></ha-icon><span><b>${alarm.state === "triggered" ? this.s("Alarm!", "Alarm!") : this.s("Switch off the alarm now", "Schakel nu het alarm uit")}</b>${cause ? ` ${cause}` : ""}</span><button type="button" @click=${() => void this.go("alarm")}>${this.s("Open alarm", "Naar het alarm")}</button></div>`;
  }
  private waiting() { return html`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`; }
  private housePage() {
    if (!this.loaded) return this.waiting();
    if (isEmpty(this.house)) return html`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? html`<button type="button" class="primary" @click=${() => { this.admin = true; void this.go("build"); }}>${this.s("Build the house", "Huis bouwen")}</button>` : nothing}</section></div>`;
    return this.need("view") ? html`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language} .still=${this.frame || this.bell}></family-home-view>` : this.waiting();
  }
  private menuPage() {
    const draft = this.draft || [], nl = this.language.startsWith("nl"), set = (index: number, change: Partial<MenuEntry>) => this.draft = draft.map((entry, i) => i === index ? { ...entry, ...change } : entry), move = (index: number, by: number) => { const list = [...draft], [entry] = list.splice(index, 1); list.splice(index + by, 0, entry); this.draft = list; };
    const text = (e: Event) => (e.target as HTMLInputElement).value.trim(), wrong = draft.some(entry => entry.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(entry.icon) || entry.path !== undefined && !/^\/(?!\/)[^\s\\]*$/.test(entry.path));
    return html`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${draft.map((entry, i) => { const page = pages.find(p => p.id === entry.id), name = page ? nl ? page.nl : page.en : this.s("Link", "Snelkoppeling"); return html`<li class=${entry.hidden ? "off" : ""}><ha-icon icon=${entry.icon || page?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${entry.name || ""} placeholder=${name} @input=${(e: Event) => set(i, { name: text(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${entry.icon || ""} placeholder=${page?.icon || "mdi:link-variant"} @input=${(e: Event) => set(i, { icon: text(e) })}></label>
          ${page ? nothing : html`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${entry.path || ""} placeholder="/energy" @input=${(e: Event) => set(i, { path: text(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!i} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => move(i, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${i === draft.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => move(i, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${page ? html`<button type="button" ?disabled=${page.id === "settings"} aria-pressed=${!entry.hidden} title=${entry.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${entry.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => set(i, { hidden: !entry.hidden })}><ha-icon icon=${entry.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : html`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = draft.filter((_, k) => k !== i)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`; })}</ul>
      ${wrong ? html`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : nothing}
      <div class="row"><button type="button" @click=${() => this.draft = [...draft, { id: `link-${Math.random().toString(36).slice(2, 9)}`, name: "", icon: "", path: "" }]}><ha-icon icon="mdi:link-variant-plus"></ha-icon>${this.s("Add a link", "Snelkoppeling toevoegen")}</button><button type="button" class="primary" ?disabled=${wrong} @click=${() => void this.saveMenu()}>${this.s("Save", "Opslaan")}</button></div></section>`;
  }
  private async saveMenu() {
    const menu = this.draft!.map(({ id, name, icon, hidden, path }) => ({ id, ...(name ? { name } : {}), ...(icon ? { icon } : {}), ...(hidden ? { hidden } : {}), ...(path ? { path } : {}) }));
    try { await this._hass!.callWS({ type: "family_home/save_menu", menu }); this.menu = menu; this.problem = ""; this.page = "settings"; } catch { this.problem = this.s("The menu could not be saved.", "Het menu kon niet worden opgeslagen."); }
  }

  private icon(icon: string, color: string) {
    return html`<span class="title-icon" style=${`--c:var(--${color})`}><ha-icon icon=${icon} aria-hidden="true"></ha-icon></span>`;
  }
  private choice(title: string, key: "theme" | "menu", choices: readonly { id: string; icon: string; en: string; nl: string }[]) {
    return html`<h3>${title}</h3><div class="options" role="group" aria-label=${title}>${choices.map(item => html`<button type="button" class=${this.look[key] === item.id ? "active" : ""} aria-pressed=${this.look[key] === item.id} @click=${() => saveLook({ [key]: item.id })}><span class="option-icon" aria-hidden="true">${item.icon}</span>${this.s(item.en, item.nl)}</button>`)}</div>`;
  }
  /** What this device does when the alarm is on; every tablet and phone has its own choice. */
  private alarmChoice() {
    const value = this.onAlarm, save = (change: Partial<OnAlarm>) => { const next = { ...value, ...change }; if (!next.modes) delete next.modes; saveOnAlarm(next); this.onAlarm = next; }, alarm = this.link.found === "yes" ? this.link.state : undefined, all = modesOf(alarm), title = this.s("When the alarm is on", "Als het alarm aan staat");
    const option = (action: OnAlarm["action"], icon: string, label: string) => html`<button type="button" class=${value.action === action ? "active" : ""} aria-pressed=${value.action === action} @click=${() => save({ action })}><ha-icon icon=${icon}></ha-icon>${label}</button>`, on = (mode: Mode) => !value.modes || value.modes.includes(mode);
    return html`<section class="surface"><h2>${this.icon("mdi:tablet-dashboard", "green")}${title}</h2><p class="muted">${this.s("Only for this device.", "Alleen voor dit apparaat.")}</p><div class="options on-alarm" role="group" aria-label=${title}>${option("nothing", "mdi:tablet", this.s("Nothing changes", "Niets veranderen"))}${option("lock", "mdi:tablet-dashboard", this.s("Only show the code", "Alleen de pincode tonen"))}</div>
      ${value.action === "lock" ? html`<p class="muted">${this.s("As soon as the alarm is switched on, this screen only shows the keys for the code, on every page of Home Assistant and without the photo frame, until the alarm is off.", "Zodra het alarm wordt ingeschakeld, toont dit scherm alleen het toetsenblok, op elke pagina van Home Assistant en zonder fotolijst, tot het alarm weer uit is.")}</p>
        ${all.length > 1 ? html`<h3>${this.s("With", "Bij")}</h3><div class="options" role="group" aria-label=${this.s("With", "Bij")}>${all.map(mode => html`<button type="button" class=${on(mode.id) ? "active" : ""} aria-pressed=${on(mode.id)} @click=${() => { const modes = all.map(({ id }) => id).filter(id => id === mode.id ? !on(id) : on(id)); if (modes.length) save({ modes: modes.length === all.length ? undefined : modes }); }}><ha-icon icon=${mode.icon}></ha-icon>${this.s(mode.en, mode.nl)}</button>`)}</div>` : nothing}
        ${alarm && !alarm.attributes.code_format ? html`<p class="warn" role="status"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${this.s("Alarmo does not ask for a code to switch off yet, so anyone can unlock this screen. Set a code in Alarmo.", "Alarmo vraagt nog geen pincode om uit te schakelen, dus iedereen kan dit scherm openen. Stel in Alarmo een pincode in.")}</span></p>` : nothing}
        ${this.link.found === "no" ? html`<p class="muted">${this.s("Alarmo is not installed yet. This works as soon as it is.", "Alarmo is nog niet geïnstalleerd. Dit werkt zodra het er is.")}</p>` : nothing}` : nothing}</section>`;
  }
  /** Only these two programs on the screen, without the menu of Home Assistant. */
  private kioskChoice() {
    const title = this.s("Kiosk mode", "Kiosk mode"), on = readKiosk(), can = canKiosk(this._hass as KioskHass | undefined);
    return html`<h3>${title}</h3><div class="options" role="group" aria-label=${title}>${[false, true].map(value => html`<button type="button" class=${on === value ? "active" : ""} aria-pressed=${on === value} ?disabled=${!can} @click=${() => saveKiosk(value)}><ha-icon icon=${value ? "mdi:fullscreen" : "mdi:dock-left"}></ha-icon>${value ? this.s("On", "Aan") : this.s("Off", "Uit")}</button>`)}</div>
      <p class="muted under">${can ? this.s("The menu of Home Assistant disappears on this device. The button Home Assistant brings it back, and after a minute without touching the screen it goes away again.", "Het menu van Home Assistant verdwijnt op dit apparaat. Met de knop Home Assistant haal je het terug, en na een minuut niets doen verdwijnt het weer.") : this.s("This needs Home Assistant 2026.1 or newer.", "Hiervoor is Home Assistant 2026.1 of nieuwer nodig.")}</p>`;
  }
  /** The camera of the doorbell on the whole screen when somebody rings; every tablet and phone has its own choice. */
  private bellChoice() {
    const states = this._hass?.states || {}, bells = findBells(states, this._hass), value = readBell(), own = cameraFor(bells[0], states, this._hass), title = this.s("When somebody rings", "Als er wordt aangebeld"), save = (change: Partial<BellChoice>) => { saveBell(change); this.requestUpdate(); };
    const cameras = Object.keys(states).filter(id => id.startsWith("camera.")).sort((a, b) => nameOf(states, a).localeCompare(nameOf(states, b)));
    return html`<section class="surface"><h2>${this.icon("mdi:doorbell-video", "blue")}${title}</h2><p class="muted">${this.s("The camera of the doorbell fills the screen, on every page of Family Home and Family Organizer. Only for this device.", "De camera van de deurbel komt groot in beeld, op elke pagina van Family Home en Family Organizer. Alleen voor dit apparaat.")}</p>
      <div class="options" style="margin-top:12px" role="group" aria-label=${title}>${[true, false].map(on => html`<button type="button" class=${value.on === on ? "active" : ""} aria-pressed=${value.on === on} @click=${() => save({ on })}><ha-icon icon=${on ? "mdi:doorbell-video" : "mdi:bell-off-outline"}></ha-icon>${on ? this.s("Show the camera", "Camera tonen") : this.s("Nothing", "Niets doen")}</button>`)}</div>
      ${value.on ? html`<div class="bell-fields"><label>${this.s("Camera", "Camera")}<select @change=${(e: Event) => save({ camera: (e.target as HTMLSelectElement).value })}><option value="" ?selected=${!value.camera}>${this.s("Automatic", "Automatisch")}${own ? ` (${nameOf(states, own)})` : ""}</option>${cameras.map(id => html`<option value=${id} ?selected=${value.camera === id}>${nameOf(states, id)}</option>`)}</select></label>
        <label>${this.s("Closes after", "Sluit na")}<select @change=${(e: Event) => save({ seconds: Number((e.target as HTMLSelectElement).value) })}>${bellSeconds.map(seconds => html`<option value=${seconds} ?selected=${value.seconds === seconds}>${seconds < 60 ? `${seconds} s` : `${seconds / 60} min`}</option>`)}</select></label></div>` : nothing}
      ${bells.length ? nothing : html`<p class="muted under">${this.s("No doorbell was found in Home Assistant.", "Er is geen deurbel gevonden in Home Assistant.")}</p>`}
      <div class="row"><button type="button" @click=${showBell}><ha-icon icon="mdi:play"></ha-icon>${this.s("Show now", "Nu bekijken")}</button></div></section>`;
  }
  /** The baby cam, for all devices: whether it is there, and which camera it is. */
  private babycamChoice() {
    const states = this._hass!.states, hass = this._hass!, value = this.babycam, title = this.s("Baby cam", "Babycam");
    // Only cameras that can show live video, each with the room it is in.
    const cameras = Object.keys(states).filter(id => id.startsWith("camera.") && (Number(states[id]!.attributes.supported_features) & 2 || id === value.camera)), label = (id: string) => { const entity = hass.entities?.[id], area = hass.areas?.[entity?.area_id || hass.devices?.[entity?.device_id || ""]?.area_id || ""]?.name, name = nameOf(states, id); return area && area.toLowerCase() !== name.toLowerCase() ? `${area} · ${name}` : name; };
    return html`<section class="surface"><h2>${this.icon("mdi:baby-face-outline", "pink")}${title}</h2><p class="muted">${this.s("Puts a button BABYcam at the top right, in Family Home and Family Organizer, on all devices. It opens the live picture with sound, and warns when the stream stops.", "Zet rechtsbovenin een knop BABYcam, in Family Home en Family Organizer, op alle apparaten. Die opent het live beeld met geluid, en waarschuwt als de stream stopt.")}</p>
      <label class="tick"><input type="checkbox" .checked=${!!value.on} @change=${(e: Event) => void this.saveBabycam({ ...value, on: (e.target as HTMLInputElement).checked })}>${this.s("Use a baby cam", "Babycam gebruiken")}</label>
      ${value.on ? html`<div class="bell-fields"><label>${this.s("Camera", "Camera")}<select @change=${(e: Event) => void this.saveBabycam({ ...value, camera: (e.target as HTMLSelectElement).value })}><option value="" ?selected=${!value.camera}>${this.s("Choose a camera", "Kies een camera")}</option>${cameras.sort((a, b) => label(a).localeCompare(label(b))).map(id => html`<option value=${id} ?selected=${value.camera === id}>${label(id)}</option>`)}</select></label></div>
        <div class="row"><button type="button" ?disabled=${!value.camera || babycamOpen()} @click=${this.openBabycam}><ha-icon icon="mdi:play"></ha-icon>${this.s("Open now", "Nu openen")}</button></div>` : nothing}</section>`;
  }
  private settings() {
    const colors = this.s("Color theme", "Kleurthema");
    return html`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.look.palette === "homeassistant" ? html`<p class="muted">${this.s("Light or dark follows your theme in Home Assistant.", "Licht of donker volgt je thema in Home Assistant.")}</p>` : this.choice(this.s("Light or dark", "Licht of donker"), "theme", themeModes)}
          <h3>${colors}</h3><div class="options palettes" role="group" aria-label=${colors}>${palettes.map(item => html`<button type="button" class=${this.look.palette === item.id ? "active" : ""} aria-pressed=${this.look.palette === item.id} @click=${() => saveLook({ palette: item.id })}><span class="palette-colors" aria-hidden="true">${item.colors.map(color => html`<i style=${`background:${color}`}></i>`)}</span>${this.s(item.en, item.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", menus)}
          ${this.kioskChoice()}
        </section>
        <div class="column">${this.isAdmin ? this.babycamChoice() : nothing}${this.alarmChoice()}${this.bellChoice()}${this.frameChoice()}${this.isAdmin ? html`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? html`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : html`<button type="button" class="primary" @click=${() => this.admin = true}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : nothing}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily
            ? html`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme, the place of the menu and kiosk mode are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema, de plek van het menu en kiosk mode zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => openPath(`/${FAMILY}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>`
            : html`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
  }

  static styles = [houseStyles, paletteStyles, babycamPage];
}

declare global { interface HTMLElementTagNameMap { "family-home-panel": FamilyHomePanel } }
