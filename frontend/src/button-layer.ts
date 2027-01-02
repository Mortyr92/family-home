import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { arrange, dropAt, knobOf, sizeOf, snapTo, type Area, type HouseButton, type Knob } from "./buttons";
import { nameOf, type States } from "./devices";

/** Once around the button, from the top and to the right. */
const AROUND = { round: "M50 6.5A43.5 43.5 0 0 1 50 93.5A43.5 43.5 0 0 1 50 6.5", square: "M50 6.5H67A26.5 26.5 0 0 1 93.5 33V67A26.5 26.5 0 0 1 67 93.5H33A26.5 26.5 0 0 1 6.5 67V33A26.5 26.5 0 0 1 33 6.5H50" };
/** How a button looks, also in the list of Build house. */
export function buttonFace(button: Pick<HouseButton, "shape" | "color">, knob: Knob) {
  const line = button.shape === "square" ? AROUND.square : AROUND.round, full = Math.round((knob.gone ? 0 : knob.level ?? (knob.on ? 1 : 0)) * 100);
  return html`<span class=${`face ${button.shape} ${knob.on ? "on" : ""} ${knob.gone ? "gone" : ""} ${knob.moving ? "moving" : ""}`} style=${styleMap({ "--c": button.color })}><i class="wave"></i><i class="rim"></i><i class="cap"></i>
    <svg viewBox="0 0 100 100" aria-hidden="true">${svg`<path class="track" d=${line}></path><path class="level" d=${line} pathLength="100" stroke-dasharray=${`${full} 100`} style=${full ? "" : "opacity:0"}></path><path class="run" d=${line} pathLength="100" stroke-dasharray="16 84"></path>`}</svg><ha-icon icon=${knob.icon}></ha-icon></span>`;
}
export const faceStyles = css`
  .face { position:relative; display:block; width:100%; height:100%; --r:50%; border-radius:var(--r); transition:transform .12s; } .face.square { --r:31%; } .face i,.face svg { position:absolute; inset:0; border-radius:var(--r); } .face svg { width:100%; height:100%; overflow:visible; pointer-events:none; }
  .rim { background:linear-gradient(150deg,#66708450,transparent 40%),linear-gradient(150deg,#596275,#2b313e 52%,#1c212b); box-shadow:0 9px 18px -7px rgba(0,0,0,.65),0 2px 4px rgba(0,0,0,.3),inset 0 1px 1px rgba(255,255,255,.34),inset 0 -2px 3px rgba(0,0,0,.45); transition:box-shadow .35s; }
  .face .cap { inset:13.5%; border-radius:var(--r); background:radial-gradient(circle at 34% 22%,#323949,#171b24 72%); box-shadow:inset 0 2px 5px rgba(0,0,0,.6),inset 0 -1px 1px rgba(255,255,255,.1); transition:background .3s,transform .12s,box-shadow .12s; }
  .face.on .rim { box-shadow:0 0 20px -2px var(--c),0 9px 18px -7px rgba(0,0,0,.6),inset 0 1px 1px rgba(255,255,255,.4),inset 0 -2px 3px rgba(0,0,0,.4); } .face.on .cap { background:radial-gradient(circle at 34% 20%,color-mix(in srgb,var(--c) 62%,#fff),var(--c) 62%,color-mix(in srgb,var(--c) 84%,#000)); box-shadow:inset 0 1px 3px rgba(0,0,0,.28),inset 0 1px 1px rgba(255,255,255,.4); }
  .push .rim,.push.on .rim { background:linear-gradient(150deg,#f3f5f8,#a7aebb 50%,#7a8291); } .push .cap { inset:17%; background:radial-gradient(circle at 36% 20%,color-mix(in srgb,var(--c) 62%,#4a4f5c),color-mix(in srgb,var(--c) 42%,#15181f) 70%); box-shadow:0 5px 7px -1px rgba(0,0,0,.55),0 0 0 1.5px rgba(0,0,0,.35),inset 0 2px 2px rgba(255,255,255,.35),inset 0 -3px 5px rgba(0,0,0,.3); } .push.on .cap { box-shadow:0 5px 7px -1px rgba(0,0,0,.5),0 0 0 1.5px rgba(0,0,0,.3),inset 0 2px 3px rgba(255,255,255,.65),inset 0 -3px 5px rgba(0,0,0,.18); }
  .face path { fill:none; stroke-width:5; } .track { stroke:rgba(255,255,255,.17); } .push .track { stroke:rgba(20,24,32,.24); } .level { stroke:color-mix(in srgb,var(--c) 66%,#fff); stroke-linecap:round; transition:stroke-dasharray .5s,opacity .3s; } .push .level { stroke:var(--c); } .run { stroke:#fff; opacity:0; } .moving .run { opacity:.95; animation:run 1.3s linear infinite; } @keyframes run { to { stroke-dashoffset:-100; } }
  .face ha-icon { position:absolute; inset:0; display:grid; place-items:center; --mdc-icon-size:calc(var(--s,58px)*.42); color:#eef1f6; transition:color .3s,transform .12s; } .push ha-icon { --mdc-icon-size:calc(var(--s,58px)*.36); } .face.on ha-icon { color:color-mix(in srgb,var(--c) 20%,#14100a); } .gone { opacity:.62; filter:grayscale(.9); }
  .wave { border:3px solid var(--c); opacity:0; pointer-events:none; }
`;

