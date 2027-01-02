import { weatherEntity } from "./weather";
import { LitElement, css, html, nothing, svg, type TemplateResult } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { aimOf, area, baseOf, canAim, bounds, center, coverKinds, canHaveBars, coverSlot, covers, emptyFloor, emptyHouse, exampleHouse, floorKinds, hasGlass, inTheWay, inside, isDoor, isEmpty, isLine, itemKinds, lampEntities, lampKinds, moveCorner, moveEdge, nearestRun, newId, openingKinds, partsOf, placeOpenings, roofFor, round, setCover, snap, wallRuns, type CoverKind, type Floor, type House, type Item, type Lamp, type LampKind, type Opening, type OpeningKind, type Roof, type Room, type RoomFloor, type LampGroup, type Vec } from "./house";
import { accept, keyOf, proposals, type Proposal } from "./link";
import { airKind } from "./family-news";
import { automatic, groupRef, homeGroups, membersOf, roomAt, roomName, rowOf, type Registry } from "./rooms";
import { categories, findEntries, type Entry, type PlaceTool } from "./catalog";
import { closeStudio, thumb } from "./thumbs";
import { MACHINES, kelvin, nameOf, type Air, type States } from "./devices";
import { HouseScene, type Hit, type View } from "./scene";
import { controlStyles } from "./controls";
import { houseFile, parseHouseFile } from "./house-file";
import { actsByItself, buttonColors, buttonDomains, buttonIcons, buttonShapes, buttonSizes, canAct, knobIcon, type ButtonShape, type ButtonSize, type HouseButton, type Knob } from "./buttons";
import { buttonFace, faceStyles, type ButtonMove, type FamilyHomeButtons } from "./button-layer";
import "./button-layer";
import type { Start } from "./start";

type Kind = "room" | "opening" | "lamp" | "item" | "roof";
type Selection = { type: Kind; id: string };
type Tool = { type: "room" | "outdoor" | "shape" | "measure" } | { type: "group"; id: string } | PlaceTool;
type Drag = { type: "pan" | "draw" | "move" | "corner" | "edge"; id: number; from: Vec; last: Vec; screen: Vec; moved: boolean; index?: number; before?: House };
export type SaveResult = { revision?: number; error?: "changed" | "failed" };

/** Whether a lamp shines to one side, so it matters how it is turned. */
const sideways = (lamp: Lamp) => { const aim = aimOf(lamp); return !!aim && Math.hypot(aim[0], aim[1]) > 0.01; };
/** What is being built stays here when another page is opened, until it is saved or thrown away. */
let kept: { house: House; revision: number; undo: string[]; redo: string[] } | undefined;
const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value));

@customElement("family-home-builder")
export class FamilyHomeBuilder extends LitElement {
  @property({ attribute: false }) saved?: House;
  @property({ type: Number }) revision = 0;
  @property({ attribute: false }) states: States = {};
  /** The areas of Home Assistant, and which device is in which one. */
  @property({ attribute: false }) registry?: Registry;
  @property() language = "en";
  @property({ attribute: false }) save!: (house: House, revision?: number) => Promise<SaveResult>;
  @state() private house!: House;
  @state() private floorId = "";
  @state() private tool?: Tool;
  @state() private selected?: Selection;
  /** The button on the screen that is being changed. */
  @state() private buttonId?: string;
  @state() private group = "rooms";
  @state() private search = "";
  @state() private mode: "both" | "plan" | "solid" = window.innerWidth < 900 ? "plan" : "both";
  @state() private view: View = "cut";
  @state() private night = true;
  @state() private lampsOn = true;
  @state() private box = { x: -1, y: -1, w: 12 };
  @state() private planSize: Vec = [600, 500];
  @state() private drawing?: Vec[];
  @state() private pointer?: Vec;
  @state() private picker?: { key: string; query: string };
  @state() private notice = "";
  /** Suggestions to link the house to Home Assistant, and the ones that are not ticked. */
  @state() private linking?: { list: Proposal[]; off: Set<string> };
  @state() private conflict = false;
  @state() private busy = false;
  @state() private dirty = false;
  @query(".solid") private solid?: HTMLElement;
  @query("svg.plan") private plan?: SVGSVGElement;
  private scene?: HouseScene;
  private watch = new ResizeObserver(() => this.measure());
  private undo: string[] = []; private redo: string[] = [];
  private base = 0;
  private tryout = new Map<string, number>();
  private drag?: Drag;
  private fingers = new Map<number, Vec>(); private pinch?: { gap: number; w: number; at: Vec };
  private settle = 0; private queued = 0;
  private grabbed?: Vec;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  private get nl() { return this.language.startsWith("nl"); }
  private get floor(): Floor { return this.house.floors.find(floor => floor.id === this.floorId) || this.house.floors[0]; }

