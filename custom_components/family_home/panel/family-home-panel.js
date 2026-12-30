import { A as e, At as t, Ct as n, Dt as r, Et as i, Ft as a, It as o, Mt as s, O as c, Ot as l, Pt as u, R as d, St as f, Tt as p, _t as m, a as h, b as g, bt as _, c as v, d as y, dt as b, f as x, ft as S, g as C, i as w, jt as T, k as E, kt as D, l as O, n as k, o as A, r as j, s as M, t as N, tt as P, u as F, wt as I, xt as L, yt as R } from "./family-home-decorate-CXktvWZM.js";
import { n as z, t as B } from "./family-home-lock-C4k_KO-p.js";
// src/alarm-page.ts
var V = class extends T {
	constructor(...e) {
		super(...e), this.settings = {}, this.admin = !1, this.language = "en", this.tick = 0, this.code = "", this.now = Date.now(), this.notice = "", this.seen = "", this.clock = 0, this.reading = 0, this.used = "", this.usedAt = 0, this.key = (e) => {
			!this.asking || this.link.state?.attributes.code_format === "text" || e.ctrlKey || e.metaKey || e.altKey || (this.link.refusal = void 0, /^\d$/.test(e.key) ? this.code += e.key : e.key === "Backspace" ? this.code = this.code.slice(0, -1) : e.key === "Enter" ? (e.preventDefault(), this.enter()) : e.key === "Escape" && (this.asking = void 0));
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	name(e) {
		return this.s(e.en, e.nl);
	}
	connectedCallback() {
		super.connectedCallback(), this.clock = window.setInterval(() => {
			this.now = Date.now(), this.used && this.now - this.usedAt > 6e4 && (this.used = "");
		}, 1e3), window.addEventListener("keydown", this.key), this.hasUpdated && this.link.found !== "yes" && this.link.start();
	}
	disconnectedCallback() {
		clearInterval(this.clock), clearTimeout(this.reading), window.removeEventListener("keydown", this.key), this.code = this.used = "", this.asking = void 0, super.disconnectedCallback();
	}
	willUpdate() {
		this.now = Date.now();
		let e = this.link.state, t = `${this.link.entity}/${e?.state}`;
		t !== this.seen && (this.seen = t, this.link.busy || (this.asking = void 0, this.code = this.used = ""), clearTimeout(this.reading), this.reading = window.setTimeout(() => void this.readPast(), this.past ? 1500 : 0)), this.link.refusal && this.link.refusal.why !== "code" && (this.asking = void 0, this.code = ""), this.link.refusal?.why === "code" && this.code && (this.code = "", this.used = "");
	}
	async readPast() {
		let e = this.link.entity;
		if (e && this.hass) try {
			let t = await this.hass.callWS({
				type: "history/history_during_period",
				start_time: (/* @__PURE__ */ new Date(Date.now() - 12096e5)).toISOString(),
				entity_ids: [e],
				minimal_response: !1,
				no_attributes: !1,
				significant_changes_only: !1
			});
			this.past = A(t[e]);
		} catch {
			this.past = [];
		}
	}
	act(e, t = !1) {
		y(this.link.state, e) && !this.used ? (this.link.clear(), this.code = "", this.asking = {
			action: e,
			force: t
		}, this.updateComplete.then(() => this.renderRoot.querySelector("input.code")?.focus())) : this.send(e, this.used, t);
	}
	send(e, t, n = !1) {
		this.used = t, this.usedAt = Date.now(), e === "disarm" ? this.link.disarm(t) : this.link.arm(e, t, n);
	}
	enter() {
		let e = this.asking;
		e && this.code && !this.link.busy && this.send(e.action, this.code, e.force);
	}
	keypad() {
		let e = this.asking, t = this.link.state?.attributes.code_format === "text", n = this.link.refusal?.why === "code", r = e.action === "disarm" ? this.s("Code to switch off", "Code om uit te schakelen") : this.s("Code to switch on", "Code om in te schakelen"), i = (e) => u`<button @click=${() => {
			this.link.refusal = void 0, this.code += e;
		}}>${e}</button>`;
		return u`<div class=${`ask ${n ? "wrong" : ""}`}><p role=${n ? "alert" : s}>${n ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : r}</p>
      ${t ? u`<input class="code" type="password" autocomplete="off" aria-label=${r} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}} @keydown=${(e) => {
			e.key === "Enter" && this.enter();
		}}>` : u`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (e, t) => u`<i class=${t < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(i)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button>${i("0")}<button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
      <div class="row">${t ? u`<button class="primary" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : s}<button @click=${() => {
			this.asking = void 0, this.code = "", this.link.clear();
		}}>${this.s("Cancel", "Annuleren")}</button></div></div>`;
	}
	refused() {
		let e = this.link.refusal;
		if (!e || e.why === "code") return s;
		if (e.why === "open") {
			let t = this.hass.states, n = O.find((t) => t.id === e.mode), r = e.sensors.filter((e) => C(t, e));
			return u`<div class="refused" role="alert"><strong>${this.s("Not switched on", "Niet ingeschakeld")}</strong><p>${r.length === e.sensors.length ? this.s("These cannot be reached:", "Deze zijn niet bereikbaar:") : this.s("These are still open:", "Dit staat nog open:")}</p>
        <ul>${e.sensors.map((e) => {
				let n = ![
					"off",
					"closed",
					"locked"
				].includes(t[e]?.state || "");
				return u`<li class=${n ? "" : "closed"}><ha-icon icon=${n ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>${g(t, e)}</li>`;
			})}</ul>
        ${n ? u`<div class="row"><button class="primary" ?disabled=${this.link.busy} @click=${() => this.act(n.id)}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Try again", "Opnieuw proberen")}</button><button ?disabled=${this.link.busy} @click=${() => this.act(n.id, !0)}>${this.s("Switch on without these", "Inschakelen zonder deze")}</button></div><p class="muted small">${this.s("Without these: they are not guarded until the alarm has been off.", "Zonder deze: ze worden niet bewaakt tot het alarm weer uit is geweest.")}</p>` : s}</div>`;
		}
		let t = {
			busy: this.s("That is not possible right now. Switch the alarm off first.", "Dat kan nu niet. Schakel het alarm eerst uit."),
			silent: this.s("Alarmo does not answer. Look above whether the alarm is on before you leave.", "Alarmo geeft geen antwoord. Kijk hierboven of het alarm aan staat voordat je weggaat."),
			failed: this.s("No connection with Home Assistant. Nothing was changed.", "Geen verbinding met Home Assistant. Er is niets veranderd.")
		}[e.why];
		return u`<div class="refused" role="alert"><p>${t}</p></div>`;
	}
	status() {
		let e = this.link.state, t = M(e), n = this.hass.states, r = v(e?.state) || v(e?.attributes.arm_mode), i = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, a = t === "alarm" ? this.s("Alarm!", "Alarm!") : t === "off" ? this.s("Alarm is off", "Alarm staat uit") : t === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : e.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : e.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${r ? this.name(r) : ""}`, `Alarm staat aan: ${r ? this.name(r) : ""}`), o = Object.keys(e?.attributes.open_sensors || {}).map((e) => g(n, e)).join(", "), c = e?.last_changed, l = e?.attributes.changed_by, d = e?.attributes.bypassed_sensors || [], f = t === "alarm" || e?.state === "pending" ? o : e?.state === "arming" ? this.s(`${r ? this.name(r) : ""}: leave the house`, `${r ? this.name(r) : ""}: verlaat het huis`) : c && t !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(c))}${l ? ` (${l})` : ""}` : "", p = F(e), m = i !== void 0 && this.link.total ? i / this.link.total : 0;
		return u`<section class=${`card state ${t}`}><div class="now"><div class="shield">${i === void 0 ? u`<ha-icon icon=${h(e)}></ha-icon>` : u`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle><circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${m} 1`}></circle></svg><b role="timer">${i}</b>`}</div>
        <div role="status"><h2>${a}</h2>${f ? u`<p>${f}</p>` : s}</div></div>
      ${d.length && t !== "off" ? u`<p class="asleep"><ha-icon icon="mdi:shield-remove-outline"></ha-icon>${this.s("Not guarded:", "Niet bewaakt:")} ${d.map((e) => g(n, e)).join(", ")}</p>` : s}
      ${this.refused()}
      ${this.asking ? this.keypad() : t === "gone" ? s : u`
        ${t === "off" ? s : u`<button class="primary big off" ?disabled=${this.link.busy} @click=${() => this.act("disarm")}><ha-icon icon="mdi:shield-off-outline"></ha-icon>${e.state === "arming" ? this.s("Cancel", "Annuleren") : this.s("Switch off", "Uitschakelen")}</button>`}
        ${e.state === "arming" ? u`<button class="big" ?disabled=${this.link.busy} @click=${() => void this.link.now()}>${this.s("Switch on right away", "Nu meteen inschakelen")}</button>` : s}
        ${t === "off" ? u`<div class="modes">${p.map((e) => u`<button ?disabled=${this.link.busy} @click=${() => {
			this.used = "", this.act(e.id);
		}}><ha-icon icon=${e.icon}></ha-icon><span>${this.name(e)}</span></button>`)}</div>${p.length ? s : u`<p class="muted">${this.s("No way to switch on is set in Alarmo yet.", "In Alarmo is nog geen stand ingesteld.")}</p>`}` : s}`}</section>`;
	}
	time(e) {
		let t = new Date(e), n = t.toDateString() === new Date(this.now).toDateString();
		return t.toLocaleString(this.language, {
			...n ? {} : {
				weekday: "short",
				day: "numeric",
				month: "short"
			},
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	kind(e) {
		let t = {
			door: ["mdi:door-closed", "mdi:door-open"],
			window: ["mdi:window-closed-variant", "mdi:window-open-variant"],
			motion: ["mdi:motion-sensor-off", "mdi:motion-sensor"],
			tamper: ["mdi:shield-check-outline", "mdi:shield-alert-outline"],
			environmental: ["mdi:smoke-detector-outline", "mdi:smoke-detector-alert"]
		}[e.type] || ["mdi:checkbox-blank-circle-outline", "mdi:alert-circle-outline"], n = e.type === "motion" ? this.s("Motion", "Beweging") : e.type === "tamper" || e.type === "environmental" ? this.s("Warning", "Melding") : e.type === "door" || e.type === "window" ? this.s("Open", "Open") : this.s("Active", "Actief"), r = e.type === "door" || e.type === "window" ? this.s("Closed", "Dicht") : this.s("Quiet", "Rustig");
		return {
			icon: e.gone ? "mdi:help-circle-outline" : t[Number(e.open)],
			text: e.gone ? this.s("Cannot be reached", "Niet bereikbaar") : e.open ? n : r
		};
	}
	sensorRow(e) {
		let { icon: t, text: n } = this.kind(e), r = e.always ? this.s("Always", "Altijd") : e.modes.map((e) => v(e)).filter((e) => !!e).map((e) => this.name(e)).join(", ");
		return u`<li class=${e.gone ? "gone" : e.open ? "open" : ""}><ha-icon icon=${t}></ha-icon><span><b>${e.name}</b>${r ? u`<small class="muted">${r}</small>` : s}</span><em>${n}</em></li>`;
	}
	sensorCard() {
		let e = x(this.link.sensors, this.hass.states), t = e.filter((e) => e.gone || e.open), n = e.filter((e) => !t.includes(e)), r = e.filter((e) => e.open && !e.gone && e.type !== "motion").length;
		return u`<section class="card"><h3><ha-icon icon="mdi:window-closed-variant"></ha-icon>${this.s("Doors, windows and sensors", "Deuren, ramen en sensoren")}</h3>
      ${e.length ? u`<p class=${`sum ${r || t.some((e) => e.gone) ? "bad" : "good"}`}><ha-icon icon=${r || t.some((e) => e.gone) ? "mdi:alert-circle-outline" : "mdi:check-circle"}></ha-icon>${r ? this.s(`${r} open`, `${r} open`) : this.s("Everything is closed", "Alles is dicht")}${t.some((e) => e.gone) ? this.s(`, ${t.filter((e) => e.gone).length} cannot be reached`, `, ${t.filter((e) => e.gone).length} niet bereikbaar`) : ""}</p>
        ${t.length ? u`<ul class="sensors">${t.map((e) => this.sensorRow(e))}</ul>` : s}
        ${n.length ? u`<details><summary>${t.length ? this.s(`Show the other ${n.length}`, `Toon de andere ${n.length}`) : this.s(`Show all ${n.length}`, `Toon alle ${n.length}`)}</summary><ul class="sensors">${n.map((e) => this.sensorRow(e))}</ul></details>` : s}` : u`<p class="muted">${this.s("Alarmo guards nothing yet. Add the sensors of your doors and windows there.", "Alarmo bewaakt nog niets. Voeg daar de sensoren van je deuren en ramen toe.")}</p>${this.admin ? this.alarmoButton() : s}`}</section>`;
	}
	planCard() {
		let e = this.hass.states, t = this.link.sensors, n = (t) => C(e, t) ? "gone" : [
			"on",
			"open",
			"unlocked"
		].includes(e[t]?.state || "") ? "open" : "shut", r = (this.house?.floors || []).map((e) => {
			let n = m(e);
			return {
				floor: e,
				runs: n,
				openings: b(e, n).filter((e) => e.opening.entity),
				items: e.items.filter((e) => e.entity && t[e.entity])
			};
		}).filter(({ openings: e, items: t }) => e.length || t.length);
		return r.length ? u`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><div class="plans">${r.map(({ floor: t, runs: r, openings: i, items: o }) => {
			let c = t.rooms.filter((e) => !e.outdoor), [l, f, p, m] = d({ rooms: c });
			return u`<figure><svg viewBox=${`${l - .7} ${f - .7} ${p - l + 1.4} ${m - f + 1.4}`} role="img" aria-label=${t.name}>
      ${c.map((e) => a`<polygon points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>`)}${r.map((e) => a`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12}></line>`)}
      ${i.map(({ opening: t, x: r, y: i, run: o, from: c, to: l }) => {
				let u = Math.max((l - c) / 2, .3), d = n(t.entity);
				return a`<g class=${d}>${d === "open" ? a`<circle cx=${r} cy=${i} r="0.62"></circle>` : s}<line x1=${r - o.dir[0] * u} y1=${i - o.dir[1] * u} x2=${r + o.dir[0] * u} y2=${i + o.dir[1] * u}><title>${g(e, t.entity)}</title></line></g>`;
			})}
      ${o.map((t) => a`<g class=${n(t.entity)}><circle class="dot" cx=${t.x} cy=${t.y} r="0.2"><title>${g(e, t.entity)}</title></circle></g>`)}</svg><figcaption>${t.name}</figcaption></figure>`;
		})}</div>
      <p class="muted small legend"><i class="open"></i>${this.s("Open", "Open")}<i class="shut"></i>${this.s("Closed", "Dicht")}<i class="gone"></i>${this.s("Cannot be reached", "Niet bereikbaar")}</p></section>` : this.house && this.admin ? u`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><p class="muted">${this.s("Link the doors and windows to their sensors in Build house. Then you see here which one is open.", "Koppel in Huis bouwen de deuren en ramen aan hun sensor. Dan zie je hier welke open staat.")}</p></section>` : s;
	}
	get cameras() {
		return this.settings.cameras || [...new Set((this.house?.floors || []).flatMap((e) => e.items).map((e) => e.entity || "").filter((e) => e.startsWith("camera.")))];
	}
	cameraCard() {
		let e = this.hass.states, t = Object.keys(e).filter((e) => e.startsWith("camera.")).sort((t, n) => g(e, t).localeCompare(g(e, n))), n = this.cameras.filter((t) => e[t]), r = this.admin && t.length;
		return !n.length && !r ? s : u`<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Cameras", "Camera's")}${r && !this.chosen ? u`<button class="round plain" title=${this.s("Choose cameras", "Camera's kiezen")} aria-label=${this.s("Choose cameras", "Camera's kiezen")} @click=${() => this.chosen = [...n]}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : s}</h3>
      ${this.chosen ? u`<div class="choice">${t.map((t) => u`<label class="tick"><input type="checkbox" .checked=${this.chosen.includes(t)} @change=${(e) => this.chosen = e.target.checked ? [...this.chosen, t] : this.chosen.filter((e) => e !== t)}><span>${g(e, t)}<small class="muted">${t}</small></span></label>`)}</div><div class="row"><button class="primary" @click=${async () => {
			await this.save({
				...this.settings,
				cameras: this.chosen
			}) ? (this.chosen = void 0, this.notice = "") : this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
		}}>${this.s("Save", "Opslaan")}</button><button @click=${() => this.chosen = void 0}>${this.s("Cancel", "Annuleren")}</button></div>${this.notice ? u`<p role="alert">${this.notice}</p>` : s}` : n.length ? u`<div class="cameras">${n.map((t) => {
			let n = e[t].attributes.entity_picture, r = C(e, t);
			return u`<button class="camera" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
				bubbles: !0,
				composed: !0,
				detail: { entityId: t }
			}))}>${n && !r ? u`<img src=${`${n}${n.includes("?") ? "&" : "?"}t=${Math.floor(this.now / 1e4)}`} alt=${g(e, t)}>` : u`<ha-icon icon="mdi:cctv-off"></ha-icon>`}<span>${g(e, t)}</span></button>`;
		})}</div>` : u`<p class="muted">${this.s("No cameras chosen yet.", "Nog geen camera's gekozen.")}</p>`}</section>`;
	}
	pastCard() {
		if (!this.past?.length) return s;
		let e = this.hass.states;
		return u`<section class="card"><h3><ha-icon icon="mdi:history"></ha-icon>${this.s("What happened", "Wat is er gebeurd")}</h3><ul class="past">${this.past.slice(0, 12).map(({ at: t, state: n, by: r, sensors: i }) => {
			let a = v(n), o = i.map((t) => g(e, t)).join(", ");
			return u`<li class=${n === "triggered" ? "alarm" : ""}><ha-icon icon=${n === "triggered" ? "mdi:alarm-light" : n === "disarmed" ? "mdi:shield-off-outline" : n === "pending" ? "mdi:door-open" : a?.icon || "mdi:shield-lock"}></ha-icon><span>${n === "triggered" ? this.s("Alarm", "Alarm") : n === "disarmed" ? this.s("Switched off", "Uitgeschakeld") : n === "pending" ? this.s("Someone came in", "Iemand kwam binnen") : `${this.s("Switched on", "Ingeschakeld")}: ${a ? this.name(a) : ""}`}${o && (n === "triggered" || n === "pending") ? `: ${o}` : ""}${r ? ` (${r})` : ""}</span><time>${this.time(t)}</time></li>`;
		})}</ul></section>`;
	}
	alarmoButton() {
		return u`<button class="primary" @click=${() => {
			history.pushState(null, "", "/alarmo"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
		}}><ha-icon icon="mdi:cog-outline"></ha-icon>${this.s("Open the settings of Alarmo", "Instellingen van Alarmo openen")}</button>`;
	}
	missing() {
		return this.link.found === "searching" ? u`<div class="middle"><p class="muted" role="status">${this.s("Looking for the alarm…", "Alarm zoeken…")}</p></div>` : this.link.found === "wait" ? u`<section class="card lone"><h2>${this.s("The alarm is not ready yet", "Het alarm is nog niet klaar")}</h2><p class="muted">${this.s("Home Assistant or Alarmo may still be starting. This page keeps trying.", "Home Assistant of Alarmo start misschien nog op. Deze pagina blijft het proberen.")}</p></section>` : u`<section class="card lone"><h2>${this.s("Alarmo is not installed yet", "Alarmo is nog niet geïnstalleerd")}</h2><p>${this.s("Alarmo is the alarm center in Home Assistant: it guards the sensors and sets off the siren. This page is how you use it.", "Alarmo is de alarmcentrale in Home Assistant: die bewaakt de sensoren en zet de sirene aan. Met deze pagina bedien je hem.")}</p>
      ${this.admin ? u`<ol><li>${this.s("Open HACS, search for Alarmo and download it.", "Open HACS, zoek naar Alarmo en download het.")}</li><li>${this.s("Restart Home Assistant.", "Start Home Assistant opnieuw op.")}</li><li>${this.s("Go to Settings > Devices & services > Add integration, and choose Alarmo.", "Ga naar Instellingen > Apparaten & diensten > Integratie toevoegen, en kies Alarmo.")}</li><li>${this.s("Open Alarmo in the sidebar and add your sensors.", "Open Alarmo in de zijbalk en voeg je sensoren toe.")}</li></ol><button class="primary" @click=${() => void this.link.start()}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Look again", "Opnieuw zoeken")}</button>` : u`<p class="muted">${this.s("An administrator of Home Assistant can install it.", "Een beheerder van Home Assistant kan het installeren.")}</p>`}</section>`;
	}
	render() {
		let e = u`<h1><span class="title"><ha-icon icon="mdi:shield-home-outline"></ha-icon></span>${this.s("Alarm", "Alarm")}</h1>`;
		return this.link.found !== "yes" || !this.hass ? u`${e}${this.missing()}` : u`${e}<div class="grid"><div>${this.status()}${this.sensorCard()}</div><div>${this.planCard()}${this.cameraCard()}${this.pastCard()}${this.admin && Object.keys(this.link.sensors).length ? u`<p class="foot">${this.alarmoButton()}</p>` : s}</div></div>`;
	}
	static {
		this.styles = [
			j,
			k,
			o`
    h1,h2 { margin:0; } h1 { display:flex; align-items:center; gap:10px; margin-bottom:16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--orange); background:var(--orange-soft); }
    .grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:18px; align-items:start; } .grid>div { display:grid; gap:18px; min-width:0; } .card { padding:20px; box-shadow:var(--shadow); background:var(--panel,var(--surface)); }
    h3 { display:flex; align-items:center; gap:9px; margin-bottom:12px; font-size:16px; } h3 .round { margin-left:auto; margin-block:-10px; } .small { font-size:12.5px; } .plain { border-color:transparent; background:transparent; }
    .lone { max-width:620px; } .lone p,.lone ol { margin:12px 0; } .lone li { margin:6px 0; }
    .state { --c:var(--muted); } .state.on { --c:var(--green); } .state.busy { --c:#e0932f; } .state.alarm { --c:#e5484d; border-color:var(--c); background:color-mix(in srgb,#e5484d 14%,var(--surface)); }
    .now { display:flex; align-items:center; gap:18px; } .now h2 { font-size:22px; line-height:1.2; } .now p { margin-top:4px; color:var(--muted); overflow-wrap:anywhere; } .alarm .now p { color:var(--text); font-weight:600; }
    
    
    .big { width:100%; min-height:58px; margin-top:16px; font-size:16px; } .big+.big { margin-top:8px; min-height:48px; font-size:14px; } .alarm .off,.busy .off { background:var(--c); border-color:var(--c); color:#fff; } .busy .off { color:#1d1204; }
    .modes { display:grid; grid-template-columns:repeat(auto-fit,minmax(92px,1fr)); gap:10px; margin-top:18px; } .modes button { flex-direction:column; min-height:92px; padding:10px 6px; font-size:15px; } .modes ha-icon { --mdc-icon-size:32px; color:var(--orange); }
    .asleep { display:flex; gap:8px; margin-top:14px; font-weight:600; } .refused { margin-top:16px; padding:14px; border:1px solid #e0932f; border-radius:16px; background:color-mix(in srgb,#e0932f 12%,transparent); } .refused p { margin-top:4px; } .refused ul { list-style:none; margin:8px 0; padding:0; display:grid; gap:5px; font-weight:600; } .refused li { display:flex; align-items:center; gap:8px; } .refused li ha-icon { color:#e0932f; } .refused .closed { opacity:.6; } .refused .closed ha-icon { color:var(--green); }
    .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; } 
    
    .sum { display:flex; align-items:center; gap:8px; font-weight:600; } .sum.good { color:var(--green); } .sum.bad ha-icon { color:#e0932f; } ul.sensors,.past { list-style:none; margin:10px 0 0; padding:0; display:grid; gap:2px; } .sensors li,.past li { display:flex; align-items:center; gap:11px; min-height:46px; padding:4px 2px; border-top:1px solid var(--line); } .sensors span,.past span { flex:1; min-width:0; overflow-wrap:anywhere; } .sensors b { font-weight:600; } .sensors small { display:block; font-size:12px; line-height:1.3; } .sensors em { font-style:normal; font-size:13px; color:var(--muted); text-align:right; } .sensors ha-icon,.past ha-icon { color:var(--muted); } .sensors .open em,.sensors .open ha-icon { color:#e5484d; font-weight:700; } .sensors .gone em,.sensors .gone ha-icon { color:#e0932f; font-weight:700; }
    summary { padding:12px 2px 4px; cursor:pointer; font-weight:600; color:var(--orange); } .past time { font-size:12.5px; color:var(--muted); text-align:right; } .past .alarm { font-weight:700; } .past .alarm ha-icon { color:#e5484d; }
    .plans { display:flex; flex-wrap:wrap; gap:16px; justify-content:center; } figure { flex:1 1 180px; margin:0; text-align:center; } figure svg { width:100%; max-height:min(46vh,420px); } figcaption { margin-top:4px; font-size:12.5px; font-weight:600; color:var(--muted); } polygon { fill:var(--soft); } .wall { stroke:var(--text); stroke-opacity:.55; stroke-linecap:square; }
    figure g line { stroke-width:.34; stroke-linecap:round; } .shut line { stroke:var(--green); } .open line { stroke:#e5484d; } .gone line { stroke:#e0932f; } .open circle { fill:#e5484d; fill-opacity:.28; } .dot { fill-opacity:1 !important; } .shut .dot { fill:var(--green); } .gone .dot { fill:#e0932f; }
    .legend { display:flex; flex-wrap:wrap; align-items:center; gap:4px 6px; margin-top:12px; } .legend i { width:14px; height:6px; border-radius:3px; background:var(--green); } .legend i:not(:first-child) { margin-left:10px; } .legend .open { background:#e5484d; } .legend .gone { background:#e0932f; }
    .cameras { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr)); gap:10px; } .camera { position:relative; padding:0; overflow:hidden; aspect-ratio:16/9; border-radius:14px; background:#0d1017; color:#fff; } .camera img { width:100%; height:100%; object-fit:cover; } .camera span { position:absolute; left:8px; bottom:8px; padding:2px 9px; border-radius:999px; background:rgba(10,12,18,.66); font-size:12px; } .camera ha-icon { --mdc-icon-size:30px; opacity:.6; }
    .choice { display:grid; gap:2px; max-height:320px; overflow-y:auto; } .tick { display:flex; align-items:center; gap:10px; min-height:44px; font-weight:600; } .tick small { display:block; font-weight:500; overflow-wrap:anywhere; } .foot { display:flex; justify-content:flex-end; } .middle { display:grid; place-items:center; min-height:40vh; }
    @media(max-width:1000px) { .grid { grid-template-columns:1fr; } } @media(max-width:480px) { .card { padding:16px; } .shield { width:76px; height:76px; } .shield ha-icon { --mdc-icon-size:38px; } .now h2 { font-size:19px; } }
  `
		];
	}
};
N([D({ attribute: !1 })], V.prototype, "hass", void 0), N([D({ attribute: !1 })], V.prototype, "link", void 0), N([D({ attribute: !1 })], V.prototype, "house", void 0), N([D({ attribute: !1 })], V.prototype, "settings", void 0), N([D({ type: Boolean })], V.prototype, "admin", void 0), N([D()], V.prototype, "language", void 0), N([D({ attribute: !1 })], V.prototype, "save", void 0), N([D({ type: Number })], V.prototype, "tick", void 0), N([l()], V.prototype, "asking", void 0), N([l()], V.prototype, "code", void 0), N([l()], V.prototype, "past", void 0), N([l()], V.prototype, "now", void 0), N([l()], V.prototype, "chosen", void 0), N([l()], V.prototype, "notice", void 0), V = N([t("family-home-alarm")], V);
// src/family-bar.ts
var H = {
	info: "var(--blue,#60a5fa)",
	run: "var(--orange,#f0a15e)",
	done: "var(--green,#4ade80)",
	warn: "#e0932f",
	bad: "#e5484d"
}, U = class extends T {
	constructor(...e) {
		super(...e), this.news = [], this.chips = [], this.language = "en", this.twelve = !1, this.newsTitle = "", this.now = /* @__PURE__ */ new Date(), this.timer = 0, this.away = (e) => {
			this.open && !e.composedPath().includes(this) && (this.open = void 0);
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			news: { attribute: !1 },
			chips: { attribute: !1 },
			language: {},
			twelve: { type: Boolean },
			newsTitle: { attribute: "news-title" },
			now: { state: !0 },
			open: { state: !0 }
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => {
			let e = /* @__PURE__ */ new Date();
			e.getMinutes() !== this.now.getMinutes() && (this.now = e);
		}, 5e3), window.addEventListener("click", this.away);
	}
	disconnectedCallback() {
		clearInterval(this.timer), window.removeEventListener("click", this.away), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("chips") && this.open && !this.chips.some((e) => e.key === this.open && e.list?.length) && (this.open = void 0);
	}
	go(e) {
		history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
	}
	more(e) {
		this.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}));
	}
	pick(e) {
		"list" in e && e.list?.length ? this.open = this.open === e.key ? void 0 : e.key : "path" in e && e.path ? this.go(e.path) : e.entity && this.more(e.entity);
	}
	render() {
		let e = this.now.getHours(), t = this.hass?.user?.name?.split(/\s+/)[0], n = e < 6 ? this.s("Good night", "Goedenacht") : e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), r = this.now.toLocaleTimeString(this.language, {
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		}), i = this.news.slice(0, 3), a = this.news.length - i.length;
		return u`<header class="bar">
      <div class="when"><div class="hello">${n}${t ? `, ${t}` : ""}</div><div class="clock"><time datetime=${this.now.toISOString()}>${r}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
      <div class="news" role="list" aria-label=${this.newsTitle}>${i.map((e) => u`<button role="listitem" class="item" style=${`--tone:${H[e.tone]}`} ?disabled=${!e.path && !e.entity} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? u`<small>${e.detail}</small>` : s}</span></button>`)}${a > 0 ? u`<span class="more">+${a}</span>` : s}</div>
      <div class="chips">${this.chips.map((e) => u`<div class="holder"><button class=${`chip ${e.tone}`} style=${`--tone:${H[e.tone]}`} aria-expanded=${e.list?.length ? this.open === e.key : s} ?disabled=${!e.entity && !e.list?.length} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? u`<small>${e.detail}</small>` : s}</span></button>
        ${this.open === e.key && e.list?.length ? u`<div class="list" role="menu">${e.list.map((e) => u`<button role="menuitem" @click=${() => {
			this.open = void 0, this.more(e.entity);
		}}><span>${e.name}</span>${e.value ? u`<small>${e.value}</small>` : s}</button>`)}</div>` : s}</div>`)}</div>
    </header>`;
	}
	static {
		this.styles = o`
    :host { display:block; container-type:inline-size; color:var(--text); font:14px/1.4 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
    .bar { display:grid; grid-template-columns:auto minmax(0,1fr) auto; grid-template-areas:"when news chips"; align-items:center; gap:16px 22px; padding:14px 20px; border:1px solid var(--line); border-radius:22px; background:var(--panel, var(--surface)); box-shadow:var(--shadow, none); }
    .hello { color:var(--muted); font-size:14px; font-weight:500; white-space:nowrap; }
    .clock { display:flex; align-items:baseline; gap:0 12px; flex-wrap:wrap; }
    time { font-size:44px; line-height:1.05; font-weight:700; letter-spacing:-1.5px; font-variant-numeric:tabular-nums; color:transparent; background:var(--clock, linear-gradient(var(--text), var(--text))); -webkit-background-clip:text; background-clip:text; }
    .clock span { color:var(--muted); font-size:15px; font-weight:500; white-space:nowrap; }
    button { display:flex; align-items:center; gap:10px; min-height:52px; padding:7px 14px 7px 7px; border:1px solid var(--line); border-radius:16px; background:var(--row, var(--soft)); color:inherit; font:inherit; text-align:left; cursor:pointer; }
    button:disabled { cursor:default; opacity:1; } button:not(:disabled):hover { border-color:var(--tone); } button:focus-visible { outline:2px solid var(--tone); outline-offset:2px; }
    .dot { display:grid; place-items:center; flex:none; width:36px; height:36px; border-radius:11px; background:color-mix(in srgb, var(--tone) 20%, transparent); color:var(--tone); } .dot ha-icon { --mdc-icon-size:20px; }
    .words { display:grid; min-width:0; } .words b { font-weight:700; font-size:14px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .words small { color:var(--muted); font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .when { grid-area:when; } .news { grid-area:news; display:flex; gap:8px; min-width:0; overflow-x:auto; scrollbar-width:none; } .news::-webkit-scrollbar { display:none; } .item { flex:1 1 0; min-width:190px; max-width:290px; } .more { align-self:center; color:var(--muted); font-weight:700; }
    .chips { grid-area:chips; display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; } .holder { position:relative; } .chip { min-width:0; max-width:230px; } .holder { flex:none; min-width:0; }
    .chip.warn,.chip.bad { border-color:var(--tone); background:color-mix(in srgb, var(--tone) 14%, var(--row, var(--soft))); }
    .list { position:absolute; right:0; top:calc(100% + 6px); z-index:20; display:grid; gap:4px; min-width:230px; max-height:320px; overflow:auto; padding:6px; border:1px solid var(--line); border-radius:14px; background:var(--surface); box-shadow:0 18px 40px rgba(0,0,0,.3); }
    .list button { justify-content:space-between; min-height:42px; padding:6px 12px; border:0; } .list small { color:var(--muted); }
    @container (max-width: 1750px) { .bar { grid-template-columns:auto minmax(0,1fr); grid-template-areas:"when chips" "news news"; } }
    @container (max-width: 700px) { .bar { grid-template-columns:1fr; grid-template-areas:"when" "news" "chips"; gap:12px; padding:12px 14px; } .news { flex-direction:column; overflow:visible; } .item { max-width:none; min-width:0; } .item:nth-child(n+3) { display:none; } time { font-size:36px; } .item { flex:1 1 100%; } .chips { flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:none; margin:0 -14px; padding:0 14px 2px; } .holder,.chip { flex:none; } .list { position:fixed; left:14px; right:14px; top:auto; } }
    @media (prefers-reduced-motion: no-preference) { button { transition:border-color .15s; } }
  `;
	}
};
function W(e) {
	customElements.get(e) || customElements.define(e, class extends U {});
}
// src/family-home-panel.ts
W("family-home-bar");
var G = "family-organizer", K = [
	{
		id: "house",
		icon: "mdi:home-outline",
		en: "House",
		nl: "Huis"
	},
	{
		id: "alarm",
		icon: "mdi:shield-home-outline",
		en: "Alarm",
		nl: "Alarm"
	},
	{
		id: "settings",
		icon: "mdi:cog",
		en: "Settings",
		nl: "Instellingen"
	}
], q = [{
	id: "build",
	icon: "mdi:home-edit-outline",
	en: "Build house",
	nl: "Huis bouwen"
}, {
	id: "menu",
	icon: "mdi:format-list-bulleted",
	en: "Edit menu",
	nl: "Menu aanpassen"
}];
function J(e, t) {
	let n = [...e.filter((e) => e.path || K.some((t) => t.id === e.id))];
	return K.forEach((e, t) => {
		n.some((t) => t.id === e.id) || n.splice(t ? n.findIndex((e) => e.id === K[t - 1].id) + 1 : 0, 0, { id: e.id });
	}), n.map((e) => {
		let n = K.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function Y(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var X = class extends T {
	constructor(...e) {
		super(...e), this.look = I(), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.alarm = {}, this.alarmTick = 0, this.onAlarm = B(), this.link = new w(() => this.alarmTick++), this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.saveHouse = async (e, t) => {
			try {
				let n = await this._hass.callWS({
					type: "family_home/save_house",
					house: e,
					...t === void 0 ? {} : { revision: t }
				});
				return this.edited = JSON.parse(JSON.stringify(e)), this.revision = n.revision, n;
			} catch (e) {
				if (e?.code === "changed") {
					let e = await this._hass.callWS({
						type: "family_home/get",
						edit: !0
					});
					return this.edited = S(e.house), this.revision = e.revision, { error: "changed" };
				}
				return console.warn("Family Home:", e), { error: "failed" };
			}
		}, this.saveAlarm = async (e) => {
			try {
				return await this._hass.callWS({
					type: "family_home/save_alarm",
					alarm: e
				}), this.alarm = e, !0;
			} catch {
				return !1;
			}
		}, this.syncLook = () => {
			this.look = I(this.defaults);
		};
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && (this.loadDefaults(), this.load()), this.isConnected && this.link.update(e), this.requestUpdate();
	}
	get hass() {
		return this._hass;
	}
	connectedCallback() {
		super.connectedCallback(), this.syncLook(), this.stopLook = r(this.syncLook), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 5e3), this._hass && (this.loadDefaults(), this.load(), this.link.update(this._hass));
	}
	disconnectedCallback() {
		this.stopLook?.(), this.link.stop(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, q.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), super.disconnectedCallback();
	}
	async load() {
		try {
			let e = await this._hass.callWS({ type: "family_home/get" }), t = S(e.house);
			JSON.stringify(t) !== JSON.stringify(this.house) && (this.house = t), this.menu = e.menu || [], this.alarm = e.alarm || {}, this.revision = e.revision, this.problem = "";
		} catch {
			this.problem = this.s("The house could not be loaded. Family Home may still be starting.", "Het huis kon niet worden geladen. Family Home start misschien nog op.");
		}
		if (this.loaded = !0, !this.unsubscribe && this.isConnected && this._hass?.connection) {
			this.unsubscribe = () => {};
			try {
				let e = await this._hass.connection.subscribeMessage(() => void this.load(), { type: "family_home/subscribe" });
				this.isConnected ? this.unsubscribe = e : e();
			} catch {
				this.unsubscribe = void 0;
			}
		}
	}
	need(e) {
		let t = e === "view" ? "family-home-view" : "family-home-builder";
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-CzDAW3Qa.js") : import("./family-home-house-builder-DaCP-QLm.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return J(this.menu, this.language.startsWith("nl"));
	}
	get current() {
		return this.page || this.entries.find((e) => !e.hidden && !e.path)?.id || "settings";
	}
	async go(e) {
		if (e === "build") {
			this.ready = !1, this.page = e;
			try {
				let e = await this._hass.callWS({
					type: "family_home/get",
					edit: !0
				});
				this.edited = S(e.house), this.revision = e.revision, this.ready = !0;
			} catch {
				this.problem = this.s("The house could not be loaded.", "Het huis kon niet worden geladen.");
			}
		} else e === "menu" && (this.draft = this.entries.map(({ id: e, path: t, hidden: n }) => {
			let r = this.menu.find((t) => t.id === e);
			return {
				id: e,
				name: r?.name || "",
				icon: r?.icon || "",
				hidden: n,
				...t ? { path: t } : {}
			};
		})), this.page = e;
	}
	closeAdmin() {
		this.admin = !1, this.draft = void 0, q.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[G];
	}
	async loadDefaults() {
		if (this.hasFamily) try {
			this.defaults = await this._hass.callWS({
				type: "family_organizer/list",
				resource: "settings"
			}), this.syncLook();
		} catch {}
	}
	get language() {
		return this._hass?.locale?.language || this._hass?.language || "en";
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	familyButton(e = "shell-button") {
		return this.hasFamily ? u`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => Y(`/${G}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : s;
	}
	homeAssistantButton(e = "shell-button") {
		return u`<button type="button" class=${e} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: {}
		}))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButton(e, t, n, r) {
		let i = !r && this.current === e, a = e === "alarm" && this.link.found === "yes" ? this.link.state : void 0;
		return a && n === "mdi:shield-home-outline" && (n = h(a)), u`<button type="button" class=${`${i ? "active" : ""} ${a ? `alarm-${M(a)}` : ""}`} aria-current=${i ? "page" : s} title=${t} @click=${() => r ? Y(r) : void this.go(e)}><ha-icon icon=${n} aria-hidden="true"></ha-icon><span>${t}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? q.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : s;
	}
	sideMenu() {
		return u`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? u`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : s}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let e = this.now.getHours();
		return this._hass?.user?.name?.split(/\s+/)[0], e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), this._hass?.locale?.time_format, u`<header class="top-header">${this.bar()}
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}<span class="tab-end">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</span></nav></header>`;
	}
	bar() {
		let t = this._hass;
		if (!t) return s;
		let n = t.states, r = (e, t) => this.s(e, t), i = this.house?.floors.flatMap((e) => e.rooms) || [], a = e(this.house ? { floors: this.house.floors.map((e) => ({
			rooms: e.rooms,
			items: []
		})) } : void 0, n, t, r).filter((e) => e.icon.startsWith("mdi:air") || e.icon.startsWith("mdi:water")), o = i.filter((e) => !e.outdoor && e.sensor).map((e) => e.sensor);
		return u`<family-home-bar class="top-bar" .hass=${t} .language=${this.language} ?twelve=${t.locale?.time_format === "12"} news-title="Family Organizer" .news=${this.hasFamily ? E(n, r, this.language, t.locale?.time_format === "12", `/${G}`) : []} .chips=${c(n, t, r, o, a)}></family-home-bar>`;
	}
	bottomMenu(e) {
		return u`<nav class=${e} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: e, look: t } = f(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), n = this.look.menu;
		return u`<div class="app" data-theme=${t} data-skin=${e || s} data-menu=${n}>
      ${n === "top" ? this.topMenu() : n === "bottom" ? s : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${n === "top" ? s : this.bar()}${this.alarmBar()}${this.problem ? u`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : s}${this.renderPage()}</main>
      ${n === "bottom" ? this.bottomMenu("floating-nav") : s}${n === "top" ? s : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		switch (this.current) {
			case "house": return this.housePage();
			case "alarm": return u`<family-home-alarm .hass=${this._hass} .link=${this.link} .house=${this.house} .settings=${this.alarm} .admin=${this.isAdmin} .language=${this.language} .save=${this.saveAlarm} .tick=${this.alarmTick}></family-home-alarm>`;
			case "build": return this.isAdmin && this.ready && this.need("build") ? u`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass.states} .registry=${this._hass} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
			case "menu": return this.menuPage();
			default: return this.settings();
		}
	}
	alarmBar() {
		let e = this.link.found === "yes" ? this.link.state : void 0;
		if (this.current === "alarm" || !e || !["pending", "triggered"].includes(e.state)) return s;
		let t = Object.keys(e.attributes.open_sensors || {}).map((e) => g(this._hass.states, e)).join(", ");
		return u`<div class="alarm-bar" role="alert"><ha-icon icon="mdi:alarm-light"></ha-icon><span><b>${e.state === "triggered" ? this.s("Alarm!", "Alarm!") : this.s("Switch off the alarm now", "Schakel nu het alarm uit")}</b>${t ? ` ${t}` : ""}</span><button type="button" @click=${() => void this.go("alarm")}>${this.s("Open alarm", "Naar het alarm")}</button></div>`;
	}
	waiting() {
		return u`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`;
	}
	housePage() {
		return this.loaded ? P(this.house) ? u`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? u`<button type="button" class="primary" @click=${() => {
			this.admin = !0, this.go("build");
		}}>${this.s("Build the house", "Huis bouwen")}</button>` : s}</section></div>` : this.need("view") ? u`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-view>` : this.waiting() : this.waiting();
	}
	menuPage() {
		let e = this.draft || [], t = this.language.startsWith("nl"), n = (t, n) => this.draft = e.map((e, r) => r === t ? {
			...e,
			...n
		} : e), r = (t, n) => {
			let r = [...e], [i] = r.splice(t, 1);
			r.splice(t + n, 0, i), this.draft = r;
		}, i = (e) => e.target.value.trim(), a = e.some((e) => e.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(e.icon) || e.path !== void 0 && !/^\/(?!\/)[^\s\\]*$/.test(e.path));
		return u`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${e.map((a, o) => {
			let c = K.find((e) => e.id === a.id), l = c ? t ? c.nl : c.en : this.s("Link", "Snelkoppeling");
			return u`<li class=${a.hidden ? "off" : ""}><ha-icon icon=${a.icon || c?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${a.name || ""} placeholder=${l} @input=${(e) => n(o, { name: i(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${a.icon || ""} placeholder=${c?.icon || "mdi:link-variant"} @input=${(e) => n(o, { icon: i(e) })}></label>
          ${c ? s : u`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${a.path || ""} placeholder="/energy" @input=${(e) => n(o, { path: i(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!o} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => r(o, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${o === e.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => r(o, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${c ? u`<button type="button" ?disabled=${c.id === "settings"} aria-pressed=${!a.hidden} title=${a.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${a.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => n(o, { hidden: !a.hidden })}><ha-icon icon=${a.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : u`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = e.filter((e, t) => t !== o)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`;
		})}</ul>
      ${a ? u`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : s}
      <div class="row"><button type="button" @click=${() => this.draft = [...e, {
			id: `link-${Math.random().toString(36).slice(2, 9)}`,
			name: "",
			icon: "",
			path: ""
		}]}><ha-icon icon="mdi:link-variant-plus"></ha-icon>${this.s("Add a link", "Snelkoppeling toevoegen")}</button><button type="button" class="primary" ?disabled=${a} @click=${() => void this.saveMenu()}>${this.s("Save", "Opslaan")}</button></div></section>`;
	}
	async saveMenu() {
		let e = this.draft.map(({ id: e, name: t, icon: n, hidden: r, path: i }) => ({
			id: e,
			...t ? { name: t } : {},
			...n ? { icon: n } : {},
			...r ? { hidden: r } : {},
			...i ? { path: i } : {}
		}));
		try {
			await this._hass.callWS({
				type: "family_home/save_menu",
				menu: e
			}), this.menu = e, this.problem = "", this.page = "settings";
		} catch {
			this.problem = this.s("The menu could not be saved.", "Het menu kon niet worden opgeslagen.");
		}
	}
	icon(e, t) {
		return u`<span class="title-icon" style=${`--c:var(--${t})`}><ha-icon icon=${e} aria-hidden="true"></ha-icon></span>`;
	}
	choice(e, t, n) {
		return u`<h3>${e}</h3><div class="options" role="group" aria-label=${e}>${n.map((e) => u`<button type="button" class=${this.look[t] === e.id ? "active" : ""} aria-pressed=${this.look[t] === e.id} @click=${() => p({ [t]: e.id })}><span class="option-icon" aria-hidden="true">${e.icon}</span>${this.s(e.en, e.nl)}</button>`)}</div>`;
	}
	alarmChoice() {
		let e = this.onAlarm, t = (t) => {
			let n = {
				...e,
				...t
			};
			n.modes || delete n.modes, z(n), this.onAlarm = n;
		}, n = this.link.found === "yes" ? this.link.state : void 0, r = F(n), i = this.s("When the alarm is on", "Als het alarm aan staat"), a = (n, r, i) => u`<button type="button" class=${e.action === n ? "active" : ""} aria-pressed=${e.action === n} @click=${() => t({ action: n })}><ha-icon icon=${r}></ha-icon>${i}</button>`, o = (t) => !e.modes || e.modes.includes(t);
		return u`<section class="surface"><h2>${this.icon("mdi:tablet-dashboard", "green")}${i}</h2><p class="muted">${this.s("Only for this device.", "Alleen voor dit apparaat.")}</p><div class="options on-alarm" role="group" aria-label=${i}>${a("nothing", "mdi:tablet", this.s("Nothing changes", "Niets veranderen"))}${a("lock", "mdi:tablet-dashboard", this.s("Only show the code", "Alleen de pincode tonen"))}</div>
      ${e.action === "lock" ? u`<p class="muted">${this.s("As soon as the alarm is switched on, this screen only shows the keys for the code, on every page of Home Assistant and without the photo frame, until the alarm is off.", "Zodra het alarm wordt ingeschakeld, toont dit scherm alleen het toetsenblok, op elke pagina van Home Assistant en zonder fotolijst, tot het alarm weer uit is.")}</p>
        ${r.length > 1 ? u`<h3>${this.s("With", "Bij")}</h3><div class="options" role="group" aria-label=${this.s("With", "Bij")}>${r.map((e) => u`<button type="button" class=${o(e.id) ? "active" : ""} aria-pressed=${o(e.id)} @click=${() => {
			let n = r.map(({ id: e }) => e).filter((t) => t === e.id ? !o(t) : o(t));
			n.length && t({ modes: n.length === r.length ? void 0 : n });
		}}><ha-icon icon=${e.icon}></ha-icon>${this.s(e.en, e.nl)}</button>`)}</div>` : s}
        ${n && !n.attributes.code_format ? u`<p class="warn" role="status"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${this.s("Alarmo does not ask for a code to switch off yet, so anyone can unlock this screen. Set a code in Alarmo.", "Alarmo vraagt nog geen pincode om uit te schakelen, dus iedereen kan dit scherm openen. Stel in Alarmo een pincode in.")}</span></p>` : s}
        ${this.link.found === "no" ? u`<p class="muted">${this.s("Alarmo is not installed yet. This works as soon as it is.", "Alarmo is nog niet geïnstalleerd. Dit werkt zodra het er is.")}</p>` : s}` : s}</section>`;
	}
	settings() {
		let e = this.s("Color theme", "Kleurthema");
		return u`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", i)}
          <h3>${e}</h3><div class="options palettes" role="group" aria-label=${e}>${n.map((e) => u`<button type="button" class=${this.look.palette === e.id ? "active" : ""} aria-pressed=${this.look.palette === e.id} @click=${() => p({ palette: e.id })}><span class="palette-colors" aria-hidden="true">${e.colors.map((e) => u`<i style=${`background:${e}`}></i>`)}</span>${this.s(e.en, e.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", L)}
        </section>
        <div class="column">${this.alarmChoice()}${this.isAdmin ? u`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? u`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : u`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : s}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? u`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => Y(`/${G}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : u`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [R, _];
	}
};
N([l()], X.prototype, "look", void 0), N([l()], X.prototype, "page", void 0), N([l()], X.prototype, "admin", void 0), N([l()], X.prototype, "house", void 0), N([l()], X.prototype, "edited", void 0), N([l()], X.prototype, "menu", void 0), N([l()], X.prototype, "draft", void 0), N([l()], X.prototype, "revision", void 0), N([l()], X.prototype, "loaded", void 0), N([l()], X.prototype, "ready", void 0), N([l()], X.prototype, "problem", void 0), N([l()], X.prototype, "alarm", void 0), N([l()], X.prototype, "alarmTick", void 0), N([l()], X.prototype, "onAlarm", void 0), N([l()], X.prototype, "now", void 0), X = N([t("family-home-panel")], X);
export { X as FamilyHomePanel, J as menuEntries };