export type ButtonMove = { id: string; x: number; y: number };
/** The buttons on the screen, over the picture of the house. They stay where they are when the house is turned. */
@customElement("family-home-buttons")
export class FamilyHomeButtons extends LitElement {
  @property({ attribute: false }) buttons: HouseButton[] = [];
  @property({ attribute: false }) states: States = {};
  @property({ attribute: false }) inverted = new Set<string>();
  @property() language = "en";
  /** What other things take at the top and the bottom, in pixels. */
  @property({ type: Number }) top = 0;
  @property({ type: Number }) bottom = 0;
  /** In Build house: a button is dragged to its place and works nothing. */
  @property({ type: Boolean }) edit = false;
  @property() chosen?: string;
  /** How they look while building. */
  @property({ attribute: false }) show?: (button: HouseButton) => Knob;
  @state() private size: [number, number] = [0, 0];
  @state() private dragged?: { id: string; at: [number, number] };
  private down?: { id: string; pointer: number; x: number; y: number; from: [number, number]; moved: boolean };
  private timer = 0; private held = false;
  private watch = new ResizeObserver(() => this.measure());

  connectedCallback() { super.connectedCallback(); this.watch.observe(this); this.measure(); }
  disconnectedCallback() { this.watch.disconnect(); clearTimeout(this.timer); this.down = this.dragged = undefined; super.disconnectedCallback(); }
  private measure() { const { offsetWidth: w, offsetHeight: h } = this; if (w !== this.size[0] || h !== this.size[1]) this.size = [w, h]; }
  private get area(): Area { return { w: this.size[0], h: this.size[1], top: this.top, bottom: this.bottom }; }
  private tell(name: string, detail: unknown) { this.dispatchEvent(new CustomEvent(name, { detail })); }
  /** The first free place at the right edge, for a new button. */
  free(button: HouseButton) { return dropAt(button, [1e6, 0], this.buttons, this.area); }
  /** A wave goes out from a button: it did something. */
  pulse(id: string) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    this.renderRoot.querySelector(`[data-button="${id}"] .wave`)?.animate([{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.6)" }], { duration: 560, easing: "cubic-bezier(.2,.7,.4,1)" });
  }

  private press = (event: PointerEvent, button: HouseButton) => {
    if (event.button > 0) return; this.held = false; clearTimeout(this.timer);
    if (!this.edit) { this.timer = window.setTimeout(() => { this.held = true; this.tell("button-hold", button.id); }, 480); return; }
    const target = event.currentTarget as HTMLElement; target.setPointerCapture(event.pointerId); this.down = { id: button.id, pointer: event.pointerId, x: event.clientX, y: event.clientY, from: arrange(this.buttons, this.area).get(button.id)!, moved: false }; this.tell("button-choose", button.id);
  };
  private drag = (event: PointerEvent, button: HouseButton) => {
    const d = this.down; if (!d || d.pointer !== event.pointerId) return; const dx = event.clientX - d.x, dy = event.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true; this.dragged = { id: button.id, at: snapTo(button, [d.from[0] + dx, d.from[1] + dy], this.buttons, this.area) };
  };
  private lift = (event: PointerEvent, button: HouseButton) => {
    clearTimeout(this.timer); const d = this.down, to = this.dragged; if (!d || d.pointer !== event.pointerId) return; this.down = this.dragged = undefined;
    if (d.moved && to && event.type !== "pointercancel") this.tell("button-move", { id: button.id, ...dropAt(button, to.at, this.buttons, this.area) });
  };
  private tap(button: HouseButton) { if (this.edit) { this.tell("button-choose", button.id); return; } if (this.held) { this.held = false; return; } this.tell("button-press", button.id); }
  /** With the arrows a button moves too. */
  private key = (event: KeyboardEvent, button: HouseButton) => {
    const step = event.shiftKey ? 40 : 8, by: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }; if (!this.edit || !by[event.key]) return;
    event.preventDefault(); event.stopPropagation(); const at = arrange(this.buttons, this.area).get(button.id)!; this.tell("button-move", { id: button.id, ...dropAt(button, [at[0] + by[event.key][0], at[1] + by[event.key][1]], this.buttons, this.area) });
  };

