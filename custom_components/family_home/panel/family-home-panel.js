import { Ct as e, O as t, Tt as n, W as r, _t as i, a, b as o, bt as s, c, ct as l, d as u, dt as d, et as f, f as p, ft as m, g as h, gt as g, ht as _, i as v, l as y, lt as b, mt as x, n as S, o as C, ot as w, pt as T, r as E, s as D, t as O, tt as k, u as A, ut as j, vt as M, wt as N, xt as P, yt as F } from "./family-home-decorate-IensERaL.js";
import { n as I, t as L } from "./family-home-lock-BUXW5vkh.js";
// src/alarm-page.ts
var R = class extends s {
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
			this.past = C(t[e]);
		} catch {
			this.past = [];
		}
	}
	act(e, t = !1) {
		u(this.link.state, e) && !this.used ? (this.link.clear(), this.code = "", this.asking = {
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
		let t = this.asking, n = this.link.state?.attributes.code_format === "text", r = this.link.refusal?.why === "code", i = t.action === "disarm" ? this.s("Code to switch off", "Code om uit te schakelen") : this.s("Code to switch on", "Code om in te schakelen"), a = (t) => e`<button @click=${() => {
			this.link.refusal = void 0, this.code += t;
		}}>${t}</button>`;
		return e`<div class=${`ask ${r ? "wrong" : ""}`}><p role=${r ? "alert" : P}>${r ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : i}</p>
      ${n ? e`<input class="code" type="password" autocomplete="off" aria-label=${i} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}} @keydown=${(e) => {
			e.key === "Enter" && this.enter();
		}}>` : e`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (t, n) => e`<i class=${n < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(a)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button>${a("0")}<button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
      <div class="row">${n ? e`<button class="primary" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : P}<button @click=${() => {
			this.asking = void 0, this.code = "", this.link.clear();
		}}>${this.s("Cancel", "Annuleren")}</button></div></div>`;
	}
	refused() {
		let t = this.link.refusal;
		if (!t || t.why === "code") return P;
		if (t.why === "open") {
			let n = this.hass.states, r = y.find((e) => e.id === t.mode), i = t.sensors.filter((e) => h(n, e));
			return e`<div class="refused" role="alert"><strong>${this.s("Not switched on", "Niet ingeschakeld")}</strong><p>${i.length === t.sensors.length ? this.s("These cannot be reached:", "Deze zijn niet bereikbaar:") : this.s("These are still open:", "Dit staat nog open:")}</p>
        <ul>${t.sensors.map((t) => {
				let r = ![
					"off",
					"closed",
					"locked"
				].includes(n[t]?.state || "");
				return e`<li class=${r ? "" : "closed"}><ha-icon icon=${r ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>${o(n, t)}</li>`;
			})}</ul>
        ${r ? e`<div class="row"><button class="primary" ?disabled=${this.link.busy} @click=${() => this.act(r.id)}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Try again", "Opnieuw proberen")}</button><button ?disabled=${this.link.busy} @click=${() => this.act(r.id, !0)}>${this.s("Switch on without these", "Inschakelen zonder deze")}</button></div><p class="muted small">${this.s("Without these: they are not guarded until the alarm has been off.", "Zonder deze: ze worden niet bewaakt tot het alarm weer uit is geweest.")}</p>` : P}</div>`;
		}
		let n = {
			busy: this.s("That is not possible right now. Switch the alarm off first.", "Dat kan nu niet. Schakel het alarm eerst uit."),
			silent: this.s("Alarmo does not answer. Look above whether the alarm is on before you leave.", "Alarmo geeft geen antwoord. Kijk hierboven of het alarm aan staat voordat je weggaat."),
			failed: this.s("No connection with Home Assistant. Nothing was changed.", "Geen verbinding met Home Assistant. Er is niets veranderd.")
		}[t.why];
		return e`<div class="refused" role="alert"><p>${n}</p></div>`;
	}
	status() {
		let t = this.link.state, n = D(t), r = this.hass.states, i = c(t?.state) || c(t?.attributes.arm_mode), s = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, l = n === "alarm" ? this.s("Alarm!", "Alarm!") : n === "off" ? this.s("Alarm is off", "Alarm staat uit") : n === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : t.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : t.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${i ? this.name(i) : ""}`, `Alarm staat aan: ${i ? this.name(i) : ""}`), u = Object.keys(t?.attributes.open_sensors || {}).map((e) => o(r, e)).join(", "), d = t?.last_changed, f = t?.attributes.changed_by, p = t?.attributes.bypassed_sensors || [], m = n === "alarm" || t?.state === "pending" ? u : t?.state === "arming" ? this.s(`${i ? this.name(i) : ""}: leave the house`, `${i ? this.name(i) : ""}: verlaat het huis`) : d && n !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(d))}${f ? ` (${f})` : ""}` : "", h = A(t), g = s !== void 0 && this.link.total ? s / this.link.total : 0;
		return e`<section class=${`card state ${n}`}><div class="now"><div class="shield">${s === void 0 ? e`<ha-icon icon=${a(t)}></ha-icon>` : e`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle><circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${g} 1`}></circle></svg><b role="timer">${s}</b>`}</div>
        <div role="status"><h2>${l}</h2>${m ? e`<p>${m}</p>` : P}</div></div>
      ${p.length && n !== "off" ? e`<p class="asleep"><ha-icon icon="mdi:shield-remove-outline"></ha-icon>${this.s("Not guarded:", "Niet bewaakt:")} ${p.map((e) => o(r, e)).join(", ")}</p>` : P}
      ${this.refused()}
      ${this.asking ? this.keypad() : n === "gone" ? P : e`
        ${n === "off" ? P : e`<button class="primary big off" ?disabled=${this.link.busy} @click=${() => this.act("disarm")}><ha-icon icon="mdi:shield-off-outline"></ha-icon>${t.state === "arming" ? this.s("Cancel", "Annuleren") : this.s("Switch off", "Uitschakelen")}</button>`}
        ${t.state === "arming" ? e`<button class="big" ?disabled=${this.link.busy} @click=${() => void this.link.now()}>${this.s("Switch on right away", "Nu meteen inschakelen")}</button>` : P}
        ${n === "off" ? e`<div class="modes">${h.map((t) => e`<button ?disabled=${this.link.busy} @click=${() => {
			this.used = "", this.act(t.id);
		}}><ha-icon icon=${t.icon}></ha-icon><span>${this.name(t)}</span></button>`)}</div>${h.length ? P : e`<p class="muted">${this.s("No way to switch on is set in Alarmo yet.", "In Alarmo is nog geen stand ingesteld.")}</p>`}` : P}`}</section>`;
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
	sensorRow(t) {
		let { icon: n, text: r } = this.kind(t), i = t.always ? this.s("Always", "Altijd") : t.modes.map((e) => c(e)).filter((e) => !!e).map((e) => this.name(e)).join(", ");
		return e`<li class=${t.gone ? "gone" : t.open ? "open" : ""}><ha-icon icon=${n}></ha-icon><span><b>${t.name}</b>${i ? e`<small class="muted">${i}</small>` : P}</span><em>${r}</em></li>`;
	}
	sensorCard() {
		let t = p(this.link.sensors, this.hass.states), n = t.filter((e) => e.gone || e.open), r = t.filter((e) => !n.includes(e)), i = t.filter((e) => e.open && !e.gone && e.type !== "motion").length;
		return e`<section class="card"><h3><ha-icon icon="mdi:window-closed-variant"></ha-icon>${this.s("Doors, windows and sensors", "Deuren, ramen en sensoren")}</h3>
      ${t.length ? e`<p class=${`sum ${i || n.some((e) => e.gone) ? "bad" : "good"}`}><ha-icon icon=${i || n.some((e) => e.gone) ? "mdi:alert-circle-outline" : "mdi:check-circle"}></ha-icon>${i ? this.s(`${i} open`, `${i} open`) : this.s("Everything is closed", "Alles is dicht")}${n.some((e) => e.gone) ? this.s(`, ${n.filter((e) => e.gone).length} cannot be reached`, `, ${n.filter((e) => e.gone).length} niet bereikbaar`) : ""}</p>
        ${n.length ? e`<ul class="sensors">${n.map((e) => this.sensorRow(e))}</ul>` : P}
        ${r.length ? e`<details><summary>${n.length ? this.s(`Show the other ${r.length}`, `Toon de andere ${r.length}`) : this.s(`Show all ${r.length}`, `Toon alle ${r.length}`)}</summary><ul class="sensors">${r.map((e) => this.sensorRow(e))}</ul></details>` : P}` : e`<p class="muted">${this.s("Alarmo guards nothing yet. Add the sensors of your doors and windows there.", "Alarmo bewaakt nog niets. Voeg daar de sensoren van je deuren en ramen toe.")}</p>${this.admin ? this.alarmoButton() : P}`}</section>`;
	}
	planCard() {
		let n = this.hass.states, r = this.link.sensors, i = (e) => h(n, e) ? "gone" : [
			"on",
			"open",
			"unlocked"
		].includes(n[e]?.state || "") ? "open" : "shut", a = (this.house?.floors || []).map((e) => {
			let t = w(e);
			return {
				floor: e,
				runs: t,
				openings: f(e, t).filter((e) => e.opening.entity),
				items: e.items.filter((e) => e.entity && r[e.entity])
			};
		}).filter(({ openings: e, items: t }) => e.length || t.length);
		return a.length ? e`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><div class="plans">${a.map(({ floor: r, runs: a, openings: s, items: c }) => {
			let l = r.rooms.filter((e) => !e.outdoor), [u, d, f, p] = t({ rooms: l });
			return e`<figure><svg viewBox=${`${u - .7} ${d - .7} ${f - u + 1.4} ${p - d + 1.4}`} role="img" aria-label=${r.name}>
      ${l.map((e) => N`<polygon points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>`)}${a.map((e) => N`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12}></line>`)}
      ${s.map(({ opening: e, x: t, y: r, run: a, from: s, to: c }) => {
				let l = Math.max((c - s) / 2, .3), u = i(e.entity);
				return N`<g class=${u}>${u === "open" ? N`<circle cx=${t} cy=${r} r="0.62"></circle>` : P}<line x1=${t - a.dir[0] * l} y1=${r - a.dir[1] * l} x2=${t + a.dir[0] * l} y2=${r + a.dir[1] * l}><title>${o(n, e.entity)}</title></line></g>`;
			})}
      ${c.map((e) => N`<g class=${i(e.entity)}><circle class="dot" cx=${e.x} cy=${e.y} r="0.2"><title>${o(n, e.entity)}</title></circle></g>`)}</svg><figcaption>${r.name}</figcaption></figure>`;
		})}</div>
      <p class="muted small legend"><i class="open"></i>${this.s("Open", "Open")}<i class="shut"></i>${this.s("Closed", "Dicht")}<i class="gone"></i>${this.s("Cannot be reached", "Niet bereikbaar")}</p></section>` : this.house && this.admin ? e`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><p class="muted">${this.s("Link the doors and windows to their sensors in Build house. Then you see here which one is open.", "Koppel in Huis bouwen de deuren en ramen aan hun sensor. Dan zie je hier welke open staat.")}</p></section>` : P;
	}
	get cameras() {
		return this.settings.cameras || [...new Set((this.house?.floors || []).flatMap((e) => e.items).map((e) => e.entity || "").filter((e) => e.startsWith("camera.")))];
	}
	cameraCard() {
		let t = this.hass.states, n = Object.keys(t).filter((e) => e.startsWith("camera.")).sort((e, n) => o(t, e).localeCompare(o(t, n))), r = this.cameras.filter((e) => t[e]), i = this.admin && n.length;
		return !r.length && !i ? P : e`<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Cameras", "Camera's")}${i && !this.chosen ? e`<button class="round plain" title=${this.s("Choose cameras", "Camera's kiezen")} aria-label=${this.s("Choose cameras", "Camera's kiezen")} @click=${() => this.chosen = [...r]}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : P}</h3>
      ${this.chosen ? e`<div class="choice">${n.map((n) => e`<label class="tick"><input type="checkbox" .checked=${this.chosen.includes(n)} @change=${(e) => this.chosen = e.target.checked ? [...this.chosen, n] : this.chosen.filter((e) => e !== n)}><span>${o(t, n)}<small class="muted">${n}</small></span></label>`)}</div><div class="row"><button class="primary" @click=${async () => {
			await this.save({
				...this.settings,
				cameras: this.chosen
			}) ? (this.chosen = void 0, this.notice = "") : this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
		}}>${this.s("Save", "Opslaan")}</button><button @click=${() => this.chosen = void 0}>${this.s("Cancel", "Annuleren")}</button></div>${this.notice ? e`<p role="alert">${this.notice}</p>` : P}` : r.length ? e`<div class="cameras">${r.map((n) => {
			let r = t[n].attributes.entity_picture, i = h(t, n);
			return e`<button class="camera" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
				bubbles: !0,
				composed: !0,
				detail: { entityId: n }
			}))}>${r && !i ? e`<img src=${`${r}${r.includes("?") ? "&" : "?"}t=${Math.floor(this.now / 1e4)}`} alt=${o(t, n)}>` : e`<ha-icon icon="mdi:cctv-off"></ha-icon>`}<span>${o(t, n)}</span></button>`;
		})}</div>` : e`<p class="muted">${this.s("No cameras chosen yet.", "Nog geen camera's gekozen.")}</p>`}</section>`;
	}
	pastCard() {
		if (!this.past?.length) return P;
		let t = this.hass.states;
		return e`<section class="card"><h3><ha-icon icon="mdi:history"></ha-icon>${this.s("What happened", "Wat is er gebeurd")}</h3><ul class="past">${this.past.slice(0, 12).map(({ at: n, state: r, by: i, sensors: a }) => {
			let s = c(r), l = a.map((e) => o(t, e)).join(", ");
			return e`<li class=${r === "triggered" ? "alarm" : ""}><ha-icon icon=${r === "triggered" ? "mdi:alarm-light" : r === "disarmed" ? "mdi:shield-off-outline" : r === "pending" ? "mdi:door-open" : s?.icon || "mdi:shield-lock"}></ha-icon><span>${r === "triggered" ? this.s("Alarm", "Alarm") : r === "disarmed" ? this.s("Switched off", "Uitgeschakeld") : r === "pending" ? this.s("Someone came in", "Iemand kwam binnen") : `${this.s("Switched on", "Ingeschakeld")}: ${s ? this.name(s) : ""}`}${l && (r === "triggered" || r === "pending") ? `: ${l}` : ""}${i ? ` (${i})` : ""}</span><time>${this.time(n)}</time></li>`;
		})}</ul></section>`;
	}
	alarmoButton() {
		return e`<button class="primary" @click=${() => {
			history.pushState(null, "", "/alarmo"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
		}}><ha-icon icon="mdi:cog-outline"></ha-icon>${this.s("Open the settings of Alarmo", "Instellingen van Alarmo openen")}</button>`;
	}
	missing() {
		return this.link.found === "searching" ? e`<div class="middle"><p class="muted" role="status">${this.s("Looking for the alarm…", "Alarm zoeken…")}</p></div>` : this.link.found === "wait" ? e`<section class="card lone"><h2>${this.s("The alarm is not ready yet", "Het alarm is nog niet klaar")}</h2><p class="muted">${this.s("Home Assistant or Alarmo may still be starting. This page keeps trying.", "Home Assistant of Alarmo start misschien nog op. Deze pagina blijft het proberen.")}</p></section>` : e`<section class="card lone"><h2>${this.s("Alarmo is not installed yet", "Alarmo is nog niet geïnstalleerd")}</h2><p>${this.s("Alarmo is the alarm center in Home Assistant: it guards the sensors and sets off the siren. This page is how you use it.", "Alarmo is de alarmcentrale in Home Assistant: die bewaakt de sensoren en zet de sirene aan. Met deze pagina bedien je hem.")}</p>
      ${this.admin ? e`<ol><li>${this.s("Open HACS, search for Alarmo and download it.", "Open HACS, zoek naar Alarmo en download het.")}</li><li>${this.s("Restart Home Assistant.", "Start Home Assistant opnieuw op.")}</li><li>${this.s("Go to Settings > Devices & services > Add integration, and choose Alarmo.", "Ga naar Instellingen > Apparaten & diensten > Integratie toevoegen, en kies Alarmo.")}</li><li>${this.s("Open Alarmo in the sidebar and add your sensors.", "Open Alarmo in de zijbalk en voeg je sensoren toe.")}</li></ol><button class="primary" @click=${() => void this.link.start()}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Look again", "Opnieuw zoeken")}</button>` : e`<p class="muted">${this.s("An administrator of Home Assistant can install it.", "Een beheerder van Home Assistant kan het installeren.")}</p>`}</section>`;
	}
	render() {
		let t = e`<h1><span class="title"><ha-icon icon="mdi:shield-home-outline"></ha-icon></span>${this.s("Alarm", "Alarm")}</h1>`;
		return this.link.found !== "yes" || !this.hass ? e`${t}${this.missing()}` : e`${t}<div class="grid"><div>${this.status()}${this.sensorCard()}</div><div>${this.planCard()}${this.cameraCard()}${this.pastCard()}${this.admin && Object.keys(this.link.sensors).length ? e`<p class="foot">${this.alarmoButton()}</p>` : P}</div></div>`;
	}
	static {
		this.styles = [
			E,
			S,
			n`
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
O([M({ attribute: !1 })], R.prototype, "hass", void 0), O([M({ attribute: !1 })], R.prototype, "link", void 0), O([M({ attribute: !1 })], R.prototype, "house", void 0), O([M({ attribute: !1 })], R.prototype, "settings", void 0), O([M({ type: Boolean })], R.prototype, "admin", void 0), O([M()], R.prototype, "language", void 0), O([M({ attribute: !1 })], R.prototype, "save", void 0), O([M({ type: Number })], R.prototype, "tick", void 0), O([i()], R.prototype, "asking", void 0), O([i()], R.prototype, "code", void 0), O([i()], R.prototype, "past", void 0), O([i()], R.prototype, "now", void 0), O([i()], R.prototype, "chosen", void 0), O([i()], R.prototype, "notice", void 0), R = O([F("family-home-alarm")], R);
// src/family-home-panel.ts
var z = "family-organizer", B = [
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
], V = [{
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
function H(e, t) {
	let n = [...e.filter((e) => e.path || B.some((t) => t.id === e.id))];
	return B.forEach((e, t) => {
		n.some((t) => t.id === e.id) || n.splice(t ? n.findIndex((e) => e.id === B[t - 1].id) + 1 : 0, 0, { id: e.id });
	}), n.map((e) => {
		let n = B.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function U(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var W = class extends s {
	constructor(...e) {
		super(...e), this.look = T(), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.alarm = {}, this.alarmTick = 0, this.onAlarm = L(), this.link = new v(() => this.alarmTick++), this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.saveHouse = async (e, t) => {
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
					return this.edited = k(e.house), this.revision = e.revision, { error: "changed" };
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
			this.look = T(this.defaults);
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
		super.connectedCallback(), this.syncLook(), this.stopLook = g(this.syncLook), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 5e3), this._hass && (this.loadDefaults(), this.load(), this.link.update(this._hass));
	}
	disconnectedCallback() {
		this.stopLook?.(), this.link.stop(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, V.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), super.disconnectedCallback();
	}
	async load() {
		try {
			let e = await this._hass.callWS({ type: "family_home/get" }), t = k(e.house);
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
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-D_dSwYZ2.js") : import("./family-home-house-builder-P4KwqFoA.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return H(this.menu, this.language.startsWith("nl"));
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
				this.edited = k(e.house), this.revision = e.revision, this.ready = !0;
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
		this.admin = !1, this.draft = void 0, V.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[z];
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
	familyButton(t = "shell-button") {
		return this.hasFamily ? e`<button type="button" class=${t} style="--c:var(--pink)" @click=${() => U(`/${z}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : P;
	}
	homeAssistantButton(t = "shell-button") {
		return e`<button type="button" class=${t} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: {}
		}))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButton(t, n, r, i) {
		let o = !i && this.current === t, s = t === "alarm" && this.link.found === "yes" ? this.link.state : void 0;
		return s && r === "mdi:shield-home-outline" && (r = a(s)), e`<button type="button" class=${`${o ? "active" : ""} ${s ? `alarm-${D(s)}` : ""}`} aria-current=${o ? "page" : P} title=${n} @click=${() => i ? U(i) : void this.go(t)}><ha-icon icon=${r} aria-hidden="true"></ha-icon><span>${n}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? V.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : P;
	}
	sideMenu() {
		return e`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? e`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : P}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let t = this.now.getHours(), n = this._hass?.user?.name?.split(/\s+/)[0], r = t < 12 ? this.s("Good morning", "Goedemorgen") : t < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), i = this._hass?.locale?.time_format === "12";
		return e`<header class="top-header"><div class="top-line"><div><div class="greeting">${r}${n ? `, ${n}` : ""}</div>
        <div class="clock"><time>${this.now.toLocaleTimeString(this.language, {
			hour: "numeric",
			minute: "2-digit",
			...i ? { hour12: !0 } : { hourCycle: "h23" }
		})}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
        <div class="chips">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</div></div>
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}</nav></header>`;
	}
	bottomMenu(t) {
		return e`<nav class=${t} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: t, look: n } = d(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), r = this.look.menu;
		return e`<div class="app" data-theme=${n} data-skin=${t || P} data-menu=${r}>
      ${r === "top" ? this.topMenu() : r === "bottom" ? P : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${this.alarmBar()}${this.problem ? e`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : P}${this.renderPage()}</main>
      ${r === "bottom" ? this.bottomMenu("floating-nav") : P}${r === "top" ? P : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		switch (this.current) {
			case "house": return this.housePage();
			case "alarm": return e`<family-home-alarm .hass=${this._hass} .link=${this.link} .house=${this.house} .settings=${this.alarm} .admin=${this.isAdmin} .language=${this.language} .save=${this.saveAlarm} .tick=${this.alarmTick}></family-home-alarm>`;
			case "build": return this.isAdmin && this.ready && this.need("build") ? e`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass.states} .registry=${this._hass} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
			case "menu": return this.menuPage();
			default: return this.settings();
		}
	}
	alarmBar() {
		let t = this.link.found === "yes" ? this.link.state : void 0;
		if (this.current === "alarm" || !t || !["pending", "triggered"].includes(t.state)) return P;
		let n = Object.keys(t.attributes.open_sensors || {}).map((e) => o(this._hass.states, e)).join(", ");
		return e`<div class="alarm-bar" role="alert"><ha-icon icon="mdi:alarm-light"></ha-icon><span><b>${t.state === "triggered" ? this.s("Alarm!", "Alarm!") : this.s("Switch off the alarm now", "Schakel nu het alarm uit")}</b>${n ? ` ${n}` : ""}</span><button type="button" @click=${() => void this.go("alarm")}>${this.s("Open alarm", "Naar het alarm")}</button></div>`;
	}
	waiting() {
		return e`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`;
	}
	housePage() {
		return this.loaded ? r(this.house) ? e`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? e`<button type="button" class="primary" @click=${() => {
			this.admin = !0, this.go("build");
		}}>${this.s("Build the house", "Huis bouwen")}</button>` : P}</section></div>` : this.need("view") ? e`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-view>` : this.waiting() : this.waiting();
	}
	menuPage() {
		let t = this.draft || [], n = this.language.startsWith("nl"), r = (e, n) => this.draft = t.map((t, r) => r === e ? {
			...t,
			...n
		} : t), i = (e, n) => {
			let r = [...t], [i] = r.splice(e, 1);
			r.splice(e + n, 0, i), this.draft = r;
		}, a = (e) => e.target.value.trim(), o = t.some((e) => e.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(e.icon) || e.path !== void 0 && !/^\/(?!\/)[^\s\\]*$/.test(e.path));
		return e`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${t.map((o, s) => {
			let c = B.find((e) => e.id === o.id), l = c ? n ? c.nl : c.en : this.s("Link", "Snelkoppeling");
			return e`<li class=${o.hidden ? "off" : ""}><ha-icon icon=${o.icon || c?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${o.name || ""} placeholder=${l} @input=${(e) => r(s, { name: a(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${o.icon || ""} placeholder=${c?.icon || "mdi:link-variant"} @input=${(e) => r(s, { icon: a(e) })}></label>
          ${c ? P : e`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${o.path || ""} placeholder="/energy" @input=${(e) => r(s, { path: a(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!s} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => i(s, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${s === t.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => i(s, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${c ? e`<button type="button" ?disabled=${c.id === "settings"} aria-pressed=${!o.hidden} title=${o.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${o.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => r(s, { hidden: !o.hidden })}><ha-icon icon=${o.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : e`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = t.filter((e, t) => t !== s)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`;
		})}</ul>
      ${o ? e`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : P}
      <div class="row"><button type="button" @click=${() => this.draft = [...t, {
			id: `link-${Math.random().toString(36).slice(2, 9)}`,
			name: "",
			icon: "",
			path: ""
		}]}><ha-icon icon="mdi:link-variant-plus"></ha-icon>${this.s("Add a link", "Snelkoppeling toevoegen")}</button><button type="button" class="primary" ?disabled=${o} @click=${() => void this.saveMenu()}>${this.s("Save", "Opslaan")}</button></div></section>`;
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
	icon(t, n) {
		return e`<span class="title-icon" style=${`--c:var(--${n})`}><ha-icon icon=${t} aria-hidden="true"></ha-icon></span>`;
	}
	choice(t, n, r) {
		return e`<h3>${t}</h3><div class="options" role="group" aria-label=${t}>${r.map((t) => e`<button type="button" class=${this.look[n] === t.id ? "active" : ""} aria-pressed=${this.look[n] === t.id} @click=${() => x({ [n]: t.id })}><span class="option-icon" aria-hidden="true">${t.icon}</span>${this.s(t.en, t.nl)}</button>`)}</div>`;
	}
	alarmChoice() {
		let t = this.onAlarm, n = (e) => {
			let n = {
				...t,
				...e
			};
			n.modes || delete n.modes, I(n), this.onAlarm = n;
		}, r = this.link.found === "yes" ? this.link.state : void 0, i = A(r), a = this.s("When the alarm is on", "Als het alarm aan staat"), o = (r, i, a) => e`<button type="button" class=${t.action === r ? "active" : ""} aria-pressed=${t.action === r} @click=${() => n({ action: r })}><ha-icon icon=${i}></ha-icon>${a}</button>`, s = (e) => !t.modes || t.modes.includes(e);
		return e`<section class="surface"><h2>${this.icon("mdi:tablet-dashboard", "green")}${a}</h2><p class="muted">${this.s("Only for this device.", "Alleen voor dit apparaat.")}</p><div class="options on-alarm" role="group" aria-label=${a}>${o("nothing", "mdi:tablet", this.s("Nothing changes", "Niets veranderen"))}${o("lock", "mdi:tablet-dashboard", this.s("Only show the code", "Alleen de pincode tonen"))}</div>
      ${t.action === "lock" ? e`<p class="muted">${this.s("As soon as the alarm is switched on, this screen only shows the keys for the code, on every page of Home Assistant and without the photo frame, until the alarm is off.", "Zodra het alarm wordt ingeschakeld, toont dit scherm alleen het toetsenblok, op elke pagina van Home Assistant en zonder fotolijst, tot het alarm weer uit is.")}</p>
        ${i.length > 1 ? e`<h3>${this.s("With", "Bij")}</h3><div class="options" role="group" aria-label=${this.s("With", "Bij")}>${i.map((t) => e`<button type="button" class=${s(t.id) ? "active" : ""} aria-pressed=${s(t.id)} @click=${() => {
			let e = i.map(({ id: e }) => e).filter((e) => e === t.id ? !s(e) : s(e));
			e.length && n({ modes: e.length === i.length ? void 0 : e });
		}}><ha-icon icon=${t.icon}></ha-icon>${this.s(t.en, t.nl)}</button>`)}</div>` : P}
        ${r && !r.attributes.code_format ? e`<p class="warn" role="status"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${this.s("Alarmo does not ask for a code to switch off yet, so anyone can unlock this screen. Set a code in Alarmo.", "Alarmo vraagt nog geen pincode om uit te schakelen, dus iedereen kan dit scherm openen. Stel in Alarmo een pincode in.")}</span></p>` : P}
        ${this.link.found === "no" ? e`<p class="muted">${this.s("Alarmo is not installed yet. This works as soon as it is.", "Alarmo is nog niet geïnstalleerd. Dit werkt zodra het er is.")}</p>` : P}` : P}</section>`;
	}
	settings() {
		let t = this.s("Color theme", "Kleurthema");
		return e`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", _)}
          <h3>${t}</h3><div class="options palettes" role="group" aria-label=${t}>${m.map((t) => e`<button type="button" class=${this.look.palette === t.id ? "active" : ""} aria-pressed=${this.look.palette === t.id} @click=${() => x({ palette: t.id })}><span class="palette-colors" aria-hidden="true">${t.colors.map((t) => e`<i style=${`background:${t}`}></i>`)}</span>${this.s(t.en, t.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", j)}
        </section>
        <div class="column">${this.alarmChoice()}${this.isAdmin ? e`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? e`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : e`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : P}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? e`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => U(`/${z}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : e`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [l, b];
	}
};
O([i()], W.prototype, "look", void 0), O([i()], W.prototype, "page", void 0), O([i()], W.prototype, "admin", void 0), O([i()], W.prototype, "house", void 0), O([i()], W.prototype, "edited", void 0), O([i()], W.prototype, "menu", void 0), O([i()], W.prototype, "draft", void 0), O([i()], W.prototype, "revision", void 0), O([i()], W.prototype, "loaded", void 0), O([i()], W.prototype, "ready", void 0), O([i()], W.prototype, "problem", void 0), O([i()], W.prototype, "alarm", void 0), O([i()], W.prototype, "alarmTick", void 0), O([i()], W.prototype, "onAlarm", void 0), O([i()], W.prototype, "now", void 0), W = O([F("family-home-panel")], W);
export { W as FamilyHomePanel, H as menuEntries };
