import { At as e, Ft as t, It as n, Mt as r, Ot as i, Pt as a, St as o, a as s, bt as c, c as l, d as u, i as d, jt as f, n as p, r as m, s as h, t as g, wt as _, yt as v } from "./family-home-decorate-C4rHhEST.js";
import { t as y } from "./family-home-lock-BxgVNfwe.js";
// src/alarm-lock.ts
var b = "family-home-locked", x = () => window.fully;
function S(e, t, n, r, i) {
	return e.action !== "lock" || t === "no" ? !1 : t !== "yes" || n === "gone" ? i : n === "off" ? !1 : r ? !e.modes || e.modes.includes(r) : n === "on" || i;
}
var C = class extends f {
	constructor(...e) {
		super(...e), this.code = "", this.now = Date.now(), this.shut = localStorage.getItem(b) === "1", this.link = new d(() => this.requestUpdate()), this.timer = 0, this.awake = 0, this.seen = "", this.key = (e) => {
			if (!this.shut) return;
			let t = this.link.state?.attributes.code_format === "text";
			t && e.key !== "Escape" || e.preventDefault(), e.stopPropagation(), t ? e.key === "Enter" && this.enter() : (this.link.refusal = void 0, /^\d$/.test(e.key) ? this.code += e.key : e.key === "Backspace" ? this.code = this.code.slice(0, -1) : e.key === "Enter" && this.enter());
		};
	}
	s(e, t) {
		return (this.hass?.language || document.documentElement.lang || navigator.language).startsWith("nl") ? t : e;
	}
	connectedCallback() {
		super.connectedCallback(), this.timer = window.setInterval(() => this.tick(), 400), window.addEventListener("keydown", this.key, !0), window.familyHomeAwake = () => {
			this.shut && x()?.stopScreensaver?.();
		};
		try {
			x()?.bind?.("onScreensaverStart", "window.familyHomeAwake&&window.familyHomeAwake()");
		} catch {}
		this.tick();
	}
	disconnectedCallback() {
		clearInterval(this.timer), window.removeEventListener("keydown", this.key, !0), this.link.stop(), super.disconnectedCallback();
	}
	tick() {
		this.now = Date.now();
		let e = y();
		if (e.action !== "lock") {
			localStorage.removeItem(b), this.remove();
			return;
		}
		let t = document.querySelector("home-assistant")?.hass;
		t && (this.hass = t, this.link.update(t));
		let n = this.link.state, r = S(e, this.link.found, h(n), (l(n?.state) || l(n?.attributes.arm_mode))?.id, this.shut);
		r !== this.shut && (this.shut = r, this.code = "", r ? localStorage.setItem(b, "1") : localStorage.removeItem(b), r && x()?.stopScreensaver?.()), n && n.state !== this.seen && (this.seen = n.state, this.code = "", r && ["pending", "triggered"].includes(n.state) && x()?.stopScreensaver?.()), r && this.keep();
	}
	keep() {
		this.now - this.awake > 1e4 && (this.awake = this.now, window.dispatchEvent(new Event("touchmove")));
		let e = this.renderRoot.querySelector("dialog");
		e && (e.open ? document.elementFromPoint(innerWidth / 2, innerHeight / 2) !== this && (e.close(), e.showModal()) : e.showModal());
	}
	updated() {
		let e = this.renderRoot.querySelector("dialog");
		e && !e.open && e.showModal();
	}
	enter() {
		if (this.link.busy || !this.code && u(this.link.state, "disarm")) return;
		let e = this.code;
		this.code = "", this.link.disarm(e);
	}
	render() {
		if (!this.shut) return r;
		let e = this.link.state, n = h(e), i = this.link.found === "yes" && n !== "gone", c = this.link.refusal?.why, l = e?.attributes.code_format === "text", d = u(e, "disarm"), f = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, p = f !== void 0 && this.link.total ? f / this.link.total : 0, m = i ? n === "alarm" ? this.s("Alarm!", "Alarm!") : e.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : e.state === "arming" ? this.s("Alarm is switching on", "Alarm wordt ingeschakeld") : this.s("Alarm is on", "Alarm staat aan") : this.s("Alarm cannot be reached", "Alarm is niet bereikbaar"), g = i ? c === "code" ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : c ? this.s("No answer. The alarm is still on, try again.", "Geen antwoord. Het alarm staat nog aan, probeer het opnieuw.") : d ? this.s("Enter your code", "Voer je code in") : "" : this.s("Wait a moment, this goes on by itself.", "Even wachten, dit gaat vanzelf verder."), v = o(_().palette, _().theme, !!this.hass?.themes?.darkMode), y = (e) => () => {
			this.link.refusal = void 0, this.code += e;
		};
		return a`<dialog aria-label=${m} @cancel=${(e) => e.preventDefault()}><div class=${`app look-${n}`} data-skin=${v.skin || r} data-theme=${v.look}><div class=${`ask ${c === "code" ? "wrong" : ""}`}>
      <div class="shield">${f !== void 0 && i ? a`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle>${t`<circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${p} 1`}></circle>`}</svg><b role="timer">${f}</b>` : a`<ha-icon icon=${s(e)}></ha-icon>`}</div>
      <h1>${m}</h1><p role=${c ? "alert" : "status"}>${g}</p>
      ${i ? d ? l ? a`<input class="code" type="password" autocomplete="off" aria-label=${this.s("Code", "Code")} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}}><button class="primary wide" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : a`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (e, t) => a`<i class=${t < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map((e) => a`<button @click=${y(e)}>${e}</button>`)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button><button @click=${y("0")}>0</button><button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>` : a`<button class="primary wide" ?disabled=${this.link.busy} @click=${() => this.enter()}>${this.s("Switch off", "Uitschakelen")}</button>` : r}
    </div></div></dialog>`;
	}
	static {
		this.styles = [
			v,
			c,
			m,
			p,
			n`
    :host { min-height:0; }
    dialog { position:fixed; inset:0; box-sizing:border-box; width:100vw; height:100vh; height:100dvh; max-width:none; max-height:none; margin:0; padding:0; border:0; overflow:auto; background:#000; } dialog:focus { outline:0; }
    .app { display:grid; place-items:center; box-sizing:border-box; width:100%; min-height:100%; height:auto; margin:0; padding:20px; color:var(--text); }
    .ask { margin:auto; } h1 { margin:0; font-size:26px; text-align:center; } .ask p { min-height:1.5em; margin:0; text-align:center; } .wide { min-width:240px; min-height:62px; font-size:18px; }
    .pad { grid-template-columns:repeat(3,min(96px,26vw)); gap:12px; } .pad button { min-height:min(76px,11vh); font-size:26px; user-select:none; touch-action:manipulation; } .app { --c:var(--muted); } .look-on { --c:var(--green); } .look-busy { --c:#e0932f; } .app.look-alarm { --c:#e5484d; background:color-mix(in srgb,#e5484d 26%,var(--bg)); }
    @media(max-height:640px) and (min-width:700px) { .ask { grid-template-columns:auto auto; column-gap:60px; } .ask .shield { grid-row:1/3; align-self:end; } .ask h1 { grid-column:1; } .ask p { grid-column:1; align-self:start; } .ask .shield { grid-row:1; } .dots { grid-column:2; grid-row:1; align-self:end; } .pad { grid-column:2; grid-row:2/5; } }
  `
		];
	}
};
g([i()], C.prototype, "code", void 0), g([i()], C.prototype, "now", void 0), g([i()], C.prototype, "shut", void 0), C = g([e("family-home-lock")], C);
function w() {
	document.querySelector("family-home-lock") || document.body.append(document.createElement("family-home-lock"));
}
export { w as startLock };
