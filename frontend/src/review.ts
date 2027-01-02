import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Sighting, Verdict } from "./watch";

/** The whole screen: the photos of who was seen while the alarm was on, one visit after the other, to say whether it was all right. */
@customElement("family-home-review")
export class FamilyHomeReview extends LitElement {
  /** What is to be judged, or one visit to look at again. */
  @property({ attribute: false }) list: Sighting[] = [];
  @property({ type: Boolean }) again = false;
  @property({ type: Boolean }) admin = false;
  @property({ type: Boolean }) twelve = false;
  @property() language = "en";
  @property({ attribute: false }) judge!: (ids: string[], verdict: Verdict) => Promise<boolean>;
  @property({ attribute: false }) erase!: (ids: string[]) => Promise<boolean>;
  @state() private photo = 0;
  @state() private broken = new Set<string>();
  @state() private busy = false;
  @state() private failed = false;
  @state() private sure = false;
  private shown = ""; private total = 0;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  protected willUpdate() {
    const id = this.list[0]?.id || ""; if (id !== this.shown) { this.shown = id; this.photo = 0; this.sure = false; this.failed = false; this.broken = new Set(); }
    this.total = Math.max(this.total, this.list.length);
  }
  protected updated() { const dialog = this.renderRoot.querySelector("dialog"); if (dialog && !dialog.open) dialog.showModal(); }
  private close = () => { this.dispatchEvent(new CustomEvent("close")); };
  private async act(work: () => Promise<boolean>, last: boolean) {
    if (this.busy) return; this.busy = true; this.failed = false; const good = await work(); this.busy = false; this.failed = !good; if (good && last) this.close();
  }
  private step(by: number, count: number) { if (count) this.photo = (this.photo + by + count) % count; }
  private key = (event: KeyboardEvent) => { const count = this.list[0]?.photos.length || 0; if (event.key === "ArrowLeft") this.step(-1, count); else if (event.key === "ArrowRight") this.step(1, count); };
  private time(seconds: number) {
    const date = new Date(seconds * 1000), today = date.toDateString() === new Date().toDateString();
    return date.toLocaleString(this.language, { ...(today ? {} : { weekday: "short", day: "numeric", month: "short" }), hour: this.twelve ? "numeric" : "2-digit", minute: "2-digit", ...(this.twelve ? { hour12: true } : { hourCycle: "h23" }) });
  }

