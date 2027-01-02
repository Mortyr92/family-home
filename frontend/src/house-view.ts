import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { center, covers, lampEntities, type Room, type House, type Opening, type Vec } from "./house";
import { airOfRoom, airWords } from "./family-news";
import { MACHINES, airOf, closedOf, machineOf, coverOf, isGone, itemOn, lightOf, nameOf, openOf, sunOf, tapToggles, type States } from "./devices";
import { roomAt, roomName, roomRows, rowState, type LampRow, type Registry } from "./rooms";
import type { Pick, Source } from "./floor";
import { HouseScene, type Hit, type View } from "./scene";
import { skyOf, weatherEntity } from "./weather";
import { controlStyles } from "./controls";
import { knobAct, knobOf, turnedAround, type HouseButton } from "./buttons";
import type { FamilyHomeButtons } from "./button-layer";
import "./button-layer";

type Hass = Registry & { states: States; callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown> };

/** The 3D picture stays ready for a while when another page is opened, so coming back takes no time. */
let kept: { scene: HouseScene; house: string; timer: number } | undefined;
const drop = () => { if (!kept) return; clearTimeout(kept.timer); kept.scene.dispose(); kept = undefined; };
// The configurator has a picture of its own; two at once is too much for a tablet.
window.addEventListener("family-home-free-3d", drop);
const KEEP = 15 * 60000;

