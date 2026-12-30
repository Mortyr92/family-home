import { C as e, Ct as t, Et as n, L as r, Ot as i, P as a, S as o, St as s, Tt as c, Y as l, _ as u, b as d, bt as f, g as p, h as m, m as h, p as g, r as _, t as v, wt as y, x as b, xt as x, y as S } from "./family-home-decorate-3vKoElkn.js";
import { c as C, o as w, q as T, s as E, t as D, u as O } from "./family-home-scene-wj2Wm7kU.js";
// node_modules/lit-html/directive.js
var k = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, A = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), j = class {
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
}, M = "important", N = " !" + M, P = A(class extends j {
	constructor(e) {
		if (super(e), e.type !== k.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(N);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? M : "") : n[e] = r;
			}
		}
		return c;
	}
}), F = class extends t {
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
			this.scene = new D(e);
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
	updated(e) {
		this.show();
		let t = e.get("hass");
		t && t.areas !== this.hass?.areas && this.place();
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
			light: (t) => S(e(), t),
			cover: (t, n) => m(e(), t, n),
			open: (t) => b(e(), t),
			on: (t) => u(e(), t),
			air: (t) => g(e(), t.entity),
			sun: () => o(e())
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
		return [...r(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	tap(t) {
		let n = t.pick && this.entityOf(t.pick, t.floor), r = t.pick?.type === "lamp" ? this.house?.floors.find((e) => e.id === t.floor)?.lamps.find((e) => e.id === t.pick.id) : void 0, i = r && !r.entity ? l(r) : [];
		n && (this.roomId = void 0), n && i.length > 1 ? (this.chosen = n, this.call("homeassistant", i.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: i })) : n ? (this.chosen = n, e(n) && this.call("homeassistant", "toggle", { entity_id: n })) : (this.chosen = void 0, this.roomId = this.roomOf(t)?.id);
	}
	roomOf(e) {
		let t = this.house?.floors.find((t) => t.id === e.floor);
		if (!t || this.view !== "cut") return;
		let n = e.pick?.type === "item" ? t.items.find((t) => t.id === e.pick.id) : void 0, r = n ? [n.x, n.y] : e.point;
		return r && w(t, r);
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
			let e = t.sensor ? r[t.sensor] : void 0, n = e && !p(r, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0, o = !t.hidden && this.house.names !== !1;
			(o || n !== void 0) && i(t.id, a(t.points), .05, {
				name: o ? E(t, this.hass) : "",
				entity: t.sensor || void 0,
				value: n === void 0 ? void 0 : `${Number.isFinite(Number(n)) ? Number(n).toLocaleString(this.language, { maximumFractionDigits: 1 }) : n}${e.attributes.unit_of_measurement || (e.entity_id.startsWith("climate.") ? "°" : "")}`
			});
		}
		if (this.view !== "outside") for (let t of e.items) t.kind === "device" && i(t.id, [t.x, t.y], (t.z || 0) + t.h, {
			name: t.name || d(r, t.entity) || this.s("Device", "Apparaat"),
			icon: t.icon || r[t.entity || ""]?.attributes.icon || "mdi:gesture-tap-button",
			entity: t.entity,
			on: u(r, t)
		});
		JSON.stringify(n) !== JSON.stringify(this.spots) && (this.spots = n);
	}
	choose(e) {
		this.view = e, this.chosen = this.roomId = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return n`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>`;
		let t = this.house?.floors || [], r = [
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
		return n`<canvas></canvas>
      <div class="labels">${this.spots.map((t) => {
			let r = P({
				left: `${t.x}px`,
				top: `${t.y}px`
			});
			return t.icon ? n`<button class=${`device ${t.on ? "on" : ""}`} style=${r} title=${t.name} aria-label=${t.name} @click=${() => {
				t.entity && (this.chosen = t.entity, e(t.entity) && this.call("homeassistant", "toggle", { entity_id: t.entity }));
			}}><ha-icon icon=${t.icon}></ha-icon></button>` : n`<span class="label" data-room=${t.key} style=${r}>${t.name}${t.value ? n` <b>${t.value}</b>` : y}</span>`;
		})}</div>
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${r.map(([e, t, r]) => n`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${r} aria-label=${r} @click=${() => this.choose(e)}><ha-icon icon=${t}></ha-icon><span>${r}</span></button>`)}</div>
        ${t.length > 1 && this.view !== "outside" ? n`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${t.map((e) => n`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.roomId = void 0, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : y}
        <div class="seg">${this.view === "cut" ? n`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : y}<button class="round" title=${this.s("Whole house in view", "Hele huis in beeld")} aria-label=${this.s("Whole house in view", "Hele huis in beeld")} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.view === "inside" && !this.chosen ? n`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : y}
      ${this.chosen ? this.device(this.chosen) : this.roomCard()}`;
	}
	roomCard() {
		let e = this.floor, t = e?.rooms.find((e) => e.id === this.roomId);
		if (!e || !t || this.view !== "cut") return y;
		let r = this.hass.states, i = E(t, this.hass), a = C(t, e, this.house, r, this.hass), o = a.some((e) => O(e, r).on), s = [...new Set(a.flatMap((e) => e.entities))];
		return n`<section class="card panel" aria-label=${i}><div class="head"><strong>${i}</strong>${a.length > 1 ? n`<button class=${`all ${o ? "active" : ""}`} @click=${() => this.switch(s, !o)}><ha-icon icon="mdi:power"></ha-icon>${o ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : y}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${a.length ? n`<div class="rows">${a.map((e) => this.lampRow(e))}</div>` : n`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
	}
	lampRow(e) {
		let { on: t, gone: r, level: i, dimmable: a } = O(e, this.hass.states);
		return n`<div class="lamp"><button class=${`round ${t ? "active" : ""}`} aria-pressed=${t} ?disabled=${r} aria-label=${t ? this.s(`Turn off ${e.name}`, `${e.name} uitzetten`) : this.s(`Turn on ${e.name}`, `${e.name} aanzetten`)} @click=${() => this.switch(e.entities, !t)}><ha-icon icon=${e.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${e.name}${r ? n`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : y}</span>
      ${a.length ? n`<label class="slide"><input type="range" min="0" max="100" .value=${String(i)} aria-label=${this.s(`Brightness of ${e.name}`, `Helderheid van ${e.name}`)} ?disabled=${r} @change=${(t) => {
			let n = Number(t.target.value);
			n ? this.call("light", "turn_on", {
				entity_id: a.length === 1 ? a[0] : a,
				brightness_pct: n
			}) : this.switch(e.entities, !1);
		}}><b>${i}%</b></label>` : n`<span class="muted">${t ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${e.own ? n`<span class="gap"></span>` : n`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${e.name}`, `Meer over ${e.name}`)} @click=${() => this.more(e.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
	}
	switch(e, t) {
		e.length && this.call("homeassistant", t ? "turn_on" : "turn_off", { entity_id: e.length === 1 ? e[0] : e });
	}
	siblings(e) {
		let t = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(l)]).find((t) => t.length > 1 && t.includes(e));
		return t ? n`<div class="acts others">${t.map((t) => n`<button class=${t === e ? "active" : ""} aria-pressed=${t === e} @click=${() => this.chosen = t}>${d(this.hass.states, t)}</button>`)}</div>` : y;
	}
	device(t) {
		let r = this.hass.states, i = r[t], a = t.split(".")[0], o = Number(i?.attributes.supported_features) || 0, s = p(r, t), c = Math.round(h(r, t) * 100), l = i?.state === "on", u = a === "light" && (i?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), f = Math.round((Number(i?.attributes.brightness) || 0) / 2.55), m = (e, r, i) => n`<button class="round" title=${r} aria-label=${r} ?disabled=${s} @click=${() => this.call("cover", i, { entity_id: t })}><ha-icon icon=${e}></ha-icon></button>`, g = (e, t, r) => n`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${t} ?disabled=${s} @change=${(e) => r(Number(e.target.value))}><b>${e}%</b></label>`;
		return n`<section class="card panel" aria-label=${d(r, t)}><div class="head"><strong>${d(r, t)}</strong><span class="muted">${s ? this.s("Not available", "Niet beschikbaar") : a === "cover" ? c === 0 ? this.s("Open", "Open") : c === 100 ? this.s("Closed", "Dicht") : this.s(`${c}% closed`, `${c}% dicht`) : a === "light" || e(t) ? l ? this.s("On", "Aan") : this.s("Off", "Uit") : `${i?.state} ${i?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(t)}<div class="acts">${e(t) ? n`<button class=${l ? "active" : ""} ?disabled=${s} @click=${() => this.call("homeassistant", "toggle", { entity_id: t })}><ha-icon icon="mdi:power"></ha-icon>${l ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : y}
        ${u ? g(l ? f : 0, this.s("Brightness", "Helderheid"), (e) => e ? this.call("light", "turn_on", {
			entity_id: t,
			brightness_pct: e
		}) : this.call("light", "turn_off", { entity_id: t })) : y}
        ${a === "cover" ? n`${m("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${m("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${m("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${o & 4 ? g(c, this.s("Closed", "Dicht"), (e) => this.call("cover", "set_cover_position", {
			entity_id: t,
			position: 100 - e
		})) : y}` : y}
        <button @click=${() => this.more(t)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [_, i`
    :host { overflow:hidden; height:100%; }
    canvas { position:absolute; inset:0; }
    .middle { display:grid; place-items:center; height:100%; padding:20px; }
    .bar { position:absolute; left:14px; right:14px; top:14px; display:flex; flex-wrap:wrap; gap:8px; pointer-events:none; } .bar>* { pointer-events:auto; } .bar>:last-child { margin-left:auto; }
    .labels { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
    .label { position:absolute; transform:translate(-50%,-50%); padding:3px 9px; border-radius:999px; background:rgba(16,20,30,.62); color:#fff; font-size:12px; font-weight:600; white-space:nowrap; } .label b { margin-left:3px; color:#ffd9a3; } .label b:first-child { margin-left:0; }
    .device { position:absolute; transform:translate(-50%,-50%); width:40px; min-height:40px; padding:0; border-radius:50%; pointer-events:auto; background:var(--surface); box-shadow:0 6px 16px -6px rgba(0,0,0,.6); } .device.on { border-color:#f5b642; color:#5a3a00; background:#ffd98f; }
    .hint { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); padding:7px 14px; border-radius:999px; background:rgba(16,20,30,.66); color:#fff; font-size:13px; text-align:center; pointer-events:none; }
    .panel { position:absolute; left:50%; bottom:16px; transform:translateX(-50%); width:min(520px,calc(100% - 28px)); }
    .head { display:flex; align-items:center; gap:10px; margin-bottom:10px; } .head strong { font-size:16px; overflow-wrap:anywhere; } .head .round { margin-left:auto; } .head .all { margin-left:auto; min-height:40px; } .head .all+.round { margin-left:0; }
    .rows { display:grid; gap:6px; max-height:min(46vh,360px); overflow-y:auto; margin:0 -4px; padding:4px; } .lamp { display:flex; align-items:center; gap:10px; min-width:0; } .lamp .what { flex:1 1 90px; min-width:0; font-weight:600; line-height:1.25; overflow-wrap:anywhere; } .what small { display:block; font-weight:500; } .lamp .slide { flex:1 1 130px; min-width:0; } .gap { flex:none; width:44px; } .plain { border-color:transparent; background:transparent; }
    .others { margin-bottom:10px; } .acts { display:flex; flex-wrap:wrap; align-items:center; gap:8px; } .slide { display:flex; align-items:center; gap:10px; flex:1 1 160px; } .slide b { min-width:44px; text-align:right; }
    @media(max-width:700px) { .bar { left:10px; right:10px; top:10px; } .bar .seg:first-child button:not(.active) span { display:none; } .bar button { padding:0 11px; } }
  `];
	}
};
v([x({ attribute: !1 })], F.prototype, "hass", void 0), v([x({ attribute: !1 })], F.prototype, "house", void 0), v([x()], F.prototype, "language", void 0), v([f()], F.prototype, "view", void 0), v([f()], F.prototype, "floorId", void 0), v([f()], F.prototype, "chosen", void 0), v([f()], F.prototype, "roomId", void 0), v([f()], F.prototype, "failed", void 0), v([f()], F.prototype, "labels", void 0), v([f()], F.prototype, "spots", void 0), v([T("canvas")], F.prototype, "canvas", void 0), F = v([s("family-home-view")], F);
export { F as FamilyHomeView };