  render() {
    const visit = this.list[0]; if (!visit) return nothing;
    const count = visit.photos.length, at = Math.min(this.photo, count - 1), address = visit.photos[at], many = !this.again && this.list.length > 1, number = this.total - this.list.length + 1;
    const title = this.again ? this.s("Seen by the camera", "Gezien door de camera") : this.s("Who was this?", "Wie was dit?"), judge = (verdict: Verdict) => () => void this.act(() => this.judge([visit.id], verdict), this.again || this.list.length === 1);
    return html`<dialog aria-label=${title} @cancel=${(e: Event) => { e.preventDefault(); this.close(); }} @keydown=${this.key}>
      <header><div><h1>${title}</h1><p><b>${visit.name}</b> ${this.time(visit.at)}${visit.alarm ? html`<em><ha-icon icon="mdi:alarm-light"></ha-icon>${this.s("Alarm went off", "Alarm ging af")}</em>` : nothing}</p></div>
        ${!this.again && this.total > 1 ? html`<span class="count">${this.s(`${number} of ${this.total}`, `${number} van ${this.total}`)}</span>` : nothing}
        <button type="button" class="plain" @click=${this.close}><ha-icon icon=${this.again ? "mdi:close" : "mdi:clock-outline"}></ha-icon>${this.again ? this.s("Close", "Sluiten") : this.s("Later", "Later")}</button></header>
      <div class="view">${!count ? html`<p class="none"><ha-icon icon="mdi:camera-off-outline"></ha-icon>${this.s("There is no photo: the camera gave no picture.", "Er is geen foto: de camera gaf geen beeld.")}</p>`
        : this.broken.has(address) ? html`<p class="none"><ha-icon icon="mdi:image-broken-variant"></ha-icon>${this.s("This photo could not be loaded.", "Deze foto kon niet worden geladen.")}</p>`
        : html`<img src=${address} alt=${this.s(`Photo ${at + 1} of ${count}, ${visit.name}`, `Foto ${at + 1} van ${count}, ${visit.name}`)} @error=${() => this.broken = new Set([...this.broken, address])}>`}
        ${count > 1 ? html`<button type="button" class="turn" aria-label=${this.s("Previous photo", "Vorige foto")} @click=${() => this.step(-1, count)}><ha-icon icon="mdi:chevron-left"></ha-icon></button><button type="button" class="turn next" aria-label=${this.s("Next photo", "Volgende foto")} @click=${() => this.step(1, count)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : nothing}</div>
      ${count > 1 ? html`<div class="strip">${visit.photos.map((photo, i) => html`<button type="button" class=${i === at ? "now" : ""} aria-pressed=${i === at} aria-label=${this.s(`Photo ${i + 1}`, `Foto ${i + 1}`)} @click=${() => this.photo = i}><img src=${photo} alt="" loading="lazy"></button>`)}</div>` : nothing}
      ${this.failed ? html`<p class="failed" role="alert">${this.s("That did not work. Try again.", "Dat is niet gelukt. Probeer het opnieuw.")}</p>` : nothing}
      <footer>${this.sure ? html`<span>${this.s("Delete these photos? That cannot be undone.", "Deze foto's verwijderen? Dat kan niet ongedaan worden gemaakt.")}</span><button type="button" class="bad" ?disabled=${this.busy} @click=${() => void this.act(() => this.erase([visit.id]), true)}>${this.s("Delete", "Verwijderen")}</button><button type="button" @click=${() => this.sure = false}>${this.s("Cancel", "Annuleren")}</button>`
        : html`<button type="button" class=${`good ${visit.verdict === "ok" ? "chosen" : ""}`} aria-pressed=${this.again ? visit.verdict === "ok" : nothing} ?disabled=${this.busy} @click=${judge("ok")}><ha-icon icon="mdi:check"></ha-icon>${this.s("All right", "In orde")}</button>
          <button type="button" class=${`bad ${visit.verdict === "suspicious" ? "chosen" : ""}`} aria-pressed=${this.again ? visit.verdict === "suspicious" : nothing} ?disabled=${this.busy} @click=${judge("suspicious")}><ha-icon icon="mdi:alert-outline"></ha-icon>${this.s("Suspicious, keep", "Verdacht, bewaren")}</button>
          ${many ? html`<button type="button" ?disabled=${this.busy} @click=${() => void this.act(() => this.judge(this.list.map(item => item.id), "ok"), true)}>${this.s(`All ${this.list.length} all right`, `Alle ${this.list.length} in orde`)}</button>` : nothing}
          ${this.again && this.admin ? html`<button type="button" @click=${() => this.sure = true}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button>` : nothing}`}</footer></dialog>`;
  }

  static styles = css`
    * { box-sizing:border-box; } h1,p { margin:0; }
    dialog { position:fixed; inset:0; width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; margin:0; padding:0; border:0; overflow:hidden; background:#0c0d10; color:#fff; font:16px/1.4 Inter,"Segoe UI",system-ui,sans-serif; } dialog[open] { display:flex; flex-direction:column; } dialog:focus { outline:0; }
    header { display:flex; align-items:center; gap:14px; padding:max(14px,env(safe-area-inset-top)) 18px 12px; } header div { flex:1; min-width:0; } h1 { font-size:clamp(20px,3vw,26px); line-height:1.2; } header p { display:flex; flex-wrap:wrap; align-items:center; gap:2px 10px; margin-top:3px; color:#c9ccd3; } header p b { color:#fff; }
    em { display:inline-flex; align-items:center; gap:5px; padding:1px 10px; border-radius:999px; background:#c9353b; color:#fff; font-size:13px; font-style:normal; font-weight:700; } em ha-icon { --mdc-icon-size:16px; } .count { color:#c9ccd3; white-space:nowrap; }
    ha-icon { --mdc-icon-size:24px; display:inline-grid; place-items:center; flex:none; }
    button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:54px; padding:0 20px; border:1px solid #ffffff38; border-radius:16px; background:#23262d; color:#fff; font:inherit; font-weight:600; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; } button:disabled { opacity:.5; } button:focus-visible { outline:3px solid #f6c453; outline-offset:2px; }
    .plain { min-height:46px; background:transparent; } .good { border-color:#2f8f5b; background:#237a4b; } .bad { border-color:#d9484e; background:#b52f35; } .chosen { box-shadow:0 0 0 3px #fff; }
    .view { position:relative; flex:1; min-height:0; background:#000; } .view>img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; } .turn { position:absolute; left:10px; top:50%; width:52px; padding:0; transform:translateY(-50%); background:#15171ccc; } .next { left:auto; right:10px; }
    .none { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; gap:12px; padding:24px 70px; text-align:center; color:#c9ccd3; } .none ha-icon { --mdc-icon-size:60px; }
    .strip { display:flex; gap:8px; flex:none; padding:10px 18px 0; overflow-x:auto; scrollbar-width:thin; } .strip button { flex:none; width:104px; height:62px; min-height:0; padding:0; overflow:hidden; border-radius:10px; opacity:.65; } .strip .now { opacity:1; border-color:#fff; box-shadow:inset 0 0 0 2px #fff; } .strip img { width:100%; height:100%; object-fit:cover; }
    .failed { padding:10px 18px 0; color:#ffb4b7; font-weight:600; }
    footer { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px; padding:14px 18px max(16px,env(safe-area-inset-bottom)); } footer span { font-weight:600; }
    @media(max-width:560px) { footer button { flex:1 1 40%; padding:0 10px; } .plain { padding:0 13px; } .strip button { width:82px; height:50px; } }
    @media(max-height:480px) { header { padding-block:8px 6px; } .strip { display:none; } button { min-height:46px; } footer { padding-block:8px; } }
  `;
}
declare global { interface HTMLElementTagNameMap { "family-home-review": FamilyHomeReview } }
