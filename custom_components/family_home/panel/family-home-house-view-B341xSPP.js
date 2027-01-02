import { D as e, E as t, Ft as n, I as r, It as i, Lt as a, M as o, Nt as s, O as c, Pt as l, S as u, T as d, Vt as f, X as p, b as m, ct as h, j as g, k as _, n as v, q as y, r as b, v as x, w as S, x as C, y as w, zt as T } from "./family-home-pad-styles-sOemA2wv.js";
import { A as E, S as D, b as O, d as k, h as A, k as j, lt as M, m as N, p as P, r as F, w as I, x as L } from "./family-home-button-layer-KPwiSreK.js";
// src/house-view.ts
var R, z = () => {
	R &&= (clearTimeout(R.timer), R.scene.dispose(), void 0);
};
window.addEventListener("family-home-free-3d", z);
var B = 9e5, V = class extends i {
	constructor(...e) {
		super(...e), this.language = "en", this.view = "cut", this.floorId = "", this.still = !1, this.failed = !1, this.labels = localStorage.getItem("family-home-labels") !== "off", this.spots = [], this.inverted = /* @__PURE__ */ new Set(), this.taken = 66, this.note = "", this.noteTimer = 0;
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		if (this.watch?.disconnect(), clearTimeout(this.noteTimer), this.note = "", this.scene) {
			z();
			let e = this.scene;
			e.pause(), e.onTap = e.onDraw = void 0, this.seenHouse ? R = {
				scene: e,
				house: JSON.stringify(this.seenHouse),
				timer: window.setTimeout(z, B)
			} : e.dispose();
		}
		this.scene = void 0, this.seen = this.seenHouse = void 0, super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		if (R && this.house && R.house === JSON.stringify(this.house)) clearTimeout(R.timer), this.scene = R.scene, R = void 0, this.canvas.replaceWith(this.scene.canvas), this.seenHouse = this.house, this.floorId = this.house.floors[0].id, this.view = "cut", this.scene.resume(), this.scene.setFloor(this.floorId), this.scene.setView("cut");
		else {
			z();
			let e = document.createElement("canvas");
			this.canvas.replaceWith(e);
			try {
				this.scene = new A(e, !0);
			} catch {
				this.failed = !0;
				return;
			}
		}
		this.scene.onTap = (e) => this.tap(e), this.scene.onDraw = () => this.place(), this.watch = new ResizeObserver(() => {
			this.scene?.resize(this.offsetWidth, this.offsetHeight), this.measureBar();
		}), this.watch.observe(this), this.measureBar(), this.scene.resize(this.offsetWidth, this.offsetHeight), this.show();
	}
	measureBar() {
		let e = this.renderRoot.querySelector(".bar");
		if (e) {
			let t = e.offsetTop + e.offsetHeight;
			t !== this.taken && (this.taken = t);
		}
	}
	willUpdate() {
		this.invertedOf !== this.house && (this.invertedOf = this.house, this.inverted = N(this.house));
	}
	updated(e) {
		this.measureBar(), e.has("still") && (this.still ? this.scene?.pause() : this.scene?.resume()), this.show();
		let t = e.get("hass");
		t && t.areas !== this.hass?.areas && this.place();
	}
	show() {
		this.scene && this.house && this.hass && (this.seenHouse !== this.house && (this.seenHouse = this.house, this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.scene.setHouse(this.house), this.scene.setFloor(this.floorId), this.seen = void 0), this.seen !== this.hass.states && this.changed() && (this.seen = this.hass.states, this.scene.setStates(this.source)));
	}
	changed() {
		let e = this.seen, t = this.hass.states;
		if (!e) return !0;
		let n = /* @__PURE__ */ new Set(["sun.sun"]), i = E(t, this.house.weather);
		i && n.add(i);
		for (let e of this.house.floors) {
			for (let t of [
				...e.lamps,
				...e.items,
				...e.openings
			]) t.entity && n.add(t.entity);
			for (let t of e.lamps) for (let e of h(t)) n.add(e);
			for (let t of e.openings) for (let e of [t.cover, t.cover2]) e?.entity && n.add(e.entity);
			for (let t of e.rooms) {
				t.sensor && n.add(t.sensor);
				for (let e of t.air || []) n.add(e);
			}
			for (let i of e.items) if (i.entity && _.includes(i.kind)) for (let e of r(t, this.hass, i.entity).ids) n.add(e);
		}
		return [...n].some((n) => e[n] !== t[n]);
	}
	get source() {
		let n = () => this.hass.states;
		return {
			light: (e) => S(n(), e),
			cover: (e, t) => m(n(), e, t),
			open: (e) => t(n(), e),
			on: (e) => u(n(), e),
			air: (e) => x(n(), e.entity),
			machine: (e) => r(n(), this.hass, e.entity),
			quality: (e) => g(n(), e.air).level,
			sun: () => e(n()),
			weather: () => j(n(), this.house?.weather)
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
			return t && h(t)[0];
		}
		if (e.type === "item") return n.items.find((t) => t.id === e.id)?.entity;
		let r = n.openings.find((t) => t.id === e.id);
		return r && this.together(r)[0];
	}
	together(e) {
		return [...p(e).map((e) => e?.entity), e.entity].filter((e) => !!e);
	}
	tell(e) {
		this.note = e, clearTimeout(this.noteTimer), this.noteTimer = window.setTimeout(() => this.note = "", 4e3);
	}
	card(e) {
		this.roomId = this.machineId = void 0, this.chosen = e;
	}
	button(e) {
		return this.house?.buttons?.find((t) => t.id === e);
	}
	press(e) {
		let t = this.hass.states;
		if (this.note = "", !e) return;
		let n = this.renderRoot.querySelector("family-home-buttons");
		if (!e.entity) {
			n?.pulse(e.id), this.tell(this.s("This button has no device yet. Choose one in Build house.", "Deze knop heeft nog geen apparaat. Kies er een in Huis bouwen."));
			return;
		}
		let r = k(t, e);
		if (navigator.vibrate?.(10), r) this.chosen = this.roomId = this.machineId = void 0, n?.pulse(e.id), this.call(r.domain, r.service, r.data);
		else {
			if (P(t, e).gone) {
				let n = e.name || (t[e.entity] ? d(t, e.entity) : this.s("This device", "Dit apparaat"));
				this.tell(this.s(`${n} is not available right now.`, `${n} is nu niet beschikbaar.`));
			}
			this.card(e.entity);
		}
	}
	layer() {
		return T`<family-home-buttons .buttons=${this.house?.buttons || []} .states=${this.hass?.states || {}} .inverted=${this.inverted} .language=${this.language} .top=${this.taken} @button-press=${(e) => this.press(this.button(e.detail))} @button-hold=${(e) => {
			let t = this.button(e.detail);
			t?.entity && (navigator.vibrate?.(18), this.card(t.entity));
		}}></family-home-buttons>`;
	}
	tap(e) {
		let t = e.pick?.type === "item" ? this.house?.floors.find((t) => t.id === e.floor)?.items.find((t) => t.id === e.pick.id && t.entity && _.includes(t.kind)) : void 0;
		if (t) {
			this.roomId = void 0, this.chosen = void 0, this.machineId = t.id;
			return;
		}
		this.machineId = void 0;
		let n = e.pick && this.entityOf(e.pick, e.floor), r = e.pick?.type === "lamp" ? this.house?.floors.find((t) => t.id === e.floor)?.lamps.find((t) => t.id === e.pick.id) : void 0, i = r && !r.entity ? h(r) : [];
		n && (this.roomId = void 0), n && i.length > 1 ? (this.chosen = n, this.call("homeassistant", i.some((e) => this.hass.states[e]?.state === "on") ? "turn_off" : "turn_on", { entity_id: i })) : n ? (this.chosen = n, c(n) && this.call("homeassistant", "toggle", { entity_id: n })) : (this.chosen = void 0, this.roomId = this.roomOf(e)?.id);
	}
	roomOf(e) {
		let t = this.house?.floors.find((t) => t.id === e.floor);
		if (!t || this.view !== "cut") return;
		let n = e.pick?.type === "item" ? t.items.find((t) => t.id === e.pick.id) : void 0, r = n ? [n.x, n.y] : e.point;
		return r && O(t, r);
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
			let e = t.sensor ? r[t.sensor] : void 0, n = e && !C(r, t.sensor) ? e.entity_id.startsWith("climate.") ? e.attributes.current_temperature : e.state : void 0, a = !t.hidden && this.house.names !== !1, s = g(r, t.air), c = s.worst && o(s.worst, (e, t) => this.s(e, t));
			(a || n !== void 0 || c) && i(t.id, y(t.points), .05, {
				name: a || c ? L(t, this.hass) : "",
				entity: t.sensor || void 0,
				...c ? {
					level: s.level,
					advice: `${c.name} ${c.value} · ${c.advice}`
				} : {},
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
		this.view = e, this.chosen = this.roomId = this.machineId = void 0, this.scene?.setView(e);
	}
	render() {
		if (this.failed) return T`<div class="middle"><div class="card">${this.s("This device cannot show 3D pictures (WebGL is off).", "Dit apparaat kan geen 3D tonen (WebGL staat uit).")}</div></div>${this.layer()}${this.note ? T`<div class="hint note" role="status">${this.note}</div>` : a}${this.chosen ? this.device(this.chosen) : a}`;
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
		return T`<canvas></canvas>
      <div class="labels">${this.spots.map((e) => {
			let t = F({
				left: `${e.x}px`,
				top: `${e.y}px`
			});
			return e.icon ? T`<button class=${`device ${e.on ? "on" : ""}`} style=${t} title=${e.name} aria-label=${e.name} @click=${() => {
				e.entity && (this.chosen = e.entity, c(e.entity) && this.call("homeassistant", "toggle", { entity_id: e.entity }));
			}}><ha-icon icon=${e.icon}></ha-icon></button>` : T`<span class=${`label ${e.level ? `air air-${e.level}` : ""}`} data-room=${e.key} style=${t}>${e.name}${e.value ? T` <b>${e.value}</b>` : a}${e.advice ? T`<small><ha-icon icon="mdi:air-filter"></ha-icon>${e.advice}</small>` : a}</span>`;
		})}</div>
      ${this.layer()}
      <div class="bar"><div class="seg" role="group" aria-label=${this.s("View", "Weergave")}>${n.map(([e, t, n]) => T`<button class=${this.view === e ? "active" : ""} aria-pressed=${this.view === e} title=${n} aria-label=${n} @click=${() => this.choose(e)}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        ${e.length > 1 && this.view !== "outside" ? T`<div class="seg" role="group" aria-label=${this.s("Floor", "Verdieping")}>${e.map((e) => T`<button class=${this.floorId === e.id ? "active" : ""} aria-pressed=${this.floorId === e.id} @click=${() => {
			this.floorId = e.id, this.roomId = void 0, this.scene?.setFloor(e.id), this.view === "inside" && this.scene?.setView("inside");
		}}>${e.name}</button>`)}</div>` : a}
        <div class="seg">${this.view === "cut" ? T`<button class=${`round ${this.labels ? "active" : ""}`} aria-pressed=${this.labels} title=${this.s("Names", "Namen")} aria-label=${this.s("Names", "Namen")} @click=${() => {
			this.labels = !this.labels, localStorage.setItem("family-home-labels", this.labels ? "on" : "off"), this.place();
		}}><ha-icon icon="mdi:label-outline"></ha-icon></button>` : a}<button class="round" title=${t} aria-label=${t} @click=${() => this.choose(this.view)}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div></div>
      ${this.note ? T`<div class="hint note" role="status">${this.note}</div>` : this.view === "inside" && !this.chosen ? T`<div class="hint">${this.s("Drag to look around, tap the floor to walk there", "Sleep om rond te kijken, tik op de vloer om erheen te lopen")}</div>` : a}
      ${this.machineId ? this.machineCard() : this.chosen ? this.device(this.chosen) : this.roomCard()}`;
	}
	machineCard() {
		let e = this.house?.floors.flatMap((e) => e.items).find((e) => e.id === this.machineId);
		if (!e?.entity) return a;
		let t = this.hass.states, n = r(t, this.hass, e.entity), i = this.hass.devices?.[this.hass.entities?.[e.entity]?.device_id || ""], o = i?.name_by_user || i?.name || d(t, e.entity), s = C(t, e.entity) ? this.s("Not available", "Niet beschikbaar") : this.s(...{
			run: ["Running", "Bezig"],
			pause: ["Paused", "Gepauzeerd"],
			wait: ["Starts later", "Start later"],
			done: ["Done", "Klaar"],
			idle: ["On", "Aan"],
			off: ["Off", "Uit"],
			error: ["Fault", "Storing"]
		}[n.stage]), c = n.left !== void 0 && n.stage === "run" ? new Date(Date.now() + n.left * 6e4).toLocaleTimeString(this.language, {
			hour: "2-digit",
			minute: "2-digit"
		}) : void 0, l = n.left === void 0 ? void 0 : n.left >= 60 ? this.s(`${Math.floor(n.left / 60)} h ${Math.round(n.left % 60)} min left`, `nog ${Math.floor(n.left / 60)} u ${Math.round(n.left % 60)} min`) : this.s(`${Math.max(1, Math.round(n.left))} min left`, `nog ${Math.max(1, Math.round(n.left))} min`), u = {
			washer: "mdi:washing-machine",
			dryer: "mdi:tumble-dryer",
			dishwasher: "mdi:dishwasher"
		}[e.kind];
		return T`<section class="card panel machine" aria-label=${o}><div class="head"><ha-icon class=${`big ${n.stage}`} icon=${u}></ha-icon><strong>${o}</strong><span class=${`pill ${n.stage}`}>${s}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.machineId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${n.program || n.phase ? T`<p class="what">${[n.program, n.phase].filter(Boolean).join(" · ")}</p>` : a}
      ${n.progress !== void 0 || l ? T`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(n.progress ?? 0)} aria-label=${this.s("Progress", "Voortgang")}><i style=${F({ width: `${Math.min(100, Math.max(0, n.progress ?? 0))}%` })}></i></div><p class="muted times">${l ? T`<span>${l}</span>` : a}${c ? T`<span>${this.s(`ready at ${c}`, `klaar om ${c}`)}</span>` : a}</p>` : a}
      <div class="acts"><button @click=${() => this.more(n.status || e.entity)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	roomCard() {
		let e = this.floor, t = e?.rooms.find((e) => e.id === this.roomId);
		if (!e || !t || this.view !== "cut") return a;
		let n = this.hass.states, r = L(t, this.hass), i = D(t, e, this.house, n, this.hass), s = i.some((e) => I(e, n).on), c = [...new Set(i.flatMap((e) => e.entities))], l = g(n, t.air), u = (e, t) => this.s(e, t);
		return T`<section class="card panel" aria-label=${r}><div class="head"><strong>${r}</strong>${i.length > 1 ? T`<button class=${`all ${s ? "active" : ""}`} @click=${() => this.switch(c, !s)}><ha-icon icon="mdi:power"></ha-icon>${s ? this.s("All off", "Alles uit") : this.s("All on", "Alles aan")}</button>` : a}<button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.roomId = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${l.readings.length ? T`<div class=${`air-box air-${l.level}`}>${l.worst ? T`<p class="advice" role="status"><ha-icon icon="mdi:air-filter"></ha-icon>${o(l.worst, u).advice}</p>` : a}<div class="readings">${l.readings.map((e) => {
			let t = o(e, u);
			return T`<button class=${`reading level-${e.level}`} @click=${() => this.more(e.entity)}><small>${t.name}</small><b>${t.value}</b></button>`;
		})}</div></div>` : a}
      ${i.length ? T`<div class="rows">${i.map((e) => this.lampRow(e))}</div>` : T`<p class="muted">${this.s("No lamps in this room yet. Choose them in Build house: tap the room there.", "Nog geen lampen in deze kamer. Kies ze in Huis bouwen: tik daar de kamer aan.")}</p>`}</section>`;
	}
	lampRow(e) {
		let { on: t, gone: n, level: r, dimmable: i } = I(e, this.hass.states);
		return T`<div class="lamp"><button class=${`round ${t ? "active" : ""}`} aria-pressed=${t} ?disabled=${n} aria-label=${t ? this.s(`Turn off ${e.name}`, `${e.name} uitzetten`) : this.s(`Turn on ${e.name}`, `${e.name} aanzetten`)} @click=${() => this.switch(e.entities, !t)}><ha-icon icon=${e.group ? "mdi:lightbulb-group" : "mdi:lightbulb"}></ha-icon></button>
      <span class="what">${e.name}${n ? T`<small class="muted">${this.s("Not available", "Niet beschikbaar")}</small>` : a}</span>
      ${i.length ? T`<label class="slide"><input type="range" min="0" max="100" .value=${String(r)} aria-label=${this.s(`Brightness of ${e.name}`, `Helderheid van ${e.name}`)} ?disabled=${n} @change=${(t) => {
			let n = Number(t.target.value);
			n ? this.call("light", "turn_on", {
				entity_id: i.length === 1 ? i[0] : i,
				brightness_pct: n
			}) : this.switch(e.entities, !1);
		}}><b>${r}%</b></label>` : T`<span class="muted">${t ? this.s("On", "Aan") : this.s("Off", "Uit")}</span>`}
      ${e.own ? T`<span class="gap"></span>` : T`<button class="round plain" title=${this.s("More", "Meer")} aria-label=${this.s(`More about ${e.name}`, `Meer over ${e.name}`)} @click=${() => this.more(e.ref)}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}</div>`;
	}
	switch(e, t) {
		e.length && this.call("homeassistant", t ? "turn_on" : "turn_off", { entity_id: e.length === 1 ? e[0] : e });
	}
	siblings(e) {
		let t = this.house.floors.flatMap((e) => [...e.openings.map((e) => this.together(e)), ...e.lamps.map(h)]).find((t) => t.length > 1 && t.includes(e));
		return t ? T`<div class="acts others">${t.map((t) => T`<button class=${t === e ? "active" : ""} aria-pressed=${t === e} @click=${() => this.chosen = t}>${d(this.hass.states, t)}</button>`)}</div>` : a;
	}
	device(e) {
		let t = this.hass.states, n = t[e], r = e.split(".")[0], i = Number(n?.attributes.supported_features) || 0, o = C(t, e), s = Math.round(w(t, e) * 100), l = n?.state === "on", u = r === "light" && (n?.attributes.supported_color_modes || []).some((e) => e !== "onoff"), f = Math.round((Number(n?.attributes.brightness) || 0) / 2.55), p = (t, n, r) => T`<button class="round" title=${n} aria-label=${n} ?disabled=${o} @click=${() => this.call("cover", r, { entity_id: e })}><ha-icon icon=${t}></ha-icon></button>`, m = (e, t, n) => T`<label class="slide"><input type="range" min="0" max="100" .value=${String(e)} aria-label=${t} ?disabled=${o} @change=${(e) => n(Number(e.target.value))}><b>${e}%</b></label>`;
		return T`<section class="card panel" aria-label=${d(t, e)}><div class="head"><strong>${d(t, e)}</strong><span class="muted">${o ? this.s("Not available", "Niet beschikbaar") : r === "cover" ? s === 0 ? this.s("Open", "Open") : s === 100 ? this.s("Closed", "Dicht") : this.s(`${s}% closed`, `${s}% dicht`) : r === "light" || c(e) ? l ? this.s("On", "Aan") : this.s("Off", "Uit") : `${n?.state} ${n?.attributes.unit_of_measurement || ""}`}</span>
        <button class="round" title=${this.s("Close", "Sluiten")} aria-label=${this.s("Close", "Sluiten")} @click=${() => this.chosen = void 0}><ha-icon icon="mdi:close"></ha-icon></button></div>
      ${this.siblings(e)}<div class="acts">${c(e) ? T`<button class=${l ? "active" : ""} ?disabled=${o} @click=${() => this.call("homeassistant", "toggle", { entity_id: e })}><ha-icon icon="mdi:power"></ha-icon>${l ? this.s("Turn off", "Uitzetten") : this.s("Turn on", "Aanzetten")}</button>` : a}
        ${u ? m(l ? f : 0, this.s("Brightness", "Helderheid"), (t) => t ? this.call("light", "turn_on", {
			entity_id: e,
			brightness_pct: t
		}) : this.call("light", "turn_off", { entity_id: e })) : a}
        ${r === "cover" ? T`${p("mdi:arrow-up", this.s("Open", "Openen"), "open_cover")}${p("mdi:stop", this.s("Stop", "Stoppen"), "stop_cover")}${p("mdi:arrow-down", this.s("Close", "Sluiten"), "close_cover")}${i & 4 ? m(s, this.s("Closed", "Dicht"), (t) => this.call("cover", "set_cover_position", {
			entity_id: e,
			position: 100 - t
		})) : a}` : a}
        <button @click=${() => this.more(e)}><ha-icon icon="mdi:dots-horizontal"></ha-icon>${this.s("More", "Meer")}</button></div></section>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [v, f`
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
b([l({ attribute: !1 })], V.prototype, "hass", void 0), b([l({ attribute: !1 })], V.prototype, "house", void 0), b([l()], V.prototype, "language", void 0), b([s()], V.prototype, "view", void 0), b([s()], V.prototype, "floorId", void 0), b([l({ type: Boolean })], V.prototype, "still", void 0), b([s()], V.prototype, "chosen", void 0), b([s()], V.prototype, "roomId", void 0), b([s()], V.prototype, "machineId", void 0), b([s()], V.prototype, "failed", void 0), b([s()], V.prototype, "labels", void 0), b([s()], V.prototype, "spots", void 0), b([M("canvas")], V.prototype, "canvas", void 0), b([s()], V.prototype, "taken", void 0), b([s()], V.prototype, "note", void 0), V = b([n("family-home-view")], V);
export { V as FamilyHomeView };