  /* ---- start, stop and keeping up ---- */
  connectedCallback() {
    super.connectedCallback();
    if (kept) { ({ house: this.house, undo: this.undo, redo: this.redo, revision: this.base } = kept); this.dirty = true; }
    else { this.house = this.saved ? copy(this.saved) : emptyHouse(this.s("Ground floor", "Begane grond")); this.base = this.revision; }
    this.floorId = this.house.floors[0].id; window.addEventListener("keydown", this.key); this.fit(); if (this.hasUpdated) this.start();
  }
  disconnectedCallback() { window.removeEventListener("keydown", this.key); this.watch.disconnect(); this.scene?.dispose(); this.scene = undefined; closeStudio(); clearTimeout(this.settle); cancelAnimationFrame(this.queued); super.disconnectedCallback(); }
  firstUpdated() { this.start(); }
  private start() {
    if (this.plan) this.watch.observe(this.plan.parentElement!); if (this.solid) this.watch.observe(this.solid);
    try {
      const canvas = this.solid!.querySelector("canvas")!, fresh = document.createElement("canvas"); canvas.replaceWith(fresh); window.dispatchEvent(new Event("family-home-free-3d")); this.scene = new HouseScene(fresh); this.scene.showCompass = true;
      this.scene.onTap = hit => this.tapSolid(hit);
      this.scene.onGrab = pick => { if (this.tool || pick.id !== this.selected?.id) return false; this.grabbed = undefined; this.remember(); return true; };
      this.scene.onMove = (pick, point) => { const thing = this.thing(pick.type, pick.id) as Lamp | undefined; if (!thing) return; this.grabbed ??= [point[0] - thing.x, point[1] - thing.y]; this.moveTo(pick.type, thing, [point[0] - this.grabbed[0], point[1] - this.grabbed[1]]); this.changed(true); };
      this.scene.onDrop = () => this.changed();
      this.solid!.querySelector<HTMLElement>(".no3d")!.hidden = true;
    } catch { this.scene = undefined; }
    this.measure(); this.fit(); this.scene?.setHouse(this.house); this.light();
  }
  private measure() {
    const plan = this.plan?.parentElement?.getBoundingClientRect(), solid = this.solid?.getBoundingClientRect();
    if (plan?.width) { const first = this.planSize[0] !== plan.width; this.planSize = [plan.width, plan.height]; if (first && !this.dirty) this.fit(); }
    if (solid?.width) this.scene?.resize(solid.width, solid.height);
  }
  private light() {
    this.scene?.setStates({
      light: () => ({ level: this.lampsOn ? 0.9 : 0, color: kelvin(2800) }), cover: (opening, index) => this.tryout.get(`${opening.id}/${index}`) ?? 0, open: opening => opening.kind === "gap" ? 1 : this.tryout.get(`${opening.id}/open`) ?? (opening.open ? 1 : 0),
      on: () => this.lampsOn, air: item => this.airOf(item), quality: () => 0, machine: () => this.lampsOn ? { stage: "run", left: 42, progress: 60, ids: [] } : { stage: "off", ids: [] }, sun: () => this.night ? { elevation: -9, azimuth: 280 } : { elevation: 38, azimuth: 200 },
    });
  }
  /** What an air conditioner does while building: only to see it, nothing is switched. */
  private airOf(item: Item): Air | undefined { const at = this.tryout.get(`${item.id}/air`) ?? (item.kind.includes("airco") ? 2 : item.kind === "fan" ? 3 : 1); return ([undefined, "heat", "cool", "fan"] as const)[at]; }
  /** After a change. While dragging the picture is drawn roughly, and nicely when the finger is lifted. */
  private changed(quick = false) {
    this.dirty = true; kept = { house: this.house, revision: this.base, undo: this.undo, redo: this.redo }; this.requestUpdate();
    clearTimeout(this.settle);
    const draw = (rough: boolean) => { this.scene?.updateFloor(this.house, this.floorId, rough); this.light(); this.mark(); };
    if (quick) { if (!this.queued) this.queued = requestAnimationFrame(() => { this.queued = 0; draw(true); }); this.settle = window.setTimeout(() => draw(false), 400); }
    else { cancelAnimationFrame(this.queued); this.queued = 0; this.settle = window.setTimeout(() => draw(false), 30); }
  }
  private mark() { const s = this.selected; this.scene?.mark(s && s.type !== "room" && s.type !== "roof" ? { type: s.type, id: s.id } : undefined); }
  private remember() { this.undo.push(JSON.stringify(this.house)); if (this.undo.length > 60) this.undo.shift(); this.redo = []; }
  /** A change that does not show in the 3D, so that is not drawn again. */
  private editFlat(change: () => void) { this.remember(); change(); this.dirty = true; kept = { house: this.house, revision: this.base, undo: this.undo, redo: this.redo }; this.requestUpdate(); }
  private edit(change: () => void) { this.remember(); change(); this.changed(); }
  private back(from: string[], to: string[]) {
    const last = from.pop(); if (!last) return; to.push(JSON.stringify(this.house)); this.house = JSON.parse(last);
    if (!this.house.floors.some(floor => floor.id === this.floorId)) this.floorId = this.house.floors[0].id;
    if (this.selected && !this.thing(this.selected.type, this.selected.id)) this.selected = undefined;
    if (this.buttonId && !this.button) this.buttonId = undefined;
    if (this.tool?.type === "group" && !this.groupOpen) this.tool = undefined;
    this.scene?.setHouse(this.house); this.changed();
  }
  private key = (event: KeyboardEvent) => {
    const field = event.composedPath()[0] as HTMLElement; if (["INPUT", "SELECT", "TEXTAREA"].includes(field?.tagName)) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") { event.preventDefault(); if (event.shiftKey) this.back(this.redo, this.undo); else this.back(this.undo, this.redo); }
    else if (event.key === "Escape") { this.tool = undefined; this.drawing = undefined; }
    else if ((event.key === "Delete" || event.key === "Backspace") && (this.selected || this.button)) { event.preventDefault(); this.erase(); }
    else if (event.key.startsWith("Arrow") && this.selected && this.selected.type !== "opening") { event.preventDefault(); const step = event.shiftKey ? 0.5 : 0.05, d: Record<string, Vec> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }; this.edit(() => this.shift(...d[event.key])); }
  };

  /* ---- things on the floor ---- */
  private list(type: Kind, floor = this.floor): { id: string }[] { return { room: floor.rooms, opening: floor.openings, lamp: floor.lamps, item: floor.items, roof: floor.roofs }[type]; }
  private thing(type: Kind, id: string) { return this.list(type).find(thing => thing.id === id); }
  private moveTo(type: Kind, thing: { x: number; y: number }, [x, y]: Vec) {
    if (type === "opening") { const found = nearestRun(wallRuns(this.floor), [x, y], (thing as Opening).width, 1.2); if (found) { const at = round(found.at, 0.05); thing.x = round(found.run.a[0] + found.run.dir[0] * at, 0.001); thing.y = round(found.run.a[1] + found.run.dir[1] * at, 0.001); } return; }
    const step = type === "item" && Math.min((thing as Item).w, (thing as Item).d) < 0.3 ? 0.01 : 0.05; thing.x = round(x, step); thing.y = round(y, step);
  }
  private shift(dx: number, dy: number) {
    const s = this.selected; if (!s) return;
    if (s.type === "room") { const room = this.thing("room", s.id) as Room, parts = partsOf(this.floor, room); for (const p of room.points) { p[0] = round(p[0] + dx, 0.001); p[1] = round(p[1] + dy, 0.001); } for (const part of [...parts.lamps, ...parts.items, ...parts.openings]) { part.x = round(part.x + dx, 0.001); part.y = round(part.y + dy, 0.001); } }
    else { const thing = this.thing(s.type, s.id) as unknown as { x: number; y: number }; thing.x = round(thing.x + dx, 0.001); thing.y = round(thing.y + dy, 0.001); }
  }
  private erase() { if (this.button) { const id = this.buttonId; this.edit(() => { this.house.buttons = this.house.buttons!.filter(button => button.id !== id); if (!this.house.buttons.length) delete this.house.buttons; this.buttonId = undefined; }); return; } const s = this.selected; if (!s) return; this.edit(() => { const list = this.list(s.type), i = list.findIndex(thing => thing.id === s.id); if (i >= 0) list.splice(i, 1); this.selected = undefined; }); }
  /* ---- buttons on the screen ---- */
  private get button(): HouseButton | undefined { return this.house.buttons?.find(button => button.id === this.buttonId); }
  /** What a button shows while building: as if it is on, with the switch for the lamps. */
  private showButton = (button: HouseButton): Knob => { const on = this.lampsOn && !!button.entity; return { on, gone: false, moving: false, level: on ? 0.7 : 0, icon: button.icon || knobIcon(this.states, button.entity, on) }; };
  private chooseButton(id: string) { this.select(); this.tool = undefined; this.notice = ""; this.buttonId = id; }
  /** A new one comes at the right edge; from there it is dragged to its place. */
  private async addButton(change: Partial<HouseButton>) {
    if ((this.house.buttons?.length || 0) >= 40) return;
    if (this.mode === "plan") { this.mode = "solid"; await this.updateComplete; }
    const shape = change.shape || "round", button: HouseButton = { id: newId(), shape, size: "m", color: buttonShapes[shape].color, x: 1, y: 0, ...change }, layer = this.renderRoot.querySelector<FamilyHomeButtons>("family-home-buttons");
    Object.assign(button, layer?.free(button)); this.editFlat(() => { this.house.buttons = [...(this.house.buttons || []), button]; }); this.chooseButton(button.id);
    this.notice = button.entity ? this.s("The button is there. Drag it to its place on the screen.", "De knop staat er. Sleep hem naar zijn plek op het scherm.") : this.s("Choose what it works, and drag it to its place on the screen.", "Kies wat hij bedient en sleep hem naar zijn plek op het scherm.");
  }
  /** For a lamp or shutter that is already linked. */
  private offerButton(entity?: string) {
    return entity && canAct(entity) && !this.house.buttons?.some(button => button.entity === entity) ? html`<button class="wide pickbtn" @click=${() => void this.addButton({ entity, shape: entity.startsWith("cover.") ? "square" : "round" })}><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span>${this.s("Make a button for it on the screen", "Maak hiervoor een knop op het scherm")}</span></button>` : nothing;
  }
  private buttonList() {
    const word = (value: { en: string; nl: string }) => this.nl ? value.nl : value.en, all = this.house.buttons || [];
    return html`${(Object.keys(buttonShapes) as ButtonShape[]).map(shape => html`<button class="tool" title=${word(buttonShapes[shape])} @click=${() => void this.addButton({ shape })}><span class="sample">${buttonFace({ shape, color: buttonShapes[shape].color }, { on: true, gone: false, moving: false, level: 0.7, icon: buttonShapes[shape].icon })}</span><span>${word(buttonShapes[shape])}</span></button>`)}
      ${all.length ? html`<div class="mine"><b>${this.s("On the screen", "Op het scherm")}</b>${all.map(button => html`<button class=${this.buttonId === button.id ? "active" : ""} aria-pressed=${this.buttonId === button.id} @click=${() => this.chooseButton(button.id)}><span class="dot" style=${`--c:${button.color}`}></span><span>${button.name || nameOf(this.states, button.entity) || this.s("Not linked yet", "Nog niet gekoppeld")}</span></button>`)}</div>` : nothing}`;
  }
  /** A button: what it works first, then how it looks. */
  private buttonFields(button: HouseButton) {
    const word = (value: { en: string; nl: string }) => this.nl ? value.nl : value.en, act = actsByItself(this.states, button), icons = button.icon && !buttonIcons.includes(button.icon) ? [button.icon, ...buttonIcons] : buttonIcons, setIcon = (icon: string) => this.edit(() => { if (icon) button.icon = icon; else delete button.icon; });
    const pick = (active: boolean, label: string, icon: string, set: () => void) => html`<button class=${active ? "active" : ""} aria-pressed=${active} @click=${() => this.edit(set)}>${icon ? html`<ha-icon icon=${icon}></ha-icon>` : nothing}${label}</button>`;
    return html`<h3>${this.s("Button", "Knop")}</h3><p class="muted wide">${this.s("Drag the button in the 3D picture to its place. It stays there when you turn the house.", "Sleep de knop in het 3D-beeld naar zijn plek. Daar blijft hij staan, ook als je het huis draait.")}</p>
      ${this.entity("button", this.s("Works", "Bedient"), button.entity, buttonDomains, v => { if (v) button.entity = v; else delete button.entity; })}
      ${button.entity ? html`<div class="field wide"><span>${this.s("A tap", "Een tik")}</span>${canAct(button.entity) ? html`<div class="two">${pick(act, this.s("Works it at once", "Bedient direct"), "mdi:flash", () => button.tap = "act")}${pick(!act, this.s("Shows the card", "Toont de kaart"), "mdi:card-text-outline", () => button.tap = "card")}</div>` : html`<p class="muted">${this.s("Shows the card: this kind of device should not change by accident.", "Toont de kaart: dit soort apparaat mag niet per ongeluk veranderen.")}</p>`}</div>
        <p class="muted wide">${button.entity.startsWith("cover.") ? this.s("A tap opens or closes it, and stops it while it moves. Hold the button for the position.", "Een tik opent of sluit, en stopt zolang hij beweegt. Houd de knop vast voor de stand.") : this.s("Hold the button for its card, for instance to dim a lamp.", "Houd de knop vast voor de kaart, bijvoorbeeld om een lamp te dimmen.")}</p>` : nothing}
      <div class="wide">${this.text(this.s("Name", "Naam"), button.name || "", v => { if (v) button.name = v; else delete button.name; })}</div>${this.check(this.s("Show the name below the button", "Naam onder de knop tonen"), !!button.label, v => { if (v) button.label = true; else delete button.label; })}
      <div class="field wide"><span>${this.s("Shape", "Vorm")}</span><div class="shapes" role="group" aria-label=${this.s("Shape", "Vorm")}>${(Object.keys(buttonShapes) as ButtonShape[]).map(shape => html`<button class=${button.shape === shape ? "active" : ""} aria-pressed=${button.shape === shape} title=${word(buttonShapes[shape])} aria-label=${word(buttonShapes[shape])} @click=${() => this.edit(() => button.shape = shape)}><span class="sample">${buttonFace({ shape, color: button.color }, { on: true, gone: false, moving: false, level: 0.7, icon: button.icon || knobIcon(this.states, button.entity, true) })}</span></button>`)}</div></div>
      <div class="field wide"><span>${this.s("Color when it is on", "Kleur als hij aan is")}</span><div class="swatches" role="group" aria-label=${this.s("Color when it is on", "Kleur als hij aan is")}>${buttonColors.map(color => html`<button class=${button.color === color ? "active" : ""} aria-pressed=${button.color === color} aria-label=${color} style=${`--c:${color}`} @click=${() => this.edit(() => button.color = color)}></button>`)}<input type="color" aria-label=${this.s("Own color", "Eigen kleur")} title=${this.s("Own color", "Eigen kleur")} .value=${button.color} @change=${(e: Event) => this.edit(() => button.color = (e.target as HTMLInputElement).value)}></div></div>
      <div class="field wide"><span>${this.s("Size", "Grootte")}</span><div class="seg" role="group" aria-label=${this.s("Size", "Grootte")}>${(Object.keys(buttonSizes) as ButtonSize[]).map(size => pick(button.size === size, word(buttonSizes[size]), "", () => button.size = size))}</div></div>
      <div class="field wide"><span>${this.s("Icon", "Icoon")}</span><div class="icons" role="group" aria-label=${this.s("Icon", "Icoon")}><button class=${button.icon ? "auto" : "auto active"} aria-pressed=${!button.icon} @click=${() => setIcon("")}><ha-icon icon=${knobIcon(this.states, button.entity)}></ha-icon>${this.s("Automatic", "Automatisch")}</button>${icons.map(icon => html`<button class=${button.icon === icon ? "active" : ""} aria-pressed=${button.icon === icon} title=${icon} aria-label=${icon.slice(4)} @click=${() => setIcon(icon)}><ha-icon icon=${icon}></ha-icon></button>`)}</div></div>
      <div class="wide">${this.text(this.s("Or another icon of Home Assistant", "Of een ander icoon van Home Assistant"), button.icon || "", v => { if (!v) delete button.icon; else if (/^[a-z0-9]+:[a-z0-9-]+$/.test(v)) button.icon = v; else this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan."); })}</div>
      <div class="row"><button @click=${() => { const { id: _, ...rest } = button; void this.addButton(rest); }}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button><button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
  }
  private duplicate() { const s = this.selected; if (!s || s.type === "room" || s.type === "roof") return; const thing = copy(this.thing(s.type, s.id)) as Lamp; thing.id = newId(); this.edit(() => { this.moveTo(s.type, thing, [thing.x + 0.6, thing.y + (s.type === "opening" ? 0.6 : 0)]); (this.list(s.type) as unknown[]).push(thing); this.selected = { type: s.type, id: thing.id }; }); }
  private addRoom(points: Vec[], outdoor = false) {
    this.edit(() => { const n = this.floor.rooms.length + 1, room: Room = { id: newId(), name: outdoor ? this.s("Garden", "Tuin") : `${this.s("Room", "Kamer")} ${n}`, points, floor: outdoor ? "paving" : "wood", wall: "#ece7de", ...(outdoor ? { outdoor } : {}) }; this.floor.rooms.push(room); this.selected = { type: "room", id: room.id }; });
  }
  private put(point: Vec) {
    const tool = this.tool; if (!tool) return;
    if (tool.type === "group") { const near = this.floor.lamps.map(lamp => ({ lamp, gap: Math.hypot(lamp.x - point[0], lamp.y - point[1]) - (isLine(lamp.kind) ? lamp.length / 2 : 0) })).sort((a, b) => a.gap - b.gap)[0]; if (near && near.gap < Math.max(0.3, 20 / this.scale)) this.inGroup(near.lamp); return; }
    if (tool.type === "opening") {
      const { width, height, sill } = openingKinds[tool.kind], found = nearestRun(wallRuns(this.floor), point, width, 0.8);
      if (!found) { this.notice = this.s("Tap on a wall to place it there.", "Tik op een muur om het daar te plaatsen."); return; }
      const opening: Opening = { id: newId(), kind: tool.kind, x: point[0], y: point[1], width, height: Math.min(height, this.floor.height - sill), sill, ...(isDoor(tool.kind) && !found.run.exterior ? { open: true } : {}) };
      this.moveTo("opening", opening, point);
      if (inTheWay(this.floor, opening)) { this.notice = this.s("There is already a door or window here. Tap another place, or press Done to change that one.", "Hier zit al een deur of raam. Tik ergens anders, of druk op Klaar om die aan te passen."); return; }
      this.notice = ""; this.edit(() => { this.floor.openings.push(opening); this.selected = { type: "opening", id: opening.id }; });
    } else if (tool.type === "cover") {
      const near = placeOpenings(this.floor).filter(p => hasGlass(p.opening.kind)).map(p => { const s = (point[0] - p.x) * p.run.dir[0] + (point[1] - p.y) * p.run.dir[1], t = (point[0] - p.x) * p.run.out[0] + (point[1] - p.y) * p.run.out[1]; return { opening: p.opening, gap: Math.hypot(Math.max(Math.abs(s) - (p.to - p.from) / 2, 0), t) }; }).sort((a, b) => a.gap - b.gap)[0];
      if (near && near.gap < 0.9) this.cover(near.opening, tool.kind); else this.notice = this.s("Tap a window or a glass door.", "Tik op een raam of een glazen deur.");
    } else if (tool.type === "lamp") {
      const { z, beam, lumen, length, tilt } = lampKinds[tool.kind], lamp: Lamp = { id: newId(), kind: tool.kind, x: point[0], y: point[1], z, beam, lumen, length, angle: 0, ...(tilt === undefined ? {} : { tilt }), ...(tool.kind === "column" ? { parts: Array(6).fill("") } : {}) };
      if (tool.kind === "wall" || tool.kind === "updown") { const wall = nearestRun(wallRuns(this.floor), point, 0, 1.5); if (wall) { const side = Math.sign((point[0] - wall.x) * -wall.run.dir[1] + (point[1] - wall.y) * wall.run.dir[0]) || 1, n: Vec = [-wall.run.dir[1] * side, wall.run.dir[0] * side], off = wall.run.exterior && n[0] * wall.run.out[0] + n[1] * wall.run.out[1] > 0 ? 0.3 : 0.12; point = [wall.x + n[0] * off, wall.y + n[1] * off]; lamp.angle = Math.round(Math.atan2(n[1], n[0]) * 180 / Math.PI); } }
      this.edit(() => { lamp.x = round(point[0], ["wall", "updown"].includes(tool.kind) ? 0.01 : 0.05); lamp.y = round(point[1], ["wall", "updown"].includes(tool.kind) ? 0.01 : 0.05); this.floor.lamps.push(lamp); this.selected = { type: "lamp", id: lamp.id }; });
    } else if (tool.type === "item") {
      const { w, d, h, color } = itemKinds[tool.kind], item: Item = { id: newId(), kind: tool.kind, x: point[0], y: point[1], w, d, h, color, angle: 0 };
      if (tool.kind === "solar") this.onRoof(item, point);
      this.edit(() => { this.moveTo("item", item, tool.kind === "solar" ? point : this.toWall(item, point)); this.floor.items.push(item); this.selected = { type: "item", id: item.id }; });
    }
  }
  /** Put a shutter or curtain on a window; a shutter outside and curtains inside go together. */
  private cover(opening: Opening, kind: CoverKind) {
    this.edit(() => { const outside = !!coverKinds[kind].outside; setCover(opening, outside, kind); this.tryout.set(`${opening.id}/${coverSlot(opening, outside) === "cover2" ? 1 : 0}`, 0.5); this.selected = { type: "opening", id: opening.id }; });
    this.notice = "";
  }
  /** Solar panels lie on the roof, along its slope. */
  private onRoof(item: Item, [x, y]: Vec) {
    const wall = 0.24, roof = this.floor.roofs.find(roof => { const a = -roof.angle * Math.PI / 180, u = (x - roof.x) * Math.cos(a) - (y - roof.y) * Math.sin(a), v = (x - roof.x) * Math.sin(a) + (y - roof.y) * Math.cos(a); return Math.abs(u) <= roof.w / 2 && Math.abs(v) <= roof.d / 2; });
    if (!roof) return; if (roof.kind === "flat") { item.z = this.floor.height + 0.23; return; }
    const a = roof.angle * Math.PI / 180, v = -(x - roof.x) * Math.sin(a) + (y - roof.y) * Math.cos(a), t = Math.tan(roof.pitch * Math.PI / 180), deep = roof.d / 2 + wall, back = roof.kind !== "shed" && v < 0, at = roof.kind === "shed" ? v : Math.abs(v);
    item.d = round(item.d * Math.cos(Math.atan(t)), 0.01); item.h = round(item.d * t + 0.09, 0.01); item.angle = roof.angle + (back ? 180 : 0); item.z = round(this.floor.height + Math.max((deep - at - item.d / 2) * t, 0) + 0.08, 0.01);
  }
  /** Things that belong against a wall go with their back to it, inside or outside. */
  private toWall(item: Item, point: Vec): Vec {
    const kind = itemKinds[item.kind]; if (!kind?.wall) return point;
    const found = nearestRun(wallRuns(this.floor), point, 0, item.d / 2 + 0.5); if (!found) return point;
    const side = Math.sign((point[0] - found.x) * -found.run.dir[1] + (point[1] - found.y) * found.run.dir[0]) || 1, n: Vec = [-found.run.dir[1] * side, found.run.dir[0] * side], beyond = found.run.exterior && n[0] * found.run.out[0] + n[1] * found.run.out[1] > 0, off = item.d / 2 + (beyond ? 0.25 : 0.065) + (kind.z ? 0 : 0.015); item.angle = Math.round(Math.atan2(n[1], n[0]) * 180 / Math.PI - 90);
    return [found.x + n[0] * off, found.y + n[1] * off];
  }
  private get groupOpen(): LampGroup | undefined { const tool = this.tool; return tool?.type === "group" ? this.house.groups?.find(group => group.id === tool.id) : undefined; }
  /** Put a lamp in the group that is open, or take it out. */
  private inGroup(lamp: Lamp) {
    const group = this.groupOpen, ids = lampEntities(lamp); if (!group) return;
    if (!ids.length) { this.notice = this.s("This lamp has no device of Home Assistant yet. Press Done, tap the lamp and choose one.", "Deze lamp is nog niet gekoppeld aan Home Assistant. Druk op Klaar, tik de lamp aan en kies een apparaat."); return; }
    const all = ids.every(id => group.entities.includes(id)); this.notice = ""; this.edit(() => { group.entities = all ? group.entities.filter(id => !ids.includes(id)) : [...new Set([...group.entities, ...ids])]; });
  }
  private newGroup(entities: string[] = []) {
    const names = new Set((this.house.groups || []).map(group => group.name)); let n = 1; while (names.has(`${this.s("Group", "Groep")} ${n}`)) n++;
    const group: LampGroup = { id: newId(), name: `${this.s("Group", "Groep")} ${n}`, entities }; this.edit(() => { this.house.groups = [...(this.house.groups || []), group]; }); return group;
  }
  private openGroup(id: string) { this.group = "groups"; this.selected = undefined; this.picker = undefined; this.notice = ""; this.drawing = undefined; this.tool = { type: "group", id }; this.mark(); }
  private dropGroup(group: LampGroup) {
    this.edit(() => { const ref = groupRef(group); this.house.groups = this.house.groups!.filter(other => other !== group); if (!this.house.groups.length) delete this.house.groups; for (const floor of this.house.floors) for (const room of floor.rooms) if (room.lights) room.lights = room.lights.filter(id => id !== ref); }); this.tool = undefined;
  }
  private tapSolid(hit: Hit) {
    if (this.tool?.type === "group") { const lamp = hit.pick?.type === "lamp" && this.floor.lamps.find(lamp => lamp.id === hit.pick!.id); if (lamp) this.inGroup(lamp); return; }
    if (this.tool?.type === "cover" && hit.pick?.type === "opening") { const opening = this.floor.openings.find(o => o.id === hit.pick!.id); if (opening && hasGlass(opening.kind)) return this.cover(opening, this.tool.kind); }
    if (this.tool) { if (hit.point && ["opening", "cover", "lamp", "item"].includes(this.tool.type)) this.put(hit.point); else this.notice = this.s("Draw rooms on the floor plan.", "Kamers teken je op de plattegrond."); return; }
    if (hit.pick && hit.floor === this.floorId) this.select({ type: hit.pick.type, id: hit.pick.id });
    else { const room = hit.point && this.floor.rooms.find(room => inside(hit.point!, room.points)); this.select(room ? { type: "room", id: room.id } : undefined); }
  }
  private select(selection?: Selection) { this.selected = selection; this.buttonId = undefined; this.picker = undefined; this.mark(); }

  /* ---- the floor plan ---- */
  private get scale() { return this.planSize[0] / this.box.w; }
  private fit() { const [a, b, c, d] = bounds(this.floor), w = Math.max(c - a + 1.6, (d - b + 1.6) * this.planSize[0] / this.planSize[1]); this.box = { x: (a + c - w) / 2, y: (b + d) / 2 - w * this.planSize[1] / this.planSize[0] / 2, w }; }
  private at(event: { clientX: number; clientY: number }): Vec { const r = this.plan!.getBoundingClientRect(); return [this.box.x + (event.clientX - r.left) / this.scale, this.box.y + (event.clientY - r.top) / this.scale]; }
  private zoom(factor: number, [x, y]: Vec) { const w = Math.min(Math.max(this.box.w * factor, 2), 120), k = w / this.box.w; this.box = { x: x - (x - this.box.x) * k, y: y - (y - this.box.y) * k, w }; }
  private planDown = (event: PointerEvent) => {
    if (event.button > 0) return; (event.currentTarget as Element).setPointerCapture(event.pointerId); this.fingers.set(event.pointerId, [event.clientX, event.clientY]);
    if (this.fingers.size === 2) { const [p, q] = [...this.fingers.values()]; if (this.drag?.before) { this.house = this.drag.before; this.undo.pop(); this.changed(); } this.drag = undefined; if (this.tool?.type !== "shape") this.drawing = undefined; this.pinch = { gap: Math.hypot(p[0] - q[0], p[1] - q[1]), w: this.box.w, at: this.at({ clientX: (p[0] + q[0]) / 2, clientY: (p[1] + q[1]) / 2 }) }; return; }
    const point = this.at(event), target = event.target as SVGElement, data = target.closest<SVGElement>("[data-type]")?.dataset, handle = target.dataset.handle;
    const drag = (type: Drag["type"], index?: number): void => { this.drag = { type, id: event.pointerId, from: point, last: point, screen: [event.clientX, event.clientY], moved: false, index }; };
    if (this.tool) { if (this.tool.type === "room" || this.tool.type === "outdoor") { drag("draw"); this.drawing = [snap(this.floor, point)]; } else drag("pan"); return; }
    if (handle) { const [type, index] = handle.split(":"); drag(type as "corner" | "edge", Number(index)); return; }
    if (data) { const same = this.selected?.id === data.id; if (data.type !== "room" || same) { this.select({ type: data.type as Kind, id: data.id! }); drag("move"); return; } }
    drag("pan");
  };
  private planMove = (event: PointerEvent) => {
    if (this.fingers.has(event.pointerId)) this.fingers.set(event.pointerId, [event.clientX, event.clientY]);
    if (this.pinch && this.fingers.size === 2) { const [p, q] = [...this.fingers.values()], w = Math.min(Math.max(this.pinch.w * this.pinch.gap / Math.max(Math.hypot(p[0] - q[0], p[1] - q[1]), 20), 2), 120), r = this.plan!.getBoundingClientRect(), k = w / this.planSize[0]; this.box = { w, x: this.pinch.at[0] - ((p[0] + q[0]) / 2 - r.left) * k, y: this.pinch.at[1] - ((p[1] + q[1]) / 2 - r.top) * k }; return; }
    const point = this.at(event); if (this.tool) this.pointer = this.tool.type === "shape" || this.tool.type === "room" || this.tool.type === "outdoor" ? snap(this.floor, point) : point;
    const d = this.drag; if (!d || d.id !== event.pointerId) return;
    if (!d.moved) { if (Math.hypot(event.clientX - d.screen[0], event.clientY - d.screen[1]) < 6) return; d.moved = true; if (["move", "corner", "edge"].includes(d.type)) { d.before = copy(this.house); this.remember(); } }
    if (d.type === "pan") { this.box = { ...this.box, x: this.box.x - (point[0] - d.from[0]), y: this.box.y - (point[1] - d.from[1]) }; return; }
    if (d.type === "draw") { this.drawing = [this.drawing![0], snap(this.floor, point)]; return; }
    const s = this.selected; if (!s) return;
    // Always start from how it was, so nothing drifts away from the grid.
    this.house = copy(d.before!); const dx = point[0] - d.from[0], dy = point[1] - d.from[1], floor = this.floor;
    if (s.type === "room") {
      const room = this.thing("room", s.id) as Room;
      if (d.type === "corner") moveCorner(floor, room, d.index!, snap(floor, [room.points[d.index!][0] + dx, room.points[d.index!][1] + dy], 0.1, room.id));
      else if (d.type === "edge") { const p = room.points[d.index!], q = room.points[(d.index! + 1) % room.points.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n: Vec = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], along = dx * n[0] + dy * n[1], to = snap(floor, [p[0] + n[0] * along, p[1] + n[1] * along], 0.1, room.id), by = (to[0] - p[0]) * n[0] + (to[1] - p[1]) * n[1]; moveEdge(floor, room, d.index!, n[0] * by, n[1] * by); }
      else { const p = room.points[0], to = snap(floor, [p[0] + dx, p[1] + dy], 0.1, room.id); this.shift(to[0] - p[0], to[1] - p[1]); }
    } else { const thing = this.thing(s.type, s.id) as unknown as { x: number; y: number }; this.moveTo(s.type, thing, [thing.x + dx, thing.y + dy]); }
    this.changed(true);
  };
  private planUp = (event: PointerEvent) => {
    this.fingers.delete(event.pointerId); if (this.pinch) { if (!this.fingers.size) this.pinch = undefined; return; }
    const d = this.drag; if (!d || d.id !== event.pointerId) return; this.drag = undefined; const point = this.at(event);
    if (d.type === "draw") {
      const [a, b] = this.drawing || []; this.drawing = undefined;
      if (a && b && Math.abs(a[0] - b[0]) >= 0.5 && Math.abs(a[1] - b[1]) >= 0.5) { const [x0, x1] = [Math.min(a[0], b[0]), Math.max(a[0], b[0])], [y0, y1] = [Math.min(a[1], b[1]), Math.max(a[1], b[1])]; this.addRoom([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], this.tool?.type === "outdoor"); }
      else this.notice = this.s("Drag from one corner of the room to the opposite one.", "Sleep van de ene hoek van de kamer naar de hoek ertegenover."); return;
    }
    if (d.moved) { if (d.before) this.changed(); return; }
    if (this.tool?.type === "shape") {
      const p = snap(this.floor, point), points = this.drawing || []; if (points.length > 2 && Math.hypot(p[0] - points[0][0], p[1] - points[0][1]) < Math.max(0.25, 14 / this.scale)) this.close(); else if (!points.length || Math.hypot(p[0] - points.at(-1)![0], p[1] - points.at(-1)![1]) > 0.05) this.drawing = [...points, p]; return;
    }
    if (this.tool?.type === "measure") { const points = [...(this.drawing || []), point]; this.drawing = points; return; }
    if (this.tool) { this.put(point); return; }
    if (d.type === "pan") { const data = (event.composedPath()[0] as SVGElement)?.dataset ? this.under(event) : undefined; this.select(data); }
  };
  private under(event: PointerEvent): Selection | undefined { const point = this.at(event), room = this.floor.rooms.filter(room => inside(point, room.points)).sort((a, b) => Math.abs(area(a.points)) - Math.abs(area(b.points)))[0]; return room ? { type: "room", id: room.id } : undefined; }
  private close() { const points = this.drawing; this.drawing = undefined; if (points && points.length > 2) this.addRoom(points); }
  private wheel = (event: WheelEvent) => { event.preventDefault(); this.zoom(event.deltaY > 0 ? 1.12 : 0.89, this.at(event)); };
  private corner(room: Room, index: number, add: boolean) { this.edit(() => { if (add) { const p = room.points[index], q = room.points[(index + 1) % room.points.length]; room.points.splice(index + 1, 0, [round((p[0] + q[0]) / 2, 0.1), round((p[1] + q[1]) / 2, 0.1)]); } else if (room.points.length > 3) room.points.splice(index, 1); }); }

  /** How a door opens: hinges at one side, and to which side of the wall. */
  private doorLines(o: Opening, l: number, side: number, t: number, px: number) {
    const way = o.flip ? -1 : 1, up = -side * (o.swing ? -1 : 1), arc = (x: number, r: number, way: number) => svg`<path d=${`M${x} 0 l0 ${up * r} a${r} ${r} 0 0 ${way * up < 0 ? 1 : 0} ${way * r} ${-up * r}`} fill="none" stroke-width=${px * 1.4}></path>`;
    if (o.kind === "door" || o.kind === "frontdoor" || o.kind === "gardendoor") return arc(-way * l / 2, l, way);
    if (o.kind === "doubledoor" || o.kind === "french") return svg`${arc(-l / 2, l / 2, 1)}${arc(l / 2, l / 2, -1)}`;
    if (o.kind === "slidingdoor") { const y = up * (t / 2 + 0.05); return svg`<path d=${`M${-l / 2} ${y}H${l / 2}M${way * l / 2} ${y}h${way * l * 0.6}m${-way * 0.12} -.08l${way * 0.12} .08l${-way * 0.12} .08`} fill="none" stroke-width=${px * 1.8}></path>`; }
    if (o.kind === "glassdoor") return svg`<path d=${`M${-way * l * 0.4} 0h${way * l * 0.3}m${-way * 0.1} -.07l${way * 0.1} .07l${-way * 0.1} .07`} fill="none" stroke-width=${px * 1.6}></path>`;
    return nothing;
  }
  private drawPlan() {
    const { x, y, w } = this.box, h = w * this.planSize[1] / this.planSize[0], px = 1 / this.scale, floor = this.floor, s = this.selected, runs = wallRuns(floor), placed = placeOpenings(floor, runs), points = (list: Vec[]) => list.map(p => p.join(",")).join(" "), finger = matchMedia("(pointer:coarse)").matches ? 15 : 9;
    const chosen = s?.type === "room" ? floor.rooms.find(room => room.id === s.id) : undefined, size = (value: number) => value.toLocaleString(this.language, { maximumFractionDigits: 2 });
    const text = (at: Vec, value: string, cls: string, big = 12) => svg`<text class=${cls} x=${at[0]} y=${at[1]} font-size=${big * px}>${value}</text>`;
        return html`<svg viewBox=${`${x} ${y} ${w} ${h}`} @pointerdown=${this.planDown} @pointermove=${this.planMove} @pointerup=${this.planUp} @pointercancel=${this.planUp} @wheel=${this.wheel} class=${this.tool ? "plan placing" : "plan"} aria-label=${this.s("Floor plan", "Plattegrond")}>
      <defs><pattern id="fine" width=".5" height=".5" patternUnits="userSpaceOnUse"><path d="M.5 0H0V.5" fill="none" class="grid" stroke-width=${px * 0.6}></path></pattern><pattern id="coarse" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#fine)"></rect><path d="M5 0H0V5" fill="none" class="grid" stroke-width=${px * 1.6}></path></pattern></defs>
      <rect x=${x} y=${y} width=${w} height=${h} fill="url(#coarse)"></rect>
      ${(() => { const a = -(this.house.north || 0) * Math.PI / 180, cx = x + w - 34 * px, cy = y + 34 * px, vx = Math.sin(a), vy = -Math.cos(a); return svg`<g class="north" pointer-events="none"><circle cx=${cx} cy=${cy} r=${18 * px}></circle><path transform=${`translate(${cx} ${cy}) rotate(${-(this.house.north || 0)}) scale(${px})`} d="M0 -14 L6 6 L0 2 L-6 6 Z"></path><text x=${cx + vx * 27 * px} y=${cy + vy * 27 * px + 3.5 * px} font-size=${10 * px}>N</text></g>`; })()}
      ${floor.underlay ? svg`<image href=${floor.underlay.src} x=${floor.underlay.x} y=${floor.underlay.y} width=${floor.underlay.width} height=${floor.underlay.width / floor.underlay.ratio} opacity=".55" preserveAspectRatio="none"></image>` : nothing}
      ${[...floor.rooms].sort((a, b) => Number(!!b.outdoor) - Number(!!a.outdoor)).map(room => svg`<polygon class=${`room ${room.outdoor ? "outdoor" : ""} ${s?.id === room.id ? "chosen" : ""}`} data-type="room" data-id=${room.id} points=${points(room.points)} fill=${floorKinds[room.floor].color} stroke-width=${px * 1.5}></polygon>`)}
      ${runs.map(run => svg`<line class="wall" x1=${run.a[0]} y1=${run.a[1]} x2=${run.b[0]} y2=${run.b[1]} stroke-width=${run.exterior ? 0.24 : 0.12} stroke-linecap="square"></line>`)}
      ${[...floor.items].sort((a, b) => baseOf(a, floor.height) + a.h * 0.01 - baseOf(b, floor.height) - b.h * 0.01).filter(item => item.kind !== "solar" || this.group === "roof" || s?.id === item.id).map(item => { const { w: iw, d: id } = item, high = baseOf(item, floor.height) > 1.4 || ["pergola", "parasol", "solar"].includes(item.kind), line = px * 1.4, kind = itemKinds[item.kind], bend = item.kind === "cornersofa" ? Math.min(0.95, id * 0.55) : item.kind === "loungeset" ? 0.75 : item.kind === "cornerdesk" ? 0.7 : item.kind === "cornercabinet" ? 0.6 : item.kind === "cornerstairs" ? 0.9 : 0;
        const round = ["pouf", "roundcoffee", "sidetable", "roundrug", "oval", "roundtable", "barstool", "watertank", "robotvacuum", "spiral", "roundcolumn", "plant", "palm", "vase", "christmastree", "tree", "conifer", "shrub", "parasol", "firepit", "hottub", "pond", "trampoline", "rainbarrel", "smoke", "vent", "accesspoint", "ceilingfan", "fan", "purifier", "smartspeaker", "dogbed", "laundrybasket", "freebath"].includes(item.kind);
        return svg`<g data-type="item" data-id=${item.id} class=${`item ${high ? "high" : ""} ${kind?.over ? "over" : ""} ${s?.id === item.id ? "chosen" : ""}`} transform=${`translate(${item.x} ${item.y}) rotate(${item.angle})${item.flip ? " scale(-1 1)" : ""}`}>${Math.min(iw, id) < 24 * px ? svg`<rect class="touch" x=${-Math.max(iw / 2, 12 * px)} y=${-Math.max(id / 2, 12 * px)} width=${Math.max(iw, 24 * px)} height=${Math.max(id, 24 * px)}></rect>` : nothing}${kind?.over ? svg`<rect class="edge" x=${-iw / 2} y=${-id / 2} width=${iw} height=${id} stroke-width=${22 * px}></rect>` : nothing}${item.kind === "device" ? svg`<circle r=".2" stroke-width=${line} fill="#4f7fb5"></circle>`
          : bend ? svg`<path class="shape" d=${`M${-iw / 2} ${-id / 2}H${iw / 2}V${-id / 2 + bend}H${-iw / 2 + bend}V${id / 2}H${-iw / 2}Z`} fill=${item.color} stroke-width=${line}></path>`
          : round ? svg`<ellipse class="shape" rx=${iw / 2} ry=${id / 2} fill=${item.color} stroke-width=${line}></ellipse>`
          : svg`<rect x=${-iw / 2} y=${-id / 2} width=${iw} height=${id} rx=${Math.min(0.05, id / 3)} fill=${item.color} stroke-width=${line}></rect>${kind?.wall && id > 0.2 ? svg`<line x1=${-iw / 2 + 0.06} x2=${iw / 2 - 0.06} y1=${-id / 2 + 0.07} y2=${-id / 2 + 0.07} stroke-width=${px * 2}></line>` : nothing}`}</g>`; })}
      ${placed.map(({ opening: o, run, from, to, x: ox, y: oy }) => { const l = to - from, a = Math.atan2(run.dir[1], run.dir[0]) * 180 / Math.PI, side = Math.sign(-run.dir[1] * run.out[0] + run.dir[0] * run.out[1]) || 1, t = run.exterior ? 0.24 : 0.12; return svg`<g data-type="opening" data-id=${o.id} class=${`opening ${s?.id === o.id ? "chosen" : ""}`} transform=${`translate(${ox} ${oy}) rotate(${a})`}><rect class="touch" x=${-l / 2} y=${-Math.max(0.2, 14 * px)} width=${l} height=${Math.max(0.4, 28 * px)}></rect><rect class=${o.kind} x=${-l / 2} y=${-t / 2 - 0.01} width=${l} height=${t + 0.02} stroke-width=${px * 1.2}></rect>${this.doorLines(o, l, side, t, px)}${covers(o).map(cover => { if (!cover) return nothing; const at = side * (coverKinds[cover.kind].outside ? 0.2 : -0.2); return svg`<line class="cover" x1=${-l / 2} x2=${l / 2} y1=${at} y2=${at} stroke-width=${px * 3}></line>`; })}</g>`; })}
      ${floor.lamps.map(lamp => svg`<g data-type="lamp" data-id=${lamp.id} class=${`lamp ${s?.id === lamp.id || lampEntities(lamp).some(id => this.groupOpen?.entities.includes(id)) ? "chosen" : ""} ${lampEntities(lamp).length ? "" : "loose"}`} transform=${`translate(${lamp.x} ${lamp.y}) rotate(${lamp.angle})`}><circle class="touch" r=${Math.max(0.2, 15 * px)}></circle>${isLine(lamp.kind) ? svg`<rect x=${-lamp.length / 2} y="-.05" width=${lamp.length} height=".1" rx=".05" stroke-width=${px * 1.5}></rect>` : svg`<circle r=${Math.max(0.1, 6 * px)} stroke-width=${px * 1.8}></circle>`}${sideways(lamp) && isLine(lamp.kind) ? svg`<line x1="0" x2="0" y1="0" y2=".35" stroke-width=${px * 2}></line>` : nothing}${lamp.kind === "wall" || lamp.kind === "updown" || sideways(lamp) && !isLine(lamp.kind) ? svg`<line x1="0" x2=".35" y1="0" y2="0" stroke-width=${px * 2}></line>` : nothing}</g>`)}
      ${s?.type === "roof" || this.group === "roof" ? floor.roofs.map(roof => svg`<g data-type="roof" data-id=${roof.id} class=${`roof ${s?.id === roof.id ? "chosen" : ""}`} transform=${`translate(${roof.x} ${roof.y}) rotate(${roof.angle})`}><rect x=${-roof.w / 2} y=${-roof.d / 2} width=${roof.w} height=${roof.d} stroke-width=${px * 2}></rect>${roof.kind === "gable" || roof.kind === "hip" ? svg`<line x1=${-roof.w / 2} x2=${roof.w / 2} y1="0" y2="0" stroke-width=${px * 2}></line>` : nothing}</g>`) : nothing}
      ${floor.rooms.map(room => { const [a, b] = center(room.points); return svg`${text([a, b], roomName(room, this.registry), "name", 13)}${text([a, b + 15 * px], `${size(Math.abs(area(room.points)))} m²`, "size", 11)}`; })}
      ${chosen ? svg`${chosen.points.map((p, i) => { const q = chosen.points[(i + 1) % chosen.points.length], m: Vec = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]), turn = Math.sign(area(chosen.points)) || 1, n: Vec = [(q[1] - p[1]) / l * turn, -(q[0] - p[0]) / l * turn]; return svg`${text([m[0] + n[0] * 24 * px, m[1] + n[1] * 24 * px + 4 * px], `${size(l)} m`, "size", 12)}<rect class="handle" data-handle=${`edge:${i}`} x=${m[0] - finger * px} y=${m[1] - finger * px * 0.55} width=${finger * 2 * px} height=${finger * 1.1 * px} rx=${4 * px} stroke-width=${px * 2} transform=${`rotate(${Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI} ${m[0]} ${m[1]})`} @dblclick=${() => this.corner(chosen, i, true)}></rect>`; })}${chosen.points.map((p, i) => svg`<circle class="handle" data-handle=${`corner:${i}`} cx=${p[0]} cy=${p[1]} r=${finger * 0.8 * px} stroke-width=${px * 2} @dblclick=${() => this.corner(chosen, i, false)}></circle>`)}` : nothing}
      ${this.drawing?.length ? this.tool?.type === "shape" || this.tool?.type === "measure" ? svg`<polyline class="draw" points=${points([...this.drawing, ...(this.pointer && !(this.tool.type === "measure" && this.drawing.length > 1) ? [this.pointer] : [])])} stroke-width=${px * 2.5}></polyline>${this.drawing.map(p => svg`<circle class="handle" cx=${p[0]} cy=${p[1]} r=${5 * px} stroke-width=${px * 2}></circle>`)}` : this.drawing[1] ? svg`<rect class="draw" x=${Math.min(this.drawing[0][0], this.drawing[1][0])} y=${Math.min(this.drawing[0][1], this.drawing[1][1])} width=${Math.abs(this.drawing[0][0] - this.drawing[1][0])} height=${Math.abs(this.drawing[0][1] - this.drawing[1][1])} stroke-width=${px * 2.5}></rect>${text([(this.drawing[0][0] + this.drawing[1][0]) / 2, (this.drawing[0][1] + this.drawing[1][1]) / 2], `${size(Math.abs(this.drawing[0][0] - this.drawing[1][0]))} × ${size(Math.abs(this.drawing[0][1] - this.drawing[1][1]))} m`, "name", 14)}` : nothing : nothing}
    </svg>`;
  }

  /* ---- fields ---- */
  private number(label: string, value: number, set: (value: number) => void, { step = 0.1, min = 0.05, max = 100, unit = "m" } = {}) {
    return html`<label class="field"><span>${label}</span><span class="unit"><input type="number" step=${step} min=${min} max=${max} .value=${String(Math.round(value * 100) / 100)} @change=${(e: Event) => { const v = Number((e.target as HTMLInputElement).value); if (Number.isFinite(v)) this.edit(() => set(Math.min(Math.max(v, min), max))); }}><i>${unit}</i></span></label>`;
  }
  private text(label: string, value: string, set: (value: string) => void, max = 80) { return html`<label class="field"><span>${label}</span><input maxlength=${max} .value=${value} @change=${(e: Event) => this.edit(() => set((e.target as HTMLInputElement).value.trim()))}></label>`; }
  private choose<T extends string>(label: string, value: T | "", options: [T | "", string][], set: (value: T | "") => void, wide = false) { return html`<label class=${wide ? "field wide" : "field"}><span>${label}</span><select @change=${(e: Event) => this.edit(() => set((e.target as HTMLSelectElement).value as T))}>${options.map(([id, name]) => html`<option value=${id} ?selected=${id === value}>${name}</option>`)}</select></label>`; }
  private color(label: string, value: string, set: (value: string) => void) { return html`<label class="field"><span>${label}</span><input type="color" .value=${value} @change=${(e: Event) => this.edit(() => set((e.target as HTMLInputElement).value))}></label>`; }
  private check(label: string, value: boolean, set: (value: boolean) => void) { return html`<label class="tick"><input type="checkbox" .checked=${value} @change=${(e: Event) => this.edit(() => set((e.target as HTMLInputElement).checked))}><span>${label}</span></label>`; }
  /** Which way a lamp shines: down, sideways or up, or anything in between. */
  private aiming(lamp: Lamp) {
    if (!canAim(lamp.kind)) return nothing;
    const kind = lampKinds[lamp.kind], own = lamp.kind === "updown" ? this.s("Up and down", "Omhoog en omlaag") : lamp.kind === "wall" ? this.s("Normal", "Gewoon") : kind.beam >= 330 ? this.s("All around", "Rondom") : "";
    // Most lamps shine down by themselves; the others have a way of their own next to the three.
    const now = lamp.tilt ?? (own ? undefined : 0), turn = (tilt?: number) => { if (tilt === undefined) { delete lamp.tilt; lamp.beam = kind.beam; } else { lamp.tilt = tilt; if (lamp.beam >= 330) lamp.beam = 120; } };
    const option = (label: string, icon: string, tilt?: number) => html`<button class=${now === tilt ? "active" : ""} aria-pressed=${now === tilt} @click=${() => this.edit(() => turn(tilt))}><ha-icon icon=${icon}></ha-icon>${label}</button>`;
    return html`<div class="field wide"><span>${this.s("Shines", "Straalt")}</span><div class="row" role="group" aria-label=${this.s("Shines", "Straalt")}>${own ? option(own, lamp.kind === "updown" ? "mdi:arrow-up-down" : "mdi:lightbulb-on-outline") : nothing}${option(this.s("Down", "Omlaag"), "mdi:arrow-down", 0)}${option(this.s("Sideways", "Opzij"), "mdi:arrow-right", 90)}${option(this.s("Up", "Omhoog"), "mdi:arrow-up", 180)}</div></div>
      ${now === undefined ? nothing : this.number(this.s("Tilt", "Kanteling"), now, v => turn(v), { step: 15, min: 0, max: 180, unit: "°" })}
      ${sideways(lamp) ? html`<div class="field"><span>${this.s("Turn", "Draaien")}</span><div class="row"><button @click=${() => this.edit(() => lamp.angle = (lamp.angle + (isLine(lamp.kind) ? 180 : 45)) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>${isLine(lamp.kind) ? this.s("Other side", "Andere kant") : "45°"}</button></div></div>` : nothing}`;
  }
  private findLinks() { this.selected = undefined; this.tool = undefined; this.linking = { list: proposals(this.house, this.states, this.registry), off: new Set() }; }
  /** One suggestion in words: what, where, and to what. */
  private describe(p: Proposal): [string, string, string] {
    const floor = this.house.floors.find(floor => floor.id === p.floor)!, where = (x: number, y: number) => { const room = roomAt(floor, [x, y]); return room ? roomName(room, this.registry) : floor.name; }, name = (kind?: { en: string; nl: string }) => kind ? this.nl ? kind.nl : kind.en : "";
    if (p.type === "room") { const room = floor.rooms.find(room => room.id === p.id)!; return ["mdi:floor-plan", this.s(`Room ${room.name}`, `Kamer ${room.name}`), this.s(`area ${this.registry?.areas?.[p.area]?.name || p.area}`, `ruimte ${this.registry?.areas?.[p.area]?.name || p.area}`)]; }
    if (p.type === "sensor") { const room = floor.rooms.find(room => room.id === p.id)!; return ["mdi:thermometer", this.s(`Temperature in ${this.areaName(room)}`, `Temperatuur in ${this.areaName(room)}`), nameOf(this.states, p.entity)]; }
    if (p.type === "air") { const room = floor.rooms.find(room => room.id === p.id)!; return ["mdi:air-filter", this.s(`Air in ${this.areaName(room)}`, `Lucht in ${this.areaName(room)}`), p.entities.map(id => nameOf(this.states, id)).join(", ")]; }
    if (p.type === "item") { const item = floor.items.find(item => item.id === p.id)!; return [itemKinds[item.kind]?.icon || "mdi:devices", this.s(`${name(itemKinds[item.kind])} in ${where(item.x, item.y)}`, `${name(itemKinds[item.kind])} in ${where(item.x, item.y)}`), nameOf(this.states, p.entity)]; }
    if (p.type === "lamp") { const lamps = floor.lamps.filter(lamp => p.ids.includes(lamp.id)), first = lamps[0]; return [lampKinds[first.kind].icon, `${lamps.length > 1 ? `${lamps.length}× ` : ""}${name(lampKinds[first.kind])} ${this.s("in", "in")} ${where(first.x, first.y)}`, nameOf(this.states, p.entity)]; }
    const placed = placeOpenings(floor).find(placed => placed.opening.id === p.id)!, cover = covers(placed.opening)[p.index]!;
    return [coverKinds[cover.kind].icon, `${name(coverKinds[cover.kind])} ${this.s("in", "in")} ${where(placed.x - placed.run.out[0] * 0.3, placed.y - placed.run.out[1] * 0.3)}`, nameOf(this.states, p.entity)];
  }
  /** A suggestion for one thing, right under its device. */
  private suggestion(id: string) {
    const found = proposals(this.house, this.states, this.registry).find(p => p.type === "item" && p.id === id); if (!found || found.type !== "item") return nothing;
    return html`<div class="field wide"><span>${this.s("Suggestion", "Voorstel")}</span><button class="suggest" @click=${() => this.edit(() => accept(this.house, found))}><ha-icon icon="mdi:auto-fix"></ha-icon><span>${nameOf(this.states, found.entity)}</span></button></div>`;
  }
  private areaName(room: Room) { return roomName(room, this.registry); }
  private linkFields(linking: { list: Proposal[]; off: Set<string> }) {
    const on = linking.list.filter(p => !linking.off.has(keyOf(p))), close = () => this.linking = undefined;
    if (!linking.list.length) return html`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Nothing found that is clear enough. Link rooms to an area of Home Assistant first: then lamps, machines and shutters in them are found by their area. Names help too, such as \"Washing machine\" or \"Kitchen spots\".", "Niets gevonden dat duidelijk genoeg is. Koppel eerst kamers aan een ruimte van Home Assistant: dan worden lampen, machines en rolluiken erin gevonden via hun ruimte. Namen helpen ook, zoals \"Wasmachine\" of \"Keuken spots\".")}</p><button class="wide" @click=${close}>OK</button>`;
    return html`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Untick what is not right. Nothing is saved until you press Save.", "Haal het vinkje weg bij wat niet klopt. Er wordt pas iets bewaard als je op Opslaan drukt.")}</p>
      <div class="links wide">${linking.list.map(p => { const [icon, what, to] = this.describe(p), key = keyOf(p), ticked = !linking.off.has(key); return html`<label class="link"><input type="checkbox" .checked=${ticked} @change=${(e: Event) => { const off = new Set(linking.off); if ((e.target as HTMLInputElement).checked) off.delete(key); else off.add(key); this.linking = { ...linking, off }; }}><ha-icon icon=${icon}></ha-icon><span><b>${what}</b><small>${to}</small></span></label>`; })}</div>
      <div class="row wide"><button class="primary" ?disabled=${!on.length} @click=${() => { this.edit(() => { for (const p of on) accept(this.house, p); }); this.notice = this.s(`${on.length} linked. Check them in the house and press Save.`, `${on.length} gekoppeld. Kijk ze na in het huis en druk op Opslaan.`); close(); }}><ha-icon icon="mdi:link-variant"></ha-icon>${this.s(`Link ${on.length}`, `${on.length} koppelen`)}</button><button @click=${close}>${this.s("Cancel", "Annuleren")}</button></div>`;
  }
  /** Find a device of Home Assistant by its name. */
  private entity(key: string, label: string, value: string | undefined, domains: string[], set: (value: string) => void): TemplateResult {
    const open = this.picker?.key === key, words = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean);
    const found = open ? Object.values(this.states).filter(item => item && (!domains.length || domains.includes(item.entity_id.split(".")[0]))).map(item => ({ id: item!.entity_id, name: nameOf(this.states, item!.entity_id) })).filter(item => words.every(word => `${item.name} ${item.id}`.toLowerCase().includes(word))).sort((a, b) => a.name.localeCompare(b.name, this.language)) : [];
    return html`<div class="field wide"><span>${label}</span>${open ? html`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker!.query} @input=${(e: Event) => this.picker = { key, query: (e.target as HTMLInputElement).value }}>
        <div class="found">${value ? html`<button @click=${() => { this.picker = undefined; this.edit(() => set("")); }}><ha-icon icon="mdi:link-off"></ha-icon>${this.s("No device", "Geen apparaat")}</button>` : nothing}${found.slice(0, 40).map(item => html`<button class=${item.id === value ? "active" : ""} @click=${() => { this.picker = undefined; this.edit(() => set(item.id)); }}><span><b>${item.name}</b><small>${item.id}</small></span></button>`)}${found.length ? nothing : html`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div>`
      : html`<button class=${value ? "pickbtn active" : "pickbtn"} @click=${async () => { this.picker = { key, query: "" }; await this.updateComplete; this.renderRoot.querySelector<HTMLInputElement>("input[autofocus]")?.focus(); }}><ha-icon icon=${value ? "mdi:link-variant" : "mdi:link-variant-plus"}></ha-icon><span>${value ? this.states[value] ? nameOf(this.states, value) : `${value} (${this.s("not found", "niet gevonden")})` : this.s("Choose a device", "Apparaat kiezen")}</span></button>`}</div>`;
  }
  /** The gas of a boiler, split into heating and hot water: by a rule, or by entities that say it (EMS-ESP). */
  private gasFields(item: Item): TemplateResult {
    const gas = item.gas, mode = gas?.mode, states = this.states;
    const meters = Object.values(states).filter(state => state && state.entity_id.startsWith("sensor.") && state.attributes.device_class === "gas").map(state => state!.entity_id);
    const choose = (next?: "rule" | "entity") => { if (!next) { delete item.gas; return; } item.gas = { meter: gas?.meter || meters[0] || "", ...(gas || {}), mode: next }; if (next === "rule" && !item.gas.climates?.length) { const aircos = new Set(this.house.floors.flatMap(f => f.items).filter(i => i.kind === "airco").map(i => i.entity)); const climates = Object.keys(states).filter(id => id.startsWith("climate.") && !aircos.has(id) && !/airco|warmtepomp|heat ?pump|\bac\b/i.test(`${id} ${states[id]?.attributes?.friendly_name || ""}`)); if (climates.length) item.gas.climates = climates; } };
    const option = (label: string, icon: string, value?: "rule" | "entity") => html`<button class=${mode === value ? "active" : ""} aria-pressed=${mode === value} @click=${() => this.edit(() => choose(value))}><ha-icon icon=${icon}></ha-icon>${label}</button>`;
    const set = (change: Partial<NonNullable<Item["gas"]>>) => { const next = { ...item.gas!, ...change } as NonNullable<Item["gas"]>; for (const key of Object.keys(next) as (keyof typeof next)[]) if (next[key] === "" || (Array.isArray(next[key]) && !(next[key] as string[]).length)) delete next[key]; item.gas = next; };
    const total = (kind: string) => { const value = states[`sensor.family_home_gas_${kind}`]; return value && !["unavailable", "unknown"].includes(value.state) ? `${Number(value.state).toFixed(2).replace(".", ",")} m³` : undefined; };
    const climates = gas?.climates || [];
    return html`<h3 class="wide">${this.s("Gas: heating and hot water", "Gas: verwarming en warm water")}</h3>
      <div class="row wide" role="group" aria-label=${this.s("Split the gas", "Gas verdelen")}>${option(this.s("Off", "Uit"), "mdi:close", undefined)}${option(this.s("By a rule", "Via voorwaarde"), "mdi:thermostat", "rule")}${option(this.s("By entities", "Via entiteit"), "mdi:chip", "entity")}</div>
      ${!gas ? html`<p class="muted wide">${this.s("Splits the gas of the meter into heating and hot water, in two meters of their own that Home Assistant keeps the history of.", "Verdeelt het gas van de meter in verwarming en warm water, in twee eigen meters waarvan Home Assistant de geschiedenis bewaart.")}</p>` : html`
        ${this.entity("gasmeter", this.s("Gas meter", "Gasmeter"), gas.meter || undefined, ["sensor"], v => set({ meter: v }))}
        ${mode === "rule" ? html`${[...climates, ""].slice(0, 20).map((id, i) => this.entity(`gasclimate${i}`, i ? "" : this.s("Heating while one of these thermostats heats", "Verwarming als een van deze thermostaten verwarmt"), id || undefined, ["climate"], v => { const list = [...climates]; if (v) list[i] = v; else list.splice(i, 1); set({ climates: [...new Set(list.filter(Boolean))] }); }))}
          ${this.entity("gaspower", this.s("Power of the boiler (if you like)", "Vermogen van de ketel (mag leeg)"), gas.power || undefined, ["sensor"], v => set({ power: v }))}
          ${gas.power ? this.number(this.s("Burns from", "Brandt vanaf"), gas.watts ?? 30, v => set({ watts: v }), { step: 5, min: 0, max: 1000, unit: "W" }) : nothing}
          <p class="muted wide">${gas.power ? this.s("Gas while a thermostat heats counts as heating; the boiler burning while none heats counts as hot water.", "Gas terwijl een thermostaat verwarmt telt als verwarming; brandt de ketel terwijl er geen verwarmt, dan is het warm water.") : this.s("Gas while a thermostat heats counts as heating, all other gas as hot water. Cooking on gas counts as hot water too.", "Gas terwijl een thermostaat verwarmt telt als verwarming, al het andere gas als warm water. Koken op gas telt dan ook als warm water.")}</p>`
        : html`${this.entity("gasheating", this.s("Heating active", "Verwarming actief"), gas.heating || undefined, ["binary_sensor", "switch", "input_boolean"], v => set({ heating: v }))}
          ${this.entity("gastap", this.s("Hot water active", "Warm water actief"), gas.tapwater || undefined, ["binary_sensor", "switch", "input_boolean"], v => set({ tapwater: v }))}
          <p class="muted wide">${this.s("With EMS-ESP: heating active and tapwater active of the boiler. The gas is shared out by how long each was on.", "Met EMS-ESP: heating active en tapwater active van de ketel. Het gas wordt verdeeld naar hoe lang elk aan stond.")}</p>`}
        <p class="muted wide">${this.s("Two meters: Gas heating and Gas hot water. They count from saving. To see them over the years, add them to the Energy dashboard of Home Assistant as gas instead of the main gas meter, or it counts twice.", "Twee meters: Gas verwarming en Gas warm water. Ze tellen vanaf het opslaan. Wil je ze over de jaren zien, zet ze dan als gas in het Energie-dashboard van Home Assistant in plaats van de gewone gasmeter, anders telt het dubbel.")}${total("heating") ? html` ${this.s("So far", "Tot nu")}: ${total("heating")} ${this.s("heating", "verwarming")}, ${total("hot_water")} ${this.s("hot water", "warm water")}.` : nothing}</p>`}`;
  }
  /** The air sensors of a room: whole devices (an air quality meter with all its sensors) or single sensors. */
  private airField(room: Room): TemplateResult {
    const key = `air-${room.id}`, open = this.picker?.key === key, chosen = room.air || [], words = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), entries = this.registry?.entities || {}, devices = this.registry?.devices || {};
    const set = (list: string[]) => this.edit(() => { const clean = [...new Set(list)].slice(0, 8); if (clean.length) room.air = clean; else delete room.air; });
    const kindName = (id: string) => { const kind = airKind(this.states[id]); return kind ? ({ co2: "CO₂", pm25: "PM2.5", pm10: "PM10", voc: "VOC", aqi: "AQI", humidity: this.s("humidity", "vochtigheid") } as Record<string, string>)[kind] : ""; };
    const shown = (id: string) => !entries[id]?.hidden && !entries[id]?.entity_category;
    const sensors = Object.keys(this.states).filter(id => id.startsWith("sensor.") && shown(id) && airKind(this.states[id]));
    const byDevice = new Map<string, string[]>(); for (const id of sensors) { const device = entries[id]?.device_id; if (device) byDevice.set(device, [...(byDevice.get(device) || []), id]); }
    const fits = (text: string) => words.every(word => text.toLowerCase().includes(word));
    const deviceRows = open ? [...byDevice].map(([id, list]) => ({ id, list: list.filter(entity => !chosen.includes(entity)), name: devices[id]?.name_by_user || devices[id]?.name || id })).filter(row => row.list.length && fits(`${row.name} ${row.list.join(" ")}`)).sort((a, b) => a.name.localeCompare(b.name, this.language)) : [];
    const loose = open ? [...sensors, ...(words.length ? Object.keys(this.states).filter(id => id.startsWith("sensor.") && shown(id) && !airKind(this.states[id])) : [])].filter(id => !chosen.includes(id) && fits(`${nameOf(this.states, id)} ${id}`)).sort((a, b) => nameOf(this.states, a).localeCompare(nameOf(this.states, b), this.language)) : [];
    return html`<div class="field wide"><span>${this.s("Air quality (CO₂, fine dust, VOC, humidity)", "Luchtkwaliteit (CO₂, fijnstof, VOC, vochtigheid)")}</span>
      ${chosen.length ? html`<ul class="chips">${chosen.map(id => html`<li><ha-icon icon="mdi:air-filter"></ha-icon><span class="two"><b>${this.states[id] ? nameOf(this.states, id) : id}</b><small>${[kindName(id), this.states[id] ? `${this.states[id]!.state} ${this.states[id]!.attributes.unit_of_measurement || ""}`.trim() : this.s("not found", "niet gevonden")].filter(Boolean).join(" · ")}</small></span><button class="round" aria-label=${this.s(`Remove ${nameOf(this.states, id)}`, `${nameOf(this.states, id)} verwijderen`)} @click=${() => set(chosen.filter(other => other !== id))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : nothing}
      ${chosen.length >= 8 ? nothing : open ? html`<input autofocus placeholder=${this.s("Search a device or sensor", "Zoek een apparaat of sensor")} .value=${this.picker!.query} @input=${(e: Event) => this.picker = { key, query: (e.target as HTMLInputElement).value }}>
        <div class="found">${deviceRows.map(row => html`<button @click=${() => { this.picker = undefined; set([...chosen, ...row.list]); }}><ha-icon icon="mdi:devices"></ha-icon><span><b>${row.name}</b><small>${this.s(`Device · ${row.list.length} sensors: `, `Apparaat · ${row.list.length} sensoren: `)}${row.list.map(kindName).join(", ")}</small></span></button>`)}
          ${loose.slice(0, 40).map(id => html`<button @click=${() => { this.picker = undefined; set([...chosen, id]); }}><ha-icon icon="mdi:air-filter"></ha-icon><span><b>${nameOf(this.states, id)}</b><small>${[kindName(id), id].filter(Boolean).join(" · ")}</small></span></button>`)}
          ${deviceRows.length || loose.length ? nothing : html`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}<button @click=${() => this.picker = undefined}>${this.s("Cancel", "Annuleren")}</button></div>`
        : html`<button class="pickbtn" @click=${async () => { this.picker = { key, query: "" }; await this.updateComplete; this.renderRoot.querySelector<HTMLInputElement>("input[autofocus]")?.focus(); }}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("Add a device or sensor", "Apparaat of sensor toevoegen")}</span></button>`}</div>`;
  }
  /** Choose several lamps and groups: what is chosen, and a search field to add more. */
  private several(key: string, label: string, chosen: string[], groups: boolean, set: (value: string[]) => void, first: string[] = []): TemplateResult {
    const open = this.picker?.key === key, words = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), kinds = ["light", "switch", "input_boolean", ...(groups ? ["group"] : [])], own = groups ? (this.house.groups || []).map(groupRef) : [], home = new Set(homeGroups(this.states).map(state => state.entity_id));
    const kind = (ref: string) => ref.startsWith("group:") ? this.s("Own group", "Eigen groep") : home.has(ref) ? this.s("Group in Home Assistant", "Groep in Home Assistant") : ref, name = (ref: string) => rowOf(ref, this.house, this.states)?.name || ref;
    const rank = (ref: string) => ref.startsWith("group:") ? 0 : first.includes(ref) ? 1 : home.has(ref) ? 2 : ref.startsWith("light.") ? 3 : 4;
    const found = open ? [...own, ...Object.keys(this.states).filter(id => kinds.includes(id.split(".")[0]) && (!id.startsWith("group.") || home.has(id)))].filter(ref => !chosen.includes(ref)).map(ref => ({ ref, name: name(ref) })).filter(item => words.every(word => `${item.name} ${kind(item.ref)} ${item.ref}`.toLowerCase().includes(word))).sort((a, b) => rank(a.ref) - rank(b.ref) || a.name.localeCompare(b.name, this.language)) : [];
    return html`<div class="field wide"><span>${label}</span>${chosen.length ? html`<ul class="chips">${chosen.map(ref => html`<li><ha-icon icon=${ref.startsWith("group:") || home.has(ref) ? "mdi:lightbulb-group-outline" : "mdi:lightbulb-outline"}></ha-icon><span>${name(ref)}${ref.startsWith("group:") || this.states[ref] ? nothing : ` (${this.s("not found", "niet gevonden")})`}</span><button class="round" aria-label=${this.s(`Remove ${name(ref)}`, `${name(ref)} weghalen`)} @click=${() => this.edit(() => set(chosen.filter(id => id !== ref)))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : html`<p class="muted">${this.s("Nothing chosen yet.", "Nog niets gekozen.")}</p>`}
      ${open ? html`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker!.query} @input=${(e: Event) => this.picker = { key, query: (e.target as HTMLInputElement).value }}><div class="found">${found.slice(0, 60).map(({ ref, name }) => html`<button @click=${() => this.edit(() => set([...chosen, ref]))}><span><b>${name}</b><small>${kind(ref)}</small></span></button>`)}${found.length ? nothing : html`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div><button @click=${() => this.picker = undefined}>${this.s("Finished choosing", "Klaar met kiezen")}</button>`
      : html`<button class="pickbtn" @click=${async () => { this.picker = { key, query: "" }; await this.updateComplete; this.renderRoot.querySelector<HTMLInputElement>("input[autofocus]")?.focus(); }}><ha-icon icon="mdi:plus"></ha-icon><span>${groups ? this.s("Add a lamp or group", "Lamp of groep toevoegen") : this.s("Add a lamp", "Lamp toevoegen")}</span></button>`}</div>`;
  }
  private groupFields(group: LampGroup) {
    return html`<h3>${this.s("Group of lamps", "Lampgroep")}</h3><label class="field wide"><span>${this.s("Name", "Naam")}</span><input maxlength="80" .value=${group.name} @change=${(e: Event) => { const name = (e.target as HTMLInputElement).value.trim(); if (name) this.edit(() => group.name = name); }}></label>
      ${this.several(`group/${group.id}`, this.s("Lamps in this group", "Lampen in deze groep"), group.entities, false, v => group.entities = v)}<p class="muted wide">${this.s("Or tap the lamps on the plan or in 3D. Tap again to take one out.", "Of tik de lampen aan op de plattegrond of in 3D. Nog eens tikken haalt ze eruit.")}</p>
      <div class="row"><button class="danger" @click=${() => this.dropGroup(group)}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete group", "Groep verwijderen")}</button></div>`;
  }
  /** What a tap on the room shows. */
  private roomLights(room: Room) {
    const own = automatic(room, this.floor, this.house, this.states, this.registry), names = own.map(ref => rowOf(ref, this.house, this.states)?.name || ref);
    return html`<h3>${this.s("Tap on this room", "Tik op deze kamer")}</h3>${this.check(this.s("Choose which lamps you see", "Zelf kiezen welke lampen je ziet"), !!room.lights, v => { if (v) room.lights = own; else delete room.lights; })}
      ${room.lights ? this.several(`lights/${room.id}`, this.s("Lamps and groups", "Lampen en groepen"), room.lights, true, v => room.lights = v, own) : html`<p class="muted wide">${names.length ? this.s(`Automatic: ${names.join(", ")}.`, `Automatisch: ${names.join(", ")}.`) : this.s("Automatic: the lamps in this room. There are none yet with a device.", "Automatisch: de lampen in deze kamer. Er is er nog geen gekoppeld.")}</p>`}`;
  }
  private tryIt(label: string, key: string, start: number) { return html`<label class="field wide"><span>${label}</span><input type="range" min="0" max="100" .value=${String(Math.round((this.tryout.get(key) ?? start) * 100))} @input=${(e: Event) => { this.tryout.set(key, Number((e.target as HTMLInputElement).value) / 100); this.light(); }}></label>`; }

  private properties() {
    const s = this.selected, floor = this.floor, name = (value: { en: string; nl: string }) => this.nl ? value.nl : value.en, names = <T extends string>(kinds: Record<string, { en: string; nl: string }>) => Object.entries(kinds).map(([id, kind]): [T, string] => [id as T, name(kind)]);
    if (this.linking) return this.linkFields(this.linking);
    const lit = this.groupOpen; if (lit) return this.groupFields(lit);
    if (this.button) return this.buttonFields(this.button);
    const thing = s && this.thing(s.type, s.id); if (!s || !thing) return this.floorFields();
    const tools = html`<div class="row">${s.type !== "room" && s.type !== "roof" ? html`<button @click=${() => this.duplicate()}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button>` : nothing}<button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
    if (s.type === "room") {
      const room = thing as Room, square = room.points.length === 4 && [0, 1].every(i => Math.abs(Math.abs(room.points[i][0] - room.points[i + 1][0]) * Math.abs(room.points[i][1] - room.points[i + 1][1])) < 1e-6), xs = room.points.map(p => p[0]), ys = room.points.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const side = (axis: 0 | 1, edge: number) => room.points.findIndex((p, i) => p[axis] === edge && room.points[(i + 1) % 4][axis] === edge);
      const areas = Object.values(this.registry?.areas || {}).filter((area): area is { area_id: string; name: string } => !!area).sort((a, b) => a.name.localeCompare(b.name, this.language));
      return html`<h3>${room.outdoor ? this.s("Outdoor area", "Buitenruimte") : this.s("Room", "Kamer")}</h3>${areas.length || room.area ? html`<label class="field wide"><span>${this.s("Area in Home Assistant", "Ruimte in Home Assistant")}</span><select @change=${(e: Event) => { const id = (e.target as HTMLSelectElement).value; this.edit(() => { if (id) { room.area = id; room.name = (this.registry?.areas?.[id]?.name || room.name).slice(0, 80); } else delete room.area; }); }}><option value="" ?selected=${!room.area}>${this.s("Not linked, own name", "Niet gekoppeld, eigen naam")}</option>${areas.map(area => html`<option value=${area.area_id} ?selected=${area.area_id === room.area}>${area.name}</option>`)}${room.area && !this.registry?.areas?.[room.area] ? html`<option value=${room.area} selected>${room.name} (${this.s("not found", "niet gevonden")})</option>` : nothing}</select></label>` : nothing}
        ${room.area ? nothing : html`<div class="wide">${this.text(this.s("Name", "Naam"), room.name, v => room.name = v || room.name)}</div>`}${this.check(this.s("Hide the name in the house", "Naam verbergen in het huis"), !!room.hidden, v => { if (v) room.hidden = true; else delete room.hidden; })}
        ${square ? html`${this.number(this.s("Width", "Breedte"), x1 - x0, v => moveEdge(floor, room, side(0, x1), v - (x1 - x0), 0), { min: 0.5 })}${this.number(this.s("Depth", "Diepte"), y1 - y0, v => moveEdge(floor, room, side(1, y1), 0, v - (y1 - y0)), { min: 0.5 })}` : nothing}
        ${this.choose<RoomFloor>(this.s("Floor", "Vloer"), room.floor, names<RoomFloor>(floorKinds), v => room.floor = v as RoomFloor)}${room.outdoor ? nothing : this.color(this.s("Walls", "Muren"), room.wall, v => room.wall = v)}
        ${this.entity("sensor", this.s("Temperature", "Temperatuur"), room.sensor, ["sensor", "climate"], v => room.sensor = v)}
        ${room.outdoor ? nothing : html`${this.airField(room)}<p class="muted wide">${this.s("When the air is bad, the room gets a colored haze in the house, with what to do about it.", "Is de lucht slecht, dan krijgt de kamer een gekleurde waas in het huis, met advies wat je eraan doet.")}</p>`}
        ${this.roomLights(room)}
        <p class="muted wide">${this.s("Drag a side or a corner. Double-click a side to add a corner, and a corner to remove it.", "Sleep aan een zijde of hoek. Dubbelklik op een zijde voor een extra hoek, en op een hoek om die weg te halen.")}</p>${tools}`;
    }
    if (s.type === "opening") {
      const o = thing as Opening, glass = hasGlass(o.kind), moves = isDoor(o.kind) || o.kind === "french" || o.kind === "gardendoor" || o.kind === "glassdoor", hinged = moves && o.kind !== "slidingdoor" && o.kind !== "glassdoor", two = o.kind === "doubledoor" || o.kind === "french";
      // Turned around, a door is shown open for a moment, or there would be nothing to see.
      const turn = (icon: string, label: string, key: "flip" | "swing") => html`<button class=${o[key] ? "active" : ""} aria-pressed=${!!o[key]} @click=${() => { this.tryout.set(`${o.id}/open`, 1); this.edit(() => o[key] = !o[key]); }}><ha-icon icon=${icon}></ha-icon>${label}</button>`;
      const cover = (outside: boolean) => {
        const slot = coverSlot(o, outside), one = slot && o[slot], index = slot === "cover2" ? 1 : 0, kinds = Object.entries(coverKinds).filter(([, kind]) => !!kind.outside === outside).map(([id, kind]): [CoverKind, string] => [id as CoverKind, name(kind)]);
        return html`${this.choose<CoverKind>(outside ? this.s("Outside: shutter or awning", "Buiten: rolluik of zonwering") : this.s("Inside: curtain or blind", "Binnen: gordijn of jaloezie"), one?.kind || "", [["", this.s("None", "Geen")], ...kinds], v => setCover(o, outside, v), true)}
          ${one ? html`${this.entity(slot, name(coverKinds[one.kind]), one.entity, ["cover"], v => one.entity = v)}${this.offerButton(one.entity)}${this.check(this.s("Open and closed are swapped", "Open en dicht zijn omgedraaid"), !!one.invert, v => one.invert = v)}${this.tryIt(this.s("Try out: open to closed", "Uitproberen: open naar dicht"), `${o.id}/${index}`, 0)}` : nothing}`;
      };
      return html`<h3>${name(openingKinds[o.kind])}</h3>${this.choose<OpeningKind>(this.s("Kind", "Soort"), o.kind, names<OpeningKind>(openingKinds), v => o.kind = v as OpeningKind, true)}${this.number(this.s("Width", "Breedte"), o.width, v => o.width = v, { min: 0.3, max: 12 })}${this.number(this.s("Height", "Hoogte"), o.height, v => o.height = Math.min(v, floor.height - o.sill), { min: 0.3, max: 8 })}${this.number(this.s("Above the floor", "Boven de vloer"), o.sill, v => o.sill = Math.min(v, floor.height - 0.3), { min: 0, max: 6 })}
        ${moves ? html`<div class="field wide"><span>${this.s("Mirror", "Spiegelen")}</span><div class="row mirrors">${two ? nothing : turn("mdi:flip-horizontal", hinged ? this.s("Hinges left/right", "Scharnier links/rechts") : this.s("Slides left/right", "Schuift links/rechts"), "flip")}${o.kind === "glassdoor" ? nothing : turn("mdi:flip-vertical", hinged ? this.s("Opens in/out", "Opent naar binnen/buiten") : this.s("Other side of the wall", "Andere kant van de muur"), "swing")}</div></div>` : nothing}
        ${canHaveBars(o.kind) ? this.check(this.s("Small panes", "Ruitjes"), !!o.bars, v => o.bars = v) : nothing}
        ${o.kind === "garage" || moves ? this.tryIt(this.s("Try out: closed to open", "Uitproberen: dicht naar open"), `${o.id}/open`, o.open ? 1 : 0) : nothing}
        ${o.kind === "gap" ? nothing : this.entity("contact", o.kind === "garage" ? this.s("Garage door", "Garagedeur") : this.s("Open/closed sensor", "Open/dicht-sensor"), o.entity, o.kind === "garage" ? ["cover"] : ["binary_sensor", "cover"], v => o.entity = v)}
        ${moves && !o.entity ? this.check(this.s("Usually open", "Staat meestal open"), !!o.open, v => { this.tryout.delete(`${o.id}/open`); o.open = v; }) : nothing}
        ${glass ? html`${cover(true)}${cover(false)}` : nothing}${tools}`;
    }
    if (s.type === "lamp") {
      const lamp = thing as Lamp, ceiling = lamp.z < 0;
      return html`<h3>${name(lampKinds[lamp.kind])}</h3>${this.offerButton(lampEntities(lamp)[0])}${this.entity("lamp", lamp.kind === "column" ? this.s("Whole lamp or group (optional)", "Hele lamp of groep (mag leeg)") : this.s("Lamp in Home Assistant", "Lamp in Home Assistant"), lamp.entity, ["light", "switch", "input_boolean"], v => lamp.entity = v)}
        ${lampEntities(lamp).length ? html`<div class="field wide"><span>${this.s("In groups", "In groepen")}</span><div class="row">${(this.house.groups || []).map(group => { const inside = lampEntities(lamp).every(id => group.entities.includes(id)); return html`<button class=${inside ? "active" : ""} aria-pressed=${inside} @click=${() => this.edit(() => { const ids = lampEntities(lamp); group.entities = inside ? group.entities.filter(id => !ids.includes(id)) : [...new Set([...group.entities, ...ids])]; })}>${group.name}</button>`; })}<button @click=${() => this.openGroup(this.newGroup(lampEntities(lamp)).id)}><ha-icon icon="mdi:plus"></ha-icon>${this.s("New group", "Nieuwe groep")}</button></div></div>` : nothing}
        ${this.choose<LampKind>(this.s("Kind", "Soort"), lamp.kind, names<LampKind>(lampKinds), v => { const { z, beam, lumen, length, tilt } = lampKinds[v as LampKind]; Object.assign(lamp, { kind: v, z, beam, lumen, length }); if (tilt === undefined) delete lamp.tilt; else lamp.tilt = tilt; if (v === "column") lamp.parts = Array(6).fill(""); else delete lamp.parts; })}
        ${lamp.kind === "column" ? html`${this.number(this.s("Number of bulbs", "Aantal lampen"), lamp.parts?.length || 1, v => lamp.parts = Array.from({ length: Math.round(v) }, (_, i) => lamp.parts?.[i] || ""), { step: 1, min: 1, max: 6, unit: "" })}${(lamp.parts || []).map((id, i, all) => this.entity(`bulb${i}`, `${this.s("Bulb", "Lamp")} ${i + 1}${i ? i === all.length - 1 ? this.s(" (bottom)", " (onderste)") : "" : this.s(" (top)", " (bovenste)")}`, id, ["light", "switch", "input_boolean"], v => { lamp.parts = lamp.parts!.map((old, k) => k === i ? v : old); }))}` : nothing}
        ${this.aiming(lamp)}${lamp.beam < 330 && (lamp.kind !== "wall" || lamp.tilt !== undefined) ? this.number(this.s("Beam", "Stralingshoek"), lamp.beam, v => lamp.beam = v, { step: 5, min: 10, max: 180, unit: "°" }) : nothing}${this.number(this.s("Light output", "Lichtopbrengst"), lamp.lumen, v => lamp.lumen = v, { step: 50, min: 10, max: 20000, unit: "lm" })}
        ${this.number(ceiling ? this.s("Below the ceiling", "Onder het plafond") : this.s("Height", "Hoogte"), Math.abs(lamp.z), v => lamp.z = ceiling ? -Math.max(v, 0.01) : v, { step: 0.05, min: 0.01, max: 8 })}
        ${isLine(lamp.kind) ? this.number(this.s("Length", "Lengte"), lamp.length, v => lamp.length = v, { min: 0.2, max: 30 }) : nothing}${isLine(lamp.kind) || lamp.kind === "wall" || lamp.kind === "updown" || sideways(lamp) ? this.number(this.s("Turned", "Gedraaid"), lamp.angle, v => lamp.angle = v, { step: 15, min: -360, max: 360, unit: "°" }) : nothing}${tools}`;
    }
    if (s.type === "item") {
      const item = thing as Item, kind = itemKinds[item.kind];
      return html`<h3>${kind ? name(kind) : item.kind}</h3>${item.kind === "device" ? html`${this.text(this.s("Name", "Naam"), item.name || "", v => item.name = v)}${this.text(this.s("Icon", "Icoon"), item.icon || "", v => { if (!v || /^[a-z0-9]+:[a-z0-9-]+$/.test(v)) item.icon = v; else this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan."); })}` : nothing}
        ${kind?.device ? this.entity("item", this.s("Device", "Apparaat"), item.entity, Array.isArray(kind.device) ? kind.device : [], v => item.entity = v) : nothing}${kind?.device && !item.entity ? this.suggestion(item.id) : nothing}
        ${item.kind === "boiler" ? this.gasFields(item) : nothing}
        ${MACHINES.includes(item.kind) ? html`<p class="muted wide">${this.s("Choose the status of WashData or of the machine's own integration, or its smart plug. The drum turns while it runs.", "Kies de status van WashData of van de eigen integratie van de machine, of de slimme stekker. De trommel draait zolang hij loopt.")}</p>` : nothing}
        ${item.kind.includes("airco") ? html`<div class="field wide"><span>${this.s("Try out", "Uitproberen")}</span><div class="seg" role="group" aria-label=${this.s("Try out", "Uitproberen")}>${([[0, "mdi:power", this.s("Off", "Uit")], [1, "mdi:fire", this.s("Heat", "Warm")], [2, "mdi:snowflake", this.s("Cool", "Koel")]] as [number, string, string][]).map(([at, icon, label]) => { const on = (this.tryout.get(`${item.id}/air`) ?? 2) === at; return html`<button class=${on ? "active" : ""} aria-pressed=${on} @click=${() => { this.tryout.set(`${item.id}/air`, at); this.light(); this.requestUpdate(); }}><ha-icon icon=${icon}></ha-icon>${label}</button>`; })}</div></div>` : nothing}
        ${item.kind === "device" ? nothing : html`${this.number(this.s("Width", "Breedte"), item.w, v => item.w = v, { step: 0.05, max: 40 })}${this.number(this.s("Depth", "Diepte"), item.d, v => item.d = v, { step: 0.05, min: 0.02, max: 40 })}`}${this.number(this.s("Height", "Hoogte"), item.h, v => item.h = v, { step: 0.05, min: 0.01, max: 12 })}${this.number(this.s("Above the floor", "Boven de vloer"), baseOf(item, floor.height), v => item.z = v, { step: 0.05, min: 0, max: 10 })}
        ${item.kind === "device" ? nothing : html`${this.number(this.s("Turned", "Gedraaid"), item.angle, v => item.angle = v, { step: 15, min: -360, max: 360, unit: "°" })}${this.color(this.s("Color", "Kleur"), item.color, v => item.color = v)}`}
        <div class="row"><button @click=${() => this.edit(() => item.angle = (item.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button>${item.kind === "device" ? nothing : html`<button class=${item.flip ? "active" : ""} aria-pressed=${!!item.flip} @click=${() => this.edit(() => item.flip = !item.flip)}><ha-icon icon="mdi:flip-horizontal"></ha-icon>${this.s("Mirror", "Spiegelen")}</button>`}</div>${tools}`;
    }
    const roof = thing as Roof;
    return html`<h3>${this.s("Roof", "Dak")}</h3>${this.choose<Roof["kind"]>(this.s("Kind", "Soort"), roof.kind, [["gable", this.s("Gable roof", "Zadeldak")], ["hip", this.s("Hip roof", "Schilddak")], ["shed", this.s("Sloping roof", "Lessenaarsdak")], ["flat", this.s("Flat roof", "Plat dak")]], v => roof.kind = v as Roof["kind"])}
      ${this.number(this.s("Along the ridge", "Langs de nok"), roof.w, v => roof.w = v, { min: 0.5 })}${this.number(this.s("Across", "Dwars"), roof.d, v => roof.d = v, { min: 0.5 })}${roof.kind === "flat" ? nothing : this.number(this.s("Slope", "Helling"), roof.pitch, v => roof.pitch = v, { step: 1, min: 5, max: 70, unit: "°" })}${this.color(this.s("Color", "Kleur"), roof.color, v => roof.color = v)}${this.check(this.s("Chimney", "Schoorsteen"), !!roof.chimney, v => roof.chimney = v)}
      <div class="row"><button @click=${() => this.edit(() => roof.angle = (roof.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button></div>${tools}`;
  }
  /** Where the 3D picture starts on every device: turn it here the way you want it, and take that over. */
  private takeStart() {
    const start = this.scene?.start, view = this.view === "outside" ? "outside" : "cut"; if (!start) return;
    this.edit(() => { this.house.start = { ...this.house.start, [view]: start }; }); this.notice = this.s("This is the start position now, on every device. Press Save to keep it.", "Dit is nu de startpositie, op elk apparaat. Druk op Opslaan om het te bewaren.");
  }
  private look(view: View) { this.view = view; if (this.mode === "plan") this.mode = window.innerWidth < 900 ? "solid" : "both"; this.scene?.setView(view); this.light(); this.mark(); }
  private startFields() {
    const view = this.view === "outside" ? "outside" : "cut", now = this.house.start?.[view];
    const drop = () => { const { [view]: _, ...rest } = this.house.start || {}; if (Object.keys(rest).length) this.house.start = rest; else delete this.house.start; }, change = (part: Partial<Start>) => { this.house.start = { ...this.house.start, [view]: { ...now!, ...part } }; this.scene?.look(); };
    return html`<h3>${this.s("Start position of the 3D", "Startpositie van de 3D")}</h3><p class="muted wide">${this.s("Turn, tilt and zoom the house in the 3D picture the way you want to see it, and take that over. Every device then opens like that.", "Draai, kantel en zoom het huis in het 3D-beeld zoals je het wilt zien, en neem dat over. Elk apparaat opent dan zo.")}</p>
      <div class="field wide"><span>${this.s("For the view", "Voor de weergave")}</span><div class="seg" role="group" aria-label=${this.s("For the view", "Voor de weergave")}>${([["cut", this.s("Above", "Boven")], ["outside", this.s("Outside", "Buiten")]] as [View, string][]).map(([id, label]) => html`<button class=${view === id ? "active" : ""} aria-pressed=${view === id} @click=${() => this.look(id)}>${label}</button>`)}</div></div>
      <button class="primary wide" ?disabled=${!this.scene} @click=${() => { if (this.view === "inside" || this.mode === "plan") { this.look(view); this.notice = this.s("Turn the house the way you want it, and press again.", "Draai het huis zoals je het wilt, en druk nog eens."); } else this.takeStart(); }}><ha-icon icon="mdi:rotate-3d-variant"></ha-icon>${this.s("Use as start position", "Gebruik als startpositie")}</button>
      ${now ? html`${this.number(this.s("Turned", "Gedraaid"), now.turn, v => change({ turn: v }), { step: 5, min: -180, max: 180, unit: "°" })}${this.number(this.s("Tilted", "Gekanteld"), now.tilt, v => change({ tilt: v }), { step: 5, min: 0, max: view === "outside" ? 87 : 71, unit: "°" })}<div class="row"><button @click=${() => this.look(view)}><ha-icon icon="mdi:eye-outline"></ha-icon>${this.s("Look", "Bekijken")}</button><button @click=${() => { this.edit(drop); this.scene?.look(); }}><ha-icon icon="mdi:restore"></ha-icon>${this.s("Standard", "Standaard")}</button></div>` : html`<p class="muted wide">${this.s("Not set yet: it starts straight from the front.", "Nog niet ingesteld: hij begint recht van voren.")}</p>`}`;
  }
  private floorFields() {
    const floor = this.floor, house = this.house, under = floor.underlay;
    return html`<h3>${this.s("Link with Home Assistant", "Koppelen met Home Assistant")}</h3><p class="muted wide">${this.s("Find the areas of the rooms and the devices of lamps, machines and shutters by their names and areas. You see everything first.", "Zoek de ruimtes van de kamers en de apparaten van lampen, machines en rolluiken op naam en ruimte. Je ziet alles eerst.")}</p><button class="primary wide" @click=${() => this.findLinks()}><ha-icon icon="mdi:auto-fix"></ha-icon>${this.s("Link automatically", "Automatisch koppelen")}</button>
      <h3>${this.s("Floor", "Verdieping")}</h3>${this.text(this.s("Name", "Naam"), floor.name, v => floor.name = v || floor.name)}${this.number(this.s("Height of the ceiling", "Hoogte van het plafond"), floor.height, v => floor.height = v, { step: 0.05, min: 1.5, max: 8 })}
      <div class="field wide"><span>${this.s("Drawing to trace", "Tekening om over te trekken")}</span><div class="row"><label class="filebtn"><ha-icon icon="mdi:image-plus-outline"></ha-icon>${under ? this.s("Other picture", "Andere foto") : this.s("Choose a picture", "Foto kiezen")}<input type="file" accept="image/*" @change=${this.picture}></label>${under ? html`<button @click=${() => this.edit(() => delete floor.underlay)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : nothing}</div></div>
      ${under ? html`${this.number(this.s("Width of the picture", "Breedte van de foto"), under.width, v => under.width = v, { min: 1, max: 300 })}<button class="wide" @click=${() => { this.tool = { type: "measure" }; this.drawing = []; }}><ha-icon icon="mdi:tape-measure"></ha-icon>${this.s("Set to scale with a known length", "Op schaal zetten met een bekende maat")}</button>` : nothing}
      ${this.startFields()}
      <h3>${this.s("Names of rooms", "Namen van kamers")}</h3>${this.check(this.s("Show the names in the house", "Namen tonen in het huis"), house.names !== false, v => { if (v) delete house.names; else house.names = false; })}
      <h3>${this.s("Outside of the house", "Buitenkant van het huis")}</h3>${this.choose<House["outside"]["wall"]>(this.s("Walls", "Gevel"), house.outside.wall, [["brick", this.s("Brick", "Baksteen")], ["plaster", this.s("Plaster", "Stucwerk")], ["boards", this.s("Boards", "Hout")]], v => { house.outside.wall = v as House["outside"]["wall"]; })}${this.color(this.s("Color of the walls", "Kleur van de gevel"), house.outside.color, v => house.outside.color = v)}${this.color(this.s("Window frames", "Kozijnen"), house.outside.frame, v => house.outside.frame = v)}${this.color(this.s("Outer doors", "Buitendeuren"), house.outside.door, v => house.outside.door = v)}
      <h3>${this.s("North and the sun", "Noorden en de zon")}</h3>${this.compassDial()}${this.number(this.s("Direction of the top of the plan", "Richting van de bovenkant van de plattegrond"), house.north, v => house.north = v, { step: 5, min: 0, max: 359, unit: "°" })}<p class="muted wide">${this.s("Turn the N to where north is on your plan. 0 is north at the top, 90 east, 180 south. The sun shines into the rooms from where it really is.", "Draai de N naar waar het noorden op je plattegrond is. 0 is noord boven, 90 oost, 180 zuid. De zon schijnt dan van de echte kant de kamers in.")}</p>
      <h3>${this.s("Weather in 3D", "Weer in 3D")}</h3>${this.choose(this.s("Weather", "Weer"), house.weather === "off" ? "off" : house.weather ? "entity" : "auto", [["auto", this.s("Automatic", "Automatisch")], ["entity", this.s("Choose", "Kiezen")], ["off", this.s("Off", "Uit")]], v => { if (v === "auto") delete house.weather; else if (v === "off") house.weather = "off"; else house.weather = weatherEntity(this.states) || "off"; })}
      ${house.weather && house.weather !== "off" ? this.entity("weather", this.s("Weather entity", "Weer-entiteit"), house.weather, ["weather"], v => { if (v) house.weather = v; else delete house.weather; }) : nothing}
      <p class="muted wide">${house.weather === "off" ? this.s("The sky follows only the sun.", "De lucht volgt alleen de zon.") : this.s(`Clouds, rain, snow, fog and thunder in the picture, from ${nameOf(this.states, weatherEntity(this.states, house.weather) || "") || this.s("the weather of Home Assistant", "het weer van Home Assistant")}. Rain and snow move, which costs a tablet a bit more power.`, `Wolken, regen, sneeuw, mist en onweer in het beeld, uit ${nameOf(this.states, weatherEntity(this.states, house.weather) || "") || "het weer van Home Assistant"}. Regen en sneeuw bewegen; dat kost een tablet iets meer stroom.`)}</p>
      ${house.floors.length > 1 ? html`<button class="danger wide" @click=${() => { if (confirm(this.s(`Delete ${floor.name} with everything on it?`, `${floor.name} verwijderen, met alles erop?`))) this.edit(() => { house.floors = house.floors.filter(f => f !== floor); this.openFloor(house.floors[0].id); this.scene?.setHouse(house); }); }}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete this floor", "Deze verdieping verwijderen")}</button>` : nothing}${this.fileSection()}`;
  }
  /** A dial on the plan: drag the N to where north is. */
  private compassDial() {
    const north = this.house.north || 0, turn = -north, nl = this.language.startsWith("nl"), letters = nl ? ["N", "O", "Z", "W"] : ["N", "E", "S", "W"];
    const set = (e: PointerEvent) => { const box = (e.currentTarget as SVGElement).getBoundingClientRect(), dx = e.clientX - box.left - box.width / 2, dy = e.clientY - box.top - box.height / 2; if (Math.hypot(dx, dy) < 8) return; const angle = Math.atan2(dx, -dy) * 180 / Math.PI, value = Math.round((((-angle) % 360) + 360) % 360 / 5) * 5 % 360; if (value !== this.house.north) this.edit(() => { this.house.north = value; }); };
    return html`<div class="dial wide"><svg viewBox="-60 -60 120 120" role="slider" aria-label=${this.s("Direction of north", "Richting van het noorden")} aria-valuemin="0" aria-valuemax="359" aria-valuenow=${north} tabindex="0"
      @pointerdown=${(e: PointerEvent) => { (e.currentTarget as SVGElement).setPointerCapture(e.pointerId); set(e); }} @pointermove=${(e: PointerEvent) => { if (e.buttons) set(e); }}
      @keydown=${(e: KeyboardEvent) => { const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? -5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? 5 : 0; if (step) { e.preventDefault(); this.edit(() => { this.house.north = ((north + step) % 360 + 360) % 360; }); } }}>
      <circle r="56" class="ring"></circle><rect x="-17" y="-13" width="34" height="26" rx="3" class="house"></rect><text y="4" class="top">${this.s("plan", "plan")}</text><path d="M-6 -13 L0 -21 L6 -13" class="house"></path>
      <g transform=${`rotate(${turn})`}>${letters.map((l, i) => svg`<g transform=${`rotate(${i * 90}) translate(0 -43)`}><circle r=${i ? 9 : 11} class=${i ? "pt" : "pt n"}></circle><text y="4" transform=${`rotate(${-i * 90 - turn})`} class=${i ? "lt" : "lt n"}>${l}</text></g>`)}</g></svg></div>`;
  }
  private fileSection() {
    return html`<h3>${this.s("House file", "Huisbestand")}</h3><div class="row wide"><label class="filebtn"><ha-icon icon="mdi:file-import-outline"></ha-icon>${this.s("Import", "Importeren")}<input type="file" accept=".json,application/json" @change=${this.importHouse}></label><button ?disabled=${isEmpty(this.house)} @click=${() => this.download(new Blob([houseFile(this.house)], { type: "application/json" }), "family-home.json")}><ha-icon icon="mdi:file-export-outline"></ha-icon>${this.s("Export", "Exporteren")}</button><button ?disabled=${this.busy || isEmpty(this.house)} @click=${() => this.download3d()}><ha-icon icon="mdi:cube-send"></ha-icon>${this.s("Download 3D", "3D downloaden")}</button></div>`;
  }
  private importHouse = async (event: Event) => {
    const input = event.target as HTMLInputElement, file = input.files?.[0]; input.value = ""; if (!file) return;
    try {
      if (file.size > 15_000_000) throw new Error(this.s("the file is too large", "het bestand is te groot"));
      const house = parseHouseFile(await file.text());
      if (!isEmpty(this.house) && !confirm(this.s("Replace the house by the one in this file? Nothing is saved until you press Save.", "Het huis vervangen door dat uit dit bestand? Er wordt niets opgeslagen tot je op Opslaan drukt."))) return;
      this.edit(() => { this.house = house; this.floorId = house.floors[0].id; this.selected = undefined; this.tool = undefined; this.drawing = undefined; });
      this.scene?.setHouse(this.house); this.light(); this.fit();
      this.notice = this.s("Imported. Check the house and press Save.", "Geïmporteerd. Controleer het huis en druk op Opslaan.");
    } catch (error) { this.notice = `${this.s("This file cannot be imported", "Dit bestand kan niet worden geïmporteerd")}: ${(error as Error).message}`; }
  };
  private async download3d() {
    this.busy = true;
    try { const { houseGlb } = await import("./export-3d"); this.download(new Blob([await houseGlb(this.house)], { type: "model/gltf-binary" }), "family-home.glb"); }
    catch (error) { console.error(error); this.notice = this.s("The 3D file could not be made.", "Het 3D-bestand kon niet worden gemaakt."); }
    finally { this.busy = false; }
  }
  private download(blob: Blob, name: string) {
    const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = name; link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }
  private picture = async (event: Event) => {
    const input = event.target as HTMLInputElement, file = input.files?.[0]; input.value = ""; if (!file) return;
    try {
      const image = await createImageBitmap(file); let size = Math.min(1400 / Math.max(image.width, image.height), 1), src = "";
      for (let quality = 0.82; ; quality -= 0.12) { const canvas = document.createElement("canvas"); canvas.width = Math.max(1, Math.round(image.width * size)); canvas.height = Math.max(1, Math.round(image.height * size)); const c = canvas.getContext("2d")!; c.fillStyle = "#fff"; c.fillRect(0, 0, canvas.width, canvas.height); c.drawImage(image, 0, 0, canvas.width, canvas.height); src = canvas.toDataURL("image/jpeg", quality); if (src.length < 900000 || quality < 0.4) break; size *= 0.85; }
      this.edit(() => this.floor.underlay = { src, x: 0, y: 0, width: 10, ratio: image.width / image.height }); this.fit();
    } catch { this.notice = this.s("This picture cannot be opened.", "Deze foto kan niet worden geopend."); }
  };
  private setScale(event: Event) {
    event.preventDefault(); const [a, b] = this.drawing || [], real = Number((this.renderRoot.querySelector("#real") as HTMLInputElement).value), under = this.floor.underlay; if (!a || !b || !under || !(real > 0)) return;
    const k = real / Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.01); this.edit(() => { under.x = round(a[0] - (a[0] - under.x) * k, 0.001); under.y = round(a[1] - (a[1] - under.y) * k, 0.001); under.width = Math.min(Math.max(under.width * k, 0.1), 500); }); this.tool = undefined; this.drawing = undefined;
  }

  private openFloor(id: string) { this.floorId = id; this.selected = undefined; this.drawing = undefined; this.scene?.setFloor(id); this.light(); this.fit(); }
  private addFloor() {
    this.edit(() => { const under = this.floor, floor = emptyFloor(this.s(`Floor ${this.house.floors.length}`, `Verdieping ${this.house.floors.length}`)); if (confirm(this.s(`Start with the outline of ${under.name}?`, `Beginnen met de omtrek van ${under.name}?`))) { const [a, b, c, d] = bounds({ rooms: under.rooms.filter(room => !room.outdoor) }); floor.rooms.push({ id: newId(), name: this.s("Room", "Kamer"), points: [[a, b], [c, b], [c, d], [a, d]], floor: "wood", wall: "#ece7de" }); } this.house.floors.push(floor); this.scene?.setHouse(this.house); this.openFloor(floor.id); });
  }
  private async store(force = false) {
    this.busy = true; this.conflict = false;
    try { const result = await this.save(this.house, force ? undefined : this.base); if (result.error === "changed") this.conflict = true; else if (result.error) this.notice = this.s("Saving did not work. Your work is still here; try again.", "Opslaan is niet gelukt. Je werk staat hier nog; probeer het opnieuw."); else { this.base = result.revision ?? this.base; this.dirty = false; kept = undefined; this.notice = this.s("Saved", "Opgeslagen"); } }
    finally { this.busy = false; }
  }
  private discard() { if (!confirm(this.s("Go back to the saved house? Your changes are lost.", "Terug naar het opgeslagen huis? Je wijzigingen gaan verloren."))) return; kept = undefined; this.undo = []; this.redo = []; this.house = this.saved ? copy(this.saved) : emptyHouse(this.s("Ground floor", "Begane grond")); this.base = this.revision; this.floorId = this.house.floors[0].id; this.selected = undefined; this.conflict = false; this.scene?.setHouse(this.house); this.light(); this.fit(); this.dirty = false; }
  private take(tool: Tool) { this.buttonId = undefined; const same = JSON.stringify(tool) === JSON.stringify(this.tool); this.tool = same ? undefined : tool; this.drawing = undefined; this.notice = ""; this.selected = undefined; this.mark(); if (!same && ["room", "outdoor", "shape"].includes(tool.type) && this.mode === "solid") this.mode = "plan"; }

  private palette() {
    const on = (tool: Tool) => JSON.stringify(tool) === JSON.stringify(this.tool), narrow = window.innerWidth <= 900;
    const button = (tool: Tool, icon: string, label: string, picture?: string) => html`<button class=${on(tool) ? "tool active" : "tool"} aria-pressed=${on(tool)} title=${label} @click=${() => this.take(tool)}>${picture ? html`<img src=${picture} alt="" draggable="false">` : html`<ha-icon icon=${icon}></ha-icon>`}<span>${label}</span></button>`;
    const entry = (item: Entry) => button(item.tool, item.icon, this.nl ? item.nl : item.en, item.tool.type === "item" ? thumb(item.tool.kind) : undefined);
    const field = html`<label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder=${this.s("Search everything", "Zoek in alles")} aria-label=${this.s("Search everything", "Zoek in alles")} .value=${this.search} @input=${(e: Event) => this.search = (e.target as HTMLInputElement).value}></label>`;
    if (this.search.trim()) { const found = findEntries(this.search).slice(0, 40); return html`${field}<div class="tools">${found.map(entry)}</div>${found.length ? nothing : html`<p class="muted">${this.s("Nothing found. Try another word, or use Block.", "Niets gevonden. Probeer een ander woord, of gebruik Blok.")}</p>`}`; }
    const groups: [string, string, string][] = [["rooms", "mdi:floor-plan", this.s("Rooms", "Kamers")], ...categories.map(({ id, icon, en, nl }): [string, string, string] => [id, icon, this.nl ? nl : en]), ["roof", "mdi:home-roof", this.s("Roof", "Dak")]]; groups.splice(groups.findIndex(([id]) => id === "lamps") + 1, 0, ["groups", "mdi:lightbulb-group-outline", this.s("Groups of lamps", "Lampgroepen")], ["buttons", "mdi:gesture-tap-button", this.s("Buttons on the screen", "Knoppen op het scherm")]);
    const tools = () => html`<div class="tools">${this.group === "rooms" ? html`${button({ type: "room" }, "mdi:vector-square", this.s("Rectangular room", "Rechte kamer"))}${button({ type: "shape" }, "mdi:vector-polygon", this.s("Room with more corners", "Kamer met meer hoeken"))}${button({ type: "outdoor" }, "mdi:pine-tree", this.s("Garden or terrace", "Tuin of terras"))}`
      : this.group === "groups" ? this.groupList()
      : this.group === "buttons" ? this.buttonList()
      : this.group !== "roof" ? categories.find(({ id }) => id === this.group)?.entries.map(entry)
      : html`<button class="tool" ?disabled=${!this.floor.rooms.length} @click=${() => this.edit(() => { const roof = roofFor(this.floor); this.floor.roofs.push(roof); this.selected = { type: "roof", id: roof.id }; if (this.view === "cut") { this.view = "outside"; this.scene?.setView("outside"); } })}><ha-icon icon="mdi:home-roof"></ha-icon><span>${this.s("Roof on this floor", "Dak op deze verdieping")}</span></button>${this.floor.roofs.map((roof, i) => html`<button class=${this.selected?.id === roof.id ? "tool active" : "tool"} @click=${() => this.select({ type: "roof", id: roof.id })}><ha-icon icon="mdi:pencil"></ha-icon><span>${this.s("Roof", "Dak")} ${i + 1}</span></button>`)}${button({ type: "item", kind: "solar" }, itemKinds.solar.icon, this.nl ? itemKinds.solar.nl : itemKinds.solar.en, thumb("solar"))}${["glassroof", "glassveranda"].map(kind => button({ type: "item", kind }, itemKinds[kind].icon, this.nl ? itemKinds[kind].nl : itemKinds[kind].en, thumb(kind)))}`}</div>`;
    // On a wide screen the things come right below their category; on a phone both are a row to swipe through.
    return html`${field}<div class="groups" role="tablist">${groups.map(([id, icon, label]) => html`<button role="tab" aria-selected=${this.group === id} class=${this.group === id ? "active" : ""} @click=${() => { this.group = id; this.tool = undefined; this.drawing = undefined; /* They are placed on the picture, so that is as large as it can be. */ if (id === "buttons") this.mode = "solid"; if (id !== "roof" && this.selected?.type === "roof") this.select(); }}><ha-icon icon=${icon}></ha-icon><span>${label}</span></button>${!narrow && this.group === id ? tools() : nothing}`)}</div>${narrow ? tools() : nothing}`;
  }
  /** Own groups, and those that Home Assistant already has: these can be chosen as they are. */
  private groupList() {
    const home = homeGroups(this.states), open = this.groupOpen;
    return html`<button class="tool" @click=${() => this.openGroup(this.newGroup().id)}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("New group", "Nieuwe groep")}</span></button>
      ${(this.house.groups || []).map(group => html`<button class=${open === group ? "tool active" : "tool"} aria-pressed=${open === group} @click=${() => { if (open === group) this.tool = undefined; else this.openGroup(group.id); }}><ha-icon icon="mdi:lightbulb-group"></ha-icon><span>${group.name}</span><small class="muted">${group.entities.length}</small></button>`)}
      <div class="homegroups"><b>${this.s("From Home Assistant", "Uit Home Assistant")}</b>${home.length ? html`<ul>${home.map(state => { const members = membersOf(state); return html`<li title=${members.map(id => nameOf(this.states, id)).join(", ")}><ha-icon icon="mdi:home-assistant"></ha-icon><span>${nameOf(this.states, state.entity_id)}</span>${members.length ? html`<small class="muted">${members.length}</small>` : nothing}</li>`; })}</ul><p class="muted">${this.s("You can choose these with a lamp and with a room.", "Deze kun je kiezen bij een lamp en bij een kamer.")}</p>` : html`<p class="muted">${this.s("Home Assistant has no groups of lamps.", "Home Assistant heeft geen lampgroepen.")}</p>`}</div>`;
  }
  private hint() {
    const tool = this.tool; if (!tool) return this.notice;
    if (tool.type === "group") return this.notice || this.s("Tap the lamps that belong to this group.", "Tik de lampen aan die bij deze groep horen.");
    if (tool.type === "room" || tool.type === "outdoor") return this.s("Drag from corner to corner on the floor plan.", "Sleep op de plattegrond van hoek naar hoek.");
    if (tool.type === "shape") return this.s("Tap every corner; end at the first one.", "Tik elke hoek aan; eindig bij de eerste.");
    if (tool.type === "measure") return this.drawing?.length === 2 ? this.s("How long is this in real life?", "Hoe lang is dit in het echt?") : this.s("Tap both ends of something you know the length of.", "Tik de twee uiteinden aan van iets waarvan je de maat weet.");
    return this.notice || (tool.type === "cover" ? this.s("Tap a window or a glass door. Tap again for another one.", "Tik op een raam of glazen deur. Tik nog eens voor de volgende.") : tool.type === "opening" ? this.s("Tap a wall. Tap again for another one.", "Tik op een muur. Tik nog eens voor de volgende.") : this.s("Tap where it goes, on the plan or in 3D.", "Tik waar het moet komen, op de plattegrond of in 3D."));
  }

  render() {
    const empty = isEmpty(this.house), hint = this.hint(), modes: [typeof this.mode, string, string][] = [["plan", "mdi:floor-plan", this.s("Plan", "Plattegrond")], ["both", "mdi:view-split-vertical", this.s("Both", "Beide")], ["solid", "mdi:cube-outline", "3D"]];
    return html`<div class="top"><div class="seg floors" role="group" aria-label=${this.s("Floor", "Verdieping")}>${this.house.floors.map(floor => html`<button class=${floor.id === this.floor.id ? "active" : ""} @click=${() => this.openFloor(floor.id)}>${floor.name}</button>`)}<button class="round" title=${this.s("Add a floor", "Verdieping toevoegen")} aria-label=${this.s("Add a floor", "Verdieping toevoegen")} ?disabled=${this.house.floors.length > 7} @click=${() => this.addFloor()}><ha-icon icon="mdi:plus"></ha-icon></button></div>
        <div class="seg" role="group" aria-label=${this.s("Show", "Tonen")}>${modes.map(([id, icon, label]) => html`<button class=${this.mode === id ? "active" : ""} aria-pressed=${this.mode === id} title=${label} @click=${() => this.mode = id}><ha-icon icon=${icon}></ha-icon><span>${label}</span></button>`)}</div>
        <div class="end"><button class="round" title=${this.s("Undo", "Ongedaan maken")} aria-label=${this.s("Undo", "Ongedaan maken")} ?disabled=${!this.undo.length} @click=${() => this.back(this.undo, this.redo)}><ha-icon icon="mdi:undo"></ha-icon></button><button class="round" title=${this.s("Redo", "Opnieuw")} aria-label=${this.s("Redo", "Opnieuw")} ?disabled=${!this.redo.length} @click=${() => this.back(this.redo, this.undo)}><ha-icon icon="mdi:redo"></ha-icon></button>${this.dirty ? html`<button class="round" title=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} aria-label=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} @click=${() => this.discard()}><ha-icon icon="mdi:restore"></ha-icon></button>` : nothing}<button class="primary" ?disabled=${!this.dirty || this.busy || empty} @click=${() => this.store()}><ha-icon icon="mdi:content-save-outline"></ha-icon>${this.s("Save", "Opslaan")}</button></div></div>
      ${this.conflict ? html`<div class="card notice" role="alert"><span>${this.s("The house was changed on another device in the meantime.", "Het huis is intussen op een ander apparaat aangepast.")}</span><button @click=${() => this.store(true)}>${this.s("Keep mine", "Die van mij bewaren")}</button><button @click=${() => this.discard()}>${this.s("Take over the other one", "De andere overnemen")}</button></div>` : nothing}
      <div class="work" data-mode=${this.mode}>
        <div class="left card">${this.palette()}</div>
        <div class="views"><div class="pane planpane">${this.drawPlan()}<div class="corner"><button class="round" aria-label=${this.s("Zoom in", "Inzoomen")} @click=${() => this.zoom(0.8, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:plus"></ha-icon></button><button class="round" aria-label=${this.s("Zoom out", "Uitzoomen")} @click=${() => this.zoom(1.25, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:minus"></ha-icon></button><button class="round" aria-label=${this.s("Everything in view", "Alles in beeld")} @click=${() => this.fit()}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div>
            ${empty && !this.tool ? html`<div class="empty card"><h3>${this.s("Build your house", "Bouw je huis")}</h3><p class="muted">${this.s("Draw the rooms one by one; the walls come by themselves. Do you have a drawing or photo of the floor plan? Put it underneath and trace it.", "Teken de kamers een voor een; de muren komen vanzelf. Heb je een tekening of foto van de plattegrond? Leg die eronder en trek hem over.")}</p><div class="row"><button class="primary" @click=${() => { this.group = "rooms"; this.take({ type: "room" }); }}>${this.s("Draw the first room", "Eerste kamer tekenen")}</button><button @click=${() => { this.edit(() => { this.house = exampleHouse(this.nl); this.floorId = this.house.floors[0].id; }); this.scene?.setHouse(this.house); this.light(); this.fit(); }}>${this.s("Try an example house", "Voorbeeldhuis proberen")}</button></div></div>` : nothing}</div>
          <div class="pane solid"><canvas></canvas>
            <family-home-buttons edit .buttons=${[...(this.house.buttons || [])]} .states=${this.states} .language=${this.language} .bottom=${window.innerWidth <= 900 ? 118 : 64} .chosen=${this.buttonId} .show=${this.showButton} @button-choose=${(e: CustomEvent<string>) => { if (e.detail !== this.buttonId) this.chooseButton(e.detail); }} @button-move=${(e: CustomEvent<ButtonMove>) => { const { id, x, y } = e.detail; this.editFlat(() => { Object.assign(this.house.buttons!.find(button => button.id === id)!, { x, y }); }); }}></family-home-buttons>
            ${this.view === "inside" || empty ? nothing : html`<button class="setstart" title=${this.s("Every device opens like this", "Elk apparaat opent dan zo")} @click=${() => this.takeStart()}><ha-icon icon="mdi:rotate-3d-variant"></ha-icon><span>${this.s("Use as start position", "Gebruik als startpositie")}</span></button>`}<p class="no3d">${this.s("This device cannot show 3D pictures.", "Dit apparaat kan geen 3D tonen.")}</p><div class="corner"><div class="seg">${([["cut", "mdi:floor-plan", this.s("Above", "Boven")], ["outside", "mdi:home-outline", this.s("Outside", "Buiten")], ["inside", "mdi:human-male-height", this.s("Inside", "Binnen")]] as [View, string, string][]).map(([id, icon, label]) => html`<button class=${`round ${this.view === id ? "active" : ""}`} title=${label} aria-label=${label} @click=${() => { this.view = id; this.scene?.setView(id); this.light(); this.mark(); }}><ha-icon icon=${icon}></ha-icon></button>`)}</div><div class="seg"><button class="round" title=${this.s("Day or evening", "Dag of avond")} aria-label=${this.s("Day or evening", "Dag of avond")} @click=${() => { this.night = !this.night; this.light(); }}><ha-icon icon=${this.night ? "mdi:weather-night" : "mdi:weather-sunny"}></ha-icon></button><button class=${`round ${this.lampsOn ? "active" : ""}`} title=${this.s("Lamps on or off", "Lampen aan of uit")} aria-label=${this.s("Lamps on or off", "Lampen aan of uit")} @click=${() => { this.lampsOn = !this.lampsOn; this.light(); }}><ha-icon icon="mdi:lightbulb-outline"></ha-icon></button></div></div></div>
          ${hint ? html`<div class="hint" role="status"><span>${hint}</span>${this.tool?.type === "measure" && this.drawing?.length === 2 ? html`<form class="row" @submit=${(e: Event) => this.setScale(e)}><input id="real" type="number" step="0.01" min="0.1" aria-label=${this.s("Length in meters", "Lengte in meters")} placeholder="m"><button class="primary">${this.s("Set", "Instellen")}</button></form>` : nothing}${this.tool?.type === "shape" && (this.drawing?.length || 0) > 2 ? html`<button @click=${() => this.close()}>${this.s("Close shape", "Vorm sluiten")}</button>` : nothing}<button @click=${() => { this.tool = undefined; this.drawing = undefined; this.notice = ""; }}>${this.tool ? this.s("Done", "Klaar") : "OK"}</button></div>` : nothing}</div>
        <div class="right card">${this.properties()}</div>
      </div>`;
  }
  /** For tests. */
  get stage() { return this.scene; }

  static styles = [controlStyles, faceStyles, css`
    :host { display:flex; flex-direction:column; gap:10px; height:100%; min-height:0; }
    .top { display:flex; flex-wrap:wrap; gap:8px; align-items:center; } .end { display:flex; gap:8px; margin-left:auto; } .floors { overflow-x:auto; max-width:100%; } .floors button { flex:none; }
    .work { flex:1; min-height:0; display:grid; grid-template-columns:232px minmax(0,1fr) 276px; gap:10px; }
    .left,.right { overflow-y:auto; padding:12px; min-height:0; }
    .search { position:relative; display:block; margin-bottom:8px; } .search ha-icon { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none; } .search input { padding-left:38px; }
    .groups { display:grid; gap:2px; } .groups>button { justify-content:flex-start; text-align:left; line-height:1.2; min-height:40px; border-color:transparent; background:transparent; color:var(--muted); } .groups>button.active { color:var(--orange); background:var(--orange-soft); }
    .tools { display:grid; grid-template-columns:repeat(auto-fill,minmax(82px,1fr)); gap:6px; } .groups .tools { padding:6px 0 12px; } .tool { flex-direction:column; justify-content:flex-start; gap:4px; min-height:66px; min-width:0; padding:7px 4px; font-size:12px; line-height:1.2; text-align:center; } .tool ha-icon { --mdc-icon-size:23px; margin:auto 0 2px; } .tool span { overflow-wrap:anywhere; hyphens:auto; margin-bottom:auto; } .tool img { width:100%; max-width:72px; height:56px; object-fit:contain; border-radius:10px; background:#b9c4ce; }
    .views { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; min-width:0; } .pane { position:relative; overflow:hidden; min-height:0; border:1px solid var(--line); border-radius:20px; background:color-mix(in srgb,var(--surface) 92%,transparent); } .solid { background:linear-gradient(180deg,#1b2434,#0d121d); }
    .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-columns:1fr; } .work[data-mode=plan] .solid,.work[data-mode=solid] .planpane { display:none; }
    .setstart { position:absolute; left:10px; bottom:10px; min-height:48px; padding:0 12px; font-size:13px; border-radius:12px; background:color-mix(in srgb,var(--surface) 90%,transparent); }
    .sample { --s:46px; display:block; flex:none; width:46px; height:46px; margin:4px auto; } .sample ha-icon { margin:0 !important; } .shapes .sample { --s:50px; width:50px; height:50px; }
    .mine { grid-column:1/-1; display:grid; gap:3px; margin-top:6px; font-size:12.5px; min-width:180px; } .mine button { justify-content:flex-start; text-align:left; min-height:40px; padding:5px 10px; font-size:13px; line-height:1.2; } .mine button span:last-child { min-width:0; overflow-wrap:anywhere; } .dot { flex:none; width:14px; height:14px; border-radius:50%; background:var(--c); }
    .shapes,.two { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; } .two { grid-template-columns:1fr 1fr; } .two button { padding:6px 8px; font-size:12.5px; line-height:1.2; text-align:left; } .shapes button { min-height:72px; padding:2px; } .shapes img { width:64px; height:64px; object-fit:contain; }
    .swatches { display:flex; flex-wrap:wrap; gap:6px; align-items:center; } .swatches button { width:34px; min-height:34px; padding:0; border-radius:50%; border:2px solid var(--line); background:var(--c) !important; } .swatches button.active { border-color:var(--surface); box-shadow:0 0 0 2.5px var(--orange); } .swatches input { width:44px; min-height:34px; }
    .icons { display:grid; grid-template-columns:repeat(auto-fill,minmax(40px,1fr)); gap:4px; max-height:226px; overflow-y:auto; padding:2px; } .icons button { min-height:40px; padding:0; border-radius:11px; } .icons .auto { grid-column:1/-1; }
    .corner { position:absolute; right:10px; bottom:10px; display:flex; gap:6px; } .no3d { position:absolute; inset:0; display:grid; place-items:center; color:#fff; } .no3d[hidden] { display:none; }
    .hint { position:absolute; left:50%; top:10px; z-index:3; transform:translateX(-50%); display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center; width:max-content; max-width:calc(100% - 20px); padding:7px 8px 7px 16px; border:1px solid var(--line); border-radius:18px; background:var(--surface); box-shadow:0 14px 34px -14px rgba(0,0,0,.6); font-weight:600; } .hint button { min-height:38px; } .hint input { width:90px; }
    .empty { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:min(380px,calc(100% - 24px)); padding:20px; } .empty p { margin:8px 0 14px; }
    svg.plan .north circle { fill:color-mix(in srgb,var(--panel,#111) 80%,transparent); stroke:var(--line); } svg.plan .north path { fill:#e0483c; } svg.plan .north text { fill:var(--text); font-weight:700; text-anchor:middle; }
    .dial { display:flex; justify-content:center; } .dial svg { width:150px; height:150px; touch-action:none; cursor:grab; } .dial .ring { fill:var(--row,var(--soft)); stroke:var(--line); } .dial .house { fill:none; stroke:var(--muted); stroke-width:1.5; } .dial .top { fill:var(--muted); font-size:8px; text-anchor:middle; } .dial .pt { fill:var(--panel,var(--surface)); stroke:var(--line); } .dial .pt.n { fill:#e0483c; stroke:none; } .dial .lt { fill:var(--text); font-size:10px; font-weight:700; text-anchor:middle; } .dial .lt.n { fill:#fff; font-size:12px; }
    svg.plan { display:block; width:100%; height:100%; touch-action:none; user-select:none; -webkit-user-select:none; cursor:grab; } svg.placing { cursor:crosshair; }
    .grid { stroke:var(--line); } .room { stroke:transparent; fill-opacity:.5; cursor:pointer; } .room.outdoor { fill-opacity:.35; stroke:var(--muted); stroke-dasharray:.15 .1; } .room.chosen { fill-opacity:.75; stroke:var(--orange); }
    .wall { stroke:var(--text); pointer-events:none; } .touch { fill:transparent; stroke:none; } g { cursor:pointer; }
    .high { opacity:.55; } .over rect:not(.edge) { pointer-events:none; } .edge { fill:none !important; stroke:transparent !important; pointer-events:stroke; } .right .seg { box-shadow:none; } .right .seg button { flex:1; padding:0 6px; font-size:13px; } .mirrors button { flex:1 1 100%; justify-content:flex-start; text-align:left; font-size:13px; line-height:1.2; padding:7px 11px; }
    .item rect:not(.touch),.item circle,.item .shape { stroke:var(--text); stroke-opacity:.5; fill-opacity:.85; } .item line { stroke:var(--text); stroke-opacity:.45; }
    .opening rect:not(.touch) { fill:var(--surface); stroke:var(--text); } .opening .window,.opening .glassdoor,.opening .french,.opening .gardendoor { fill:#9fd0ea !important; } .opening .garage { fill:#9aa0a6 !important; } .opening path { stroke:var(--text); } .cover { stroke:var(--violet); }
    .lamp circle:not(.touch),.lamp rect { fill:#ffd25e; stroke:#7a5200; } .lamp line { stroke:#c98a00; } .lamp.loose circle:not(.touch),.lamp.loose rect { fill:var(--surface); }
    .chosen>rect:not(.touch),.chosen>circle:not(.touch),.chosen>.shape { stroke:var(--orange) !important; stroke-opacity:1 !important; stroke-width:.05; } .roof rect { fill:var(--violet); fill-opacity:.12; stroke:var(--violet); } .roof line { stroke:var(--violet); }
    text { text-anchor:middle; fill:var(--text); pointer-events:none; paint-order:stroke; stroke:var(--surface); stroke-width:.05; stroke-linejoin:round; } .name { font-weight:700; } .size { fill:var(--text); }
    .handle { fill:var(--surface); stroke:var(--orange); cursor:move; } .draw { fill:var(--orange); fill-opacity:.15; stroke:var(--orange); }
    .right { display:grid; grid-template-columns:1fr 1fr; gap:10px; align-content:start; } h3 { grid-column:1/-1; font-size:16px; } h3:not(:first-child) { margin-top:10px; padding-top:14px; border-top:1px solid var(--line); }
    .field { display:grid; gap:5px; align-content:end; min-width:0; font-size:13px; font-weight:600; } .wide,.row,.right>p { grid-column:1/-1; } .right .muted { font-size:12.5px; }
    .unit { position:relative; } .unit input { padding-right:32px; } .unit i { position:absolute; right:11px; top:50%; transform:translateY(-50%); font-style:normal; font-weight:500; color:var(--muted); pointer-events:none; }
    .links { display:grid; gap:4px; } .link { display:flex; align-items:center; gap:10px; min-height:48px; padding:6px 8px; border-radius:12px; background:var(--row); font-size:13px; } .link ha-icon { flex:none; color:var(--orange); } .link span { display:grid; min-width:0; } .link small { color:var(--muted); font-weight:500; overflow-wrap:anywhere; }
    .tick { grid-column:1/-1; display:flex; align-items:center; gap:10px; min-height:36px; font-size:13px; font-weight:600; } .row { display:flex; flex-wrap:wrap; gap:8px; }
    .pickbtn,.suggest { justify-content:flex-start; text-align:left; font-size:13px; padding:7px 11px; } .pickbtn span,.suggest span { overflow-wrap:anywhere; } .suggest { border-style:dashed; } .found { display:grid; gap:4px; max-height:260px; overflow-y:auto; } .found button { justify-content:flex-start; text-align:left; min-height:42px; padding:6px 10px; } .found small { display:block; color:var(--muted); font-weight:500; overflow-wrap:anywhere; }
    .chips,.homegroups ul { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .chips li { display:flex; align-items:center; gap:8px; padding-left:10px; border:1px solid var(--line); border-radius:12px; } .chips span { flex:1; min-width:0; overflow-wrap:anywhere; } .chips .two { display:grid; } .chips small { color:var(--muted); font-size:12px; } .chips .round { min-height:38px; width:38px; border-color:transparent; background:transparent; } .homegroups { grid-column:1/-1; display:grid; gap:6px; margin-top:6px; font-size:12.5px; min-width:180px; } .homegroups li { display:flex; align-items:center; gap:7px; min-height:26px; } .homegroups li span { flex:1; min-width:0; overflow-wrap:anywhere; } .homegroups ha-icon { --mdc-icon-size:16px; color:var(--muted); }
    .filebtn { position:relative; display:inline-flex; align-items:center; gap:7px; min-height:44px; padding:0 13px; border:1px solid var(--line); border-radius:14px; background:var(--surface); cursor:pointer; } .filebtn input { position:absolute; inset:0; opacity:0; cursor:pointer; }
    @media(max-width:1250px) { .work { grid-template-columns:200px minmax(0,1fr) 244px; } }
    @media(max-width:1650px) { .views { grid-template-columns:1fr; grid-template-rows:1fr 1fr; } .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-rows:1fr; } }
    @media(max-width:900px) {
      .mine { display:none; }
      .setstart { bottom:68px; left:auto; right:10px; min-height:44px; }
      :host { height:auto; min-height:100%; } .work { display:flex; flex-direction:column; } .views { height:max(340px,54vh); order:0; } .views,.left,.right { flex:none; } .left { order:1; } .right { order:2; }
      .groups { display:flex; overflow-x:auto; padding-bottom:8px; margin-bottom:8px; border-bottom:1px solid var(--line); } .groups>button { flex:none; } .tools { display:flex; overflow-x:auto; } .tool { flex:none; width:92px; } .top .seg button span { display:none; } .top .floors { order:3; } .top .seg button { padding:0 11px; } .top,.end { gap:6px; }
    }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-builder": FamilyHomeBuilder } }