/** The house, live: every lamp, shutter and door is as it is right now, and works with a tap. */
@customElement("family-home-view")
export class FamilyHomeView extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) house?: House;
  @property() language = "en";
  @state() private view: View = "cut";
  @state() private floorId = "";
  /** Something covers the house, such as the photo frame: then nothing has to be drawn. */
  @property({ type: Boolean }) still = false;
  @state() private chosen?: string;
  @state() private roomId?: string;
  @state() private machineId?: string;
  @state() private failed = false;
  @state() private labels = localStorage.getItem("family-home-labels") !== "off";
  @state() private spots: { key: string; x: number; y: number; name: string; icon?: string; value?: string; entity?: string; on?: boolean; level?: number; advice?: string }[] = [];
  @query("canvas") private canvas!: HTMLCanvasElement;
  private scene?: HouseScene;
  private watch?: ResizeObserver;
  private seen?: States;
  private seenHouse?: House;
  private inverted = new Set<string>(); private invertedOf?: House;
  /** What the bar at the top takes. */
  @state() private taken = 66;
  /** A short message, such as that a button has no device yet. */
  @state() private note = ""; private noteTimer = 0;

  private s(en: string, nl: string) { return this.language.startsWith("nl") ? nl : en; }
  connectedCallback() { super.connectedCallback(); if (this.hasUpdated) this.start(); }
  disconnectedCallback() {
    this.watch?.disconnect(); clearTimeout(this.noteTimer); this.note = "";
    if (this.scene) { drop(); const scene = this.scene; scene.pause(); scene.onTap = scene.onDraw = undefined; if (this.seenHouse) kept = { scene, house: JSON.stringify(this.seenHouse), timer: window.setTimeout(drop, KEEP) }; else scene.dispose(); }
    this.scene = undefined; this.seen = this.seenHouse = undefined; super.disconnectedCallback(); }
  firstUpdated() { this.start(); }

  private start() {
    if (kept && this.house && kept.house === JSON.stringify(this.house)) {
      clearTimeout(kept.timer); this.scene = kept.scene; kept = undefined; this.canvas.replaceWith(this.scene.canvas); this.seenHouse = this.house; this.floorId = this.house.floors[0].id; this.view = "cut"; this.scene.resume(); this.scene.setFloor(this.floorId); this.scene.setView("cut");
    } else {
      drop();
      // A closed picture cannot be used again, so it gets a new canvas.
      const canvas = document.createElement("canvas"); this.canvas.replaceWith(canvas);
      try { this.scene = new HouseScene(canvas, true); } catch { this.failed = true; return; }
    }
    this.scene.onTap = hit => this.tap(hit); this.scene.onDraw = () => this.place();
    this.watch = new ResizeObserver(() => { this.scene?.resize(this.offsetWidth, this.offsetHeight); this.measureBar(); }); this.watch.observe(this); this.measureBar();
    this.scene.resize(this.offsetWidth, this.offsetHeight); this.show();
  }
  /** The buttons stay below the bar, which takes two lines on a phone. */
  private measureBar() { const bar = this.renderRoot.querySelector<HTMLElement>(".bar"); if (bar) { const taken = bar.offsetTop + bar.offsetHeight; if (taken !== this.taken) this.taken = taken; } }
  willUpdate() { if (this.invertedOf !== this.house) { this.invertedOf = this.house; this.inverted = turnedAround(this.house); } }
  updated(changed: Map<string, unknown>) { this.measureBar(); if (changed.has("still")) { if (this.still) this.scene?.pause(); else this.scene?.resume(); } this.show(); const before = changed.get("hass") as Hass | undefined; if (before && before.areas !== this.hass?.areas) this.place(); }
  private show() {
    if (!this.scene || !this.house || !this.hass) return;
    if (this.seenHouse !== this.house) { this.seenHouse = this.house; if (!this.house.floors.some(floor => floor.id === this.floorId)) this.floorId = this.house.floors[0].id; this.scene.setHouse(this.house); this.scene.setFloor(this.floorId); this.seen = undefined; }
    if (this.seen !== this.hass.states && this.changed()) { this.seen = this.hass.states; this.scene.setStates(this.source); }
  }
  /** Home Assistant sends every change of every device; only those in the house count. */
  private changed() {
    const before = this.seen, now = this.hass!.states; if (!before) return true;
    const used = new Set(["sun.sun"]), weather = weatherEntity(now, this.house!.weather); if (weather) used.add(weather); for (const floor of this.house!.floors) { for (const thing of [...floor.lamps, ...floor.items, ...floor.openings]) if (thing.entity) used.add(thing.entity); for (const lamp of floor.lamps) for (const id of lampEntities(lamp)) used.add(id); for (const opening of floor.openings) for (const cover of [opening.cover, opening.cover2]) if (cover?.entity) used.add(cover.entity); for (const room of floor.rooms) { if (room.sensor) used.add(room.sensor); for (const id of room.air || []) used.add(id); } for (const item of floor.items) if (item.entity && MACHINES.includes(item.kind)) for (const id of machineOf(now, this.hass, item.entity).ids) used.add(id); }
    return [...used].some(id => before[id] !== now[id]);
  }
  private get source(): Source { const get = () => this.hass!.states; return { light: lamp => lightOf(get(), lamp), cover: (opening, index) => coverOf(get(), opening, index), open: opening => openOf(get(), opening), on: item => itemOn(get(), item), air: item => airOf(get(), item.entity), machine: item => machineOf(get(), this.hass, item.entity), quality: room => airOfRoom(get(), room.air).level, sun: () => sunOf(get()), weather: () => skyOf(get(), this.house?.weather) }; }
  private get floor() { return this.house?.floors.find(floor => floor.id === this.floorId); }

  private entityOf(pick: Pick, floorId: string) {
    const floor = this.house?.floors.find(f => f.id === floorId); if (!floor) return undefined;
    if (pick.type === "lamp") { const lamp = floor.lamps.find(lamp => lamp.id === pick.id); return lamp && lampEntities(lamp)[0]; }
    if (pick.type === "item") return floor.items.find(item => item.id === pick.id)?.entity;
    const opening = floor.openings.find(o => o.id === pick.id); return opening && this.together(opening)[0];
  }
  /** Everything a window or door has: what is outside, what is inside, and its sensor. */
  private together(opening: Opening) { return [...covers(opening).map(cover => cover?.entity), opening.entity].filter((id): id is string => !!id); }
  private tell(note: string) { this.note = note; clearTimeout(this.noteTimer); this.noteTimer = window.setTimeout(() => this.note = "", 4000); }
  private card(entity: string) { this.roomId = this.machineId = undefined; this.chosen = entity; }
  private button(id: string) { return this.house?.buttons?.find(button => button.id === id); }
  /** A button works its device at once. Only what should not go by accident, such as a garage door, shows its card first. */
  private press(button?: HouseButton) {
    const states = this.hass!.states; this.note = ""; if (!button) return;
    const layer = this.renderRoot.querySelector<FamilyHomeButtons>("family-home-buttons");
    if (!button.entity) { layer?.pulse(button.id); this.tell(this.s("This button has no device yet. Choose one in Build house.", "Deze knop heeft nog geen apparaat. Kies er een in Huis bouwen.")); return; }
    const act = knobAct(states, button); navigator.vibrate?.(10);
    if (act) { this.chosen = this.roomId = this.machineId = undefined; layer?.pulse(button.id); this.call(act.domain, act.service, act.data); return; }
    if (knobOf(states, button).gone) { const name = button.name || (states[button.entity] ? nameOf(states, button.entity) : this.s("This device", "Dit apparaat")); this.tell(this.s(`${name} is not available right now.`, `${name} is nu niet beschikbaar.`)); }
    this.card(button.entity);
  }
  private layer() {
    return html`<family-home-buttons .buttons=${this.house?.buttons || []} .states=${this.hass?.states || {}} .inverted=${this.inverted} .language=${this.language} .top=${this.taken} @button-press=${(e: CustomEvent<string>) => this.press(this.button(e.detail))} @button-hold=${(e: CustomEvent<string>) => { const button = this.button(e.detail); if (button?.entity) { navigator.vibrate?.(18); this.card(button.entity); } }}></family-home-buttons>`;
  }
  private tap(hit: Hit) {
    // A washing machine shows what it is doing; a tap never switches it off by its plug.
    const machine = hit.pick?.type === "item" ? this.house?.floors.find(f => f.id === hit.floor)?.items.find(item => item.id === hit.pick!.id && item.entity && MACHINES.includes(item.kind)) : undefined;
    if (machine) { this.roomId = undefined; this.chosen = undefined; this.machineId = machine.id; return; }
    this.machineId = undefined;
    const entity = hit.pick && this.entityOf(hit.pick, hit.floor);
    // A column lamp without a group in Home Assistant: all its bulbs go on or off together.
    const lamp = hit.pick?.type === "lamp" ? this.house?.floors.find(f => f.id === hit.floor)?.lamps.find(lamp => lamp.id === hit.pick!.id) : undefined, bulbs = lamp && !lamp.entity ? lampEntities(lamp) : [];
    if (entity) this.roomId = undefined;
    if (entity && bulbs.length > 1) { this.chosen = entity; this.call("homeassistant", bulbs.some(id => this.hass!.states[id]?.state === "on") ? "turn_off" : "turn_on", { entity_id: bulbs }); return; }
    if (entity) { this.chosen = entity; if (tapToggles(entity)) this.call("homeassistant", "toggle", { entity_id: entity }); } else { this.chosen = undefined; this.roomId = this.roomOf(hit)?.id; }
  }
  /** The room that was tapped, also when that was on a table or a cupboard in it. From the inside a tap is a step. */
  private roomOf(hit: Hit): Room | undefined {
    const floor = this.house?.floors.find(f => f.id === hit.floor); if (!floor || this.view !== "cut") return undefined;
    const item = hit.pick?.type === "item" ? floor.items.find(item => item.id === hit.pick!.id) : undefined, point: Vec | undefined = item ? [item.x, item.y] : hit.point; return point && roomAt(floor, point);
  }
  private call(domain: string, service: string, data: Record<string, unknown>) { void this.hass?.callService(domain, service, data)?.catch?.((error: Error) => console.warn("Family Home:", error)); }
  private more(entity: string) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: entity } })); }

  /** Put the names of the rooms and the device buttons on their place in the picture. */
  private place() {
    const floor = this.floor, scene = this.scene; if (!floor || !scene || !this.hass) return;
    const spots: typeof this.spots = [], states = this.hass.states, add = (key: string, [x, y]: Vec, z: number, more: Omit<(typeof spots)[number], "key" | "x" | "y">) => { const p = scene.project(x, y, z); if (p) spots.push({ key, x: Math.round(p[0] * 2) / 2, y: Math.round(p[1] * 2) / 2, ...more }); };
    if (this.view === "cut" && this.labels) for (const room of floor.rooms) { const sensor = room.sensor ? states[room.sensor] : undefined, value = sensor && !isGone(states, room.sensor) ? sensor.entity_id.startsWith("climate.") ? sensor.attributes.current_temperature : sensor.state : undefined; const show = !room.hidden && this.house!.names !== false, air = airOfRoom(states, room.air), words = air.worst && airWords(air.worst, (en, nl) => this.s(en, nl));
        if (show || value !== undefined || words) add(room.id, center(room.points), 0.05, { name: show || words ? roomName(room, this.hass) : "", entity: room.sensor || undefined, ...(words ? { level: air.level, advice: `${words.name} ${words.value} · ${words.advice}` } : {}), value: value === undefined ? undefined : `${Number.isFinite(Number(value)) ? Number(value).toLocaleString(this.language, { maximumFractionDigits: 1 }) : value}${sensor!.attributes.unit_of_measurement || (sensor!.entity_id.startsWith("climate.") ? "°" : "")}` }); }
    if (this.view !== "outside") for (const item of floor.items) if (item.kind === "device") add(item.id, [item.x, item.y], (item.z || 0) + item.h, { name: item.name || nameOf(states, item.entity) || this.s("Device", "Apparaat"), icon: item.icon || states[item.entity || ""]?.attributes.icon || "mdi:gesture-tap-button", entity: item.entity, on: itemOn(states, item) });
    if (JSON.stringify(spots) !== JSON.stringify(this.spots)) this.spots = spots;
  }

  private choose(view: View) { this.view = view; this.chosen = this.roomId = this.machineId = undefined; this.scene?.setView(view); }
  render() {
    if (this.failed) return html`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>${this.layer()}${this.note ? html`<div class="hint note" role="status">${this.note}</div>` : nothing}${this.chosen ? this.device(this.chosen) : nothing}`;
    const floors = this.house?.floors || [], home = this.house?.start?.[this.view === "outside" ? "outside" : "cut"] && this.view !== "inside" ? this.s("Back to the start position", "Terug naar de startpositie") : this.s("Whole house in view", "Hele huis in beeld"), views: [View, string, string][] = [["cut", "mdi:floor-plan", this.s("Above", "Boven")], ["outside", "mdi:home-outline", this.s("Outside", "Buiten")], ["inside", "mdi:human-male-height", this.s("Inside", "Binnen")]];
    return html`<canvas></canvas>
      <div class="labels">${this.spots.map(spot => { const at = styleMap({ left: `${spot.x}px`, top: `${spot.y}px` }); return spot.icon
        ? html`<button class=${`device ${spot.on ? "on" : ""}`} style=${at} title=${spot.name} aria-label=${spot.name} @click=${() => { if (!spot.entity) return; this.chosen = spot.entity; if (tapToggles(spot.entity)) this.call("homeassistant", "toggle", { entity_id: spot.entity }); }}><ha-icon icon=${spot.icon}></ha-icon></button>`
        : html`<span class=${`label ${spot.level ? `air air-${spot.level}` : ""}`} data-room=${spot.key} style=${at}>${spot.name}${spot.value ? html` <b>${spot.value}</b>` : nothing}${spot.advice ? html`<small><ha-icon icon="mdi:air-filter"></ha-icon>${spot.advice}</small>` : nothing}</span>`; })}</div>
      ${this.layer()}
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${views.map(([id, icon, name]) => html`<button class=${this.view === id ? "active" : ""} aria-pressed=${this.view === id} title=${name} aria-label=${name} @click=${() => this.choose(id)}><ha-icon icon=${icon}></ha-icon><span>${name}</span></button>`)}</div>
        ${floors.length > 1 && this.view !== "outside" ? html`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${floors.map(floor => html`<button class=${this.floorId === floor.id ? "active" : ""} aria-pressed=${this.floorId === floor.id} @click=${() => { this.floorId = floor.id; this.roomId = undefined; this.scene?.setFloor(floor.id); if (this.view === "inside") this.scene?.setView("inside"); }}>${floor.name}</button>`)}</div>` : nothing}
        <div class="seg">${this.view === "cut" ? html`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => { this.labels = !this.labels; localStorage.setItem("family-home-labels", this.labels ? "on" : "off"); this.place(); }}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : nothing}<button class="round" title=${home} aria-label=${home} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.note ? html`<div class="hint note" role="status">${this.note}</div>` : this.view === "inside" && !this.chosen ? html`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : nothing}
      ${this.machineId ? this.machineCard() : this.chosen ? this.device(this.chosen) : this.roomCard()}`;
  }

  /** What a washing machine, dryer or dishwasher is doing, and how long it still takes. */
  private machineCard() {
    const item = this.house?.floors.flatMap(floor => floor.items).find(item => item.id === this.machineId); if (!item?.entity) return nothing;
    const states = this.hass!.states, now = machineOf(states, this.hass, item.entity), device = this.hass!.devices?.[this.hass!.entities?.[item.entity]?.device_id || ""] as { name?: string | null; name_by_user?: string | null } | undefined;
    const name = device?.name_by_user || device?.name || nameOf(states, item.entity), words: Record<string, [string, string]> = { run: ["Running", "Bezig"], pause: ["Paused", "Gepauzeerd"], wait: ["Starts later", "Start later"], done: ["Done", "Klaar"], idle: ["On", "Aan"], off: ["Off", "Uit"], error: ["Fault", "Storing"] };
    const what = isGone(states, item.entity) ? this.s("Not available", "Niet beschikbaar") : this.s(...words[now.stage]), ready = now.left !== undefined && now.stage === "run" ? new Date(Date.now() + now.left * 60000).toLocaleTimeString(this.language, { hour: "2-digit", minute: "2-digit" }) : undefined;
    const left = now.left === undefined ? undefined : now.left >= 60 ? this.s(`${Math.floor(now.left / 60)} h ${Math.round(now.left % 60)} min left`, `nog ${Math.floor(now.left / 60)} u ${Math.round(now.left % 60)} min`) : this.s(`${Math.max(1, Math.round(now.left))} min left`, `nog ${Math.max(1, Math.round(now.left))} min`);
    const icon = ({ washer: "mdi:washing-machine", dryer: "mdi:tumble-dryer", dishwasher: "mdi:dishwasher" } as Record<string, string>)[item.kind];
    return html`<section class="card panel machine" aria-label=${name}><div class="head"><ha-icon class=${`big ${now.stage}`} icon=${icon}></ha-icon><strong>${name}</strong><span class=${`pill ${now.stage}`}>${what}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.machineId = undefined}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${now.program || now.phase ? html`<p class="what">${[now.program, now.phase].filter(Boolean).join(" · ")}</p>` : nothing}
      ${now.progress !== undefined || left ? html`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(now.progress ?? 0)} aria-label=${this.s("Progress", "Voortgang")}><i style=${styleMap({ width: `${Math.min(100, Math.max(0, now.progress ?? 0))}%` })}></i></div><p class="muted times">${left ? html`<span>${left}</span>` : nothing}${ready ? html`<span>${this.s(`ready at ${ready}`, `klaar om ${ready}`)}</span>` : nothing}</p>` : nothing}
      <div class="acts"><button @click=${() => this.more(now.status || item.entity!)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
  }
  /** The lamps of the room that was tapped: those chosen in the configurator, or else its own. */
  private roomCard() {
    const floor = this.floor, room = floor?.rooms.find(room => room.id === this.roomId); if (!floor || !room || this.view !== "cut") return nothing;
    const states = this.hass!.states, name = roomName(room, this.hass), rows = roomRows(room, floor, this.house!, states, this.hass), any = rows.some(row => rowState(row, states).on), every = [...new Set(rows.flatMap(row => row.entities))], air = airOfRoom(states, room.air), say = (en: string, nl: string) => this.s(en, nl);
    return html`<section class="card panel" aria-label=${name}><div class="head"><strong>${name}</strong>${rows.length > 1 ? html`<button class=${`all ${any ? "active" : ""}`} @click=${() => this.switch(every, !any)}><ha-icon icon="mdi:power"></ha-icon>${any ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : nothing}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = undefined}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${air.readings.length ? html`<div class=${`air-box air-${air.level}`}>${air.worst ? html`<p class="advice" role="status"><ha-icon icon="mdi:air-filter"></ha-icon>${airWords(air.worst, say).advice}</p>` : nothing}<div class="readings">${air.readings.map(r => { const w = airWords(r, say); return html`<button class=${`reading level-${r.level}`} @click=${() => this.more(r.entity)}><small>${w.name}</small><b>${w.value}</b></button>`; })}</div></div>` : nothing}
      ${rows.length ? html`<div class="rows">${rows.map(row => this.lampRow(row))}</div>` : html`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
  }
  private lampRow(row: LampRow) {
    const { on, gone, level, dimmable } = rowState(row, this.hass!.states);
    return html`<div class="lamp"><button class=${`round ${on ? "active" : ""}`} aria-pressed=${on} ?disabled=${gone} aria-label=${on ? this.s(`Turn off ${row.name}`, `${row.name} uitzetten`) : this.s(`Turn on ${row.name}`, `${row.name} aanzetten`)} @click=${() => this.switch(row.entities, !on)}><ha-icon icon=${row.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${row.name}${gone ? html`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : nothing}</span>
      ${dimmable.length ? html`<label class="slide"><input type="range" min="0" max="100" .value=${String(level)} aria-label=${this.s(`Brightness of ${row.name}`, `Helderheid van ${row.name}`)} ?disabled=${gone} @change=${(e: Event) => { const value = Number((e.target as HTMLInputElement).value); if (!value) this.switch(row.entities, false); else this.call("light", "turn_on", { entity_id: dimmable.length === 1 ? dimmable[0] : dimmable, brightness_pct: value }); }}><b>${level}%</b></label>` : html`<span class="muted">${on ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${row.own ? html`<span class="gap"></span>` : html`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${row.name}`, `Meer over ${row.name}`)} @click=${() => this.more(row.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
  }
  private switch(entities: string[], on: boolean) { if (entities.length) this.call("homeassistant", on ? "turn_on" : "turn_off", { entity_id: entities.length === 1 ? entities[0] : entities }); }

  /** A window with a shutter and curtains: choose which one to use. */
  private siblings(entity: string) {
    const all = this.house!.floors.flatMap(floor => [...floor.openings.map(opening => this.together(opening)), ...floor.lamps.map(lampEntities)]).find(list => list.length > 1 && list.includes(entity)); if (!all) return nothing;
    return html`<div class="acts others">${all.map(id => html`<button class=${id === entity ? "active" : ""} aria-pressed=${id === entity} @click=${() => this.chosen = id}>${nameOf(this.hass!.states, id)}</button>`)}</div>`;
  }
  private device(entity: string) {
    const states = this.hass!.states, item = states[entity], domain = entity.split(".")[0], features = Number(item?.attributes.supported_features) || 0, gone = isGone(states, entity), closed = Math.round(closedOf(states, entity) * 100), on = item?.state === "on";
    const dims = domain === "light" && ((item?.attributes.supported_color_modes as string[] | undefined) || []).some(mode => mode !== "onoff"), level = Math.round((Number(item?.attributes.brightness) || 0) / 2.55);
    const button = (icon: string, name: string, service: string) => html`<button class="round" title=${name} aria-label=${name} ?disabled=${gone} @click=${() => this.call("cover", service, { entity_id: entity })}><ha-icon icon=${icon}></ha-icon></button>`;
    const slider = (value: number, name: string, done: (value: number) => void) => html`<label class="slide"><input type="range" min="0" max="100" .value=${String(value)} aria-label=${name} ?disabled=${gone} @change=${(e: Event) => done(Number((e.target as HTMLInputElement).value))}><b>${value}%</b></label>`;
    return html`<section class="card panel" aria-label=${nameOf(states, entity)}><div class="head"><strong>${nameOf(states, entity)}</strong><span class="muted">${gone ? this.s("Not available", "Niet beschikbaar") : domain === "cover" ? closed === 0 ? this.s("Open", "Open") : closed === 100 ? this.s("Closed", "Dicht") : this.s(`${closed}% closed`, `${closed}% dicht`) : domain === "light" || tapToggles(entity) ? on ? this.s("On", "Aan") : this.s("Off", "Uit") : `${item?.state} ${item?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = undefined}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(entity)}<div class="acts">${tapToggles(entity) ? html`<button class=${on ? "active" : ""} ?disabled=${gone} @click=${() => this.call("homeassistant", "toggle", { entity_id: entity })}><ha-icon icon="mdi:power"></ha-icon>${on ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : nothing}
        ${dims ? slider(on ? level : 0, this.s("Brightness", "Helderheid"), value => value ? this.call("light", "turn_on", { entity_id: entity, brightness_pct: value }) : this.call("light", "turn_off", { entity_id: entity })) : nothing}
        ${domain === "cover" ? html`${button("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${button("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${button("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${features & 4 ? slider(closed, this.s("Closed", "Dicht"), value => this.call("cover", "set_cover_position", { entity_id: entity, position: 100 - value })) : nothing}` : nothing}
        <button @click=${() => this.more(entity)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
  }
  /** For tests. */
  get stage() { return this.scene; }

  static styles = [controlStyles, css`
    :host { overflow:hidden; height:100%; }
    canvas { position:absolute; inset:0; }
    .middle { display:grid; place-items:center; height:100%; padding:20px; }
    .bar { position:absolute; left:14px; right:14px; top:14px; display:flex; flex-wrap:wrap; gap:8px; pointer-events:none; } .bar>* { pointer-events:auto; } .bar>:last-child { margin-left:auto; }
    .labels { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
    .label { position:absolute; transform:translate(-50%,-50%); padding:3px 9px; border-radius:999px; background:rgba(16,20,30,.62); color:#fff; font-size:12px; font-weight:600; white-space:nowrap; } .label b { margin-left:3px; color:#ffd9a3; } .label b:first-child { margin-left:0; } .label.air { display:grid; justify-items:center; gap:2px; max-width:230px; padding:6px 12px; border-radius:14px; white-space:normal; text-align:center; background:rgba(150,84,18,.9); box-shadow:0 0 0 2px #e0932f, 0 6px 18px rgba(0,0,0,.35); } .label.air-2 { background:rgba(150,28,34,.92); box-shadow:0 0 0 2px #e5484d, 0 6px 18px rgba(0,0,0,.35); } .label.air small { display:flex; gap:5px; align-items:flex-start; font-size:11.5px; font-weight:500; line-height:1.3; text-align:left; } .label.air ha-icon { --mdc-icon-size:14px; flex:none; margin-top:1px; }
    .device { position:absolute; transform:translate(-50%,-50%); width:40px; min-height:40px; padding:0; border-radius:50%; pointer-events:auto; background:var(--surface); box-shadow:0 6px 16px -6px rgba(0,0,0,.6); } .device.on { border-color:#f5b642; color:#5a3a00; background:#ffd98f; }
    .hint { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); padding:7px 14px; border-radius:999px; background:rgba(16,20,30,.66); color:#fff; font-size:13px; text-align:center; pointer-events:none; }
    .panel { position:absolute; left:50%; bottom:16px; transform:translateX(-50%); width:min(520px,calc(100% - 28px)); }
    .head { display:flex; align-items:center; gap:10px; margin-bottom:10px; } .head strong { font-size:16px; overflow-wrap:anywhere; } .head .round { margin-left:auto; } .head .all { margin-left:auto; min-height:40px; } .head .all+.round { margin-left:0; }
    .rows { display:grid; gap:6px; max-height:min(46vh,360px); overflow-y:auto; margin:0 -4px; padding:4px; } .lamp { display:flex; align-items:center; gap:10px; min-width:0; } .lamp .what { flex:1 1 90px; min-width:0; font-weight:600; line-height:1.25; overflow-wrap:anywhere; } .what small { display:block; font-weight:500; } .lamp .slide { flex:1 1 130px; min-width:0; } .gap { flex:none; width:44px; } .plain { border-color:transparent; background:transparent; }
    .machine .big { --mdc-icon-size:26px; color:var(--muted); } .machine .big.run { color:var(--orange); } .pill { margin-left:auto; padding:3px 10px; border-radius:99px; background:var(--soft); font-size:12.5px; font-weight:700; white-space:nowrap; } .pill.run { background:var(--orange-soft); color:var(--orange); } .pill.done { color:var(--green); } .pill.error { color:#e5484d; } .pill+.round { margin-left:0; }
    .machine .what { margin:0 0 10px; font-weight:600; } .progress { height:8px; border-radius:99px; background:var(--soft); overflow:hidden; } .progress i { display:block; height:100%; border-radius:inherit; background:var(--orange); transition:width .6s; } .times { display:flex; justify-content:space-between; gap:10px; margin:6px 0 10px; font-size:13px; }
    .air-box { margin-bottom:12px; } .advice { display:flex; gap:8px; align-items:flex-start; margin:0 0 8px; padding:9px 12px; border-radius:12px; background:color-mix(in srgb,#e0932f 18%,transparent); font-weight:600; } .air-2 .advice { background:color-mix(in srgb,#e5484d 20%,transparent); } .advice ha-icon { flex:none; color:#e0932f; } .air-2 .advice ha-icon { color:#e5484d; }
    .readings { display:flex; flex-wrap:wrap; gap:6px; } .reading { display:grid; justify-items:start; gap:0; min-height:44px; padding:5px 12px; border-radius:12px; } .reading small { color:var(--muted); font-size:11.5px; } .reading.level-1 { border-color:#e0932f; } .reading.level-2 { border-color:#e5484d; }
    .others { margin-bottom:10px; } .acts { display:flex; flex-wrap:wrap; align-items:center; gap:8px; } .slide { display:flex; align-items:center; gap:10px; flex:1 1 160px; } .slide b { min-width:44px; text-align:right; }
    @media(max-width:700px) { .bar { left:10px; right:10px; top:10px; } .bar .seg:first-child button:not(.active) span { display:none; } .bar button { padding:0 11px; } }
  `];
}
declare global { interface HTMLElementTagNameMap { "family-home-view": FamilyHomeView } }
