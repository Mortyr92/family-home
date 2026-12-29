import { LitElement, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { type Look, menus, paletteLook, palettes, readLook, saveLook, themeModes, watchLook, type LookDefaults } from "./look";
import { paletteStyles } from "./palette-styles";
import { houseStyles } from "./styles";

type Hass = {
  user?: { name?: string };
  language?: string;
  locale?: { language?: string; time_format?: string };
  themes?: { darkMode?: boolean };
  panels?: Record<string, unknown>;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
};

const FAMILY = "family-organizer";
// The pages of Family House. A new page gets a line here and a case in `renderPage`.
const pages = [
  { id: "settings", icon: "mdi:cog", en: "Settings", nl: "Instellingen" },
] as const;
type PageId = typeof pages[number]["id"];

/** Open another page of Home Assistant without loading everything again. */
function openPath(path: string) {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

@customElement("family-house-panel")
export class FamilyHousePanel extends LitElement {
  @state() private look: Look = readLook();
  @state() private page: PageId = "settings";
  @state() private now = new Date();
  private _hass?: Hass;
  private defaults: LookDefaults = {};
  private stopLook?: () => void;
  private clock?: number;

  set hass(value: Hass) {
    const first = !this._hass;
    this._hass = value;
    if (first) void this.loadDefaults();
    this.requestUpdate();
  }
  get hass() { return this._hass!; }

  connectedCallback() {
    super.connectedCallback();
    this.syncLook();
    this.stopLook = watchLook(this.syncLook);
    this.now = new Date();
    this.clock = window.setInterval(() => this.now = new Date(), 5000);
    if (this._hass) void this.loadDefaults();
  }
  disconnectedCallback() {
    this.stopLook?.();
    window.clearInterval(this.clock);
    super.disconnectedCallback();
  }

  private syncLook = () => { this.look = readLook(this.defaults); };
  private get hasFamily() { return !!this._hass?.panels?.[FAMILY]; }
  /** A device without a choice of its own starts with the look the household set in Family Organizer. */
  private async loadDefaults() {
    if (!this.hasFamily) return;
    try {
      this.defaults = await this._hass!.callWS<LookDefaults>({ type: "family_organizer/list", resource: "settings" });
      this.syncLook();
    } catch { /* No access, or Family Organizer is starting: the choice on this device is enough. */ }
  }

  private get language() { return this._hass?.locale?.language || this._hass?.language || "en"; }
  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }

  private familyButton(className = "shell-button") {
    return this.hasFamily ? html`<button type="button" class=${className} style="--c:var(--pink)" @click=${() => openPath(`/${FAMILY}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : nothing;
  }
  private homeAssistantButton(className = "shell-button") {
    return html`<button type="button" class=${className} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true, detail: {} }))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
  }
  private pageButtons() {
    return pages.map(page => html`<button type="button" class=${this.page === page.id ? "active" : ""} aria-current=${this.page === page.id ? "page" : nothing} title=${this.s(page.en, page.nl)} @click=${() => this.page = page.id}><ha-icon icon=${page.icon} aria-hidden="true"></ha-icon><span>${this.s(page.en, page.nl)}</span></button>`);
  }

  private sideMenu() {
    return html`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>House</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
  }
  private topMenu() {
    const hour = this.now.getHours(), name = this._hass?.user?.name?.split(/\s+/)[0];
    const greeting = hour < 12 ? this.s("Good morning", "Goedemorgen") : hour < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond");
    const twelve = this._hass?.locale?.time_format === "12";
    return html`<header class="top-header"><div class="top-line"><div><div class="greeting">${greeting}${name ? `, ${name}` : ""}</div>
        <div class="clock"><time>${this.now.toLocaleTimeString(this.language, { hour: "numeric", minute: "2-digit", ...(twelve ? { hour12: true } : { hourCycle: "h23" }) })}</time><span>${this.now.toLocaleDateString(this.language, { weekday: "long", day: "numeric", month: "long" })}</span></div></div>
        <div class="chips">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</div></div>
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav></header>`;
  }
  private bottomMenu(className: string) {
    return html`<nav class=${className} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
  }

  render() {
    const { skin, look } = paletteLook(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), menu = this.look.menu;
    return html`<div class="app" data-theme=${look} data-skin=${skin || nothing} data-menu=${menu}>
      ${menu === "top" ? this.topMenu() : menu === "bottom" ? nothing : this.sideMenu()}
      <main>${this.renderPage()}</main>
      ${menu === "bottom" ? this.bottomMenu("floating-nav") : nothing}${menu === "top" ? nothing : this.bottomMenu("mobile-nav")}
    </div>`;
  }
  private renderPage() {
    switch (this.page) {
      case "settings": return this.settings();
    }
  }

  private icon(icon: string, color: string) {
    return html`<span class="title-icon" style=${`--c:var(--${color})`}><ha-icon icon=${icon} aria-hidden="true"></ha-icon></span>`;
  }
  private choice(title: string, key: "theme" | "menu", choices: readonly { id: string; icon: string; en: string; nl: string }[]) {
    return html`<h3>${title}</h3><div class="options" role="group" aria-label=${title}>${choices.map(item => html`<button type="button" class=${this.look[key] === item.id ? "active" : ""} aria-pressed=${this.look[key] === item.id} @click=${() => saveLook({ [key]: item.id })}><span class="option-icon" aria-hidden="true">${item.icon}</span>${this.s(item.en, item.nl)}</button>`)}</div>`;
  }
  private settings() {
    const colors = this.s("Color theme", "Kleurthema");
    return html`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", themeModes)}
          <h3>${colors}</h3><div class="options palettes" role="group" aria-label=${colors}>${palettes.map(item => html`<button type="button" class=${this.look.palette === item.id ? "active" : ""} aria-pressed=${this.look.palette === item.id} @click=${() => saveLook({ palette: item.id })}><span class="palette-colors" aria-hidden="true">${item.colors.map(color => html`<i style=${`background:${color}`}></i>`)}</span>${this.s(item.en, item.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", menus)}
        </section>
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily
            ? html`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => openPath(`/${FAMILY}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>`
            : html`<p class="muted">${this.s("Not installed. Family House works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family House werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section>
      </div>`;
  }

  static styles = [houseStyles, paletteStyles];
}

declare global { interface HTMLElementTagNameMap { "family-house-panel": FamilyHousePanel } }
