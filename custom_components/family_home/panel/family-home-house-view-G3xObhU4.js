import { a as e, c as t, i as n, n as r, o as i, r as a, s as o, t as s, u as c } from "./family-home-decorate-CNNUJrGC.js";
import { C as l, c as u, d } from "./family-home-house-JalfYD2o.js";
import { X as f, a as p, d as m, f as h, i as g, l as _, n as v, o as y, p as b, r as x, s as S, t as C, u as w } from "./family-home-controls-Dzs5_EM2.js";
// node_modules/lit-html/directive.js
var T = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, E = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), D = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, O = "important", k = " !" + O, A = E(class extends D {
	constructor(e) {
		if (super(e), e.type !== T.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
	}
	render(e) {
		return Object.keys(e).reduce((t, n) => {
			let r = e[n];
			return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
		}, "");
	}
	update(e, [t]) {
		let { style: n } = e.element;
		if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
		for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
		for (let e in t) {
			let r = t[e];
			if (r != null) {
				this.ft.add(e);
				let t = typeof r == "string" && r.endsWith(k);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? O : "") : n[e] = r;
			}
		}
		return o;
	}
}), j = class extends e {
	constructor(...e) {
		super(...e), this.language = "en", this.view = "cut", this.floorId = "", this.failed = !1, this.labels = localStorage.getItem("family-home-labels") !== "off", this.spots = [];
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		this.watch?.disconnect(), this.scene?.dispose(), this.scene = void 0, this.seen = this.seenHouse = void 0, super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		let e = document.createElement("canvas");
		this.canvas.replaceWith(e);
		try {
			this.scene = new v(e);
		} catch {
			this.failed = !0;
			return;
		}
		this.scene.onTap = (e) => this.tap(e), this.scene.onDraw = () => this.place(), this.watch = new ResizeObserver(() => {
			let e = this.getBoundingClientRect();
			this.scene?.resize(e.width, e.height);
		}), this.watch.observe(this);
		let t = this.getBoundingClientRect();
		this.scene.resize(t.width, t.height), this.show();
	}
	updated() {
		this.show();
	}
	show() {
		this.scene && this.house && this.hass && (this.seenHouse !== this.house && (this.seenHouse = this.house, this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.scene.setHouse(this.house), this.scene.setFloor(this.floorId), this.seen = void 0), this.seen !== this.hass.states && this.changed() && (this.seen = this.hass.states, this.scene.setStates(this.source)));
	}
	changed() {
		let e = this.seen, t = this.hass.states;
		if (!e) return !0;
		let n = /* @__PURE__ */ new Set(["sun.sun"]);
		for (let e of this.house.floors) {
			for (let t of [
				...e.lamps,
				...e.items,
				...e.openings
			]) t.entity && n.add(t.entity);
			for (let t of e.lamps) for (let e of l(t)) n.add(e);
			for (let t of e.openings) for (let e of [t.cover, t.cover2]) e?.entity && n.add(e.entity);
			for (let t of e.rooms) t.sensor && n.add(t.sensor);
		}
		return [...n].some((n) => e[n] !== t[n]);
	}
	get source() {
		let e = () => this.hass.states;
		return {
			light: (t) => _(e(), t),
			cover: (t, n) => p(e(), t, n),
			open: (t) => m(e(), t),
			on: (t) => S(e(), t),
			air: (t) => x(e(), t.entity),
			sun: () => h(e())
		};
	}
	get floor() {
		return this.house?.floors.find((e) => e.id === this.floorId);
	}
	entityOf(e, t) {
		let n = this.house?.floors.find((e) => e.id === t);
		if (!n) return;
		if (e.type === "lamp") {
			let t = n.lamps.find((t) => t.id === e.id);
			return t && l(t)[0];
		}
		if (e.type === "item") return n.items.find((t) => t.id === e.id)?.entity;
		let r = n.openings.find((t) => t.id === e.id);
		return r && this.together(r)[0];
	}
	together(e) {
		return [...d(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	tap(e) {
		let t = e.pick && this.entityOf(e.pick, e.floor), n = e.pick?.type === "lamp" ? this.house?.floors.find((t) => t.id === e.floor)?.lamps.find((t) => t.id === e.pick.id) : void 0, r = n && !n.entity ? l(n) : [];
		t && r.length > 1 ? (this.chosen = t, this.call("homeassistant", r.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: r })) : t ? (this.chosen = t, b(t) && this.call("homeassistant", "toggle", { entity_id: t })) : this.chosen = void 0;
	}
	call(e, t, n) {
		this.hass?.callService(e, t, n)?.catch?.((e) => console.warn("Family Home:", e));
	}
	more(e) {
		this.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}));
	}
	place() {
		let e = this.floor, t = this.scene;
		if (!e || !t || !this.hass) return;
		let n = [], r = this.hass.states, i = (e, [r, i], a, o) => {
			let s = t.project(r, i, a);
			s && n.push({
				key: e,
				x: Math.round(s[0] * 2) / 2,
				y: Math.round(s[1] * 2) / 2,
				...o
			});
		};
		if (this.view === "cut" && this.labels) for (let t of e.rooms) {
			let e = t.sensor ? r[t.sensor] : void 0, n = e && !y(r, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0;
			i(t.id, u(t.points), .05, {
				name: t.name,
				entity: t.sensor || void 0,
				value: n === void 0 ? void 0 : `${Number.isFinite(Number(n)) ? Number(n).toLocaleString(this.language, { maximumFractionDigits: 1 }) : n}${e.attributes.unit_of_measurement || (e.entity_id.startsWith("climate.") ? "°" : "")}`
			});
		}
		if (this.view !== "outside") for (let t of e.items) t.kind === "device" && i(t.id, [t.x, t.y], (t.z || 0) + t.h, {
			name: t.name || w(r, t.entity) || this.s("Device", "Apparaat"),
			icon: t.icon || r[t.entity || ""]?.attributes.icon || "mdi:gesture-tap-button",
			entity: t.entity,
			on: S(r, t)
		});
		JSON.stringify(n) !== JSON.stringify(this.spots) && (this.spots = n);
	}
	choose(e) {
		this.view = e, this.chosen = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return t`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>`;
		let e = this.house?.floors || [], n = [
			[
				"cut",
				"mdi:floor-plan",
				this.s("Above", "Boven")
			],
			[
				"outside",
				"mdi:home-outline",
				this.s("Outside", "Buiten")
			],
			[
				"inside",
				"mdi:human-male-height",
				this.s("Inside", "Binnen")
			]
		];
		return t`<canvas></canvas>
      <div class="labels">${this.spots.map((e) => {
			let n = A({
				left: `${e.x}px`,
				top: `${e.y}px`
			});
			return e.icon ? t`<button class=${`device ${e.on ? "on" : ""}`} style=${n} title=${e.name} aria-label=${e.name} @click=${() => {
				e.entity && (this.chosen = e.entity, b(e.entity) && this.call("homeassistant", "toggle", { entity_id: e.entity }));
			}}><ha-icon icon=${e.icon}></ha-icon></button>` : t`<span class="label" style=${n}>${e.name}${e.value ? t` <b>${e.value}</b>` : i}</span>`;
		})}</div>
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${n.map(([e, n, r]) => t`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${r} aria-label=${r} @click=${() => this.choose(e)}><ha-icon icon=${n}></ha-icon><span>${r}</span></button>`)}</div>
        ${e.length > 1 && this.view !== "outside" ? t`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${e.map((e) => t`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : i}
        <div class="seg">${this.view === "cut" ? t`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : i}<button class="round" title=${this.s("Whole house in view", "Hele huis in beeld")} aria-label=${this.s("Whole house in view", "Hele huis in beeld")} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.view === "inside" && !this.chosen ? t`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : i}
      ${this.chosen ? this.device(this.chosen) : i}`;
	}
	siblings(e) {
		let n = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(l)]).find((t) => t.length > 1 && t.includes(e));
		return n ? t`<div class="acts others">${n.map((n) => t`<button class=${n === e ? "active" : ""} aria-pressed=${n === e} @click=${() => this.chosen = n}>${w(this.hass.states, n)}</button>`)}</div>` : i;
	}
	device(e) {
		let n = this.hass.states, r = n[e], a = e.split(".")[0], o = Number(r?.attributes.supported_features) || 0, s = y(n, e), c = Math.round(g(n, e) * 100), l = r?.state === "on", u = a === "light" && (r?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), d = Math.round((Number(r?.attributes.brightness) || 0) / 2.55), f = (n, r, i) => t`<button class="round" title=${r} aria-label=${r} ?disabled=${s} @click=${() => this.call("cover", i, { entity_id: e })}><ha-icon icon=${n}></ha-icon></button>`, p = (e, n, r) => t`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${n} ?disabled=${s} @change=${(e) => r(Number(e.target.value))}><b>${e}%</b></label>`;
		return t`<section class="card panel" aria-label=${w(n, e)}><div class="head"><strong>${w(n, e)}</strong><span class="muted">${s ? this.s("Not available", "Niet beschikbaar") : a === "cover" ? c === 0 ? this.s("Open", "Open") : c === 100 ? this.s("Closed", "Dicht") : this.s(`${c}% closed`, `${c}% dicht`) : a === "light" || b(e) ? l ? this.s("On", "Aan") : this.s("Off", "Uit") : `${r?.state} ${r?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(e)}<div class="acts">${b(e) ? t`<button class=${l ? "active" : ""} ?disabled=${s} @click=${() => this.call("homeassistant", "toggle", { entity_id: e })}><ha-icon icon="mdi:power"></ha-icon>${l ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : i}
        ${u ? p(l ? d : 0, this.s("Brightness", "Helderheid"), (t) => t ? this.call("light", "turn_on", {
			entity_id: e,
			brightness_pct: t
		}) : this.call("light", "turn_off", { entity_id: e })) : i}
        ${a === "cover" ? t`${f("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${f("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${f("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${o & 4 ? p(c, this.s("Closed", "Dicht"), (t) => this.call("cover", "set_cover_position", {
			entity_id: e,
			position: 100 - t
		})) : i}` : i}
        <button @click=${() => this.more(e)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [C, c`
    :host { overflow:hidden; height:100%; }
    canvas { position:absolute; inset:0; }
    .middle { display:grid; place-items:center; height:100%; padding:20px; }
    .bar { position:absolute; left:14px; right:14px; top:14px; display:flex; flex-wrap:wrap; gap:8px; pointer-events:none; } .bar>* { pointer-events:auto; } .bar>:last-child { margin-left:auto; }
    .labels { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
    .label { position:absolute; transform:translate(-50%,-50%); padding:3px 9px; border-radius:999px; background:rgba(16,20,30,.62); color:#fff; font-size:12px; font-weight:600; white-space:nowrap; } .label b { margin-left:3px; color:#ffd9a3; }
    .device { position:absolute; transform:translate(-50%,-50%); width:40px; min-height:40px; padding:0; border-radius:50%; pointer-events:auto; background:var(--surface); box-shadow:0 6px 16px -6px rgba(0,0,0,.6); } .device.on { border-color:#f5b642; color:#5a3a00; background:#ffd98f; }
    .hint { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); padding:7px 14px; border-radius:999px; background:rgba(16,20,30,.66); color:#fff; font-size:13px; text-align:center; pointer-events:none; }
    .panel { position:absolute; left:50%; bottom:16px; transform:translateX(-50%); width:min(520px,calc(100% - 28px)); }
    .head { display:flex; align-items:center; gap:10px; margin-bottom:10px; } .head strong { font-size:16px; overflow-wrap:anywhere; } .head .round { margin-left:auto; }
    .others { margin-bottom:10px; } .acts { display:flex; flex-wrap:wrap; align-items:center; gap:8px; } .slide { display:flex; align-items:center; gap:10px; flex:1 1 160px; } .slide b { min-width:44px; text-align:right; }
    @media(max-width:700px) { .bar { left:10px; right:10px; top:10px; } .bar .seg:first-child button:not(.active) span { display:none; } .bar button { padding:0 11px; } }
  `];
	}
};
s([a({ attribute: !1 })], j.prototype, "hass", void 0), s([a({ attribute: !1 })], j.prototype, "house", void 0), s([a()], j.prototype, "language", void 0), s([r()], j.prototype, "view", void 0), s([r()], j.prototype, "floorId", void 0), s([r()], j.prototype, "chosen", void 0), s([r()], j.prototype, "failed", void 0), s([r()], j.prototype, "labels", void 0), s([r()], j.prototype, "spots", void 0), s([f("canvas")], j.prototype, "canvas", void 0), j = s([n("family-home-view")], j);
export { j as FamilyHomeView };
