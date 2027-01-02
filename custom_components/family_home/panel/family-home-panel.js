import { At as e, Bt as t, Dt as n, Et as r, F as i, Ft as a, It as o, Lt as s, Mt as c, N as l, Nt as u, Ot as d, P as f, Pt as p, St as m, T as h, Tt as g, U as ee, Vt as _, _ as te, _t as ne, a as re, c as ie, d as ae, f as oe, g as se, gt as ce, h as v, i as le, jt as ue, kt as de, l as fe, m as pe, n as y, o as me, ot as he, p as b, r as x, s as ge, t as _e, u as ve, wt as ye, x as be, zt as S } from "./family-home-pad-styles-sOemA2wv.js";
import { n as xe, t as Se } from "./family-home-lock-BU5OuIwk.js";
// src/kiosk.ts
var Ce = "family-organizer-kiosk", we = "family-kiosk-changed", Te = 6e4, Ee = ["/family-home", "/family-organizer"], De = [
	"pointerdown",
	"pointermove",
	"keydown",
	"wheel",
	"touchmove"
], Oe = () => !!window.familyBabycam?.open, C = () => window.familyKiosk ??= {
	free: !1,
	hid: !1,
	used: 0,
	begun: !1
}, w = () => localStorage.getItem(Ce) === "on";
function ke(e) {
	localStorage.setItem(Ce, e ? "on" : "off"), C().free = !1, window.dispatchEvent(new CustomEvent(we));
}
var T = (e) => Ee.some((t) => e === t || e.startsWith(`${t}/`)), Ae = (e) => !!e && "kioskMode" in e, je = class {
	constructor(e, t) {
		this.timer = 0, this.alive = !1, this.use = () => {
			C().used = Date.now();
		}, this.changed = () => this.apply(), this.stored = (e) => {
			e.key && e.key !== Ce || (C().free = !1, this.apply());
		}, this.page = e, this.hass = t;
	}
	get open() {
		return w() && C().free;
	}
	connect() {
		if (this.alive) return;
		this.alive = !0;
		let e = C();
		if (!e.begun) {
			e.begun = !0;
			let t = performance.getEntriesByType("navigation")[0]?.name;
			e.free = !(t && T(new URL(t).pathname)) && performance.now() > 15e3;
		}
		e.used = Date.now();
		for (let e of De) window.addEventListener(e, this.use, {
			passive: !0,
			capture: !0
		});
		window.addEventListener(we, this.changed), window.addEventListener("storage", this.stored), this.apply();
	}
	disconnect() {
		if (this.alive) {
			this.alive = !1, clearTimeout(this.timer);
			for (let e of De) window.removeEventListener(e, this.use, { capture: !0 });
			window.removeEventListener(we, this.changed), window.removeEventListener("storage", this.stored), setTimeout(() => {
				T(location.pathname) || (w() && (C().free = !0), C().hid && this.hide(!1));
			});
		}
	}
	apply() {
		if (clearTimeout(this.timer), !this.alive || !Ae(this.hass())) return;
		let e = C(), t = Oe() || w() && !e.free;
		(t !== e.hid || t && !this.hass().kioskMode) && this.hide(t), this.open && this.wait(), this.page.requestUpdate();
	}
	press() {
		if (Oe()) {
			window.dispatchEvent(new CustomEvent("family-babycam-refuse"));
			return;
		}
		let e = C();
		if (!w() || !Ae(this.hass())) return this.menu();
		let t = this.over;
		e.free = t || !e.free, e.used = Date.now(), this.apply(), t && this.menu(!0);
	}
	get over() {
		let e = this.hass();
		return matchMedia("(max-width: 870px)").matches || e?.dockedSidebar === "always_hidden" || !!e?.auth?.external?.config?.hasSidebar;
	}
	menu(e) {
		this.page.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: e === void 0 ? {} : { open: e }
		}));
	}
	hide(e) {
		C().hid = e, window.dispatchEvent(new CustomEvent("hass-kiosk-mode", { detail: { enable: e } }));
	}
	wait() {
		let e = C().used + Te - Date.now();
		this.timer = window.setTimeout(() => {
			if (C().used + Te > Date.now()) return this.wait();
			C().free = !1, this.over && this.menu(!1), this.apply();
		}, Math.max(e, 0));
	}
}, E = class extends o {
	constructor(...e) {
		super(...e), this.list = [], this.again = !1, this.admin = !1, this.twelve = !1, this.language = "en", this.photo = 0, this.broken = /* @__PURE__ */ new Set(), this.busy = !1, this.failed = !1, this.sure = !1, this.shown = "", this.total = 0, this.close = () => {
			this.dispatchEvent(new CustomEvent("close"));
		}, this.key = (e) => {
			let t = this.list[0]?.photos.length || 0;
			e.key === "ArrowLeft" ? this.step(-1, t) : e.key === "ArrowRight" && this.step(1, t);
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	willUpdate() {
		let e = this.list[0]?.id || "";
		e !== this.shown && (this.shown = e, this.photo = 0, this.sure = !1, this.failed = !1, this.broken = /* @__PURE__ */ new Set()), this.total = Math.max(this.total, this.list.length);
	}
	updated() {
		let e = this.renderRoot.querySelector("dialog");
		e && !e.open && e.showModal();
	}
	async act(e, t) {
		if (this.busy) return;
		this.busy = !0, this.failed = !1;
		let n = await e();
		this.busy = !1, this.failed = !n, n && t && this.close();
	}
	step(e, t) {
		t && (this.photo = (this.photo + e + t) % t);
	}
	time(e) {
		let t = /* @__PURE__ */ new Date(e * 1e3), n = t.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
		return t.toLocaleString(this.language, {
			...n ? {} : {
				weekday: "short",
				day: "numeric",
				month: "short"
			},
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		});
	}
	render() {
		let e = this.list[0];
		if (!e) return s;
		let t = e.photos.length, n = Math.min(this.photo, t - 1), r = e.photos[n], i = !this.again && this.list.length > 1, a = this.total - this.list.length + 1, o = this.again ? this.s("Seen by the camera", "Gezien door de camera") : this.s("Who was this?", "Wie was dit?"), c = (t) => () => void this.act(() => this.judge([e.id], t), this.again || this.list.length === 1);
		return S`<dialog aria-label=${o} @cancel=${(e) => {
			e.preventDefault(), this.close();
		}} @keydown=${this.key}>
      <header><div><h1>${o}</h1><p><b>${e.name}</b> ${this.time(e.at)}${e.alarm ? S`<em><ha-icon icon="mdi:alarm-light"></ha-icon>${this.s("Alarm went off", "Alarm ging af")}</em>` : s}</p></div>
        ${!this.again && this.total > 1 ? S`<span class="count">${this.s(`${a} of ${this.total}`, `${a} van ${this.total}`)}</span>` : s}
        <button type="button" class="plain" @click=${this.close}><ha-icon icon=${this.again ? "mdi:close" : "mdi:clock-outline"}></ha-icon>${this.again ? this.s("Close", "Sluiten") : this.s("Later", "Later")}</button></header>
      <div class="view">${t ? this.broken.has(r) ? S`<p class="none"><ha-icon icon="mdi:image-broken-variant"></ha-icon>${this.s("This photo could not be loaded.", "Deze foto kon niet worden geladen.")}</p>` : S`<img src=${r} alt=${this.s(`Photo ${n + 1} of ${t}, ${e.name}`, `Foto ${n + 1} van ${t}, ${e.name}`)} @error=${() => this.broken = /* @__PURE__ */ new Set([...this.broken, r])}>` : S`<p class="none"><ha-icon icon="mdi:camera-off-outline"></ha-icon>${this.s("There is no photo: the camera gave no picture.", "Er is geen foto: de camera gaf geen beeld.")}</p>`}
        ${t > 1 ? S`<button type="button" class="turn" aria-label=${this.s("Previous photo", "Vorige foto")} @click=${() => this.step(-1, t)}><ha-icon icon="mdi:chevron-left"></ha-icon></button><button type="button" class="turn next" aria-label=${this.s("Next photo", "Volgende foto")} @click=${() => this.step(1, t)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>` : s}</div>
      ${t > 1 ? S`<div class="strip">${e.photos.map((e, t) => S`<button type="button" class=${t === n ? "now" : ""} aria-pressed=${t === n} aria-label=${this.s(`Photo ${t + 1}`, `Foto ${t + 1}`)} @click=${() => this.photo = t}><img src=${e} alt="" loading="lazy"></button>`)}</div>` : s}
      ${this.failed ? S`<p class="failed" role="alert">${this.s("That did not work. Try again.", "Dat is niet gelukt. Probeer het opnieuw.")}</p>` : s}
      <footer>${this.sure ? S`<span>${this.s("Delete these photos? That cannot be undone.", "Deze foto's verwijderen? Dat kan niet ongedaan worden gemaakt.")}</span><button type="button" class="bad" ?disabled=${this.busy} @click=${() => void this.act(() => this.erase([e.id]), !0)}>${this.s("Delete", "Verwijderen")}</button><button type="button" @click=${() => this.sure = !1}>${this.s("Cancel", "Annuleren")}</button>` : S`<button type="button" class=${`good ${e.verdict === "ok" ? "chosen" : ""}`} aria-pressed=${this.again ? e.verdict === "ok" : s} ?disabled=${this.busy} @click=${c("ok")}><ha-icon icon="mdi:check"></ha-icon>${this.s("All right", "In orde")}</button>
          <button type="button" class=${`bad ${e.verdict === "suspicious" ? "chosen" : ""}`} aria-pressed=${this.again ? e.verdict === "suspicious" : s} ?disabled=${this.busy} @click=${c("suspicious")}><ha-icon icon="mdi:alert-outline"></ha-icon>${this.s("Suspicious, keep", "Verdacht, bewaren")}</button>
          ${i ? S`<button type="button" ?disabled=${this.busy} @click=${() => void this.act(() => this.judge(this.list.map((e) => e.id), "ok"), !0)}>${this.s(`All ${this.list.length} all right`, `Alle ${this.list.length} in orde`)}</button>` : s}
          ${this.again && this.admin ? S`<button type="button" @click=${() => this.sure = !0}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button>` : s}`}</footer></dialog>`;
	}
	static {
		this.styles = _`
    * { box-sizing:border-box; } h1,p { margin:0; }
    dialog { position:fixed; inset:0; width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; margin:0; padding:0; border:0; overflow:hidden; background:#0c0d10; color:#fff; font:16px/1.4 Inter,"Segoe UI",system-ui,sans-serif; } dialog[open] { display:flex; flex-direction:column; } dialog:focus { outline:0; }
    header { display:flex; align-items:center; gap:14px; padding:max(14px,env(safe-area-inset-top)) 18px 12px; } header div { flex:1; min-width:0; } h1 { font-size:clamp(20px,3vw,26px); line-height:1.2; } header p { display:flex; flex-wrap:wrap; align-items:center; gap:2px 10px; margin-top:3px; color:#c9ccd3; } header p b { color:#fff; }
    em { display:inline-flex; align-items:center; gap:5px; padding:1px 10px; border-radius:999px; background:#c9353b; color:#fff; font-size:13px; font-style:normal; font-weight:700; } em ha-icon { --mdc-icon-size:16px; } .count { color:#c9ccd3; white-space:nowrap; }
    ha-icon { --mdc-icon-size:24px; display:inline-grid; place-items:center; flex:none; }
    button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:54px; padding:0 20px; border:1px solid #ffffff38; border-radius:16px; background:#23262d; color:#fff; font:inherit; font-weight:600; cursor:pointer; touch-action:manipulation; -webkit-tap-highlight-color:transparent; } button:disabled { opacity:.5; } button:focus-visible { outline:3px solid #f6c453; outline-offset:2px; }
    .plain { min-height:46px; background:transparent; } .good { border-color:#2f8f5b; background:#237a4b; } .bad { border-color:#d9484e; background:#b52f35; } .chosen { box-shadow:0 0 0 3px #fff; }
    .view { position:relative; flex:1; min-height:0; background:#000; } .view>img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; } .turn { position:absolute; left:10px; top:50%; width:52px; padding:0; transform:translateY(-50%); background:#15171ccc; } .next { left:auto; right:10px; }
    .none { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; gap:12px; padding:24px 70px; text-align:center; color:#c9ccd3; } .none ha-icon { --mdc-icon-size:60px; }
    .strip { display:flex; gap:8px; flex:none; padding:10px 18px 0; overflow-x:auto; scrollbar-width:thin; } .strip button { flex:none; width:104px; height:62px; min-height:0; padding:0; overflow:hidden; border-radius:10px; opacity:.65; } .strip .now { opacity:1; border-color:#fff; box-shadow:inset 0 0 0 2px #fff; } .strip img { width:100%; height:100%; object-fit:cover; }
    .failed { padding:10px 18px 0; color:#ffb4b7; font-weight:600; }
    footer { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px; padding:14px 18px max(16px,env(safe-area-inset-bottom)); } footer span { font-weight:600; }
    @media(max-width:560px) { footer button { flex:1 1 40%; padding:0 10px; } .plain { padding:0 13px; } .strip button { width:82px; height:50px; } }
    @media(max-height:480px) { header { padding-block:8px 6px; } .strip { display:none; } button { min-height:46px; } footer { padding-block:8px; } }
  `;
	}
};
x([p({ attribute: !1 })], E.prototype, "list", void 0), x([p({ type: Boolean })], E.prototype, "again", void 0), x([p({ type: Boolean })], E.prototype, "admin", void 0), x([p({ type: Boolean })], E.prototype, "twelve", void 0), x([p()], E.prototype, "language", void 0), x([p({ attribute: !1 })], E.prototype, "judge", void 0), x([p({ attribute: !1 })], E.prototype, "erase", void 0), x([u()], E.prototype, "photo", void 0), x([u()], E.prototype, "broken", void 0), x([u()], E.prototype, "busy", void 0), x([u()], E.prototype, "failed", void 0), x([u()], E.prototype, "sure", void 0), E = x([a("family-home-review")], E);
// src/watch-cards.ts
var D = class extends o {
	constructor(...e) {
		super(...e), this.settings = {}, this.sightings = [], this.admin = !1, this.twelve = !1, this.language = "en", this.notice = "", this.busy = !1, this.more = !1;
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	firstUpdated() {
		this.read();
	}
	async read() {
		try {
			return this.info = await this.hass.callWS({ type: "family_home/watch_info" }), !0;
		} catch {
			return !1;
		}
	}
	get watch() {
		return this.settings.watch;
	}
	async open() {
		if (!await this.read()) {
			this.notice = this.s("Home Assistant does not answer. Try again.", "Home Assistant geeft geen antwoord. Probeer het opnieuw.");
			return;
		}
		let e = this.info.sources, t = this.watch;
		this.notice = "", this.draft = {
			on: t?.on ?? !0,
			sources: t ? [...t.sources || []] : e.map(({ entity: e }) => ({
				entity: e,
				action: "message"
			})),
			phones: [...t?.phones || []],
			modes: t?.modes && [...t.modes],
			delay: t?.delay ?? 30
		};
	}
	async store() {
		let { modes: e, ...t } = this.draft, n = v(this.alarm).map((e) => e.id);
		this.busy = !0;
		let r = await this.save({
			...this.settings,
			watch: {
				...t,
				...e && !n.every((t) => e.includes(t)) ? { modes: e } : {}
			}
		});
		this.busy = !1, r ? (this.draft = void 0, this.notice = "") : this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
	}
	async test() {
		let { phones: e, sources: t } = this.draft;
		this.busy = !0;
		try {
			let { sent: n } = await this.hass.callWS({
				type: "family_home/watch_test",
				phones: e,
				...t[0] ? { source: t[0].entity } : {}
			});
			this.notice = n ? this.s("Sent. Look at your phone.", "Verstuurd. Kijk op je telefoon.") : this.s("The phone could not be reached.", "De telefoon is niet bereikbaar.");
		} catch {
			this.notice = this.s("Sending did not work.", "Versturen is niet gelukt.");
		}
		this.busy = !1;
	}
	act(e, t) {
		let n = this.draft.sources.filter((t) => t.entity !== e.entity);
		this.draft = {
			...this.draft,
			sources: t ? [...n, {
				entity: e.entity,
				action: t
			}] : n
		};
	}
	blind(e) {
		let t = le(this.hass.states, e);
		return t ? S`<small class="blind"><ha-icon icon="mdi:alert-outline"></ha-icon>${t === "gone" ? this.s("Frigate cannot be reached: sees nobody now", "Frigate is niet bereikbaar: ziet nu niemand") : this.s("Detection is off in Frigate: sees nobody", "Detectie staat uit in Frigate: ziet niemand")}</small>` : s;
	}
	sourceRow(e) {
		let t = this.draft.sources.find((t) => t.entity === e.entity)?.action, n = [
			[void 0, this.s("Nothing", "Niets")],
			["message", this.s("Message", "Melding")],
			["alarm", "Alarm"]
		];
		return S`<li><span><b>${e.name}</b><small class="muted">${e.zone ? this.s(`Zone at ${e.cameras.map((e) => e.name).join(", ") || "Frigate"}`, `Zone bij ${e.cameras.map((e) => e.name).join(", ") || "Frigate"}`) : this.s("Whole picture", "Hele beeld")}</small>${this.blind(e)}</span>
      <div class="seg" role="group" aria-label=${e.name}>${n.map(([n, r]) => S`<button type="button" class=${t === n ? `active ${n || ""}` : ""} aria-pressed=${t === n} @click=${() => this.act(e, n)}>${r}</button>`)}</div></li>`;
	}
	form() {
		let e = this.draft, t = this.info, n = v(this.alarm), r = e.modes || n.map((e) => e.id), i = e.sources.filter((e) => t.sources.some((t) => t.entity === e.entity)).some((e) => e.action === "alarm"), a = (e, t) => e.includes(t) ? e.filter((e) => e !== t) : [...e, t];
		return S`<label class="tick main"><input type="checkbox" .checked=${e.on} @change=${(t) => this.draft = {
			...e,
			on: t.target.checked
		}}>${this.s("Cameras guard along while the alarm is on", "Camera's bewaken mee als het alarm aan staat")}</label>
      ${e.on ? S`<h4>${this.s("When somebody is seen", "Als er iemand wordt gezien")}</h4>
        ${t.sources.length ? S`<ul class="sources">${t.sources.map((e) => this.sourceRow(e))}</ul><p class="muted small">${this.s("Alarm also sends a message. You draw zones in Frigate.", "Bij Alarm krijg je ook een bericht. Zones teken je in Frigate.")}</p>` : S`<p class="muted">${this.s("No cameras of Frigate were found that see persons. Install the Frigate integration and let a camera track person.", "Geen camera's van Frigate gevonden die personen zien. Installeer de Frigate-integratie en laat een camera person volgen.")}</p>`}
        ${i ? S`<h4>${this.s("Time to switch it off yourself", "Tijd om zelf uit te schakelen")}</h4><div class="chips" role="group" aria-label=${this.s("Time to switch it off yourself", "Tijd om zelf uit te schakelen")}>${re.map((t) => S`<button type="button" class=${e.delay === t ? "active" : ""} aria-pressed=${e.delay === t} @click=${() => this.draft = {
			...e,
			delay: t
		}}>${t ? `${t} s` : this.s("None", "Geen")}</button>`)}</div><p class="muted small">${e.delay ? this.s("You get the message at once, the siren comes after this time. So you can come home without setting it off.", "Het bericht komt meteen, de sirene pas na deze tijd. Zo kun je thuiskomen zonder dat hij afgaat.") : this.s("The siren starts as soon as somebody is seen, also when you come home yourself.", "De sirene gaat af zodra er iemand wordt gezien, ook als je zelf thuiskomt.")}</p>` : s}
        <h4>${this.s("Message to", "Bericht naar")}</h4>${t.phones.length ? S`<div class="chips">${t.phones.map((t) => S`<button type="button" class=${e.phones.includes(t.id) ? "active" : ""} aria-pressed=${e.phones.includes(t.id)} @click=${() => this.draft = {
			...e,
			phones: a(e.phones, t.id)
		}}><ha-icon icon=${e.phones.includes(t.id) ? "mdi:check" : "mdi:cellphone"}></ha-icon>${t.name}</button>`)}</div>
          ${e.phones.length ? s : S`<p class="small warn">${this.s("No phone chosen: nobody gets a message.", "Geen telefoon gekozen: niemand krijgt bericht.")}</p>`}` : S`<p class="muted">${this.s("No phone has the Home Assistant app yet.", "Nog geen telefoon heeft de Home Assistant-app.")}</p>`}
        ${n.length > 1 ? S`<h4>${this.s("With the alarm on", "Bij alarmstand")}</h4><div class="chips">${n.map((t) => S`<button type="button" class=${r.includes(t.id) ? "active" : ""} aria-pressed=${r.includes(t.id)} ?disabled=${r.length === 1 && r.includes(t.id)} @click=${() => this.draft = {
			...e,
			modes: a(r, t.id)
		}}><ha-icon icon=${t.icon}></ha-icon>${this.s(t.en, t.nl)}</button>`)}</div>` : s}` : s}
      ${this.notice ? S`<p class="small" role="status">${this.notice}</p>` : s}
      <div class="row"><button type="button" class="primary" ?disabled=${this.busy} @click=${() => void this.store()}>${this.s("Save", "Opslaan")}</button>${e.on && e.phones.length ? S`<button type="button" ?disabled=${this.busy} @click=${() => void this.test()}><ha-icon icon="mdi:send-outline"></ha-icon>${this.s("Send a test", "Proefbericht")}</button>` : s}<button type="button" @click=${() => {
			this.draft = void 0, this.notice = "";
		}}>${this.s("Cancel", "Annuleren")}</button></div>`;
	}
	summary() {
		let e = me(this.watch, this.alarm), t = this.watch?.sources || [], n = (e) => this.info?.sources.find((t) => t.entity === e)?.name || h(this.hass.states, e), r = {
			off: this.s("Off. The alarm works without cameras.", "Uit. Het alarm werkt zonder camera's."),
			empty: this.s("On, but no camera is chosen yet.", "Aan, maar er is nog geen camera gekozen."),
			ready: this.s("Ready: starts as soon as the alarm is on.", "Klaar: begint zodra het alarm aan staat."),
			rest: this.s("Not used with the alarm as it is on now.", "Doet niet mee in deze alarmstand."),
			on: this.s("The cameras are watching now.", "De camera's kijken nu mee.")
		}[e], i = (e, r, i) => {
			let a = t.filter((t) => t.action === e).map((e) => n(e.entity));
			return a.length ? S`<p class="line"><ha-icon icon=${r}></ha-icon><span><b>${i}</b> ${a.join(", ")}</span></p>` : s;
		}, a = this.info?.sources.filter((e) => t.some((t) => t.entity === e.entity) && le(this.hass.states, e)) || [];
		return S`<p class=${`state ${e}`}><ha-icon icon=${e === "on" ? "mdi:eye" : e === "off" ? "mdi:eye-off-outline" : e === "empty" ? "mdi:alert-circle-outline" : "mdi:eye-outline"}></ha-icon>${r}</p>
      ${e === "off" ? this.admin ? S`<div class="row"><button type="button" class="primary" @click=${() => void this.open()}>${this.s("Set up", "Instellen")}</button></div>` : s : S`${i("alarm", "mdi:alarm-light-outline", "Alarm:")}${i("message", "mdi:message-badge-outline", this.s("Message:", "Melding:"))}
        ${a.map((e) => S`<p class="line"><span><b>${e.name}</b>${this.blind(e)}</span></p>`)}`}
      ${this.notice ? S`<p class="small" role="alert">${this.notice}</p>` : s}`;
	}
	time(e) {
		let t = /* @__PURE__ */ new Date(e * 1e3), n = t.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
		return t.toLocaleString(this.language, {
			...n ? {} : {
				weekday: "short",
				day: "numeric",
				month: "short"
			},
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		});
	}
	seen() {
		if (!this.sightings.length) return s;
		let e = ie(this.sightings).length, t = this.more ? this.sightings : this.sightings.slice(0, 6), n = (e) => this.dispatchEvent(new CustomEvent("review", {
			detail: e,
			bubbles: !0,
			composed: !0
		}));
		return S`<section class="card"><h3><ha-icon icon="mdi:account-eye-outline"></ha-icon>${this.s("Seen by the cameras", "Gezien door de camera's")}</h3>
      ${e && oe(this.alarm) === "off" ? S`<button type="button" class="primary wide" @click=${() => n()}><ha-icon icon="mdi:image-search-outline"></ha-icon>${this.s(`Judge ${e}`, `${e} beoordelen`)}</button>` : s}
      <div class="visits">${t.map((e) => S`<button type="button" class=${`visit ${e.verdict || "new"}`} @click=${() => n(e.id)}>${e.photos[0] ? S`<img src=${e.photos[0]} alt="" loading="lazy">` : S`<ha-icon icon="mdi:camera-off-outline"></ha-icon>`}
        <i class=${e.alarm ? "alarm" : ""}>${e.verdict === "suspicious" ? this.s("Suspicious", "Verdacht") : e.verdict === "ok" ? this.s("All right", "In orde") : e.alarm ? "Alarm" : this.s("New", "Nieuw")}</i><span><b>${e.name}</b> ${this.time(e.at)}</span></button>`)}</div>
      ${this.sightings.length > 6 ? S`<button type="button" class="plain" @click=${() => this.more = !this.more}>${this.more ? this.s("Show less", "Minder tonen") : this.s(`Show all ${this.sightings.length}`, `Toon alle ${this.sightings.length}`)}</button>` : s}
      <p class="muted small">${this.s("Photos are deleted after 30 days. What you call suspicious stays.", "Foto's worden na 30 dagen verwijderd. Wat je verdacht noemt, blijft bewaard.")}</p></section>`;
	}
	render() {
		return this.hass ? S`${this.seen()}<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Camera guard", "Camerabewaking")}${this.admin && !this.draft && this.watch?.on ? S`<button type="button" class="round plain" title=${this.s("Settings", "Instellingen")} aria-label=${this.s("Settings of the camera guard", "Camerabewaking instellen")} @click=${() => void this.open()}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : s}</h3>${this.draft ? this.form() : this.summary()}</section>` : s;
	}
	static {
		this.styles = [y, _`
    :host { display:grid; gap:18px; } .card { padding:20px; box-shadow:var(--shadow); background:var(--panel,var(--surface)); } h3 { display:flex; align-items:center; gap:9px; margin-bottom:12px; font-size:16px; } h3 .round { margin-left:auto; margin-block:-10px; } h4 { margin:18px 0 8px; font-size:13px; } .plain { border-color:transparent; background:transparent; } .small { margin-top:8px; font-size:12.5px; } .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
    .state { display:flex; align-items:center; gap:9px; font-weight:600; } .state.on { color:var(--green); } .state.empty ha-icon { color:#e0932f; } .state.off { color:var(--muted); font-weight:500; } .line { display:flex; gap:9px; margin-top:8px; } .line>ha-icon { color:var(--muted); } .line span { min-width:0; overflow-wrap:anywhere; }
    .tick { display:flex; align-items:center; gap:11px; min-height:44px; font-weight:600; cursor:pointer; } .tick input { width:24px; height:24px; min-height:0; }
    .sources { list-style:none; margin:0; padding:0; } .sources li { display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; padding:9px 0; border-top:1px solid var(--line); } .sources li>span { flex:1 1 130px; min-width:0; } .sources b,.sources small { display:block; } small { font-size:12px; line-height:1.35; } .seg { box-shadow:none; } .seg button { min-height:44px; padding:0 12px; } .seg button.active.alarm { color:#fff; background:#c9353b; }
    .blind { display:flex !important; align-items:flex-start; gap:5px; margin-top:3px; font-weight:600; } .blind ha-icon { --mdc-icon-size:16px; color:#e0932f; } .warn { font-weight:600; }
    .chips { display:flex; flex-wrap:wrap; gap:8px; } .wide { width:100%; min-height:52px; margin-bottom:12px; }
    .visits { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr)); gap:10px; } .visit { position:relative; padding:0; overflow:hidden; aspect-ratio:16/10; border-radius:14px; background:#0d1017 !important; color:#fff; } .visit img { width:100%; height:100%; object-fit:cover; } .visit>ha-icon { --mdc-icon-size:30px; opacity:.6; } .visit.ok img { opacity:.72; }
    .visit span { position:absolute; inset:auto 0 0; padding:22px 10px 7px; text-align:left; font-size:12.5px; font-weight:500; background:linear-gradient(transparent,#000c); } .visit i { position:absolute; left:8px; top:8px; padding:1px 9px; border-radius:999px; background:#14161bd9; font-size:12px; font-style:normal; font-weight:700; } .visit.new i { background:#8a4b08; } .visit i.alarm,.visit.suspicious i { background:#c9353b; } .visit.ok i { background:#237a4b; }
    @media(max-width:480px) { .card { padding:16px; } .seg { width:100%; } .seg button { flex:1; } }
  `];
	}
};
x([p({ attribute: !1 })], D.prototype, "hass", void 0), x([p({ attribute: !1 })], D.prototype, "alarm", void 0), x([p({ attribute: !1 })], D.prototype, "settings", void 0), x([p({ attribute: !1 })], D.prototype, "sightings", void 0), x([p({ type: Boolean })], D.prototype, "admin", void 0), x([p({ type: Boolean })], D.prototype, "twelve", void 0), x([p()], D.prototype, "language", void 0), x([p({ attribute: !1 })], D.prototype, "save", void 0), x([u()], D.prototype, "info", void 0), x([u()], D.prototype, "draft", void 0), x([u()], D.prototype, "notice", void 0), x([u()], D.prototype, "busy", void 0), x([u()], D.prototype, "more", void 0), D = x([a("family-home-watch")], D);
// src/alarm-page.ts
var O = class extends o {
	constructor(...e) {
		super(...e), this.settings = {}, this.sightings = [], this.admin = !1, this.twelve = !1, this.language = "en", this.tick = 0, this.code = "", this.now = Date.now(), this.notice = "", this.seen = "", this.clock = 0, this.reading = 0, this.used = "", this.usedAt = 0, this.key = (e) => {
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
			this.past = ae(t[e]);
		} catch {
			this.past = [];
		}
	}
	act(e, t = !1) {
		se(this.link.state, e) && !this.used ? (this.link.clear(), this.code = "", this.asking = {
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
		let e = this.asking, t = this.link.state?.attributes.code_format === "text", n = this.link.refusal?.why === "code", r = e.action === "disarm" ? this.s("Code to switch off", "Code om uit te schakelen") : this.s("Code to switch on", "Code om in te schakelen"), i = (e) => S`<button @click=${() => {
			this.link.refusal = void 0, this.code += e;
		}}>${e}</button>`;
		return S`<div class=${`ask ${n ? "wrong" : ""}`}><p role=${n ? "alert" : s}>${n ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : r}</p>
      ${t ? S`<input class="code" type="password" autocomplete="off" aria-label=${r} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}} @keydown=${(e) => {
			e.key === "Enter" && this.enter();
		}}>` : S`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (e, t) => S`<i class=${t < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(i)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button>${i("0")}<button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
      <div class="row">${t ? S`<button class="primary" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : s}<button @click=${() => {
			this.asking = void 0, this.code = "", this.link.clear();
		}}>${this.s("Cancel", "Annuleren")}</button></div></div>`;
	}
	refused() {
		let e = this.link.refusal;
		if (!e || e.why === "code") return s;
		if (e.why === "open") {
			let t = this.hass.states, n = pe.find((t) => t.id === e.mode), r = e.sensors.filter((e) => be(t, e));
			return S`<div class="refused" role="alert"><strong>${this.s("Not switched on", "Niet ingeschakeld")}</strong><p>${r.length === e.sensors.length ? this.s("These cannot be reached:", "Deze zijn niet bereikbaar:") : this.s("These are still open:", "Dit staat nog open:")}</p>
        <ul>${e.sensors.map((e) => {
				let n = ![
					"off",
					"closed",
					"locked"
				].includes(t[e]?.state || "");
				return S`<li class=${n ? "" : "closed"}><ha-icon icon=${n ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>${h(t, e)}</li>`;
			})}</ul>
        ${n ? S`<div class="row"><button class="primary" ?disabled=${this.link.busy} @click=${() => this.act(n.id)}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Try again", "Opnieuw proberen")}</button><button ?disabled=${this.link.busy} @click=${() => this.act(n.id, !0)}>${this.s("Switch on without these", "Inschakelen zonder deze")}</button></div><p class="muted small">${this.s("Without these: they are not guarded until the alarm has been off.", "Zonder deze: ze worden niet bewaakt tot het alarm weer uit is geweest.")}</p>` : s}</div>`;
		}
		let t = {
			busy: this.s("That is not possible right now. Switch the alarm off first.", "Dat kan nu niet. Schakel het alarm eerst uit."),
			silent: this.s("Alarmo does not answer. Look above whether the alarm is on before you leave.", "Alarmo geeft geen antwoord. Kijk hierboven of het alarm aan staat voordat je weggaat."),
			failed: this.s("No connection with Home Assistant. Nothing was changed.", "Geen verbinding met Home Assistant. Er is niets veranderd.")
		}[e.why];
		return S`<div class="refused" role="alert"><p>${t}</p></div>`;
	}
	status() {
		let e = this.link.state, t = oe(e), n = this.hass.states, r = b(e?.state) || b(e?.attributes.arm_mode), i = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, a = t === "alarm" ? this.s("Alarm!", "Alarm!") : t === "off" ? this.s("Alarm is off", "Alarm staat uit") : t === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : e.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : e.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${r ? this.name(r) : ""}`, `Alarm staat aan: ${r ? this.name(r) : ""}`), o = Object.keys(e?.attributes.open_sensors || {}).map((e) => h(n, e)).join(", ") || ge(this.sightings), c = e?.last_changed, l = e?.attributes.changed_by, u = e?.attributes.bypassed_sensors || [], d = t === "alarm" || e?.state === "pending" ? o : e?.state === "arming" ? this.s(`${r ? this.name(r) : ""}: leave the house`, `${r ? this.name(r) : ""}: verlaat het huis`) : c && t !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(c))}${l ? ` (${l})` : ""}` : "", f = v(e), p = i !== void 0 && this.link.total ? i / this.link.total : 0;
		return S`<section class=${`card state ${t}`}><div class="now"><div class="shield">${i === void 0 ? S`<ha-icon icon=${ve(e)}></ha-icon>` : S`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle><circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${p} 1`}></circle></svg><b role="timer">${i}</b>`}</div>
        <div role="status"><h2>${a}</h2>${d ? S`<p>${d}</p>` : s}</div></div>
      ${u.length && t !== "off" ? S`<p class="asleep"><ha-icon icon="mdi:shield-remove-outline"></ha-icon>${this.s("Not guarded:", "Niet bewaakt:")} ${u.map((e) => h(n, e)).join(", ")}</p>` : s}
      ${this.refused()}
      ${this.asking ? this.keypad() : t === "gone" ? s : S`
        ${t === "off" ? s : S`<button class="primary big off" ?disabled=${this.link.busy} @click=${() => this.act("disarm")}><ha-icon icon="mdi:shield-off-outline"></ha-icon>${e.state === "arming" ? this.s("Cancel", "Annuleren") : this.s("Switch off", "Uitschakelen")}</button>`}
        ${e.state === "arming" ? S`<button class="big" ?disabled=${this.link.busy} @click=${() => void this.link.now()}>${this.s("Switch on right away", "Nu meteen inschakelen")}</button>` : s}
        ${t === "off" ? S`<div class="modes">${f.map((e) => S`<button ?disabled=${this.link.busy} @click=${() => {
			this.used = "", this.act(e.id);
		}}><ha-icon icon=${e.icon}></ha-icon><span>${this.name(e)}</span></button>`)}</div>${f.length ? s : S`<p class="muted">${this.s("No way to switch on is set in Alarmo yet.", "In Alarmo is nog geen stand ingesteld.")}</p>`}` : s}`}</section>`;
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
		let { icon: t, text: n } = this.kind(e), r = e.always ? this.s("Always", "Altijd") : e.modes.map((e) => b(e)).filter((e) => !!e).map((e) => this.name(e)).join(", ");
		return S`<li class=${e.gone ? "gone" : e.open ? "open" : ""}><ha-icon icon=${t}></ha-icon><span><b>${e.name}</b>${r ? S`<small class="muted">${r}</small>` : s}</span><em>${n}</em></li>`;
	}
	sensorCard() {
		let e = te(this.link.sensors, this.hass.states), t = e.filter((e) => e.gone || e.open), n = e.filter((e) => !t.includes(e)), r = e.filter((e) => e.open && !e.gone && e.type !== "motion").length;
		return S`<section class="card"><h3><ha-icon icon="mdi:window-closed-variant"></ha-icon>${this.s("Doors, windows and sensors", "Deuren, ramen en sensoren")}</h3>
      ${e.length ? S`<p class=${`sum ${r || t.some((e) => e.gone) ? "bad" : "good"}`}><ha-icon icon=${r || t.some((e) => e.gone) ? "mdi:alert-circle-outline" : "mdi:check-circle"}></ha-icon>${r ? this.s(`${r} open`, `${r} open`) : this.s("Everything is closed", "Alles is dicht")}${t.some((e) => e.gone) ? this.s(`, ${t.filter((e) => e.gone).length} cannot be reached`, `, ${t.filter((e) => e.gone).length} niet bereikbaar`) : ""}</p>
        ${t.length ? S`<ul class="sensors">${t.map((e) => this.sensorRow(e))}</ul>` : s}
        ${n.length ? S`<details><summary>${t.length ? this.s(`Show the other ${n.length}`, `Toon de andere ${n.length}`) : this.s(`Show all ${n.length}`, `Toon alle ${n.length}`)}</summary><ul class="sensors">${n.map((e) => this.sensorRow(e))}</ul></details>` : s}` : S`<p class="muted">${this.s("Alarmo guards nothing yet. Add the sensors of your doors and windows there.", "Alarmo bewaakt nog niets. Voeg daar de sensoren van je deuren en ramen toe.")}</p>${this.admin ? this.alarmoButton() : s}`}</section>`;
	}
	planCard() {
		let e = this.hass.states, n = this.link.sensors, r = (t) => be(e, t) ? "gone" : [
			"on",
			"open",
			"unlocked"
		].includes(e[t]?.state || "") ? "open" : "shut", i = (this.house?.floors || []).map((e) => {
			let t = m(e);
			return {
				floor: e,
				runs: t,
				openings: ce(e, t).filter((e) => e.opening.entity),
				items: e.items.filter((e) => e.entity && n[e.entity])
			};
		}).filter(({ openings: e, items: t }) => e.length || t.length);
		return i.length ? S`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><div class="plans">${i.map(({ floor: n, runs: i, openings: a, items: o }) => {
			let c = n.rooms.filter((e) => !e.outdoor), [l, u, d, f] = ee({ rooms: c });
			return S`<figure><svg viewBox=${`${l - .7} ${u - .7} ${d - l + 1.4} ${f - u + 1.4}`} role="img" aria-label=${n.name}>
      ${c.map((e) => t`<polygon points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>`)}${i.map((e) => t`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12}></line>`)}
      ${a.map(({ opening: n, x: i, y: a, run: o, from: c, to: l }) => {
				let u = Math.max((l - c) / 2, .3), d = r(n.entity);
				return t`<g class=${d}>${d === "open" ? t`<circle cx=${i} cy=${a} r="0.62"></circle>` : s}<line x1=${i - o.dir[0] * u} y1=${a - o.dir[1] * u} x2=${i + o.dir[0] * u} y2=${a + o.dir[1] * u}><title>${h(e, n.entity)}</title></line></g>`;
			})}
      ${o.map((n) => t`<g class=${r(n.entity)}><circle class="dot" cx=${n.x} cy=${n.y} r="0.2"><title>${h(e, n.entity)}</title></circle></g>`)}</svg><figcaption>${n.name}</figcaption></figure>`;
		})}</div>
      <p class="muted small legend"><i class="open"></i>${this.s("Open", "Open")}<i class="shut"></i>${this.s("Closed", "Dicht")}<i class="gone"></i>${this.s("Cannot be reached", "Niet bereikbaar")}</p></section>` : this.house && this.admin ? S`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><p class="muted">${this.s("Link the doors and windows to their sensors in Build house. Then you see here which one is open.", "Koppel in Huis bouwen de deuren en ramen aan hun sensor. Dan zie je hier welke open staat.")}</p></section>` : s;
	}
	get cameras() {
		return this.settings.cameras || [...new Set((this.house?.floors || []).flatMap((e) => e.items).map((e) => e.entity || "").filter((e) => e.startsWith("camera.")))];
	}
	cameraCard() {
		let e = this.hass.states, t = Object.keys(e).filter((e) => e.startsWith("camera.")).sort((t, n) => h(e, t).localeCompare(h(e, n))), n = this.cameras.filter((t) => e[t]), r = this.admin && t.length;
		return !n.length && !r ? s : S`<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Cameras", "Camera's")}${r && !this.chosen ? S`<button class="round plain" title=${this.s("Choose cameras", "Camera's kiezen")} aria-label=${this.s("Choose cameras", "Camera's kiezen")} @click=${() => this.chosen = [...n]}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : s}</h3>
      ${this.chosen ? S`<div class="choice">${t.map((t) => S`<label class="tick"><input type="checkbox" .checked=${this.chosen.includes(t)} @change=${(e) => this.chosen = e.target.checked ? [...this.chosen, t] : this.chosen.filter((e) => e !== t)}><span>${h(e, t)}<small class="muted">${t}</small></span></label>`)}</div><div class="row"><button class="primary" @click=${async () => {
			await this.save({
				...this.settings,
				cameras: this.chosen
			}) ? (this.chosen = void 0, this.notice = "") : this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
		}}>${this.s("Save", "Opslaan")}</button><button @click=${() => this.chosen = void 0}>${this.s("Cancel", "Annuleren")}</button></div>${this.notice ? S`<p role="alert">${this.notice}</p>` : s}` : n.length ? S`<div class="cameras">${n.map((t) => {
			let n = e[t].attributes.entity_picture, r = be(e, t);
			return S`<button class="camera" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
				bubbles: !0,
				composed: !0,
				detail: { entityId: t }
			}))}>${n && !r ? S`<img src=${`${n}${n.includes("?") ? "&" : "?"}t=${Math.floor(this.now / 1e4)}`} alt=${h(e, t)}>` : S`<ha-icon icon="mdi:cctv-off"></ha-icon>`}<span>${h(e, t)}</span></button>`;
		})}</div>` : S`<p class="muted">${this.s("No cameras chosen yet.", "Nog geen camera's gekozen.")}</p>`}</section>`;
	}
	pastCard() {
		if (!this.past?.length) return s;
		let e = this.hass.states;
		return S`<section class="card"><h3><ha-icon icon="mdi:history"></ha-icon>${this.s("What happened", "Wat is er gebeurd")}</h3><ul class="past">${this.past.slice(0, 12).map(({ at: t, state: n, by: r, sensors: i }) => {
			let a = b(n), o = i.map((t) => h(e, t)).join(", ");
			return S`<li class=${n === "triggered" ? "alarm" : ""}><ha-icon icon=${n === "triggered" ? "mdi:alarm-light" : n === "disarmed" ? "mdi:shield-off-outline" : n === "pending" ? "mdi:door-open" : a?.icon || "mdi:shield-lock"}></ha-icon><span>${n === "triggered" ? this.s("Alarm", "Alarm") : n === "disarmed" ? this.s("Switched off", "Uitgeschakeld") : n === "pending" ? this.s("Someone came in", "Iemand kwam binnen") : `${this.s("Switched on", "Ingeschakeld")}: ${a ? this.name(a) : ""}`}${o && (n === "triggered" || n === "pending") ? `: ${o}` : ""}${r ? ` (${r})` : ""}</span><time>${this.time(t)}</time></li>`;
		})}</ul></section>`;
	}
	alarmoButton() {
		return S`<button class="primary" @click=${() => {
			history.pushState(null, "", "/alarmo"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
		}}><ha-icon icon="mdi:cog-outline"></ha-icon>${this.s("Open the settings of Alarmo", "Instellingen van Alarmo openen")}</button>`;
	}
	missing() {
		return this.link.found === "searching" ? S`<div class="middle"><p class="muted" role="status">${this.s("Looking for the alarm…", "Alarm zoeken…")}</p></div>` : this.link.found === "wait" ? S`<section class="card lone"><h2>${this.s("The alarm is not ready yet", "Het alarm is nog niet klaar")}</h2><p class="muted">${this.s("Home Assistant or Alarmo may still be starting. This page keeps trying.", "Home Assistant of Alarmo start misschien nog op. Deze pagina blijft het proberen.")}</p></section>` : S`<section class="card lone"><h2>${this.s("Alarmo is not installed yet", "Alarmo is nog niet geïnstalleerd")}</h2><p>${this.s("Alarmo is the alarm center in Home Assistant: it guards the sensors and sets off the siren. This page is how you use it.", "Alarmo is de alarmcentrale in Home Assistant: die bewaakt de sensoren en zet de sirene aan. Met deze pagina bedien je hem.")}</p>
      ${this.admin ? S`<ol><li>${this.s("Open HACS, search for Alarmo and download it.", "Open HACS, zoek naar Alarmo en download het.")}</li><li>${this.s("Restart Home Assistant.", "Start Home Assistant opnieuw op.")}</li><li>${this.s("Go to Settings > Devices & services > Add integration, and choose Alarmo.", "Ga naar Instellingen > Apparaten & diensten > Integratie toevoegen, en kies Alarmo.")}</li><li>${this.s("Open Alarmo in the sidebar and add your sensors.", "Open Alarmo in de zijbalk en voeg je sensoren toe.")}</li></ol><button class="primary" @click=${() => void this.link.start()}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Look again", "Opnieuw zoeken")}</button>` : S`<p class="muted">${this.s("An administrator of Home Assistant can install it.", "Een beheerder van Home Assistant kan het installeren.")}</p>`}</section>`;
	}
	render() {
		let e = S`<h1><span class="title"><ha-icon icon="mdi:shield-home-outline"></ha-icon></span>${this.s("Alarm", "Alarm")}</h1>`;
		return this.link.found !== "yes" || !this.hass ? S`${e}${this.missing()}` : S`${e}<div class="grid"><div>${this.status()}${this.sensorCard()}</div><div><family-home-watch .hass=${this.hass} .alarm=${this.link.state} .settings=${this.settings} .sightings=${this.sightings} .admin=${this.admin} .twelve=${this.twelve} .language=${this.language} .save=${this.save}></family-home-watch>${this.planCard()}${this.cameraCard()}${this.pastCard()}${this.admin && Object.keys(this.link.sensors).length ? S`<p class="foot">${this.alarmoButton()}</p>` : s}</div></div>`;
	}
	static {
		this.styles = [
			y,
			_e,
			_`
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
x([p({ attribute: !1 })], O.prototype, "hass", void 0), x([p({ attribute: !1 })], O.prototype, "link", void 0), x([p({ attribute: !1 })], O.prototype, "house", void 0), x([p({ attribute: !1 })], O.prototype, "settings", void 0), x([p({ attribute: !1 })], O.prototype, "sightings", void 0), x([p({ type: Boolean })], O.prototype, "admin", void 0), x([p({ type: Boolean })], O.prototype, "twelve", void 0), x([p()], O.prototype, "language", void 0), x([p({ attribute: !1 })], O.prototype, "save", void 0), x([p({ type: Number })], O.prototype, "tick", void 0), x([u()], O.prototype, "asking", void 0), x([u()], O.prototype, "code", void 0), x([u()], O.prototype, "past", void 0), x([u()], O.prototype, "now", void 0), x([u()], O.prototype, "chosen", void 0), x([u()], O.prototype, "notice", void 0), O = x([a("family-home-alarm")], O);
// src/energy-data.ts
var k = (e) => e == null ? [] : Array.isArray(e) ? e : [e], Me = (e) => e.stat_rate || k(e.power)[0]?.stat_rate || e.power_config?.stat_rate || e.power_config?.stat_rate_from || void 0;
function Ne(e, t) {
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
		devices: [],
		water: [],
		waterCost: [],
		compensation: [],
		rows: [],
		forecasts: []
	}, r = t?.cost_sensors || {}, i = (e, t) => e.stat_cost || t && r[t] || void 0, a = (e, t, r, i) => {
		t && n.rows.push({
			kind: e,
			stat: t,
			...r ? { cost: r } : {},
			...i ? { name: i } : {}
		});
	};
	for (let t of e?.energy_sources || []) if (t.type === "grid") {
		let e = t.flow_from?.length ? t.flow_from : t.stat_energy_from ? [t] : [], o = t.flow_to?.length ? t.flow_to : t.stat_energy_to ? [t] : [];
		for (let t of e) {
			if (!t.stat_energy_from) continue;
			n.gridIn.push(t.stat_energy_from);
			let e = i(t, t.stat_energy_from);
			e && n.costIn.push(e), a("grid-in", t.stat_energy_from, e), n.price ??= t.entity_energy_price || t.number_energy_price || void 0;
		}
		for (let e of o) {
			if (!e.stat_energy_to) continue;
			n.gridOut.push(e.stat_energy_to);
			let t = e.stat_compensation || r[e.stat_energy_to] || void 0;
			t && n.compensation.push(t), a("grid-out", e.stat_energy_to, t);
		}
		n.power.grid ??= Me(t), n.power.gridOut ??= t.power_config?.stat_rate_to || void 0;
	} else if (t.type === "solar") {
		t.stat_energy_from && (n.solar.push(t.stat_energy_from), a("solar", t.stat_energy_from, void 0, t.name));
		let e = Me(t);
		e && n.power.solar.push(e), n.forecasts.push(...t.config_entry_solar_forecast || []);
	} else if (t.type === "battery") t.stat_energy_from && n.batteryOut.push(t.stat_energy_from), t.stat_energy_to && n.batteryIn.push(t.stat_energy_to), a("battery-out", t.stat_energy_from), a("battery-in", t.stat_energy_to), n.power.battery ??= Me(t);
	else if (t.type === "gas") {
		if (!t.stat_energy_from) continue;
		n.gas.push(t.stat_energy_from);
		let e = i(t, t.stat_energy_from);
		e && n.gasCost.push(e), a("gas", t.stat_energy_from, e), n.gasPrice ??= t.entity_energy_price || t.number_energy_price || void 0;
	} else if (t.type === "water") {
		if (!t.stat_energy_from) continue;
		n.water.push(t.stat_energy_from);
		let e = i(t, t.stat_energy_from);
		e && n.waterCost.push(e), a("water", t.stat_energy_from, e), n.waterPrice ??= t.entity_energy_price || t.number_energy_price || void 0;
	}
	n.forecasts = [...new Set(n.forecasts)];
	let o = (e?.device_consumption || []).map((e) => ({
		stat: e.stat_consumption,
		name: e.name || void 0,
		rate: e.stat_rate || void 0,
		parent: e.included_in_stat || void 0,
		children: []
	})), s = new Map(o.map((e) => [e.stat, e]));
	for (let e of o) {
		let t = e.parent && e.parent !== e.stat ? s.get(e.parent) : void 0;
		t && t.children.push(e);
	}
	return n.devices = o.filter((e) => !e.parent || !s.has(e.parent) || e.parent === e.stat), n;
}
function A(e, t = 0) {
	return e.flatMap((e) => [{
		device: e,
		depth: t
	}, ...A(e.children, t + 1)]);
}
function Pe(e) {
	let t = Math.max(0, e.gridIn + e.solar + e.batteryOut - e.gridOut - e.batteryIn), n = Math.max(0, Math.min(e.solar - e.gridOut - e.batteryIn, t)), r = Math.min(e.gridIn, t);
	return {
		home: t,
		solarHome: n,
		fromGrid: r,
		net: e.gridIn - e.gridOut,
		solarUsed: e.solar > 0 ? Math.min(Math.max((e.solar - e.gridOut) / e.solar, 0), 1) : void 0,
		selfSufficient: t > 0 ? Math.min(Math.max(1 - r / t, 0), 1) : void 0
	};
}
var j = (e, t, n) => {
	let r = F(e, t);
	return n.map((e) => r.get(e.getTime()) ?? 0);
};
function M(e, t, n = /* @__PURE__ */ new Date()) {
	let r = new Date(n);
	return e === "day" ? r.setDate(r.getDate() + t) : e === "week" ? r.setDate(r.getDate() + t * 7) : e === "month" ? (r.setDate(1), r.setMonth(r.getMonth() + t)) : (r.setMonth(0, 1), r.setFullYear(r.getFullYear() + t)), qe(e, r);
}
function Fe(e) {
	return Object.keys(e).sort().find((t) => t.startsWith("sensor.") && e[t]?.attributes.unit_of_measurement === "%" && /fossil|grid_fossil|fossiel/.test(t));
}
function Ie(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) for (let [t, i] of Object.entries(e?.[r]?.wh_hours || {})) {
		let e = Date.parse(t);
		if (Number.isFinite(e) && Number.isFinite(i)) {
			let t = Math.floor(e / 36e5) * 36e5;
			n.set(t, (n.get(t) || 0) + i / 1e3);
		}
	}
	return n;
}
var Le = [
	"unavailable",
	"unknown",
	""
], N = (e) => {
	if (!e || Le.includes(e.state)) return;
	let t = Number(e.state);
	if (!Number.isFinite(t)) return;
	let n = String(e.attributes.unit_of_measurement || "W");
	return n === "kW" ? t * 1e3 : n === "MW" ? t * 1e6 : t;
}, Re = (e) => !!e && e.entity_id.startsWith("sensor.") && (e.attributes.device_class === "power" || ["W", "kW"].includes(e.attributes.unit_of_measurement));
function ze(e, t, n) {
	if (e.power.grid) return {
		grid: e.power.grid,
		gridOut: e.power.gridOut
	};
	let r = n?.entities?.[e.gridIn[0]]?.device_id;
	if (!r) return {};
	let i = Object.keys(t).filter((e) => n?.entities?.[e]?.device_id === r && Re(t[e]) && !/phase|_l[123](_|$)|fase/.test(e));
	return {
		grid: i.find((e) => /consum|deliver.*to.*client|afname|verbruik|import|usage/.test(e)) || i.find((e) => !/produc|return|teruglever|export|injection/.test(e)),
		gridOut: i.find((e) => /produc|return|teruglever|export|injection/.test(e))
	};
}
function Be(e, t, n) {
	let r = ze(e, t, n), i = N(t[r.grid || ""]) ?? void 0, a = N(t[r.gridOut || ""]) ?? 0, o = e.power.solar.reduce((e, n) => e + Math.max(0, N(t[n]) ?? 0), 0), s = N(t[e.power.battery || ""]) ?? 0, c = i === void 0 ? void 0 : i - a;
	return {
		grid: c,
		solar: e.power.solar.length ? o : void 0,
		battery: e.power.battery ? s : void 0,
		home: c === void 0 ? void 0 : Math.max(0, c + o + s)
	};
}
function Ve(e, t) {
	if (typeof e == "number") return e;
	let n = e ? t[e] : void 0;
	if (!n || Le.includes(n.state)) return;
	let r = Number(n.state);
	return Number.isFinite(r) ? r : void 0;
}
function He(e) {
	if (!e) return [];
	let t = e.attributes, n = [], r = (e, t, r, i = 1) => {
		let a = typeof e == "number" ? e : Date.parse(String(e)), o = Number(r) * i;
		Number.isFinite(a) && Number.isFinite(o) && n.push({
			start: a,
			end: typeof t == "number" ? t : Number.isFinite(Date.parse(String(t))) ? Date.parse(String(t)) : NaN,
			price: o
		});
	};
	for (let e of ["raw_today", "raw_tomorrow"]) for (let n of k(t[e])) r(n?.start, n?.end, n?.value);
	if (!n.length) for (let e of [
		"prices_today",
		"prices_tomorrow",
		"prices"
	]) for (let n of k(t[e])) r(n?.time ?? n?.from ?? n?.start ?? n?.startsAt, n?.till ?? n?.end, n?.price ?? n?.value ?? n?.total);
	if (!n.length) for (let e of [
		"today_prices",
		"tomorrow_prices",
		"today",
		"tomorrow"
	]) for (let n of k(t[e])) n && typeof n == "object" && r(n.time ?? n.from ?? n.start ?? n.startsAt ?? n.datetime, n.till ?? n.end, n.price ?? n.value ?? n.total);
	if (!n.length) for (let e of k(t.forecast)) e && typeof e == "object" && r(e.datetime ?? e.start, e.end, e.electricity_price ?? e.price, e.electricity_price !== void 0 && Math.abs(Number(e.electricity_price)) > 1e3 ? 1e-7 : 1);
	n.sort((e, t) => e.start - t.start);
	for (let e = 0; e < n.length; e++) Number.isFinite(n[e].end) || (n[e].end = n[e + 1]?.start ?? n[e].start + 36e5);
	return n.filter((e, t) => t === 0 || e.start !== n[t - 1].start);
}
function Ue(e, t, n = Date.now()) {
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
var P = (e) => typeof e == "number" ? e : Date.parse(e);
function F(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) for (let t of e[r] || []) t.change != null && n.set(P(t.start), (n.get(P(t.start)) || 0) + t.change);
	return n;
}
var I = (e, t, n = -Infinity, r = Infinity) => {
	let i = 0, a = !1;
	for (let [o, s] of F(e, t)) o >= n && o < r && (i += s, a = !0);
	return a ? i : void 0;
};
function We(e, t, n = [], r = []) {
	let i = F(e, t), a = F(e, n), o = F(e, r), s = [];
	for (let [e, t] of i) {
		let n = new Date(e).getHours();
		n >= 1 && n < 5 && s.push(t + (a.get(e) || 0) - (o.get(e) || 0));
	}
	if (!(s.length < 3)) return s.sort((e, t) => e - t), Math.max(0, s[Math.min(1, s.length - 1)] * 1e3);
}
function Ge(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = (e) => {
		let t = n?.entities?.[e];
		return t?.area_id || (t?.device_id ? n?.devices?.[t.device_id]?.area_id : void 0) || void 0;
	}, o = /* @__PURE__ */ new Map();
	for (let e of Object.keys(t)) {
		let i = t[e], s = n?.entities?.[e];
		if (!Re(i) || r.includes(e) || s?.hidden || s?.entity_category) continue;
		let c = a(e), l = N(i);
		!c || l === void 0 || l <= 0 || o.set(c, (o.get(c) || 0) + l);
	}
	for (let t of e) t.area && o.has(t.area) && i.set(t.id, o.get(t.area));
	return i;
}
function Ke(e, t, n, r, i = 6) {
	let a = (e, r) => {
		let i = n?.devices?.[n?.entities?.[e]?.device_id || ""];
		return r || i?.name_by_user || i?.name || String(t[e]?.attributes.friendly_name || e);
	}, o = e.devices.filter((e) => e.rate).map((e) => ({
		entity: e.rate,
		name: a(e.rate, e.name),
		watts: N(t[e.rate]) ?? 0
	}));
	o.length || (o = Object.keys(t).filter((e) => Re(t[e]) && !r.includes(e) && !n?.entities?.[e]?.hidden && !n?.entities?.[e]?.entity_category).map((e) => ({
		entity: e,
		name: a(e),
		watts: N(t[e]) ?? 0
	})));
	let s = /* @__PURE__ */ new Set();
	return o.filter((e) => e.watts > .5).sort((e, t) => t.watts - e.watts).filter((e) => {
		let t = n?.entities?.[e.entity]?.device_id || e.entity;
		return !s.has(t) && (s.add(t), !0);
	}).slice(0, i);
}
function qe(e, t = /* @__PURE__ */ new Date()) {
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
function Je(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = i?.filter((e) => P(e.start) < t).map((e) => {
		let n = P(e.start), r = e.end === void 0 ? NaN : P(e.end);
		return e.change != null && r > t ? {
			...e,
			change: e.change * (t - n) / (r - n)
		} : e;
	});
	return n;
}
var Ye = (e, t) => e !== void 0 && t > .01 ? e / t : void 0;
function Xe(e, t, n, r) {
	let i = /* @__PURE__ */ new Set([...t.rows.map((e) => e.stat), ...A(t.devices).map((e) => e.device.stat)]), a = (e) => r?.entities?.[e]?.device_id || void 0, o = new Set([...i].map(a).filter(Boolean)), s = /* @__PURE__ */ new Map(), c = (e) => +!!/today|daily|yesterday|week|month|year|vandaag|gisteren|maand|jaar|cost|return|export|produc|teruglever/.test(e);
	for (let { statistic_id: t, has_sum: l, unit_class: u } of e || []) {
		let e = r?.entities?.[t], d = a(t);
		if (!t.startsWith("sensor.") || l === !1 || u !== "energy" || i.has(t) || e?.hidden || !n[t] || d && o.has(d)) continue;
		let f = d || t, p = s.get(f);
		(!p || c(t) < c(p) || c(t) === c(p) && t.length < p.length) && s.set(f, t);
	}
	return [...s].map(([e, t]) => {
		let i = r?.devices?.[e];
		return {
			stat: t,
			name: i?.name_by_user || i?.name || String(n[t]?.attributes.friendly_name || t)
		};
	}).sort((e, t) => e.name.localeCompare(t.name));
}
function Ze(e, t) {
	let n = (e) => {
		if (e === void 0) return "";
		if (typeof e == "number") {
			let n = String(Math.round(e * 1e3) / 1e3);
			return t ? n.replace(".", ",") : n;
		}
		let n = /^[=+@-]/.test(e) ? `'${e}` : e;
		return /[";,\n]/.test(n) ? `"${n.replace(/"/g, "\"\"")}"` : n;
	};
	return `\ufeff${e.map((e) => e.map(n).join(t ? ";" : ",")).join("\r\n")}\r\n`;
}
// src/energy-page.ts
var L = "sensor.family_home_gas_heating", R = "sensor.family_home_gas_hot_water", z = (e = /* @__PURE__ */ new Date()) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), B = (e) => {
	let t = 0;
	for (let n of e) t += n;
	return t;
}, Qe = [
	"var(--amber)",
	"#f6c453",
	"#e8a33b",
	"#ffd98a"
], $e = [
	"#60a5fa",
	"#34d399",
	"#f472b6",
	"#a78bfa",
	"#fbbf24",
	"#22d3ee",
	"#fb7185",
	"#a3e635"
], V = class extends o {
	constructor(...e) {
		super(...e), this.language = "en", this.hours = {}, this.months = {}, this.now_ = {}, this.prior = {}, this.tab = "overview", this.period = "day", this.at = /* @__PURE__ */ new Date(), this.compare = !1, this.failed = !1, this.busy = !1, this.turn = 0, this.timer = 0, this.loading = !1;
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
	kwh(e) {
		let t = Math.abs(e);
		return `${this.n(e, t < 10 ? 2 : +(t < 1e3))} kWh`;
	}
	get meters() {
		return Ne(this.prefs, this.info);
	}
	get range() {
		return qe(this.period, this.at);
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
			this.listed = await this.hass.callWS({
				type: "recorder/list_statistic_ids",
				statistic_type: "sum"
			}).catch(() => null), this.prefs = e, this.info = t, await this.loadStats();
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
			types: ["change"],
			units: { energy: "kWh" }
		});
	}
	others() {
		return Xe(this.listed, this.meters, this.hass.states, this.hass);
	}
	ids() {
		let e = this.meters;
		return [
			...e.gridIn,
			...e.gridOut,
			...e.solar,
			...e.gas,
			...e.costIn,
			...e.gasCost,
			...e.batteryIn,
			...e.batteryOut,
			...e.water,
			...e.waterCost,
			...e.compensation,
			...A(e.devices).map((e) => e.device.stat),
			...this.others().map((e) => e.stat),
			L,
			R
		];
	}
	async loadStats() {
		if (!this.hass || !this.prefs) return;
		let e = this.meters, t = /* @__PURE__ */ new Date(), n = z(t);
		n.setDate(n.getDate() - 7);
		let r = new Date(t.getFullYear(), 0, 1), i = new Date(t.getTime() + 36e5);
		try {
			[this.hours, this.months] = await Promise.all([this.stats(n, i, "hour", [
				...e.gridIn,
				...e.gridOut,
				...e.solar,
				...e.gas,
				...e.costIn,
				...e.gasCost,
				...e.batteryIn,
				...e.batteryOut
			]), this.stats(r, i, "month", [
				...e.gas,
				L,
				R
			])]), await this.loadPeriod(), this.failed = !1;
		} catch {
			this.failed = !0;
		}
	}
	async loadPeriod() {
		let e = ++this.turn, t = this.meters, n = this.range, r = M(this.period, -1, this.at), i = this.ids(), a = Fe(this.hass.states), [o, s, c, l] = await Promise.all([
			this.stats(n.start, n.end, n.step, i),
			this.stats(r.start, r.end, r.step, i),
			a && t.gridIn.length ? this.hass.callWS({
				type: "energy/fossil_energy_consumption",
				start_time: n.start.toISOString(),
				end_time: n.end.toISOString(),
				energy_statistic_ids: t.gridIn,
				co2_statistic_id: a,
				period: n.step === "month" ? "month" : n.step
			}).catch(() => void 0) : void 0,
			t.forecasts.length && this.period === "day" ? this.hass.callWS({ type: "energy/solar_forecast" }).catch(() => void 0) : void 0
		]);
		e === this.turn && (this.now_ = o, this.prior = s, this.fossil = c ? new Map(Object.entries(c).map(([e, t]) => [Number.isFinite(Number(e)) ? Number(e) : Date.parse(e), t])) : void 0, this.forecast = l ? Ie(l, t.forecasts) : void 0);
	}
	async go(e) {
		e.period && (this.period = e.period), e.at && (this.at = e.at), this.busy = !0;
		try {
			await this.loadPeriod(), this.failed = !1;
		} catch {
			this.failed = !0;
		} finally {
			this.busy = !1;
		}
	}
	used(e, t, n) {
		let r = this.meters, i = (r) => I(e, r, t, n) ?? 0;
		return I(e, r.gridIn, t, n) === void 0 ? void 0 : i(r.gridIn) + i(r.solar) - i(r.gridOut) + i(r.batteryOut) - i(r.batteryIn);
	}
	cost(e, t, n, r, i, a, o = []) {
		if (t.length) return I(e, t, i, a);
		if (typeof r == "number") return n === void 0 ? void 0 : n * r;
		let s = r ? He(this.hass.states[r]) : [];
		if (!s.length || !o.length) return;
		let c = 0;
		for (let [t, n] of F(e, o)) {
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
		let t = e ? He(this.hass.states[e]) : [];
		return t.length ? t.reduce((e, t) => e + t.price, 0) / t.length : Ve(e, this.hass.states);
	}
	totals(e) {
		let t = this.meters, n = (t) => I(e, t) ?? 0, r = {
			gridIn: n(t.gridIn),
			gridOut: n(t.gridOut),
			solar: n(t.solar),
			batteryIn: n(t.batteryIn),
			batteryOut: n(t.batteryOut),
			gas: n(t.gas),
			water: n(t.water)
		}, i = t.gridIn.length ? this.cost(e, t.costIn, r.gridIn, t.price, void 0, void 0, t.gridIn) : void 0, a = t.compensation.length ? I(e, t.compensation) : void 0;
		return {
			...r,
			...Pe(r),
			elCost: i,
			back: a,
			gasCost: t.gas.length ? this.cost(e, t.gasCost, r.gas, t.gasPrice) : void 0,
			waterCost: t.water.length ? this.cost(e, t.waterCost, r.water, t.waterPrice) : void 0,
			any: I(e, [
				...t.gridIn,
				...t.gas,
				...t.water,
				...t.solar
			]) !== void 0
		};
	}
	unit(e, t) {
		let n = this.hass.states[e]?.attributes.unit_of_measurement;
		return typeof n == "string" && n ? /^[kMGT]?(Wh|J|cal)$/.test(n) ? "kWh" : n : t;
	}
	name(e, t) {
		return t || h(this.hass.states, e) || e;
	}
	render() {
		if (!this.hass) return s;
		let e = S`<span class="title"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>${this.s("Energy", "Energie")}`;
		if (this.prefs === void 0) return S`<h1>${e}</h1><p class="muted">${this.s("Loading…", "Laden…")}</p>`;
		let t = this.meters;
		if (!t.gridIn.length && !t.gas.length && !t.solar.length && !t.water.length) return S`<h1>${e}</h1><section class="card lone"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("Set up the Energy dashboard first", "Stel eerst het Energie-dashboard in")}</h3><p>${this.s("This page uses the meters of the Energy dashboard of Home Assistant: the grid (your smart meter), solar panels, gas and devices. Nothing needs to be set up twice.", "Deze pagina gebruikt de meters van het Energie-dashboard van Home Assistant: het net (je slimme meter), zonnepanelen, gas en apparaten. Je hoeft niets dubbel in te stellen.")}</p><a class="button primary" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>`;
		let n = [
			[
				"overview",
				"mdi:view-dashboard-outline",
				this.s("Overview", "Overzicht"),
				!0
			],
			[
				"electricity",
				"mdi:lightning-bolt",
				this.s("Electricity", "Stroom"),
				!!(t.gridIn.length || t.solar.length)
			],
			[
				"gas",
				"mdi:fire",
				"Gas",
				!!t.gas.length
			],
			[
				"water",
				"mdi:water",
				this.s("Water", "Water"),
				!!t.water.length
			],
			[
				"devices",
				"mdi:power-plug-outline",
				this.s("Devices", "Apparaten"),
				!0
			]
		], r = n.find(([e, , , t]) => e === this.tab && t) ? this.tab : "overview";
		return S`<h1>${e}<a class="settings" href="/config/energy" title=${this.s("Energy settings of Home Assistant", "Energie-instellingen van Home Assistant")}><ha-icon icon="mdi:cog-outline"></ha-icon></a></h1>
      <div class="top"><nav class="pages" role="tablist" aria-label=${this.s("Energy", "Energie")}>${n.filter(([, , , e]) => e).map(([e, t, n]) => S`<button role="tab" aria-selected=${r === e} class=${r === e ? "active" : ""} @click=${() => {
			this.tab = e;
		}}><ha-icon icon=${t}></ha-icon>${n}</button>`)}</nav>${this.picker()}</div>
      ${this.failed ? S`<p class="problem" role="alert">${this.s("The history could not be read. It tries again in a few minutes.", "De geschiedenis kon niet worden gelezen. Over een paar minuten opnieuw.")}</p>` : s}
      <div class=${this.busy ? "body busy" : "body"} aria-busy=${this.busy}>${r === "overview" ? this.overview() : r === "electricity" ? this.electricity() : r === "gas" ? this.gas() : r === "water" ? this.water() : this.devicesTab()}</div>`;
	}
	picker() {
		let e = this.range, t = /* @__PURE__ */ new Date(), n = t >= e.start && t < e.end, r = /* @__PURE__ */ new Date(e.end.getTime() - 1), i = this.period === "day" ? e.start.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long",
			...e.start.getFullYear() === t.getFullYear() ? {} : { year: "numeric" }
		}) : this.period === "week" ? `${e.start.toLocaleDateString(this.language, {
			day: "numeric",
			month: "short"
		})} – ${r.toLocaleDateString(this.language, {
			day: "numeric",
			month: "short",
			...r.getFullYear() === t.getFullYear() ? {} : { year: "numeric" }
		})}` : this.period === "month" ? e.start.toLocaleDateString(this.language, {
			month: "long",
			year: "numeric"
		}) : String(e.start.getFullYear()), a = [
			["day", this.s("Day", "Dag")],
			["week", this.s("Week", "Week")],
			["month", this.s("Month", "Maand")],
			["year", this.s("Year", "Jaar")]
		];
		return S`<div class="picker"><span class="tabs" role="group" aria-label=${this.s("Period", "Periode")}>${a.map(([e, t]) => S`<button class=${this.period === e ? "active" : ""} aria-pressed=${this.period === e} @click=${() => void this.go({ period: e })}>${t}</button>`)}</span>
      <span class="when"><button class="round" aria-label=${this.s("Earlier", "Eerder")} @click=${() => void this.go({ at: M(this.period, -1, this.at).start })}><ha-icon icon="mdi:chevron-left"></ha-icon></button><b>${i}</b><button class="round" aria-label=${this.s("Later", "Later")} ?disabled=${n} @click=${() => void this.go({ at: M(this.period, 1, this.at).start })}><ha-icon icon="mdi:chevron-right"></ha-icon></button>${n ? s : S`<button class="now-btn" @click=${() => void this.go({ at: /* @__PURE__ */ new Date() })}>${this.s("Now", "Nu")}</button>`}</span>
      <label class="compare"><input type="checkbox" .checked=${this.compare} @change=${(e) => {
			this.compare = e.target.checked;
		}}>${this.s("Compare with before", "Vergelijk met ervoor")}</label><button class="round" title=${this.s("Download for a spreadsheet", "Downloaden voor Excel")} aria-label=${this.s("Download for a spreadsheet", "Downloaden voor Excel")} @click=${() => this.download()}><ha-icon icon="mdi:download"></ha-icon></button></div>`;
	}
	get current() {
		let e = this.range, t = /* @__PURE__ */ new Date();
		return t >= e.start && t < e.end;
	}
	beforeName() {
		return {
			day: this.s("the day before", "de dag ervoor"),
			week: this.s("the week before", "de week ervoor"),
			month: this.s("the month before", "de maand ervoor"),
			year: this.s("the year before", "het jaar ervoor")
		}[this.period];
	}
	delta(e, t, n = !0) {
		if (e === void 0 || t === void 0 || Math.abs(t) < 1e-6) return s;
		let r = Math.round((e / t - 1) * 100);
		return Math.abs(r) < 2 ? S`<small class="same">${this.s(`same as ${this.beforeName()}`, `gelijk aan ${this.beforeName()}`)}</small>` : S`<small class=${(n ? r < 0 : r > 0) ? "less" : "more"}>${r < 0 ? "▼" : "▲"} ${Math.abs(r)}% ${this.s(`than ${this.beforeName()}`, `t.o.v. ${this.beforeName()}`)}</small>`;
	}
	beforeSoFar() {
		return this.current ? Je(this.prior, M(this.period, -1, this.at).start.getTime() + (Math.floor(Date.now() / 36e5) * 36e5 - this.range.start.getTime())) : this.prior;
	}
	label(e, t) {
		let n = this.range;
		return n.step === "hour" ? t % 3 ? "" : `${e.getHours()}` : n.step === "month" ? e.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? e.toLocaleDateString(this.language, { weekday: "short" }) : (t + 1) % 5 && t ? "" : `${e.getDate()}`;
	}
	chart(e, t, n, r, i, a = "") {
		let o = this.range, c = o.slots, l = r && c.map((e, t) => r[t] ?? 0), u = i && c.map((e, t) => i[t] ?? 0), d = c.map((t, n) => B(e.filter((e) => !e.below).map((e) => Math.max(0, e.values[n])))), f = c.map((t, n) => B(e.filter((e) => e.below).map((e) => Math.max(0, e.values[n])))), p = Math.max(1e-6, ...d, ...l || [], ...u || []), m = Math.max(0, ...f), h = m ? p / (p + m) : 1, g = o.step !== "hour", ee = (r) => [
			`${this.slotName(c[r])}`,
			...e.filter((e) => e.values[r]).map((e) => `${e.name}: ${this.n(e.values[r], n)} ${t}`),
			...l ? [`${this.s("Before", "Ervoor")}: ${this.n(l[r], n)} ${t}`] : [],
			...u && u[r] ? [`${this.s("Forecast", "Verwachting")}: ${this.n(u[r], n)} ${t}`] : []
		].join("\n");
		return S`<div class="chart" role="img" aria-label=${a}><div class="scale"><small>${this.n(p, +(p < 10))} ${t}</small>${m ? S`<small style=${`top:${h * 100}%`}>0</small><small class="low">−${this.n(m, +(m < 10))}</small>` : s}</div>
      <div class="cols">${c.map((t, n) => S`<button class=${`c ${g ? "drill" : ""} ${t.getTime() <= Date.now() && t.getTime() + 36e5 > Date.now() && o.step === "hour" ? "here" : ""}`} title=${ee(n)} aria-label=${ee(n).replace(/\n/g, ", ")} tabindex=${g ? 0 : -1} @click=${() => {
			g && this.go({
				period: o.step === "month" ? "month" : "day",
				at: t
			});
		}}>
        <span class="up" style=${`height:${h * 100}%`}>${e.filter((e) => !e.below).map((e) => S`<i style=${`height:${Math.max(0, e.values[n]) / p * 100}%;background:${e.tone}`}></i>`)}${l ? S`<em class="ghost" style=${`bottom:${l[n] / p * 100}%`}></em>` : s}${u && u[n] ? S`<em class="line" style=${`bottom:${u[n] / p * 100}%`}></em>` : s}</span>
        ${m ? S`<span class="down" style=${`height:${(1 - h) * 100}%`}>${e.filter((e) => e.below).map((e) => S`<i style=${`height:${Math.max(0, e.values[n]) / m * 100}%;background:${e.tone}`}></i>`)}</span>` : s}
        <small>${this.label(t, n)}</small></button>`)}</div></div>
      <div class="legend">${e.map((e) => S`<span><i style=${`background:${e.tone}`}></i>${e.name} <b>${this.n(B(e.values), n)} ${t}</b></span>`)}${l ? S`<span><i class="ghost-key"></i>${this.beforeName()} <b>${this.n(B(l), n)} ${t}</b></span>` : s}${u ? S`<span><i class="line-key"></i>${this.s("Forecast", "Verwachting")} <b>${this.n(B(u), n)} ${t}</b></span>` : s}</div>`;
	}
	slotName(e) {
		let t = this.range.step;
		return t === "hour" ? `${this.time(e.getTime())}` : t === "day" ? e.toLocaleDateString(this.language, {
			weekday: "short",
			day: "numeric",
			month: "short"
		}) : e.toLocaleDateString(this.language, {
			month: "long",
			year: "numeric"
		});
	}
	ghostOf(e, t = 1) {
		if (!this.compare) return;
		let n = M(this.period, -1, this.at), r = j(this.prior, e, n.slots);
		return this.range.slots.map((e, n) => (r[n] ?? 0) * t);
	}
	overview() {
		let e = this.meters;
		return S`<div class="grid">
      <div class="wide2">${this.now()}</div>${this.summary()}
      ${e.gridIn.length || e.solar.length ? S`<div class="wide2">${this.distribution()}</div>${this.gauges()}` : s}
      <div class="wide2">${this.deviceCard()}</div>${this.highlights()}
      <div class="wide3">${this.together()}</div>
      ${this.priceCard() ?? s}${this.users()}
      ${this.rooms()}${this.gasCard()}${this.always()}</div>`;
	}
	summary() {
		let e = this.meters, t = this.totals(this.now_), n = this.totals(this.beforeSoFar()), r = (e, t, n, r, i, a, o, c = !0, l = "") => S`<div class="tile"><span class="label"><ha-icon icon=${e} style=${`color:${t}`}></ha-icon>${n}</span><b class="value">${r === void 0 ? "—" : this.n(r, i === "kWh" ? 1 : i === "L" ? 0 : 2)} <span>${i}</span></b>${a === void 0 ? s : S`<small class="muted">${l}${this.money(a)}</small>`}${this.delta(r, o, c)}</div>`, i = t.elCost === void 0 ? void 0 : t.elCost - (t.back ?? 0), a = [
			e.gridIn.length ? i : 0,
			e.gas.length ? t.gasCost : 0,
			e.water.length ? t.waterCost : 0
		], o = a.every((e) => e !== void 0) ? B(a) : void 0, c = this.range, l = this.current ? (Date.now() - c.start.getTime()) / (c.end.getTime() - c.start.getTime()) : 1, u = {
			day: this.s("This day", "Deze dag"),
			week: this.s("This week", "Deze week"),
			month: this.s("This month", "Deze maand"),
			year: this.s("This year", "Dit jaar")
		}[this.period];
		return S`<section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.current ? u : this.s("In this period", "In deze periode")}</h3>
      <div class="tiles wrap">${e.gridIn.length ? r("mdi:lightning-bolt", "var(--blue)", this.s("Used", "Verbruik"), t.any ? t.home : void 0, "kWh", i, n.home) : s}
        ${e.gridOut.length ? r("mdi:transmission-tower-export", "var(--green)", this.s("Back to grid", "Teruggeleverd"), t.gridOut, "kWh", t.back, n.gridOut, !1, "+ ") : s}
        ${e.solar.length ? r("mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), t.solar, "kWh", void 0, n.solar, !1) : s}
        ${e.gas.length ? r("mdi:fire", "var(--gas)", "Gas", t.gas, this.unit(e.gas[0], "m³"), t.gasCost, n.gas) : s}
        ${e.water.length ? r("mdi:water", "#38bdf8", this.s("Water", "Water"), t.water, this.unit(e.water[0], "L"), t.waterCost, n.water) : s}</div>
      ${o === void 0 ? S`<p class="muted small">${this.s("Add prices in the Energy settings to see the costs.", "Voeg prijzen toe in de Energie-instellingen om de kosten te zien.")}</p>` : S`<p class="line"><span>${this.s("Costs", "Kosten")}${this.current ? ` ${this.s("so far", "tot nu")}` : ""}</span><b class="sum">${this.money(o)}</b></p>${this.current && l > .04 && this.period !== "day" ? S`<p class="line small"><span class="muted">${this.s("Expected for the whole period", "Verwacht voor de hele periode")}</span><b>${this.money(o / l)}</b></p>` : s}`}</section>`;
	}
	distribution() {
		let e = this.meters, n = this.totals(this.now_), r = Math.max(0, Math.min(n.gridOut, n.solar)), i = Math.max(0, Math.min(n.batteryIn, n.solar - r)), a = Math.max(0, n.batteryIn - i), o = (e, t, n, r, i) => S`<div class=${`dn ${e}`} style=${`--c:${n}`}><span class="ring"><ha-icon icon=${t}></ha-icon></span><b>${i[0]}</b>${i.slice(1).map((e) => S`<small>${e}</small>`)}<small class="nm">${r}</small></div>`, c = (e, n, r, i) => t`<path d=${e} class=${r ? "on" : ""} style=${`--c:${n}`}></path>${r && i ? t`` : s}`, l = !!(e.batteryIn.length || e.batteryOut.length), u = !!e.solar.length;
		return S`<section class="card"><h3><ha-icon icon="mdi:transit-connection-variant"></ha-icon>${this.s("Where it came from and went", "Waar het vandaan kwam en heen ging")}</h3>
      <div class="dist">
        <svg viewBox="0 0 300 396" preserveAspectRatio="none" aria-hidden="true">
          ${u ? c("M150 100 L150 168", "var(--amber)", n.solarHome > .01) : s}
          ${u && e.gridOut.length ? c("M150 29 Q 50 29 50 168", "var(--amber)", r > .01) : s}
          ${u && l ? c("M150 29 Q 250 29 250 168", "var(--amber)", i > .01) : s}
          ${e.gridIn.length ? c("M50 168 L150 168", "var(--blue)", n.fromGrid > .01) : s}
          ${l ? c("M250 168 L150 168", "var(--violet)", n.batteryOut > .01) : s}
          ${l && a > .01 ? c("M50 168 Q 150 262 250 168", "var(--violet)", !0) : s}
          ${e.gas.length ? c("M50 293 L150 168", "var(--gas)", n.gas > 0) : s}
          ${e.water.length ? c("M250 293 L150 168", "#38bdf8", n.water > 0) : s}
        </svg>
        ${u ? o("d-sun", "mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), [this.kwh(n.solar)]) : s}
        ${e.gridIn.length ? o("d-grid", "mdi:transmission-tower", "var(--blue)", this.s("Grid", "Net"), [`↓ ${this.kwh(n.gridIn)}`, ...e.gridOut.length ? [`↑ ${this.kwh(n.gridOut)}`] : []]) : s}
        ${o("d-home", "mdi:home", "var(--green)", this.s("House", "Huis"), [this.kwh(n.home), ...u ? [`${this.s("sun", "zon")} ${this.kwh(n.solarHome)}`] : []])}
        ${l ? o("d-battery", "mdi:home-battery", "var(--violet)", this.s("Battery", "Batterij"), [`↓ ${this.kwh(n.batteryIn)}`, `↑ ${this.kwh(n.batteryOut)}`]) : s}
        ${e.gas.length ? o("d-gas", "mdi:fire", "var(--gas)", "Gas", [`${this.n(n.gas, 2)} ${this.unit(e.gas[0], "m³")}`]) : s}
        ${e.water.length ? o("d-water", "mdi:water", "#38bdf8", this.s("Water", "Water"), [`${this.n(n.water, 0)} ${this.unit(e.water[0], "L")}`]) : s}
      </div></section>`;
	}
	gauge(e, n, r, i, a) {
		let o = n === void 0 ? 0 : Math.min(Math.max(n, 0), 1), c = Math.PI * (1 - o), l = 50 + 40 * Math.cos(c), u = 50 - 40 * Math.sin(c);
		return S`<div class="gauge" title=${a}><svg viewBox="0 0 100 58" role="img" aria-label=${`${e}: ${n === void 0 ? "—" : `${Math.round(o * 100)}%`}`}><path d="M10 50 A40 40 0 0 1 90 50" class="track"></path>${n !== void 0 && o > .001 ? t`<path d=${`M10 50 A40 40 0 0 1 ${l.toFixed(2)} ${u.toFixed(2)}`} style=${`stroke:${r}`} class="fill"></path>` : s}<text x="50" y="47" text-anchor="middle">${n === void 0 ? "—" : `${Math.round(o * 100)}%`}</text></svg><b>${e}</b><small>${i}</small></div>`;
	}
	gauges() {
		let e = this.meters, t = this.totals(this.now_), n = this.fossil ? B(this.fossil.values()) : void 0, r = n !== void 0 && t.gridIn > 0 ? Math.max(0, 1 - n / t.gridIn) : void 0, i = t.net, a = [];
		return (e.solar.length || e.batteryOut.length) && a.push(this.gauge(this.s("Self-sufficient", "Zelfvoorzienend"), t.selfSufficient, "var(--green)", this.s("of the use not from the grid", "van het verbruik niet van het net"), this.s("How much of what the house used came from your own sun or battery.", "Hoeveel van wat het huis gebruikte uit eigen zon of batterij kwam."))), e.solar.length && a.push(this.gauge(this.s("Solar used", "Zon zelf gebruikt"), t.solarUsed, "var(--amber)", this.s("of the sun used in the house", "van de zon in huis gebruikt"), this.s("How much of the solar energy the house used itself, instead of sending it back.", "Hoeveel van de zonne-energie het huis zelf gebruikte in plaats van terug te leveren."))), e.gridOut.length && a.push(this.gauge(this.s("Grid neutral", "Netneutraal"), t.gridIn + t.gridOut > 0 ? t.gridOut / Math.max(t.gridIn, 1e-6) : void 0, "var(--blue)", i >= 0 ? this.s(`net ${this.kwh(i)} taken`, `netto ${this.kwh(i)} afgenomen`) : this.s(`net ${this.kwh(-i)} back`, `netto ${this.kwh(-i)} teruggeleverd`), this.s("100% means as much went back to the grid as came from it.", "100% betekent dat er evenveel terugging naar het net als ervan kwam."))), r !== void 0 && a.push(this.gauge(this.s("Low-carbon", "CO₂-arm"), r, "#34d399", this.s(`${this.kwh(t.gridIn * r)} of the grid`, `${this.kwh(t.gridIn * r)} van het net`), this.s("How much of the electricity from the grid was not made with fossil fuel.", "Hoeveel van de stroom van het net niet met fossiele brandstof is gemaakt."))), a.length ? S`<section class="card"><h3><ha-icon icon="mdi:gauge"></ha-icon>${this.s("How self-sufficient", "Hoe zelfvoorzienend")}</h3><div class="gauges">${a}</div>${r === void 0 && e.gridIn.length ? S`<p class="muted small">${this.s("Add the Electricity Maps (CO2 Signal) integration to see how green the grid was.", "Voeg de integratie Electricity Maps (CO2 Signal) toe om te zien hoe groen het net was.")}</p>` : s}</section>` : this.always();
	}
	together() {
		let e = this.meters, t = this.range, n = [], r = this.homeSeries(this.now_, t.slots);
		e.gridIn.length && n.push({
			name: this.s("Electricity", "Stroom"),
			tone: "var(--blue)",
			values: r
		});
		let i = j(this.now_, e.gas, t.slots);
		return S`<section class="card"><h3><ha-icon icon="mdi:chart-bar"></ha-icon>${this.s("Over the period", "Over de periode")}<small class="muted">${this.s("tap a bar for more detail", "tik op een staaf voor meer detail")}</small></h3>
      ${e.gridIn.length ? this.chart(n, "kWh", 1, this.compare ? this.homeSeries(this.prior, M(this.period, -1, this.at).slots) : void 0, void 0, this.s("Electricity used", "Stroomverbruik")) : s}
      ${e.gas.length ? this.chart([{
			name: "Gas",
			tone: "var(--gas)",
			values: i
		}], this.unit(e.gas[0], "m³"), 2, this.ghostOf(e.gas), void 0, this.s("Gas used", "Gasverbruik")) : s}</section>`;
	}
	homeSeries(e, t) {
		let n = this.meters, r = j(e, n.gridIn, t), i = j(e, n.solar, t), a = j(e, n.gridOut, t), o = j(e, n.batteryOut, t), s = j(e, n.batteryIn, t);
		return t.map((e, t) => Math.max(0, r[t] + i[t] + o[t] - a[t] - s[t]));
	}
	electricity() {
		let e = this.meters, t = this.range, n = j(this.now_, e.gridIn, t.slots), r = j(this.now_, e.solar, t.slots), i = j(this.now_, e.gridOut, t.slots), a = j(this.now_, e.batteryOut, t.slots), o = j(this.now_, e.batteryIn, t.slots), c = t.slots.map((e, t) => Math.max(0, r[t] - i[t] - o[t])), l = [{
			name: this.s("From the grid", "Van het net"),
			tone: "var(--blue)",
			values: n
		}];
		e.solar.length && l.push({
			name: this.s("Own sun", "Eigen zon"),
			tone: "var(--amber)",
			values: c
		}), e.batteryOut.length && l.push({
			name: this.s("From the battery", "Uit de batterij"),
			tone: "var(--violet)",
			values: a
		}), e.gridOut.length && l.push({
			name: this.s("Back to the grid", "Terug naar het net"),
			tone: "var(--green)",
			values: i,
			below: !0
		}), e.batteryIn.length && l.push({
			name: this.s("Into the battery", "In de batterij"),
			tone: "color-mix(in srgb,var(--violet) 55%,transparent)",
			values: o,
			below: !0
		});
		let u = e.rows.filter((e) => e.kind === "solar"), d = this.forecast && t.step === "hour" ? t.slots.map((e) => this.forecast.get(e.getTime()) ?? 0) : void 0;
		return S`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:lightning-bolt"></ha-icon>${this.s("Electricity", "Stroom")}<small class="muted">${this.s("above the line used, below it delivered", "boven de lijn verbruikt, eronder geleverd")}</small></h3>${this.chart(l, "kWh", 2, this.compare ? this.homeSeries(this.prior, M(this.period, -1, this.at).slots) : void 0, void 0, this.s("Electricity", "Stroom"))}</section></div>
      ${u.length ? S`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:solar-power-variant"></ha-icon>${this.s("Solar production", "Zonne-opbrengst")}</h3>${this.chart(u.map((e, n) => ({
			name: this.name(e.stat, e.name),
			tone: Qe[n % Qe.length],
			values: j(this.now_, [e.stat], t.slots)
		})), "kWh", 2, this.ghostOf(e.solar), d, this.s("Solar production", "Zonne-opbrengst"))}${e.forecasts.length ? s : S`<p class="muted small">${this.s("Add a solar forecast (such as Forecast.Solar) to the solar panels in the Energy settings to see what was expected.", "Voeg een zonneverwachting (zoals Forecast.Solar) toe aan de zonnepanelen in de Energie-instellingen om te zien wat verwacht werd.")}</p>`}</section></div>${this.gauges()}` : S`<div class="wide2">${this.distribution()}</div>${this.gauges()}`}
      <div class="wide2">${this.sources([
			"grid-in",
			"grid-out",
			"solar",
			"battery-in",
			"battery-out"
		])}</div>${this.always()}
      ${this.priceCard() ?? s}${this.co2Card()}
      </div>`;
	}
	co2Card() {
		let e = Fe(this.hass.states);
		if (!e) return s;
		let t = Number(this.hass.states[e]?.state);
		return Number.isFinite(t) ? S`<section class="card"><h3><ha-icon icon="mdi:molecule-co2"></ha-icon>${this.s("The grid now", "Het net nu")}</h3><p class="big">${this.n(100 - t)}<span>%</span></p><p class="muted">${this.s("of the electricity of the grid is made without fossil fuel right now.", "van de stroom op het net wordt nu zonder fossiele brandstof gemaakt.")}</p>${t > 60 ? S`<p class="tip warm"><ha-icon icon="mdi:clock-outline"></ha-icon><span>${this.s("A lot of fossil fuel right now: wait with the washing machine if you can.", "Nu veel fossiel: wacht met de wasmachine als het kan.")}</span></p>` : s}</section>` : s;
	}
	sources(e) {
		let t = this.meters.rows.filter((t) => e.includes(t.kind));
		if (!t.length) return s;
		let n = {
			"grid-in": [
				"mdi:transmission-tower-import",
				"var(--blue)",
				this.s("From the grid", "Van het net")
			],
			"grid-out": [
				"mdi:transmission-tower-export",
				"var(--green)",
				this.s("Back to the grid", "Terug naar het net")
			],
			solar: [
				"mdi:solar-power-variant",
				"var(--amber)",
				this.s("Solar", "Zon")
			],
			"battery-in": [
				"mdi:battery-arrow-down",
				"var(--violet)",
				this.s("Into the battery", "In de batterij")
			],
			"battery-out": [
				"mdi:battery-arrow-up",
				"var(--violet)",
				this.s("From the battery", "Uit de batterij")
			],
			gas: [
				"mdi:fire",
				"var(--gas)",
				"Gas"
			],
			water: [
				"mdi:water",
				"#38bdf8",
				this.s("Water", "Water")
			]
		}, r = this.beforeSoFar(), i = (e) => {
			let [t, i, a] = n[e.kind], o = I(this.now_, [e.stat]), c = I(r, [e.stat]), l = e.cost ? I(this.now_, [e.cost]) : void 0, u = this.unit(e.stat, e.kind === "gas" ? "m³" : e.kind === "water" ? "L" : "kWh");
			return S`<tr><td><ha-icon icon=${t} style=${`color:${i}`}></ha-icon></td><td><b>${this.name(e.stat, e.name)}</b><small>${a}</small></td><td class="num">${o === void 0 ? "—" : `${this.n(o, e.kind === "water" ? 0 : 2)} ${u}`}${this.compare && c !== void 0 ? S`<small>${this.n(c, e.kind === "water" ? 0 : 2)} ${this.s("before", "ervoor")}</small>` : s}</td><td class="num">${l === void 0 ? "" : e.kind === "grid-out" ? `+ ${this.money(l)}` : this.money(l)}</td></tr>`;
		}, a = B(t.filter((e) => e.cost && e.kind !== "grid-out").map((e) => I(this.now_, [e.cost]) ?? 0)), o = B(t.filter((e) => e.cost && e.kind === "grid-out").map((e) => I(this.now_, [e.cost]) ?? 0)), c = t.some((e) => e.cost), l = t.every((e) => e.cost || ![
			"grid-in",
			"gas",
			"water"
		].includes(e.kind));
		return S`<section class="card"><h3><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Meters", "Meters")}<small class="muted">${this.s("as in the Energy dashboard", "zoals in het Energie-dashboard")}</small></h3>
      <table class="sources"><thead><tr><th></th><th>${this.s("Meter", "Meter")}</th><th class="num">${this.s("Amount", "Hoeveelheid")}</th><th class="num">${this.s("Costs", "Kosten")}</th></tr></thead><tbody>${t.map(i)}</tbody>
      ${c && l ? S`<tfoot><tr><td></td><td><b>${this.s("Total", "Totaal")}</b></td><td></td><td class="num"><b>${this.money(a - o)}</b></td></tr></tfoot>` : s}</table></section>`;
	}
	gas() {
		let e = this.meters, t = this.range, n = this.unit(e.gas[0], "m³"), r = j(this.now_, e.gas, t.slots), i = j(this.now_, [L], t.slots), a = j(this.now_, [R], t.slots), o = I(this.now_, [L, R]) !== void 0, c = o ? [
			{
				name: this.s("Heating", "Verwarming"),
				tone: "var(--gas)",
				values: i
			},
			{
				name: this.s("Hot water", "Warm water"),
				tone: "var(--blue)",
				values: a
			},
			{
				name: this.s("Not split", "Niet verdeeld"),
				tone: "color-mix(in srgb,var(--muted) 55%,transparent)",
				values: r.map((e, t) => Math.max(0, e - i[t] - a[t]))
			}
		] : [{
			name: "Gas",
			tone: "var(--gas)",
			values: r
		}], l = this.totals(this.now_), u = this.totals(this.beforeSoFar()), d = Ve(e.gasPrice, this.hass.states), f = I(this.now_, [L]) ?? 0, p = I(this.now_, [R]) ?? 0;
		return S`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:fire"></ha-icon>Gas${o ? S`<small class="muted">${this.s("split at the boiler", "verdeeld bij de cv-ketel")}</small>` : s}</h3>${this.chart(c, n, 2, this.ghostOf(e.gas), void 0, "Gas")}</section></div>
      <section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.s("In this period", "In deze periode")}</h3><p class="big">${this.n(l.gas, 2)} <span>${n}</span></p>${this.delta(l.gas, u.gas)}${l.gasCost === void 0 ? s : S`<p class="line"><span>${this.s("Costs", "Kosten")}</span><b class="sum">${this.money(l.gasCost)}</b></p>`}${d === void 0 ? s : S`<p class="line small"><span class="muted">${this.s("Price", "Prijs")}</span><b>${this.money(d)} / ${n}</b></p>`}
        ${o && l.gas > 0 ? S`<div class="splitbar"><i style=${`width:${f / l.gas * 100}%;background:var(--gas)`}></i><i style=${`width:${p / l.gas * 100}%;background:var(--blue)`}></i></div><div class="legend"><span><i class="heat"></i>${this.s("Heating", "Verwarming")} <b>${this.n(f / l.gas * 100)}%</b></span><span><i class="hot"></i>${this.s("Hot water", "Warm water")} <b>${this.n(p / l.gas * 100)}%</b></span></div>` : s}</section>
      ${this.gasCard()}${this.sources(["gas"])}</div>`;
	}
	water() {
		let e = this.meters, t = this.range, n = this.unit(e.water[0], "L"), r = e.rows.filter((e) => e.kind === "water"), i = this.totals(this.now_), a = this.totals(this.beforeSoFar()), o = Math.max(1, (Math.min(Date.now(), t.end.getTime()) - t.start.getTime()) / 864e5);
		return S`<div class="grid">
      <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:water"></ha-icon>${this.s("Water", "Water")}</h3>${this.chart(r.map((e, n) => ({
			name: this.name(e.stat),
			tone: [
				"#38bdf8",
				"#0ea5e9",
				"#7dd3fc"
			][n % 3],
			values: j(this.now_, [e.stat], t.slots)
		})), n, 0, this.ghostOf(e.water), void 0, this.s("Water", "Water"))}</section></div>
      <section class="card"><h3><ha-icon icon="mdi:calendar-range"></ha-icon>${this.s("In this period", "In deze periode")}</h3><p class="big">${this.n(i.water)} <span>${n}</span></p>${this.delta(i.water, a.water)}${this.period === "day" ? s : S`<p class="line small"><span class="muted">${this.s("Per day", "Per dag")}</span><b>${this.n(i.water / o)} ${n}</b></p>`}${i.waterCost === void 0 ? s : S`<p class="line"><span>${this.s("Costs", "Kosten")}</span><b class="sum">${this.money(i.waterCost)}</b></p>`}</section>
      <div class="wide2">${this.sources(["water"])}</div></div>`;
	}
	when() {
		let e = this.range;
		return this.period === "year" ? String(e.start.getFullYear()) : this.period === "month" ? e.start.toLocaleDateString(this.language, {
			month: "long",
			year: "numeric"
		}) : this.period === "week" ? `${e.start.toLocaleDateString(this.language, {
			day: "numeric",
			month: "short"
		})} – ${(/* @__PURE__ */ new Date(e.end.getTime() - 1)).toLocaleDateString(this.language, {
			day: "numeric",
			month: "short"
		})}` : e.start.toLocaleDateString(this.language, {
			day: "numeric",
			month: "long"
		});
	}
	amount(e, t = this.now_) {
		return I(t, [e]) ?? 0;
	}
	unitPrice() {
		let e = this.totals(this.now_);
		return Ye(e.elCost, e.gridIn) ?? this.averagePrice();
	}
	sorted(e, t = 0) {
		return [...e].sort((e, t) => this.amount(t.stat) - this.amount(e.stat)).flatMap((e) => [{
			device: e,
			depth: t
		}, ...this.sorted(e.children, t + 1)]);
	}
	tone(e) {
		let t = this.meters.devices.map((e) => ({
			stat: e.stat,
			v: this.amount(e.stat)
		})).sort((e, t) => t.v - e.v).findIndex((t) => t.stat === e);
		return t >= 0 && t < 7 ? $e[t] : "color-mix(in srgb,var(--muted) 70%,transparent)";
	}
	open(e) {
		this.tab = "devices", this.device = this.device === e ? void 0 : e, this.device && this.updateComplete.then(() => this.renderRoot.querySelector(".one")?.scrollIntoView({
			block: "nearest",
			behavior: "smooth"
		}));
	}
	deviceList(e = Infinity) {
		let t = this.meters, n = this.totals(this.now_), r = this.unitPrice(), i = this.beforeSoFar(), a = this.sorted(t.devices), o = B(t.devices.map((e) => this.amount(e.stat))), c = n.any && t.gridIn.length ? Math.max(0, n.home - o) : void 0, l = e === Infinity ? a : a.filter((e) => !e.depth).slice(0, e), u = Math.max(1e-6, c ?? 0, ...l.map((e) => this.amount(e.device.stat))), d = (e) => n.home > 0 ? S` <small class="muted">${this.n(e / n.home * 100)}%</small>` : s;
		return S`<ul class="devlist">${l.map(({ device: e, depth: t }) => {
			let n = this.amount(e.stat), a = I(i, [e.stat]);
			return S`<li style=${`--d:${t}`}><button class=${`plain ${this.tab === "devices" && this.device === e.stat ? "chosen" : ""}`} aria-pressed=${this.tab === "devices" && this.device === e.stat} @click=${() => this.open(e.stat)}><span class="name"><b>${t ? "↳ " : ""}${this.name(e.stat, e.name)}</b><b>${this.kwh(n)}${t ? s : d(n)}${r === void 0 ? s : S` <small class="muted">· ${this.money(n * r)}</small>`}</b></span><span class="meter"><i style=${`width:${Math.max(1, n / u * 100)}%;background:${t ? "var(--muted)" : this.tone(e.stat)}`}></i></span>${this.compare ? this.delta(n, a) : s}</button></li>`;
		})}
      ${c === void 0 ? s : S`<li><div class="plainrow"><span class="name"><b class="muted">${this.s("Not measured", "Niet gemeten")}</b><b>${this.kwh(c)}${d(c)}</b></span><span class="meter"><i style=${`width:${Math.max(1, c / u * 100)}%;background:color-mix(in srgb,var(--muted) 45%,transparent)`}></i></span></div></li>`}</ul>`;
	}
	deviceCard() {
		let e = this.meters;
		return e.devices.length ? S`<section class="card" data-card="devices"><h3><ha-icon icon="mdi:format-list-numbered"></ha-icon>${this.s("Used per device", "Verbruik per apparaat")}<small class="muted">${this.when()}</small></h3>${this.deviceList(8)}
      <button class="all" @click=${() => {
			this.tab = "devices", this.device = void 0;
		}}>${e.devices.length > 8 ? this.s(`All ${A(e.devices).length} devices`, `Alle ${A(e.devices).length} apparaten`) : this.s("More about the devices", "Meer over de apparaten")}<ha-icon icon="mdi:chevron-right"></ha-icon></button></section>` : this.noDevices();
	}
	noDevices() {
		return S`<section class="card"><h3><ha-icon icon="mdi:information-outline"></ha-icon>${this.s("No devices in the Energy dashboard yet", "Nog geen apparaten in het Energie-dashboard")}</h3><p class="muted">${this.s("Add devices with an energy sensor (kWh), such as smart plugs, under Individual devices in the Energy settings. Devices inside another (a group, a sub-meter) can be set as part of it.", "Voeg apparaten met een energiesensor (kWh), zoals slimme stekkers, toe onder Individuele apparaten in de Energie-instellingen. Apparaten die in een ander zitten (een groep, een tussenmeter) kun je daar onderdeel van maken.")}</p><a class="button" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section>`;
	}
	passed() {
		return this.range.slots.filter((e) => e.getTime() <= Date.now());
	}
	slotWord() {
		let e = this.range.step;
		return e === "hour" ? this.s("per hour", "per uur") : e === "day" ? this.s("per day", "per dag") : this.s("per month", "per maand");
	}
	highlights() {
		let e = this.meters, t = this.range, n = this.passed(), r = t.step !== "hour";
		if (!e.gridIn.length || !n.length) return this.always();
		let i = this.homeSeries(this.now_, n), a = F(this.now_, e.gridIn), o = n.map((e, t) => ({
			at: e,
			v: i[t]
		})).filter((e) => a.has(e.at.getTime()));
		if (!o.length) return this.always();
		let c = t.slots[n.length]?.getTime() ?? t.end.getTime(), l = o.filter((e) => e.at !== n.at(-1) || c <= Date.now()), u = o.reduce((e, t) => t.v > e.v ? t : e), d = l.length > 1 ? l.reduce((e, t) => t.v < e.v ? t : e) : void 0, f = this.beforeSoFar(), p = e.devices.map((e) => ({
			d: e,
			now: this.amount(e.stat),
			then: I(f, [e.stat])
		})).filter((e) => e.then !== void 0 && Math.abs(e.now - e.then) > Math.max(.1, e.then * .05)).sort((e, t) => Math.abs(t.now - t.then) - Math.abs(e.now - e.then))[0], m = (e, t, n, r, i) => S`<li><button class="plain" ?disabled=${!i} @click=${i}><ha-icon icon=${e}></ha-icon><span><small>${t}</small><b>${n}</b></span><small class="sub">${r}</small></button></li>`, h = (e) => r ? () => void this.go({
			period: t.step === "month" ? "month" : "day",
			at: e
		}) : void 0;
		return S`<section class="card"><h3><ha-icon icon="mdi:star-four-points-outline"></ha-icon>${this.s("Worth knowing", "Opvallend")}<small class="muted">${this.when()}</small></h3><ul class="facts">
      ${m("mdi:arrow-up-bold-circle-outline", this.s("Most electricity", "Meeste stroom"), this.kwh(u.v), this.slotName(u.at), h(u.at))}
      ${d ? m("mdi:arrow-down-bold-circle-outline", this.s("Least electricity", "Minste stroom"), this.kwh(d.v), this.slotName(d.at), h(d.at)) : s}
      ${l.length ? m("mdi:approximately-equal", this.s("On average", "Gemiddeld"), this.kwh(B(l.map((e) => e.v)) / l.length), this.slotWord()) : s}
      ${p ? m(p.now > p.then ? "mdi:trending-up" : "mdi:trending-down", this.name(p.d.stat, p.d.name), `${p.now > p.then ? "+" : "−"} ${this.kwh(Math.abs(p.now - p.then))}`, this.s(`than ${this.beforeName()}`, `t.o.v. ${this.beforeName()}`), () => this.open(p.d.stat)) : s}</ul></section>`;
	}
	one() {
		let e = this.device, t = this.meters;
		if (!e) return s;
		let n = A(t.devices).find((t) => t.device.stat === e)?.device, r = this.others().find((t) => t.stat === e);
		if (!n && !r) return s;
		let i = this.range, a = this.amount(e), o = I(this.beforeSoFar(), [e]), c = this.unitPrice(), l = this.totals(this.now_), u = Math.max(1 / 24, (Math.min(Date.now(), i.end.getTime()) - i.start.getTime()) / 864e5), d = n ? this.name(e, n.name) : r.name, f = n?.rate ? N(this.hass.states[n.rate]) : void 0, p = (e, t) => S`<div><small>${e}</small><b>${t}</b></div>`;
		return S`<div class="wide3 one"><section class="card"><h3><ha-icon icon="mdi:power-plug-outline"></ha-icon>${d}<small class="muted">${this.when()}</small><button class="round" aria-label=${this.s("Close", "Sluiten")} @click=${() => {
			this.device = void 0;
		}}><ha-icon icon="mdi:close"></ha-icon></button></h3>
      <div class="stats">${p(this.s("Used", "Verbruik"), this.kwh(a))}${c === void 0 ? s : p(this.s("Costs, about", "Kosten, ongeveer"), this.money(a * c))}${this.period === "day" ? s : p(this.s("Per day", "Per dag"), this.kwh(a / u))}${l.home > 0 ? p(this.s("Of the house", "Van het huis"), `${this.n(a / l.home * 100)}%`) : s}${f === void 0 ? s : p(this.s("Now", "Nu"), `${this.n(f)} W`)}</div>
      ${this.delta(a, o)}${this.chart([{
			name: d,
			tone: n ? this.tone(e) : $e[0],
			values: j(this.now_, [e], i.slots)
		}], "kWh", 2, this.ghostOf([e]), void 0, d)}
      <button class="all" @click=${() => this.more(n?.rate || e)}>${this.s("Open in Home Assistant", "Openen in Home Assistant")}<ha-icon icon="mdi:open-in-new"></ha-icon></button></section></div>`;
	}
	table() {
		let e = this.meters, t = this.range, n = this.passed(), r = this.sorted(e.devices);
		if (!r.length || n.length < 2) return s;
		let i = t.step !== "hour", a = this.homeSeries(this.now_, n), o = n.map((e, t) => a[t]), c = (e) => t.step === "hour" ? String(e.getHours()) : t.step === "month" ? e.toLocaleDateString(this.language, { month: "short" }).replace(".", "") : this.period === "week" ? e.toLocaleDateString(this.language, {
			weekday: "short",
			day: "numeric"
		}) : String(e.getDate()), l = t.step === "month" ? 0 : t.step === "day" ? 1 : 2, u = (e, t, n = "", r = "var(--blue)") => {
			let i = Math.max(1e-6, ...t);
			return S`<tr class=${n}><th scope="row">${e}</th>${t.map((e) => S`<td style=${n ? "" : `background:color-mix(in srgb,${r} ${Math.round(Math.max(0, e) / i * 45)}%,transparent)`}>${e > 0 && e < .5 * 10 ** -l ? "<" + this.n(10 ** -l, l) : this.n(e, l)}</td>`)}<td class="tot">${this.n(B(t), l || +(B(t) < 100))}</td></tr>`;
		}, d = r.map(({ device: e, depth: t }) => {
			let r = j(this.now_, [e.stat], n);
			return t || r.forEach((e, t) => {
				o[t] -= e;
			}), u(`${t ? "↳ " : ""}${this.name(e.stat, e.name)}`, r, "", t ? "var(--muted)" : this.tone(e.stat));
		});
		return S`<div class="wide3"><section class="card"><h3><ha-icon icon="mdi:table"></ha-icon>${t.step === "month" ? this.s("Per device per month", "Per apparaat per maand") : t.step === "day" ? this.s("Per device per day", "Per apparaat per dag") : this.s("Per device per hour", "Per apparaat per uur")}<small class="muted">kWh</small></h3>
      <div class="scroll" tabindex="0" role="region" aria-label=${this.s("Use per device", "Verbruik per apparaat")}><table class="heat-table"><thead><tr><th>${this.s("Device", "Apparaat")}</th>${n.map((e) => S`<th scope="col">${i ? S`<button class="plain" title=${this.slotName(e)} @click=${() => void this.go({
			period: t.step === "month" ? "month" : "day",
			at: e
		})}>${c(e)}</button>` : c(e)}</th>`)}<th class="tot">${this.s("Total", "Totaal")}</th></tr></thead>
        <tbody>${d}${e.gridIn.length ? S`${u(this.s("Not measured", "Niet gemeten"), o.map((e) => Math.max(0, e)), "quiet")}${u(this.s("Whole house", "Hele huis"), a, "total")}` : s}</tbody></table></div></section></div>`;
	}
	otherCard() {
		let e = this.others().map((e) => ({
			...e,
			v: this.amount(e.stat)
		})).sort((e, t) => t.v - e.v);
		return e.length ? S`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:magnify"></ha-icon>${this.s("Other energy meters found", "Andere energiemeters gevonden")}<small class="muted">${this.when()}</small></h3><p class="muted small">${this.s("These are in Home Assistant but not in the Energy dashboard, so they do not count in the totals. Add them under Individual devices in the Energy settings if you want that.", "Deze staan wel in Home Assistant maar niet in het Energie-dashboard, dus ze tellen niet mee in de totalen. Wil je dat wel, voeg ze dan toe onder Individuele apparaten in de Energie-instellingen.")}</p>
      <ul class="devlist others">${e.slice(0, 30).map((e) => S`<li><button class=${`plain ${this.device === e.stat ? "chosen" : ""}`} aria-pressed=${this.device === e.stat} @click=${() => this.open(e.stat)}><span class="name"><b>${e.name}</b><b>${this.kwh(e.v)}</b></span></button></li>`)}</ul><a class="button" href="/config/energy">${this.s("Open the Energy settings", "Energie-instellingen openen")}</a></section></div>` : s;
	}
	devicesTab() {
		let e = this.meters, t = this.range, n = [...e.devices].sort((e, t) => this.amount(t.stat) - this.amount(e.stat)), r = n.slice(0, 7).map((e) => ({
			name: this.name(e.stat, e.name),
			tone: this.tone(e.stat),
			values: j(this.now_, [e.stat], t.slots)
		}));
		return n.length > 7 && r.push({
			name: this.s("Other devices", "Andere apparaten"),
			tone: "color-mix(in srgb,var(--muted) 55%,transparent)",
			values: j(this.now_, n.slice(7).map((e) => e.stat), t.slots)
		}), S`<div class="grid">${this.one()}
      ${n.length ? S`<div class="wide2"><section class="card"><h3><ha-icon icon="mdi:format-list-numbered"></ha-icon>${this.s("Used per device", "Verbruik per apparaat")}<small class="muted">${this.when()}</small></h3><p class="muted small">${this.s("Tap a device for its own chart.", "Tik op een apparaat voor de eigen grafiek.")}</p>${this.deviceList()}</section></div>${this.users()}
        <div class="wide3"><section class="card"><h3><ha-icon icon="mdi:chart-bar-stacked"></ha-icon>${this.s("Devices over the period", "Apparaten over de periode")}</h3>${this.chart(r, "kWh", 2, void 0, void 0, this.s("Devices", "Apparaten"))}</section></div>${this.table()}` : S`<div class="wide2">${this.noDevices()}</div>${this.users()}`}
      ${this.otherCard()}${this.rooms()}${this.always()}</div>`;
	}
	download() {
		let e = this.meters, t = this.passed(), n = this.language.startsWith("nl"), r = (e) => String(e).padStart(2, "0"), i = this.range.step, a = {
			"grid-in": this.s("From the grid", "Van het net"),
			"grid-out": this.s("Back to the grid", "Terug naar het net"),
			solar: this.s("Solar", "Zon"),
			"battery-in": this.s("Into the battery", "In de batterij"),
			"battery-out": this.s("From the battery", "Uit de batterij"),
			gas: "Gas",
			water: "Water"
		}, o = e.rows.flatMap((e) => [{
			name: `${a[e.kind]}: ${this.name(e.stat, e.name)} (${this.unit(e.stat, e.kind === "gas" ? "m³" : e.kind === "water" ? "L" : "kWh")})`,
			stat: e.stat
		}, ...e.cost ? [{
			name: `${a[e.kind]}: ${this.name(e.stat, e.name)} (EUR)`,
			stat: e.cost
		}] : []]);
		for (let [e, t] of [[L, this.s("Gas heating", "Gas verwarming")], [R, this.s("Gas hot water", "Gas warm water")]]) I(this.now_, [e]) !== void 0 && o.push({
			name: `${t} (m³)`,
			stat: e
		});
		for (let { device: t } of A(e.devices)) o.push({
			name: `${this.name(t.stat, t.name)} (kWh)`,
			stat: t.stat
		});
		let s = o.map((e) => F(this.now_, [e.stat])), c = (e) => `${e.getFullYear()}-${r(e.getMonth() + 1)}${i === "month" ? "" : `-${r(e.getDate())}`}${i === "hour" ? ` ${r(e.getHours())}:00` : ""}`, l = Ze([[i === "hour" ? this.s("Hour", "Uur") : i === "day" ? this.s("Day", "Dag") : this.s("Month", "Maand"), ...o.map((e) => e.name)], ...t.map((e) => [c(e), ...s.map((t) => t.get(e.getTime()))])], n), u = URL.createObjectURL(new Blob([l], { type: "text/csv;charset=utf-8" })), d = document.createElement("a"), f = this.range.start;
		d.href = u, d.download = `${n ? "energie" : "energy"}-${f.getFullYear()}${this.period === "year" ? "" : `-${r(f.getMonth() + 1)}`}${this.period === "day" || this.period === "week" ? `-${r(f.getDate())}` : ""}.csv`, d.click(), setTimeout(() => URL.revokeObjectURL(u), 1e4);
	}
	now() {
		let e = this.meters, t = this.hass.states, n = Be(e, t, this.hass), r = Ve(e.price, t), i = (e) => e === void 0 ? "—" : Math.abs(e) >= 1e3 ? `${this.n(e / 1e3, 2)} kW` : `${this.n(e)} W`, a = I(this.hours, e.gas, z().getTime()), o = (e, t, n, r, i, a = !1) => S`<div class=${`node ${a ? "off" : ""}`} style=${`--c:${t}`}><span class="ring"><ha-icon icon=${e}></ha-icon></span><b>${r}</b><small>${n}<br>${i}</small></div>`, c = (e, t, n, r = !1) => S`<div class=${`wire ${n ? "on" : ""} ${r ? "back" : ""}`} style=${`--c:${e}`}><small>${t}</small><i></i></div>`, l = n.grid !== void 0 && n.grid < 0;
		return S`<section class="card now"><div class="head"><div><small class="eyebrow">${this.s("NOW IN THE HOUSE", "NU IN HUIS")}</small><div class="big">${n.home === void 0 ? "—" : S`${this.n(n.home)} <span>W</span>`}</div></div>
      ${r !== void 0 && n.grid !== void 0 ? S`<p class="muted right"><b>${this.money(Math.max(0, n.grid) / 1e3 * r)}</b> ${this.s("per hour now", "per uur nu")}<br>${this.s("electricity", "stroom")} ${this.money(r)} ${this.s("per kWh", "per kWh")}</p>` : s}</div>
      <div class="flow">
        ${n.solar === void 0 ? s : S`${o("mdi:solar-power-variant", "var(--amber)", this.s("Solar", "Zon"), i(n.solar), this.s("now", "nu"))}${c("var(--amber)", "", (n.solar ?? 0) > 5)}`}
        ${o("mdi:transmission-tower", "var(--blue)", this.s("Grid", "Stroomnet"), i(n.grid === void 0 ? void 0 : Math.abs(n.grid)), l ? this.s("going back", "teruglevering") : this.s("taken", "afname"))}
        ${c("var(--blue)", l ? "←" : "→", Math.abs(n.grid ?? 0) > 5, l)}
        ${o("mdi:home", "var(--green)", this.s("House", "Huis"), i(n.home), this.s("uses", "verbruik"))}
        ${n.battery === void 0 ? s : S`${c("var(--violet)", "", Math.abs(n.battery) > 5, n.battery < 0)}${o("mdi:home-battery", "var(--violet)", this.s("Battery", "Thuisbatterij"), i(Math.abs(n.battery)), n.battery < 0 ? this.s("charging", "laden") : this.s("supplying", "leveren"))}`}
        ${e.gas.length ? S`${c("var(--gas)", "", !1)}${o("mdi:fire", "var(--gas)", this.s("Gas", "Gas"), a === void 0 ? "—" : `${this.n(a, 2)} m³`, this.s("today", "vandaag"))}` : s}
      </div>
      ${ze(e, t, this.hass).grid ? s : S`<p class="muted small">${this.s("No power sensor of the grid found. Add one in the Energy settings for the live use.", "Geen vermogenssensor van het net gevonden. Voeg er een toe in de Energie-instellingen voor het verbruik van nu.")}</p>`}</section>`;
	}
	priceCard() {
		let e = this.meters;
		if (typeof e.price != "string") return;
		let t = He(this.hass.states[e.price]);
		if (t.length < 12) return;
		let n = z().getTime(), r = n + 864e5, i = t.filter((e) => e.start >= n && e.start < r);
		if (!i.length) return;
		let a = Date.now(), o = Math.max(...i.map((e) => e.price)), c = Math.min(0, ...i.map((e) => e.price)), l = i.reduce((e, t) => e + t.price, 0) / i.length, u = Ue(t, 3, a), d = [...i].sort((e, t) => t.price - e.price)[0], f = i.find((e) => e.start <= a && e.end > a), p = t.some((e) => e.start >= r), m = (e) => e === f ? "now" : u && e.start >= u.start && e.start < u.end ? "cheap" : e.price >= l * 1.25 ? "dear" : "";
		return S`<section class="card wide2"><h3><ha-icon icon="mdi:cash-clock"></ha-icon>${this.s("Electricity price today", "Stroomprijs vandaag")}<small class="muted">${p ? this.s("tomorrow is known", "morgen is bekend") : this.s("tomorrow follows in the afternoon", "morgen volgt in de middag")}</small></h3>
      <div class="bars prices" role="img" aria-label=${this.s(`Prices today from ${this.money(c)} to ${this.money(o)}`, `Prijzen vandaag van ${this.money(c)} tot ${this.money(o)}`)}>${i.map((e) => S`<span class=${`bar ${m(e)}`} style=${`height:${Math.max(4, (e.price - c) / (o - c || 1) * 100)}%`} title=${`${this.time(e.start)} ${this.money(e.price)}`}></span>`)}</div>
      <div class="axis">${[
			0,
			6,
			12,
			18,
			24
		].map((e) => S`<small>${e}:00</small>`)}</div>
      <div class="legend"><span><i class="cheap"></i>${this.s("cheapest 3 hours", "goedkoopste 3 uur")}</span><span><i class="dear"></i>${this.s("expensive", "duur")}</span><span><i class="now"></i>${this.s("now", "nu")}</span></div>
      <div class="stats">${[
			[this.s("Now", "Nu"), f ? this.money(f.price) : "—"],
			[this.s("Average today", "Gemiddeld vandaag"), this.money(l)],
			[this.s("Most expensive", "Duurst"), `${this.money(d.price)} · ${this.time(d.start)}`]
		].map(([e, t]) => S`<div><small>${e}</small><b>${t}</b></div>`)}</div>
      ${u ? S`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span><b>${this.s(`Cheapest: ${this.time(u.start)}–${this.time(u.end)}`, `Goedkoopst: ${this.time(u.start)}–${this.time(u.end)}`)}</b> (${this.money(u.price)} ${this.s("on average", "gemiddeld")}). ${this.s("A good time for the washing machine, dryer or dishwasher.", "Een goed moment voor de wasmachine, droger of vaatwasser.")}</span></p>` : s}</section>`;
	}
	skip() {
		let e = this.meters, t = ze(e, this.hass.states, this.hass);
		return [
			t.grid,
			t.gridOut,
			...e.power.solar,
			e.power.battery
		].filter((e) => !!e);
	}
	users() {
		let e = this.meters, t = this.hass.states, n = Ke(e, t, this.hass, this.skip()), r = Be(e, t, this.hass).home, i = Math.max(1, ...n.map((e) => e.watts)), a = r === void 0 ? void 0 : Math.max(0, r - n.reduce((e, t) => e + t.watts, 0));
		return S`<section class="card"><h3><ha-icon icon="mdi:power-plug-outline"></ha-icon>${this.s("Using the most now", "Nu het meest")}${r === void 0 ? s : S`<small class="muted">${this.s("of", "van")} ${this.n(r)} W</small>`}</h3>
      ${n.length ? S`<ul class="users">${n.map((e) => S`<li><button class="plain" @click=${() => this.more(e.entity)}><span class="name"><b>${e.name}</b><b>${this.n(e.watts)} W</b></span><span class="meter"><i style=${`width:${Math.max(3, e.watts / i * 100)}%`}></i></span></button></li>`)}</ul>
        ${a === void 0 ? s : S`<p class="line small"><span class="muted">${this.s("Other and not measured", "Overig en niet gemeten")}</span><b>${this.n(a)} W</b></p>`}` : S`<p class="muted">${this.s("No devices with a power sensor yet. Smart plugs that measure power show up here, or add devices in the Energy settings.", "Nog geen apparaten met een vermogenssensor. Slimme stekkers die stroom meten komen hier vanzelf, of voeg apparaten toe in de Energie-instellingen.")}</p>`}</section>`;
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
		let n = Ge(e.rooms, this.hass.states, this.hass, this.skip()), r = e.rooms.filter((e) => !e.outdoor), [i, a, o, c] = ee({ rooms: r.length ? r : e.rooms }), l = .2, u = (e) => e === void 0 ? 0 : e < 100 ? 1 : e < 500 ? 2 : 3, d = e.rooms.some((e) => e.area);
		return S`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Per room", "Per kamer")}<small class="muted">${this.s("now", "nu")}</small></h3>
      <svg class="plan" viewBox=${`${i - l} ${a - l} ${o - i + l * 2} ${c - a + l * 2}`} role="img" aria-label=${this.s("Power per room", "Vermogen per kamer")}>
        ${r.map((e) => {
			let r = n.get(e.id), i = e.points.reduce((t, n) => [t[0] + n[0] / e.points.length, t[1] + n[1] / e.points.length], [0, 0]);
			return t`<g><polygon class=${`level-${u(r)}`} points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>${r === void 0 ? s : t`<text x=${i[0]} y=${i[1]} text-anchor="middle" dominant-baseline="middle">${this.n(r)} W</text>`}</g>`;
		})}
      </svg>
      <div class="legend"><span><i class="level-1"></i>${this.s("little", "weinig")}</span><span><i class="level-2"></i>${this.s("some", "gemiddeld")}</span><span><i class="level-3"></i>${this.s("a lot", "veel")}</span></div>
      ${d ? s : S`<p class="muted small">${this.s("Link the rooms to areas of Home Assistant in Build house to see this.", "Koppel de kamers aan ruimtes van Home Assistant in Huis bouwen om dit te zien.")}</p>`}</section>`;
	}
	gasCard() {
		let e = this.meters;
		if (!e.gas.length) return s;
		let t = this.hass.states, n = [L, R].every((e) => t[e] && t[e].state !== "unavailable"), r = (/* @__PURE__ */ new Date()).getFullYear(), i = Array.from({ length: 12 }, (e, t) => new Date(r, t, 1).getTime()), a = F(this.months, [L]), o = F(this.months, [R]), c = F(this.months, e.gas), l = Math.max(.1, ...i.map((e) => n ? (a.get(e) || 0) + (o.get(e) || 0) : c.get(e) || 0)), u = (e) => [...e.values()].reduce((e, t) => e + t, 0), d = (e) => new Date(e).toLocaleDateString(this.language, { month: "short" }).replace(".", "");
		return S`<section class="card"><h3><ha-icon icon="mdi:fire"></ha-icon>${this.s("Gas this year", "Gas dit jaar")}<small class="muted">${this.n(u(c), 0)} m³</small></h3>
      <div class="bars months">${i.map((e) => S`<div class="col"><div class="stack">${n ? S`<span class="heat" style=${`height:${(a.get(e) || 0) / l * 100}%`}></span><span class="hot" style=${`height:${(o.get(e) || 0) / l * 100}%`}></span>` : S`<span class="heat" style=${`height:${(c.get(e) || 0) / l * 100}%`}></span>`}</div><small>${d(e)}</small></div>`)}</div>
      ${n ? S`<div class="legend"><span><i class="heat"></i>${this.s("Heating", "Verwarming")} <b>${this.n(u(a), 1)} m³</b></span><span><i class="hot"></i>${this.s("Hot water", "Warm water")} <b>${this.n(u(o), 1)} m³</b></span></div><p class="muted small">${this.s("Counted since the split was switched on at the boiler.", "Geteld sinds het verdelen bij de cv-ketel aan staat.")}</p>` : S`<p class="muted small">${this.s("Split it into heating and hot water: Build house, the central heating boiler, Gas.", "Verdelen in verwarming en warm water: Huis bouwen, de cv-ketel, Gas.")}</p>`}</section>`;
	}
	always() {
		let e = this.meters;
		if (!e.gridIn.length) return s;
		let t = We(this.hours, e.gridIn, e.solar, e.gridOut), n = z();
		n.setDate(n.getDate() - 7);
		let r = this.used(this.hours, n.getTime()), i = e.costIn.length ? this.cost(this.hours, e.costIn, r, e.price, n.getTime()) : void 0, a = r && i !== void 0 ? i / r : this.averagePrice();
		return S`<section class="card"><h3><ha-icon icon="mdi:power-sleep"></ha-icon>${this.s("Always on", "Sluipverbruik")}<small class="muted">${this.s("at night", "'s nachts")}</small></h3>
      ${t === void 0 ? S`<p class="muted">${this.s("Known after a few nights.", "Bekend na een paar nachten.")}</p>` : S`<p class="big">${this.n(t)} <span>W</span></p>
        <p class="muted">≈ ${this.n(t * 8.76)} kWh ${this.s("a year", "per jaar")}${a === void 0 ? s : S` · <b>${this.money(t * 8.76 * a)}</b>`}</p>
        ${a === void 0 ? s : S`<p class="tip"><ha-icon icon="mdi:lightbulb-on-outline"></ha-icon><span>${this.s(`Every 10 W less saves about ${this.money(87.6 * a)} a year.`, `Elke 10 W minder scheelt ongeveer ${this.money(87.6 * a)} per jaar.`)}</span></p>`}`}</section>`;
	}
	static {
		this.styles = [y, _`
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
    h1 { justify-content:flex-start; } .settings { margin-left:auto; display:grid; place-items:center; width:40px; height:40px; border-radius:12px; color:var(--muted); border:1px solid var(--line); background:var(--row,var(--soft)); } .settings:hover { color:var(--text); }
    .top { display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px; margin:0 0 16px; }
    .pages { display:flex; gap:4px; padding:4px; border-radius:16px; background:var(--panel,var(--surface)); border:1px solid var(--line); overflow-x:auto; scrollbar-width:none; } .pages button { display:flex; align-items:center; gap:7px; min-height:40px; padding:0 14px; border:0; border-radius:12px; background:transparent; color:var(--muted); font-weight:650; white-space:nowrap; } .pages button ha-icon { --mdc-icon-size:18px; } .pages button.active { background:var(--orange-soft); color:var(--orange); }
    .picker { display:flex; flex-wrap:wrap; align-items:center; gap:8px 12px; margin-left:auto; } .picker .tabs { margin-left:0; } .when { display:flex; align-items:center; gap:6px; } .when b { min-width:150px; text-align:center; font-size:14px; } .when b::first-letter { text-transform:uppercase; } .when .round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .now-btn { min-height:34px; padding:0 12px; border-radius:999px; } .compare { display:flex; align-items:center; gap:7px; color:var(--muted); font-size:13px; cursor:pointer; } .compare input { width:17px; height:17px; accent-color:var(--orange); }
    .tiles.wrap { flex-wrap:wrap; } .tiles.wrap .tile { flex:1 1 120px; }
    .chart { position:relative; display:flex; gap:8px; height:190px; } .scale { position:relative; width:44px; flex:none; } .scale small { position:absolute; right:0; top:0; color:var(--muted); font-size:10.5px; white-space:nowrap; transform:translateY(-2px); } .scale small.low { top:auto; bottom:16px; }
    .cols { flex:1; min-width:0; display:flex; gap:2px; } .c { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; align-items:stretch; padding:0; margin:0; border:0; border-radius:4px; background:transparent; cursor:default; min-height:0; } .c.drill { cursor:pointer; } .c.drill:hover { background:var(--row,var(--soft)); } .c.here { background:color-mix(in srgb,var(--orange) 8%,transparent); }
    .c .up { position:relative; display:flex; flex-direction:column-reverse; justify-content:flex-start; gap:1px; border-bottom:1px solid var(--line); } .c .down { display:flex; flex-direction:column; gap:1px; padding-bottom:16px; box-sizing:content-box; flex:none; } .c:not(:has(.down)) .up { margin-bottom:16px; } .c i { display:block; width:72%; margin:0 auto; border-radius:3px; min-height:0; } .c .down i { border-radius:2px 2px 3px 3px; }
    .c small { position:absolute; bottom:0; color:var(--muted); font-size:10px; height:13px; white-space:nowrap; width:100%; text-align:center; } .c { position:relative; }
    .ghost { position:absolute; left:8%; right:8%; height:0; border-top:2px dashed color-mix(in srgb,var(--text) 55%,transparent); } .line { } em.line { position:absolute; left:20%; right:20%; height:0; border-top:3px dotted var(--amber); }
    i.ghost-key { border:0; border-top:2px dashed var(--text); height:0 !important; width:14px !important; border-radius:0 !important; } i.line-key { border-top:3px dotted var(--amber); height:0 !important; width:14px !important; border-radius:0 !important; background:none !important; }
    .dist { position:relative; display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,132px); } .dist svg { position:absolute; inset:0; width:100%; height:396px; overflow:visible; } .dist path { fill:none; stroke:var(--line); stroke-width:3; vector-effect:non-scaling-stroke; } .dist path.on { stroke:var(--c); stroke-dasharray:6 7; animation:dash 1.4s linear infinite; } @keyframes dash { to { stroke-dashoffset:-26; } } @media (prefers-reduced-motion: reduce) { .dist path.on { animation:none; } }
    .dn { position:relative; z-index:1; display:flex; flex-direction:column; align-items:center; gap:2px; text-align:center; } .dn .ring { display:grid; place-items:center; width:58px; height:58px; border-radius:50%; color:var(--c); border:2px solid var(--c); background:var(--panel,var(--surface)); } .dn b { font-size:15px; white-space:nowrap; } .dn small { font-size:12px; color:var(--muted); white-space:nowrap; } .dn .nm { font-weight:600; color:var(--text); }
    .dn.d-sun { grid-area:1/2; } .dn.d-grid { grid-area:2/1; } .dn.d-home { grid-area:2/2; } .dn.d-home .ring { width:72px; height:72px; } .dn.d-grid,.dn.d-battery { margin-top:7px; } .dn.d-battery { grid-area:2/3; } .dn.d-gas { grid-area:3/1; } .dn.d-water { grid-area:3/3; }
    .gauges { display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:12px; } .gauge { display:flex; flex-direction:column; align-items:center; text-align:center; gap:2px; } .gauge svg { width:100%; max-width:150px; } .gauge .track { fill:none; stroke:var(--soft); stroke-width:9; stroke-linecap:round; } .gauge .fill { fill:none; stroke-width:9; stroke-linecap:round; } .gauge text { fill:var(--text); font-size:15px; font-weight:700; } .gauge b { font-size:13.5px; } .gauge small { color:var(--muted); font-size:12px; }
    .sources { width:100%; border-collapse:collapse; font-size:13.5px; } .sources th { color:var(--muted); font-weight:600; font-size:12px; text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); } .sources td { padding:8px; border-bottom:1px solid var(--line); vertical-align:middle; } .sources td:first-child { width:24px; } .sources td small { display:block; color:var(--muted); font-size:11.5px; } .sources .num { text-align:right; white-space:nowrap; } .sources tfoot td { border-bottom:0; }
    .splitbar { display:flex; height:10px; border-radius:6px; overflow:hidden; background:var(--soft); }
    .devlist { list-style:none; margin:0; padding:0; display:grid; gap:2px; } .devlist li { padding-left:calc(var(--d,0) * 18px); } .devlist button,.plainrow { display:grid; justify-items:stretch; justify-content:stretch; gap:5px; width:100%; min-height:44px; padding:6px 6px; text-align:left; border:0; background:transparent; border-radius:10px; box-sizing:border-box; } .devlist button:hover { background:var(--row,var(--soft)); } .devlist .name small { font-weight:500; }
    .now .flow { margin:auto 0; } a.button:not(.primary) { align-self:flex-start; display:inline-flex; align-items:center; min-height:40px; padding:0 14px; border:1px solid var(--line); border-radius:12px; background:var(--row,var(--soft)); color:var(--text); font-weight:600; text-decoration:none; box-sizing:border-box; }
    .body { transition:opacity .15s; } .body.busy { opacity:.55; } .grid { grid-auto-flow:row dense; }
    .devlist .chosen { background:var(--orange-soft); } .devlist .name b { min-width:0; } .devlist .name b:last-child { flex:none; } .others button { min-height:38px; } .all { align-self:flex-start; display:flex; align-items:center; gap:6px; min-height:40px; } .all ha-icon { --mdc-icon-size:18px; } .one .round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .picker>.round { width:36px; height:36px; min-height:36px; padding:0; border-radius:50%; } .one .stats { flex-wrap:wrap; } .one .stats div { flex:1 1 110px; }
    .facts { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .facts button { display:flex; align-items:center; justify-content:flex-start; gap:11px; width:100%; min-height:52px; padding:6px; border:0; background:transparent; border-radius:10px; text-align:left; color:var(--text); opacity:1; } .facts button:not(:disabled):hover { background:var(--row,var(--soft)); } .facts button>span { display:grid; flex:1; min-width:0; } .facts ha-icon { color:var(--orange); } .facts small { color:var(--muted); font-weight:500; } .facts .sub { text-align:right; } .facts b { font-size:16px; }
    .scroll { overflow-x:auto; } .heat-table { width:100%; border-collapse:separate; border-spacing:2px; font-size:12.5px; } .heat-table th { font-weight:600; text-align:right; color:var(--muted); white-space:nowrap; } .heat-table thead th:first-child,.heat-table tbody th { position:sticky; left:0; z-index:1; text-align:left; padding:0 10px 0 0; background:var(--surface); max-width:180px; overflow:hidden; text-overflow:ellipsis; } .heat-table tbody th { color:var(--text); } .heat-table td { min-width:38px; padding:8px 6px; border-radius:6px; text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; } .heat-table .tot { padding-left:10px; font-weight:700; color:var(--text); } .heat-table thead button { min-height:32px; padding:0 6px; border:0; background:transparent; color:var(--orange); font:inherit; font-weight:650; } .heat-table .quiet { color:var(--muted); } .heat-table .total td,.heat-table .total th { border-top:1px solid var(--line); border-radius:0; font-weight:700; }
    .tip.warm { background:color-mix(in srgb,var(--amber) 14%,transparent); } .tip.warm ha-icon { color:var(--amber); }
    @media (max-width: 700px) { .picker { margin-left:0; width:100%; } .when { flex:1; justify-content:space-between; } .when b { min-width:0; flex:1; font-size:13px; } .chart { height:170px; } .scale { width:34px; } .dn b { font-size:13px; } .dn small { font-size:11px; } .dn b { font-size:13px; } .sources { font-size:12.5px; } }
    @media (max-width: 1100px) { .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .wide2,.wide3 { grid-column:1/-1; } }
    @media (max-width: 700px) { .grid { grid-template-columns:minmax(0,1fr); } .wide2,.wide3 { grid-column:auto; } .flow { justify-content:space-between; } .node { width:auto; flex:1; } .node b { font-size:15px; } .node .ring { width:52px; height:52px; } .stats { flex-wrap:wrap; } .stats div { flex:1 1 40%; } h3 { flex-wrap:wrap; } .tabs { margin-left:0; } .big { font-size:34px; } }
  `];
	}
};
x([p({ attribute: !1 })], V.prototype, "hass", void 0), x([p({ attribute: !1 })], V.prototype, "house", void 0), x([p()], V.prototype, "language", void 0), x([u()], V.prototype, "prefs", void 0), x([u()], V.prototype, "info", void 0), x([u()], V.prototype, "hours", void 0), x([u()], V.prototype, "months", void 0), x([u()], V.prototype, "now_", void 0), x([u()], V.prototype, "prior", void 0), x([u()], V.prototype, "fossil", void 0), x([u()], V.prototype, "forecast", void 0), x([u()], V.prototype, "tab", void 0), x([u()], V.prototype, "period", void 0), x([u()], V.prototype, "at", void 0), x([u()], V.prototype, "compare", void 0), x([u()], V.prototype, "failed", void 0), x([u()], V.prototype, "busy", void 0), x([u()], V.prototype, "device", void 0), V = x([a("family-home-energy")], V);
// src/health.ts
function et(e, t, n = Date.now()) {
	if (!e) return t("not heard yet", "nog niet gehoord");
	let r = Math.max(0, Math.round((n / 1e3 - e) / 60)), i = Math.round(r / 60), a = Math.round(i / 24);
	return r < 2 ? t("just now", "zojuist") : r < 60 ? t(`${r} min ago`, `${r} min geleden`) : i < 24 ? t(`${i} ${i === 1 ? "hour" : "hours"} ago`, `${i} uur geleden`) : t(`${a} ${a === 1 ? "day" : "days"} ago`, `${a} ${a === 1 ? "dag" : "dagen"} geleden`);
}
var tt = (e) => e.filter((e) => !e.ignored), nt = (e) => [
	"high",
	"medium",
	"low"
].find((t) => e.some((e) => e.level === t));
function rt(e, t, n) {
	let r = e.since ? et(e.since, t) : "", i = e.device_id ? `/config/devices/device/${e.device_id}` : void 0, a = e.edit ? `/config/${e.domain}/edit/${e.edit}` : void 0, o = e.group === "script" ? t("script", "script") : t("automation", "automatisering");
	switch (e.kind) {
		case "battery": return {
			icon: "mdi:battery-alert-variant-outline",
			path: i,
			text: e.battery ? t(`The battery is at ${Math.round(e.battery)}%.`, `De batterij staat op ${Math.round(e.battery)}%.`) : t("The battery is empty.", "De batterij is leeg."),
			todo: t("Put in a new battery.", "Doe er een nieuwe batterij in.")
		};
		case "unavailable": return {
			icon: "mdi:lan-disconnect",
			path: i,
			text: t(`No connection, since ${r}.`, `Geen verbinding, sinds ${r}.`),
			todo: t("Check whether it has power and is within reach.", "Kijk of er stroom op staat en of hij binnen bereik is.")
		};
		case "orphan": return {
			icon: "mdi:ghost-outline",
			path: i,
			text: t("Home Assistant still knows it, but nothing provides it any more.", "Home Assistant kent het nog, maar niets levert het meer."),
			todo: t("Is it gone? Then remove it from Home Assistant.", "Is het weg? Verwijder het dan uit Home Assistant.")
		};
		case "integration": return {
			icon: "mdi:puzzle-remove-outline",
			path: `/config/integrations/integration/${e.domain}`,
			text: t("This integration does not start.", "Deze integratie start niet.") + (e.reason ? ` ${e.reason}` : ""),
			todo: t("Home Assistant keeps trying by itself. Does it stay like this? Reload the integration.", "Home Assistant probeert het zelf opnieuw. Blijft het zo? Laad de integratie opnieuw.")
		};
		case "login": return {
			icon: "mdi:account-key-outline",
			path: `/config/integrations/integration/${e.domain}`,
			text: t("Has to sign in again.", "Moet opnieuw inloggen."),
			todo: t("Open the integration and sign in.", "Open de integratie en log in.")
		};
		case "repair": return {
			icon: "mdi:wrench-outline",
			path: "/config/repairs",
			text: n || t("Home Assistant reports a problem.", "Home Assistant meldt een probleem."),
			todo: t("Home Assistant tells what to do.", "Home Assistant vertelt wat je kunt doen.")
		};
		case "lost": {
			let n = e.missing || [], r = n.slice(0, 3).join(", "), i = n.length > 3 ? t(` and ${n.length - 3} more`, ` en nog ${n.length - 3}`) : "", s = e.devices || 0;
			return {
				icon: "mdi:link-variant-off",
				path: a,
				text: n.length ? t(`This ${o} uses something that is gone: ${r}${i}.`, `${e.group === "script" ? "Dit script" : "Deze automatisering"} gebruikt iets dat er niet meer is: ${r}${i}.`) : t(`This ${o} uses ${s === 1 ? "a device" : `${s} devices`} that ${s === 1 ? "is" : "are"} gone.`, `${e.group === "script" ? "Dit script" : "Deze automatisering"} gebruikt ${s === 1 ? "een apparaat dat er niet meer is" : `${s} apparaten die er niet meer zijn`}.`),
				todo: t("Open it and choose the new name or device.", "Open hem en kies de nieuwe naam of het nieuwe apparaat.")
			};
		}
		case "invalid": return {
			icon: "mdi:robot-dead-outline",
			path: a,
			text: t(`There is a mistake in this ${o}, so it does not run.`, `Er zit een fout in ${e.group === "script" ? "dit script" : "deze automatisering"}, dus hij werkt niet.`),
			todo: t("Open it; the mistake is shown there.", "Open hem; daar staat wat er fout is.")
		};
		case "failed": return {
			icon: "mdi:robot-confused-outline",
			path: a,
			text: t("Went wrong the last time.", "Ging de laatste keer mis.") + (e.reason ? ` ${e.reason}` : ""),
			todo: t("Open it and look at its traces.", "Open hem en bekijk de sporen.")
		};
		case "off": return {
			icon: "mdi:robot-off-outline",
			path: a,
			text: t("This automation is switched off.", "Deze automatisering staat uit."),
			todo: t("On purpose? Then tap Ignore.", "Expres? Tik dan op Negeren.")
		};
		case "bridge": return {
			icon: "mdi:zigbee",
			text: t("Zigbee2MQTT is not running. No Zigbee device works now.", "Zigbee2MQTT draait niet. Geen enkel Zigbee-apparaat werkt nu."),
			todo: t("Start it again and check the Zigbee stick.", "Start het opnieuw en controleer de Zigbee-stick.")
		};
		case "bridge_restart": return {
			icon: "mdi:restart",
			text: t("Has to restart before new settings count.", "Moet opnieuw starten voordat nieuwe instellingen gelden.")
		};
		case "bridge_join": return {
			icon: "mdi:lock-open-variant-outline",
			text: t("New devices can join the network.", "Nieuwe apparaten kunnen nu meedoen."),
			todo: t("Not busy adding something? Then close it in Zigbee2MQTT.", "Niet bezig met toevoegen? Zet het dan dicht in Zigbee2MQTT.")
		};
		case "zigbee_offline": return {
			icon: "mdi:access-point-off",
			path: i,
			text: t("Does not answer", "Geeft geen antwoord") + (r ? t(`, last heard ${r}.`, `, laatst gehoord ${r}.`) : "."),
			todo: t("Check the power or the battery, and press its button once.", "Controleer de stroom of batterij, en druk één keer op de knop.")
		};
		case "silent": return {
			icon: "mdi:sleep",
			path: i,
			text: e.since ? t(`Nothing heard since ${r}.`, `Niets meer gehoord sinds ${r}.`) : t("Nothing heard for days.", "Al dagen niets gehoord."),
			todo: t("The battery is often empty; else pair it again.", "Vaak is de batterij leeg; koppel hem anders opnieuw.")
		};
		case "interview": return {
			icon: "mdi:account-question-outline",
			path: i,
			text: t("Was not added completely.", "Is niet helemaal toegevoegd."),
			todo: t("Pair it again, close to the Zigbee stick.", "Koppel hem opnieuw, dicht bij de Zigbee-stick.")
		};
		case "weak": return {
			icon: "mdi:signal-cellular-1",
			path: i,
			text: t(`Weak connection (${e.signal} of 255).`, `Zwakke verbinding (${e.signal} van 255).`),
			todo: t("A smart plug halfway passes on the signal.", "Een slimme stekker halverwege geeft het signaal door.")
		};
		case "left": return {
			icon: "mdi:exit-run",
			path: i,
			text: t(`Left the network ${e.times} times.`, `Is ${e.times} keer uit het netwerk gevallen.`),
			todo: t("Often a weak signal or an almost empty battery.", "Vaak een zwak signaal of een bijna lege batterij.")
		};
		case "matter_offline": return {
			icon: "mdi:access-point-off",
			path: i,
			text: t("No connection", "Geen verbinding") + (r ? t(`, since ${r}.`, `, sinds ${r}.`) : "."),
			todo: e.network === "thread" ? t("Check the power or battery, and whether the Thread border router is on.", "Controleer de stroom of batterij, en of de Thread-router aan staat.") : t("Check the power and the wifi there.", "Controleer de stroom en de wifi daar.")
		};
		case "matter_weak": return {
			icon: "mdi:signal-cellular-1",
			path: i,
			text: t(`Weak connection (${e.signal} dBm).`, `Zwakke verbinding (${e.signal} dBm).`),
			todo: e.network === "wifi" ? t("An access point closer by helps.", "Een accesspoint dichterbij helpt.") : t("A Thread device on mains power halfway helps.", "Een Thread-apparaat op netstroom halverwege helpt.")
		};
		default: return {
			icon: "mdi:alert-circle-outline",
			path: i,
			text: e.reason || e.kind
		};
	}
}
// src/network.ts
var H = (e) => e == null ? "none" : e >= 100 ? "good" : e >= 50 ? "fair" : "poor", it = (e, t) => e == null ? "none" : e >= (t ? -67 : -75) ? "good" : e > (t ? -80 : -90) ? "fair" : "poor";
function at(e) {
	let t = new Map(e.nodes.map((e) => [e.ieee, e])), n = /* @__PURE__ */ new Map();
	for (let { from: r, to: i, lqi: a } of e.links) if (t.has(r) && t.has(i) && r !== i) for (let [e, t] of [[r, i], [i, r]]) n.has(e) || n.set(e, /* @__PURE__ */ new Map()), n.get(e).set(t, Math.min(a, n.get(e).get(t) ?? 255));
	let r = (e) => t.get(e)?.type !== "EndDevice", i = e.nodes.find((e) => e.type === "Coordinator") || [...e.nodes].filter((e) => r(e.ieee)).sort((e, t) => (n.get(t.ieee)?.size || 0) - (n.get(e.ieee)?.size || 0))[0] || e.nodes[0], a = /* @__PURE__ */ new Map();
	if (!i) return {
		spots: a,
		rings: []
	};
	let o = /* @__PURE__ */ new Map([[i.ieee, 0]]), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set();
	for (;;) {
		let e;
		for (let [t, n] of o) !c.has(t) && (e === void 0 || n < o.get(e)) && (e = t);
		if (e === void 0) break;
		if (c.add(e), e === i.ieee || r(e)) for (let [t, r] of n.get(e) || []) {
			let n = o.get(e) + 1 + (255 / Math.max(r, 5)) ** 1.5;
			n < (o.get(t) ?? Infinity) && (o.set(t, n), s.set(t, e));
		}
	}
	let l = /* @__PURE__ */ new Map();
	for (let [e, t] of s) l.set(t, [...l.get(t) || [], e]);
	let u = /* @__PURE__ */ new Map(), d = (e) => {
		let t = (l.get(e) || []).reduce((e, t) => e + d(t), 0) || 1;
		return u.set(e, t), t;
	};
	d(i.ieee);
	let f = 0, p = e.nodes.filter((e) => !o.has(e.ieee)), m = (e, r, i, o) => {
		f = Math.max(f, r);
		let c = (i + o) / 2, d = s.get(e);
		a.set(e, {
			node: t.get(e),
			x: 0,
			y: 0,
			depth: r,
			angle: c,
			...d ? {
				parent: d,
				lqi: n.get(d).get(e)
			} : {}
		});
		let p = i, h = (l.get(e) || []).sort((e, t) => u.get(t) - u.get(e) || e.localeCompare(t)), g = h.reduce((e, t) => e + u.get(t), 0);
		for (let e of h) {
			let t = p + (o - i) * u.get(e) / g;
			m(e, r + 1, p, t), p = t;
		}
	};
	m(i.ieee, 0, -Math.PI / 2, Math.PI * 1.5), p.forEach((e, t) => a.set(e.ieee, {
		node: e,
		x: 0,
		y: 0,
		depth: -1,
		angle: -Math.PI / 2 + (t + .5) / p.length * Math.PI * 2
	}));
	let h = Math.max(f + (p.length ? .5 : 0), 1);
	for (let e of a.values()) {
		let t = (e.depth < 0 ? h : e.depth) / h;
		e.x = Math.cos(e.angle) * t, e.y = Math.sin(e.angle) * t;
	}
	return {
		spots: a,
		rings: Array.from({ length: f }, (e, t) => (t + 1) / h)
	};
}
// src/devices-page.ts
var ot = [
	"high",
	"medium",
	"low"
], st = [
	[
		"zigbee",
		"mdi:zigbee",
		"Zigbee"
	],
	[
		"matter",
		"mdi:vector-triangle",
		"Matter"
	],
	[
		"other",
		"mdi:lan",
		""
	]
], U = class extends o {
	constructor(...e) {
		super(...e), this.language = "en", this.failed = !1, this.tab = "all", this.find = "", this.kind = "", this.busy = "", this.showIgnored = !1, this.problem = "", this.chosen = {}, this.titles = {}, this.timer = 0, this.loading = !1, this.asked = 0, this.s = (e, t) => this.language.startsWith("nl") ? t : e;
	}
	get admin() {
		return !!this.hass?.user?.is_admin;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => {
			(this.report?.zigbee.some((e) => e.scanning) || Date.now() - this.asked > 55e3) && this.load();
		}, 1e4);
	}
	disconnectedCallback() {
		clearInterval(this.timer), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("hass") && this.hass && !this.asked && this.load();
	}
	async load(e = { type: "family_home/health" }) {
		if (this.loading) return !1;
		this.loading = !0, this.asked = Date.now();
		try {
			return this.report = await this.hass.callWS(e), this.failed = !1, this.name(), !0;
		} catch {
			return e.type === "family_home/health" && (this.failed = !0), !1;
		} finally {
			this.loading = !1;
		}
	}
	async name() {
		let e = this.report.issues.filter((e) => e.kind === "repair" && !(e.id in this.titles));
		if (e.length && this.hass?.loadBackendTranslation) try {
			let t = await this.hass.loadBackendTranslation("issues", [...new Set(e.map((e) => e.domain))]), n = { ...this.titles };
			for (let r of e) n[r.id] = t(`component.${r.domain}.issues.${r.translation_key}.title`, r.placeholders || {}) || "";
			this.titles = n;
		} catch {}
	}
	async ignore(e) {
		this.busy = e.id, this.problem = "", await this.load({
			type: "family_home/health_ignore",
			issue: e.id,
			ignore: !e.ignored
		}) || (this.problem = this.s("That could not be saved. Try again.", "Dat kon niet worden opgeslagen. Probeer het opnieuw.")), this.busy = "";
	}
	async scan(e) {
		this.busy = e, this.problem = "", await this.load({
			type: "family_home/zigbee_map",
			base: e
		}) || (this.problem = this.s("The map could not be made. Is Zigbee2MQTT running?", "De kaart kon niet worden gemaakt. Draait Zigbee2MQTT?")), this.busy = "";
	}
	go(e) {
		history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
	}
	render() {
		let e = S`<h1><span class="title"><ha-icon icon="mdi:devices"></ha-icon></span>${this.s("Devices", "Apparaten")}</h1>`, t = this.report;
		if (!t) return S`${e}<p class=${this.failed ? "problem" : "muted"} role="status">${this.failed ? this.s("The devices could not be read. It tries again in a minute.", "De apparaten konden niet worden gelezen. Over een minuut opnieuw.") : this.s("Loading…", "Laden…")}</p>`;
		let n = tt(t.issues), r = nt(n);
		return S`${e}<nav class="pages" role="tablist" aria-label=${this.s("Devices", "Apparaten")}>
        <button role="tab" aria-selected=${this.tab === "all"} class=${this.tab === "all" ? "active" : ""} @click=${() => {
			this.tab = "all";
		}}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("All devices", "Alle apparaten")}</button>
        <button role="tab" aria-selected=${this.tab === "attention"} class=${this.tab === "attention" ? "active" : ""} @click=${() => {
			this.tab = "attention";
		}}><ha-icon icon=${r ? "mdi:alert-outline" : "mdi:check-circle-outline"}></ha-icon>${this.s("Needs attention", "Aandacht nodig")}${r ? S`<span class="count ${r}">${n.length}</span>` : s}</button></nav>
      ${this.failed ? S`<p class="problem" role="alert">${this.s("No connection just now; this is how it was.", "Even geen verbinding; dit is hoe het was.")}</p>` : s}${this.problem ? S`<p class="problem" role="alert">${this.problem}</p>` : s}
      ${this.tab === "all" ? this.all(t) : this.attention(t, n)}`;
	}
	all(e) {
		let t = this.find.trim().toLowerCase(), n = (e) => e.network || "other", r = st.filter(([t]) => e.devices.some((e) => n(e) === t)), i = e.devices.filter((e) => (!this.kind || n(e) === this.kind) && (!t || [
			e.name,
			e.area,
			e.maker,
			e.model,
			...e.integration
		].join(" ").toLowerCase().includes(t))), a = [...new Set(i.map((e) => e.area))].sort((e, t) => e === null ? 1 : t === null ? -1 : e.localeCompare(t, this.language)), o = /* @__PURE__ */ new Map();
		for (let t of tt(e.issues)) t.device_id && o.set(t.device_id, [...o.get(t.device_id) || [], t]);
		return S`<div class="filter"><label class="find"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" .value=${this.find} placeholder=${this.s("Search a device", "Zoek een apparaat")} aria-label=${this.s("Search a device", "Zoek een apparaat")} @input=${(e) => {
			this.find = e.target.value;
		}}></label>
        ${r.length > 1 ? S`<div class="pages small" role="group" aria-label=${this.s("Connection", "Verbinding")}>${[[
			"",
			"",
			this.s("All", "Alles")
		], ...r].map(([e, , t]) => S`<button class=${this.kind === e ? "active" : ""} aria-pressed=${this.kind === e} @click=${() => {
			this.kind = e;
		}}>${t || this.s("Other", "Overig")}</button>`)}</div>` : s}
        <span class="muted">${i.length} ${i.length === 1 ? this.s("device", "apparaat") : this.s("devices", "apparaten")}</span></div>
      ${a.length ? S`<div class="rooms">${a.map((e) => S`<section class="card"><h3>${e || this.s("Without a room", "Zonder kamer")}</h3><ul class="list">${i.filter((t) => t.area === e).map((e) => this.row(e, o.get(e.id)))}</ul></section>`)}</div>` : S`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}`;
	}
	row(e, t = []) {
		let n = nt(t), r = [e.maker, e.model].filter(Boolean).join(" ") || e.integration.join(", "), i = t[0] && rt(t[0], this.s, this.titles[t[0].id]), a = S`<span class="dot ${n || (e.available ? "good" : "off")}"></span><span class="what"><b>${e.name}</b><small>${i ? i.text : e.available ? r : this.s("Not available now", "Nu niet beschikbaar")}</small></span>
      ${e.battery === null ? s : S`<span class="fact" title=${this.s("Battery", "Batterij")}><ha-icon icon=${e.battery <= 20 ? "mdi:battery-20" : e.battery <= 60 ? "mdi:battery-50" : "mdi:battery"}></ha-icon>${Math.round(e.battery)}%</span>`}
      ${e.signal === null ? s : S`<span class="fact" title=${this.s("Signal", "Signaal")}>${this.bars(e.network === "matter" ? it(e.signal, e.signal > -60) : H(e.signal))}</span>`}`;
		return S`<li>${this.admin ? S`<button @click=${() => this.go(`/config/devices/device/${e.id}`)}>${a}</button>` : S`<div class="plain">${a}</div>`}</li>`;
	}
	bars(e) {
		let t = {
			good: 3,
			fair: 2,
			poor: 1,
			none: 0
		}[e] || 0, n = {
			good: this.s("good", "goed"),
			fair: this.s("fair", "matig"),
			poor: this.s("poor", "slecht"),
			none: "?"
		}[e];
		return S`<span class="bars ${e}" role="img" aria-label=${`${this.s("Signal", "Signaal")}: ${n}`}>${[
			1,
			2,
			3
		].map((e) => S`<i class=${e <= t ? "on" : ""}></i>`)}</span>`;
	}
	attention(e, t) {
		let n = {
			high: this.s("Now", "Nu doen"),
			medium: this.s("Soon", "Binnenkort"),
			low: this.s("Good to know", "Goed om te weten")
		}, r = t.filter((e) => !["zigbee", "matter"].includes(e.group)), i = e.issues.filter((e) => e.ignored);
		return S`<div class="tiles">${ot.map((e) => {
			let r = t.filter((t) => t.level === e).length;
			return S`<div class="tile ${r ? e : ""}"><b>${r}</b><span>${n[e]}</span></div>`;
		})}</div>
      ${e.starting ? S`<p class="muted">${this.s("Home Assistant is still starting; the list is not complete yet.", "Home Assistant start nog op; de lijst is nog niet compleet.")}</p>` : s}
      <div class="split"><div class="column"><section class="card"><h3><ha-icon icon="mdi:home-assistant"></ha-icon>${this.s("House and Home Assistant", "Huis en Home Assistant")}</h3>
          ${r.length ? this.list(r) : this.fine(this.s("Everything works.", "Alles werkt."))}</section>
        ${i.length ? S`<section class="card"><button class="more" aria-expanded=${this.showIgnored} @click=${() => {
			this.showIgnored = !this.showIgnored;
		}}><ha-icon icon=${this.showIgnored ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>${this.s("Ignored", "Genegeerd")} (${i.length})</button>${this.showIgnored ? this.list(i) : s}</section>` : s}</div>
      <div class="column">${e.zigbee.map((n) => this.zigbee(n, t, e.zigbee.length > 1))}${e.matter ? this.matter(e.matter, t) : s}
        ${!e.zigbee.length && !e.matter ? S`<section class="card"><h3><ha-icon icon="mdi:zigbee"></ha-icon>${this.s("Zigbee and Matter", "Zigbee en Matter")}</h3><p class="muted">${this.s("No network found. Zigbee shows up here with Zigbee2MQTT and MQTT, Matter with the Matter integration.", "Geen netwerk gevonden. Zigbee komt hier met Zigbee2MQTT en MQTT, Matter met de Matter-integratie.")}</p></section>` : s}</div></div>`;
	}
	fine(e) {
		return S`<p class="fine"><ha-icon icon="mdi:check-circle"></ha-icon>${e}</p>`;
	}
	list(e) {
		return S`<ul class="issues">${e.map((e) => {
			let t = rt(e, this.s, this.titles[e.id]);
			return S`<li class=${e.level}><span class="mark"><ha-icon icon=${t.icon}></ha-icon></span>
      <div><b>${e.title}</b>${e.area ? S` <small class="muted">${e.area}</small>` : s}<p>${t.text}</p>${t.todo ? S`<p class="muted">${t.todo}</p>` : s}
        ${this.admin ? S`<div class="acts">${t.path ? S`<button @click=${() => this.go(t.path)}>${this.s("Open", "Openen")}</button>` : s}<button class="quiet" ?disabled=${this.busy === e.id} @click=${() => void this.ignore(e)}>${e.ignored ? this.s("Show again", "Weer tonen") : this.s("Ignore", "Negeren")}</button></div>` : s}</div></li>`;
		})}</ul>`;
	}
	facts(e) {
		return S`<dl>${e.filter(([, e]) => e != null && e !== "").map(([e, t]) => S`<div><dt>${e}</dt><dd>${t}</dd></div>`)}</dl>`;
	}
	zigbee(e, t, n) {
		let r = t.filter((t) => t.group === "zigbee" && t.base === e.base), i = e.devices.filter((e) => e.router).length, a = e.devices.filter((e) => e.signal !== null && e.available).sort((e, t) => e.signal - t.signal).slice(0, 5), o = e.map?.at, c = e.devices.filter((e) => e.available).length;
		return S`<section class="card"><h3><ha-icon icon="mdi:zigbee"></ha-icon>${n ? `Zigbee · ${e.base}` : "Zigbee"}<small class="state ${e.online === !1 ? "high" : "good"}">${e.online === !1 ? this.s("Not running", "Draait niet") : this.s("Running", "Draait")}</small></h3>
      ${this.facts([
			[this.s("Connected", "Verbonden"), `${c} / ${e.devices.length}`],
			[this.s("Pass on signals", "Geven signaal door"), i],
			[this.s("Channel", "Kanaal"), e.channel],
			["Zigbee2MQTT", e.version]
		])}
      ${r.length ? this.list(r) : this.fine(this.s("No problems in this network.", "Geen problemen in dit netwerk."))}
      ${a.length ? S`<h4>${this.s("Weakest connections", "Zwakste verbindingen")}</h4><ul class="weak">${a.map((e) => S`<li>${this.bars(H(e.signal))}<span>${e.title}</span><small class="muted">${e.signal} · ${et(e.seen, this.s)}</small></li>`)}</ul>` : s}
      <h4>${this.s("Map", "Kaart")}${o ? S`<small class="muted">${et(o, this.s)}</small>` : s}</h4>
      ${e.map ? this.picture(e.base, e.map, (t) => e.devices.find((e) => e.id === t)?.model) : S`<p class="muted">${this.s("The map shows which device passes on the signal of which.", "De kaart laat zien welk apparaat het signaal van welk apparaat doorgeeft.")}</p>`}
      ${e.scanning ? S`<p class="muted" role="status"><span class="spin"></span>${this.s("Making the map. Every device is asked for its neighbours; that can take some minutes.", "Kaart maken. Elk apparaat wordt naar zijn buren gevraagd; dat kan een paar minuten duren.")}</p>` : this.admin && e.online !== !1 ? S`<button class="wide" ?disabled=${this.busy === e.base} @click=${() => void this.scan(e.base)}><ha-icon icon="mdi:refresh"></ha-icon>${e.map ? this.s("Make a new map", "Nieuwe kaart maken") : this.s("Make the map", "Kaart maken")}</button><p class="muted tiny">${this.s("Zigbee can be a little slower while it is made.", "Zigbee kan even wat trager zijn terwijl hij wordt gemaakt.")}</p>` : s}</section>`;
	}
	matter(e, t) {
		let n = t.filter((e) => e.group === "matter"), r = {
			thread: "Thread",
			wifi: this.s("Wi-Fi", "Wifi"),
			ethernet: this.s("Cable", "Kabel")
		}, i = {
			leader: this.s("leads the network", "leidt het netwerk"),
			router: this.s("passes on signals", "geeft signaal door"),
			sleepy: this.s("on a battery", "op batterij"),
			end: ""
		}, a = (e) => [e.network ? r[e.network] : "", e.bridge ? "bridge" : e.role ? i[e.role] : ""].filter(Boolean).join(", ");
		return S`<section class="card"><h3><ha-icon icon="mdi:vector-triangle"></ha-icon>Matter<small class="state good">${this.s("Running", "Draait")}</small></h3>
      ${this.facts([
			[this.s("Connected", "Verbonden"), `${e.devices.filter((e) => e.available).length} / ${e.devices.length}`],
			["Thread", e.devices.filter((e) => e.network === "thread").length],
			[this.s("Wi-Fi", "Wifi"), e.devices.filter((e) => e.network === "wifi").length]
		])}
      ${n.length ? this.list(n) : this.fine(this.s("No problems in this network.", "Geen problemen in dit netwerk."))}
      <h4>${this.s("Devices", "Apparaten")}</h4><ul class="weak">${e.devices.map((e) => S`<li>${this.bars(e.available ? it(e.rssi, e.network === "wifi") : "none")}<span>${e.title}</span><small class="muted">${e.available ? a(e) : this.s("no connection", "geen verbinding")}</small></li>`)}</ul>
      ${e.map ? S`<h4>${this.s("Thread map", "Kaart van Thread")}</h4>${this.picture("matter", e.map, () => void 0)}` : s}</section>`;
	}
	picture(e, n, r) {
		let { spots: i, rings: a } = at(n), o = (e) => (e * 150).toFixed(1), c = this.chosen[e], l = c ? i.get(c) : void 0, u = (e) => {
			let t = i.get(e)?.node;
			return t?.type === "Coordinator" ? this.s("Zigbee stick", "Zigbee-stick") : t?.name || this.s("Thread router", "Thread-router");
		}, d = /* @__PURE__ */ new Set();
		for (let e = c; e && i.has(e) && !d.has(e); e = i.get(e).parent) d.add(e);
		let f = (t) => {
			this.chosen = {
				...this.chosen,
				[e]: this.chosen[e] === t ? "" : t
			};
		}, p = (e) => e === "Coordinator" ? 11 : e === "EndDevice" ? 5 : 8;
		return S`<svg class="map ${c ? "picked" : ""} ${i.size < 10 ? "few" : ""}" viewBox="-172 -172 344 344" role="group" aria-label=${this.s("Map of the network", "Kaart van het netwerk")}>
      ${a.map((e) => t`<circle class="ring" r=${o(e)}></circle>`)}
      ${[...i].filter(([, e]) => e.parent).map(([e, n]) => {
			let r = i.get(n.parent);
			return t`<line class="${H(n.lqi)} ${d.has(e) ? "way" : ""}" x1=${o(n.x)} y1=${o(n.y)} x2=${o(r.x)} y2=${o(r.y)}></line>`;
		})}
      ${[...i].map(([e, n]) => t`<g class="node ${n.node.type === "EndDevice" ? "end" : n.node.type === "Coordinator" ? "middle" : "router"} ${n.depth < 0 || n.node.failed ? "lost" : ""} ${d.has(e) ? "way" : ""}" transform=${`translate(${o(n.x)} ${o(n.y)})`} tabindex="0" role="button" aria-label=${u(e)} aria-pressed=${c === e} @click=${() => f(e)} @keydown=${(t) => {
			(t.key === "Enter" || t.key === " ") && (t.preventDefault(), f(e));
		}}><circle class="hit" r="13"></circle><circle r=${p(n.node.type)}></circle></g>`)}</svg>
      <p class="caption" role="status">${l ? S`<b>${u(c)}</b> ${l.parent ? S`${this.s("via", "via")} ${[...d].slice(1).map(u).join(" → ")} · ${this.s("signal", "signaal")} ${this.bars(H(l.lqi))}` : l.depth < 0 ? this.s("is not heard by any other device", "wordt door geen enkel ander apparaat gehoord") : this.s("is the middle of the network", "is het midden van het netwerk")}${r(c) ? S`<br><small class="muted">${r(c)}</small>` : s}` : S`<span class="muted">${this.s("Tap a dot to see what it is.", "Tik op een stip om te zien wat het is.")}</span>`}</p>
      <p class="key muted"><span><i class="router"></i>${this.s("passes on", "geeft door")}</span><span><i class="end"></i>${this.s("does not pass on", "geeft niet door")}</span><span><i class="lost"></i>${this.s("not heard", "niet gehoord")}</span><span><i class="bar good"></i>${this.s("good", "goed")}</span><span><i class="bar fair"></i>${this.s("fair", "matig")}</span><span><i class="bar poor"></i>${this.s("poor", "slecht")}</span></p>`;
	}
	static {
		this.styles = [y, _`
    :host { --good:var(--green); --fair:#e0932f; --poor:#e5484d; }
    h1 { display:flex; align-items:center; gap:10px; margin:0 0 16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--blue); background:color-mix(in srgb,var(--blue) 18%,transparent); }
    h3 { display:flex; align-items:center; gap:9px; font-size:16px; } h3 ha-icon { color:var(--muted); } h4 { display:flex; justify-content:space-between; align-items:baseline; margin:6px 0 0; font-size:13.5px; } h4 small { font-weight:500; }
    .problem { margin:12px 0 0; color:var(--poor); } .small { font-size:12.5px; } .tiny { font-size:12px; }
    .pages { display:flex; width:fit-content; max-width:100%; gap:4px; padding:4px; border-radius:16px; background:var(--panel,var(--surface)); border:1px solid var(--line); overflow-x:auto; scrollbar-width:none; } .pages button { min-height:44px; padding:0 14px; border:0; border-radius:12px; background:transparent; color:var(--muted); font-weight:650; white-space:nowrap; } .pages button.active { background:var(--orange-soft); color:var(--orange); } .pages.small button { min-height:38px; }
    .count { display:grid; place-items:center; min-width:24px; height:24px; padding:0 7px; border-radius:12px; color:#fff; font-size:13px; background:#7b8494; } .count.high { background:#c93a40; } .count.medium { background:#a8600f; }
    .card { display:flex; flex-direction:column; gap:12px; min-width:0; padding:18px 20px; border:1px solid var(--line); border-radius:var(--radius,20px); background:var(--panel,var(--surface)); box-shadow:var(--shadow); }
    .filter { display:flex; flex-wrap:wrap; align-items:center; gap:10px 14px; margin:16px 0; } .find { display:flex; align-items:center; gap:8px; flex:0 1 300px; padding-left:12px; border:1px solid var(--line); border-radius:14px; background:var(--panel,var(--surface)); } .find:focus-within { outline:3px solid var(--orange); outline-offset:2px; } .find input { border:0; background:transparent; outline:none; } .find ha-icon { color:var(--muted); }
    .rooms { columns:3 300px; column-gap:16px; } .rooms .card { break-inside:avoid; margin-bottom:16px; gap:6px; }
    ul { list-style:none; margin:0; padding:0; } .list { margin:0 -8px; } .list button,.plain { display:flex; align-items:center; justify-content:flex-start; gap:11px; width:100%; min-height:50px; padding:6px 8px; border:0; border-radius:12px; background:transparent; text-align:left; font-weight:400; } .list button:hover { background:var(--row,var(--soft)); }
    .what { flex:1; min-width:0; display:grid; } .what b { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600; } .what small { color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .fact { display:flex; align-items:center; gap:3px; flex:none; color:var(--muted); font-size:12.5px; } .fact ha-icon { --mdc-icon-size:16px; }
    .dot { width:9px; height:9px; border-radius:50%; flex:none; background:var(--good); } .dot.off,.dot.low { background:var(--muted); } .dot.high { background:var(--poor); } .dot.medium { background:var(--fair); }
    .bars { display:inline-flex; align-items:flex-end; gap:2px; height:14px; flex:none; vertical-align:-2px; } .bars i { width:4px; height:5px; border-radius:1.5px; background:color-mix(in srgb,var(--muted) 35%,transparent); } .bars i:nth-child(2) { height:9px; } .bars i:nth-child(3) { height:13px; } .bars.good .on { background:var(--good); } .bars.fair .on { background:var(--fair); } .bars.poor .on { background:var(--poor); }
    .tiles { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin:16px 0; max-width:620px; } .tile { display:flex; align-items:baseline; gap:10px; padding:12px 16px; border:1px solid var(--line); border-radius:16px; background:var(--panel,var(--surface)); } .tile b { font-size:26px; line-height:1.1; color:var(--muted); } .tile span { color:var(--muted); font-weight:600; font-size:13px; } .tile.high b { color:var(--poor); } .tile.medium b { color:var(--fair); } .tile.low b { color:var(--text); }
    .split { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; align-items:start; margin-top:16px; } .column { display:grid; gap:16px; min-width:0; }
    .issues { display:grid; gap:2px; } .issues li { display:flex; gap:12px; padding:12px 0; border-top:1px solid var(--line); } .issues li:first-child { border-top:0; padding-top:2px; } .issues li>div { flex:1; min-width:0; overflow-wrap:anywhere; } .issues b { font-size:14.5px; } .issues p { margin-top:2px; font-size:13.5px; } .mark { display:grid; place-items:center; width:38px; height:38px; flex:none; border-radius:12px; color:var(--muted); background:var(--soft); } .high>.mark { color:var(--poor); background:color-mix(in srgb,var(--poor) 14%,transparent); } .medium>.mark { color:var(--fair); background:color-mix(in srgb,var(--fair) 16%,transparent); }
    .acts { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; } .acts button { min-height:38px; padding:0 14px; border-radius:11px; } .acts .quiet { border-color:transparent; background:transparent; color:var(--muted); } .more { align-self:flex-start; border-color:transparent; background:transparent; color:var(--muted); padding:0 6px; }
    .fine { display:flex; align-items:center; gap:9px; font-weight:600; } .fine ha-icon { color:var(--good); } .state { margin-left:auto; font-size:12.5px; font-weight:650; } .state.good { color:var(--good); } .state.high { color:var(--poor); }
    dl { display:flex; flex-wrap:wrap; gap:8px; margin:0; } dl div { flex:1 1 90px; padding:9px 12px; border:1px solid var(--line); border-radius:14px; background:var(--row,var(--soft)); } dt { color:var(--muted); font-size:12px; } dd { margin:0; font-weight:700; font-size:15px; }
    .weak { display:grid; gap:7px; } .weak li { display:flex; align-items:center; gap:10px; font-size:13.5px; } .weak span:nth-child(2) { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .weak small { white-space:nowrap; }
    .map { width:100%; max-width:460px; margin:0 auto; overflow:visible; touch-action:manipulation; } .map.few { max-width:300px; } .map .ring { fill:none; stroke:var(--line); stroke-width:1; stroke-dasharray:2 5; } .map line { stroke-width:2; } line.good { stroke:var(--good); } line.fair { stroke:var(--fair); } line.poor { stroke:var(--poor); stroke-dasharray:5 4; }
    .node { cursor:pointer; outline:none; } .node circle { fill:var(--blue); stroke:var(--panel,var(--surface)); stroke-width:2; } .node.end circle { fill:var(--muted); } .node.middle circle { fill:var(--orange); } .node.lost circle:last-child { fill:var(--panel,var(--surface)); stroke:var(--poor); stroke-width:2.5; } .node .hit { fill:transparent !important; stroke:none; } .node:focus-visible circle:last-child { stroke:var(--text); stroke-width:3; } .picked line:not(.way) { opacity:.22; } .picked .node:not(.way) { opacity:.38; } .picked line.way { stroke-width:3.5; }
    .caption { min-height:42px; text-align:center; font-size:13.5px; } .key { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 14px; font-size:12px; } .key span { display:flex; align-items:center; gap:6px; } .key i { width:11px; height:11px; border-radius:50%; box-sizing:border-box; } .key .router { background:var(--blue); } .key .end { width:8px; height:8px; background:var(--muted); } .key .lost { border:2.5px solid var(--poor); } .key .bar { width:16px; height:3px; border-radius:2px; } .key .bar.good { background:var(--good); } .key .bar.fair { background:var(--fair); } .key .bar.poor { background:var(--poor); }
    .wide { align-self:stretch; } .spin { display:inline-block; width:14px; height:14px; margin-right:8px; vertical-align:-2px; border:2px solid var(--line); border-top-color:var(--orange); border-radius:50%; animation:spin 1s linear infinite; } @keyframes spin { to { transform:rotate(1turn); } } @media (prefers-reduced-motion: reduce) { .spin { animation:none; } }
    @media (max-width: 960px) { .split { grid-template-columns:minmax(0,1fr); } } @media (max-width: 560px) { .tile { flex-direction:column; gap:2px; padding:10px 12px; } .find { flex:1 1 100%; } .pages:not(.small) { width:100%; } .pages:not(.small) button { flex:1; padding:0 8px; } }
  `];
	}
};
x([p({ attribute: !1 })], U.prototype, "hass", void 0), x([p()], U.prototype, "language", void 0), x([u()], U.prototype, "report", void 0), x([u()], U.prototype, "failed", void 0), x([u()], U.prototype, "tab", void 0), x([u()], U.prototype, "find", void 0), x([u()], U.prototype, "kind", void 0), x([u()], U.prototype, "busy", void 0), x([u()], U.prototype, "showIgnored", void 0), x([u()], U.prototype, "problem", void 0), x([u()], U.prototype, "chosen", void 0), x([u()], U.prototype, "titles", void 0), U = x([a("family-home-devices")], U);
// src/photos.ts
var ct = "family-organizer-idle-photos", lt = (e, t, n) => e === "true" || e !== "false" && !!n && Array.isArray(t) && t.includes(n), ut = (e, t = 0) => e.photo_frame_minutes || t || 5, dt = (e) => e.media_class === "image" || String(e.media_content_type || "").startsWith("image/");
async function ft(e, t, n = !0) {
	let r = (await e.callWS({
		type: "media_source/browse_media",
		media_content_id: t
	})).children || [], i = r.filter(dt).map((e) => e.media_content_id);
	if (n) for (let t of r.filter((e) => e.can_expand).slice(0, 25)) i.push(...await ft(e, t.media_content_id, !1).catch(() => []));
	return i;
}
function pt(e, t = Math.random) {
	let n = [...e];
	for (let e = n.length - 1; e > 0; e--) {
		let r = Math.floor(t() * (e + 1));
		[n[e], n[r]] = [n[r], n[e]];
	}
	return n;
}
function mt(e, t = Date.now()) {
	return (Object.values(e).find((e) => e?.entity_id.startsWith("sensor.") && Array.isArray(e.attributes.events) && "next_event" in e.attributes)?.attributes.events || []).filter((e) => e.all_day || Date.parse(e.end) > t).sort((e, t) => Number(!!t.all_day) - Number(!!e.all_day) || e.start.localeCompare(t.start)).slice(0, 4);
}
// src/photo-frame.ts
var W = class extends o {
	constructor(...e) {
		super(...e), this.settings = {}, this.language = "en", this.twelve = !1, this.url = "", this.photos = [], this.index = -1, this.timer = 0, this.close = () => {
			this.dispatchEvent(new CustomEvent("close"));
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.begin();
	}
	disconnectedCallback() {
		clearInterval(this.timer), super.disconnectedCallback();
	}
	async begin() {
		try {
			this.photos = this.settings.photo_folder ? pt(await ft(this.hass, this.settings.photo_folder)) : [];
		} catch {
			this.photos = [];
		}
		this.isConnected && (await this.next(), clearInterval(this.timer), this.isConnected && (this.timer = window.setInterval(() => void this.next(), 3e4)));
	}
	async next() {
		if (this.requestUpdate(), !this.photos.length) return;
		let e = this.index = (this.index + 1) % this.photos.length;
		try {
			let t = await this.hass.callWS({
				type: "media_source/resolve_media",
				media_content_id: this.photos[e]
			});
			e === this.index && (this.url = t.url);
		} catch {}
	}
	updated() {
		let e = this.renderRoot.querySelector("dialog");
		e && !e.open && e.showModal();
	}
	time(e) {
		return new Date(e).toLocaleTimeString(this.language, {
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		});
	}
	render() {
		let e = mt(this.hass?.states || {});
		return S`<dialog aria-label=${this.language.startsWith("nl") ? "Fotolijst" : "Photo frame"} @click=${this.close} @cancel=${this.close} @keydown=${this.close}>
      ${this.url ? S`<img class="back" src=${this.url} alt=""><img class="photo" src=${this.url} alt="" @error=${() => {
			this.url = "";
		}}>` : s}
      <div class="info"><div><strong>${this.time(Date.now())}</strong><span>${(/* @__PURE__ */ new Date()).toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div>
        ${e.length ? S`<ul>${e.map((e) => S`<li><i></i>${e.all_day ? "" : `${this.time(e.start)} `}${e.title}</li>`)}</ul>` : s}</div></dialog>`;
	}
	static {
		this.styles = _`
    dialog { width:100vw; height:100vh; max-width:none; max-height:none; margin:0; padding:0; border:0; background:#111; color:#fff; overflow:hidden; cursor:pointer; font:20px/1.4 Inter,"Segoe UI",system-ui,sans-serif; }
    img { position:absolute; inset:0; width:100%; height:100%; } .back { object-fit:cover; filter:blur(30px) brightness(.5); transform:scale(1.1); } .photo { object-fit:contain; }
    .info { position:absolute; inset:auto 0 0; display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px 40px; padding:80px 32px 28px; background:linear-gradient(transparent,#000c); text-shadow:0 1px 4px #000; } .info>div { display:grid; gap:4px; }
    strong { font-size:clamp(48px,9vw,96px); line-height:1; font-weight:600; font-variant-numeric:tabular-nums; } span::first-letter { text-transform:uppercase; }
    ul { list-style:none; margin:0; padding:0; display:grid; gap:8px; } li { display:flex; align-items:center; gap:10px; } i { width:9px; height:9px; border-radius:50%; background:#f6c453; }
  `;
	}
};
x([p({ attribute: !1 })], W.prototype, "hass", void 0), x([p({ attribute: !1 })], W.prototype, "settings", void 0), x([p()], W.prototype, "language", void 0), x([p({ type: Boolean })], W.prototype, "twelve", void 0), x([u()], W.prototype, "url", void 0), W = x([a("family-home-photos")], W);
// src/family-bar.ts
var ht = {
	info: "var(--blue,#60a5fa)",
	run: "var(--orange,#f0a15e)",
	done: "var(--green,#4ade80)",
	warn: "#e0932f",
	bad: "#e5484d"
}, gt = class extends o {
	constructor(...e) {
		super(...e), this.news = [], this.chips = [], this.language = "en", this.twelve = !1, this.newsTitle = "", this.babycam = !1, this.dark = !1, this.now = /* @__PURE__ */ new Date(), this.timer = 0, this.away = (e) => {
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
			babycam: { type: Boolean },
			dark: { type: Boolean },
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
		return S`<header class=${`bar ${this.babycam ? "with-baby" : ""}`}>
      <div class="when"><div class="hello">${t}</div><div class="clock"><time datetime=${this.now.toISOString()}>${n}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
      <div class="news" role="list" aria-label=${this.newsTitle}>${r.map((e) => S`<button role="listitem" class="item" style=${`--tone:${ht[e.tone]}`} ?disabled=${!e.path && !e.entity} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? S`<small>${e.detail}</small>` : s}</span></button>`)}${i > 0 ? S`<span class="more">+${i}</span>` : s}</div>
      <div class="chips">${this.chips.map((e) => S`<div class="holder"><button class=${`chip ${e.tone}`} style=${`--tone:${ht[e.tone]}`} aria-expanded=${e.list?.length ? this.open === e.key : s} ?disabled=${!e.entity && !e.list?.length} @click=${() => this.pick(e)}><span class="dot"><ha-icon icon=${e.icon}></ha-icon></span><span class="words"><b>${e.text}</b>${e.detail ? S`<small>${e.detail}</small>` : s}</span></button>
        ${this.open === e.key && e.list?.length ? S`<div class="list" role="menu">${e.list.map((e) => S`<button role="menuitem" @click=${() => {
			this.open = void 0, this.more(e.entity);
		}}><span>${e.name}</span>${e.value ? S`<small>${e.value}</small>` : s}</button>`)}</div>` : s}</div>`)}</div>
      ${this.babycam ? S`<button class=${`baby ${this.dark ? "dark" : "light"}`} @click=${() => this.dispatchEvent(new CustomEvent("babycam"))}><ha-icon icon="mdi:baby-face-outline"></ha-icon><b>BABYcam</b></button>` : s}
    </header>`;
	}
	static {
		this.styles = _`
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
    .baby { grid-area:baby; align-self:stretch; flex-direction:column; justify-content:center; gap:6px; min-width:132px; min-height:64px; padding:10px 16px; border:0; border-radius:18px; font-size:17px; letter-spacing:.2px; } .baby b { font-weight:800; } .baby ha-icon { --mdc-icon-size:34px; display:inline-grid; place-items:center; } .baby.dark { background:#ffe600; color:#111; } .baby.light { background:#0057ff; color:#fff; } .baby:focus-visible { outline:3px solid var(--text); }
    .with-baby { grid-template-columns:auto minmax(0,1fr) auto auto; grid-template-areas:"when news chips baby"; }
    .list { position:absolute; right:0; top:calc(100% + 6px); z-index:20; display:grid; gap:4px; min-width:230px; max-height:320px; overflow:auto; padding:6px; border:1px solid var(--line); border-radius:14px; background:var(--surface); box-shadow:0 18px 40px rgba(0,0,0,.3); }
    .list button { justify-content:space-between; min-height:42px; padding:6px 12px; border:0; } .list small { color:var(--muted); }
    @container (max-width: 1750px) { .bar { grid-template-columns:auto minmax(0,1fr); grid-template-areas:"when chips" "news news"; } .with-baby { grid-template-columns:auto minmax(0,1fr) auto; grid-template-areas:"when chips baby" "news news baby"; } }
    @container (max-width: 700px) { .bar { grid-template-columns:1fr; grid-template-areas:"when" "news" "chips"; gap:12px; padding:12px 14px; } .with-baby { grid-template-columns:minmax(0,1fr) auto; grid-template-areas:"when baby" "news news" "chips chips"; } .baby { min-width:112px; padding:8px 12px; font-size:16px; } .baby ha-icon { --mdc-icon-size:28px; } .news { flex-direction:column; overflow:visible; } .item { max-width:none; min-width:0; } .item:nth-child(n+3) { display:none; } time { font-size:36px; } .item { flex:1 1 100%; } .chips { flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:none; margin:0 -14px; padding:0 14px 2px; } .holder,.chip { flex:none; } .list { position:fixed; left:14px; right:14px; top:auto; } }
    @media (prefers-reduced-motion: no-preference) { button { transition:border-color .15s; } }
  `;
	}
};
function _t(e) {
	customElements.get(e) || customElements.define(e, class extends gt {});
}
// src/doorbell.ts
var vt = "family-doorbell", yt = "family-doorbell-show", bt = [
	30,
	60,
	120,
	300
];
function G() {
	let e = null;
	try {
		e = JSON.parse(localStorage.getItem(vt) || "null");
	} catch {}
	return {
		on: e?.on !== !1,
		camera: typeof e?.camera == "string" ? e.camera : "",
		seconds: bt.includes(e?.seconds) ? e.seconds : 60
	};
}
var xt = (e) => localStorage.setItem(vt, JSON.stringify({
	...G(),
	...e
})), St = () => window.dispatchEvent(new CustomEvent(yt)), Ct = [
	"visitor",
	"doorbell",
	"ding"
];
function wt(e = {}, t = {}) {
	return Object.values(e).filter((e) => {
		if (!e) return !1;
		let [n, r] = e.entity_id.split(".");
		return n === "event" ? e.attributes.device_class === "doorbell" : n === "binary_sensor" && (Ct.includes(t.entities?.[e.entity_id]?.translation_key || "") || Ct.some((e) => r.endsWith(`_${e}`)));
	}).map((e) => e.entity_id);
}
function Tt(e) {
	return e ? e.entity_id.startsWith("event.") ? Number.isNaN(Date.parse(e.state)) || e.attributes.event_type === "motion" ? "" : e.state : e.state === "on" ? e.last_changed || "on" : "" : "";
}
function Et(e, t = {}, n = {}) {
	let r = (e) => n.entities?.[e], i = (e) => r(e)?.area_id || n.devices?.[r(e)?.device_id || ""]?.area_id;
	return Object.values(t).filter((e) => !!e && e.entity_id.startsWith("camera.") && e.state !== "unavailable").map(({ entity_id: t, attributes: n }) => ({
		id: t,
		score: (e && r(e)?.device_id && r(e).device_id === r(t)?.device_id ? 4 : 0) + (/deurbel|door ?bell/i.test(`${t} ${n.friendly_name || ""}`) ? 3 : 0) + (e && i(e) && i(e) === i(t) ? 2 : 0)
	})).filter(({ score: e }) => e).sort((e, t) => t.score - e.score || e.id.localeCompare(t.id))[0]?.id;
}
var K = () => window.familyDoorbell ??= {
	seen: {},
	until: 0,
	at: 0
};
function Dt(e, t, n, r = Date.now()) {
	let i;
	for (let a of e) {
		let e = Tt(t[a]), o = !(a in n);
		(e ? n[a] === e : !o) || (n[a] = e, e && (!o || Math.abs(r - Date.parse(e)) < 3e4) && (i = a));
	}
	return i;
}
var Ot = class {
	constructor() {
		this.ended = !1;
	}
	async start(e, t, n, r) {
		let i = await e.callWS({
			type: "camera/webrtc/get_client_config",
			entity_id: t
		});
		if (this.ended) return;
		let a = this.pc = new RTCPeerConnection(i.configuration), o = "", s = [], c = Promise.resolve(), l = (n) => void e.callWS({
			type: "camera/webrtc/candidate",
			entity_id: t,
			session_id: o,
			candidate: n.toJSON()
		}).catch(() => {});
		i.dataChannel && a.createDataChannel(i.dataChannel);
		for (let e of ["audio", "video"]) a.addTransceiver(e, { direction: "recvonly" });
		if (a.ontrack = (e) => n.addTrack(e.track), a.onicecandidate = ({ candidate: e }) => {
			e?.candidate && !i.getCandidatesUpfront && (o ? l(e) : s.push(e));
		}, a.onconnectionstatechange = () => {
			a.connectionState === "failed" && r();
		}, await a.setLocalDescription(await a.createOffer()), i.getCandidatesUpfront && await new Promise((e) => {
			let t = () => {
				a.iceGatheringState === "complete" && e();
			};
			a.onicegatheringstatechange = t, t(), setTimeout(e, 2e3);
		}), this.ended) return;
		let u = await e.connection.subscribeMessage((e) => {
			this.ended || (e.type === "session" ? (o = e.session_id, s.forEach(l), s = []) : e.type === "answer" ? c = a.setRemoteDescription({
				type: "answer",
				sdp: e.answer
			}).catch(r) : e.type === "candidate" ? c.then(() => a.addIceCandidate(e.candidate)).catch(() => {}) : e.type === "error" && r());
		}, {
			type: "camera/webrtc/offer",
			entity_id: t,
			offer: a.localDescription.sdp
		});
		this.ended ? u() : this.stop = u;
	}
	async received() {
		let e = {
			video: 0,
			audio: 0
		};
		return (await this.pc?.getStats())?.forEach((t) => {
			t.type === "inbound-rtp" && (t.kind === "video" ? e.video += (document.hidden ? void 0 : t.framesDecoded) ?? t.framesReceived ?? t.packetsReceived ?? 0 : e.audio += t.packetsReceived ?? 0);
		}), e;
	}
	end() {
		this.ended = !0, this.stop?.(), this.pc?.close();
	}
}, kt = class extends o {
	constructor(...e) {
		super(...e), this.language = "en", this.twelve = !1, this.open = !1, this.mode = "still", this.muted = !0, this.timer = 0, this.late = 0, this.still = "", this.pictures = "", this.test = () => {
			let e = this.hass?.states || {};
			this.ring(wt(e, this.hass)[0]);
		}, this.close = () => {
			K().until = 0, this.hide();
		}, this.tick = () => {
			if (Date.now() > K().until || localStorage.getItem("family-home-locked") === "1") return this.close();
			window.dispatchEvent(new Event("touchmove"));
		}, this.touch = () => {
			K().until = Math.max(K().until, Date.now() + G().seconds * 1e3);
		}, this.playing = () => {
			this.live && (clearTimeout(this.late), this.mode = "live");
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			language: {},
			twelve: { type: Boolean },
			open: { state: !0 },
			camera: { state: !0 },
			mode: { state: !0 },
			muted: { state: !0 }
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener(yt, this.test), this.requestUpdate("hass");
	}
	disconnectedCallback() {
		window.removeEventListener(yt, this.test), this.hide(), super.disconnectedCallback();
	}
	willUpdate(e) {
		if (!e.has("hass") || !this.hass?.states || !this.isConnected) return;
		let t = Dt(wt(this.hass.states, this.hass), this.hass.states, K().seen);
		G().on && localStorage.getItem("family-home-locked") !== "1" && (t ? this.ring(t) : !this.open && K().until > Date.now() && this.show());
	}
	ring(e) {
		Object.assign(K(), {
			bell: e,
			at: Date.now(),
			until: Date.now() + G().seconds * 1e3
		}), this.show();
	}
	show() {
		let e = window.fully;
		try {
			e?.turnScreenOn?.(), e?.stopScreensaver?.();
		} catch {}
		if (this.open) return;
		let t = this.hass?.states || {}, n = G().camera;
		this.camera = n && t[n] ? n : Et(K().bell, t, this.hass), this.mode = "still", this.pictures = "", this.muted = !0, this.open = !0;
		let r = this.camera && t[this.camera]?.attributes.entity_picture;
		this.still = r ? `${r}${r.includes("?") ? "&" : "?"}time=${Date.now()}` : "", this.timer = window.setInterval(this.tick, 1e3), this.tick(), this.tell(), this.camera && this.watch(this.camera);
	}
	watch(e) {
		let t = () => {
			this.live === n && (this.end(), this.open && (this.mode = "pictures"));
		}, n = this.live = new Ot();
		this.stream = new MediaStream(), this.late = window.setTimeout(t, 8e3), n.start(this.hass, e, this.stream, t).catch(t);
	}
	end() {
		clearTimeout(this.late), this.live?.end(), this.live = void 0, this.stream = void 0;
	}
	hide() {
		this.open && (clearInterval(this.timer), this.end(), this.open = !1, this.tell());
	}
	tell() {
		this.dispatchEvent(new CustomEvent("doorbell", { detail: this.open }));
	}
	updated() {
		let e = this.renderRoot.querySelector("dialog"), t = this.renderRoot.querySelector("video");
		e && !e.open && e.showModal(), t && (t.muted = this.muted, this.stream && t.srcObject !== this.stream && (t.srcObject = this.stream, t.play().catch(() => {})));
	}
	render() {
		if (!this.open) return s;
		let e = this.camera ? this.hass?.states?.[this.camera] : void 0, t = this.s("Somebody is at the door", "Er wordt aangebeld"), n = new Date(K().at).toLocaleTimeString(this.language, {
			hour: this.twelve ? "numeric" : "2-digit",
			minute: "2-digit",
			...this.twelve ? { hour12: !0 } : { hourCycle: "h23" }
		});
		return S`<dialog aria-label=${t} @cancel=${(e) => {
			e.preventDefault(), this.close();
		}} @pointerdown=${this.touch}>
      ${this.camera ? this.mode === "pictures" ? S`<img class="picture" src=${this.pictures ||= `/api/camera_proxy_stream/${this.camera}?token=${e?.attributes.access_token}`} alt="">` : S`${this.still && this.mode === "still" ? S`<img class="picture" src=${this.still} alt="" @error=${(e) => e.target.remove()}>` : s}<video class=${this.mode} autoplay playsinline muted @playing=${this.playing}></video>` : S`<p class="none"><ha-icon icon="mdi:doorbell"></ha-icon>${this.s("No camera was found for the doorbell. Choose one in Settings.", "Er is geen camera bij de deurbel gevonden. Kies er een bij Instellingen.")}</p>`}
      <header role="alert"><ha-icon icon="mdi:bell-ring"></ha-icon><b>${t}</b><span>${n}</span>${this.camera && this.mode === "still" ? S`<i role="status" aria-label=${this.s("Loading", "Laden")}></i>` : s}</header>
      <footer>${this.mode === "live" && this.stream?.getAudioTracks().length ? S`<button type="button" aria-pressed=${!this.muted} @click=${() => this.muted = !this.muted}><ha-icon icon=${this.muted ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon>${this.muted ? this.s("Sound on", "Geluid aan") : this.s("Sound off", "Geluid uit")}</button>` : s}
        <button type="button" class="close" @click=${this.close}><ha-icon icon="mdi:close"></ha-icon>${this.s("Close", "Sluiten")}</button></footer></dialog>`;
	}
	static {
		this.styles = _`
    dialog { position:fixed; inset:auto 0 0 0; box-sizing:border-box; width:calc(100vw / var(--babycam-zoom,1)); height:var(--full,100vh); height:var(--full,100dvh); max-width:none; max-height:none; margin:0; padding:0; border:0; overflow:hidden; background:#000; color:#fff; font:18px/1.4 Inter,"Segoe UI",system-ui,sans-serif; } dialog:focus { outline:0; }
    video,.picture { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; } video.still { opacity:0; }
    header,footer { position:absolute; left:0; right:0; display:flex; align-items:center; gap:12px; padding:18px max(20px,env(safe-area-inset-right)) 18px max(20px,env(safe-area-inset-left)); text-shadow:0 1px 4px #000; }
    header { top:0; padding-top:max(18px,env(safe-area-inset-top)); padding-bottom:44px; background:linear-gradient(#000b,transparent); pointer-events:none; } header b { font-size:clamp(20px,3.4vw,30px); } header span { font-variant-numeric:tabular-nums; opacity:.85; }
    footer { bottom:0; justify-content:center; flex-wrap:wrap; padding-top:44px; padding-bottom:max(20px,env(safe-area-inset-bottom)); background:linear-gradient(transparent,#000b); }
    ha-icon { --mdc-icon-size:28px; display:inline-grid; place-items:center; } header ha-icon { color:#f6c453; }
    button { display:inline-flex; align-items:center; gap:10px; min-height:60px; padding:0 26px; border:1px solid #fff5; border-radius:18px; background:#1d1f24d9; color:#fff; font:inherit; font-weight:600; cursor:pointer; touch-action:manipulation; } button.close { background:#fff; color:#111; } button:focus-visible { outline:3px solid #f6c453; outline-offset:3px; }
    .none { position:absolute; inset:0; display:grid; place-content:center; justify-items:center; gap:16px; margin:0; padding:30px; text-align:center; } .none ha-icon { --mdc-icon-size:72px; }
    i { width:20px; height:20px; border:3px solid #fff5; border-top-color:#fff; border-radius:50%; animation:turn 1s linear infinite; } @keyframes turn { to { transform:rotate(1turn); } } @media(prefers-reduced-motion:reduce) { i { animation-duration:3s; } }
  `;
	}
};
function At(e) {
	customElements.get(e) || customElements.define(e, class extends kt {});
}
// src/babycam.ts
var jt = (e) => e?.on && e.camera ? e.camera : void 0, Mt = 2e4, Nt = 4e3, Pt = 1e4, Ft = 1e4, It = class {
	constructor(e) {
		this.count = 0, this.spared = !1, this.ever = !1, this.good = this.looked = e;
	}
	fresh() {
		this.count = 0;
	}
	wait(e) {
		this.good = Math.max(this.good, e);
	}
	look(e, t) {
		return t - this.looked > Ft && !this.spared && (this.spared = !0, this.good = Math.max(this.good, t - Mt / 2)), this.looked = t, e > this.count && (this.count = e, this.good = t, this.ever = !0, this.spared = !1), Math.max(0, t - this.good);
	}
}, q = () => window.familyBabycam ??= { open: !1 }, Lt = "family-babycam", Rt = "family-babycam-changed", zt = "family-babycam-refuse", J = () => q().open;
function Bt(e) {
	return window.addEventListener(Rt, e), () => window.removeEventListener(Rt, e);
}
var Vt = (e) => {
	try {
		e ? sessionStorage.setItem(Lt, JSON.stringify(e)) : sessionStorage.removeItem(Lt);
	} catch {}
};
function Ht(e, t, n) {
	if (q().open) return;
	let r = document.createElement(e);
	r.hass = t, r.camera = n.camera, r.language = n.language, Object.assign(q(), {
		open: !0,
		element: r
	}), Vt(n), document.body.append(r), Wt();
}
function Ut(e, t) {
	if (q().open) return;
	let n = null;
	try {
		n = JSON.parse(sessionStorage.getItem(Lt) || "null");
	} catch {}
	n?.camera && Ht(e, t, n);
}
function Wt() {
	window.dispatchEvent(new CustomEvent(Rt)), window.dispatchEvent(new CustomEvent("family-kiosk-changed"));
}
var Gt = class {
	constructor() {
		try {
			this.audio = new AudioContext();
		} catch {}
	}
	get works() {
		return this.audio?.state === "running";
	}
	async wake() {
		try {
			await this.audio?.resume();
		} catch {}
		return this.works;
	}
	tone(e, t, n, r, i, a) {
		let o = this.audio, s = o.currentTime + n, c = o.createOscillator(), l = o.createGain();
		c.type = e, c.frequency.value = t, l.gain.setValueAtTime(0, s), l.gain.linearRampToValueAtTime(i, s + .01), a ? l.gain.exponentialRampToValueAtTime(.001, s + r) : (l.gain.setValueAtTime(i, s + r - .01), l.gain.linearRampToValueAtTime(0, s + r)), c.connect(l).connect(o.destination), c.start(s), c.stop(s + r);
	}
	chime() {
		this.works && (this.tone("sine", 659, .05, .7, .5, !0), this.tone("sine", 523, .45, 1, .5, !0));
	}
	beep() {
		if (this.works) for (let e of [
			0,
			.22,
			.44
		]) this.tone("square", 1150, e, .14, .35, !1);
	}
	end() {
		this.audio?.close().catch(() => {});
	}
}, Y = () => window.fully, Kt = class extends o {
	constructor(...e) {
		super(...e), this.camera = "", this.language = "en", this.quiet = 0, this.running = !1, this.note = "", this.small = !1, this.sound = new Gt(), this.pictures = new It(Date.now()), this.voice = new It(Date.now()), this.counts = {
			video: 0,
			audio: 0
		}, this.played = -1, this.since = 0, this.timer = 0, this.noted = 0, this.poked = 0, this.ticked = 0, this.chimed = !1, this.path = "", this.stop = () => {
			Vt(), Object.assign(q(), {
				open: !1,
				element: void 0
			}), this.remove(), Wt();
		}, this.still = 0, this.awake = () => {
			document.visibilityState === "visible" && navigator.wakeLock?.request("screen").then((e) => {
				this.isConnected ? this.lock = e : e.release();
			}, () => {});
		}, this.size = () => {
			let e = document.documentElement.style, t = innerWidth >= 900;
			e.setProperty("--babycam", "min(60vh, 56.25vw + 52px)"), e.setProperty("--babycam-zoom", t ? "0.8" : "1");
		}, this.tapped = (e) => {
			(!this.sound.works || this.video?.muted) && this.unmute();
			let t = this.renderRoot.querySelector(".stop")?.getBoundingClientRect();
			this.small || !t || e.composedPath().includes(this) || e.clientX >= t.left && e.clientX <= t.right && e.clientY >= t.top && e.clientY <= t.bottom && (e.preventDefault(), e.stopImmediatePropagation(), this.stop());
		}, this.back = () => {
			T(location.pathname) ? this.keepPath() : this.path && (this.say(this.stopFirst, 5e3), this.go(this.path));
		}, this.refuse = (e) => {
			e.type !== zt && e.stopImmediatePropagation(), this.say(this.stopFirst, 5e3);
		}, this.keys = (e) => {
			e.composedPath()[0]?.matches?.("input,textarea,select,[contenteditable]") || e.key.length === 1 && e.key !== " " && e.stopImmediatePropagation();
		};
	}
	static {
		this.properties = {
			language: {},
			quiet: { state: !0 },
			trouble: { state: !0 },
			running: { state: !0 },
			note: { state: !0 },
			small: {
				type: Boolean,
				reflect: !0
			}
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	get video() {
		return this.renderRoot.querySelector("video");
	}
	connectedCallback() {
		super.connectedCallback(), this.setAttribute("popover", "manual"), this.keepPath();
		for (let e of ["pushState", "replaceState"]) {
			let t = History.prototype[e];
			history[e] = (e, n, r) => {
				r && !T(new URL(r, location.href).pathname) ? this.say(this.stopFirst, 5e3) : (t.call(history, e, n, r), this.keepPath());
			};
		}
		window.addEventListener("popstate", this.back);
		for (let e of [
			"hass-more-info",
			"show-dialog",
			"hass-toggle-menu"
		]) window.addEventListener(e, this.refuse, !0);
		window.addEventListener(zt, this.refuse), window.addEventListener("keydown", this.keys, !0), window.addEventListener("click", this.tapped, !0), window.addEventListener("resize", this.size), document.addEventListener("visibilitychange", this.awake), window.familyBabycamAwake = () => {
			q().open && (Y()?.stopScreensaver?.(), Y()?.turnScreenOn?.());
		};
		try {
			Y()?.stopScreensaver?.();
			for (let e of ["onScreensaverStart", "screenOff"]) Y()?.bind?.(e, "window.familyHomeAwake&&window.familyHomeAwake();window.familyBabycamAwake&&window.familyBabycamAwake()");
		} catch {}
		this.size(), this.raise(), this.awake(), this.timer = window.setInterval(() => this.tick(), 1e3);
	}
	disconnectedCallback() {
		clearInterval(this.timer), this.live?.end(), this.sound.end(), this.lock?.release().catch(() => {}), this.lock = void 0;
		for (let e of ["pushState", "replaceState"]) delete history[e];
		window.removeEventListener("popstate", this.back);
		for (let e of [
			"hass-more-info",
			"show-dialog",
			"hass-toggle-menu"
		]) window.removeEventListener(e, this.refuse, !0);
		window.removeEventListener(zt, this.refuse), window.removeEventListener("keydown", this.keys, !0), window.removeEventListener("click", this.tapped, !0), window.removeEventListener("resize", this.size), document.removeEventListener("visibilitychange", this.awake), document.documentElement.style.removeProperty("--babycam"), document.documentElement.style.removeProperty("--babycam-zoom"), super.disconnectedCallback();
	}
	firstUpdated() {
		this.unmute(), this.connect();
	}
	connect() {
		this.live?.end();
		let e = this.live = new Ot(), t = this.stream = new MediaStream();
		this.since = Date.now(), this.counts = {
			video: 0,
			audio: 0
		}, this.pictures.fresh(), this.voice.fresh();
		let n = () => {
			this.live === e && (this.since = Math.min(this.since, Date.now() - Pt + 3e3));
		}, r = this.video;
		r && (r.srcObject = t, this.play()), this.hass ? e.start(this.hass, this.camera, t, n).catch(n) : n();
	}
	play() {
		let e = this.video;
		e && (e.volume = 1, e.play().catch((t) => {
			t?.name === "NotAllowedError" && !e.muted && (e.muted = !0, e.play().catch(() => {}));
		}));
	}
	async unmute() {
		let e = this.video;
		e && (e.muted = !1, this.play()), await this.sound.wake() && !this.chimed && this.isConnected && (this.chimed = !0, this.sound.chime()), this.judge(Date.now());
	}
	tick() {
		let e = Date.now(), t = this.ticked && e - this.ticked > 2e4 ? e - this.ticked : 0;
		this.ticked = e;
		let n = document.querySelector("home-assistant")?.hass;
		n && (this.hass = n), t && this.say(this.s(`This device slept for ${Math.round(t / 6e4) || 1} min. The baby cam did not watch then.`, `Dit apparaat heeft ${Math.round(t / 6e4) || 1} min geslapen. De babycam lette toen niet op.`), 3e4), this.note && e > this.noted && (this.note = ""), this.keepPath();
		let r = this.live;
		r?.received().then((e) => {
			r === this.live && (this.counts = e);
		}, () => {}), this.video?.paused && this.play(), this.judge(e, !0), ["stream", "lost"].includes(this.trouble || "") && this.sound.beep(), this.quiet > Nt && e - this.since > Pt && this.connect(), e - this.poked > 1e4 && (this.poked = e, window.dispatchEvent(new Event("touchmove")));
		try {
			Y()?.getScreenOn?.() === !1 && Y()?.turnScreenOn?.();
		} catch {}
		this.keepOnTop(), this.requestUpdate();
	}
	judge(e, t = !1) {
		let n = this.video, r = !!n && !n.paused && n.currentTime !== this.played;
		t && (n && (this.played = n.currentTime), this.quiet = this.pictures.look(r ? this.counts.video : 0, e), this.running = this.pictures.ever && this.quiet < Nt, this.running || this.voice.wait(e), this.still = this.voice.look(this.counts.audio, e)), this.trouble = this.quiet > 2e4 ? "stream" : !this.sound.works || n?.muted ? "mute" : this.still > 2e4 && this.running ? this.voice.ever ? "lost" : "silent" : void 0;
	}
	raise() {
		let e = this;
		try {
			this.matches(":popover-open") && e.hidePopover?.(), e.showPopover?.();
		} catch {}
	}
	keepOnTop() {
		let e = localStorage.getItem("family-home-locked") === "1", t = this.trouble === "stream" || this.trouble === "lost";
		if (this.small = e && t, e && !t) return;
		let n = this.getBoundingClientRect();
		(e || document.elementFromPoint(n.left + n.width / 2, n.top + n.height / 2) !== this) && this.raise();
	}
	keepPath() {
		T(location.pathname) && (this.path = location.pathname + location.search + location.hash);
	}
	get stopFirst() {
		return this.s("Stop the baby cam first to open Home Assistant.", "Stop eerst de babycam om Home Assistant te openen.");
	}
	say(e, t) {
		this.note = e, this.noted = Date.now() + t;
	}
	go(e) {
		location.pathname.startsWith(e) || (history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
	}
	warning() {
		let e = Math.round(this.quiet / 1e3), t = e < 120 ? this.s(`${e} seconds`, `${e} seconden`) : this.s(`${Math.floor(e / 60)} minutes`, `${Math.floor(e / 60)} minuten`), n = this.sound.works ? "" : this.s(" Tap the screen for the sound of the alarm.", " Tik op het scherm voor het alarmgeluid."), [r, i, a] = {
			stream: [
				"mdi:video-off",
				this.s("The baby cam does not work", "De babycam werkt niet"),
				this.s(`The stream is not running: no picture for ${t}. It keeps trying to connect.${n}`, `De stream loopt niet: al ${t} geen beeld. Er wordt steeds opnieuw verbinding gemaakt.${n}`)
			],
			lost: [
				"mdi:volume-off",
				this.s("The sound stopped", "Het geluid is weggevallen"),
				this.s("There is a picture, but you cannot hear your baby.", "Er is beeld, maar je hoort je baby niet.")
			],
			silent: [
				"mdi:volume-off",
				this.s("This camera gives no sound", "Deze camera geeft geen geluid"),
				this.s("There is a picture, but you cannot hear your baby. Check whether sound is switched on in the camera.", "Er is beeld, maar je hoort je baby niet. Controleer of het geluid in de camera aan staat.")
			],
			mute: [
				"mdi:volume-off",
				this.s("The sound is off", "Het geluid staat uit"),
				this.s("Tap the screen to switch it on. This device does not allow sound, or the alarm, before that.", "Tik op het scherm om het aan te zetten. Tot dan staat dit apparaat geen geluid en geen alarm toe.")
			]
		}[this.trouble];
		return S`<div class="warning" role="alert"><ha-icon icon=${r}></ha-icon><div><b>${i}</b><span>${a}</span></div></div>`;
	}
	render() {
		let e = this.hass?.states?.[this.camera], t = this.hass?.entities?.[this.camera], n = this.hass?.areas?.[t?.area_id || this.hass?.devices?.[t?.device_id || ""]?.area_id || ""]?.name, r = this.hass?.locale?.time_format === "12", i = [[
			"/family-home",
			"mdi:home-city",
			this.s("House", "Huis")
		], [
			"/family-organizer",
			"mdi:account-group",
			this.s("Family", "Gezin")
		]].filter(([e]) => this.hass?.panels?.[e.slice(1)]), a = !this.running && this.trouble !== "stream";
		return S`<div class="view"><video class=${this.running ? "" : "old"} autoplay playsinline></video>
        <header><i class=${this.running ? "on" : ""}></i><b>BABYcam</b><span>${n || e?.attributes.friendly_name || ""}</span><time>${(/* @__PURE__ */ new Date()).toLocaleTimeString(this.language, {
			hour: r ? "numeric" : "2-digit",
			minute: "2-digit",
			...r ? { hour12: !0 } : { hourCycle: "h23" }
		})}</time></header>
        <button type="button" class="stop" @click=${this.stop}><ha-icon icon="mdi:stop"></ha-icon>Stop</button>
        ${this.trouble ? this.warning() : a ? S`<p class="wait" role="status"><i class="turn"></i>${this.pictures.ever ? this.s("No picture, connecting again…", "Geen beeld, opnieuw verbinden…") : this.s("Connecting…", "Verbinden…")}</p>` : s}
        ${this.note ? S`<p class="note" role="status">${this.note}</p>` : s}</div>
      ${i.length ? S`<nav aria-label=${this.s("Programs", "Programma’s")}>${i.map(([e, t, n]) => {
			let r = location.pathname.startsWith(e);
			return S`<button type="button" class=${r ? "active" : ""} aria-current=${r ? "page" : s} @click=${() => this.go(e)}><ha-icon icon=${t}></ha-icon>${n}</button>`;
		})}</nav>` : s}`;
	}
	static {
		this.styles = _`
    :host { position:fixed; inset:0 0 auto 0; z-index:2147483000; display:flex; flex-direction:column; box-sizing:border-box; width:100vw; max-width:none; height:var(--babycam); max-height:none; margin:0; padding:0; border:0; overflow:hidden; background:#000; color:#fff; font:16px/1.4 Inter,"Segoe UI",system-ui,sans-serif; }
    .view { position:relative; flex:1; min-height:0; } video { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; } video.old { opacity:.25; filter:grayscale(1); }
    header { position:absolute; top:0; left:0; right:0; display:flex; align-items:center; gap:10px; min-height:60px; padding:max(8px,env(safe-area-inset-top)) 130px 20px max(16px,env(safe-area-inset-left)); background:linear-gradient(#000a,transparent); text-shadow:0 1px 4px #000; pointer-events:none; } header b { font-size:18px; } header span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } header time { font-variant-numeric:tabular-nums; opacity:.85; }
    header i { flex:none; width:11px; height:11px; border-radius:50%; background:#e5484d; } header i.on { background:#3ddc84; }
    ha-icon { --mdc-icon-size:24px; display:inline-grid; place-items:center; flex:none; }
    button { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:0 18px; border:0; border-radius:14px; background:transparent; color:#fff; font:inherit; font-weight:700; cursor:pointer; touch-action:manipulation; } button:focus-visible { outline:3px solid #ffe600; outline-offset:-3px; }
    .stop { position:absolute; z-index:3; top:max(10px,env(safe-area-inset-top)); right:max(10px,env(safe-area-inset-right)); min-height:52px; background:#d3121a; box-shadow:0 2px 12px #000a; }
    .warning { position:absolute; z-index:2; left:50%; top:50%; transform:translate(-50%,-50%); display:flex; align-items:center; gap:16px; box-sizing:border-box; width:min(620px,calc(100% - 24px)); padding:16px 20px; border:3px solid #fff; border-radius:18px; background:#d3121a; box-shadow:0 10px 50px #000; } .warning ha-icon { --mdc-icon-size:44px; } .warning b { display:block; font-size:clamp(19px,3vw,26px); line-height:1.2; } .warning span { display:block; margin-top:4px; }
    .wait,.note { position:absolute; left:50%; bottom:14px; transform:translateX(-50%); display:flex; align-items:center; gap:10px; box-sizing:border-box; width:max-content; max-width:calc(100% - 24px); margin:0; padding:9px 16px; border-radius:14px; background:#000c; } .note { z-index:3; background:#ffe600; color:#111; font-weight:600; }
    .turn { width:16px; height:16px; border:3px solid #fff5; border-top-color:#fff; border-radius:50%; animation:turn 1s linear infinite; } @keyframes turn { to { transform:rotate(1turn); } }
    nav { flex:none; display:flex; justify-content:center; gap:8px; height:52px; box-sizing:border-box; padding:4px 10px; background:#15171b; } nav button { min-width:120px; color:#c9ced8; } nav button.active { background:#31353e; color:#fff; }
    :host([small]) { height:auto; background:transparent; padding:10px; } :host([small]) .view { min-height:130px; } :host([small]) :is(video,header,.stop,.note,nav) { display:none; }
    @media(max-height:480px) { :host(:not([small])) { height:100vh; height:100dvh; } nav { height:46px; } nav button { min-height:38px; } }
    @media(max-width:480px) { :host(:not([small])) .warning { top:auto; bottom:8px; transform:translateX(-50%); } .warning { gap:12px; padding:10px 14px; } .warning ha-icon { --mdc-icon-size:32px; } .warning span { font-size:14px; } }
  `;
	}
};
function qt(e) {
	customElements.get(e) || customElements.define(e, class extends Kt {});
}
var Jt = _`
  :host([babycam]) { --full:calc((100vh - var(--babycam)) / var(--babycam-zoom)); display:block; zoom:var(--babycam-zoom); box-sizing:border-box; height:var(--full); min-height:0; margin-top:calc(var(--babycam) / var(--babycam-zoom)); overflow:auto; }
  @supports(height:1dvh) { :host([babycam]) { --full:calc((100dvh - var(--babycam)) / var(--babycam-zoom)); } }
  :host([babycam]) .top-bar { display:none; }
  :host([babycam]) dialog { max-height:calc(var(--full) - 12px); margin-top:auto; margin-bottom:6px; }
`, X = "family-home-babycam";
_t("family-home-bar"), At("family-home-doorbell"), qt(X);
var Z = "family-organizer", Q = [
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
		id: "devices",
		icon: "mdi:devices",
		en: "Devices",
		nl: "Apparaten"
	},
	{
		id: "settings",
		icon: "mdi:cog",
		en: "Settings",
		nl: "Instellingen"
	}
], Yt = [{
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
function Xt(e, t) {
	let n = [...e.filter((e) => e.path || Q.some((t) => t.id === e.id))];
	return Q.forEach((e, t) => {
		n.some((t) => t.id === e.id) || n.splice(t ? n.findIndex((e) => e.id === Q[t - 1].id) + 1 : 0, 0, { id: e.id });
	}), n.map((e) => {
		let n = Q.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function Zt(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var $ = class extends o {
	constructor(...e) {
		super(...e), this.look = de(), this.kiosk = new je(this, () => this._hass), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.alarm = {}, this.alarmTick = 0, this.onAlarm = Se(), this.sightings = [], this.visit = "", this.later = !1, this.reading = 0, this.link = new fe(() => this.alarmTick++), this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.frame = !1, this.bell = !1, this.framePhotos = localStorage.getItem("family-organizer-idle-photos") || "", this.babycam = {}, this.used = Date.now(), this.asked = 0, this.judge = async (e, t) => {
			try {
				return await this._hass.callWS({
					type: "family_home/sighting_judge",
					ids: e,
					verdict: t
				}), this.sightings = this.sightings.map((n) => e.includes(n.id) ? {
					...n,
					verdict: t
				} : n), !0;
			} catch {
				return !1;
			}
		}, this.removeVisits = async (e) => {
			try {
				return await this._hass.callWS({
					type: "family_home/sighting_delete",
					ids: e
				}), this.sightings = this.sightings.filter((t) => !e.includes(t.id)), !0;
			} catch {
				return !1;
			}
		}, this.saveHouse = async (e, t) => {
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
					return this.edited = ne(e.house), this.revision = e.revision, { error: "changed" };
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
		}, this.babycamChanged = () => {
			this.toggleAttribute("babycam", J()), J() && this.closeFrame(), this.requestUpdate();
		}, this.openBabycam = () => {
			let e = jt(this.babycam);
			e && this._hass && Ht(X, this._hass, {
				camera: e,
				language: this.language
			});
		}, this.syncLook = () => {
			this.look = de(this.defaults);
		}, this.note = () => {
			this.used = Date.now();
		}, this.closeFrame = () => {
			this.frame && (this.frame = !1, this.note());
		};
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && (this.kiosk.apply(), this.loadDefaults(), this.load(), this.isConnected && Ut(X, e)), this.isConnected && this.link.update(e), this.link.state && ![
			"disarmed",
			"unavailable",
			"unknown"
		].includes(this.link.state.state) && (this.later = !1), this.requestUpdate();
	}
	get hass() {
		return this._hass;
	}
	set route(e) {
		e?.path === "/alarm" && (this.page = "alarm", history.replaceState(history.state, "", "/family-home"));
	}
	connectedCallback() {
		super.connectedCallback(), this.syncLook(), this.stopLook = c(this.syncLook), this.kiosk.connect(), this.stopBabycam = Bt(this.babycamChanged), this.babycamChanged(), this._hass && Ut(X, this._hass), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => {
			this.now = /* @__PURE__ */ new Date(), this.checkIdle();
		}, 5e3), this.note();
		for (let e of [
			"pointerdown",
			"keydown",
			"wheel",
			"touchmove"
		]) window.addEventListener(e, this.note, { passive: !0 });
		this._hass && (this.loadDefaults(), this.load(), this.link.update(this._hass));
	}
	disconnectedCallback() {
		clearTimeout(this.reading), this.stopBabycam?.(), this.stopLook?.(), this.link.stop(), this.kiosk.disconnect(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, Yt.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), this.frame = !1;
		for (let e of [
			"pointerdown",
			"keydown",
			"wheel",
			"touchmove"
		]) window.removeEventListener(e, this.note);
		super.disconnectedCallback();
	}
	async load() {
		try {
			let e = await this._hass.callWS({ type: "family_home/get" }), t = ne(e.house);
			JSON.stringify(t) !== JSON.stringify(this.house) && (this.house = t), this.menu = e.menu || [], this.alarm = e.alarm || {}, this.babycam = e.babycam || {}, this.revision = e.revision, this.problem = "";
		} catch {
			this.problem = this.s("The house could not be loaded. Family Home may still be starting.", "Het huis kon niet worden geladen. Family Home start misschien nog op.");
		}
		if (this.loaded = !0, this.loadSightings(), !this.unsubscribe && this.isConnected && this._hass?.connection) {
			this.unsubscribe = () => {};
			try {
				let e = await this._hass.connection.subscribeMessage((e) => {
					e?.sightings ? (clearTimeout(this.reading), this.reading = window.setTimeout(() => void this.loadSightings(), 300)) : this.load();
				}, { type: "family_home/subscribe" });
				this.isConnected ? this.unsubscribe = e : e();
			} catch {
				this.unsubscribe = void 0;
			}
		}
	}
	async loadSightings() {
		try {
			this.sightings = (await this._hass.callWS({ type: "family_home/sightings" })).sightings;
		} catch {}
	}
	review() {
		let e = this.link.found === "yes" ? this.link.state?.state : void 0, t = this._hass?.locale?.time_format === "12";
		if (this.frame || this.bell || J()) return s;
		let n = this.visit ? this.sightings.filter((e) => e.id === this.visit) : [], r = n.length ? n : e === "disarmed" && !this.later && !Yt.some((e) => e.id === this.current) ? ie(this.sightings) : [];
		return r.length ? S`<family-home-review .list=${r} ?again=${!!n.length} ?admin=${this.isAdmin} ?twelve=${t} .language=${this.language} .judge=${this.judge} .erase=${this.removeVisits} @close=${() => {
			this.visit ? this.visit = "" : this.later = !0;
		}}></family-home-review>` : s;
	}
	need(e) {
		let t = e === "view" ? "family-home-view" : "family-home-builder";
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-B341xSPP.js") : import("./family-home-house-builder-BUGoFnbj.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return Xt(this.menu, this.language.startsWith("nl"));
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
				this.edited = ne(e.house), this.revision = e.revision, this.ready = !0;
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
	async saveBabycam(e) {
		let t = this.babycam;
		this.babycam = e;
		try {
			await this._hass.callWS({
				type: "family_home/save_babycam",
				babycam: e
			}), this.problem = "";
		} catch {
			this.babycam = t, this.problem = this.s("The baby cam could not be saved.", "De babycam kon niet worden opgeslagen.");
		}
	}
	closeAdmin() {
		this.admin = !1, this.draft = void 0, Yt.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[Z];
	}
	async loadDefaults() {
		if (this.hasFamily) try {
			this.asked = Date.now(), this.defaults = await this._hass.callWS({
				type: "family_organizer/list",
				resource: "settings"
			}), this.syncLook(), this.requestUpdate();
		} catch {}
	}
	get frameOn() {
		return this.hasFamily && lt(this.framePhotos, this.defaults.photo_frame_users, String(this._hass?.user?.id || ""));
	}
	checkIdle() {
		let e = this.link.found === "yes" ? this.link.state?.state : void 0, t = Date.now() - this.used;
		e && ["pending", "triggered"].includes(e) ? this.closeFrame() : this.frame || J() || this.current === "build" || this.current === "menu" || (this.hasFamily && t > 3e4 && Date.now() - this.asked > 3e5 && this.loadDefaults(), this.frameOn && t >= ut(this.defaults, Number(localStorage.getItem("family-organizer-idle-minutes")) || 0) * 6e4 && (this.page = "", this.frame = !0));
	}
	setFrame(e) {
		this.framePhotos = e, this.note(), e ? localStorage.setItem(ct, e) : localStorage.removeItem(ct);
	}
	frameChoice() {
		if (!this.hasFamily) return s;
		let e = (this.defaults.photo_frame_users || []).includes(String(this._hass?.user?.id || "")), t = this.s("Photo frame", "Fotolijst"), n = ut(this.defaults, Number(localStorage.getItem("family-organizer-idle-minutes")) || 0), r = [
			[
				"",
				"mdi:account",
				e ? this.s("As the user (on)", "Als de gebruiker (aan)") : this.s("As the user (off)", "Als de gebruiker (uit)")
			],
			[
				"true",
				"mdi:image-frame",
				this.s("On", "Aan")
			],
			[
				"false",
				"mdi:image-off-outline",
				this.s("Off", "Uit")
			]
		];
		return S`<section class="surface"><h2>${this.icon("mdi:image-frame", "amber")}${t}</h2><p class="muted">${this.s(`Shows photos, the time and the agenda after ${n} min without touching the screen. The choice for this device also counts in Family Organizer.`, `Toont foto’s, de tijd en de agenda als het scherm ${n} min niet is aangeraakt. De keuze voor dit apparaat geldt ook in Family Organizer.`)}</p>
      <div class="options" style="margin-top:12px" role="group" aria-label=${t}>${r.map(([e, t, n]) => S`<button type="button" class=${this.framePhotos === e ? "active" : ""} aria-pressed=${this.framePhotos === e} @click=${() => this.setFrame(e)}><ha-icon icon=${t} aria-hidden="true"></ha-icon>${n}</button>`)}</div>
      <p class="muted under">${this.defaults.photo_folder ? this.s(`Photo folder: ${this.defaults.photo_folder_name || ""}. `, `Fotomap: ${this.defaults.photo_folder_name || ""}. `) : this.s("No photo folder yet: only the time and the agenda are shown. ", "Nog geen fotomap: alleen de tijd en de agenda komen in beeld. ")}${this.s("Users, folder and minutes are in the settings of Family Organizer.", "Gebruikers, map en minuten staan in de instellingen van Family Organizer.")}</p>
      <div class="row"><button type="button" ?disabled=${J()} @click=${() => {
			this.frame = !0;
		}}><ha-icon icon="mdi:play"></ha-icon>${this.s("Show now", "Nu bekijken")}</button></div></section>`;
	}
	get language() {
		return this._hass?.locale?.language || this._hass?.language || "en";
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	familyButton(e = "shell-button") {
		return this.hasFamily ? S`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => Zt(`/${Z}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : s;
	}
	homeAssistantButton(e = "shell-button") {
		return S`<button type="button" class=${e} ?disabled=${J()} aria-label=${this.kiosk.open ? this.s("Hide the menu of Home Assistant", "Menu van Home Assistant verbergen") : this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.kiosk.press()}><ha-icon icon=${this.kiosk.open ? "mdi:menu-open" : "mdi:menu"} aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButton(e, t, n, r) {
		let i = !r && this.current === e, a = e === "alarm" && this.link.found === "yes" ? this.link.state : void 0;
		return a && n === "mdi:shield-home-outline" && (n = ve(a)), S`<button type="button" class=${`${i ? "active" : ""} ${a ? `alarm-${oe(a)}` : ""}`} aria-current=${i ? "page" : s} title=${t} @click=${() => r ? Zt(r) : void this.go(e)}><ha-icon icon=${n} aria-hidden="true"></ha-icon><span>${t}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? Yt.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : s;
	}
	sideMenu() {
		return S`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? S`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : s}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let e = this.now.getHours();
		return this._hass?.user?.name?.split(/\s+/)[0], e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), this._hass?.locale?.time_format, S`<header class="top-header">${this.bar()}
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}<span class="tab-end">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</span></nav></header>`;
	}
	bar() {
		let e = this._hass;
		if (!e) return s;
		let t = e.states, r = (e, t) => this.s(e, t), a = this.house?.floors.flatMap((e) => e.rooms) || [], o = i(this.house ? { floors: this.house.floors.map((e) => ({
			rooms: e.rooms,
			items: []
		})) } : void 0, t, e, r).filter((e) => e.icon.startsWith("mdi:air") || e.icon.startsWith("mdi:water")), { look: c } = n(this.look.palette, this.look.theme, e.themes?.darkMode), u = c === "dark", d = a.filter((e) => !e.outdoor && e.sensor).map((e) => e.sensor);
		return S`<family-home-bar class="top-bar" ?babycam=${!!jt(this.babycam)} ?dark=${u} @babycam=${this.openBabycam} .hass=${e} .language=${this.language} ?twelve=${e.locale?.time_format === "12"} news-title="Family Organizer" .news=${this.hasFamily ? f(t, r, this.language, e.locale?.time_format === "12", `/${Z}`) : []} .chips=${l(t, e, r, d, o)}></family-home-bar>`;
	}
	bottomMenu(e) {
		return S`<nav class=${e} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: e, look: t } = n(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), r = this.look.menu;
		return S`<div class="app" data-theme=${t} data-skin=${e || s} data-menu=${r}>
      ${r === "top" ? this.topMenu() : r === "bottom" ? s : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${r === "top" ? s : this.bar()}${this.alarmBar()}${this.problem ? S`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : s}${this.renderPage()}</main>
      ${this.frame ? S`<family-home-photos .hass=${this._hass} .settings=${this.defaults} .language=${this.language} ?twelve=${this._hass?.locale?.time_format === "12"} @close=${this.closeFrame}></family-home-photos>` : s}
      <family-home-doorbell .hass=${this._hass} .language=${this.language} ?twelve=${this._hass?.locale?.time_format === "12"} @doorbell=${(e) => {
			this.bell = e.detail;
		}}></family-home-doorbell>
      ${this.review()}
      ${r === "bottom" ? this.bottomMenu("floating-nav") : s}${r === "top" ? s : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		switch (this.current) {
			case "house": return this.housePage();
			case "alarm": return S`<family-home-alarm .hass=${this._hass} .link=${this.link} .house=${this.house} .settings=${this.alarm} .sightings=${this.sightings} ?twelve=${this._hass?.locale?.time_format === "12"} @review=${(e) => {
				this.visit = e.detail || "", e.detail || (this.later = !1);
			}} .admin=${this.isAdmin} .language=${this.language} .save=${this.saveAlarm} .tick=${this.alarmTick}></family-home-alarm>`;
			case "energy": return S`<family-home-energy .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-energy>`;
			case "devices": return S`<family-home-devices .hass=${this._hass} .language=${this.language}></family-home-devices>`;
			case "build": return this.isAdmin && this.ready && this.need("build") ? S`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass.states} .registry=${this._hass} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
			case "menu": return this.menuPage();
			default: return this.settings();
		}
	}
	alarmBar() {
		let e = this.link.found === "yes" ? this.link.state : void 0;
		if (this.current === "alarm" || !e || !["pending", "triggered"].includes(e.state)) return s;
		let t = Object.keys(e.attributes.open_sensors || {}).map((e) => h(this._hass.states, e)).join(", ") || ge(this.sightings);
		return S`<div class="alarm-bar" role="alert"><ha-icon icon="mdi:alarm-light"></ha-icon><span><b>${e.state === "triggered" ? this.s("Alarm!", "Alarm!") : this.s("Switch off the alarm now", "Schakel nu het alarm uit")}</b>${t ? ` ${t}` : ""}</span><button type="button" @click=${() => void this.go("alarm")}>${this.s("Open alarm", "Naar het alarm")}</button></div>`;
	}
	waiting() {
		return S`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`;
	}
	housePage() {
		return this.loaded ? he(this.house) ? S`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? S`<button type="button" class="primary" @click=${() => {
			this.admin = !0, this.go("build");
		}}>${this.s("Build the house", "Huis bouwen")}</button>` : s}</section></div>` : this.need("view") ? S`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language} .still=${this.frame || this.bell}></family-home-view>` : this.waiting() : this.waiting();
	}
	menuPage() {
		let e = this.draft || [], t = this.language.startsWith("nl"), n = (t, n) => this.draft = e.map((e, r) => r === t ? {
			...e,
			...n
		} : e), r = (t, n) => {
			let r = [...e], [i] = r.splice(t, 1);
			r.splice(t + n, 0, i), this.draft = r;
		}, i = (e) => e.target.value.trim(), a = e.some((e) => e.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(e.icon) || e.path !== void 0 && !/^\/(?!\/)[^\s\\]*$/.test(e.path));
		return S`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${e.map((a, o) => {
			let c = Q.find((e) => e.id === a.id), l = c ? t ? c.nl : c.en : this.s("Link", "Snelkoppeling");
			return S`<li class=${a.hidden ? "off" : ""}><ha-icon icon=${a.icon || c?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${a.name || ""} placeholder=${l} @input=${(e) => n(o, { name: i(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${a.icon || ""} placeholder=${c?.icon || "mdi:link-variant"} @input=${(e) => n(o, { icon: i(e) })}></label>
          ${c ? s : S`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${a.path || ""} placeholder="/energy" @input=${(e) => n(o, { path: i(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!o} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => r(o, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${o === e.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => r(o, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${c ? S`<button type="button" ?disabled=${c.id === "settings"} aria-pressed=${!a.hidden} title=${a.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${a.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => n(o, { hidden: !a.hidden })}><ha-icon icon=${a.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : S`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = e.filter((e, t) => t !== o)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`;
		})}</ul>
      ${a ? S`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : s}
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
		return S`<span class="title-icon" style=${`--c:var(--${t})`}><ha-icon icon=${e} aria-hidden="true"></ha-icon></span>`;
	}
	choice(t, n, r) {
		return S`<h3>${t}</h3><div class="options" role="group" aria-label=${t}>${r.map((t) => S`<button type="button" class=${this.look[n] === t.id ? "active" : ""} aria-pressed=${this.look[n] === t.id} @click=${() => e({ [n]: t.id })}><span class="option-icon" aria-hidden="true">${t.icon}</span>${this.s(t.en, t.nl)}</button>`)}</div>`;
	}
	alarmChoice() {
		let e = this.onAlarm, t = (t) => {
			let n = {
				...e,
				...t
			};
			n.modes || delete n.modes, xe(n), this.onAlarm = n;
		}, n = this.link.found === "yes" ? this.link.state : void 0, r = v(n), i = this.s("When the alarm is on", "Als het alarm aan staat"), a = (n, r, i) => S`<button type="button" class=${e.action === n ? "active" : ""} aria-pressed=${e.action === n} @click=${() => t({ action: n })}><ha-icon icon=${r}></ha-icon>${i}</button>`, o = (t) => !e.modes || e.modes.includes(t);
		return S`<section class="surface"><h2>${this.icon("mdi:tablet-dashboard", "green")}${i}</h2><p class="muted">${this.s("Only for this device.", "Alleen voor dit apparaat.")}</p><div class="options on-alarm" role="group" aria-label=${i}>${a("nothing", "mdi:tablet", this.s("Nothing changes", "Niets veranderen"))}${a("lock", "mdi:tablet-dashboard", this.s("Only show the code", "Alleen de pincode tonen"))}</div>
      ${e.action === "lock" ? S`<p class="muted">${this.s("As soon as the alarm is switched on, this screen only shows the keys for the code, on every page of Home Assistant and without the photo frame, until the alarm is off.", "Zodra het alarm wordt ingeschakeld, toont dit scherm alleen het toetsenblok, op elke pagina van Home Assistant en zonder fotolijst, tot het alarm weer uit is.")}</p>
        ${r.length > 1 ? S`<h3>${this.s("With", "Bij")}</h3><div class="options" role="group" aria-label=${this.s("With", "Bij")}>${r.map((e) => S`<button type="button" class=${o(e.id) ? "active" : ""} aria-pressed=${o(e.id)} @click=${() => {
			let n = r.map(({ id: e }) => e).filter((t) => t === e.id ? !o(t) : o(t));
			n.length && t({ modes: n.length === r.length ? void 0 : n });
		}}><ha-icon icon=${e.icon}></ha-icon>${this.s(e.en, e.nl)}</button>`)}</div>` : s}
        ${n && !n.attributes.code_format ? S`<p class="warn" role="status"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${this.s("Alarmo does not ask for a code to switch off yet, so anyone can unlock this screen. Set a code in Alarmo.", "Alarmo vraagt nog geen pincode om uit te schakelen, dus iedereen kan dit scherm openen. Stel in Alarmo een pincode in.")}</span></p>` : s}
        ${this.link.found === "no" ? S`<p class="muted">${this.s("Alarmo is not installed yet. This works as soon as it is.", "Alarmo is nog niet geïnstalleerd. Dit werkt zodra het er is.")}</p>` : s}` : s}</section>`;
	}
	kioskChoice() {
		let e = this.s("Kiosk mode", "Kiosk mode"), t = w(), n = Ae(this._hass);
		return S`<h3>${e}</h3><div class="options" role="group" aria-label=${e}>${[!1, !0].map((e) => S`<button type="button" class=${t === e ? "active" : ""} aria-pressed=${t === e} ?disabled=${!n} @click=${() => ke(e)}><ha-icon icon=${e ? "mdi:fullscreen" : "mdi:dock-left"}></ha-icon>${e ? this.s("On", "Aan") : this.s("Off", "Uit")}</button>`)}</div>
      <p class="muted under">${n ? this.s("The menu of Home Assistant disappears on this device. The button Home Assistant brings it back, and after a minute without touching the screen it goes away again.", "Het menu van Home Assistant verdwijnt op dit apparaat. Met de knop Home Assistant haal je het terug, en na een minuut niets doen verdwijnt het weer.") : this.s("This needs Home Assistant 2026.1 or newer.", "Hiervoor is Home Assistant 2026.1 of nieuwer nodig.")}</p>`;
	}
	bellChoice() {
		let e = this._hass?.states || {}, t = wt(e, this._hass), n = G(), r = Et(t[0], e, this._hass), i = this.s("When somebody rings", "Als er wordt aangebeld"), a = (e) => {
			xt(e), this.requestUpdate();
		}, o = Object.keys(e).filter((e) => e.startsWith("camera.")).sort((t, n) => h(e, t).localeCompare(h(e, n)));
		return S`<section class="surface"><h2>${this.icon("mdi:doorbell-video", "blue")}${i}</h2><p class="muted">${this.s("The camera of the doorbell fills the screen, on every page of Family Home and Family Organizer. Only for this device.", "De camera van de deurbel komt groot in beeld, op elke pagina van Family Home en Family Organizer. Alleen voor dit apparaat.")}</p>
      <div class="options" style="margin-top:12px" role="group" aria-label=${i}>${[!0, !1].map((e) => S`<button type="button" class=${n.on === e ? "active" : ""} aria-pressed=${n.on === e} @click=${() => a({ on: e })}><ha-icon icon=${e ? "mdi:doorbell-video" : "mdi:bell-off-outline"}></ha-icon>${e ? this.s("Show the camera", "Camera tonen") : this.s("Nothing", "Niets doen")}</button>`)}</div>
      ${n.on ? S`<div class="bell-fields"><label>${this.s("Camera", "Camera")}<select @change=${(e) => a({ camera: e.target.value })}><option value="" ?selected=${!n.camera}>${this.s("Automatic", "Automatisch")}${r ? ` (${h(e, r)})` : ""}</option>${o.map((t) => S`<option value=${t} ?selected=${n.camera === t}>${h(e, t)}</option>`)}</select></label>
        <label>${this.s("Closes after", "Sluit na")}<select @change=${(e) => a({ seconds: Number(e.target.value) })}>${bt.map((e) => S`<option value=${e} ?selected=${n.seconds === e}>${e < 60 ? `${e} s` : `${e / 60} min`}</option>`)}</select></label></div>` : s}
      ${t.length ? s : S`<p class="muted under">${this.s("No doorbell was found in Home Assistant.", "Er is geen deurbel gevonden in Home Assistant.")}</p>`}
      <div class="row"><button type="button" @click=${St}><ha-icon icon="mdi:play"></ha-icon>${this.s("Show now", "Nu bekijken")}</button></div></section>`;
	}
	babycamChoice() {
		let e = this._hass.states, t = this._hass, n = this.babycam, r = this.s("Baby cam", "Babycam"), i = Object.keys(e).filter((t) => t.startsWith("camera.") && (Number(e[t].attributes.supported_features) & 2 || t === n.camera)), a = (n) => {
			let r = t.entities?.[n], i = t.areas?.[r?.area_id || t.devices?.[r?.device_id || ""]?.area_id || ""]?.name, a = h(e, n);
			return i && i.toLowerCase() !== a.toLowerCase() ? `${i} · ${a}` : a;
		};
		return S`<section class="surface"><h2>${this.icon("mdi:baby-face-outline", "pink")}${r}</h2><p class="muted">${this.s("Puts a button BABYcam at the top right, in Family Home and Family Organizer, on all devices. It opens the live picture with sound, and warns when the stream stops.", "Zet rechtsbovenin een knop BABYcam, in Family Home en Family Organizer, op alle apparaten. Die opent het live beeld met geluid, en waarschuwt als de stream stopt.")}</p>
      <label class="tick"><input type="checkbox" .checked=${!!n.on} @change=${(e) => void this.saveBabycam({
			...n,
			on: e.target.checked
		})}>${this.s("Use a baby cam", "Babycam gebruiken")}</label>
      ${n.on ? S`<div class="bell-fields"><label>${this.s("Camera", "Camera")}<select @change=${(e) => void this.saveBabycam({
			...n,
			camera: e.target.value
		})}><option value="" ?selected=${!n.camera}>${this.s("Choose a camera", "Kies een camera")}</option>${i.sort((e, t) => a(e).localeCompare(a(t))).map((e) => S`<option value=${e} ?selected=${n.camera === e}>${a(e)}</option>`)}</select></label></div>
        <div class="row"><button type="button" ?disabled=${!n.camera || J()} @click=${this.openBabycam}><ha-icon icon="mdi:play"></ha-icon>${this.s("Open now", "Nu openen")}</button></div>` : s}</section>`;
	}
	settings() {
		let t = this.s("Color theme", "Kleurthema");
		return S`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.look.palette === "homeassistant" ? S`<p class="muted">${this.s("Light or dark follows your theme in Home Assistant.", "Licht of donker volgt je thema in Home Assistant.")}</p>` : this.choice(this.s("Light or dark", "Licht of donker"), "theme", ue)}
          <h3>${t}</h3><div class="options palettes" role="group" aria-label=${t}>${d.map((t) => S`<button type="button" class=${this.look.palette === t.id ? "active" : ""} aria-pressed=${this.look.palette === t.id} @click=${() => e({ palette: t.id })}><span class="palette-colors" aria-hidden="true">${t.colors.map((e) => S`<i style=${`background:${e}`}></i>`)}</span>${this.s(t.en, t.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", r)}
          ${this.kioskChoice()}
        </section>
        <div class="column">${this.isAdmin ? this.babycamChoice() : s}${this.alarmChoice()}${this.bellChoice()}${this.frameChoice()}${this.isAdmin ? S`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? S`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : S`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : s}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? S`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme, the place of the menu and kiosk mode are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema, de plek van het menu en kiosk mode zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => Zt(`/${Z}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : S`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [
			ye,
			g,
			Jt
		];
	}
};
x([u()], $.prototype, "look", void 0), x([u()], $.prototype, "page", void 0), x([u()], $.prototype, "admin", void 0), x([u()], $.prototype, "house", void 0), x([u()], $.prototype, "edited", void 0), x([u()], $.prototype, "menu", void 0), x([u()], $.prototype, "draft", void 0), x([u()], $.prototype, "revision", void 0), x([u()], $.prototype, "loaded", void 0), x([u()], $.prototype, "ready", void 0), x([u()], $.prototype, "problem", void 0), x([u()], $.prototype, "alarm", void 0), x([u()], $.prototype, "alarmTick", void 0), x([u()], $.prototype, "onAlarm", void 0), x([u()], $.prototype, "sightings", void 0), x([u()], $.prototype, "visit", void 0), x([u()], $.prototype, "later", void 0), x([u()], $.prototype, "now", void 0), x([u()], $.prototype, "frame", void 0), x([u()], $.prototype, "bell", void 0), x([u()], $.prototype, "framePhotos", void 0), x([u()], $.prototype, "babycam", void 0), $ = x([a("family-home-panel")], $);
export { $ as FamilyHomePanel, Xt as menuEntries };
