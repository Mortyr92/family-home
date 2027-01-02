import { At as e, C as t, D as n, E as r, Ft as i, G as a, H as o, It as s, Mt as c, Nt as l, Pt as u, Rt as d, S as f, _ as p, b as m, g as h, h as g, j as _, jt as v, m as y, p as b, r as x, rt as S, t as C, vt as w, w as T, x as E, y as D } from "./family-home-decorate-v4T_SC9G.js";
import { D as O, O as k, _ as A, g as j, h as M, l as N, r as P, s as F, st as I, u as L, y as R } from "./family-home-knob-B2_XHNWn.js";
// node_modules/lit-html/directive.js
var z = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, B = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), V = class {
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
}, H = "important", U = " !" + H, W = B(class extends V {
	constructor(e) {
		if (super(e), e.type !== z.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(U);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? H : "") : n[e] = r;
			}
		}
		return i;
	}
}), G, K = () => {
	G &&= (clearTimeout(G.timer), G.scene.dispose(), void 0);
};
window.addEventListener("family-home-free-3d", K);
var q = 9e5, J = class extends l {
	constructor(...e) {
		super(...e), this.language = "en", this.view = "cut", this.floorId = "", this.still = !1, this.failed = !1, this.labels = localStorage.getItem("family-home-labels") !== "off", this.spots = [], this.inverted = /* @__PURE__ */ new Set(), this.note = "", this.noteTimer = 0;
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		if (this.watch?.disconnect(), clearTimeout(this.noteTimer), this.note = "", this.scene) {
			K();
			let e = this.scene;
			e.pause(), e.onTap = e.onHold = e.onDraw = void 0, this.seenHouse ? G = {
				scene: e,
				house: JSON.stringify(this.seenHouse),
				timer: window.setTimeout(K, q)
			} : e.dispose();
		}
		this.scene = void 0, this.seen = this.seenHouse = void 0, super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		if (G && this.house && G.house === JSON.stringify(this.house)) clearTimeout(G.timer), this.scene = G.scene, G = void 0, this.canvas.replaceWith(this.scene.canvas), this.seenHouse = this.house, this.inverted = N(this.house), this.floorId = this.house.floors[0].id, this.view = "cut", this.scene.resume(), this.scene.setFloor(this.floorId), this.scene.setView("cut");
		else {
			K();
			let e = document.createElement("canvas");
			this.canvas.replaceWith(e);
			try {
				this.scene = new L(e, !0);
			} catch {
				this.failed = !0;
				return;
			}
		}
		this.scene.onTap = (e) => this.tap(e), this.scene.onHold = (e) => {
			let t = this.knobAt(e);
			t?.entity && (navigator.vibrate?.(18), this.card(t.entity));
		}, this.scene.onDraw = () => this.place(), this.watch = new ResizeObserver(() => {
			this.scene?.resize(this.offsetWidth, this.offsetHeight);
		}), this.watch.observe(this), this.scene.resize(this.offsetWidth, this.offsetHeight), this.show();
	}
	updated(e) {
		e.has("still") && (this.still ? this.scene?.pause() : this.scene?.resume()), this.show();
		let t = e.get("hass");
		t && t.areas !== this.hass?.areas && this.place();
	}
	show() {
		this.scene && this.house && this.hass && (this.seenHouse !== this.house && (this.seenHouse = this.house, this.inverted = N(this.house), this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.scene.setHouse(this.house), this.scene.setFloor(this.floorId), this.seen = void 0), this.seen !== this.hass.states && this.changed() && (this.seen = this.hass.states, this.scene.setStates(this.source)));
	}
	changed() {
		let e = this.seen, t = this.hass.states;
		if (!e) return !0;
		let n = /* @__PURE__ */ new Set(["sun.sun"]), r = k(t, this.house.weather);
		r && n.add(r);
		for (let e of this.house.floors) {
			for (let t of [
				...e.lamps,
				...e.items,
				...e.openings
			]) t.entity && n.add(t.entity);
			for (let t of e.lamps) for (let e of S(t)) n.add(e);
			for (let t of e.openings) for (let e of [t.cover, t.cover2]) e?.entity && n.add(e.entity);
			for (let t of e.rooms) {
				t.sensor && n.add(t.sensor);
				for (let e of t.air || []) n.add(e);
			}
			for (let r of e.items) if (r.entity && T.includes(r.kind)) for (let e of _(t, this.hass, r.entity).ids) n.add(e);
		}
		return [...n].some((n) => e[n] !== t[n]);
	}
	get source() {
		let e = () => this.hass.states;
		return {
			light: (t) => D(e(), t),
			cover: (t, n) => g(e(), t, n),
			open: (t) => E(e(), t),
			on: (t) => p(e(), t),
			knob: (t) => F(e(), t, this.inverted.has(t.entity || "")),
			air: (t) => b(e(), t.entity),
			machine: (t) => _(e(), this.hass, t.entity),
			quality: (t) => r(e(), t.air).level,
			sun: () => f(e()),
			weather: () => O(e(), this.house?.weather)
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
			return t && S(t)[0];
		}
		if (e.type === "item") return n.items.find((t) => t.id === e.id)?.entity;
		let r = n.openings.find((t) => t.id === e.id);
		return r && this.together(r)[0];
	}
	together(e) {
		return [...a(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	knobAt(e) {
		return e.pick?.knob ? this.house?.floors.find((t) => t.id === e.floor)?.items.find((t) => t.id === e.pick.id) : void 0;
	}
	card(e) {
		this.roomId = this.machineId = void 0, this.chosen = e;
	}
	tell(e) {
		this.note = e, clearTimeout(this.noteTimer), this.noteTimer = window.setTimeout(() => this.note = "", 4e3);
	}
	press(e) {
		let t = this.hass.states;
		if (this.note = "", !e.entity) {
			this.scene?.pulse(e.id), this.tell(this.s("This button has no device yet. Choose one in Build house.", "Deze knop heeft nog geen apparaat. Kies er een in Huis bouwen."));
			return;
		}
		let n = P(t, e);
		if (navigator.vibrate?.(10), n) this.chosen = this.roomId = this.machineId = void 0, this.scene?.pulse(e.id), this.call(n.domain, n.service, n.data);
		else {
			if (F(t, e).gone) {
				let n = e.name || (t[e.entity] ? m(t, e.entity) : this.s("This device", "Dit apparaat"));
				this.tell(this.s(`${n} is not available right now.`, `${n} is nu niet beschikbaar.`));
			}
			this.card(e.entity);
		}
	}
	tap(e) {
		let n = this.knobAt(e);
		if (n) {
			this.press(n);
			return;
		}
		let r = e.pick?.type === "item" ? this.house?.floors.find((t) => t.id === e.floor)?.items.find((t) => t.id === e.pick.id && t.entity && T.includes(t.kind)) : void 0;
		if (r) {
			this.roomId = void 0, this.chosen = void 0, this.machineId = r.id;
			return;
		}
		this.machineId = void 0;
		let i = e.pick && this.entityOf(e.pick, e.floor), a = e.pick?.type === "lamp" ? this.house?.floors.find((t) => t.id === e.floor)?.lamps.find((t) => t.id === e.pick.id) : void 0, o = a && !a.entity ? S(a) : [];
		i && (this.roomId = void 0), i && o.length > 1 ? (this.chosen = i, this.call("homeassistant", o.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: o })) : i ? (this.chosen = i, t(i) && this.call("homeassistant", "toggle", { entity_id: i })) : (this.chosen = void 0, this.roomId = this.roomOf(e)?.id);
	}
	roomOf(e) {
		let t = this.house?.floors.find((t) => t.id === e.floor);
		if (!t || this.view !== "cut") return;
		let n = e.pick?.type === "item" ? t.items.find((t) => t.id === e.pick.id) : void 0, r = n ? [n.x, n.y] : e.point;
		return r && M(t, r);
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
		let i = [], a = this.hass.states, s = (e, [n, r], a, o) => {
			let s = t.project(n, r, a);
			s && i.push({
				key: e,
				x: Math.round(s[0] * 2) / 2,
				y: Math.round(s[1] * 2) / 2,
				...o
			});
		};
		if (this.view === "cut" && this.labels) for (let t of e.rooms) {
			let e = t.sensor ? a[t.sensor] : void 0, i = e && !h(a, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0, c = !t.hidden && this.house.names !== !1, l = r(a, t.air), u = l.worst && n(l.worst, (e, t) => this.s(e, t));
			(c || i !== void 0 || u) && s(t.id, o(t.points), .05, {
				name: c || u ? j(t, this.hass) : "",
				entity: t.sensor || void 0,
				...u ? {
					level: l.level,
					advice: `${u.name} ${u.value} · ${u.advice}`
				} : {},
				value: i === void 0 ? void 0 : `${Number.isFinite(Number(i)) ? Number(i).toLocaleString(this.language, { maximumFractionDigits: 1 }) : i}${e.attributes.unit_of_measurement || (e.entity_id.startsWith("climate.") ? "°" : "")}`
			});
		}
		if (this.view !== "outside") for (let n of e.items) w(n.kind) && s(n.id, [n.x, n.y], (n.z || 0) + n.h, {
			name: n.name || m(a, n.entity) || this.s("Button", "Knop"),
			knob: Math.round(t.sizeOf(n.id)),
			label: !!n.label && this.view === "cut",
			entity: n.entity,
			on: F(a, n, this.inverted.has(n.entity || "")).on
		});
		JSON.stringify(i) !== JSON.stringify(this.spots) && (this.spots = i);
	}
	choose(e) {
		this.view = e, this.chosen = this.roomId = this.machineId = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return s`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>`;
		let e = this.house?.floors || [], t = this.house?.start?.[this.view === "outside" ? "outside" : "cut"] && this.view !== "inside" ? this.s("Back to the start position", "Terug naar de startpositie") : this.s("Whole house in view", "Hele huis in beeld"), n = [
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
		return s`<canvas></canvas>
      <div class="labels">${this.spots.map((e) => {
			let t = W({
				left: `${e.x}px`,
				top: `${e.y}px`
			});
			return e.knob ? s`<button class="knob" data-knob=${e.key} style=${W({
				left: `${e.x}px`,
				top: `${e.y}px`,
				width: `${e.knob * 2}px`,
				height: `${e.knob * 2}px`
			})} aria-label=${e.name} aria-pressed=${!!e.on} @click=${() => {
				let t = this.floor?.items.find((t) => t.id === e.key);
				t && this.press(t);
			}}>${e.label ? s`<span class="label">${e.name}</span>` : u}</button>` : s`<span class=${`label ${e.level ? `air air-${e.level}` : ""}`} data-room=${e.key} style=${t}>${e.name}${e.value ? s` <b>${e.value}</b>` : u}${e.advice ? s`<small><ha-icon icon="mdi:air-filter"></ha-icon>${e.advice}</small>` : u}</span>`;
		})}</div>
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${n.map(([e, t, n]) => s`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${n} aria-label=${n} @click=${() => this.choose(e)}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        ${e.length > 1 && this.view !== "outside" ? s`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${e.map((e) => s`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.roomId = void 0, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : u}
        <div class="seg">${this.view === "cut" ? s`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : u}<button class="round" title=${t} aria-label=${t} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.note ? s`<div class="hint note" role="status">${this.note}</div>` : this.view === "inside" && !this.chosen ? s`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : u}
      ${this.machineId ? this.machineCard() : this.chosen ? this.device(this.chosen) : this.roomCard()}`;
	}
	machineCard() {
		let e = this.house?.floors.flatMap((e) => e.items).find((e) => e.id === this.machineId);
		if (!e?.entity) return u;
		let t = this.hass.states, n = _(t, this.hass, e.entity), r = this.hass.devices?.[this.hass.entities?.[e.entity]?.device_id || ""], i = r?.name_by_user || r?.name || m(t, e.entity), a = h(t, e.entity) ? this.s("Not available", "Niet beschikbaar") : this.s(...{
			run: ["Running", "Bezig"],
			pause: ["Paused", "Gepauzeerd"],
			wait: ["Starts later", "Start later"],
			done: ["Done", "Klaar"],
			idle: ["On", "Aan"],
			off: ["Off", "Uit"],
			error: ["Fault", "Storing"]
		}[n.stage]), o = n.left !== void 0 && n.stage === "run" ? new Date(Date.now() + n.left * 6e4).toLocaleTimeString(this.language, {
			hour: "2-digit",
			minute: "2-digit"
		}) : void 0, c = n.left === void 0 ? void 0 : n.left >= 60 ? this.s(`${Math.floor(n.left / 60)} h ${Math.round(n.left % 60)} min left`, `nog ${Math.floor(n.left / 60)} u ${Math.round(n.left % 60)} min`) : this.s(`${Math.max(1, Math.round(n.left))} min left`, `nog ${Math.max(1, Math.round(n.left))} min`), l = {
			washer: "mdi:washing-machine",
			dryer: "mdi:tumble-dryer",
			dishwasher: "mdi:dishwasher"
		}[e.kind];
		return s`<section class="card panel machine" aria-label=${i}><div class="head"><ha-icon class=${`big ${n.stage}`} icon=${l}></ha-icon><strong>${i}</strong><span class=${`pill ${n.stage}`}>${a}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.machineId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${n.program || n.phase ? s`<p class="what">${[n.program, n.phase].filter(Boolean).join(" · ")}</p>` : u}
      ${n.progress !== void 0 || c ? s`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(n.progress ?? 0)} aria-label=${this.s("Progress", "Voortgang")}><i style=${W({ width: `${Math.min(100, Math.max(0, n.progress ?? 0))}%` })}></i></div><p class="muted times">${c ? s`<span>${c}</span>` : u}${o ? s`<span>${this.s(`ready at ${o}`, `klaar om ${o}`)}</span>` : u}</p>` : u}
      <div class="acts"><button @click=${() => this.more(n.status || e.entity)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	roomCard() {
		let e = this.floor, t = e?.rooms.find((e) => e.id === this.roomId);
		if (!e || !t || this.view !== "cut") return u;
		let i = this.hass.states, a = j(t, this.hass), o = A(t, e, this.house, i, this.hass), c = o.some((e) => R(e, i).on), l = [...new Set(o.flatMap((e) => e.entities))], d = r(i, t.air), f = (e, t) => this.s(e, t);
		return s`<section class="card panel" aria-label=${a}><div class="head"><strong>${a}</strong>${o.length > 1 ? s`<button class=${`all ${c ? "active" : ""}`} @click=${() => this.switch(l, !c)}><ha-icon icon="mdi:power"></ha-icon>${c ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : u}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${d.readings.length ? s`<div class=${`air-box air-${d.level}`}>${d.worst ? s`<p class="advice" role="status"><ha-icon icon="mdi:air-filter"></ha-icon>${n(d.worst, f).advice}</p>` : u}<div class="readings">${d.readings.map((e) => {
			let t = n(e, f);
			return s`<button class=${`reading level-${e.level}`} @click=${() => this.more(e.entity)}><small>${t.name}</small><b>${t.value}</b></button>`;
		})}</div></div>` : u}
      ${o.length ? s`<div class="rows">${o.map((e) => this.lampRow(e))}</div>` : s`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
	}
	lampRow(e) {
		let { on: t, gone: n, level: r, dimmable: i } = R(e, this.hass.states);
		return s`<div class="lamp"><button class=${`round ${t ? "active" : ""}`} aria-pressed=${t} ?disabled=${n} aria-label=${t ? this.s(`Turn off ${e.name}`, `${e.name} uitzetten`) : this.s(`Turn on ${e.name}`, `${e.name} aanzetten`)} @click=${() => this.switch(e.entities, !t)}><ha-icon icon=${e.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${e.name}${n ? s`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : u}</span>
      ${i.length ? s`<label class="slide"><input type="range" min="0" max="100" .value=${String(r)} aria-label=${this.s(`Brightness of ${e.name}`, `Helderheid van ${e.name}`)} ?disabled=${n} @change=${(t) => {
			let n = Number(t.target.value);
			n ? this.call("light", "turn_on", {
				entity_id: i.length === 1 ? i[0] : i,
				brightness_pct: n
			}) : this.switch(e.entities, !1);
		}}><b>${r}%</b></label>` : s`<span class="muted">${t ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${e.own ? s`<span class="gap"></span>` : s`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${e.name}`, `Meer over ${e.name}`)} @click=${() => this.more(e.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
	}
	switch(e, t) {
		e.length && this.call("homeassistant", t ? "turn_on" : "turn_off", { entity_id: e.length === 1 ? e[0] : e });
	}
	siblings(e) {
		let t = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(S)]).find((t) => t.length > 1 && t.includes(e));
		return t ? s`<div class="acts others">${t.map((t) => s`<button class=${t === e ? "active" : ""} aria-pressed=${t === e} @click=${() => this.chosen = t}>${m(this.hass.states, t)}</button>`)}</div>` : u;
	}
	device(e) {
		let n = this.hass.states, r = n[e], i = e.split(".")[0], a = Number(r?.attributes.supported_features) || 0, o = h(n, e), c = Math.round(y(n, e) * 100), l = r?.state === "on", d = i === "light" && (r?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), f = Math.round((Number(r?.attributes.brightness) || 0) / 2.55), p = (t, n, r) => s`<button class="round" title=${n} aria-label=${n} ?disabled=${o} @click=${() => this.call("cover", r, { entity_id: e })}><ha-icon icon=${t}></ha-icon></button>`, g = (e, t, n) => s`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${t} ?disabled=${o} @change=${(e) => n(Number(e.target.value))}><b>${e}%</b></label>`;
		return s`<section class="card panel" aria-label=${m(n, e)}><div class="head"><strong>${m(n, e)}</strong><span class="muted">${o ? this.s("Not available", "Niet beschikbaar") : i === "cover" ? c === 0 ? this.s("Open", "Open") : c === 100 ? this.s("Closed", "Dicht") : this.s(`${c}% closed`, `${c}% dicht`) : i === "light" || t(e) ? l ? this.s("On", "Aan") : this.s("Off", "Uit") : `${r?.state} ${r?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(e)}<div class="acts">${t(e) ? s`<button class=${l ? "active" : ""} ?disabled=${o} @click=${() => this.call("homeassistant", "toggle", { entity_id: e })}><ha-icon icon="mdi:power"></ha-icon>${l ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : u}
        ${d ? g(l ? f : 0, this.s("Brightness", "Helderheid"), (t) => t ? this.call("light", "turn_on", {
			entity_id: e,
			brightness_pct: t
		}) : this.call("light", "turn_off", { entity_id: e })) : u}
        ${i === "cover" ? s`${p("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${p("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${p("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${a & 4 ? g(c, this.s("Closed", "Dicht"), (t) => this.call("cover", "set_cover_position", {
			entity_id: e,
			position: 100 - t
		})) : u}` : u}
        <button @click=${() => this.more(e)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [x, d`
    :host { overflow:hidden; height:100%; }
    canvas { position:absolute; inset:0; }
    .middle { display:grid; place-items:center; height:100%; padding:20px; }
    .bar { position:absolute; left:14px; right:14px; top:14px; display:flex; flex-wrap:wrap; gap:8px; pointer-events:none; } .bar>* { pointer-events:auto; } .bar>:last-child { margin-left:auto; }
    .labels { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
    .label { position:absolute; transform:translate(-50%,-50%); padding:3px 9px; border-radius:999px; background:rgba(16,20,30,.62); color:#fff; font-size:12px; font-weight:600; white-space:nowrap; } .label b { margin-left:3px; color:#ffd9a3; } .label b:first-child { margin-left:0; } .label.air { display:grid; justify-items:center; gap:2px; max-width:230px; padding:6px 12px; border-radius:14px; white-space:normal; text-align:center; background:rgba(150,84,18,.9); box-shadow:0 0 0 2px #e0932f, 0 6px 18px rgba(0,0,0,.35); } .label.air-2 { background:rgba(150,28,34,.92); box-shadow:0 0 0 2px #e5484d, 0 6px 18px rgba(0,0,0,.35); } .label.air small { display:flex; gap:5px; align-items:flex-start; font-size:11.5px; font-weight:500; line-height:1.3; text-align:left; } .label.air ha-icon { --mdc-icon-size:14px; flex:none; margin-top:1px; }
    /* The button itself is drawn in the picture and gets the taps there, so the house can be turned from there too. This one is for the keyboard, a screen reader and its name. */
    .knob { position:absolute; transform:translate(-50%,-50%); min-height:0; padding:0; border:0; border-radius:50%; background:none; pointer-events:none; } .knob .label { left:50%; top:calc(100% + 11px); font-size:11.5px; line-height:1.35; }
    .hint { position:absolute; left:50%; bottom:18px; transform:translateX(-50%); width:max-content; max-width:calc(100% - 28px); padding:7px 14px; border-radius:999px; background:rgba(16,20,30,.66); color:#fff; font-size:13px; text-align:center; pointer-events:none; } .note { z-index:2; }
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
};
C([v({ attribute: !1 })], J.prototype, "hass", void 0), C([v({ attribute: !1 })], J.prototype, "house", void 0), C([v()], J.prototype, "language", void 0), C([e()], J.prototype, "view", void 0), C([e()], J.prototype, "floorId", void 0), C([v({ type: Boolean })], J.prototype, "still", void 0), C([e()], J.prototype, "chosen", void 0), C([e()], J.prototype, "roomId", void 0), C([e()], J.prototype, "machineId", void 0), C([e()], J.prototype, "failed", void 0), C([e()], J.prototype, "labels", void 0), C([e()], J.prototype, "spots", void 0), C([I("canvas")], J.prototype, "canvas", void 0), C([e()], J.prototype, "note", void 0), J = C([c("family-home-view")], J);
export { J as FamilyHomeView };
