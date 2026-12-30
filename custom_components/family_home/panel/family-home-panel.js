import { A as e, At as t, Ct as n, Dt as r, Et as i, Ft as a, It as o, Mt as s, O as c, Ot as l, Pt as u, R as d, St as f, Tt as p, _t as m, a as h, b as g, bt as _, c as v, d as y, dt as b, f as x, ft as S, g as C, i as ee, jt as w, k as te, kt as T, l as ne, n as re, o as ie, r as E, s as D, t as O, tt as ae, u as oe, wt as k, xt as se, yt as ce } from "./family-home-decorate-KfPZNl72.js";
import { n as le, t as ue } from "./family-home-lock-H9EV7igR.js";
// src/alarm-page.ts
var A = class extends w {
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
			this.past = ie(t[e]);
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
			let t = this.hass.states, n = ne.find((t) => t.id === e.mode), r = e.sensors.filter((e) => C(t, e));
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
		let e = this.link.state, t = D(e), n = this.hass.states, r = v(e?.state) || v(e?.attributes.arm_mode), i = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, a = t === "alarm" ? this.s("Alarm!", "Alarm!") : t === "off" ? this.s("Alarm is off", "Alarm staat uit") : t === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : e.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : e.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${r ? this.name(r) : ""}`, `Alarm staat aan: ${r ? this.name(r) : ""}`), o = Object.keys(e?.attributes.open_sensors || {}).map((e) => g(n, e)).join(", "), c = e?.last_changed, l = e?.attributes.changed_by, d = e?.attributes.bypassed_sensors || [], f = t === "alarm" || e?.state === "pending" ? o : e?.state === "arming" ? this.s(`${r ? this.name(r) : ""}: leave the house`, `${r ? this.name(r) : ""}: verlaat het huis`) : c && t !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(c))}${l ? ` (${l})` : ""}` : "", p = oe(e), m = i !== void 0 && this.link.total ? i / this.link.total : 0;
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
			E,
			re,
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
O([T({ attribute: !1 })], A.prototype, "hass", void 0), O([T({ attribute: !1 })], A.prototype, "link", void 0), O([T({ attribute: !1 })], A.prototype, "house", void 0), O([T({ attribute: !1 })], A.prototype, "settings", void 0), O([T({ type: Boolean })], A.prototype, "admin", void 0), O([T()], A.prototype, "language", void 0), O([T({ attribute: !1 })], A.prototype, "save", void 0), O([T({ type: Number })], A.prototype, "tick", void 0), O([l()], A.prototype, "asking", void 0), O([l()], A.prototype, "code", void 0), O([l()], A.prototype, "past", void 0), O([l()], A.prototype, "now", void 0), O([l()], A.prototype, "chosen", void 0), O([l()], A.prototype, "notice", void 0), A = O([t("family-home-alarm")], A);
// src/energy-data.ts
var j = (e) => e == null ? [] : Array.isArray(e) ? e : [e], M = (e) => e.stat_rate || j(e.power)[0]?.stat_rate || e.power_config?.stat_rate || e.power_config?.stat_rate_from || void 0;
function de(e, t) {
	let n = {
		gridIn: [],
		gridOut: [],
		solar: [],
		gas: [],
		batteryIn: [],
		batteryOut: [],
		costIn: [],
		gasCost: [],
		power: { solar: [] },
		devices: []
	}, r = t?.cost_sensors || {}, i = (e, t) => e.stat_cost || t && r[t] || void 0;
	for (let t of e?.energy_sources || []) if (t.type === "grid") {
		let e = t.flow_from?.length ? t.flow_from : t.stat_energy_from ? [t] : [], r = t.flow_to?.length ? t.flow_to : t.stat_energy_to ? [t] : [];
		for (let t of e) {
			t.stat_energy_from && n.gridIn.push(t.stat_energy_from);
			let e = i(t, t.stat_energy_from);
			e && n.costIn.push(e), n.price ??= t.entity_energy_price || t.number_energy_price || void 0;
		}
		for (let e of r) e.stat_energy_to && n.gridOut.push(e.stat_energy_to);
		n.power.grid ??= M(t), n.power.gridOut ??= t.power_config?.stat_rate_to || void 0;
	} else if (t.type === "solar") {
		t.stat_energy_from && n.solar.push(t.stat_energy_from);
		let e = M(t);
		e && n.power.solar.push(e);
	} else if (t.type === "battery") t.stat_energy_from && n.batteryOut.push(t.stat_energy_from), t.stat_energy_to && n.batteryIn.push(t.stat_energy_to), n.power.battery ??= M(t);
	else if (t.type === "gas") {
		t.stat_energy_from && n.gas.push(t.stat_energy_from);
		let e = i(t, t.stat_energy_from);
		e && n.gasCost.push(e), n.gasPrice ??= t.entity_energy_price || t.number_energy_price || void 0;
	}
	return n.devices = (e?.device_consumption || []).filter((e) => !e.included_in_stat).map((e) => ({
		stat: e.stat_consumption,
		name: e.name || void 0,
		rate: e.stat_rate || void 0
	})), n;
}
var N = [
	"unavailable",
	"unknown",
	""
], P = (e) => {
	if (!e || N.includes(e.state)) return;
	let t = Number(e.state);
	if (!Number.isFinite(t)) return;
	let n = String(e.attributes.unit_of_measurement || "W");
	return n === "kW" ? t * 1e3 : n === "MW" ? t * 1e6 : t;
}, F = (e) => !!e && e.entity_id.startsWith("sensor.") && (e.attributes.device_class === "power" || ["W", "kW"].includes(e.attributes.unit_of_measurement));
function I(e, t, n) {
	if (e.power.grid) return {
		grid: e.power.grid,
		gridOut: e.power.gridOut
	};
	let r = n?.entities?.[e.gridIn[0]]?.device_id;
	if (!r) return {};
	let i = Object.keys(t).filter((e) => n?.entities?.[e]?.device_id === r && F(t[e]) && !/phase|_l[123](_|$)|fase/.test(e));
	return {
		grid: i.find((e) => /consum|deliver.*to.*client|afname|verbruik|import|usage/.test(e)) || i.find((e) => !/produc|return|teruglever|export|injection/.test(e)),
		gridOut: i.find((e) => /produc|return|teruglever|export|injection/.test(e))
	};
}
function L(e, t, n) {
	let r = I(e, t, n), i = P(t[r.grid || ""]) ?? void 0, a = P(t[r.gridOut || ""]) ?? 0, o = e.power.solar.reduce((e, n) => e + Math.max(0, P(t[n]) ?? 0), 0), s = P(t[e.power.battery || ""]) ?? 0, c = i === void 0 ? void 0 : i - a;
	return {
		grid: c,
		solar: e.power.solar.length ? o : void 0,
		battery: e.power.battery ? s : void 0,
		home: c === void 0 ? void 0 : Math.max(0, c + o + s)
	};
}
function R(e, t) {
	if (typeof e == "number") return e;
	let n = e ? t[e] : void 0;
	if (!n || N.includes(n.state)) return;
	let r = Number(n.state);
	return Number.isFinite(r) ? r : void 0;
}
function z(e) {
	if (!e) return [];
	let t = e.attributes, n = [], r = (e, t, r, i = 1) => {
		let a = typeof e == "number" ? e : Date.parse(String(e)), o = Number(r) * i;
		Number.isFinite(a) && Number.isFinite(o) && n.push({
			start: a,
			end: typeof t == "number" ? t : Number.isFinite(Date.parse(String(t))) ? Date.parse(String(t)) : NaN,
			price: o
		});
	};
	for (let e of ["raw_today", "raw_tomorrow"]) for (let n of j(t[e])) r(n?.start, n?.end, n?.value);
	if (!n.length) for (let e of [
		"prices_today",
		"prices_tomorrow",
		"prices"
	]) for (let n of j(t[e])) r(n?.time ?? n?.from ?? n?.start ?? n?.startsAt, n?.till ?? n?.end, n?.price ?? n?.value ?? n?.total);
	if (!n.length) for (let e of [
		"today_prices",
		"tomorrow_prices",
		"today",
		"tomorrow"
	]) for (let n of j(t[e])) n && typeof n == "object" && r(n.time ?? n.from ?? n.start ?? n.startsAt ?? n.datetime, n.till ?? n.end, n.price ?? n.value ?? n.total);
	if (!n.length) for (let e of j(t.forecast)) e && typeof e == "object" && r(e.datetime ?? e.start, e.end, e.electricity_price ?? e.price, e.electricity_price !== void 0 && Math.abs(Number(e.electricity_price)) > 1e3 ? 1e-7 : 1);
	n.sort((e, t) => e.start - t.start);
	for (let e = 0; e < n.length; e++) Number.isFinite(n[e].end) || (n[e].end = n[e + 1]?.start ?? n[e].start + 36e5);
	return n.filter((e, t) => t === 0 || e.start !== n[t - 1].start);
}
function fe(e, t, n = Date.now()) {
	let r = e.filter((e) => e.end > n);
	if (!r.length) return;
	let i;
	for (let e = 0; e < r.length; e++) {
		let n = e, a = 0, o = 0;
		for (; n < r.length && r[n].start < r[e].start + t * 36e5;) {
			let e = r[n].end - r[n].start;
			a += r[n].price * e, o += e, n++;
		}
		if (o < t * 36e5 * .99) break;
		let s = a / o;
		(!i || s < i.price) && (i = {
			start: r[e].start,
			end: r[e].start + t * 36e5,
			price: s
		});
	}
	return i;
}
var B = (e) => typeof e == "number" ? e : Date.parse(e);
function V(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) for (let t of e[r] || []) t.change != null && n.set(B(t.start), (n.get(B(t.start)) || 0) + t.change);
	return n;
}
var H = (e, t, n = -Infinity, r = Infinity) => {
	let i = 0, a = !1;
	for (let [o, s] of V(e, t)) o >= n && o < r && (i += s, a = !0);
	return a ? i : void 0;
};
function pe(e, t, n = [], r = []) {
	let i = V(e, t), a = V(e, n), o = V(e, r), s = [];
	for (let [e, t] of i) {
		let n = new Date(e).getHours();
		n >= 1 && n < 5 && s.push(t + (a.get(e) || 0) - (o.get(e) || 0));
	}
	if (!(s.length < 3)) return s.sort((e, t) => e - t), Math.max(0, s[Math.min(1, s.length - 1)] * 1e3);
}
function me(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = (e) => {
		let t = n?.entities?.[e];
		return t?.area_id || (t?.device_id ? n?.devices?.[t.device_id]?.area_id : void 0) || void 0;
	}, o = /* @__PURE__ */ new Map();
	for (let e of Object.keys(t)) {
		let i = t[e], s = n?.entities?.[e];
		if (!F(i) || r.includes(e) || s?.hidden || s?.entity_category) continue;
		let c = a(e), l = P(i);
		!c || l === void 0 || l <= 0 || o.set(c, (o.get(c) || 0) + l);
	}
	for (let t of e) t.area && o.has(t.area) && i.set(t.id, o.get(t.area));
	return i;
}
function he(e, t, n, r, i = 6) {
	let a = (e, r) => {
		let i = n?.devices?.[n?.entities?.[e]?.device_id || ""];
		return r || i?.name_by_user || i?.name || String(t[e]?.attributes.friendly_name || e);
	}, o = e.devices.filter((e) => e.rate).map((e) => ({
		entity: e.rate,
		name: a(e.rate, e.name),
		watts: P(t[e.rate]) ?? 0
	}));
	o.length || (o = Object.keys(t).filter((e) => F(t[e]) && !r.includes(e) && !n?.entities?.[e]?.hidden && !n?.entities?.[e]?.entity_category).map((e) => ({
		entity: e,
		name: a(e),
		watts: P(t[e]) ?? 0
	})));
	let s = /* @__PURE__ */ new Set();
	return o.filter((e) => e.watts > .5).sort((e, t) => t.watts - e.watts).filter((e) => {
		let t = n?.entities?.[e.entity]?.device_id || e.entity;
		return !s.has(t) && (s.add(t), !0);
	}).slice(0, i);
}
function U(e, t = /* @__PURE__ */ new Date()) {
	let n = new Date(t.getFullYear(), t.getMonth(), t.getDate());
	e === "week" && n.setDate(n.getDate() - (n.getDay() + 6) % 7), e === "month" && n.setDate(1), e === "year" && (n.setMonth(0), n.setDate(1));
	let r = new Date(n), i = e === "day" ? "hour" : e === "year" ? "month" : "day";
	e === "day" ? r.setDate(r.getDate() + 1) : e === "week" ? r.setDate(r.getDate() + 7) : e === "month" ? r.setMonth(r.getMonth() + 1) : r.setFullYear(r.getFullYear() + 1);
	let a = [];
	for (let e = new Date(n); e < r;) a.push(new Date(e)), i === "hour" ? e.setHours(e.getHours() + 1) : i === "day" ? e.setDate(e.getDate() + 1) : e.setMonth(e.getMonth() + 1);
	return {
		start: n,
		end: r,
		step: i,
		slots: a
	};
}
// src/energy-page.ts
var W = "sensor.family_home_gas_heating", G = "sensor.family_home_gas_hot_water", K = (e = /* @__PURE__ */ new Date()) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), q = class extends w {
	constructor(...e) {
		super(...e), this.language = "en", this.hours = {}, this.days = {}, this.months = {}, this.history = {}, this.period = "week", this.failed = !1, this.timer = 0, this.loading = !1;
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	n(e, t = 0) {
		return e.toLocaleString(this.language, {
			minimumFractionDigits: t,
			maximumFractionDigits: t
		});
	}
	money(e) {
		return e.toLocaleString(this.language, {
			style: "currency",
			currency: "EUR",
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		});
	}
	time(e) {
		return new Date(e).toLocaleTimeString(this.language, {
			hour: "2-digit",
			minute: "2-digit",
			...this.hass?.locale?.time_format === "12" ? { hour12: !0 } : { hourCycle: "h23" }
		});
	}
	get meters() {
		return de(this.prefs, this.info);
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => void this.loadStats(), 3e5);
	}
	disconnectedCallback() {
		clearInterval(this.timer), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("hass") && this.hass && this.prefs === void 0 && !this.loading && this.load();
	}
	async load() {
		this.loading = !0;
		try {
			let [e, t] = await Promise.all([this.hass.callWS({ type: "energy/get_prefs" }).catch(() => null), this.hass.callWS({ type: "energy/info" }).catch(() => null)]);
			this.prefs = e, this.info = t, await this.loadStats();
		} finally {
			this.loading = !1;
		}
	}
	async stats(e, t, n, r) {
		let i = [...new Set(r.filter(Boolean))];
		return !i.length || !this.hass ? {} : this.hass.callWS({
			type: "recorder/statistics_during_period",
			start_time: e.toISOString(),
			end_time: t.toISOString(),
			statistic_ids: i,
			period: n,
			types: ["change"]
		});
	}
	async loadStats() {
		if (!this.hass || !this.prefs) return;
		let e = this.meters, t = [
			...e.gridIn,
			...e.gridOut,
			...e.solar,
			...e.gas,
			...e.costIn,
			...e.gasCost,
			...e.batteryIn,
			...e.batteryOut
		], n = /* @__PURE__ */ new Date(), r = K(n);
		r.setDate(r.getDate() - 7);
		let i = new Date(n.getFullYear(), n.getMonth(), 1), a = new Date(n.getFullYear(), 0, 1), o = new Date(n.getTime() + 36e5);
		try {
			[this.hours, this.days, this.months] = await Promise.all([
				this.stats(r, o, "hour", t),
				this.stats(i, o, "day", t),
				this.stats(a, o, "month", [
					...e.gas,
					W,
					G
				])
			]), await this.loadHistory(), this.failed = !1;
		} catch {
			this.failed = !0;
		}
	}
	async loadHistory() {
		let e = this.meters, t = U(this.period);
		this.history = await this.stats(t.start, t.end, t.step, [
			...e.gridIn,
			...e.gridOut,
			...e.solar,
			...e.gas,
			...e.costIn,
			...e.gasCost
		]);
	}
	async choose(e) {
		this.period = e;
		try {
			await this.loadHistory();
		} catch {
			this.failed = !0;
		}
	}
	used(e, t, n) {
		let r = this.meters, i = (r) => H(e, r, t, n) ?? 0;
		return H(e, r.gridIn, t, n) === void 0 ? void 0 : i(r.gridIn) + i(r.solar) - i(r.gridOut) + i(r.batteryOut) - i(r.batteryIn);
	}
	cost(e, t, n, r, i, a, o = []) {
		if (t.length) return H(e, t, i, a);
		if (typeof r == "number") return n === void 0 ? void 0 : n * r;
		let s = r ? z(this.hass.states[r]) : [];
		if (!s.length || !o.length) return;
		let c = 0;
		for (let [t, n] of V(e, o)) {
			if (i !== void 0 && t < i || a !== void 0 && t >= a) continue;
			let e = s.find((e) => e.start <= t && e.end > t);
			if (!e) return;
			c += n * e.price;
		}
		return c;
	}
	averagePrice() {
		let e = this.meters.price;
		if (typeof e == "number") return e;
		let t = e ? z(this.hass.states[e]) : [];
		return t.length ? t.reduce((e, t) => e + t.price, 0) / t.length : R(e, this.hass.states);
	}
	render() {
		if (!this.hass) return s;
		let e = u`<h1><span class="title"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>${this.s("Energy", "Energie")}</h1>`;
		if (this.prefs === void 0) return u`${e}<p class="muted">${this.s("Loading…", "Laden…")}</p>`;
		let t = this.meters;
		return !t.gridIn.length && !t.gas.length && !t.solar.length ? u`${e}<section class="card lone"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("Set up the Energy dashboard first", "Stel eerst het Energie-dashboard in")}</h3><p>${this.s("This page uses the meters of the Energy dashboard of Home Assistant: the grid (your smart meter), solar panels, gas and devices. Nothing needs to be set up twice.", "Deze pagina gebruikt de meters van het Energie-dashboard van Home Assistant: het net (je slimme meter), zonnepanelen, gas en apparaten. Je hoeft niets dubbel in te stellen.")}</p><a class="button primary" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>` : u`${e}${this.failed ? u`<p class="problem" role="alert">${this.s("The history could not be read. It tries again in a few minutes.", "De geschiedenis kon niet worden gelezen. Over een paar minuten opnieuw.")}</p>` : s}
      <div class="grid">
        <div class="wide2">${this.now()}</div>${this.today()}
        ${this.priceCard() ?? s}${this.users()}
        ${this.rooms()}${this.gasCard()}${this.always()}
        <div class="wide3">${this.back()}</div>
      </div>`;
	}
	now() {
		let e = this.meters, t = this.hass.states, n = L(e, t, this.hass), r = R(e.price, t), i = (e) => e === void 0 ? "—" : Math.abs(e) >= 1e3 ? `${this.n(e / 1e3, 2)} kW` : `${this.n(e)} W`, a = H(this.hours, e.gas, K().getTime()), o = (e, t, n, r, i, a = !1) => u`<div class=${`node ${a ? "off" : ""}`} style=${`--c:${t}`}><span class="ring"><ha-icon icon=${e}></ha-icon></span><b>${r}</b><small>${n}<br>${i}</small></div>`, c = (e, t, n, r = !1) => u`<div class=${`wire ${n ? "on" : ""} ${r ? "back" : ""}`} style=${`--c:${e}`}><small>${t}</small><i></i></div>`, l = n.grid !== void 0 && n.grid < 0;
		return u`<section class="card now"><div class="head"><div><small class="eyebrow">${this.s("NOW IN THE HOUSE", "NU IN HUIS")}</small><div class="big">${n.home === void 0 ? "—" : u`${this.n(n.home)} <span>W</span>`}</div></div>
      ${r !== void 0 && n.grid !== void 0 ? u`<p class="muted right"><b>${this.money(Math.max(0, n.grid) / 1e3 * r)}</b> ${this.s("per hour now", "per uur nu")}<br>${this.s("electricity", "stroom")} ${this.money(r)} ${this.s("per kWh", "per kWh")}</p>` : s}</div>
      <div class="flow">
        ${n.solar === void 0 ? s : u`${o("mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), i(n.solar), this.s("now", "nu"))}${c("var(--amber)", "", (n.solar ?? 0) > 5)}`}
        ${o("mdi:transmission-tower", "var(--blue)", this.s("Grid", "Stroomnet"), i(n.grid === void 0 ? void 0 : Math.abs(n.grid)), l ? this.s("going back", "teruglevering") : this.s("taken", "afname"))}
        ${c("var(--blue)", l ? "←" : "→", Math.abs(n.grid ?? 0) > 5, l)}
        ${o("mdi:home", "var(--green)", this.s("House", "Huis"), i(n.home), this.s("uses", "verbruik"))}
        ${n.battery === void 0 ? s : u`${c("var(--violet)", "", Math.abs(n.battery) > 5, n.battery < 0)}${o("mdi:home-battery", "var(--violet)", this.s("Battery", "Thuisbatterij"), i(Math.abs(n.battery)), n.battery < 0 ? this.s("charging", "laden") : this.s("supplying", "leveren"))}`}
        ${e.gas.length ? u`${c("var(--gas)", "", !1)}${o("mdi:fire", "var(--gas)", this.s("Gas", "Gas"), a === void 0 ? "—" : `${this.n(a, 2)} m³`, this.s("today", "vandaag"))}` : s}
      </div>
      ${I(e, t, this.hass).grid ? s : u`<p class="muted small">${this.s("No power sensor of the grid found. Add one in the Energy settings for the live use.", "Geen vermogenssensor van het net gevonden. Voeg er een toe in de Energie-instellingen voor het verbruik van nu.")}</p>`}</section>`;
	}
	today() {
		let e = this.meters, t = K().getTime(), n = (/* @__PURE__ */ new Date()).getHours(), r = this.used(this.hours, t), i = H(this.hours, e.gas, t), a = (e) => {
			let r = [];
			for (let i = 1; i <= 7; i++) {
				let a = new Date(t);
				a.setDate(a.getDate() - i);
				let o = new Date(a);
				o.setHours(n + 1);
				let s = e(a.getTime(), o.getTime());
				s !== void 0 && r.push(s);
			}
			return r.length ? r.reduce((e, t) => e + t, 0) / r.length : void 0;
		}, o = a((e, t) => this.used(this.hours, e, t)), c = a((t, n) => H(this.hours, e.gas, t, n)), l = this.cost(this.hours, e.costIn, r, e.price, t, void 0, e.gridIn), d = this.cost(this.hours, e.gasCost, i, e.gasPrice, t), f = (e, t) => {
			if (e === void 0 || !t) return s;
			let n = Math.round((e / t - 1) * 100);
			return Math.abs(n) < 3 ? u`<small class="same">${this.s("as usual", "zoals gewoonlijk")}</small>` : u`<small class=${n < 0 ? "less" : "more"}>${n < 0 ? this.s(`${-n}% less than usual`, `${-n}% minder dan gewoonlijk`) : this.s(`${n}% more than usual`, `${n}% meer dan gewoonlijk`)}</small>`;
		}, p = (e, t, n, r, i, a, o) => u`<div class="tile"><span class="label"><ha-icon icon=${e} style=${`color:${t}`}></ha-icon>${n}</span><b class="value">${r === void 0 ? "—" : this.n(r, i === "m³" ? 2 : 1)} <span>${i}</span></b>${a === void 0 ? s : u`<small class="muted">${this.money(a)}</small>`}${f(r, o)}</div>`, m = /* @__PURE__ */ new Date();
		m.setDate(1), m.setHours(0, 0, 0, 0);
		let h = this.cost(this.days, e.costIn, this.used(this.days, m.getTime()), e.price, m.getTime()), g = this.cost(this.days, e.gasCost, H(this.days, e.gas, m.getTime()), e.gasPrice, m.getTime()), _ = (e, t) => e === void 0 && t === void 0 ? void 0 : (e ?? 0) + (t ?? 0), v = /* @__PURE__ */ new Date(), y = new Date(v.getFullYear(), v.getMonth() + 1, 0).getDate(), b = (v.getDate() - 1 + (v.getHours() + 1) / 24) / y, x = (!e.gridIn.length || l !== void 0) && (!e.gas.length || d !== void 0) ? _(l, d) : void 0, S = (!e.gridIn.length || h !== void 0) && (!e.gas.length || g !== void 0) ? _(h, g) : void 0;
		return u`<section class="card"><h3><ha-icon icon="mdi:calendar-today"></ha-icon>${this.s("Today", "Vandaag")}</h3>
      <div class="tiles">${e.gridIn.length ? p("mdi:lightning-bolt", "var(--blue)", this.s("Electricity", "Stroom"), r, "kWh", l, o) : s}${e.gas.length ? p("mdi:fire", "var(--gas)", "Gas", i, "m³", d, c) : s}</div>
      ${x === void 0 ? s : u`<p class="line"><span>${this.s("Today so far", "Vandaag tot nu")}</span><b class="sum">${this.money(x)}</b></p>`}
      ${S === void 0 ? x === void 0 ? u`<p class="muted small">${this.s("Add prices in the Energy settings to see the costs.", "Voeg prijzen toe in de Energie-instellingen om de kosten te zien.")}</p>` : s : u`<p class="line"><span>${this.s("This month", "Deze maand")}</span><b>${this.money(S)} <span class="muted">· ${this.s("expected", "verwacht")} ${this.money(S / Math.max(b, .03))}</span></b></p>`}</section>`;
	}
	priceCard() {
		let e = this.meters;
		if (typeof e.price != "string") return;
		let t = z(this.hass.states[e.price]);
		if (t.length < 12) return;
		let n = K().getTime(), r = n + 864e5, i = t.filter((e) => e.start >= n && e.start < r);
		if (!i.length) return;
		let a = Date.now(), o = Math.max(...i.map((e) => e.price)), c = Math.min(0, ...i.map((e) => e.price)), l = i.reduce((e, t) => e + t.price, 0) / i.length, d = fe(t, 3, a), f = [...i].sort((e, t) => t.price - e.price)[0], p = i.find((e) => e.start <= a && e.end > a), m = t.some((e) => e.start >= r), h = (e) => e === p ? "now" : d && e.start >= d.start && e.start < d.end ? "cheap" : e.price >= l * 1.25 ? "dear" : "";
		return u`<section class="card wide2"><h3><ha-icon icon="mdi:cash-clock"></ha-icon>${this.s("Electricity price today", "Stroomprijs vandaag")}<small class="muted">${m ? this.s("tomorrow is known", "morgen is bekend") : this.s("tomorrow follows in the afternoon", "morgen volgt in de middag")}</small></h3>
      <div class="bars prices" role="img" aria-label=${this.s(`Prices today from ${this.money(c)} to ${this.money(o)}`, `Prijzen vandaag van ${this.money(c)} tot ${this.money(o)}`)}>${i.map((e) => u`<span class=${`bar ${h(e)}`} style=${`height:${Math.max(4, (e.price - c) / (o - c || 1) * 100)}%`} title=${`${this.time(e.start)} ${this.money(e.price)}`}></span>`)}</div>
      <div class="axis">${[
			0,
			6,
			12,
			18
		].map((e) => u`<small>${e}:00</small>`)}</div>
      <div class="legend"><span><i class="cheap"></i>${this.s("cheapest 3 hours", "goedkoopste 3 uur")}</span><span><i class="dear"></i>${this.s("expensive", "duur")}</span><span><i class="now"></i>${this.s("now", "nu")}</span></div>
      <div class="stats">${[
			[this.s("Now", "Nu"), p ? this.money(p.price) : "—"],
			[this.s("Average today", "Gemiddeld vandaag"), this.money(l)],
			[this.s("Most expensive", "Duurst"), `${this.money(f.price)} · ${this.time(f.start)}`]
		].map(([e, t]) => u`<div><small>${e}</small><b>${t}</b></div>`)}</div>
      ${d ? u`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span><b>${this.s(`Cheapest: ${this.time(d.start)}–${this.time(d.end)}`, `Goedkoopst: ${this.time(d.start)}–${this.time(d.end)}`)}</b> (${this.money(d.price)} ${this.s("on average", "gemiddeld")}). ${this.s("A good time for the washing machine, dryer or dishwasher.", "Een goed moment voor de wasmachine, droger of vaatwasser.")}</span></p>` : s}</section>`;
	}
	skip() {
		let e = this.meters, t = I(e, this.hass.states, this.hass);
		return [
			t.grid,
			t.gridOut,
			...e.power.solar,
			e.power.battery
		].filter((e) => !!e);
	}
	users() {
		let e = this.meters, t = this.hass.states, n = he(e, t, this.hass, this.skip()), r = L(e, t, this.hass).home, i = Math.max(1, ...n.map((e) => e.watts)), a = r === void 0 ? void 0 : Math.max(0, r - n.reduce((e, t) => e + t.watts, 0));
		return u`<section class="card"><h3><ha-icon icon="mdi:power-plug-outline"></ha-icon>${this.s("Using the most now", "Nu het meest")}${r === void 0 ? s : u`<small class="muted">${this.s("of", "van")} ${this.n(r)} W</small>`}</h3>
      ${n.length ? u`<ul class="users">${n.map((e) => u`<li><button class="plain" @click=${() => this.more(e.entity)}><span class="name"><b>${e.name}</b><b>${this.n(e.watts)} W</b></span><span class="meter"><i style=${`width:${Math.max(3, e.watts / i * 100)}%`}></i></span></button></li>`)}</ul>
        ${a === void 0 ? s : u`<p class="line small"><span class="muted">${this.s("Other and not measured", "Overig en niet gemeten")}</span><b>${this.n(a)} W</b></p>`}` : u`<p class="muted">${this.s("No devices with a power sensor yet. Smart plugs that measure power show up here, or add devices in the Energy settings.", "Nog geen apparaten met een vermogenssensor. Slimme stekkers die stroom meten komen hier vanzelf, of voeg apparaten toe in de Energie-instellingen.")}</p>`}</section>`;
	}
	more(e) {
		this.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}));
	}
	rooms() {
		let e = this.house?.floors[0];
		if (!e?.rooms.length) return s;
		let t = me(e.rooms, this.hass.states, this.hass, this.skip()), n = e.rooms.filter((e) => !e.outdoor), [r, i, o, c] = d({ rooms: n.length ? n : e.rooms }), l = .2, f = (e) => e === void 0 ? 0 : e < 100 ? 1 : e < 500 ? 2 : 3, p = e.rooms.some((e) => e.area);
		return u`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Per room", "Per kamer")}<small class="muted">${this.s("now", "nu")}</small></h3>
      <svg class="plan" viewBox=${`${r - l} ${i - l} ${o - r + l * 2} ${c - i + l * 2}`} role="img" aria-label=${this.s("Power per room", "Vermogen per kamer")}>
        ${n.map((e) => {
			let n = t.get(e.id), r = e.points.reduce((t, n) => [t[0] + n[0] / e.points.length, t[1] + n[1] / e.points.length], [0, 0]);
			return a`<g><polygon class=${`level-${f(n)}`} points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>${n === void 0 ? s : a`<text x=${r[0]} y=${r[1]} text-anchor="middle" dominant-baseline="middle">${this.n(n)} W</text>`}</g>`;
		})}
      </svg>
      <div class="legend"><span><i class="level-1"></i>${this.s("little", "weinig")}</span><span><i class="level-2"></i>${this.s("some", "gemiddeld")}</span><span><i class="level-3"></i>${this.s("a lot", "veel")}</span></div>
      ${p ? s : u`<p class="muted small">${this.s("Link the rooms to areas of Home Assistant in Build house to see this.", "Koppel de kamers aan ruimtes van Home Assistant in Huis bouwen om dit te zien.")}</p>`}</section>`;
	}
	gasCard() {
		let e = this.meters;
		if (!e.gas.length) return s;
		let t = this.hass.states, n = [W, G].every((e) => t[e] && t[e].state !== "unavailable"), r = (/* @__PURE__ */ new Date()).getFullYear(), i = Array.from({ length: 12 }, (e, t) => new Date(r, t, 1).getTime()), a = V(this.months, [W]), o = V(this.months, [G]), c = V(this.months, e.gas), l = Math.max(.1, ...i.map((e) => n ? (a.get(e) || 0) + (o.get(e) || 0) : c.get(e) || 0)), d = (e) => [...e.values()].reduce((e, t) => e + t, 0), f = (e) => new Date(e).toLocaleDateString(this.language, { month: "short" }).replace(".", "");
		return u`<section class="card"><h3><ha-icon icon="mdi:fire"></ha-icon>${this.s("Gas this year", "Gas dit jaar")}<small class="muted">${this.n(d(c), 0)} m³</small></h3>
      <div class="bars months">${i.map((e) => u`<div class="col"><div class="stack">${n ? u`<span class="heat" style=${`height:${(a.get(e) || 0) / l * 100}%`}></span><span class="hot" style=${`height:${(o.get(e) || 0) / l * 100}%`}></span>` : u`<span class="heat" style=${`height:${(c.get(e) || 0) / l * 100}%`}></span>`}</div><small>${f(e)}</small></div>`)}</div>
      ${n ? u`<div class="legend"><span><i class="heat"></i>${this.s("Heating", "Verwarming")} <b>${this.n(d(a), 1)} m³</b></span><span><i class="hot"></i>${this.s("Hot water", "Warm water")} <b>${this.n(d(o), 1)} m³</b></span></div><p class="muted small">${this.s("Counted since the split was switched on at the boiler.", "Geteld sinds het verdelen bij de cv-ketel aan staat.")}</p>` : u`<p class="muted small">${this.s("Split it into heating and hot water: Build house, the central heating boiler, Gas.", "Verdelen in verwarming en warm water: Huis bouwen, de cv-ketel, Gas.")}</p>`}</section>`;
	}
	always() {
		let e = this.meters;
		if (!e.gridIn.length) return s;
		let t = pe(this.hours, e.gridIn, e.solar, e.gridOut), n = K();
		n.setDate(n.getDate() - 7);
		let r = this.used(this.hours, n.getTime()), i = e.costIn.length ? this.cost(this.hours, e.costIn, r, e.price, n.getTime()) : void 0, a = r && i !== void 0 ? i / r : this.averagePrice();
		return u`<section class="card"><h3><ha-icon icon="mdi:power-sleep"></ha-icon>${this.s("Always on", "Sluipverbruik")}<small class="muted">${this.s("at night", "'s nachts")}</small></h3>
      ${t === void 0 ? u`<p class="muted">${this.s("Known after a few nights.", "Bekend na een paar nachten.")}</p>` : u`<p class="big">${this.n(t)} <span>W</span></p>
        <p class="muted">≈ ${this.n(t * 8.76)} kWh ${this.s("a year", "per jaar")}${a === void 0 ? s : u` · <b>${this.money(t * 8.76 * a)}</b>`}</p>
        ${a === void 0 ? s : u`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span>${this.s(`Every 10 W less saves about ${this.money(87.6 * a)} a year.`, `Elke 10 W minder scheelt ongeveer ${this.money(87.6 * a)} per jaar.`)}</span></p>`}`}</section>`;
	}
	back() {
		let e = this.meters, t = U(this.period), n = /* @__PURE__ */ new Map(), r = (e, t) => {
			for (let [r, i] of V(this.history, e)) n.set(r, (n.get(r) || 0) + i * t);
		};
		r(e.gridIn, 1), r(e.solar, 1), r(e.gridOut, -1);
		let i = V(this.history, e.gas), a = e.costIn.length || e.gasCost.length ? V(this.history, [...e.costIn, ...e.gasCost]) : void 0, o = Math.max(.01, ...t.slots.map((e) => n.get(e.getTime()) || 0)), c = Math.max(.01, ...t.slots.map((e) => i.get(e.getTime()) || 0)), l = (e, n) => t.step === "hour" ? n % 3 ? "" : `${e.getHours()}` : t.step === "month" ? e.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? e.toLocaleDateString(this.language, { weekday: "short" }) : (n + 1) % 5 ? "" : `${e.getDate()}`, d = (e) => [...e.values()].reduce((e, t) => e + t, 0), f = [
			["day", this.s("Day", "Dag")],
			["week", this.s("Week", "Week")],
			["month", this.s("Month", "Maand")],
			["year", this.s("Year", "Jaar")]
		];
		return u`<section class="card"><h3><ha-icon icon="mdi:chart-bar"></ha-icon>${this.s("Looking back", "Terugkijken")}<span class="tabs" role="group" aria-label=${this.s("Period", "Periode")}>${f.map(([e, t]) => u`<button class=${this.period === e ? "active" : ""} aria-pressed=${this.period === e} @click=${() => void this.choose(e)}>${t}</button>`)}</span></h3>
      <div class="bars history">${t.slots.map((t, r) => u`<div class="col" title=${`${n.get(t.getTime()) === void 0 ? "" : `${this.n(n.get(t.getTime()), 1)} kWh`}${i.get(t.getTime()) === void 0 ? "" : ` · ${this.n(i.get(t.getTime()), 2)} m³`}`}><div class="pair">${e.gridIn.length ? u`<span class="el" style=${`height:${Math.max(0, n.get(t.getTime()) || 0) / o * 100}%`}></span>` : s}${e.gas.length ? u`<span class="gas" style=${`height:${(i.get(t.getTime()) || 0) / c * 100}%`}></span>` : s}</div><small>${l(t, r)}</small></div>`)}</div>
      <div class="legend">${e.gridIn.length ? u`<span><i class="el"></i>${this.s("Electricity", "Stroom")} <b>${this.n(d(n), 1)} kWh</b></span>` : s}${e.gas.length ? u`<span><i class="gas"></i>Gas <b>${this.n(d(i), 1)} m³</b></span>` : s}${a ? u`<span class="push">${this.s("Costs", "Kosten")} <b>${this.money(d(a))}</b></span>` : s}</div></section>`;
	}
	static {
		this.styles = [E, o`
    :host { --gas:#f59e4b; }
    h1 { display:flex; align-items:center; gap:10px; margin:0 0 16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--amber); background:color-mix(in srgb,var(--amber) 18%,transparent); }
    .grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; align-items:stretch; } .wide2 { grid-column:span 2; } .wide3 { grid-column:1/-1; } .grid>div { display:flex; } .grid>div>.card { flex:1; }
    .card { display:flex; flex-direction:column; gap:12px; min-width:0; padding:18px 20px; border:1px solid var(--line); border-radius:var(--radius,20px); background:var(--panel,var(--surface)); box-shadow:var(--shadow); box-sizing:border-box; }
    h3 { display:flex; align-items:center; gap:9px; margin:0; font-size:16px; } h3 ha-icon { color:var(--muted); } h3 small { margin-left:auto; font-weight:500; font-size:12.5px; }
    p { margin:0; } .muted { color:var(--muted); } .small { font-size:12.5px; } .problem { margin:0 0 12px; color:#e5484d; } .lone { max-width:640px; } .lone .button { align-self:flex-start; }
    .head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; } .eyebrow { color:var(--muted); font-weight:700; letter-spacing:.06em; font-size:12px; } .big { font-size:40px; font-weight:700; letter-spacing:-1.5px; line-height:1.1; } .big span { font-size:18px; color:var(--muted); font-weight:600; } .right { text-align:right; font-size:13px; line-height:1.5; }
    .flow { display:flex; align-items:flex-start; justify-content:space-around; gap:6px; padding-top:6px; } .node { display:flex; flex-direction:column; align-items:center; gap:4px; width:120px; text-align:center; } .node .ring { display:grid; place-items:center; width:62px; height:62px; border-radius:50%; color:var(--c); border:1px solid color-mix(in srgb,var(--c) 50%,transparent); background:color-mix(in srgb,var(--c) 14%,transparent); } .node ha-icon { --mdc-icon-size:28px; } .node b { font-size:19px; white-space:nowrap; } .node small { color:var(--muted); font-size:12.5px; line-height:1.3; }
    .wire { flex:1; display:flex; flex-direction:column; align-items:center; gap:5px; margin-top:16px; min-width:30px; } .wire small { color:var(--muted); font-size:12px; height:15px; } .wire i { width:100%; height:3px; border-radius:3px; background:var(--line); } .wire.on i { background:linear-gradient(90deg,color-mix(in srgb,var(--c) 20%,transparent),var(--c)); background-size:200% 100%; animation:run 1.6s linear infinite; } .wire.back.on i { animation-direction:reverse; }
    @keyframes run { from { background-position:100% 0; } to { background-position:-100% 0; } } @media (prefers-reduced-motion: reduce) { .wire.on i { animation:none; } }
    .tiles { display:flex; gap:10px; } .tile { flex:1; min-width:0; display:flex; flex-direction:column; gap:3px; padding:12px 14px; border-radius:16px; border:1px solid var(--line); background:var(--row,var(--soft)); } .label { display:flex; gap:7px; align-items:center; color:var(--muted); font-size:12.5px; font-weight:600; } .label ha-icon { --mdc-icon-size:16px; } .value { font-size:24px; letter-spacing:-.5px; } .value span { font-size:13px; color:var(--muted); } .less { color:var(--green); font-weight:600; } .more { color:#e0932f; font-weight:600; } .same { color:var(--muted); }
    .line { display:flex; justify-content:space-between; align-items:baseline; gap:10px; font-size:13.5px; } .sum { font-size:22px; }
    .bars { display:flex; align-items:flex-end; gap:3px; height:120px; } .bar { flex:1; border-radius:4px 4px 2px 2px; background:color-mix(in srgb,var(--muted) 45%,transparent); } .bar.cheap { background:var(--green); } .bar.dear { background:var(--pink); } .bar.now { background:var(--text); }
    .axis { display:flex; justify-content:space-between; margin-top:-6px; color:var(--muted); } .axis small { font-size:11px; }
    .legend { display:flex; flex-wrap:wrap; gap:6px 14px; font-size:12.5px; color:var(--muted); } .legend span { display:flex; align-items:center; gap:6px; } .legend b { color:var(--text); } .legend i { width:10px; height:10px; border-radius:3px; } .legend .push { margin-left:auto; }
    i.cheap { background:var(--green); } i.dear { background:var(--pink); } i.now { background:var(--text); } i.heat,.heat { background:var(--gas); } i.hot,.hot { background:var(--blue); } i.el,.el { background:var(--blue); } i.gas,.gas { background:var(--gas); }
    .stats { display:flex; gap:8px; } .stats div { flex:1; display:grid; padding:9px 12px; border-radius:14px; border:1px solid var(--line); background:var(--row,var(--soft)); } .stats small { color:var(--muted); font-size:12px; } .stats b { font-size:15px; }
    .tip { display:flex; gap:9px; align-items:flex-start; padding:10px 12px; border-radius:14px; background:color-mix(in srgb,var(--green) 13%,transparent); font-size:13px; } .tip ha-icon { flex:none; color:var(--green); --mdc-icon-size:18px; }
    .users { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .users button { display:grid; justify-items:stretch; justify-content:stretch; gap:5px; width:100%; min-height:48px; padding:6px 4px; text-align:left; border-color:transparent; background:transparent; } .users button:hover { background:var(--row,var(--soft)); } .name { display:flex; justify-content:space-between; gap:8px; font-size:13.5px; } .name b:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .meter { height:5px; border-radius:5px; background:var(--soft); } .meter i { display:block; height:100%; border-radius:5px; background:var(--gas); }
    .plan { width:100%; height:180px; } .plan polygon { stroke:var(--bg,#0a1020); stroke-width:.06; fill:color-mix(in srgb,var(--muted) 14%,transparent); } .plan .level-1 { fill:color-mix(in srgb,#f59e0b 25%,transparent); } .plan .level-2 { fill:color-mix(in srgb,#f59e0b 48%,transparent); } .plan .level-3 { fill:color-mix(in srgb,#f97316 78%,transparent); } .plan text { fill:var(--text); font-size:.32px; font-weight:700; }
    i.level-1 { background:color-mix(in srgb,#f59e0b 25%,transparent); } i.level-2 { background:color-mix(in srgb,#f59e0b 48%,transparent); } i.level-3 { background:color-mix(in srgb,#f97316 78%,transparent); }
    .col { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; align-items:center; gap:4px; } .col small { color:var(--muted); font-size:10.5px; height:13px; white-space:nowrap; } .stack { flex:1; width:100%; display:flex; flex-direction:column-reverse; gap:2px; } .stack span { border-radius:3px; } .pair { flex:1; width:100%; display:flex; align-items:flex-end; gap:2px; } .pair span { flex:1; border-radius:3px 3px 1px 1px; } .months { height:130px; } .history { height:150px; }
    .tabs { margin-left:auto; display:flex; gap:4px; padding:3px; border-radius:14px; background:var(--row,var(--soft)); } .tabs button { min-height:36px; padding:0 13px; border:0; background:transparent; color:var(--muted); font-weight:600; } .tabs button.active { background:var(--orange-soft); color:var(--orange); }
    @media (max-width: 1100px) { .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .wide2,.wide3 { grid-column:1/-1; } }
    @media (max-width: 700px) { .grid { grid-template-columns:minmax(0,1fr); } .wide2,.wide3 { grid-column:auto; } .flow { justify-content:space-between; } .node { width:auto; flex:1; } .node b { font-size:15px; } .node .ring { width:52px; height:52px; } .stats { flex-wrap:wrap; } .stats div { flex:1 1 40%; } h3 { flex-wrap:wrap; } .tabs { margin-left:0; } .big { font-size:34px; } }
  `];
	}
};
O([T({ attribute: !1 })], q.prototype, "hass", void 0), O([T({ attribute: !1 })], q.prototype, "house", void 0), O([T()], q.prototype, "language", void 0), O([l()], q.prototype, "prefs", void 0), O([l()], q.prototype, "info", void 0), O([l()], q.prototype, "hours", void 0), O([l()], q.prototype, "days", void 0), O([l()], q.prototype, "months", void 0), O([l()], q.prototype, "history", void 0), O([l()], q.prototype, "period", void 0), O([l()], q.prototype, "failed", void 0), q = O([t("family-home-energy")], q);
// src/family-bar.ts
var J = {
	info: "var(--blue,#60a5fa)",
	run: "var(--orange,#f0a15e)",
	done: "var(--green,#4ade80)",
	warn: "#e0932f",
	bad: "#e5484d"
}, ge = class extends w {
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
		let e = this.now.getHours(), t = e < 6 ? this.s("Good night", "Goedenacht") : e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), n = this.now.toLocaleTimeString(this.language, {
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		}), r = this.news.slice(0, 3), i = this.news.length - r.length;
		return u`<header class="bar">
      <div class="when"><div class="hello">${t}</div><div class="clock"><time datetime=${this.now.toISOString()}>${n}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
      <div class="news" role="list" aria-label=${this.newsTitle}>${r.map((e) => u`<button role="listitem" class="item" style=${`--tone:${J[e.tone]}`} ?disabled=${!e.path && !e.entity} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? u`<small>${e.detail}</small>` : s}</span></button>`)}${i > 0 ? u`<span class="more">+${i}</span>` : s}</div>
      <div class="chips">${this.chips.map((e) => u`<div class="holder"><button class=${`chip ${e.tone}`} style=${`--tone:${J[e.tone]}`} aria-expanded=${e.list?.length ? this.open === e.key : s} ?disabled=${!e.entity && !e.list?.length} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? u`<small>${e.detail}</small>` : s}</span></button>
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
function _e(e) {
	customElements.get(e) || customElements.define(e, class extends ge {});
}
// src/family-home-panel.ts
_e("family-home-bar");
var Y = "family-organizer", X = [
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
		id: "energy",
		icon: "mdi:lightning-bolt",
		en: "Energy",
		nl: "Energie"
	},
	{
		id: "settings",
		icon: "mdi:cog",
		en: "Settings",
		nl: "Instellingen"
	}
], Z = [{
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
function ve(e, t) {
	let n = [...e.filter((e) => e.path || X.some((t) => t.id === e.id))];
	return X.forEach((e, t) => {
		n.some((t) => t.id === e.id) || n.splice(t ? n.findIndex((e) => e.id === X[t - 1].id) + 1 : 0, 0, { id: e.id });
	}), n.map((e) => {
		let n = X.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function Q(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var $ = class extends w {
	constructor(...e) {
		super(...e), this.look = k(), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.alarm = {}, this.alarmTick = 0, this.onAlarm = ue(), this.link = new ee(() => this.alarmTick++), this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.saveHouse = async (e, t) => {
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
			this.look = k(this.defaults);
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
		this.stopLook?.(), this.link.stop(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, Z.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), super.disconnectedCallback();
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
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-DKeS8JhD.js") : import("./family-home-house-builder-Dc3Kk_W7.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return ve(this.menu, this.language.startsWith("nl"));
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
		this.admin = !1, this.draft = void 0, Z.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[Y];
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
		return this.hasFamily ? u`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => Q(`/${Y}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : s;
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
		return a && n === "mdi:shield-home-outline" && (n = h(a)), u`<button type="button" class=${`${i ? "active" : ""} ${a ? `alarm-${D(a)}` : ""}`} aria-current=${i ? "page" : s} title=${t} @click=${() => r ? Q(r) : void this.go(e)}><ha-icon icon=${n} aria-hidden="true"></ha-icon><span>${t}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? Z.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : s;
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
		return u`<family-home-bar class="top-bar" .hass=${t} .language=${this.language} ?twelve=${t.locale?.time_format === "12"} news-title="Family Organizer" .news=${this.hasFamily ? te(n, r, this.language, t.locale?.time_format === "12", `/${Y}`) : []} .chips=${c(n, t, r, o, a)}></family-home-bar>`;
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
			case "energy": return u`<family-home-energy .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-energy>`;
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
		return this.loaded ? ae(this.house) ? u`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? u`<button type="button" class="primary" @click=${() => {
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
			let c = X.find((e) => e.id === a.id), l = c ? t ? c.nl : c.en : this.s("Link", "Snelkoppeling");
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
			n.modes || delete n.modes, le(n), this.onAlarm = n;
		}, n = this.link.found === "yes" ? this.link.state : void 0, r = oe(n), i = this.s("When the alarm is on", "Als het alarm aan staat"), a = (n, r, i) => u`<button type="button" class=${e.action === n ? "active" : ""} aria-pressed=${e.action === n} @click=${() => t({ action: n })}><ha-icon icon=${r}></ha-icon>${i}</button>`, o = (t) => !e.modes || e.modes.includes(t);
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
          ${this.look.palette === "homeassistant" ? u`<p class="muted">${this.s("Light or dark follows your theme in Home Assistant.", "Licht of donker volgt je thema in Home Assistant.")}</p>` : this.choice(this.s("Light or dark", "Licht of donker"), "theme", i)}
          <h3>${e}</h3><div class="options palettes" role="group" aria-label=${e}>${n.map((e) => u`<button type="button" class=${this.look.palette === e.id ? "active" : ""} aria-pressed=${this.look.palette === e.id} @click=${() => p({ palette: e.id })}><span class="palette-colors" aria-hidden="true">${e.colors.map((e) => u`<i style=${`background:${e}`}></i>`)}</span>${this.s(e.en, e.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", se)}
        </section>
        <div class="column">${this.alarmChoice()}${this.isAdmin ? u`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? u`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : u`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : s}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? u`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => Q(`/${Y}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : u`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [ce, _];
	}
};
O([l()], $.prototype, "look", void 0), O([l()], $.prototype, "page", void 0), O([l()], $.prototype, "admin", void 0), O([l()], $.prototype, "house", void 0), O([l()], $.prototype, "edited", void 0), O([l()], $.prototype, "menu", void 0), O([l()], $.prototype, "draft", void 0), O([l()], $.prototype, "revision", void 0), O([l()], $.prototype, "loaded", void 0), O([l()], $.prototype, "ready", void 0), O([l()], $.prototype, "problem", void 0), O([l()], $.prototype, "alarm", void 0), O([l()], $.prototype, "alarmTick", void 0), O([l()], $.prototype, "onAlarm", void 0), O([l()], $.prototype, "now", void 0), $ = O([t("family-home-panel")], $);
export { $ as FamilyHomePanel, ve as menuEntries };
