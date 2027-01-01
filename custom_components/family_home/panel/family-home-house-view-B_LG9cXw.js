import { At as e, C as t, D as n, E as r, G as i, H as a, It as o, Mt as s, Nt as c, Ot as l, Pt as u, S as d, _ as f, b as p, g as m, h, j as g, jt as _, kt as v, m as y, p as b, r as x, rt as S, t as C, w, x as T, y as E } from "./family-home-decorate-BwuSpclR.js";
import { Y as D, c as O, g as k, h as A, o as j, s as M, t as N, u as P } from "./family-home-scene-Cq4M__yz.js";
// node_modules/lit-html/directive.js
var F = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, I = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), L = class {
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
}, R = "important", z = " !" + R, B = I(class extends L {
	constructor(e) {
		if (super(e), e.type !== F.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(z);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? R : "") : n[e] = r;
			}
		}
		return c;
	}
}), V, H = () => {
	V &&= (clearTimeout(V.timer), V.scene.dispose(), void 0);
};
window.addEventListener("family-home-free-3d", H);
var U = 9e5, W = class extends _ {
	constructor(...e) {
		super(...e), this.language = "en", this.view = "cut", this.floorId = "", this.still = !1, this.failed = !1, this.labels = localStorage.getItem("family-home-labels") !== "off", this.spots = [];
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		if (this.watch?.disconnect(), this.scene) {
			H();
			let e = this.scene;
			e.pause(), e.onTap = e.onDraw = void 0, this.seenHouse ? V = {
				scene: e,
				house: JSON.stringify(this.seenHouse),
				timer: window.setTimeout(H, U)
			} : e.dispose();
		}
		this.scene = void 0, this.seen = this.seenHouse = void 0, super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		if (V && this.house && V.house === JSON.stringify(this.house)) clearTimeout(V.timer), this.scene = V.scene, V = void 0, this.canvas.replaceWith(this.scene.canvas), this.seenHouse = this.house, this.floorId = this.house.floors[0].id, this.view = "cut", this.scene.resume(), this.scene.setFloor(this.floorId), this.scene.setView("cut");
		else {
			H();
			let e = document.createElement("canvas");
			this.canvas.replaceWith(e);
			try {
				this.scene = new N(e, !0);
			} catch {
				this.failed = !0;
				return;
			}
		}
		this.scene.onTap = (e) => this.tap(e), this.scene.onDraw = () => this.place(), this.watch = new ResizeObserver(() => {
			let e = this.getBoundingClientRect();
			this.scene?.resize(e.width, e.height);
		}), this.watch.observe(this);
		let e = this.getBoundingClientRect();
		this.scene.resize(e.width, e.height), this.show();
	}
	updated(e) {
		e.has("still") && (this.still ? this.scene?.pause() : this.scene?.resume()), this.show();
		let t = e.get("hass");
		t && t.areas !== this.hass?.areas && this.place();
	}
	show() {
		this.scene && this.house && this.hass && (this.seenHouse !== this.house && (this.seenHouse = this.house, this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.scene.setHouse(this.house), this.scene.setFloor(this.floorId), this.seen = void 0), this.seen !== this.hass.states && this.changed() && (this.seen = this.hass.states, this.scene.setStates(this.source)));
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
			for (let r of e.items) if (r.entity && w.includes(r.kind)) for (let e of g(t, this.hass, r.entity).ids) n.add(e);
		}
		return [...n].some((n) => e[n] !== t[n]);
	}
	get source() {
		let e = () => this.hass.states;
		return {
			light: (t) => E(e(), t),
			cover: (t, n) => h(e(), t, n),
			open: (t) => T(e(), t),
			on: (t) => f(e(), t),
			air: (t) => b(e(), t.entity),
			machine: (t) => g(e(), this.hass, t.entity),
			quality: (t) => r(e(), t.air).level,
			sun: () => d(e()),
			weather: () => A(e(), this.house?.weather)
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
		return [...i(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	tap(e) {
		let n = e.pick?.type === "item" ? this.house?.floors.find((t) => t.id === e.floor)?.items.find((t) => t.id === e.pick.id && t.entity && w.includes(t.kind)) : void 0;
		if (n) {
			this.roomId = void 0, this.chosen = void 0, this.machineId = n.id;
			return;
		}
		this.machineId = void 0;
		let r = e.pick && this.entityOf(e.pick, e.floor), i = e.pick?.type === "lamp" ? this.house?.floors.find((t) => t.id === e.floor)?.lamps.find((t) => t.id === e.pick.id) : void 0, a = i && !i.entity ? S(i) : [];
		r && (this.roomId = void 0), r && a.length > 1 ? (this.chosen = r, this.call("homeassistant", a.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: a })) : r ? (this.chosen = r, t(r) && this.call("homeassistant", "toggle", { entity_id: r })) : (this.chosen = void 0, this.roomId = this.roomOf(e)?.id);
	}
	roomOf(e) {
		let t = this.house?.floors.find((t) => t.id === e.floor);
		if (!t || this.view !== "cut") return;
		let n = e.pick?.type === "item" ? t.items.find((t) => t.id === e.pick.id) : void 0, r = n ? [n.x, n.y] : e.point;
		return r && j(t, r);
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
		let i = [], o = this.hass.states, s = (e, [n, r], a, o) => {
			let s = t.project(n, r, a);
			s && i.push({
				key: e,
				x: Math.round(s[0] * 2) / 2,
				y: Math.round(s[1] * 2) / 2,
				...o
			});
		};
		if (this.view === "cut" && this.labels) for (let t of e.rooms) {
			let e = t.sensor ? o[t.sensor] : void 0, i = e && !m(o, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0, c = !t.hidden && this.house.names !== !1, l = r(o, t.air), u = l.worst && n(l.worst, (e, t) => this.s(e, t));
			(c || i !== void 0 || u) && s(t.id, a(t.points), .05, {
				name: c || u ? M(t, this.hass) : "",
				entity: t.sensor || void 0,
				...u ? {
					level: l.level,
					advice: `${u.name} ${u.value} · ${u.advice}`
				} : {},
				value: i === void 0 ? void 0 : `${Number.isFinite(Number(i)) ? Number(i).toLocaleString(this.language, { maximumFractionDigits: 1 }) : i}${e.attributes.unit_of_measurement || (e.entity_id.startsWith("climate.") ? "°" : "")}`
			});
		}
		if (this.view !== "outside") for (let t of e.items) t.kind === "device" && s(t.id, [t.x, t.y], (t.z || 0) + t.h, {
			name: t.name || p(o, t.entity) || this.s("Device", "Apparaat"),
			icon: t.icon || o[t.entity || ""]?.attributes.icon || "mdi:gesture-tap-button",
			entity: t.entity,
			on: f(o, t)
		});
		JSON.stringify(i) !== JSON.stringify(this.spots) && (this.spots = i);
	}
	choose(e) {
		this.view = e, this.chosen = this.roomId = this.machineId = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return u`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>`;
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
		return u`<canvas></canvas>
      <div class="labels">${this.spots.map((e) => {
			let n = B({
				left: `${e.x}px`,
				top: `${e.y}px`
			});
			return e.icon ? u`<button class=${`device ${e.on ? "on" : ""}`} style=${n} title=${e.name} aria-label=${e.name} @click=${() => {
				e.entity && (this.chosen = e.entity, t(e.entity) && this.call("homeassistant", "toggle", { entity_id: e.entity }));
			}}><ha-icon icon=${e.icon}></ha-icon></button>` : u`<span class=${`label ${e.level ? `air air-${e.level}` : ""}`} data-room=${e.key} style=${n}>${e.name}${e.value ? u` <b>${e.value}</b>` : s}${e.advice ? u`<small><ha-icon icon="mdi:air-filter"></ha-icon>${e.advice}</small>` : s}</span>`;
		})}</div>
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${n.map(([e, t, n]) => u`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${n} aria-label=${n} @click=${() => this.choose(e)}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        ${e.length > 1 && this.view !== "outside" ? u`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${e.map((e) => u`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.roomId = void 0, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : s}
        <div class="seg">${this.view === "cut" ? u`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : s}<button class="round" title=${this.s("Whole house in view", "Hele huis in beeld")} aria-label=${this.s("Whole house in view", "Hele huis in beeld")} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.view === "inside" && !this.chosen ? u`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : s}
      ${this.machineId ? this.machineCard() : this.chosen ? this.device(this.chosen) : this.roomCard()}`;
	}
	machineCard() {
		let e = this.house?.floors.flatMap((e) => e.items).find((e) => e.id === this.machineId);
		if (!e?.entity) return s;
		let t = this.hass.states, n = g(t, this.hass, e.entity), r = this.hass.devices?.[this.hass.entities?.[e.entity]?.device_id || ""], i = r?.name_by_user || r?.name || p(t, e.entity), a = m(t, e.entity) ? this.s("Not available", "Niet beschikbaar") : this.s(...{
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
		return u`<section class="card panel machine" aria-label=${i}><div class="head"><ha-icon class=${`big ${n.stage}`} icon=${l}></ha-icon><strong>${i}</strong><span class=${`pill ${n.stage}`}>${a}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.machineId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${n.program || n.phase ? u`<p class="what">${[n.program, n.phase].filter(Boolean).join(" · ")}</p>` : s}
      ${n.progress !== void 0 || c ? u`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(n.progress ?? 0)} aria-label=${this.s("Progress", "Voortgang")}><i style=${B({ width: `${Math.min(100, Math.max(0, n.progress ?? 0))}%` })}></i></div><p class="muted times">${c ? u`<span>${c}</span>` : s}${o ? u`<span>${this.s(`ready at ${o}`, `klaar om ${o}`)}</span>` : s}</p>` : s}
      <div class="acts"><button @click=${() => this.more(n.status || e.entity)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	roomCard() {
		let e = this.floor, t = e?.rooms.find((e) => e.id === this.roomId);
		if (!e || !t || this.view !== "cut") return s;
		let i = this.hass.states, a = M(t, this.hass), o = O(t, e, this.house, i, this.hass), c = o.some((e) => P(e, i).on), l = [...new Set(o.flatMap((e) => e.entities))], d = r(i, t.air), f = (e, t) => this.s(e, t);
		return u`<section class="card panel" aria-label=${a}><div class="head"><strong>${a}</strong>${o.length > 1 ? u`<button class=${`all ${c ? "active" : ""}`} @click=${() => this.switch(l, !c)}><ha-icon icon="mdi:power"></ha-icon>${c ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : s}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${d.readings.length ? u`<div class=${`air-box air-${d.level}`}>${d.worst ? u`<p class="advice" role="status"><ha-icon icon="mdi:air-filter"></ha-icon>${n(d.worst, f).advice}</p>` : s}<div class="readings">${d.readings.map((e) => {
			let t = n(e, f);
			return u`<button class=${`reading level-${e.level}`} @click=${() => this.more(e.entity)}><small>${t.name}</small><b>${t.value}</b></button>`;
		})}</div></div>` : s}
      ${o.length ? u`<div class="rows">${o.map((e) => this.lampRow(e))}</div>` : u`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
	}
	lampRow(e) {
		let { on: t, gone: n, level: r, dimmable: i } = P(e, this.hass.states);
		return u`<div class="lamp"><button class=${`round ${t ? "active" : ""}`} aria-pressed=${t} ?disabled=${n} aria-label=${t ? this.s(`Turn off ${e.name}`, `${e.name} uitzetten`) : this.s(`Turn on ${e.name}`, `${e.name} aanzetten`)} @click=${() => this.switch(e.entities, !t)}><ha-icon icon=${e.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${e.name}${n ? u`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : s}</span>
      ${i.length ? u`<label class="slide"><input type="range" min="0" max="100" .value=${String(r)} aria-label=${this.s(`Brightness of ${e.name}`, `Helderheid van ${e.name}`)} ?disabled=${n} @change=${(t) => {
			let n = Number(t.target.value);
			n ? this.call("light", "turn_on", {
				entity_id: i.length === 1 ? i[0] : i,
				brightness_pct: n
			}) : this.switch(e.entities, !1);
		}}><b>${r}%</b></label>` : u`<span class="muted">${t ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${e.own ? u`<span class="gap"></span>` : u`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${e.name}`, `Meer over ${e.name}`)} @click=${() => this.more(e.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
	}
	switch(e, t) {
		e.length && this.call("homeassistant", t ? "turn_on" : "turn_off", { entity_id: e.length === 1 ? e[0] : e });
	}
	siblings(e) {
		let t = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(S)]).find((t) => t.length > 1 && t.includes(e));
		return t ? u`<div class="acts others">${t.map((t) => u`<button class=${t === e ? "active" : ""} aria-pressed=${t === e} @click=${() => this.chosen = t}>${p(this.hass.states, t)}</button>`)}</div>` : s;
	}
	device(e) {
		let n = this.hass.states, r = n[e], i = e.split(".")[0], a = Number(r?.attributes.supported_features) || 0, o = m(n, e), c = Math.round(y(n, e) * 100), l = r?.state === "on", d = i === "light" && (r?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), f = Math.round((Number(r?.attributes.brightness) || 0) / 2.55), h = (t, n, r) => u`<button class="round" title=${n} aria-label=${n} ?disabled=${o} @click=${() => this.call("cover", r, { entity_id: e })}><ha-icon icon=${t}></ha-icon></button>`, g = (e, t, n) => u`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${t} ?disabled=${o} @change=${(e) => n(Number(e.target.value))}><b>${e}%</b></label>`;
		return u`<section class="card panel" aria-label=${p(n, e)}><div class="head"><strong>${p(n, e)}</strong><span class="muted">${o ? this.s("Not available", "Niet beschikbaar") : i === "cover" ? c === 0 ? this.s("Open", "Open") : c === 100 ? this.s("Closed", "Dicht") : this.s(`${c}% closed`, `${c}% dicht`) : i === "light" || t(e) ? l ? this.s("On", "Aan") : this.s("Off", "Uit") : `${r?.state} ${r?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(e)}<div class="acts">${t(e) ? u`<button class=${l ? "active" : ""} ?disabled=${o} @click=${() => this.call("homeassistant", "toggle", { entity_id: e })}><ha-icon icon="mdi:power"></ha-icon>${l ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : s}
        ${d ? g(l ? f : 0, this.s("Brightness", "Helderheid"), (t) => t ? this.call("light", "turn_on", {
			entity_id: e,
			brightness_pct: t
		}) : this.call("light", "turn_off", { entity_id: e })) : s}
        ${i === "cover" ? u`${h("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${h("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${h("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${a & 4 ? g(c, this.s("Closed", "Dicht"), (t) => this.call("cover", "set_cover_position", {
			entity_id: e,
			position: 100 - t
		})) : s}` : s}
        <button @click=${() => this.more(e)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [x, o`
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
};
C([v({ attribute: !1 })], W.prototype, "hass", void 0), C([v({ attribute: !1 })], W.prototype, "house", void 0), C([v()], W.prototype, "language", void 0), C([l()], W.prototype, "view", void 0), C([l()], W.prototype, "floorId", void 0), C([v({ type: Boolean })], W.prototype, "still", void 0), C([l()], W.prototype, "chosen", void 0), C([l()], W.prototype, "roomId", void 0), C([l()], W.prototype, "machineId", void 0), C([l()], W.prototype, "failed", void 0), C([l()], W.prototype, "labels", void 0), C([l()], W.prototype, "spots", void 0), C([D("canvas")], W.prototype, "canvas", void 0), W = C([e("family-home-view")], W);
export { W as FamilyHomeView };
