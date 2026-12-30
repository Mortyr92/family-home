import { At as e, C as t, Ct as n, Dt as r, Et as i, I as a, Ot as o, S as s, St as c, T as l, Tt as u, Z as d, _ as f, b as p, g as m, h, m as g, p as _, r as v, t as y, v as b, w as x, wt as S, x as C, z as w } from "./family-home-decorate-C25pYCo8.js";
import { c as T, o as E, q as D, s as O, t as k, u as A } from "./family-home-scene-VcdJ6A9y.js";
// node_modules/lit-html/directive.js
var j = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, M = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), N = class {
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
}, P = "important", F = " !" + P, I = M(class extends N {
	constructor(e) {
		if (super(e), e.type !== j.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(F);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? P : "") : n[e] = r;
			}
		}
		return r;
	}
}), L = class extends u {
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
			this.scene = new k(e);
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
			for (let t of e.lamps) for (let e of d(t)) n.add(e);
			for (let t of e.openings) for (let e of [t.cover, t.cover2]) e?.entity && n.add(e.entity);
			for (let t of e.rooms) t.sensor && n.add(t.sensor);
			for (let r of e.items) if (r.entity && _.includes(r.kind)) for (let e of C(t, this.hass, r.entity).ids) n.add(e);
		}
		return [...n].some((n) => e[n] !== t[n]);
	}
	get source() {
		let e = () => this.hass.states;
		return {
			light: (t) => p(e(), t),
			cover: (t, n) => m(e(), t, n),
			open: (n) => t(e(), n),
			on: (t) => b(e(), t),
			air: (t) => g(e(), t.entity),
			machine: (t) => C(e(), this.hass, t.entity),
			sun: () => x(e())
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
			return t && d(t)[0];
		}
		if (e.type === "item") return n.items.find((t) => t.id === e.id)?.entity;
		let r = n.openings.find((t) => t.id === e.id);
		return r && this.together(r)[0];
	}
	together(e) {
		return [...w(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	tap(e) {
		let t = e.pick?.type === "item" ? this.house?.floors.find((t) => t.id === e.floor)?.items.find((t) => t.id === e.pick.id && t.entity && _.includes(t.kind)) : void 0;
		if (t) {
			this.roomId = void 0, this.chosen = void 0, this.machineId = t.id;
			return;
		}
		this.machineId = void 0;
		let n = e.pick && this.entityOf(e.pick, e.floor), r = e.pick?.type === "lamp" ? this.house?.floors.find((t) => t.id === e.floor)?.lamps.find((t) => t.id === e.pick.id) : void 0, i = r && !r.entity ? d(r) : [];
		n && (this.roomId = void 0), n && i.length > 1 ? (this.chosen = n, this.call("homeassistant", i.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: i })) : n ? (this.chosen = n, l(n) && this.call("homeassistant", "toggle", { entity_id: n })) : (this.chosen = void 0, this.roomId = this.roomOf(e)?.id);
	}
	roomOf(e) {
		let t = this.house?.floors.find((t) => t.id === e.floor);
		if (!t || this.view !== "cut") return;
		let n = e.pick?.type === "item" ? t.items.find((t) => t.id === e.pick.id) : void 0, r = n ? [n.x, n.y] : e.point;
		return r && E(t, r);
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
			let e = t.sensor ? r[t.sensor] : void 0, n = e && !f(r, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0, o = !t.hidden && this.house.names !== !1;
			(o || n !== void 0) && i(t.id, a(t.points), .05, {
				name: o ? O(t, this.hass) : "",
				entity: t.sensor || void 0,
				value: n === void 0 ? void 0 : `${Number.isFinite(Number(n)) ? Number(n).toLocaleString(this.language, { maximumFractionDigits: 1 }) : n}${e.attributes.unit_of_measurement || (e.entity_id.startsWith("climate.") ? "°" : "")}`
			});
		}
		if (this.view !== "outside") for (let t of e.items) t.kind === "device" && i(t.id, [t.x, t.y], (t.z || 0) + t.h, {
			name: t.name || s(r, t.entity) || this.s("Device", "Apparaat"),
			icon: t.icon || r[t.entity || ""]?.attributes.icon || "mdi:gesture-tap-button",
			entity: t.entity,
			on: b(r, t)
		});
		JSON.stringify(n) !== JSON.stringify(this.spots) && (this.spots = n);
	}
	choose(e) {
		this.view = e, this.chosen = this.roomId = this.machineId = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return o`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>`;
		let e = this.house?.floors || [], t = [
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
		return o`<canvas></canvas>
      <div class="labels">${this.spots.map((e) => {
			let t = I({
				left: `${e.x}px`,
				top: `${e.y}px`
			});
			return e.icon ? o`<button class=${`device ${e.on ? "on" : ""}`} style=${t} title=${e.name} aria-label=${e.name} @click=${() => {
				e.entity && (this.chosen = e.entity, l(e.entity) && this.call("homeassistant", "toggle", { entity_id: e.entity }));
			}}><ha-icon icon=${e.icon}></ha-icon></button>` : o`<span class="label" data-room=${e.key} style=${t}>${e.name}${e.value ? o` <b>${e.value}</b>` : i}</span>`;
		})}</div>
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${t.map(([e, t, n]) => o`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${n} aria-label=${n} @click=${() => this.choose(e)}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        ${e.length > 1 && this.view !== "outside" ? o`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${e.map((e) => o`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.roomId = void 0, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : i}
        <div class="seg">${this.view === "cut" ? o`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : i}<button class="round" title=${this.s("Whole house in view", "Hele huis in beeld")} aria-label=${this.s("Whole house in view", "Hele huis in beeld")} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.view === "inside" && !this.chosen ? o`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : i}
      ${this.machineId ? this.machineCard() : this.chosen ? this.device(this.chosen) : this.roomCard()}`;
	}
	machineCard() {
		let e = this.house?.floors.flatMap((e) => e.items).find((e) => e.id === this.machineId);
		if (!e?.entity) return i;
		let t = this.hass.states, n = C(t, this.hass, e.entity), r = this.hass.devices?.[this.hass.entities?.[e.entity]?.device_id || ""], a = r?.name_by_user || r?.name || s(t, e.entity), c = f(t, e.entity) ? this.s("Not available", "Niet beschikbaar") : this.s(...{
			run: ["Running", "Bezig"],
			pause: ["Paused", "Gepauzeerd"],
			wait: ["Starts later", "Start later"],
			done: ["Done", "Klaar"],
			idle: ["On", "Aan"],
			off: ["Off", "Uit"],
			error: ["Fault", "Storing"]
		}[n.stage]), l = n.left !== void 0 && n.stage === "run" ? new Date(Date.now() + n.left * 6e4).toLocaleTimeString(this.language, {
			hour: "2-digit",
			minute: "2-digit"
		}) : void 0, u = n.left === void 0 ? void 0 : n.left >= 60 ? this.s(`${Math.floor(n.left / 60)} h ${Math.round(n.left % 60)} min left`, `nog ${Math.floor(n.left / 60)} u ${Math.round(n.left % 60)} min`) : this.s(`${Math.max(1, Math.round(n.left))} min left`, `nog ${Math.max(1, Math.round(n.left))} min`), d = {
			washer: "mdi:washing-machine",
			dryer: "mdi:tumble-dryer",
			dishwasher: "mdi:dishwasher"
		}[e.kind];
		return o`<section class="card panel machine" aria-label=${a}><div class="head"><ha-icon class=${`big ${n.stage}`} icon=${d}></ha-icon><strong>${a}</strong><span class=${`pill ${n.stage}`}>${c}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.machineId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${n.program || n.phase ? o`<p class="what">${[n.program, n.phase].filter(Boolean).join(" · ")}</p>` : i}
      ${n.progress !== void 0 || u ? o`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(n.progress ?? 0)} aria-label=${this.s("Progress", "Voortgang")}><i style=${I({ width: `${Math.min(100, Math.max(0, n.progress ?? 0))}%` })}></i></div><p class="muted times">${u ? o`<span>${u}</span>` : i}${l ? o`<span>${this.s(`ready at ${l}`, `klaar om ${l}`)}</span>` : i}</p>` : i}
      <div class="acts"><button @click=${() => this.more(n.status || e.entity)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	roomCard() {
		let e = this.floor, t = e?.rooms.find((e) => e.id === this.roomId);
		if (!e || !t || this.view !== "cut") return i;
		let n = this.hass.states, r = O(t, this.hass), a = T(t, e, this.house, n, this.hass), s = a.some((e) => A(e, n).on), c = [...new Set(a.flatMap((e) => e.entities))];
		return o`<section class="card panel" aria-label=${r}><div class="head"><strong>${r}</strong>${a.length > 1 ? o`<button class=${`all ${s ? "active" : ""}`} @click=${() => this.switch(c, !s)}><ha-icon icon="mdi:power"></ha-icon>${s ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : i}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${a.length ? o`<div class="rows">${a.map((e) => this.lampRow(e))}</div>` : o`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
	}
	lampRow(e) {
		let { on: t, gone: n, level: r, dimmable: a } = A(e, this.hass.states);
		return o`<div class="lamp"><button class=${`round ${t ? "active" : ""}`} aria-pressed=${t} ?disabled=${n} aria-label=${t ? this.s(`Turn off ${e.name}`, `${e.name} uitzetten`) : this.s(`Turn on ${e.name}`, `${e.name} aanzetten`)} @click=${() => this.switch(e.entities, !t)}><ha-icon icon=${e.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${e.name}${n ? o`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : i}</span>
      ${a.length ? o`<label class="slide"><input type="range" min="0" max="100" .value=${String(r)} aria-label=${this.s(`Brightness of ${e.name}`, `Helderheid van ${e.name}`)} ?disabled=${n} @change=${(t) => {
			let n = Number(t.target.value);
			n ? this.call("light", "turn_on", {
				entity_id: a.length === 1 ? a[0] : a,
				brightness_pct: n
			}) : this.switch(e.entities, !1);
		}}><b>${r}%</b></label>` : o`<span class="muted">${t ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${e.own ? o`<span class="gap"></span>` : o`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${e.name}`, `Meer over ${e.name}`)} @click=${() => this.more(e.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
	}
	switch(e, t) {
		e.length && this.call("homeassistant", t ? "turn_on" : "turn_off", { entity_id: e.length === 1 ? e[0] : e });
	}
	siblings(e) {
		let t = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(d)]).find((t) => t.length > 1 && t.includes(e));
		return t ? o`<div class="acts others">${t.map((t) => o`<button class=${t === e ? "active" : ""} aria-pressed=${t === e} @click=${() => this.chosen = t}>${s(this.hass.states, t)}</button>`)}</div>` : i;
	}
	device(e) {
		let t = this.hass.states, n = t[e], r = e.split(".")[0], a = Number(n?.attributes.supported_features) || 0, c = f(t, e), u = Math.round(h(t, e) * 100), d = n?.state === "on", p = r === "light" && (n?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), m = Math.round((Number(n?.attributes.brightness) || 0) / 2.55), g = (t, n, r) => o`<button class="round" title=${n} aria-label=${n} ?disabled=${c} @click=${() => this.call("cover", r, { entity_id: e })}><ha-icon icon=${t}></ha-icon></button>`, _ = (e, t, n) => o`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${t} ?disabled=${c} @change=${(e) => n(Number(e.target.value))}><b>${e}%</b></label>`;
		return o`<section class="card panel" aria-label=${s(t, e)}><div class="head"><strong>${s(t, e)}</strong><span class="muted">${c ? this.s("Not available", "Niet beschikbaar") : r === "cover" ? u === 0 ? this.s("Open", "Open") : u === 100 ? this.s("Closed", "Dicht") : this.s(`${u}% closed`, `${u}% dicht`) : r === "light" || l(e) ? d ? this.s("On", "Aan") : this.s("Off", "Uit") : `${n?.state} ${n?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(e)}<div class="acts">${l(e) ? o`<button class=${d ? "active" : ""} ?disabled=${c} @click=${() => this.call("homeassistant", "toggle", { entity_id: e })}><ha-icon icon="mdi:power"></ha-icon>${d ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : i}
        ${p ? _(d ? m : 0, this.s("Brightness", "Helderheid"), (t) => t ? this.call("light", "turn_on", {
			entity_id: e,
			brightness_pct: t
		}) : this.call("light", "turn_off", { entity_id: e })) : i}
        ${r === "cover" ? o`${g("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${g("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${g("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${a & 4 ? _(u, this.s("Closed", "Dicht"), (t) => this.call("cover", "set_cover_position", {
			entity_id: e,
			position: 100 - t
		})) : i}` : i}
        <button @click=${() => this.more(e)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [v, e`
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
    .machine .big { --mdc-icon-size:26px; color:var(--muted); } .machine .big.run { color:var(--orange); } .pill { margin-left:auto; padding:3px 10px; border-radius:99px; background:var(--soft); font-size:12.5px; font-weight:700; white-space:nowrap; } .pill.run { background:var(--orange-soft); color:var(--orange); } .pill.done { color:var(--green); } .pill.error { color:#e5484d; } .pill+.round { margin-left:0; }
    .machine .what { margin:0 0 10px; font-weight:600; } .progress { height:8px; border-radius:99px; background:var(--soft); overflow:hidden; } .progress i { display:block; height:100%; border-radius:inherit; background:var(--orange); transition:width .6s; } .times { display:flex; justify-content:space-between; gap:10px; margin:6px 0 10px; font-size:13px; }
    .others { margin-bottom:10px; } .acts { display:flex; flex-wrap:wrap; align-items:center; gap:8px; } .slide { display:flex; align-items:center; gap:10px; flex:1 1 160px; } .slide b { min-width:44px; text-align:right; }
    @media(max-width:700px) { .bar { left:10px; right:10px; top:10px; } .bar .seg:first-child button:not(.active) span { display:none; } .bar button { padding:0 11px; } }
  `];
	}
};
y([n({ attribute: !1 })], L.prototype, "hass", void 0), y([n({ attribute: !1 })], L.prototype, "house", void 0), y([n()], L.prototype, "language", void 0), y([c()], L.prototype, "view", void 0), y([c()], L.prototype, "floorId", void 0), y([c()], L.prototype, "chosen", void 0), y([c()], L.prototype, "roomId", void 0), y([c()], L.prototype, "machineId", void 0), y([c()], L.prototype, "failed", void 0), y([c()], L.prototype, "labels", void 0), y([c()], L.prototype, "spots", void 0), y([D("canvas")], L.prototype, "canvas", void 0), L = y([S("family-home-view")], L);
export { L as FamilyHomeView };