  render() {
    if (!this.size[0] || !this.buttons.length) return nothing;
    const nl = this.language.startsWith("nl"), drag = this.dragged, rest = drag ? this.buttons.filter(button => button.id !== drag.id) : this.buttons, places = arrange(rest, this.area); if (drag) places.set(drag.id, drag.at);
    return this.buttons.map(button => { const [x, y] = places.get(button.id)!, knob = this.show?.(button) ?? knobOf(this.states, button, this.inverted.has(button.entity || "")), name = button.name || nameOf(this.states, button.entity) || (nl ? "Knop" : "Button"), s = sizeOf(button);
      return html`<button type="button" data-button=${button.id} class=${`${this.edit ? "edit" : ""} ${drag?.id === button.id ? "dragged" : ""} ${this.chosen === button.id ? "chosen" : ""}`} style=${styleMap({ left: `${x}px`, top: `${y}px`, width: `${s}px`, height: `${s}px`, "--s": `${s}px` })} title=${name} aria-label=${name} aria-pressed=${this.edit ? this.chosen === button.id : knob.on}
        @pointerdown=${(e: PointerEvent) => this.press(e, button)} @pointermove=${(e: PointerEvent) => this.drag(e, button)} @pointerup=${(e: PointerEvent) => this.lift(e, button)} @pointercancel=${(e: PointerEvent) => this.lift(e, button)} @pointerleave=${() => { if (!this.edit) clearTimeout(this.timer); }} @contextmenu=${(e: Event) => e.preventDefault()} @keydown=${(e: KeyboardEvent) => this.key(e, button)} @click=${() => this.tap(button)}>${buttonFace(button, knob)}${button.label ? html`<span class="name">${name}</span>` : nothing}</button>`; });
  }
  static styles = [faceStyles, css`
    :host { position:absolute; inset:0; overflow:hidden; pointer-events:none; font:600 11.5px/1.3 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; } * { box-sizing:border-box; }
    button { position:absolute; margin:0; padding:0; border:0; background:none; color:inherit; font:inherit; transform:translate(-50%,-50%); pointer-events:auto; cursor:pointer; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
    button:focus-visible { outline:3px solid var(--orange,#f0a15e); outline-offset:4px; border-radius:24px; }
    @media(hover:hover) { button:hover .face { transform:scale(1.05); } } button:active:not(.edit) .face { transform:scale(.94); } button:active:not(.edit) .push { transform:none; } button:active:not(.edit) .push .cap { transform:translateY(3px) scale(.97); box-shadow:0 1px 2px rgba(0,0,0,.5),0 0 0 1.5px rgba(0,0,0,.35),inset 0 2px 5px rgba(0,0,0,.35); } button:active:not(.edit) .push ha-icon { transform:translateY(3px) scale(.97); }
    .name { position:absolute; left:50%; top:calc(100% + 4px); transform:translateX(-50%); max-width:92px; padding:1px 8px; border-radius:99px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; background:rgba(16,20,30,.68); color:#fff; }
    .edit { cursor:grab; touch-action:none; } .dragged { z-index:2; cursor:grabbing; } .dragged .face { transform:scale(1.08); } .chosen::before { content:""; position:absolute; inset:-6px; border:2.5px dashed var(--orange,#f0a15e); border-radius:36%; }
    @media(prefers-reduced-motion:reduce) { .moving .run { animation:none; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-buttons": FamilyHomeButtons } }
