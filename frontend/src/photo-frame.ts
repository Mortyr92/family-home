import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { listPhotos, nextEvents, shuffled, type FrameHass, type FrameSettings } from "./photos";

/** The whole screen: photos, the time and what is still to come today. A touch sends `close`. */
@customElement("family-home-photos")
export class FamilyHomePhotos extends LitElement {
  @property({ attribute: false }) hass?: FrameHass & { states: Record<string, any> };
  @property({ attribute: false }) settings: FrameSettings = {};
  @property() language = "en";
  @property({ type: Boolean }) twelve = false;
  @state() private url = "";
  private photos: string[] = []; private index = -1; private timer = 0;

  connectedCallback() { super.connectedCallback(); void this.begin(); }
  disconnectedCallback() { clearInterval(this.timer); super.disconnectedCallback(); }
  private async begin() {
    // Without photos the frame still shows the time and the agenda.
    try { this.photos = this.settings.photo_folder ? shuffled(await listPhotos(this.hass!, this.settings.photo_folder)) : []; } catch { this.photos = []; }
    if (!this.isConnected) return;
    await this.next(); clearInterval(this.timer); if (this.isConnected) this.timer = window.setInterval(() => void this.next(), 30000);
  }
  private async next() {
    this.requestUpdate(); if (!this.photos.length) return;
    const index = this.index = (this.index + 1) % this.photos.length;
    try { const media = await this.hass!.callWS<{ url: string }>({ type: "media_source/resolve_media", media_content_id: this.photos[index] }); if (index === this.index) this.url = media.url; } catch { /* The next photo follows by itself. */ }
  }
  protected updated() { const dialog = this.renderRoot.querySelector("dialog"); if (dialog && !dialog.open) dialog.showModal(); }
  private close = () => { this.dispatchEvent(new CustomEvent("close")); };
  private time(at: string | number) { return new Date(at).toLocaleTimeString(this.language, { hour: this.twelve ? "numeric" : "2-digit", minute: "2-digit", ...(this.twelve ? { hour12: true } : { hourCycle: "h23" }) }); }

  render() {
    const events = nextEvents(this.hass?.states || {});
    return html`<dialog aria-label=${this.language.startsWith("nl") ? "Fotolijst" : "Photo frame"} @click=${this.close} @cancel=${this.close} @keydown=${this.close}>
      ${this.url ? html`<img class="back" src=${this.url} alt=""><img class="photo" src=${this.url} alt="" @error=${() => { this.url = ""; }}>` : nothing}
      <div class="info"><div><strong>${this.time(Date.now())}</strong><span>${new Date().toLocaleDateString(this.language, { weekday: "long", day: "numeric", month: "long" })}</span></div>
        ${events.length ? html`<ul>${events.map(event => html`<li><i></i>${event.all_day ? "" : `${this.time(event.start)} `}${event.title}</li>`)}</ul>` : nothing}</div></dialog>`;
  }
  static styles = css`
    dialog { width:100vw; height:100vh; max-width:none; max-height:none; margin:0; padding:0; border:0; background:#111; color:#fff; overflow:hidden; cursor:pointer; font:20px/1.4 Inter,"Segoe UI",system-ui,sans-serif; }
    img { position:absolute; inset:0; width:100%; height:100%; } .back { object-fit:cover; filter:blur(30px) brightness(.5); transform:scale(1.1); } .photo { object-fit:contain; }
    .info { position:absolute; inset:auto 0 0; display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px 40px; padding:80px 32px 28px; background:linear-gradient(transparent,#000c); text-shadow:0 1px 4px #000; } .info>div { display:grid; gap:4px; }
    strong { font-size:clamp(48px,9vw,96px); line-height:1; font-weight:600; font-variant-numeric:tabular-nums; } span::first-letter { text-transform:uppercase; }
    ul { list-style:none; margin:0; padding:0; display:grid; gap:8px; } li { display:flex; align-items:center; gap:10px; } i { width:9px; height:9px; border-radius:50%; background:#f6c453; }
  `;
}
declare global { interface HTMLElementTagNameMap { "family-home-photos": FamilyHomePhotos } }
