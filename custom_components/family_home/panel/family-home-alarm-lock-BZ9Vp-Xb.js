import { Bt as e, Dt as t, Ft as n, It as r, Lt as i, Nt as a, Tt as o, Vt as s, c, f as l, g as u, kt as d, l as f, n as p, p as m, r as h, t as g, u as _, wt as v, zt as y } from "./family-home-pad-styles-sOemA2wv.js";
import { t as b } from "./family-home-lock-BU5OuIwk.js";
// src/alarm-lock.ts
var x = "family-home-locked", S = () => window.fully;
function C(e, t, n, r, i) {
	return e.action !== "lock" || t === "no" ? !1 : t !== "yes" || n === "gone" ? i : n === "off" ? !1 : r ? !e.modes || e.modes.includes(r) : n === "on" || i;
}
var w = class extends r {
	constructor(...e) {
		super(...e), this.code = "", this.now = Date.now(), this.shut = localStorage.getItem(x) === "1", this.link = new f(() => this.requestUpdate()), this.timer = 0, this.awake = 0, this.seen = "", this.key = (e) => {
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
			this.shut && S()?.stopScreensaver?.();
		};
		try {
			S()?.bind?.("onScreensaverStart", "window.familyHomeAwake&&window.familyHomeAwake()");
		} catch {}
		this.tick();
	}
	disconnectedCallback() {
		clearInterval(this.timer), window.removeEventListener("keydown", this.key, !0), this.link.stop(), super.disconnectedCallback();
	}
	tick() {
		this.now = Date.now();
		let e = b();
		if (e.action !== "lock") {
			localStorage.removeItem(x), this.remove();
			return;
		}
		let t = document.querySelector("home-assistant")?.hass;
		t && (this.hass = t, this.link.update(t));
		let n = this.link.state, r = C(e, this.link.found, l(n), (m(n?.state) || m(n?.attributes.arm_mode))?.id, this.shut);
		r !== this.shut && (this.shut = r, this.code = "", r ? localStorage.setItem(x, "1") : localStorage.removeItem(x), r ? S()?.stopScreensaver?.() : n?.state === "disarmed" && this.photos()), n && n.state !== this.seen && (this.seen = n.state, this.code = "", r && ["pending", "triggered"].includes(n.state) && S()?.stopScreensaver?.()), r && this.keep();
	}
	async photos() {
		if (!location.pathname.startsWith("/family-home")) {
			try {
				let { sightings: e } = await this.hass.callWS({ type: "family_home/sightings" });
				if (!c(e).length) return;
			} catch {
				return;
			}
			history.pushState(null, "", "/family-home"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
		}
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
		if (!this.shut) return i;
		let n = this.link.state, r = l(n), a = this.link.found === "yes" && r !== "gone", o = this.link.refusal?.why, s = n?.attributes.code_format === "text", c = u(n, "disarm"), f = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, p = f !== void 0 && this.link.total ? f / this.link.total : 0, m = a ? r === "alarm" ? this.s("Alarm!", "Alarm!") : n.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : n.state === "arming" ? this.s("Alarm is switching on", "Alarm wordt ingeschakeld") : this.s("Alarm is on", "Alarm staat aan") : this.s("Alarm cannot be reached", "Alarm is niet bereikbaar"), h = a ? o === "code" ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : o ? this.s("No answer. The alarm is still on, try again.", "Geen antwoord. Het alarm staat nog aan, probeer het opnieuw.") : c ? this.s("Enter your code", "Voer je code in") : "" : this.s("Wait a moment, this goes on by itself.", "Even wachten, dit gaat vanzelf verder."), g = t(d().palette, d().theme, !!this.hass?.themes?.darkMode), v = (e) => () => {
			this.link.refusal = void 0, this.code += e;
		};
		return y`<dialog aria-label=${m} @cancel=${(e) => e.preventDefault()}><div class=${`app look-${r}`} data-skin=${g.skin || i} data-theme=${g.look}><div class=${`ask ${o === "code" ? "wrong" : ""}`}>
      <div class="shield">${f !== void 0 && a ? y`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle>${e`<circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${p} 1`}></circle>`}</svg><b role="timer">${f}</b>` : y`<ha-icon icon=${_(n)}></ha-icon>`}</div>
      <h1>${m}</h1><p role=${o ? "alert" : "status"}>${h}</p>
      ${a ? c ? s ? y`<input class="code" type="password" autocomplete="off" aria-label=${this.s("Code", "Code")} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}}><button class="primary wide" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : y`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (e, t) => y`<i class=${t < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map((e) => y`<button @click=${v(e)}>${e}</button>`)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button><button @click=${v("0")}>0</button><button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>` : y`<button class="primary wide" ?disabled=${this.link.busy} @click=${() => this.enter()}>${this.s("Switch off", "Uitschakelen")}</button>` : i}
    </div></div></dialog>`;
	}
	static {
		this.styles = [
			v,
			o,
			p,
			g,
			s`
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
h([a()], w.prototype, "code", void 0), h([a()], w.prototype, "now", void 0), h([a()], w.prototype, "shut", void 0), w = h([n("family-home-lock")], w);
function T() {
	document.querySelector("family-home-lock") || document.body.append(document.createElement("family-home-lock"));
}
export { T as startLock };
