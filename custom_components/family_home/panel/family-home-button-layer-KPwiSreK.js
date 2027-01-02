import { B as e, Bt as t, Ct as n, Ft as r, H as i, It as a, L as o, Lt as s, Nt as c, Pt as l, R as u, Rt as d, S as f, St as p, T as m, U as h, V as g, Vt as _, W as v, X as y, at as b, ct as x, et as S, gt as C, it as w, k as T, q as E, r as D, rt as O, st as k, tt as A, x as j, y as M, z as N, zt as ee } from "./family-home-pad-styles-sOemA2wv.js";
// node_modules/@lit/reactive-element/decorators/base.js
var te = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n);
// node_modules/@lit/reactive-element/decorators/query.js
function P(e, t) {
	return (n, r, i) => {
		let a = (t) => t.renderRoot?.querySelector(e) ?? null;
		if (t) {
			let { get: e, set: t } = typeof r == "object" ? n : i ?? (() => {
				let e = Symbol();
				return {
					get() {
						return this[e];
					},
					set(t) {
						this[e] = t;
					}
				};
			})();
			return te(n, r, { get() {
				let n = e.call(this);
				return n === void 0 && (n = a(this), (n !== null || this.hasUpdated) && t.call(this, n)), n;
			} });
		}
		return te(n, r, { get() {
			return a(this);
		} });
	};
}
var F = {
	LEFT: 0,
	MIDDLE: 1,
	RIGHT: 2,
	ROTATE: 0,
	DOLLY: 1,
	PAN: 2
}, ne = {
	ROTATE: 0,
	PAN: 1,
	DOLLY_PAN: 2,
	DOLLY_ROTATE: 3
}, re = 1e3, ie = 1001, ae = 1002, I = 1003, oe = 1004, se = 1005, ce = 1006, le = 1007, ue = 1008, de = 1009, fe = 1010, pe = 1011, me = 1012, he = 1013, ge = 1014, _e = 1015, ve = 1016, ye = 1017, be = 1018, xe = 1020, Se = 35902, Ce = 35899, we = 1021, Te = 1022, Ee = 1023, De = 1026, Oe = 1027, ke = 1028, Ae = 1029, L = 1030, je = 1031, Me = 1033, Ne = 33776, Pe = 33777, Fe = 33778, R = 33779, Ie = 35840, z = 35841, B = 35842, Le = 35843, Re = 36196, ze = 37492, Be = 37496, Ve = 37488, He = 37489, Ue = 37490, We = 37491, Ge = 37808, Ke = 37809, qe = 37810, Je = 37811, Ye = 37812, Xe = 37813, Ze = 37814, Qe = 37815, $e = 37816, et = 37817, tt = 37818, nt = 37819, rt = 37820, it = 37821, at = 36492, ot = 36494, st = 36495, ct = 36283, lt = 36284, ut = 36285, dt = 36286, ft = 2300, pt = 2301, mt = 2302, ht = 2303, gt = 2400, _t = 2401, vt = 2402, yt = 3200, bt = "srgb", xt = "srgb-linear", St = "linear", Ct = "srgb", wt = 7680, Tt = 35044, Et = 2e3;
function Dt(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
	return !1;
}
function Ot(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function kt(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
function At() {
	let e = kt("canvas");
	return e.style.display = "block", e;
}
var jt = {};
function Mt(...e) {
	let t = "THREE." + e.shift();
	console.log(t, ...e);
}
function Nt(e) {
	let t = e[0];
	if (typeof t == "string" && t.startsWith("TSL:")) {
		let t = e[1];
		t && t.isStackTrace ? e[0] += " " + t.getLocation() : e[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return e;
}
function V(...e) {
	e = Nt(e);
	let t = "THREE." + e.shift();
	{
		let n = e[0];
		n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
	}
}
function H(...e) {
	e = Nt(e);
	let t = "THREE." + e.shift();
	{
		let n = e[0];
		n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
	}
}
function Pt(...e) {
	let t = e.join(" ");
	t in jt || (jt[t] = !0, V(...e));
}
function Ft(e, t, n) {
	return new Promise(function(r, i) {
		function a() {
			switch (e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0)) {
				case e.WAIT_FAILED:
					i();
					break;
				case e.TIMEOUT_EXPIRED:
					setTimeout(a, n);
					break;
				default: r();
			}
		}
		setTimeout(a, n);
	});
}
var It = {
	0: 0,
	2: 6,
	4: 4,
	3: 5,
	1: 1,
	6: 2,
	7: 7,
	5: 3
}, Lt = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		let n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		let n = this._listeners;
		return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		let n = this._listeners;
		if (n === void 0) return;
		let r = n[e];
		if (r !== void 0) {
			let e = r.indexOf(t);
			e !== -1 && r.splice(e, 1);
		}
	}
	dispatchEvent(e) {
		let t = this._listeners;
		if (t === void 0) return;
		let n = t[e.type];
		if (n !== void 0) {
			e.target = this;
			let t = n.slice(0);
			for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
			e.target = null;
		}
	}
}, Rt = /* @__PURE__ */ "00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."), zt = 1234567, Bt = Math.PI / 180, Vt = 180 / Math.PI;
function Ht() {
	let e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0, r = Math.random() * 4294967295 | 0;
	return (Rt[e & 255] + Rt[e >> 8 & 255] + Rt[e >> 16 & 255] + Rt[e >> 24 & 255] + "-" + Rt[t & 255] + Rt[t >> 8 & 255] + "-" + Rt[t >> 16 & 15 | 64] + Rt[t >> 24 & 255] + "-" + Rt[n & 63 | 128] + Rt[n >> 8 & 255] + "-" + Rt[n >> 16 & 255] + Rt[n >> 24 & 255] + Rt[r & 255] + Rt[r >> 8 & 255] + Rt[r >> 16 & 255] + Rt[r >> 24 & 255]).toLowerCase();
}
function U(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function Ut(e, t) {
	return (e % t + t) % t;
}
function Wt(e, t, n, r, i) {
	return r + (e - t) * (i - r) / (n - t);
}
function Gt(e, t, n) {
	return e === t ? 0 : (n - e) / (t - e);
}
function Kt(e, t, n) {
	return (1 - n) * e + n * t;
}
function qt(e, t, n, r) {
	return Kt(e, t, 1 - Math.exp(-n * r));
}
function Jt(e, t = 1) {
	return t - Math.abs(Ut(e, t * 2) - t);
}
function Yt(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * (3 - 2 * e));
}
function Xt(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * e * (e * (e * 6 - 15) + 10));
}
function Zt(e, t) {
	return e + Math.floor(Math.random() * (t - e + 1));
}
function Qt(e, t) {
	return e + Math.random() * (t - e);
}
function $t(e) {
	return e * (.5 - Math.random());
}
function en(e) {
	e !== void 0 && (zt = e);
	let t = zt += 1831565813;
	return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function tn(e) {
	return e * Bt;
}
function nn(e) {
	return e * Vt;
}
function rn(e) {
	return e > 0 && Number.isInteger(e) && 2 ** Math.round(Math.log2(e)) === e;
}
function an(e) {
	return 2 ** Math.ceil(Math.log2(e));
}
function on(e) {
	return 2 ** Math.floor(Math.log2(e));
}
function sn(e, t, n, r, i) {
	let a = Math.cos, o = Math.sin, s = a(n / 2), c = o(n / 2), l = a((t + r) / 2), u = o((t + r) / 2), d = a((t - r) / 2), f = o((t - r) / 2), p = a((r - t) / 2), m = o((r - t) / 2);
	switch (i) {
		case "XYX":
			e.set(s * u, c * d, c * f, s * l);
			break;
		case "YZY":
			e.set(c * f, s * u, c * d, s * l);
			break;
		case "ZXZ":
			e.set(c * d, c * f, s * u, s * l);
			break;
		case "XZX":
			e.set(s * u, c * m, c * p, s * l);
			break;
		case "YXY":
			e.set(c * p, s * u, c * m, s * l);
			break;
		case "ZYZ":
			e.set(c * m, c * p, s * u, s * l);
			break;
		default: V("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
	}
}
function cn(e) {
	switch (e.constructor) {
		case Uint32Array: return 4294967295;
		case Uint16Array: return 65535;
		case Uint8Array:
		case Uint8ClampedArray: return 255;
		case Int32Array: return 2147483647;
		case Int16Array: return 32767;
		case Int8Array: return 127;
		default: return;
	}
}
function ln(e, t) {
	if (t.constructor === Float32Array || typeof Float16Array < "u" && t.constructor === Float16Array) return e;
	let n = cn(t);
	if (n === void 0) throw Error("THREE.MathUtils: Invalid component type.");
	return Math.max(e / n, -1);
}
function un(e, t) {
	if (t.constructor === Float32Array || typeof Float16Array < "u" && t.constructor === Float16Array) return e;
	let n = cn(t);
	if (n === void 0) throw Error("THREE.MathUtils: Invalid component type.");
	return Math.round(e * n);
}
var dn = {
	DEG2RAD: Bt,
	RAD2DEG: Vt,
	generateUUID: Ht,
	clamp: U,
	euclideanModulo: Ut,
	mapLinear: Wt,
	inverseLerp: Gt,
	lerp: Kt,
	damp: qt,
	pingpong: Jt,
	smoothstep: Yt,
	smootherstep: Xt,
	randInt: Zt,
	randFloat: Qt,
	randFloatSpread: $t,
	seededRandom: en,
	degToRad: tn,
	radToDeg: nn,
	isPowerOfTwo: rn,
	ceilPowerOfTwo: an,
	floorPowerOfTwo: on,
	setQuaternionFromProperEuler: sn,
	normalize: un,
	denormalize: ln
}, W = class {
	static {
		this.prototype.isVector2 = !0;
	}
	constructor(e = 0, t = 0) {
		this.x = e, this.y = t;
	}
	get width() {
		return this.x;
	}
	set width(e) {
		this.x = e;
	}
	get height() {
		return this.y;
	}
	set height(e) {
		this.y = e;
	}
	set(e, t) {
		return this.x = e, this.y = t, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			default: throw Error("THREE.Vector2: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw Error("THREE.Vector2: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = e.elements;
		return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
	}
	clamp(e, t) {
		return this.x = U(this.x, e.x, t.x), this.y = U(this.y, e.y, t.y), this;
	}
	clampScalar(e, t) {
		return this.x = U(this.x, e, t), this.y = U(this.y, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(U(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	cross(e) {
		return this.x * e.y - this.y * e.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(U(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this;
	}
	rotateAround(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
		return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
}, fn = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerpFlat(e, t, n, r, i, a, o) {
		let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
		if (u !== m || s !== d || c !== f || l !== p) {
			let e = s * d + c * f + l * p + u * m;
			e < 0 && (d = -d, f = -f, p = -p, m = -m, e = -e);
			let t = 1 - o;
			if (e < .9995) {
				let n = Math.acos(e), r = Math.sin(n);
				t = Math.sin(t * n) / r, o = Math.sin(o * n) / r, s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
			} else {
				s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
				let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
				s *= e, c *= e, l *= e, u *= e;
			}
		}
		e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, a) {
		let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
		return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
		switch (a) {
			case "XYZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "YXZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "ZXY":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "ZYX":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "YZX":
				this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "XZY":
				this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
				break;
			default: V("Quaternion: .setFromEuler() encountered an unknown order: " + a);
		}
		return t === !0 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		let n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
		if (d > 0) {
			let e = .5 / Math.sqrt(d + 1);
			this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
		} else if (n > o && n > u) {
			let e = 2 * Math.sqrt(1 + n - o - u);
			this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
		} else if (o > u) {
			let e = 2 * Math.sqrt(1 + o - n - u);
			this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
		} else {
			let e = 2 * Math.sqrt(1 + u - n - o);
			this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(U(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		let n = this.angleTo(e);
		if (n === 0) return this;
		let r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
	}
	multiply(e) {
		return this.multiplyQuaternions(this, e);
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
		return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = this.dot(e);
		o < 0 && (n = -n, r = -r, i = -i, a = -a, o = -o);
		let s = 1 - t;
		if (o < .9995) {
			let e = Math.acos(o), c = Math.sin(e);
			s = Math.sin(s * e) / c, t = Math.sin(t * e) / c, this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this._onChangeCallback();
		} else this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this.normalize();
		return this;
	}
	slerpQuaternions(e, t, n) {
		return this.copy(e).slerp(t, n);
	}
	random() {
		let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
		return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
	}
	toJSON() {
		return this.toArray();
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._w;
	}
}, G = class {
	static {
		this.prototype.isVector3 = !0;
	}
	constructor(e = 0, t = 0, n = 0) {
		this.x = e, this.y = t, this.z = n;
	}
	set(e, t, n) {
		return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			default: throw Error("THREE.Vector3: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw Error("THREE.Vector3: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this;
	}
	multiplyVectors(e, t) {
		return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
	}
	applyEuler(e) {
		return this.applyQuaternion(mn.setFromEuler(e));
	}
	applyAxisAngle(e, t) {
		return this.applyQuaternion(mn.setFromAxisAngle(e, t));
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
	}
	applyNormalMatrix(e) {
		return this.applyMatrix3(e).normalize();
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
		return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
	}
	applyQuaternion(e) {
		let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
		return this.x = t + s * c + a * u - o * l, this.y = n + s * l + o * c - i * u, this.z = r + s * u + i * l - a * c, this;
	}
	project(e) {
		return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
	}
	unproject(e) {
		return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
	}
	transformDirection(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
	}
	clamp(e, t) {
		return this.x = U(this.x, e.x, t.x), this.y = U(this.y, e.y, t.y), this.z = U(this.z, e.z, t.z), this;
	}
	clampScalar(e, t) {
		return this.x = U(this.x, e, t), this.y = U(this.y, e, t), this.z = U(this.z, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(U(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
	}
	cross(e) {
		return this.crossVectors(this, e);
	}
	crossVectors(e, t) {
		let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
		return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
	}
	projectOnVector(e) {
		let t = e.lengthSq();
		if (t === 0) return this.set(0, 0, 0);
		let n = e.dot(this) / t;
		return this.copy(e).multiplyScalar(n);
	}
	projectOnPlane(e) {
		return pn.copy(this).projectOnVector(e), this.sub(pn);
	}
	reflect(e) {
		return this.sub(pn.copy(e).multiplyScalar(2 * this.dot(e)));
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(U(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
		return t * t + n * n + r * r;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
	}
	setFromSpherical(e) {
		return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
	}
	setFromSphericalCoords(e, t, n) {
		let r = Math.sin(t) * e;
		return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
	}
	setFromCylindrical(e) {
		return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
	}
	setFromCylindricalCoords(e, t, n) {
		return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this;
	}
	setFromMatrixScale(e) {
		let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
		return this.x = t, this.y = n, this.z = r, this;
	}
	setFromMatrixColumn(e, t) {
		return this.fromArray(e.elements, t * 4);
	}
	setFromMatrix3Column(e, t) {
		return this.fromArray(e.elements, t * 3);
	}
	setFromEuler(e) {
		return this.x = e._x, this.y = e._y, this.z = e._z, this;
	}
	setFromColor(e) {
		return this.x = e.r, this.y = e.g, this.z = e.b, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
		return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
}, pn = /*@__PURE__*/ new G(), mn = /*@__PURE__*/ new fn(), K = class {
	static {
		this.prototype.isMatrix3 = !0;
	}
	constructor(e, t, n, r, i, a, o, s, c) {
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r, i, a, o, s, c);
	}
	set(e, t, n, r, i, a, o, s, c) {
		let l = this.elements;
		return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(e) {
		let t = e.elements;
		return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
		return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
		return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
		if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		let m = 1 / p;
		return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
	}
	transpose() {
		let e, t = this.elements;
		return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
	}
	getNormalMatrix(e) {
		return this.setFromMatrix4(e).invert().transpose();
	}
	transposeIntoArray(e) {
		let t = this.elements;
		return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
	}
	setUvTransform(e, t, n, r, i, a, o) {
		let s = Math.cos(i), c = Math.sin(i);
		return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
	}
	scale(e, t) {
		return Pt("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(hn.makeScale(e, t)), this;
	}
	rotate(e) {
		return Pt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(hn.makeRotation(-e)), this;
	}
	translate(e, t) {
		return Pt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(hn.makeTranslation(e, t)), this;
	}
	makeTranslation(e, t) {
		return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
	}
	makeRotation(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
	}
	makeScale(e, t) {
		return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
}, hn = /*@__PURE__*/ new K(), gn = /*@__PURE__*/ new K().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), _n = /*@__PURE__*/ new K().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function vn() {
	let e = {
		enabled: !0,
		workingColorSpace: xt,
		spaces: {},
		convert: function(e, t, n) {
			return this.enabled === !1 || t === n || !t || !n || (this.spaces[t].transfer === "srgb" && (e.r = yn(e.r), e.g = yn(e.g), e.b = yn(e.b)), this.spaces[t].primaries !== this.spaces[n].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === "srgb" && (e.r = bn(e.r), e.g = bn(e.g), e.b = bn(e.b))), e;
		},
		workingToColorSpace: function(e, t) {
			return this.convert(e, this.workingColorSpace, t);
		},
		colorSpaceToWorking: function(e, t) {
			return this.convert(e, t, this.workingColorSpace);
		},
		getPrimaries: function(e) {
			return this.spaces[e].primaries;
		},
		getTransfer: function(e) {
			return e === "" ? St : this.spaces[e].transfer;
		},
		getToneMappingMode: function(e) {
			return this.spaces[e].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(e, t = this.workingColorSpace) {
			return e.fromArray(this.spaces[t].luminanceCoefficients);
		},
		define: function(e) {
			Object.assign(this.spaces, e);
		},
		_getMatrix: function(e, t, n) {
			return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ);
		},
		_getDrawingBufferColorSpace: function(e) {
			return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(e = this.workingColorSpace) {
			return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[xt]: {
			primaries: t,
			whitePoint: r,
			transfer: St,
			toXYZ: gn,
			fromXYZ: _n,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: bt },
			outputColorSpaceConfig: { drawingBufferColorSpace: bt }
		},
		[bt]: {
			primaries: t,
			whitePoint: r,
			transfer: Ct,
			toXYZ: gn,
			fromXYZ: _n,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: bt }
		}
	}), e;
}
var q = /*@__PURE__*/ vn();
function yn(e) {
	return e < .04045 ? e * .0773993808 : (e * .9478672986 + .0521327014) ** 2.4;
}
function bn(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * e ** .41666 - .055;
}
var xn, Sn = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let n;
		if (e instanceof HTMLCanvasElement) n = e;
		else {
			xn === void 0 && (xn = kt("canvas")), xn.width = e.width, xn.height = e.height;
			let t = xn.getContext("2d");
			e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), n = xn;
		}
		return n.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			let t = kt("canvas");
			t.width = e.width, t.height = e.height;
			let n = t.getContext("2d");
			n.drawImage(e, 0, 0, e.width, e.height);
			let r = n.getImageData(0, 0, e.width, e.height), i = r.data;
			for (let e = 0; e < i.length; e++) i[e] = yn(i[e] / 255) * 255;
			return n.putImageData(r, 0, 0), t;
		}
		if (e.data) {
			let t = e.data.slice(0);
			for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(yn(t[e] / 255) * 255) : t[e] = yn(t[e]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		}
		return V("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
}, Cn = 0, wn = class {
	constructor(e = null) {
		this.isTextureSource = !0, Object.defineProperty(this, "id", { value: Cn++ }), this.uuid = Ht(), this.data = e, this.dataReady = !0, this.version = 0;
	}
	getSize(e) {
		let t = this.data;
		return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t === null ? e.set(0, 0, 0) : e.set(t.width || 0, t.height || 0, t.depth || 0), e;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
		let n = {
			uuid: this.uuid,
			url: ""
		}, r = this.data;
		if (r !== null) {
			let e;
			if (Array.isArray(r)) {
				e = [];
				for (let t = 0, n = r.length; t < n; t++) r[t].isDataTexture ? e.push(Tn(r[t].image)) : e.push(Tn(r[t]));
			} else e = Tn(r);
			n.url = e;
		}
		return t || (e.images[this.uuid] = n), n;
	}
};
function Tn(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? Sn.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (V("Texture: Unable to serialize Texture."), {});
}
var En = 0, Dn = /*@__PURE__*/ new G(), On = class e extends Lt {
	constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, r = ie, i = ie, a = ce, o = ue, s = Ee, c = de, l = e.DEFAULT_ANISOTROPY, u = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: En++ }), this.uuid = Ht(), this.name = "", this.source = new wn(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = r, this.wrapT = i, this.magFilter = a, this.minFilter = o, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = c, this.offset = new W(0, 0), this.repeat = new W(1, 1), this.center = new W(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new K(), this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1;
	}
	get width() {
		return this.source.getSize(Dn).x;
	}
	get height() {
		return this.source.getSize(Dn).y;
	}
	get depth() {
		return this.source.getSize(Dn).z;
	}
	get image() {
		return this.source.data;
	}
	set image(e) {
		this.source.data = e;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
	}
	setValues(e) {
		for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				V(`Texture.setValues(): parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? V(`Texture.setValues(): property '${t}' does not exist.`) : r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
		let n = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(e).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			mipmapsAutoUpdate: this.mipmapsAutoUpdate,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(e) {
		if (this.mapping !== 300) return e;
		if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
			case re:
				e.x -= Math.floor(e.x);
				break;
			case ie:
				e.x = e.x < 0 ? 0 : 1;
				break;
			case ae: Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x -= Math.floor(e.x);
		}
		if (e.y < 0 || e.y > 1) switch (this.wrapT) {
			case re:
				e.y -= Math.floor(e.y);
				break;
			case ie:
				e.y = e.y < 0 ? 0 : 1;
				break;
			case ae: Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y -= Math.floor(e.y);
		}
		return this.flipY && (e.y = 1 - e.y), e;
	}
	set needsUpdate(e) {
		e === !0 && (this.version++, this.source.needsUpdate = !0);
	}
	set needsPMREMUpdate(e) {
		e === !0 && this.pmremVersion++;
	}
};
On.DEFAULT_IMAGE = null, On.DEFAULT_MAPPING = 300, On.DEFAULT_ANISOTROPY = 1;
var kn = class {
	static {
		this.prototype.isVector4 = !0;
	}
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.x = e, this.y = t, this.z = n, this.w = r;
	}
	get width() {
		return this.z;
	}
	set width(e) {
		this.z = e;
	}
	get height() {
		return this.w;
	}
	set height(e) {
		this.w = e;
	}
	set(e, t, n, r) {
		return this.x = e, this.y = t, this.z = n, this.w = r, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this.w = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setW(e) {
		return this.w = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			case 3:
				this.w = t;
				break;
			default: throw Error("THREE.Vector4: index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw Error("THREE.Vector4: index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w === void 0 ? 1 : e.w, this;
	}
	add(e) {
		return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this.w += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
	}
	sub(e) {
		return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = this.w, a = e.elements;
		return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	setAxisAngleFromQuaternion(e) {
		let t = U(e.w, -1, 1);
		this.w = 2 * Math.acos(t);
		let n = Math.sqrt(1 - t * t);
		return n < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / n, this.y = e.y / n, this.z = e.z / n), this;
	}
	setAxisAngleFromRotationMatrix(e) {
		let t, n, r, i, a = .01, o = .1, s = e.elements, c = s[0], l = s[4], u = s[8], d = s[1], f = s[5], p = s[9], m = s[2], h = s[6], g = s[10];
		if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
			if (Math.abs(l + d) < o && Math.abs(u + m) < o && Math.abs(p + h) < o && Math.abs(c + f + g - 3) < o) return this.set(1, 0, 0, 0), this;
			t = Math.PI;
			let e = (c + 1) / 2, s = (f + 1) / 2, _ = (g + 1) / 2, v = (l + d) / 4, y = (u + m) / 4, b = (p + h) / 4;
			return e > s && e > _ ? e < a ? (n = 0, r = .707106781, i = .707106781) : (n = Math.sqrt(e), r = v / n, i = y / n) : s > _ ? s < a ? (n = .707106781, r = 0, i = .707106781) : (r = Math.sqrt(s), n = v / r, i = b / r) : _ < a ? (n = .707106781, r = .707106781, i = 0) : (i = Math.sqrt(_), n = y / i, r = b / i), this.set(n, r, i, t), this;
		}
		let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
		return Math.abs(_) < .001 && (_ = 1), this.x = (h - p) / _, this.y = (u - m) / _, this.z = (d - l) / _, this.w = Math.acos((c + f + g - 1) / 2), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
	}
	clamp(e, t) {
		return this.x = U(this.x, e.x, t.x), this.y = U(this.y, e.y, t.y), this.z = U(this.z, e.z, t.z), this.w = U(this.w, e.w, t.w), this;
	}
	clampScalar(e, t) {
		return this.x = U(this.x, e, t), this.y = U(this.y, e, t), this.z = U(this.z, e, t), this.w = U(this.w, e, t), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(U(n, e, t));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
	}
	fromBufferAttribute(e, t) {
		return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z, yield this.w;
	}
}, An = class extends Lt {
	constructor(e = 1, t = 1, n = {}) {
		super(), n = Object.assign({
			generateMipmaps: !1,
			internalFormat: null,
			minFilter: ce,
			depthBuffer: !0,
			stencilBuffer: !1,
			resolveColorBuffer: !0,
			resolveDepthBuffer: !0,
			resolveStencilBuffer: !0,
			storeMultisampledColorBuffer: !0,
			storeMultisampledDepthBuffer: !0,
			storeMultisampledStencilBuffer: !0,
			depthTexture: null,
			samples: 0,
			count: 1,
			depth: 1,
			multiview: !1,
			useArrayDepthTexture: !1
		}, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new kn(0, 0, e, t), this.scissorTest = !1, this.viewport = new kn(0, 0, e, t), this.textures = [];
		let r = n.count;
		for (let i = 0; i < r; i++) this.textures[i] = new On({
			width: e,
			height: t,
			depth: n.depth
		}), this.textures[i].isRenderTargetTexture = !0, this.textures[i].renderTarget = this;
		this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
	}
	_setTextureOptions(e = {}) {
		let t = {
			minFilter: ce,
			generateMipmaps: !1,
			flipY: !1,
			internalFormat: null
		};
		e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
		for (let e = 0; e < this.textures.length; e++) this.textures[e].setValues(t);
	}
	get texture() {
		return this.textures[0];
	}
	set texture(e) {
		this.textures[0] = e;
	}
	set depthTexture(e) {
		this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
	}
	get depthTexture() {
		return this._depthTexture;
	}
	setSize(e, t, n = 1) {
		if (this.width !== e || this.height !== t || this.depth !== n) {
			this.width = e, this.height = t, this.depth = n;
			for (let r = 0, i = this.textures.length; r < i; r++) {
				let i = this.textures[r], a = i.images ? i.images[0] : i.image;
				a.width = e, a.height = t, a.depth = n, i.isData3DTexture !== !0 && (i.isArrayTexture = a.depth > 1);
			}
			let r = this._depthTexture;
			this.textures.length === 0 && r !== null && r.renderTarget === this && (r.image.width = e, r.image.height = t, r.image.depth = n), this.dispose();
		}
		this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
		for (let t = 0, n = e.textures.length; t < n; t++) {
			this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
			let n = Object.assign({}, e.textures[t].image);
			this.textures[t].source = new wn(n);
		}
		if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) {
			if (e.depthTexture.renderTarget === e) {
				let t = e.depthTexture.clone();
				t.renderTarget = null, this.depthTexture = t;
			} else this.depthTexture = e.depthTexture;
		} else this.depthTexture = null;
		return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
}, jn = class extends An {
	constructor(e = 1, t = 1, n = {}) {
		super(e, t, n), this.isWebGLRenderTarget = !0;
	}
}, Mn = class extends On {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isDataArrayTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = I, this.minFilter = I, this.wrapR = ie, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
	}
	copy(e) {
		return super.copy(e), this.wrapR = e.wrapR, this;
	}
	addLayerUpdate(e) {
		this.layerUpdates.add(e);
	}
	clearLayerUpdates() {
		this.layerUpdates.clear();
	}
}, Nn = class extends On {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.isData3DTexture = !0, this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = I, this.minFilter = I, this.wrapR = ie, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
	copy(e) {
		return super.copy(e), this.wrapR = e.wrapR, this;
	}
}, Pn = class e {
	static {
		this.prototype.isMatrix4 = !0;
	}
	constructor(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h);
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		let g = this.elements;
		return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new e().fromArray(this.elements);
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
	}
	copyPosition(e) {
		let t = this.elements, n = e.elements;
		return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
	}
	setFromMatrix3(e) {
		let t = e.elements;
		return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(e, t, n) {
		return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
	}
	makeBasis(e, t, n) {
		return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(e) {
		if (e.determinantAffine() === 0) return this.identity();
		let t = this.elements, n = e.elements, r = 1 / Fn.setFromMatrixColumn(e, 0).length(), i = 1 / Fn.setFromMatrixColumn(e, 1).length(), a = 1 / Fn.setFromMatrixColumn(e, 2).length();
		return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromEuler(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
		if (e.order === "XYZ") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
		} else if (e.order === "YXZ") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
		} else if (e.order === "ZXY") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
		} else if (e.order === "ZYX") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
		} else if (e.order === "YZX") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
		} else if (e.order === "XZY") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
		}
		return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromQuaternion(e) {
		return this.compose(Ln, e, Rn);
	}
	lookAt(e, t, n) {
		let r = this.elements;
		return Vn.subVectors(e, t), Vn.lengthSq() === 0 && (Vn.z = 1), Vn.normalize(), zn.crossVectors(n, Vn), zn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Vn.x += 1e-4 : Vn.z += 1e-4, Vn.normalize(), zn.crossVectors(n, Vn)), zn.normalize(), Bn.crossVectors(Vn, zn), r[0] = zn.x, r[4] = Bn.x, r[8] = Vn.x, r[1] = zn.y, r[5] = Bn.y, r[9] = Vn.y, r[2] = zn.z, r[6] = Bn.z, r[10] = Vn.z, this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], O = r[13], k = r[2], A = r[6], j = r[10], M = r[14], N = r[3], ee = r[7], te = r[11], P = r[15];
		return i[0] = a * x + o * T + s * k + c * N, i[4] = a * S + o * E + s * A + c * ee, i[8] = a * C + o * D + s * j + c * te, i[12] = a * w + o * O + s * M + c * P, i[1] = l * x + u * T + d * k + f * N, i[5] = l * S + u * E + d * A + f * ee, i[9] = l * C + u * D + d * j + f * te, i[13] = l * w + u * O + d * M + f * P, i[2] = p * x + m * T + h * k + g * N, i[6] = p * S + m * E + h * A + g * ee, i[10] = p * C + m * D + h * j + g * te, i[14] = p * w + m * O + h * M + g * P, i[3] = _ * x + v * T + y * k + b * N, i[7] = _ * S + v * E + y * A + b * ee, i[11] = _ * C + v * D + y * j + b * te, i[15] = _ * w + v * O + y * M + b * P, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14], p = e[3], m = e[7], h = e[11], g = e[15], _ = s * f - c * d, v = o * f - c * u, y = o * d - s * u, b = a * f - c * l, x = a * d - s * l, S = a * u - o * l;
		return t * (m * _ - h * v + g * y) - n * (p * _ - h * b + g * x) + r * (p * v - m * b + g * S) - i * (p * y - m * x + h * S);
	}
	determinantAffine() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[1], a = e[5], o = e[9], s = e[2], c = e[6], l = e[10];
		return t * (a * l - o * c) - n * (i * l - o * s) + r * (i * c - a * s);
	}
	transpose() {
		let e = this.elements, t;
		return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
	}
	setPosition(e, t, n) {
		let r = this.elements;
		return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = t * o - n * a, v = t * s - r * a, y = t * c - i * a, b = n * s - r * o, x = n * c - i * o, S = r * c - i * s, C = l * m - u * p, w = l * h - d * p, T = l * g - f * p, E = u * h - d * m, D = u * g - f * m, O = d * g - f * h, k = _ * O - v * D + y * E + b * T - x * w + S * C;
		if (k === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		let A = 1 / k;
		return e[0] = (o * O - s * D + c * E) * A, e[1] = (r * D - n * O - i * E) * A, e[2] = (m * S - h * x + g * b) * A, e[3] = (d * x - u * S - f * b) * A, e[4] = (s * T - a * O - c * w) * A, e[5] = (t * O - r * T + i * w) * A, e[6] = (h * y - p * S - g * v) * A, e[7] = (l * S - d * y + f * v) * A, e[8] = (a * D - o * T + c * C) * A, e[9] = (n * T - t * D - i * C) * A, e[10] = (p * x - m * y + g * _) * A, e[11] = (u * y - l * x - f * _) * A, e[12] = (o * w - a * E - s * C) * A, e[13] = (t * E - n * w + r * C) * A, e[14] = (m * v - p * b - h * _) * A, e[15] = (l * b - u * v + d * _) * A, this;
	}
	scale(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z;
		return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
	}
	getMaxScaleOnAxis() {
		let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
		return Math.sqrt(Math.max(t, n, r));
	}
	makeTranslation(e, t, n) {
		return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
	}
	makeRotationX(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
		return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
	}
	makeScale(e, t, n) {
		return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeShear(e, t, n, r, i, a) {
		return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
	}
	compose(e, t, n) {
		let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
		return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
	}
	decompose(e, t, n) {
		let r = this.elements;
		e.x = r[12], e.y = r[13], e.z = r[14];
		let i = this.determinantAffine();
		if (i === 0) return n.set(1, 1, 1), t.identity(), this;
		let a = Fn.set(r[0], r[1], r[2]).length(), o = Fn.set(r[4], r[5], r[6]).length(), s = Fn.set(r[8], r[9], r[10]).length();
		i < 0 && (a = -a), In.copy(this);
		let c = 1 / a, l = 1 / o, u = 1 / s;
		return In.elements[0] *= c, In.elements[1] *= c, In.elements[2] *= c, In.elements[4] *= l, In.elements[5] *= l, In.elements[6] *= l, In.elements[8] *= u, In.elements[9] *= u, In.elements[10] *= u, t.setFromRotationMatrix(In), n.x = a, n.y = o, n.z = s, this;
	}
	makePerspective(e, t, n, r, i, a, o = Et, s = !1) {
		let c = this.elements, l = 2 * i / (t - e), u = 2 * i / (n - r), d = (t + e) / (t - e), f = (n + r) / (n - r), p, m;
		if (s) p = i / (a - i), m = a * i / (a - i);
		else if (o === 2e3) p = -(a + i) / (a - i), m = -2 * a * i / (a - i);
		else if (o === 2001) p = -a / (a - i), m = -a * i / (a - i);
		else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
	}
	makeOrthographic(e, t, n, r, i, a, o = Et, s = !1) {
		let c = this.elements, l = 2 / (t - e), u = 2 / (n - r), d = -(t + e) / (t - e), f = -(n + r) / (n - r), p, m;
		if (s) p = 1 / (a - i), m = a / (a - i);
		else if (o === 2e3) p = -2 / (a - i), m = -(a + i) / (a - i);
		else if (o === 2001) p = -1 / (a - i), m = -i / (a - i);
		else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
		return c[0] = l, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
	}
}, Fn = /*@__PURE__*/ new G(), In = /*@__PURE__*/ new Pn(), Ln = /*@__PURE__*/ new G(0, 0, 0), Rn = /*@__PURE__*/ new G(1, 1, 1), zn = /*@__PURE__*/ new G(), Bn = /*@__PURE__*/ new G(), Vn = /*@__PURE__*/ new G(), Hn = /*@__PURE__*/ new Pn(), Un = /*@__PURE__*/ new fn(), Wn = class e {
	constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(e) {
		this._order = e, this._onChangeCallback();
	}
	set(e, t, n, r = this._order) {
		return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(e) {
		return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e, t = this._order, n = !0) {
		let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
		switch (t) {
			case "XYZ":
				this._y = Math.asin(U(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-U(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(U(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
				break;
			case "ZYX":
				this._y = Math.asin(-U(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(U(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
				break;
			case "XZY":
				this._z = Math.asin(-U(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
				break;
			default: V("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
		}
		return this._order = t, n === !0 && this._onChangeCallback(), this;
	}
	setFromQuaternion(e, t, n) {
		return Hn.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Hn, t, n);
	}
	setFromVector3(e, t = this._order) {
		return this.set(e.x, e.y, e.z, t);
	}
	reorder(e) {
		return Un.setFromEuler(this), this.setFromQuaternion(Un, e);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
	}
	fromArray(e) {
		return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
Wn.DEFAULT_ORDER = "XYZ";
var Gn = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = 1 << e >>> 0;
	}
	enable(e) {
		this.mask |= 1 << e;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e;
	}
	disable(e) {
		this.mask &= ~(1 << e);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return (this.mask & e.mask) !== 0;
	}
	isEnabled(e) {
		return !!(this.mask & 1 << e);
	}
}, Kn = 0, qn = /*@__PURE__*/ new G(), Jn = /*@__PURE__*/ new fn(), Yn = /*@__PURE__*/ new Pn(), Xn = /*@__PURE__*/ new G(), Zn = /*@__PURE__*/ new G(), Qn = /*@__PURE__*/ new G(), $n = /*@__PURE__*/ new fn(), er = /*@__PURE__*/ new G(1, 0, 0), tr = /*@__PURE__*/ new G(0, 1, 0), nr = /*@__PURE__*/ new G(0, 0, 1), rr = { type: "added" }, ir = { type: "removed" }, ar = {
	type: "childadded",
	child: null
}, or = {
	type: "childremoved",
	child: null
}, sr = !0, cr = !0, lr = class e extends Lt {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Kn++ }), this.uuid = Ht(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
		let t = new G(), n = new Wn(), r = new fn(), i = new G(1, 1, 1);
		function a() {
			r.setFromEuler(n, !1);
		}
		function o() {
			n.setFromQuaternion(r, void 0, !1);
		}
		n._onChange(a), r._onChange(o), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new Pn() },
			normalMatrix: { value: new K() }
		}), this.matrix = new Pn(), this.matrixWorld = new Pn(), this.matrixAutoUpdate = sr, this.matrixWorldAutoUpdate = cr, this.matrixWorldNeedsUpdate = !1, this.layers = new Gn(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
	}
	onBeforeShadow() {}
	onAfterShadow() {}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(e) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
	}
	applyQuaternion(e) {
		return this.quaternion.premultiply(e), this;
	}
	setRotationFromAxisAngle(e, t) {
		this.quaternion.setFromAxisAngle(e, t);
	}
	setRotationFromEuler(e) {
		this.quaternion.setFromEuler(e, !0);
	}
	setRotationFromMatrix(e) {
		this.quaternion.setFromRotationMatrix(e);
	}
	setRotationFromQuaternion(e) {
		this.quaternion.copy(e);
	}
	rotateOnAxis(e, t) {
		return Jn.setFromAxisAngle(e, t), this.quaternion.multiply(Jn), this;
	}
	rotateOnWorldAxis(e, t) {
		return Jn.setFromAxisAngle(e, t), this.quaternion.premultiply(Jn), this;
	}
	rotateX(e) {
		return this.rotateOnAxis(er, e);
	}
	rotateY(e) {
		return this.rotateOnAxis(tr, e);
	}
	rotateZ(e) {
		return this.rotateOnAxis(nr, e);
	}
	translateOnAxis(e, t) {
		return qn.copy(e).applyQuaternion(this.quaternion), this.position.add(qn.multiplyScalar(t)), this;
	}
	translateX(e) {
		return this.translateOnAxis(er, e);
	}
	translateY(e) {
		return this.translateOnAxis(tr, e);
	}
	translateZ(e) {
		return this.translateOnAxis(nr, e);
	}
	localToWorld(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(e) {
		return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Yn.copy(this.matrixWorld).invert());
	}
	lookAt(e, t, n) {
		e.isVector3 ? Xn.copy(e) : Xn.set(e, t, n);
		let r = this.parent;
		this.updateWorldMatrix(!0, !1), Zn.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Yn.lookAt(Zn, Xn, this.up) : Yn.lookAt(Xn, Zn, this.up), this.quaternion.setFromRotationMatrix(Yn), r && (Yn.extractRotation(r.matrixWorld), Jn.setFromRotationMatrix(Yn), this.quaternion.premultiply(Jn.invert()));
	}
	add(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
			return this;
		}
		return e === this ? (H("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(rr), ar.child = e, this.dispatchEvent(ar), ar.child = null) : H("Object3D.add: object not an instance of THREE.Object3D.", e), this);
	}
	remove(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
			return this;
		}
		let t = this.children.indexOf(e);
		return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(ir), or.child = e, this.dispatchEvent(or), or.child = null), this;
	}
	removeFromParent() {
		let e = this.parent;
		return e !== null && e.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(e) {
		return this.updateWorldMatrix(!0, !1), Yn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Yn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Yn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(rr), ar.child = e, this.dispatchEvent(ar), ar.child = null, this;
	}
	getObjectById(e) {
		return this.getObjectByProperty("id", e);
	}
	getObjectByName(e) {
		return this.getObjectByProperty("name", e);
	}
	getObjectByProperty(e, t) {
		if (this[e] === t) return this;
		for (let n = 0, r = this.children.length; n < r; n++) {
			let r = this.children[n].getObjectByProperty(e, t);
			if (r !== void 0) return r;
		}
	}
	getObjectsByProperty(e, t, n = []) {
		this[e] === t && n.push(this);
		let r = this.children;
		for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
		return n;
	}
	getWorldPosition(e) {
		return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Zn, e, Qn), e;
	}
	getWorldScale(e) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Zn, $n, e), e;
	}
	getWorldDirection(e) {
		this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(t[8], t[9], t[10]).normalize();
	}
	raycast() {}
	intersectsFrustum() {
		return !0;
	}
	traverse(e) {
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
	}
	traverseVisible(e) {
		if (this.visible === !1) return;
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
	}
	traverseAncestors(e) {
		let t = this.parent;
		t !== null && (e(t), t.traverseAncestors(e));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		let e = this.pivot;
		if (e !== null) {
			let t = e.x, n = e.y, r = e.z, i = this.matrix.elements;
			i[12] += t - i[0] * t - i[4] * n - i[8] * r, i[13] += n - i[1] * t - i[5] * n - i[9] * r, i[14] += r - i[2] * t - i[6] * n - i[10] * r;
		}
		this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
	}
	updateWorldMatrix(e, t, n = !1) {
		let r = this.parent;
		if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1) === !0 && (n = !0), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, n = !0), t === !0) {
			let e = this.children;
			for (let t = 0, r = e.length; t < r; t++) e[t].updateWorldMatrix(!1, !0, n);
		}
		return n;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string", n = {};
		t && (e = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, n.metadata = {
			version: 4.7,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		let r = {};
		r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, r.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (r.count = this.count), this.isInstancedMesh && (r.type = "InstancedMesh", r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (r.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((e) => ({
			...e,
			boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
			boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0
		})), r.instanceInfo = this._instanceInfo.map((e) => ({ ...e })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
		function i(t, n) {
			return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
		}
		if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			r.geometry = i(e.geometries, this.geometry);
			let t = this.geometry.parameters;
			if (t !== void 0 && t.shapes !== void 0) {
				let n = t.shapes;
				if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					i(e.shapes, r);
				}
				else i(e.shapes, n);
			}
		}
		if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) {
			if (Array.isArray(this.material)) {
				let t = [];
				for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
				r.material = t;
			} else r.material = i(e.materials, this.material);
		}
		if (this.children.length > 0) {
			r.children = [];
			for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
		}
		if (this.animations.length > 0) {
			r.animations = [];
			for (let t = 0; t < this.animations.length; t++) {
				let n = this.animations[t];
				r.animations.push(i(e.animations, n));
			}
		}
		if (t) {
			let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations), u = a(e.nodes);
			t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l), u.length > 0 && (n.nodes = u);
		}
		return n.object = r, n;
		function a(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
	}
	clone(e) {
		return new this.constructor().copy(this, e);
	}
	copy(e, t = !0) {
		if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot === null ? null : e.pivot.clone(), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.add(n.clone());
		}
		return this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	static get DEFAULT_MATRIX_AUTO_UPDATE() {
		return Pt("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead."), sr;
	}
	static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
		Pt("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead."), sr = e;
	}
	static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
		return Pt("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead."), cr;
	}
	static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
		Pt("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead."), cr = e;
	}
};
lr.DEFAULT_UP = /*@__PURE__*/ new G(0, 1, 0);
var ur = class extends lr {
	constructor() {
		super(), this.isGroup = !0, this.type = "Group";
	}
}, dr = { type: "move" }, fr = class {
	constructor() {
		this._targetRay = null, this._grip = null, this._hand = null;
	}
	getHandSpace() {
		return this._hand === null && (this._hand = new ur(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
	}
	getTargetRaySpace() {
		return this._targetRay === null && (this._targetRay = new ur(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new G(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new G()), this._targetRay;
	}
	getGripSpace() {
		return this._grip === null && (this._grip = new ur(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new G(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new G(), this._grip.eventsEnabled = !1), this._grip;
	}
	dispatchEvent(e) {
		return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
	}
	connect(e) {
		if (e && e.hand) {
			let t = this._hand;
			if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
		}
		return this.dispatchEvent({
			type: "connected",
			data: e
		}), this;
	}
	disconnect(e) {
		return this.dispatchEvent({
			type: "disconnected",
			data: e
		}), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
	}
	update(e, t, n) {
		let r = null, i = null, a = null, o = this._targetRay, s = this._grip, c = this._hand;
		if (e && t.session.visibilityState !== "visible-blurred") {
			if (c && e.hand) {
				a = !0;
				for (let r of e.hand.values()) {
					let e = t.getJointPose(r, n), i = this._getHandJoint(c, r);
					e !== null && (i.matrix.fromArray(e.transform.matrix), i.matrix.decompose(i.position, i.quaternion, i.scale), i.matrixWorldNeedsUpdate = !0, i.jointRadius = e.radius), i.visible = e !== null;
				}
				let r = c.joints["index-finger-tip"], i = c.joints["thumb-tip"], o = r.position.distanceTo(i.position);
				c.inputState.pinching && o > .025 ? (c.inputState.pinching = !1, this.dispatchEvent({
					type: "pinchend",
					handedness: e.handedness,
					target: this
				})) : !c.inputState.pinching && o <= .015 && (c.inputState.pinching = !0, this.dispatchEvent({
					type: "pinchstart",
					handedness: e.handedness,
					target: this
				}));
			} else s !== null && e.gripSpace && (i = t.getPose(e.gripSpace, n), i !== null && (s.matrix.fromArray(i.transform.matrix), s.matrix.decompose(s.position, s.quaternion, s.scale), s.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(i.linearVelocity)) : s.hasLinearVelocity = !1, i.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(i.angularVelocity)) : s.hasAngularVelocity = !1, s.eventsEnabled && s.dispatchEvent({
				type: "gripUpdated",
				data: e,
				target: this
			})));
			o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && i !== null && (r = i), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(dr)));
		}
		return o !== null && (o.visible = r !== null), s !== null && (s.visible = i !== null), c !== null && (c.visible = a !== null), this;
	}
	_getHandJoint(e, t) {
		if (e.joints[t.jointName] === void 0) {
			let n = new ur();
			n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
		}
		return e.joints[t.jointName];
	}
}, pr = {
	aliceblue: 15792383,
	antiquewhite: 16444375,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 15794175,
	beige: 16119260,
	bisque: 16770244,
	black: 0,
	blanchedalmond: 16772045,
	blue: 255,
	blueviolet: 9055202,
	brown: 10824234,
	burlywood: 14596231,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 13789470,
	coral: 16744272,
	cornflowerblue: 6591981,
	cornsilk: 16775388,
	crimson: 14423100,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 12092939,
	darkgray: 11119017,
	darkgreen: 25600,
	darkgrey: 11119017,
	darkkhaki: 12433259,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 16747520,
	darkorchid: 10040012,
	darkred: 9109504,
	darksalmon: 15308410,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 16716947,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 11674146,
	floralwhite: 16775920,
	forestgreen: 2263842,
	fuchsia: 16711935,
	gainsboro: 14474460,
	ghostwhite: 16316671,
	gold: 16766720,
	goldenrod: 14329120,
	gray: 8421504,
	green: 32768,
	greenyellow: 11403055,
	grey: 8421504,
	honeydew: 15794160,
	hotpink: 16738740,
	indianred: 13458524,
	indigo: 4915330,
	ivory: 16777200,
	khaki: 15787660,
	lavender: 15132410,
	lavenderblush: 16773365,
	lawngreen: 8190976,
	lemonchiffon: 16775885,
	lightblue: 11393254,
	lightcoral: 15761536,
	lightcyan: 14745599,
	lightgoldenrodyellow: 16448210,
	lightgray: 13882323,
	lightgreen: 9498256,
	lightgrey: 13882323,
	lightpink: 16758465,
	lightsalmon: 16752762,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 11584734,
	lightyellow: 16777184,
	lime: 65280,
	limegreen: 3329330,
	linen: 16445670,
	magenta: 16711935,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 12211667,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 13047173,
	midnightblue: 1644912,
	mintcream: 16121850,
	mistyrose: 16770273,
	moccasin: 16770229,
	navajowhite: 16768685,
	navy: 128,
	oldlace: 16643558,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 16753920,
	orangered: 16729344,
	orchid: 14315734,
	palegoldenrod: 15657130,
	palegreen: 10025880,
	paleturquoise: 11529966,
	palevioletred: 14381203,
	papayawhip: 16773077,
	peachpuff: 16767673,
	peru: 13468991,
	pink: 16761035,
	plum: 14524637,
	powderblue: 11591910,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 16711680,
	rosybrown: 12357519,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 16416882,
	sandybrown: 16032864,
	seagreen: 3050327,
	seashell: 16774638,
	sienna: 10506797,
	silver: 12632256,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 16775930,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 13808780,
	teal: 32896,
	thistle: 14204888,
	tomato: 16737095,
	turquoise: 4251856,
	violet: 15631086,
	wheat: 16113331,
	white: 16777215,
	whitesmoke: 16119285,
	yellow: 16776960,
	yellowgreen: 10145074
}, mr = {
	h: 0,
	s: 0,
	l: 0
}, hr = {
	h: 0,
	s: 0,
	l: 0
};
function gr(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
var J = class {
	constructor(e, t, n) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
	}
	set(e, t, n) {
		if (t === void 0 && n === void 0) {
			let t = e;
			t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t);
		} else this.setRGB(e, t, n);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = bt) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, q.colorSpaceToWorking(this, t), this;
	}
	setRGB(e, t, n, r = q.workingColorSpace) {
		return this.r = e, this.g = t, this.b = n, q.colorSpaceToWorking(this, r), this;
	}
	setHSL(e, t, n, r = q.workingColorSpace) {
		if (e = Ut(e, 1), t = U(t, 0, 1), n = U(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
			this.r = gr(i, r, e + 1 / 3), this.g = gr(i, r, e), this.b = gr(i, r, e - 1 / 3);
		}
		return q.colorSpaceToWorking(this, r), this;
	}
	setStyle(e, t = bt) {
		function n(t) {
			t !== void 0 && parseFloat(t) < 1 && V("Color: Alpha component of " + e + " will be ignored.");
		}
		let r;
		if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let i, a = r[1], o = r[2];
			switch (a) {
				case "rgb":
				case "rgba":
					if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
					if (i = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseFloat(i[1])) / 100, Math.min(100, parseFloat(i[2])) / 100, Math.min(100, parseFloat(i[3])) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (i = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
					break;
				default: V("Color: Unknown color model " + e);
			}
		} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			let n = r[1], i = n.length;
			if (i === 3) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
			if (i === 6) return this.setHex(parseInt(n, 16), t);
			V("Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = bt) {
		let n = pr[e.toLowerCase()];
		return n === void 0 ? V("Color: Unknown color " + e) : this.setHex(n, t), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = yn(e.r), this.g = yn(e.g), this.b = yn(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = bn(e.r), this.g = bn(e.g), this.b = bn(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = bt) {
		return q.workingToColorSpace(_r.copy(this), e), Math.round(U(_r.r * 255, 0, 255)) * 65536 + Math.round(U(_r.g * 255, 0, 255)) * 256 + Math.round(U(_r.b * 255, 0, 255));
	}
	getHexString(e = bt) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = q.workingColorSpace) {
		q.workingToColorSpace(_r.copy(this), t);
		let n = _r.r, r = _r.g, i = _r.b, a = Math.max(n, r, i), o = Math.min(n, r, i), s, c, l = (o + a) / 2;
		if (o === a) s = 0, c = 0;
		else {
			let e = a - o;
			switch (c = l <= .5 ? e / (a + o) : e / (2 - a - o), a) {
				case n:
					s = (r - i) / e + (r < i ? 6 : 0);
					break;
				case r:
					s = (i - n) / e + 2;
					break;
				case i: s = (n - r) / e + 4;
			}
			s /= 6;
		}
		return e.h = s, e.s = c, e.l = l, e;
	}
	getRGB(e, t = q.workingColorSpace) {
		return q.workingToColorSpace(_r.copy(this), t), e.r = _r.r, e.g = _r.g, e.b = _r.b, e;
	}
	getStyle(e = bt) {
		q.workingToColorSpace(_r.copy(this), e);
		let t = _r.r, n = _r.g, r = _r.b;
		return e === "srgb" ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})` : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
	}
	offsetHSL(e, t, n) {
		return this.getHSL(mr), this.setHSL(mr.h + e, mr.s + t, mr.l + n);
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(mr), e.getHSL(hr), mr.s === 0 && (mr.h = hr.h), hr.s === 0 && (hr.h = mr.h);
		let n = Kt(mr.h, hr.h, t), r = Kt(mr.s, hr.s, t), i = Kt(mr.l, hr.l, t);
		return this.setHSL(n, r, i), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		let t = this.r, n = this.g, r = this.b, i = e.elements;
		return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
	}
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r, yield this.g, yield this.b;
	}
}, _r = /*@__PURE__*/ new J();
J.NAMES = pr;
var vr = class e {
	constructor(e, t = 25e-5) {
		this.isFogExp2 = !0, this.name = "", this.color = new J(e), this.density = t;
	}
	clone() {
		return new e(this.color, this.density);
	}
	toJSON() {
		return {
			type: "FogExp2",
			name: this.name,
			color: this.color.getHex(),
			density: this.density
		};
	}
}, yr = class e {
	constructor(e, t = 1, n = 1e3) {
		this.isFog = !0, this.name = "", this.color = new J(e), this.near = t, this.far = n;
	}
	clone() {
		return new e(this.color, this.near, this.far);
	}
	toJSON() {
		return {
			type: "Fog",
			name: this.name,
			color: this.color.getHex(),
			near: this.near,
			far: this.far
		};
	}
}, br = class extends lr {
	constructor() {
		super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Wn(), this.environmentIntensity = 1, this.environmentRotation = new Wn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	copy(e, t) {
		return super.copy(e, t), this.background = e.background === null ? null : e.background.clone(), this.environment = e.environment === null ? null : e.environment.clone(), this.fog = e.fog === null ? null : e.fog.clone(), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial === null ? null : e.overrideMaterial.clone(), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
	}
}, xr = /*@__PURE__*/ new G(), Sr = /*@__PURE__*/ new G(), Cr = /*@__PURE__*/ new G(), wr = /*@__PURE__*/ new G(), Tr = /*@__PURE__*/ new G(), Er = /*@__PURE__*/ new G(), Dr = /*@__PURE__*/ new G(), Or = /*@__PURE__*/ new G(), kr = /*@__PURE__*/ new G(), Ar = /*@__PURE__*/ new G(), jr = /*@__PURE__*/ new kn(), Mr = /*@__PURE__*/ new kn(), Nr = /*@__PURE__*/ new kn(), Pr = class e {
	constructor(e = new G(), t = new G(), n = new G()) {
		this.a = e, this.b = t, this.c = n;
	}
	static getNormal(e, t, n, r) {
		r.subVectors(n, t), xr.subVectors(e, t), r.cross(xr);
		let i = r.lengthSq();
		return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
	}
	static getBarycoord(e, t, n, r, i) {
		xr.subVectors(r, t), Sr.subVectors(n, t), Cr.subVectors(e, t);
		let a = xr.dot(xr), o = xr.dot(Sr), s = xr.dot(Cr), c = Sr.dot(Sr), l = Sr.dot(Cr), u = a * c - o * o;
		if (u === 0) return i.set(0, 0, 0), null;
		let d = 1 / u, f = (c * s - o * l) * d, p = (a * l - o * s) * d;
		return i.set(1 - f - p, p, f);
	}
	static containsPoint(e, t, n, r) {
		return this.getBarycoord(e, t, n, r, wr) !== null && wr.x >= 0 && wr.y >= 0 && wr.x + wr.y <= 1;
	}
	static getInterpolation(e, t, n, r, i, a, o, s) {
		return this.getBarycoord(e, t, n, r, wr) === null ? (s.x = 0, s.y = 0, "z" in s && (s.z = 0), "w" in s && (s.w = 0), null) : (s.setScalar(0), s.addScaledVector(i, wr.x), s.addScaledVector(a, wr.y), s.addScaledVector(o, wr.z), s);
	}
	static getInterpolatedAttribute(e, t, n, r, i, a) {
		return jr.setScalar(0), Mr.setScalar(0), Nr.setScalar(0), jr.fromBufferAttribute(e, t), Mr.fromBufferAttribute(e, n), Nr.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(jr, i.x), a.addScaledVector(Mr, i.y), a.addScaledVector(Nr, i.z), a;
	}
	static isFrontFacing(e, t, n, r) {
		return xr.subVectors(n, t), Sr.subVectors(e, t), xr.cross(Sr).dot(r) < 0;
	}
	set(e, t, n) {
		return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
	}
	setFromPointsAndIndices(e, t, n, r) {
		return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
	}
	setFromAttributeAndIndices(e, t, n, r) {
		return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
	}
	getArea() {
		return xr.subVectors(this.c, this.b), Sr.subVectors(this.a, this.b), xr.cross(Sr).length() * .5;
	}
	getMidpoint(e) {
		return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
	}
	getNormal(t) {
		return e.getNormal(this.a, this.b, this.c, t);
	}
	getPlane(e) {
		return e.setFromCoplanarPoints(this.a, this.b, this.c);
	}
	getBarycoord(t, n) {
		return e.getBarycoord(t, this.a, this.b, this.c, n);
	}
	getInterpolation(t, n, r, i, a) {
		return e.getInterpolation(t, this.a, this.b, this.c, n, r, i, a);
	}
	containsPoint(t) {
		return e.containsPoint(t, this.a, this.b, this.c);
	}
	isFrontFacing(t) {
		return e.isFrontFacing(this.a, this.b, this.c, t);
	}
	intersectsBox(e) {
		return e.intersectsTriangle(this);
	}
	closestPointToPoint(e, t) {
		let n = this.a, r = this.b, i = this.c, a, o;
		Tr.subVectors(r, n), Er.subVectors(i, n), Or.subVectors(e, n);
		let s = Tr.dot(Or), c = Er.dot(Or);
		if (s <= 0 && c <= 0) return t.copy(n);
		kr.subVectors(e, r);
		let l = Tr.dot(kr), u = Er.dot(kr);
		if (l >= 0 && u <= l) return t.copy(r);
		let d = s * u - l * c;
		if (d <= 0 && s >= 0 && l <= 0 && s - l > 0) return a = s / (s - l), t.copy(n).addScaledVector(Tr, a);
		Ar.subVectors(e, i);
		let f = Tr.dot(Ar), p = Er.dot(Ar);
		if (p >= 0 && f <= p) return t.copy(i);
		let m = f * c - s * p;
		if (m <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(Er, o);
		let h = l * p - f * u;
		if (h <= 0 && u - l >= 0 && f - p >= 0) return Dr.subVectors(i, r), o = (u - l) / (u - l + (f - p)), t.copy(r).addScaledVector(Dr, o);
		let g = 1 / (h + m + d);
		return a = m * g, o = d * g, t.copy(n).addScaledVector(Tr, a).addScaledVector(Er, o);
	}
	equals(e) {
		return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
	}
}, Fr = class {
	constructor(e = new G(Infinity, Infinity, Infinity), t = new G(-Infinity, -Infinity, -Infinity)) {
		this.isBox3 = !0, this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Lr.fromArray(e, t));
		return this;
	}
	setFromBufferAttribute(e) {
		this.makeEmpty();
		for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Lr.fromBufferAttribute(e, t));
		return this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		let n = Lr.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	setFromObject(e, t = !1) {
		return this.makeEmpty(), this.expandByObject(e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = this.min.z = Infinity, this.max.x = this.max.y = this.max.z = -Infinity, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	getCenter(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	expandByObject(e, t = !1) {
		e.updateWorldMatrix(!1, !1);
		let n = e.geometry;
		if (n !== void 0) {
			let r = n.getAttribute("position");
			if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0) for (let t = 0, n = r.count; t < n; t++) e.isMesh === !0 ? e.getVertexPosition(t, Lr) : Lr.fromBufferAttribute(r, t), Lr.applyMatrix4(e.matrixWorld), this.expandByPoint(Lr);
			else e.boundingBox === void 0 ? (n.boundingBox === null && n.computeBoundingBox(), Rr.copy(n.boundingBox)) : (e.boundingBox === null && e.computeBoundingBox(), Rr.copy(e.boundingBox)), Rr.applyMatrix4(e.matrixWorld), this.union(Rr);
		}
		let r = e.children;
		for (let e = 0, n = r.length; e < n; e++) this.expandByObject(r[e], t);
		return this;
	}
	containsPoint(e) {
		return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
	}
	getParameter(e, t) {
		return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
	}
	intersectsBox(e) {
		return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
	}
	intersectsSphere(e) {
		return !e.isEmpty() && (this.clampPoint(e.center, Lr), Lr.distanceToSquared(e.center) <= e.radius * e.radius);
	}
	intersectsPlane(e) {
		let t, n;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty() || (this.getCenter(Gr), Kr.subVectors(this.max, Gr), zr.subVectors(e.a, Gr), Br.subVectors(e.b, Gr), Vr.subVectors(e.c, Gr), !Xr(Yr, zr, Br, Vr, Kr))) return !1;
		Hr.subVectors(Br, zr), Ur.subVectors(Vr, Br), Wr.subVectors(zr, Vr);
		let t = [
			0,
			-Hr.z,
			Hr.y,
			0,
			-Ur.z,
			Ur.y,
			0,
			-Wr.z,
			Wr.y,
			Hr.z,
			0,
			-Hr.x,
			Ur.z,
			0,
			-Ur.x,
			Wr.z,
			0,
			-Wr.x,
			-Hr.y,
			Hr.x,
			0,
			-Ur.y,
			Ur.x,
			0,
			-Wr.y,
			Wr.x,
			0
		];
		return Xr(t, zr, Br, Vr, Kr) ? (qr.crossVectors(Hr, Ur), t = [
			qr.x,
			qr.y,
			qr.z
		], Xr(t, zr, Br, Vr, Kr)) : !1;
	}
	clampPoint(e, t) {
		return t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, Lr).distanceTo(e);
	}
	getBoundingSphere(e) {
		return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Lr).length() * .5), e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() || (Ir[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Ir[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Ir[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Ir[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Ir[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Ir[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Ir[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Ir[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Ir)), this;
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
	toJSON() {
		return {
			min: this.min.toArray(),
			max: this.max.toArray()
		};
	}
	fromJSON(e) {
		return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
	}
}, Ir = [
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G(),
	/*@__PURE__*/ new G()
], Lr = /*@__PURE__*/ new G(), Rr = /*@__PURE__*/ new Fr(), zr = /*@__PURE__*/ new G(), Br = /*@__PURE__*/ new G(), Vr = /*@__PURE__*/ new G(), Hr = /*@__PURE__*/ new G(), Ur = /*@__PURE__*/ new G(), Wr = /*@__PURE__*/ new G(), Gr = /*@__PURE__*/ new G(), Kr = /*@__PURE__*/ new G(), qr = /*@__PURE__*/ new G(), Jr = /*@__PURE__*/ new G(), Yr = [
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1
];
function Xr(e, t, n, r, i) {
	for (let a = 0, o = e.length - 3; a <= o; a += 3) {
		Jr.fromArray(e, a);
		let o = i.x * Math.abs(Jr.x) + i.y * Math.abs(Jr.y) + i.z * Math.abs(Jr.z), s = t.dot(Jr), c = n.dot(Jr), l = r.dot(Jr);
		if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
	}
	return !0;
}
var Zr = /*@__PURE__*/ new G(), Qr = /*@__PURE__*/ new W(), $r = 0, ei = class extends Lt {
	constructor(e, t, n = !1) {
		if (super(), Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: $r++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e === void 0 ? 0 : e.length / t, this.normalized = n, this.usage = Tt, this.updateRanges = [], this.gpuType = _e, this.version = 0, this._normalizationScale = e === void 0 ? void 0 : cn(e);
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
	}
	copyAt(e, t, n) {
		e *= this.itemSize, n *= t.itemSize;
		for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	copyArray(e) {
		return this.array.set(e), this;
	}
	applyMatrix3(e) {
		if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) Qr.fromBufferAttribute(this, t), Qr.applyMatrix3(e), this.setXY(t, Qr.x, Qr.y);
		else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Zr.fromBufferAttribute(this, t), Zr.applyMatrix3(e), this.setXYZ(t, Zr.x, Zr.y, Zr.z);
		return this;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.count; t < n; t++) Zr.fromBufferAttribute(this, t), Zr.applyMatrix4(e), this.setXYZ(t, Zr.x, Zr.y, Zr.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) Zr.fromBufferAttribute(this, t), Zr.applyNormalMatrix(e), this.setXYZ(t, Zr.x, Zr.y, Zr.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) Zr.fromBufferAttribute(this, t), Zr.transformDirection(e), this.setXYZ(t, Zr.x, Zr.y, Zr.z);
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	getComponent(e, t) {
		let n = this.array[e * this.itemSize + t];
		return this.normalized && (n = this._denormalize(n)), n;
	}
	setComponent(e, t, n) {
		return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + t] = n, this;
	}
	getX(e) {
		let t = this.array[e * this.itemSize];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setX(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
	}
	getY(e) {
		let t = this.array[e * this.itemSize + 1];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setY(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
	}
	getZ(e) {
		let t = this.array[e * this.itemSize + 2];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setZ(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
	}
	getW(e) {
		let t = this.array[e * this.itemSize + 3];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setW(e, t) {
		return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
	}
	setXY(e, t, n) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r), i = this._normalize(i)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = i, this;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	toJSON() {
		let e = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.from(this.array),
			normalized: this.normalized
		};
		return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	_denormalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? ln(e, this.array) : Math.max(e / t, -1);
	}
	_normalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? un(e, this.array) : Math.round(e * t);
	}
}, ti = class extends ei {
	constructor(e, t, n) {
		super(new Uint16Array(e), t, n);
	}
}, ni = class extends ei {
	constructor(e, t, n) {
		super(new Uint32Array(e), t, n);
	}
}, ri = class extends ei {
	constructor(e, t, n) {
		super(new Float32Array(e), t, n);
	}
}, ii = /*@__PURE__*/ new Fr(), ai = /*@__PURE__*/ new G(), oi = /*@__PURE__*/ new G(), si = class {
	constructor(e = new G(), t = -1) {
		this.isSphere = !0, this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		let n = this.center;
		t === void 0 ? ii.setFromPoints(e).getCenter(n) : n.copy(t);
		let r = 0;
		for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
		return this.radius = Math.sqrt(r), this;
	}
	copy(e) {
		return this.center.copy(e.center), this.radius = e.radius, this;
	}
	isEmpty() {
		return this.radius < 0;
	}
	makeEmpty() {
		return this.center.set(0, 0, 0), this.radius = -1, this;
	}
	containsPoint(e) {
		return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	distanceToPoint(e) {
		return e.distanceTo(this.center) - this.radius;
	}
	intersectsSphere(e) {
		if (this.isEmpty() || e.isEmpty()) return !1;
		let t = this.radius + e.radius;
		return e.center.distanceToSquared(this.center) <= t * t;
	}
	intersectsBox(e) {
		return e.intersectsSphere(this);
	}
	intersectsPlane(e) {
		return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
	}
	clampPoint(e, t) {
		let n = this.center.distanceToSquared(e);
		return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
	}
	getBoundingBox(e) {
		return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
	}
	applyMatrix4(e) {
		return this.center.applyMatrix4(e), this.radius *= e.getMaxScaleOnAxis(), this;
	}
	translate(e) {
		return this.center.add(e), this;
	}
	expandByPoint(e) {
		if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
		ai.subVectors(e, this.center);
		let t = ai.lengthSq();
		if (t > this.radius * this.radius) {
			let e = Math.sqrt(t), n = (e - this.radius) * .5;
			this.center.addScaledVector(ai, n / e), this.radius += n;
		}
		return this;
	}
	union(e) {
		return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (oi.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(ai.copy(e.center).add(oi)), this.expandByPoint(ai.copy(e.center).sub(oi))), this);
	}
	equals(e) {
		return e.center.equals(this.center) && e.radius === this.radius;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			radius: this.radius,
			center: this.center.toArray()
		};
	}
	fromJSON(e) {
		return this.radius = e.radius, this.center.fromArray(e.center), this;
	}
}, ci = 0, li = /*@__PURE__*/ new Pn(), ui = /*@__PURE__*/ new lr(), di = /*@__PURE__*/ new G(), fi = /*@__PURE__*/ new Fr(), pi = /*@__PURE__*/ new Fr(), mi = /*@__PURE__*/ new G(), hi = /*@__PURE__*/ new G(), gi = /*@__PURE__*/ new G(), _i = class e extends Lt {
	constructor() {
		super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: ci++ }), this.uuid = Ht(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
			start: 0,
			count: Infinity
		}, this.userData = {}, this._transformed = !1;
	}
	getIndex() {
		return this.index;
	}
	setIndex(e) {
		return this.index = Array.isArray(e) ? new (Dt(e) ? ni : ti)(e, 1) : e, this;
	}
	setIndirect(e, t = 0) {
		return this.indirect = e, this.indirectOffset = t, this;
	}
	getIndirect() {
		return this.indirect;
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	setAttribute(e, t) {
		return this.attributes[e] = t, this;
	}
	deleteAttribute(e) {
		return delete this.attributes[e], this;
	}
	hasAttribute(e) {
		return this.attributes[e] !== void 0;
	}
	addGroup(e, t, n = 0) {
		this.groups.push({
			start: e,
			count: t,
			materialIndex: n
		});
	}
	clearGroups() {
		this.groups = [];
	}
	setDrawRange(e, t) {
		this.drawRange.start = e, this.drawRange.count = t;
	}
	applyMatrix4(e) {
		let t = this.attributes.position;
		t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
		let n = this.attributes.normal;
		if (n !== void 0) {
			let t = new K().getNormalMatrix(e);
			n.applyNormalMatrix(t), n.needsUpdate = !0;
		}
		let r = this.attributes.tangent;
		return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
	}
	applyQuaternion(e) {
		return li.makeRotationFromQuaternion(e), this.applyMatrix4(li), this;
	}
	rotateX(e) {
		return li.makeRotationX(e), this.applyMatrix4(li), this;
	}
	rotateY(e) {
		return li.makeRotationY(e), this.applyMatrix4(li), this;
	}
	rotateZ(e) {
		return li.makeRotationZ(e), this.applyMatrix4(li), this;
	}
	translate(e, t, n) {
		return li.makeTranslation(e, t, n), this.applyMatrix4(li), this;
	}
	scale(e, t, n) {
		return li.makeScale(e, t, n), this.applyMatrix4(li), this;
	}
	lookAt(e) {
		return ui.lookAt(e), ui.updateMatrix(), this.applyMatrix4(ui.matrix), this;
	}
	center() {
		return this.computeBoundingBox(), this.boundingBox.getCenter(di).negate(), this.translate(di.x, di.y, di.z), this;
	}
	setFromPoints(e) {
		let t = this.getAttribute("position");
		if (t === void 0) {
			let t = [];
			for (let n = 0, r = e.length; n < r; n++) {
				let r = e[n];
				t.push(r.x, r.y, r.z || 0);
			}
			this.setAttribute("position", new ri(t, 3));
		} else {
			let n = Math.min(e.length, t.count);
			for (let r = 0; r < n; r++) {
				let n = e[r];
				t.setXYZ(r, n.x, n.y, n.z || 0);
			}
			e.length > t.count && V("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
		}
		return this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new Fr());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) H("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new G(-Infinity, -Infinity, -Infinity), new G(Infinity, Infinity, Infinity));
		else {
			if (e !== void 0) {
				if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					fi.setFromBufferAttribute(n), this.morphTargetsRelative ? (hi.addVectors(this.boundingBox.min, fi.min), gi.addVectors(this.boundingBox.max, fi.max), this.boundingBox.expandByPoint(hi), this.boundingBox.expandByPoint(gi)) : (this.boundingBox.expandByPoint(fi.min), this.boundingBox.expandByPoint(fi.max));
				}
			} else this.boundingBox.makeEmpty();
			(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && H("BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new si());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) H("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new G(), Infinity);
		else if (e) {
			let n = this.boundingSphere.center;
			if (fi.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
				let n = t[e];
				pi.setFromBufferAttribute(n), this.morphTargetsRelative ? (hi.addVectors(fi.min, pi.min), gi.addVectors(fi.max, pi.max), fi.expandByPoint(hi), fi.expandByPoint(gi)) : (fi.expandByPoint(pi.min), fi.expandByPoint(pi.max));
			}
			fi.getCenter(n);
			let r = 0;
			for (let t = 0, i = e.count; t < i; t++) mi.fromBufferAttribute(e, t), r = Math.max(r, n.distanceToSquared(mi));
			if (t) for (let i = 0, a = t.length; i < a; i++) {
				let a = t[i], o = this.morphTargetsRelative;
				for (let t = 0, i = a.count; t < i; t++) mi.fromBufferAttribute(a, t), o && (di.fromBufferAttribute(e, t), mi.add(di)), r = Math.max(r, n.distanceToSquared(mi));
			}
			this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && H("BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeTangents() {
		let e = this.index, t = this.attributes;
		if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
			H("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
			return;
		}
		let n = t.position, r = t.normal, i = t.uv, a = this.getAttribute("tangent");
		(a === void 0 || a.count !== n.count) && (a = new ei(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
		let o = [], s = [], c = new Uint8Array(n.count);
		for (let e = 0; e < n.count; e++) o[e] = new G(), s[e] = new G();
		let l = new G(), u = new G(), d = new G(), f = new W(), p = new W(), m = new W(), h = new G(), g = new G();
		function _(e, t, r) {
			c[e] = c[t] = c[r] = 1, l.fromBufferAttribute(n, e), u.fromBufferAttribute(n, t), d.fromBufferAttribute(n, r), f.fromBufferAttribute(i, e), p.fromBufferAttribute(i, t), m.fromBufferAttribute(i, r), u.sub(l), d.sub(l), p.sub(f), m.sub(f);
			let a = 1 / (p.x * m.y - m.x * p.y);
			isFinite(a) && (h.copy(u).multiplyScalar(m.y).addScaledVector(d, -p.y).multiplyScalar(a), g.copy(d).multiplyScalar(p.x).addScaledVector(u, -m.x).multiplyScalar(a), o[e].add(h), o[t].add(h), o[r].add(h), s[e].add(g), s[t].add(g), s[r].add(g));
		}
		let v = this.groups;
		v.length === 0 && (v = [{
			start: 0,
			count: e.count
		}]);
		for (let t = 0, n = v.length; t < n; ++t) {
			let n = v[t], r = n.start, i = n.count;
			for (let t = r, n = Math.min(e.count, r + i); t < n; t += 3) _(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
		}
		let y = new G(), b = new G(), x = new G(), S = new G();
		function C(e) {
			x.fromBufferAttribute(r, e), S.copy(x);
			let t = o[e];
			y.copy(t), y.sub(x.multiplyScalar(x.dot(t))).normalize(), y.lengthSq() === 0 && (Math.abs(S.x) < .9 ? y.set(1, 0, 0) : y.set(0, 1, 0), y.crossVectors(S, y).normalize()), b.crossVectors(S, t);
			let n = b.dot(s[e]) < 0 ? -1 : 1;
			a.setXYZW(e, y.x, y.y, y.z, n);
		}
		for (let e = 0, t = n.count; e < t; ++e) c[e] && C(e);
		this._transformed = !0;
	}
	computeVertexNormals() {
		let e = this.index, t = this.getAttribute("position");
		if (t !== void 0) {
			let n = this.getAttribute("normal");
			if (n === void 0 || n.count !== t.count) n = new ei(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
			else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
			let r = new G(), i = new G(), a = new G(), o = new G(), s = new G(), c = new G(), l = new G(), u = new G();
			if (e) for (let d = 0, f = e.count; d < f; d += 3) {
				let f = e.getX(d + 0), p = e.getX(d + 1), m = e.getX(d + 2);
				r.fromBufferAttribute(t, f), i.fromBufferAttribute(t, p), a.fromBufferAttribute(t, m), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), o.fromBufferAttribute(n, f), s.fromBufferAttribute(n, p), c.fromBufferAttribute(n, m), o.add(l), s.add(l), c.add(l), n.setXYZ(f, o.x, o.y, o.z), n.setXYZ(p, s.x, s.y, s.z), n.setXYZ(m, c.x, c.y, c.z);
			}
			else for (let e = 0, o = t.count; e < o; e += 3) r.fromBufferAttribute(t, e + 0), i.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), n.setXYZ(e + 0, l.x, l.y, l.z), n.setXYZ(e + 1, l.x, l.y, l.z), n.setXYZ(e + 2, l.x, l.y, l.z);
			this.normalizeNormals(), n.needsUpdate = !0;
		}
	}
	normalizeNormals() {
		let e = this.attributes.normal;
		for (let t = 0, n = e.count; t < n; t++) mi.fromBufferAttribute(e, t), mi.normalize(), e.setXYZ(t, mi.x, mi.y, mi.z);
	}
	toNonIndexed() {
		function t(e, t) {
			let n = e.array, r = e.itemSize, i = e.normalized, a = new n.constructor(t.length * r), o = 0, s = 0;
			for (let i = 0, c = t.length; i < c; i++) {
				o = e.isInterleavedBufferAttribute ? t[i] * e.data.stride + e.offset : t[i] * r;
				for (let e = 0; e < r; e++) a[s++] = n[o++];
			}
			return new ei(a, r, i);
		}
		if (this.index === null) return V("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
		let n = new e(), r = this.index.array, i = this.attributes;
		for (let e in i) {
			let a = i[e], o = t(a, r);
			n.setAttribute(e, o);
		}
		let a = this.morphAttributes;
		for (let e in a) {
			let i = [], o = a[e];
			for (let e = 0, n = o.length; e < n; e++) {
				let n = o[e], a = t(n, r);
				i.push(a);
			}
			n.morphAttributes[e] = i;
		}
		n.morphTargetsRelative = this.morphTargetsRelative;
		let o = this.groups;
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			n.addGroup(t.start, t.count, t.materialIndex);
		}
		return n;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.7,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
			let t = this.parameters;
			for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
			return e;
		}
		e.data = { attributes: {} };
		let t = this.index;
		t !== null && (e.data.index = {
			type: t.array.constructor.name,
			array: Array.prototype.slice.call(t.array)
		});
		let n = this.attributes;
		for (let t in n) {
			let r = n[t];
			e.data.attributes[t] = r.toJSON(e.data);
		}
		let r = {}, i = !1;
		for (let t in this.morphAttributes) {
			let n = this.morphAttributes[t], a = [];
			for (let t = 0, r = n.length; t < r; t++) {
				let r = n[t];
				a.push(r.toJSON(e.data));
			}
			a.length > 0 && (r[t] = a, i = !0);
		}
		i && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
		let a = this.groups;
		a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
		let o = this.boundingSphere;
		return o !== null && (e.data.boundingSphere = o.toJSON()), e;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
		let t = {};
		this.name = e.name;
		let n = e.index;
		n !== null && this.setIndex(n.clone());
		let r = e.attributes;
		for (let e in r) {
			let n = r[e];
			this.setAttribute(e, n.clone(t));
		}
		let i = e.morphAttributes;
		for (let e in i) {
			let n = [], r = i[e];
			for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
			this.morphAttributes[e] = n;
		}
		this.morphTargetsRelative = e.morphTargetsRelative;
		let a = e.groups;
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e];
			this.addGroup(t.start, t.count, t.materialIndex);
		}
		let o = e.boundingBox;
		o !== null && (this.boundingBox = o.clone());
		let s = e.boundingSphere;
		return s !== null && (this.boundingSphere = s.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
}, vi = class {
	constructor(e, t) {
		this.isInterleavedBuffer = !0, this.array = e, this.stride = t, this.count = e === void 0 ? 0 : e.length / t, this.usage = Tt, this.updateRanges = [], this.version = 0, this.uuid = Ht();
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
	}
	copyAt(e, t, n) {
		e *= this.stride, n *= t.stride;
		for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	clone(e) {
		e.arrayBuffers === void 0 && (e.arrayBuffers = {});
		let t = yi(this.array);
		e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
		let n = new this.array.constructor(e.arrayBuffers[t]), r = new this.constructor(n, this.stride);
		return r.setUsage(this.usage), r;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	toJSON(e) {
		e.arrayBuffers === void 0 && (e.arrayBuffers = {});
		let t = yi(this.array);
		e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
		let n = {
			uuid: this.uuid,
			buffer: t,
			type: this.array.constructor.name,
			stride: this.stride
		};
		return n.usage = this.usage, n;
	}
};
function yi(e) {
	return e.buffer._uuid === void 0 && (e.buffer._uuid = Ht()), e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer._uuid : e.buffer._uuid + ":" + e.byteOffset + ":" + e.byteLength;
}
var bi = /*@__PURE__*/ new G(), xi = class e {
	constructor(e, t, n, r = !1) {
		this.isInterleavedBufferAttribute = !0, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = r, this._normalizationScale = e === void 0 ? void 0 : cn(e.array);
	}
	get count() {
		return this.data.count;
	}
	get array() {
		return this.data.array;
	}
	set needsUpdate(e) {
		this.data.needsUpdate = e;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.data.count; t < n; t++) bi.fromBufferAttribute(this, t), bi.applyMatrix4(e), this.setXYZ(t, bi.x, bi.y, bi.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) bi.fromBufferAttribute(this, t), bi.applyNormalMatrix(e), this.setXYZ(t, bi.x, bi.y, bi.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) bi.fromBufferAttribute(this, t), bi.transformDirection(e), this.setXYZ(t, bi.x, bi.y, bi.z);
		return this;
	}
	getComponent(e, t) {
		let n = this.array[e * this.data.stride + this.offset + t];
		return this.normalized && (n = this._denormalize(n)), n;
	}
	setComponent(e, t, n) {
		return this.normalized && (n = this._normalize(n)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
	}
	setX(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset] = t, this;
	}
	setY(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
	}
	setZ(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
	}
	setW(e, t) {
		return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
	}
	getX(e) {
		let t = this.data.array[e * this.data.stride + this.offset];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getY(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 1];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getZ(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 2];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	getW(e) {
		let t = this.data.array[e * this.data.stride + this.offset + 3];
		return this.normalized && (t = this._denormalize(t)), t;
	}
	setXY(e, t, n) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), r = this._normalize(r), i = this._normalize(i)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this.data.array[e + 3] = i, this;
	}
	clone(t) {
		if (t === void 0) {
			Mt("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return new ei(new this.array.constructor(e), this.itemSize, this.normalized);
		}
		return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new e(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
	}
	toJSON(e) {
		if (e === void 0) {
			Mt("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return {
				itemSize: this.itemSize,
				type: this.array.constructor.name,
				array: e,
				normalized: this.normalized
			};
		}
		return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
			isInterleavedBufferAttribute: !0,
			itemSize: this.itemSize,
			data: this.data.uuid,
			offset: this.offset,
			normalized: this.normalized
		};
	}
	_denormalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? ln(e, this.data.array) : Math.max(e / t, -1);
	}
	_normalize(e) {
		let t = this._normalizationScale;
		return t === void 0 ? un(e, this.data.array) : Math.round(e * t);
	}
}, Si = /*@__PURE__*/ new G(), Ci = /*@__PURE__*/ new G(), wi = /*@__PURE__*/ new K(), Ti = class {
	constructor(e = new G(1, 0, 0), t = 0) {
		this.isPlane = !0, this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, n, r) {
		return this.normal.set(e, t, n), this.constant = r, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, n) {
		let r = Si.subVectors(n, t).cross(Ci.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(r, e), this;
	}
	copy(e) {
		return this.normal.copy(e.normal), this.constant = e.constant, this;
	}
	normalize() {
		let e = 1 / this.normal.length();
		return this.normal.multiplyScalar(e), this.constant *= e, this;
	}
	negate() {
		return this.constant *= -1, this.normal.negate(), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) + this.constant;
	}
	distanceToSphere(e) {
		return this.distanceToPoint(e.center) - e.radius;
	}
	projectPoint(e, t) {
		return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
	}
	intersectLine(e, t, n = !0) {
		let r = e.delta(Si), i = this.normal.dot(r);
		if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		let a = -(e.start.dot(this.normal) + this.constant) / i;
		return n === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(r, a);
	}
	intersectsLine(e) {
		let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
		return t < 0 && n > 0 || n < 0 && t > 0;
	}
	intersectsBox(e) {
		return e.intersectsPlane(this);
	}
	intersectsSphere(e) {
		return e.intersectsPlane(this);
	}
	coplanarPoint(e) {
		return e.copy(this.normal).multiplyScalar(-this.constant);
	}
	applyMatrix4(e, t) {
		let n = t || wi.getNormalMatrix(e), r = this.coplanarPoint(Si).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
		return this.constant = -r.dot(i), this;
	}
	translate(e) {
		return this.constant -= e.dot(this.normal), this;
	}
	equals(e) {
		return e.normal.equals(this.normal) && e.constant === this.constant;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			normal: this.normal.toArray(),
			constant: this.constant
		};
	}
	fromJSON(e) {
		return this.normal.fromArray(e.normal), this.constant = e.constant, this;
	}
}, Ei = 0, Di = class extends Lt {
	constructor() {
		super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Ei++ }), this.uuid = Ht(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new J(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = wt, this.stencilZFail = wt, this.stencilZPass = wt, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
	}
	get alphaTest() {
		return this._alphaTest;
	}
	set alphaTest(e) {
		this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
	}
	onBeforeRender() {}
	onBeforeCompile() {}
	customProgramCacheKey() {
		return this.onBeforeCompile.toString();
	}
	setValues(e) {
		if (e !== void 0) for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				V(`Material: parameter '${t}' has value of undefined.`);
				continue;
			}
			let r = this[t];
			r === void 0 ? V(`Material: '${t}' is not a property of THREE.${this.type}.`) : r && r.isColor ? r.set(n) : r && r.isVector2 && n && n.isVector2 || r && r.isEuler && n && n.isEuler || r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		t && (e = {
			textures: {},
			images: {}
		});
		let n = { metadata: {
			version: 4.7,
			type: "Material",
			generator: "Material.toJSON"
		} };
		n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((e) => e.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
		function r(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
		if (t) {
			let t = r(e.textures), i = r(e.images);
			t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
		}
		return n;
	}
	fromJSON(e, t) {
		if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new J().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance === null ? Infinity : e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((e) => new Ti().fromJSON(e))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (this.vertexColors = typeof e.vertexColors == "number" ? e.vertexColors > 0 : e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
			let t = e.normalScale;
			Array.isArray(t) === !1 && (t = [t, t]), this.normalScale = new W().fromArray(t);
		}
		return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new W().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
		let t = e.clippingPlanes, n = null;
		if (t !== null) {
			let e = t.length;
			n = Array(e);
			for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
		}
		return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
}, Oi = class extends Di {
	constructor(e) {
		super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new J(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
	}
}, ki, Ai = /*@__PURE__*/ new G(), ji = /*@__PURE__*/ new G(), Mi = /*@__PURE__*/ new G(), Ni = /*@__PURE__*/ new W(), Pi = /*@__PURE__*/ new W(), Fi = /*@__PURE__*/ new Pn(), Ii = /*@__PURE__*/ new G(), Li = /*@__PURE__*/ new G(), Ri = /*@__PURE__*/ new G(), zi = /*@__PURE__*/ new W(), Bi = /*@__PURE__*/ new W(), Vi = /*@__PURE__*/ new W(), Hi = class extends lr {
	constructor(e = new Oi()) {
		if (super(), this.isSprite = !0, this.type = "Sprite", ki === void 0) {
			ki = new _i();
			let e = new vi(new Float32Array([
				-.5,
				-.5,
				0,
				0,
				0,
				.5,
				-.5,
				0,
				1,
				0,
				.5,
				.5,
				0,
				1,
				1,
				-.5,
				.5,
				0,
				0,
				1
			]), 5);
			ki.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]), ki.setAttribute("position", new xi(e, 3, 0, !1)), ki.setAttribute("uv", new xi(e, 2, 3, !1));
		}
		this.geometry = ki, this.material = e, this.center = new W(.5, .5), this.count = 1;
	}
	intersectsFrustum(e) {
		return e.intersectsSprite(this);
	}
	raycast(e, t) {
		e.camera === null && H("Sprite: \"Raycaster.camera\" needs to be set in order to raycast against sprites."), ji.setFromMatrixScale(this.matrixWorld), Fi.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), Mi.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && ji.multiplyScalar(-Mi.z);
		let n = this.material.rotation, r, i;
		n !== 0 && (i = Math.cos(n), r = Math.sin(n));
		let a = this.center;
		Ui(Ii.set(-.5, -.5, 0), Mi, a, ji, r, i), Ui(Li.set(.5, -.5, 0), Mi, a, ji, r, i), Ui(Ri.set(.5, .5, 0), Mi, a, ji, r, i), zi.set(0, 0), Bi.set(1, 0), Vi.set(1, 1);
		let o = e.ray.intersectTriangle(Ii, Li, Ri, !1, Ai);
		if (o === null && (Ui(Li.set(-.5, .5, 0), Mi, a, ji, r, i), Bi.set(0, 1), o = e.ray.intersectTriangle(Ii, Ri, Li, !1, Ai), o === null)) return;
		let s = e.ray.origin.distanceTo(Ai);
		s < e.near || s > e.far || t.push({
			distance: s,
			point: Ai.clone(),
			uv: Pr.getInterpolation(Ai, Ii, Li, Ri, zi, Bi, Vi, new W()),
			face: null,
			object: this
		});
	}
	copy(e, t) {
		return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this.count = e.count, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.center = this.center.toArray(), t.object.count = this.count, t;
	}
};
function Ui(e, t, n, r, i, a) {
	Ni.subVectors(e, n).addScalar(.5).multiply(r), i === void 0 ? Pi.copy(Ni) : (Pi.x = a * Ni.x - i * Ni.y, Pi.y = i * Ni.x + a * Ni.y), e.copy(t), e.x += Pi.x, e.y += Pi.y, e.applyMatrix4(Fi);
}
var Wi = /*@__PURE__*/ new G(), Gi = /*@__PURE__*/ new G(), Ki = /*@__PURE__*/ new G(), qi = /*@__PURE__*/ new G(), Ji = class {
	constructor(e = new G(), t = new G(0, 0, -1)) {
		this.origin = e, this.direction = t;
	}
	set(e, t) {
		return this.origin.copy(e), this.direction.copy(t), this;
	}
	copy(e) {
		return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
	}
	at(e, t) {
		return t.copy(this.origin).addScaledVector(this.direction, e);
	}
	lookAt(e) {
		return this.direction.copy(e).sub(this.origin).normalize(), this;
	}
	recast(e) {
		return this.origin.copy(this.at(e, Wi)), this;
	}
	closestPointToPoint(e, t) {
		t.subVectors(e, this.origin);
		let n = t.dot(this.direction);
		return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
	}
	distanceToPoint(e) {
		return Math.sqrt(this.distanceSqToPoint(e));
	}
	distanceSqToPoint(e) {
		let t = Wi.subVectors(e, this.origin).dot(this.direction);
		return t < 0 ? this.origin.distanceToSquared(e) : (Wi.copy(this.origin).addScaledVector(this.direction, t), Wi.distanceToSquared(e));
	}
	distanceSqToSegment(e, t, n, r) {
		Gi.copy(e).add(t).multiplyScalar(.5), Ki.copy(t).sub(e).normalize(), qi.copy(this.origin).sub(Gi);
		let i = e.distanceTo(t) * .5, a = -this.direction.dot(Ki), o = qi.dot(this.direction), s = -qi.dot(Ki), c = qi.lengthSq(), l = Math.abs(1 - a * a), u, d, f, p;
		if (l > 0) {
			if (u = a * s - o, d = a * o - s, p = i * l, u >= 0) {
				if (d >= -p) {
					if (d <= p) {
						let e = 1 / l;
						u *= e, d *= e, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c;
					} else d = i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
				} else d = -i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			} else d <= -p ? (u = Math.max(0, -(-a * i + o)), d = u > 0 ? -i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c) : d <= p ? (u = 0, d = Math.min(Math.max(-i, -s), i), f = d * (d + 2 * s) + c) : (u = Math.max(0, -(a * i + o)), d = u > 0 ? i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c);
		} else d = a > 0 ? -i : i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(Gi).addScaledVector(Ki, d), f;
	}
	intersectSphere(e, t) {
		if (e.radius < 0) return null;
		Wi.subVectors(e.center, this.origin);
		let n = Wi.dot(this.direction), r = Wi.dot(Wi) - n * n, i = e.radius * e.radius;
		if (r > i) return null;
		let a = Math.sqrt(i - r), o = n - a, s = n + a;
		return s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
	}
	intersectsSphere(e) {
		return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
	}
	distanceToPlane(e) {
		let t = e.normal.dot(this.direction);
		if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
		let n = -(this.origin.dot(e.normal) + e.constant) / t;
		return n >= 0 ? n : null;
	}
	intersectPlane(e, t) {
		let n = this.distanceToPlane(e);
		return n === null ? null : this.at(n, t);
	}
	intersectsPlane(e) {
		let t = e.distanceToPoint(this.origin);
		return t === 0 || e.normal.dot(this.direction) * t < 0;
	}
	intersectBox(e, t) {
		let n, r, i, a, o, s, c = 1 / this.direction.x, l = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
		return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), l >= 0 ? (i = (e.min.y - d.y) * l, a = (e.max.y - d.y) * l) : (i = (e.max.y - d.y) * l, a = (e.min.y - d.y) * l), n > a || i > r || ((i > n || isNaN(n)) && (n = i), (a < r || isNaN(r)) && (r = a), u >= 0 ? (o = (e.min.z - d.z) * u, s = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, s = (e.min.z - d.z) * u), n > s || o > r) || ((o > n || n !== n) && (n = o), (s < r || r !== r) && (r = s), r < 0) ? null : this.at(n >= 0 ? n : r, t);
	}
	intersectsBox(e) {
		return this.intersectBox(e, Wi) !== null;
	}
	intersectTriangle(e, t, n, r, i) {
		let a = this.origin, o = this.direction, s = o.x, c = o.y, l = o.z, u = e.x - a.x, d = e.y - a.y, f = e.z - a.z, p = t.x - a.x, m = t.y - a.y, h = t.z - a.z, g = n.x - a.x, _ = n.y - a.y, v = n.z - a.z, y = Math.abs(s), b = Math.abs(c), x = Math.abs(l), S, C, w, T, E, D, O, k, A, j, M, N;
		if (y >= b && y >= x ? (w = s, D = u, A = p, N = g, s >= 0 ? (S = c, C = l, T = d, E = f, O = m, k = h, j = _, M = v) : (S = l, C = c, T = f, E = d, O = h, k = m, j = v, M = _)) : b >= x ? (w = c, D = d, A = m, N = _, c >= 0 ? (S = l, C = s, T = f, E = u, O = h, k = p, j = v, M = g) : (S = s, C = l, T = u, E = f, O = p, k = h, j = g, M = v)) : (w = l, D = f, A = h, N = v, l >= 0 ? (S = s, C = c, T = u, E = d, O = p, k = m, j = g, M = _) : (S = c, C = s, T = d, E = u, O = m, k = p, j = _, M = g)), w === 0) return null;
		let ee = S / w, te = C / w, P = 1 / w, F = T - ee * D, ne = E - te * D, re = O - ee * A, ie = k - te * A, ae = j - ee * N, I = M - te * N, oe = ae * ie - I * re, se = F * I - ne * ae, ce = re * ne - ie * F;
		if (r) {
			if (oe < 0 || se < 0 || ce < 0) return null;
		} else if ((oe < 0 || se < 0 || ce < 0) && (oe > 0 || se > 0 || ce > 0)) return null;
		let le = oe + se + ce;
		if (le === 0) return null;
		let ue = P * (oe * D + se * A + ce * N);
		return (le > 0 ? ue < 0 : ue > 0) ? null : this.at(ue / le, i);
	}
	applyMatrix4(e) {
		return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
	}
	equals(e) {
		return e.origin.equals(this.origin) && e.direction.equals(this.direction);
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, Yi = class extends Di {
	constructor(e) {
		super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new J(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wn(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
	}
}, Xi = /*@__PURE__*/ new Pn(), Zi = /*@__PURE__*/ new Ji(), Qi = /*@__PURE__*/ new si(), $i = /*@__PURE__*/ new G(), ea = /*@__PURE__*/ new G(), ta = /*@__PURE__*/ new G(), na = /*@__PURE__*/ new G(), ra = /*@__PURE__*/ new G(), ia = /*@__PURE__*/ new G(), aa = /*@__PURE__*/ new G(), oa = /*@__PURE__*/ new W(), sa = /*@__PURE__*/ new W(), ca = /*@__PURE__*/ new W(), la = /*@__PURE__*/ new kn(), ua = /*@__PURE__*/ new kn(), da = /*@__PURE__*/ new G(), fa = /*@__PURE__*/ new G(), pa = class extends lr {
	constructor(e = new _i(), t = new Yi()) {
		super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this.count = e.count, this;
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
	getVertexPosition(e, t) {
		return this.getVertexAttribute("position", e, t);
	}
	getVertexAttribute(e, t, n) {
		let r = this.geometry, i = r.attributes[e], a = r.morphAttributes[e], o = r.morphTargetsRelative;
		n.fromBufferAttribute(i, t);
		let s = this.morphTargetInfluences;
		if (a && s) {
			ua.setScalar(0);
			for (let e = 0, r = a.length; e < r; e++) {
				let r = s[e];
				r !== 0 && (la.fromBufferAttribute(a[e], t), o ? ua.addScaledVector(la, r) : ua.addScaledVector(la.sub(n), r));
			}
			n.add(ua);
		}
		return n;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.material, i = this.matrixWorld;
		r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Qi.copy(n.boundingSphere), Qi.applyMatrix4(i), Zi.copy(e.ray).recast(e.near), Qi.containsPoint(Zi.origin) === !1 && (Zi.intersectSphere(Qi, $i) === null || Zi.origin.distanceToSquared($i) > (e.far - e.near) ** 2) || (Xi.copy(i).invert(), Zi.copy(e.ray).applyMatrix4(Xi), (n.boundingBox === null || Zi.intersectsBox(n.boundingBox) !== !1) && this._computeIntersections(e, t, Zi)));
	}
	_computeIntersections(e, t, n) {
		let r, i = this.geometry, a = this.material, o = i.index, s = i.attributes.position, c = i.attributes.uv, l = i.attributes.uv1, u = i.attributes.normal, d = i.groups, f = i.drawRange;
		if (o !== null) {
			if (Array.isArray(a)) for (let i = 0, s = d.length; i < s; i++) {
				let s = d[i], p = a[s.materialIndex], m = Math.max(s.start, f.start), h = Math.min(o.count, Math.min(s.start + s.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = o.getX(i), d = o.getX(i + 1), f = o.getX(i + 2);
					r = ha(this, p, e, n, c, l, u, a, d, f), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = s.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), s = Math.min(o.count, f.start + f.count);
				for (let d = i, f = s; d < f; d += 3) {
					let i = o.getX(d), s = o.getX(d + 1), f = o.getX(d + 2);
					r = ha(this, a, e, n, c, l, u, i, s, f), r && (r.faceIndex = Math.floor(d / 3), t.push(r));
				}
			}
		} else if (s !== void 0) {
			if (Array.isArray(a)) for (let i = 0, o = d.length; i < o; i++) {
				let o = d[i], p = a[o.materialIndex], m = Math.max(o.start, f.start), h = Math.min(s.count, Math.min(o.start + o.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = i, s = i + 1, d = i + 2;
					r = ha(this, p, e, n, c, l, u, a, s, d), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = o.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), o = Math.min(s.count, f.start + f.count);
				for (let s = i, d = o; s < d; s += 3) {
					let i = s, o = s + 1, d = s + 2;
					r = ha(this, a, e, n, c, l, u, i, o, d), r && (r.faceIndex = Math.floor(s / 3), t.push(r));
				}
			}
		}
	}
};
function ma(e, t, n, r, i, a, o, s) {
	let c;
	if (c = t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side === 0, s), c === null) return null;
	fa.copy(s), fa.applyMatrix4(e.matrixWorld);
	let l = n.ray.origin.distanceTo(fa);
	return l < n.near || l > n.far ? null : {
		distance: l,
		point: fa.clone(),
		object: e
	};
}
function ha(e, t, n, r, i, a, o, s, c, l) {
	e.getVertexAttribute("position", s, ea), e.getVertexAttribute("position", c, ta), e.getVertexAttribute("position", l, na);
	let u = ma(e, t, n, r, ea, ta, na, da);
	if (u) {
		let t = new G();
		Pr.getBarycoord(da, ea, ta, na, t), i && (e.getVertexAttribute("uv", s, oa), e.getVertexAttribute("uv", c, sa), e.getVertexAttribute("uv", l, ca), u.uv = new W().addScaledVector(oa, t.x).addScaledVector(sa, t.y).addScaledVector(ca, t.z)), a && (e.getVertexAttribute("uv1", s, oa), e.getVertexAttribute("uv1", c, sa), e.getVertexAttribute("uv1", l, ca), u.uv1 = new W().addScaledVector(oa, t.x).addScaledVector(sa, t.y).addScaledVector(ca, t.z)), o && (e.getVertexAttribute("normal", s, ra), e.getVertexAttribute("normal", c, ia), e.getVertexAttribute("normal", l, aa), u.normal = new G().addScaledVector(ra, t.x).addScaledVector(ia, t.y).addScaledVector(aa, t.z), u.normal.dot(r.direction) > 0 && u.normal.multiplyScalar(-1));
		let n = {
			a: s,
			b: c,
			c: l,
			normal: new G(),
			materialIndex: 0
		};
		Pr.getNormal(ea, ta, na, n.normal), u.face = n, u.barycoord = t;
	}
	return u;
}
var ga = class extends On {
	constructor(e = null, t = 1, n = 1, r, i, a, o, s, c = I, l = I, u, d) {
		super(null, a, o, s, c, l, r, i, u, d), this.isDataTexture = !0, this.image = {
			data: e,
			width: t,
			height: n
		}, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
	}
}, _a = /*@__PURE__*/ new si(), va = /*@__PURE__*/ new W(.5, .5), ya = /*@__PURE__*/ new G(), ba = class {
	constructor(e = new Ti(), t = new Ti(), n = new Ti(), r = new Ti(), i = new Ti(), a = new Ti()) {
		this.planes = [
			e,
			t,
			n,
			r,
			i,
			a
		];
	}
	set(e, t, n, r, i, a) {
		let o = this.planes;
		return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
	}
	copy(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
		return this;
	}
	setFromProjectionMatrix(e, t = Et, n = !1) {
		let r = this.planes, i = e.elements, a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = i[8], m = i[9], h = i[10], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[15];
		if (r[0].setComponents(c - a, f - l, g - p, b - _).normalize(), r[1].setComponents(c + a, f + l, g + p, b + _).normalize(), r[2].setComponents(c + o, f + u, g + m, b + v).normalize(), r[3].setComponents(c - o, f - u, g - m, b - v).normalize(), n) r[4].setComponents(s, d, h, y).normalize(), r[5].setComponents(c - s, f - d, g - h, b - y).normalize();
		else if (r[4].setComponents(c - s, f - d, g - h, b - y).normalize(), t === 2e3) r[5].setComponents(c + s, f + d, g + h, b + y).normalize();
		else if (t === 2001) r[5].setComponents(s, d, h, y).normalize();
		else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
		return this;
	}
	intersectsObject(e) {
		if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), _a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
		else {
			let t = e.geometry;
			t.boundingSphere === null && t.computeBoundingSphere(), _a.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
		}
		return this.intersectsSphere(_a);
	}
	intersectsSprite(e) {
		return _a.center.set(0, 0, 0), _a.radius = .7071067811865476 + va.distanceTo(e.center), _a.applyMatrix4(e.matrixWorld), this.intersectsSphere(_a);
	}
	intersectsSphere(e) {
		let t = this.planes, n = e.center, r = -e.radius;
		for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
		return !0;
	}
	intersectsBox(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) {
			let r = t[n];
			if (ya.x = r.normal.x > 0 ? e.max.x : e.min.x, ya.y = r.normal.y > 0 ? e.max.y : e.min.y, ya.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(ya) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, xa = /*@__PURE__*/ new Pn(), Sa = class e {
	constructor() {
		this.coordinateSystem = Et, this._frustums = [], this._count = 0;
	}
	setFromArrayCamera(e) {
		let t = e.cameras, n = this._frustums;
		for (let e = 0; e < t.length; e++) {
			let r = t[e];
			xa.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[e] === void 0 && (n[e] = new ba()), n[e].setFromProjectionMatrix(xa, r.coordinateSystem, r.reversedDepth);
		}
		return this._count = t.length, this;
	}
	getFrustum(e) {
		return this._frustums[e];
	}
	intersectsObject(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return !0;
		return !1;
	}
	intersectsSprite(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return !0;
		return !1;
	}
	intersectsSphere(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return !0;
		return !1;
	}
	intersectsBox(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return !0;
		return !1;
	}
	containsPoint(e) {
		let t = this._frustums;
		for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return !0;
		return !1;
	}
	copy(e) {
		this.coordinateSystem = e.coordinateSystem;
		let t = this._frustums, n = e._frustums;
		for (let r = 0; r < e._count; r++) t[r] === void 0 && (t[r] = new ba()), t[r].copy(n[r]);
		return this._count = e._count, this;
	}
	clone() {
		return new e().copy(this);
	}
}, Ca = class extends Di {
	constructor(e) {
		super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new J(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
	}
}, wa = /*@__PURE__*/ new G(), Ta = /*@__PURE__*/ new G(), Ea = /*@__PURE__*/ new Pn(), Da = /*@__PURE__*/ new Ji(), Oa = /*@__PURE__*/ new si(), ka = /*@__PURE__*/ new G(), Aa = /*@__PURE__*/ new G(), ja = class extends lr {
	constructor(e = new _i(), t = new Ca()) {
		super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.index === null) {
			let t = e.attributes.position, n = [0];
			for (let e = 1, r = t.count; e < r; e++) wa.fromBufferAttribute(t, e - 1), Ta.fromBufferAttribute(t, e), n[e] = n[e - 1], n[e] += wa.distanceTo(Ta);
			e.setAttribute("lineDistance", new ri(n, 1));
		} else V("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		return this;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Line.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), Oa.copy(n.boundingSphere), Oa.applyMatrix4(r), Oa.radius += i, e.ray.intersectsSphere(Oa) === !1) return;
		Ea.copy(r).invert(), Da.copy(e.ray).applyMatrix4(Ea);
		let o = i / r.getMaxScaleOnAxis(), s = o * o, c = this.isLineSegments ? 2 : 1, l = n.index, u = n.attributes.position;
		if (l !== null) {
			let n = Math.max(0, a.start), r = Math.min(l.count, a.start + a.count);
			for (let i = n, a = r - 1; i < a; i += c) {
				let n = l.getX(i), r = l.getX(i + 1), a = Ma(this, e, Da, s, n, r, i);
				a && t.push(a);
			}
			if (this.isLineLoop) {
				let i = l.getX(r - 1), a = l.getX(n), o = Ma(this, e, Da, s, i, a, r - 1);
				o && t.push(o);
			}
		} else {
			let n = Math.max(0, a.start), r = Math.min(u.count, a.start + a.count);
			for (let i = n, a = r - 1; i < a; i += c) {
				let n = Ma(this, e, Da, s, i, i + 1, i);
				n && t.push(n);
			}
			if (this.isLineLoop) {
				let i = Ma(this, e, Da, s, r - 1, n, r - 1);
				i && t.push(i);
			}
		}
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
};
function Ma(e, t, n, r, i, a, o) {
	let s = e.geometry.attributes.position;
	if (wa.fromBufferAttribute(s, i), Ta.fromBufferAttribute(s, a), n.distanceSqToSegment(wa, Ta, ka, Aa) > r) return;
	ka.applyMatrix4(e.matrixWorld);
	let c = t.ray.origin.distanceTo(ka);
	if (!(c < t.near || c > t.far)) return {
		distance: c,
		point: Aa.clone().applyMatrix4(e.matrixWorld),
		index: o,
		face: null,
		faceIndex: null,
		barycoord: null,
		object: e
	};
}
var Na = /*@__PURE__*/ new G(), Pa = /*@__PURE__*/ new G(), Fa = class extends ja {
	constructor(e, t) {
		super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.index === null) {
			let t = e.attributes.position, n = [];
			for (let e = 0, r = t.count; e < r; e += 2) Na.fromBufferAttribute(t, e), Pa.fromBufferAttribute(t, e + 1), n[e] = e === 0 ? 0 : n[e - 1], n[e + 1] = n[e] + Na.distanceTo(Pa);
			e.setAttribute("lineDistance", new ri(n, 1));
		} else V("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		return this;
	}
}, Ia = class extends Di {
	constructor(e) {
		super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new J(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
	}
}, La = /*@__PURE__*/ new Pn(), Ra = /*@__PURE__*/ new Ji(), za = /*@__PURE__*/ new si(), Ba = /*@__PURE__*/ new G(), Va = class extends lr {
	constructor(e = new _i(), t = new Ia()) {
		super(), this.isPoints = !0, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
	}
	copy(e, t) {
		return super.copy(e, t), this.morphTargetInfluences = e.morphTargetInfluences === void 0 ? void 0 : e.morphTargetInfluences.slice(), this.morphTargetDictionary = e.morphTargetDictionary === void 0 ? void 0 : Object.assign({}, e.morphTargetDictionary), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
	}
	intersectsFrustum(e) {
		return e.intersectsObject(this);
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Points.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), za.copy(n.boundingSphere), za.applyMatrix4(r), za.radius += i, e.ray.intersectsSphere(za) === !1) return;
		La.copy(r).invert(), Ra.copy(e.ray).applyMatrix4(La);
		let o = i / r.getMaxScaleOnAxis(), s = o * o, c = n.index, l = n.attributes.position;
		if (c !== null) {
			let n = Math.max(0, a.start), i = Math.min(c.count, a.start + a.count);
			for (let a = n, o = i; a < o; a++) {
				let n = c.getX(a);
				Ba.fromBufferAttribute(l, n), Ha(Ba, n, s, r, e, t, this);
			}
		} else {
			let n = Math.max(0, a.start), i = Math.min(l.count, a.start + a.count);
			for (let a = n, o = i; a < o; a++) Ba.fromBufferAttribute(l, a), Ha(Ba, a, s, r, e, t, this);
		}
	}
	updateMorphTargets() {
		let e = this.geometry.morphAttributes, t = Object.keys(e);
		if (t.length > 0) {
			let n = e[t[0]];
			if (n !== void 0) {
				this.morphTargetInfluences = [], this.morphTargetDictionary = {};
				for (let e = 0, t = n.length; e < t; e++) {
					let t = n[e].name || String(e);
					this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
				}
			}
		}
	}
};
function Ha(e, t, n, r, i, a, o) {
	let s = Ra.distanceSqToPoint(e);
	if (s < n) {
		let n = new G();
		Ra.closestPointToPoint(e, n), n.applyMatrix4(r);
		let c = i.ray.origin.distanceTo(n);
		if (c < i.near || c > i.far) return;
		a.push({
			distance: c,
			distanceToRay: Math.sqrt(s),
			point: n,
			index: t,
			face: null,
			faceIndex: null,
			barycoord: null,
			object: o
		});
	}
}
var Ua = class extends On {
	constructor(e = [], t, n, r, i, a, o, s, c, l, u, d) {
		super(null, a, o, s, c, l, r, i, u, d), this.isCompressedTexture = !0, this.image = {
			width: t,
			height: n
		}, this.mipmaps = e, this.flipY = !1, this.generateMipmaps = !1;
	}
}, Wa = class extends On {
	constructor(e = [], t = 301, n, r, i, a, o, s, c, l) {
		super(e, t, n, r, i, a, o, s, c, l), this.isCubeTexture = !0, this.flipY = !1;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
}, Ga = class extends On {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(e, t, n, r, i, a, o, s, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
	}
}, Ka = class extends On {
	constructor(e, t, n = ge, r, i, a, o = I, s = I, c, l = De, u = 1) {
		if (l !== 1026 && l !== 1027) throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
		super({
			width: e,
			height: t,
			depth: u
		}, r, i, a, o, s, l, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
	}
	copy(e) {
		return super.copy(e), this.source = new wn(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.compareFunction = this.compareFunction, t;
	}
}, qa = class extends Ka {
	constructor(e, t = ge, n = 301, r, i, a = I, o = I, s, c = De) {
		let l = {
			width: e,
			height: e,
			depth: 1
		}, u = [
			l,
			l,
			l,
			l,
			l,
			l
		];
		super(e, e, t, n, r, i, a, o, s, c), this.image = u, this.isCubeDepthTexture = !0, this.isCubeTexture = !0;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
}, Ja = class extends On {
	constructor(e = null) {
		super(), this.sourceTexture = e, this.isExternalTexture = !0;
	}
	copy(e) {
		return super.copy(e), this.sourceTexture = e.sourceTexture, this;
	}
}, Ya = class e extends _i {
	constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
		super(), this.type = "BoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			widthSegments: r,
			heightSegments: i,
			depthSegments: a
		};
		let o = this;
		r = Math.floor(r), i = Math.floor(i), a = Math.floor(a);
		let s = [], c = [], l = [], u = [], d = 0, f = 0;
		p("z", "y", "x", -1, -1, n, t, e, a, i, 0), p("z", "y", "x", 1, -1, n, t, -e, a, i, 1), p("x", "z", "y", 1, 1, e, n, t, r, a, 2), p("x", "z", "y", 1, -1, e, n, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, n, r, i, 4), p("x", "y", "z", -1, -1, e, t, -n, r, i, 5), this.setIndex(s), this.setAttribute("position", new ri(c, 3)), this.setAttribute("normal", new ri(l, 3)), this.setAttribute("uv", new ri(u, 2));
		function p(e, t, n, r, i, a, p, m, h, g, _) {
			let v = a / h, y = p / g, b = a / 2, x = p / 2, S = m / 2, C = h + 1, w = g + 1, T = 0, E = 0, D = new G();
			for (let a = 0; a < w; a++) {
				let o = a * y - x;
				for (let s = 0; s < C; s++) D[e] = (s * v - b) * r, D[t] = o * i, D[n] = S, c.push(D.x, D.y, D.z), D[e] = 0, D[t] = 0, D[n] = m > 0 ? 1 : -1, l.push(D.x, D.y, D.z), u.push(s / h), u.push(1 - a / g), T += 1;
			}
			for (let e = 0; e < g; e++) for (let t = 0; t < h; t++) {
				let n = d + t + C * e, r = d + t + C * (e + 1), i = d + (t + 1) + C * (e + 1), a = d + (t + 1) + C * e;
				s.push(n, r, a), s.push(r, i, a), E += 6;
			}
			o.addGroup(f, E, _), f += E, d += T;
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
	}
}, Xa = class e extends _i {
	constructor(e = 1, t = 1, n = 1, r = 32, i = 1, a = !1, o = 0, s = Math.PI * 2) {
		super(), this.type = "CylinderGeometry", this.parameters = {
			radiusTop: e,
			radiusBottom: t,
			height: n,
			radialSegments: r,
			heightSegments: i,
			openEnded: a,
			thetaStart: o,
			thetaLength: s
		};
		let c = this;
		r = Math.floor(r), i = Math.floor(i);
		let l = [], u = [], d = [], f = [], p = 0, m = [], h = n / 2, g = 0;
		_(), a === !1 && (e > 0 && v(!0), t > 0 && v(!1)), this.setIndex(l), this.setAttribute("position", new ri(u, 3)), this.setAttribute("normal", new ri(d, 3)), this.setAttribute("uv", new ri(f, 2));
		function _() {
			let a = new G(), _ = new G(), v = 0, y = (t - e) / n;
			for (let c = 0; c <= i; c++) {
				let l = [], g = c / i, v = g * (t - e) + e;
				for (let e = 0; e <= r; e++) {
					let t = e / r, i = t * s + o, c = Math.sin(i), m = Math.cos(i);
					_.x = v * c, _.y = -g * n + h, _.z = v * m, u.push(_.x, _.y, _.z), a.set(c, y, m).normalize(), d.push(a.x, a.y, a.z), f.push(t, 1 - g), l.push(p++);
				}
				m.push(l);
			}
			for (let n = 0; n < r; n++) for (let r = 0; r < i; r++) {
				let a = m[r][n], o = m[r + 1][n], s = m[r + 1][n + 1], c = m[r][n + 1];
				(e > 0 || r !== 0) && (l.push(a, o, c), v += 3), (t > 0 || r !== i - 1) && (l.push(o, s, c), v += 3);
			}
			c.addGroup(g, v, 0), g += v;
		}
		function v(n) {
			let i = p, a = new W(), m = new G(), _ = 0, v = n === !0 ? e : t, y = n === !0 ? 1 : -1;
			for (let e = 1; e <= r; e++) u.push(0, h * y, 0), d.push(0, y, 0), f.push(.5, .5), p++;
			let b = p;
			for (let e = 0; e <= r; e++) {
				let t = e / r * s + o, n = Math.cos(t), i = Math.sin(t);
				m.x = v * i, m.y = h * y, m.z = v * n, u.push(m.x, m.y, m.z), d.push(0, y, 0), a.x = n * .5 + .5, a.y = i * .5 * y + .5, f.push(a.x, a.y), p++;
			}
			for (let e = 0; e < r; e++) {
				let t = i + e, r = b + e;
				n === !0 ? l.push(r, r + 1, t) : l.push(r + 1, r, t), _ += 3;
			}
			c.addGroup(g, _, n === !0 ? 1 : 2), g += _;
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
	}
}, Za = class e extends Xa {
	constructor(e = 1, t = 1, n = 32, r = 1, i = !1, a = 0, o = Math.PI * 2) {
		super(0, e, t, n, r, i, a, o), this.type = "ConeGeometry", this.parameters = {
			radius: e,
			height: t,
			radialSegments: n,
			heightSegments: r,
			openEnded: i,
			thetaStart: a,
			thetaLength: o
		};
	}
	static fromJSON(t) {
		return new e(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
	}
}, Qa = /*@__PURE__*/ new G(), $a = /*@__PURE__*/ new G(), eo = /*@__PURE__*/ new G(), to = /*@__PURE__*/ new Pr(), no = class extends _i {
	constructor(e = null, t = 1) {
		if (super(), this.type = "EdgesGeometry", this.parameters = {
			geometry: e,
			thresholdAngle: t
		}, e !== null) {
			let n = 1e4, r = Math.cos(Bt * t), i = e.getIndex(), a = e.getAttribute("position"), o = i ? i.count : a.count, s = [
				0,
				0,
				0
			], c = [
				"a",
				"b",
				"c"
			], l = [
				,
				,
				,
			], u = /* @__PURE__ */ new Map(), d = [];
			for (let e = 0; e < o; e += 3) {
				i ? (s[0] = i.getX(e), s[1] = i.getX(e + 1), s[2] = i.getX(e + 2)) : (s[0] = e, s[1] = e + 1, s[2] = e + 2);
				let { a: t, b: o, c: f } = to;
				if (t.fromBufferAttribute(a, s[0]), o.fromBufferAttribute(a, s[1]), f.fromBufferAttribute(a, s[2]), to.getNormal(eo), l[0] = `${Math.round(t.x * n)},${Math.round(t.y * n)},${Math.round(t.z * n)}`, l[1] = `${Math.round(o.x * n)},${Math.round(o.y * n)},${Math.round(o.z * n)}`, l[2] = `${Math.round(f.x * n)},${Math.round(f.y * n)},${Math.round(f.z * n)}`, l[0] !== l[1] && l[1] !== l[2] && l[2] !== l[0]) for (let e = 0; e < 3; e++) {
					let t = (e + 1) % 3, n = l[e], i = l[t], a = to[c[e]], o = to[c[t]], f = `${n}_${i}`, p = `${i}_${n}`, m = u.get(p);
					m ? (eo.dot(m.normal) <= r && (d.push(a.x, a.y, a.z), d.push(o.x, o.y, o.z)), u.set(p, null)) : u.has(f) || u.set(f, {
						index0: s[e],
						index1: s[t],
						normal: eo.clone()
					});
				}
			}
			for (let e of u.values()) if (e) {
				let { index0: t, index1: n } = e;
				Qa.fromBufferAttribute(a, t), $a.fromBufferAttribute(a, n), d.push(Qa.x, Qa.y, Qa.z), d.push($a.x, $a.y, $a.z);
			}
			this.setAttribute("position", new ri(d, 3));
		}
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
};
function ro(e, t, n = 2) {
	let r = t && t.length, i = r ? t[0] * n : e.length, a = io(e, 0, i, n, !0), o = [];
	if (!a || a.next === a.prev) return o;
	let s, c, l;
	if (r && (a = fo(e, t, a, n)), e.length > 80 * n) {
		s = e[0], c = e[1];
		let t = s, r = c;
		for (let a = n; a < i; a += n) {
			let n = e[a], i = e[a + 1];
			n < s && (s = n), i < c && (c = i), n > t && (t = n), i > r && (r = i);
		}
		l = Math.max(t - s, r - c), l = l === 0 ? 0 : 32767 / l;
	}
	return oo(a, o, n, s, c, l, 0), o;
}
function io(e, t, n, r, i) {
	let a;
	if (i === Io(e, t, n, r) > 0) for (let i = t; i < n; i += r) a = No(i / r | 0, e[i], e[i + 1], a);
	else for (let i = n - r; i >= t; i -= r) a = No(i / r | 0, e[i], e[i + 1], a);
	return a && To(a, a.next) && (Po(a), a = a.next), a;
}
function ao(e, t) {
	if (!e) return e;
	t ||= e;
	let n = e, r;
	do
		if (r = !1, !n.steiner && (To(n, n.next) || wo(n.prev, n, n.next) === 0)) {
			if (Po(n), n = t = n.prev, n === n.next) break;
			r = !0;
		} else n = n.next;
	while (r || n !== t);
	return t;
}
function oo(e, t, n, r, i, a, o) {
	if (!e) return;
	!o && a && _o(e, r, i, a);
	let s = e;
	for (; e.prev !== e.next;) {
		let c = e.prev, l = e.next;
		if (a ? co(e, r, i, a) : so(e)) t.push(c.i, e.i, l.i), Po(e), e = l.next, s = l.next;
		else if (e = l, e === s) {
			o ? o === 1 ? (e = lo(ao(e), t), oo(e, t, n, r, i, a, 2)) : o === 2 && uo(e, t, n, r, i, a) : oo(ao(e), t, n, r, i, a, 1);
			break;
		}
	}
}
function so(e) {
	let t = e.prev, n = e, r = e.next;
	if (wo(t, n, r) >= 0) return !1;
	let i = t.x, a = n.x, o = r.x, s = t.y, c = n.y, l = r.y, u = Math.min(i, a, o), d = Math.min(s, c, l), f = Math.max(i, a, o), p = Math.max(s, c, l), m = r.next;
	for (; m !== t;) {
		if (m.x >= u && m.x <= f && m.y >= d && m.y <= p && So(i, s, a, c, o, l, m.x, m.y) && wo(m.prev, m, m.next) >= 0) return !1;
		m = m.next;
	}
	return !0;
}
function co(e, t, n, r) {
	let i = e.prev, a = e, o = e.next;
	if (wo(i, a, o) >= 0) return !1;
	let s = i.x, c = a.x, l = o.x, u = i.y, d = a.y, f = o.y, p = Math.min(s, c, l), m = Math.min(u, d, f), h = Math.max(s, c, l), g = Math.max(u, d, f), _ = yo(p, m, t, n, r), v = yo(h, g, t, n, r), y = e.prevZ, b = e.nextZ;
	for (; y && y.z >= _ && b && b.z <= v;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && So(s, u, c, d, l, f, y.x, y.y) && wo(y.prev, y, y.next) >= 0 || (y = y.prevZ, b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && So(s, u, c, d, l, f, b.x, b.y) && wo(b.prev, b, b.next) >= 0)) return !1;
		b = b.nextZ;
	}
	for (; y && y.z >= _;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && So(s, u, c, d, l, f, y.x, y.y) && wo(y.prev, y, y.next) >= 0) return !1;
		y = y.prevZ;
	}
	for (; b && b.z <= v;) {
		if (b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && So(s, u, c, d, l, f, b.x, b.y) && wo(b.prev, b, b.next) >= 0) return !1;
		b = b.nextZ;
	}
	return !0;
}
function lo(e, t) {
	let n = e;
	do {
		let r = n.prev, i = n.next.next;
		!To(r, i) && Eo(r, n, n.next, i) && Ao(r, i) && Ao(i, r) && (t.push(r.i, n.i, i.i), Po(n), Po(n.next), n = e = i), n = n.next;
	} while (n !== e);
	return ao(n);
}
function uo(e, t, n, r, i, a) {
	let o = e;
	do {
		let e = o.next.next;
		for (; e !== o.prev;) {
			if (o.i !== e.i && Co(o, e)) {
				let s = Mo(o, e);
				o = ao(o, o.next), s = ao(s, s.next), oo(o, t, n, r, i, a, 0), oo(s, t, n, r, i, a, 0);
				return;
			}
			e = e.next;
		}
		o = o.next;
	} while (o !== e);
}
function fo(e, t, n, r) {
	let i = [];
	for (let n = 0, a = t.length; n < a; n++) {
		let o = io(e, t[n] * r, n < a - 1 ? t[n + 1] * r : e.length, r, !1);
		o === o.next && (o.steiner = !0), i.push(bo(o));
	}
	i.sort(po);
	for (let e = 0; e < i.length; e++) n = mo(i[e], n);
	return n;
}
function po(e, t) {
	let n = e.x - t.x;
	return n === 0 && (n = e.y - t.y, n === 0 && (n = (e.next.y - e.y) / (e.next.x - e.x) - (t.next.y - t.y) / (t.next.x - t.x))), n;
}
function mo(e, t) {
	let n = ho(e, t);
	if (!n) return t;
	let r = Mo(n, e);
	return ao(r, r.next), ao(n, n.next);
}
function ho(e, t) {
	let n = t, r = e.x, i = e.y, a = -Infinity, o;
	if (To(e, n)) return n;
	do {
		if (To(e, n.next)) return n.next;
		if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
			let e = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
			if (e <= r && e > a && (a = e, o = n.x < n.next.x ? n : n.next, e === r)) return o;
		}
		n = n.next;
	} while (n !== t);
	if (!o) return null;
	let s = o, c = o.x, l = o.y, u = Infinity;
	n = o;
	do {
		if (r >= n.x && n.x >= c && r !== n.x && xo(i < l ? r : a, i, c, l, i < l ? a : r, i, n.x, n.y)) {
			let t = Math.abs(i - n.y) / (r - n.x);
			Ao(n, e) && (t < u || t === u && (n.x > o.x || n.x === o.x && go(o, n))) && (o = n, u = t);
		}
		n = n.next;
	} while (n !== s);
	return o;
}
function go(e, t) {
	return wo(e.prev, e, t.prev) < 0 && wo(t.next, e, e.next) < 0;
}
function _o(e, t, n, r) {
	let i = e;
	do
		i.z === 0 && (i.z = yo(i.x, i.y, t, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
	while (i !== e);
	i.prevZ.nextZ = null, i.prevZ = null, vo(i);
}
function vo(e) {
	let t, n = 1;
	do {
		let r = e, i;
		e = null;
		let a = null;
		for (t = 0; r;) {
			t++;
			let o = r, s = 0;
			for (let e = 0; e < n && (s++, o = o.nextZ, o); e++);
			let c = n;
			for (; s > 0 || c > 0 && o;) s !== 0 && (c === 0 || !o || r.z <= o.z) ? (i = r, r = r.nextZ, s--) : (i = o, o = o.nextZ, c--), a ? a.nextZ = i : e = i, i.prevZ = a, a = i;
			r = o;
		}
		a.nextZ = null, n *= 2;
	} while (t > 1);
	return e;
}
function yo(e, t, n, r, i) {
	return e = (e - n) * i | 0, t = (t - r) * i | 0, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, e | t << 1;
}
function bo(e) {
	let t = e, n = e;
	do
		(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
	while (t !== e);
	return n;
}
function xo(e, t, n, r, i, a, o, s) {
	return (i - o) * (t - s) >= (e - o) * (a - s) && (e - o) * (r - s) >= (n - o) * (t - s) && (n - o) * (a - s) >= (i - o) * (r - s);
}
function So(e, t, n, r, i, a, o, s) {
	return (e !== o || t !== s) && xo(e, t, n, r, i, a, o, s);
}
function Co(e, t) {
	return e.next.i !== t.i && e.prev.i !== t.i && !ko(e, t) && (Ao(e, t) && Ao(t, e) && jo(e, t) && (wo(e.prev, e, t.prev) || wo(e, t.prev, t)) || To(e, t) && wo(e.prev, e, e.next) > 0 && wo(t.prev, t, t.next) > 0);
}
function wo(e, t, n) {
	return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function To(e, t) {
	return e.x === t.x && e.y === t.y;
}
function Eo(e, t, n, r) {
	let i = Oo(wo(e, t, n)), a = Oo(wo(e, t, r)), o = Oo(wo(n, r, e)), s = Oo(wo(n, r, t));
	return !!(i !== a && o !== s || i === 0 && Do(e, n, t) || a === 0 && Do(e, r, t) || o === 0 && Do(n, e, r) || s === 0 && Do(n, t, r));
}
function Do(e, t, n) {
	return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function Oo(e) {
	return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function ko(e, t) {
	let n = e;
	do {
		if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && Eo(n, n.next, e, t)) return !0;
		n = n.next;
	} while (n !== e);
	return !1;
}
function Ao(e, t) {
	return wo(e.prev, e, e.next) < 0 ? wo(e, t, e.next) >= 0 && wo(e, e.prev, t) >= 0 : wo(e, t, e.prev) < 0 || wo(e, e.next, t) < 0;
}
function jo(e, t) {
	let n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
	do
		n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
	while (n !== e);
	return r;
}
function Mo(e, t) {
	let n = Fo(e.i, e.x, e.y), r = Fo(t.i, t.x, t.y), i = e.next, a = t.prev;
	return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
}
function No(e, t, n, r) {
	let i = Fo(e, t, n);
	return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
}
function Po(e) {
	e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
}
function Fo(e, t, n) {
	return {
		i: e,
		x: t,
		y: n,
		prev: null,
		next: null,
		z: 0,
		prevZ: null,
		nextZ: null,
		steiner: !1
	};
}
function Io(e, t, n, r) {
	let i = 0;
	for (let a = t, o = n - r; a < n; a += r) i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]), o = a;
	return i;
}
var Lo = class {
	static triangulate(e, t, n = 2) {
		return ro(e, t, n);
	}
}, Ro = class e {
	static area(e) {
		let t = e.length, n = 0;
		for (let r = t - 1, i = 0; i < t; r = i++) n += e[r].x * e[i].y - e[i].x * e[r].y;
		return n * .5;
	}
	static isClockWise(t) {
		return e.area(t) < 0;
	}
	static triangulateShape(e, t) {
		let n = [], r = [], i = [];
		zo(e), Bo(n, e);
		let a = e.length;
		t.forEach(zo);
		for (let e = 0; e < t.length; e++) r.push(a), a += t[e].length, Bo(n, t[e]);
		let o = Lo.triangulate(n, r);
		for (let e = 0; e < o.length; e += 3) i.push(o.slice(e, e + 3));
		return i;
	}
};
function zo(e) {
	let t = e.length;
	t > 2 && e[t - 1].equals(e[0]) && e.pop();
}
function Bo(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n].x), e.push(t[n].y);
}
var Vo = class e extends _i {
	constructor(e = 1, t = 1, n = 1, r = 1) {
		super(), this.type = "PlaneGeometry", this.parameters = {
			width: e,
			height: t,
			widthSegments: n,
			heightSegments: r
		};
		let i = e / 2, a = t / 2, o = Math.floor(n), s = Math.floor(r), c = o + 1, l = s + 1, u = e / o, d = t / s, f = [], p = [], m = [], h = [];
		for (let e = 0; e < l; e++) {
			let t = e * d - a;
			for (let n = 0; n < c; n++) {
				let r = n * u - i;
				p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
			}
		}
		for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
			let n = t + c * e, r = t + c * (e + 1), i = t + 1 + c * (e + 1), a = t + 1 + c * e;
			f.push(n, r, a), f.push(r, i, a);
		}
		this.setIndex(f), this.setAttribute("position", new ri(p, 3)), this.setAttribute("normal", new ri(m, 3)), this.setAttribute("uv", new ri(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.widthSegments, t.heightSegments);
	}
}, Ho = class e extends _i {
	constructor(e = 1, t = 32, n = 16, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
		super(), this.type = "SphereGeometry", this.parameters = {
			radius: e,
			widthSegments: t,
			heightSegments: n,
			phiStart: r,
			phiLength: i,
			thetaStart: a,
			thetaLength: o
		}, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
		let s = Math.min(a + o, Math.PI), c = 0, l = [], u = new G(), d = new G(), f = [], p = [], m = [], h = [];
		for (let f = 0; f <= n; f++) {
			let g = [], _ = f / n, v = a + _ * o, y = e * Math.cos(v), b = Math.sqrt(e * e - y * y), x = 0;
			f === 0 && a === 0 ? x = .5 / t : f === n && s === Math.PI && (x = -.5 / t);
			for (let e = 0; e <= t; e++) {
				let n = e / t, a = r + n * i;
				u.x = -b * Math.cos(a), u.y = y, u.z = b * Math.sin(a), p.push(u.x, u.y, u.z), d.copy(u).normalize(), m.push(d.x, d.y, d.z), h.push(n + x, 1 - _), g.push(c++);
			}
			l.push(g);
		}
		for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
			let t = l[e][r + 1], i = l[e][r], o = l[e + 1][r], c = l[e + 1][r + 1];
			(e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
		}
		this.setIndex(f), this.setAttribute("position", new ri(p, 3)), this.setAttribute("normal", new ri(m, 3)), this.setAttribute("uv", new ri(h, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
	}
}, Uo = class e extends _i {
	constructor(e = 1, t = .4, n = 12, r = 48, i = Math.PI * 2, a = 0, o = Math.PI * 2) {
		super(), this.type = "TorusGeometry", this.parameters = {
			radius: e,
			tube: t,
			radialSegments: n,
			tubularSegments: r,
			arc: i,
			thetaStart: a,
			thetaLength: o
		}, n = Math.floor(n), r = Math.floor(r);
		let s = [], c = [], l = [], u = [], d = new G(), f = new G(), p = new G();
		for (let s = 0; s <= n; s++) {
			let m = a + s / n * o;
			for (let a = 0; a <= r; a++) {
				let o = a / r * i;
				f.x = (e + t * Math.cos(m)) * Math.cos(o), f.y = (e + t * Math.cos(m)) * Math.sin(o), f.z = t * Math.sin(m), c.push(f.x, f.y, f.z), d.x = e * Math.cos(o), d.y = e * Math.sin(o), p.subVectors(f, d).normalize(), l.push(p.x, p.y, p.z), u.push(a / r), u.push(s / n);
			}
		}
		for (let e = 1; e <= n; e++) for (let t = 1; t <= r; t++) {
			let n = (r + 1) * e + t - 1, i = (r + 1) * (e - 1) + t - 1, a = (r + 1) * (e - 1) + t, o = (r + 1) * e + t;
			s.push(n, i, o), s.push(i, a, o);
		}
		this.setIndex(s), this.setAttribute("position", new ri(c, 3)), this.setAttribute("normal", new ri(l, 3)), this.setAttribute("uv", new ri(u, 2));
	}
	copy(e) {
		return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
	}
	static fromJSON(t) {
		return new e(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc, t.thetaStart, t.thetaLength);
	}
};
function Wo(e) {
	let t = {};
	for (let n in e) {
		t[n] = {};
		for (let r in e[n]) {
			let i = e[n][r];
			if (Ko(i)) i.isRenderTargetTexture ? (V("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[n][r] = null) : t[n][r] = i.clone();
			else if (Array.isArray(i)) {
				if (Ko(i[0])) {
					let e = [];
					for (let t = 0, n = i.length; t < n; t++) e[t] = i[t].clone();
					t[n][r] = e;
				} else t[n][r] = i.slice();
			} else t[n][r] = i;
		}
	}
	return t;
}
function Go(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = Wo(e[n]);
		for (let e in r) t[e] = r[e];
	}
	return t;
}
function Ko(e) {
	return e && (e.isColor || e.isMatrix3 || e.isMatrix4 || e.isVector2 || e.isVector3 || e.isVector4 || e.isTexture || e.isQuaternion);
}
function qo(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t.push(e[n].clone());
	return t;
}
function Jo(e) {
	let t = e.getRenderTarget();
	return t === null ? e.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : q.workingColorSpace;
}
var Yo = {
	clone: Wo,
	merge: Go
}, Xo = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", Zo = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", Qo = class extends Di {
	constructor(e) {
		super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Xo, this.fragmentShader = Zo, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
			clipCullDistance: !1,
			multiDraw: !1
		}, this.defaultAttributeValues = {
			color: [
				1,
				1,
				1
			],
			uv: [0, 0],
			uv1: [0, 0]
		}, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Wo(e.uniforms), this.uniformsGroups = qo(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.linewidth = e.linewidth, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		t.glslVersion = this.glslVersion, t.uniforms = {};
		for (let n in this.uniforms) {
			let r = this.uniforms[n].value;
			r && r.isTexture ? t.uniforms[n] = {
				type: "t",
				value: r.toJSON(e).uuid
			} : r && r.isColor ? t.uniforms[n] = {
				type: "c",
				value: r.getHex()
			} : r && r.isVector2 ? t.uniforms[n] = {
				type: "v2",
				value: r.toArray()
			} : r && r.isVector3 ? t.uniforms[n] = {
				type: "v3",
				value: r.toArray()
			} : r && r.isVector4 ? t.uniforms[n] = {
				type: "v4",
				value: r.toArray()
			} : r && r.isMatrix3 ? t.uniforms[n] = {
				type: "m3",
				value: r.toArray()
			} : r && r.isMatrix4 ? t.uniforms[n] = {
				type: "m4",
				value: r.toArray()
			} : t.uniforms[n] = { value: r };
		}
		Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
		let n = {};
		for (let e in this.extensions) this.extensions[e] === !0 && (n[e] = !0);
		return Object.keys(n).length > 0 && (t.extensions = n), t;
	}
	fromJSON(e, t) {
		if (super.fromJSON(e, t), e.uniforms !== void 0) for (let n in e.uniforms) {
			let r = e.uniforms[n];
			switch (this.uniforms[n] = {}, r.type) {
				case "t":
					this.uniforms[n].value = t[r.value] || null;
					break;
				case "c":
					this.uniforms[n].value = new J().setHex(r.value);
					break;
				case "v2":
					this.uniforms[n].value = new W().fromArray(r.value);
					break;
				case "v3":
					this.uniforms[n].value = new G().fromArray(r.value);
					break;
				case "v4":
					this.uniforms[n].value = new kn().fromArray(r.value);
					break;
				case "m3":
					this.uniforms[n].value = new K().fromArray(r.value);
					break;
				case "m4":
					this.uniforms[n].value = new Pn().fromArray(r.value);
					break;
				default: this.uniforms[n].value = r.value;
			}
		}
		if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let t in e.extensions) this.extensions[t] = e.extensions[t];
		return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
	}
}, $o = class extends Qo {
	constructor(e) {
		super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
	}
}, es = class extends Di {
	constructor(e) {
		super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new J(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new J(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new W(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
	}
}, ts = class extends Di {
	constructor(e) {
		super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new J(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new J(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new W(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Wn(), this.combine = 0, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
	}
}, ns = class extends Di {
	constructor(e) {
		super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = yt, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
	}
}, rs = class extends Di {
	constructor(e) {
		super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
	}
};
function is(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function as(e) {
	return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
var os = class {
	constructor(e, t, n, r) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r === void 0 ? new t.constructor(n) : r, this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		let t = this.parameterPositions, n = this._cachedIndex, r = t[n], i = t[n - 1];
		validate_interval: {
			seek: {
				let a;
				linear_scan: {
					forward_scan: if (!(e < r)) {
						for (let a = n + 2;;) {
							if (r === void 0) {
								if (e < i) break forward_scan;
								return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
							}
							if (n === a) break;
							if (i = r, r = t[++n], e < r) break seek;
						}
						a = t.length;
						break linear_scan;
					}
					if (!(e >= i)) {
						let o = t[1];
						e < o && (n = 2, i = o);
						for (let a = n - 2;;) {
							if (i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
							if (n === a) break;
							if (r = i, i = t[--n - 1], e >= i) break seek;
						}
						a = n, n = 0;
						break linear_scan;
					}
					break validate_interval;
				}
				for (; n < a;) {
					let r = n + a >>> 1;
					e < t[r] ? a = r : n = r + 1;
				}
				if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
				if (r === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
			}
			this._cachedIndex = n, this.intervalChanged_(n, i, r);
		}
		return this.interpolate_(n, i, e, r);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
		for (let e = 0; e !== r; ++e) t[e] = n[i + e];
		return t;
	}
	interpolate_() {
		throw Error("THREE.Interpolant: Call to abstract method.");
	}
	intervalChanged_() {}
}, ss = class extends os {
	constructor(e, t, n, r) {
		super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: gt,
			endingEnd: gt
		};
	}
	intervalChanged_(e, t, n) {
		let r = this.parameterPositions, i = e - 2, a = e + 1, o = r[i], s = r[a];
		if (o === void 0) switch (this.getSettings_().endingStart) {
			case _t:
				i = e, o = 2 * t - n;
				break;
			case vt:
				i = r.length - 2, o = t + r[i] - r[i + 1];
				break;
			default: i = e, o = n;
		}
		if (s === void 0) switch (this.getSettings_().endingEnd) {
			case _t:
				a = e, s = 2 * n - t;
				break;
			case vt:
				a = 1, s = n + r[1] - r[0];
				break;
			default: a = e - 1, s = t;
		}
		let c = (n - t) * .5, l = this.valueSize;
		this._weightPrev = c / (t - o), this._weightNext = c / (s - n), this._offsetPrev = i * l, this._offsetNext = a * l;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, h = m * p, g = -d * h + 2 * d * m - d * p, _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-.5 + d) * p + 1, v = (-1 - f) * h + (1.5 + f) * m + .5 * p, y = f * h - f * m;
		for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
		return i;
	}
}, cs = class extends os {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = (n - t) / (r - t), u = 1 - l;
		for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
		return i;
	}
}, ls = class extends os {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, us = class extends os {
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this.inTangents, u = this.outTangents;
		if (!l || !u) {
			let e = (n - t) / (r - t), l = 1 - e;
			for (let t = 0; t !== o; ++t) i[t] = a[c + t] * l + a[s + t] * e;
			return i;
		}
		let d = o * 2, f = e - 1;
		for (let p = 0; p !== o; ++p) {
			let o = a[c + p], m = a[s + p], h = f * d + p * 2, g = u[h], _ = u[h + 1], v = e * d + p * 2, y = l[v], b = l[v + 1], x = ps(n, t, g, y, r);
			i[p] = ds(x, o, _, b, m);
		}
		return i;
	}
};
function ds(e, t, n, r, i) {
	let a = 1 - e;
	return a * a * a * t + 3 * a * a * e * n + 3 * a * e * e * r + e * e * e * i;
}
function fs(e, t, n, r, i) {
	let a = 1 - e;
	return 3 * a * a * (n - t) + 6 * a * e * (r - n) + 3 * e * e * (i - r);
}
function ps(e, t, n, r, i) {
	let a = (e - t) / (i - t);
	for (let o = 0; o < 8; o++) {
		let o = ds(a, t, n, r, i) - e;
		if (Math.abs(o) < 1e-10) break;
		let s = fs(a, t, n, r, i);
		if (Math.abs(s) < 1e-10) break;
		a = Math.max(0, Math.min(1, a - o / s));
	}
	return a;
}
var ms = class {
	constructor(e, t, n, r) {
		if (e === void 0) throw Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = is(t, this.TimeBufferType), this.values = is(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
	}
	static toJSON(e) {
		let t = e.constructor, n;
		if (t.toJSON !== this.toJSON) n = t.toJSON(e);
		else {
			n = {
				name: e.name,
				times: is(e.times, Array),
				values: is(e.values, Array)
			};
			let t = e.getInterpolation();
			t !== e.DefaultInterpolation && (n.interpolation = t), as(e.settings) && (n.settings = {
				inTangents: is(e.settings.inTangents, Array),
				outTangents: is(e.settings.outTangents, Array)
			});
		}
		return n.type = e.ValueTypeName, n;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new ls(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new cs(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new ss(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodBezier(e) {
		let t = new us(this.times, this.values, this.getValueSize(), e);
		return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case ft:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case pt:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case mt:
				t = this.InterpolantFactoryMethodSmooth;
				break;
			case ht: t = this.InterpolantFactoryMethodBezier;
		}
		if (t === void 0) {
			let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw Error(t);
			}
			return V("KeyframeTrack:", t), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return ft;
			case this.InterpolantFactoryMethodLinear: return pt;
			case this.InterpolantFactoryMethodSmooth: return mt;
			case this.InterpolantFactoryMethodBezier: return ht;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
			as(this.settings) && (hs(this.settings.inTangents, e), hs(this.settings.outTangents, e));
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
			as(this.settings) && (gs(this.settings.inTangents, e), gs(this.settings.outTangents, e));
		}
		return this;
	}
	trim(e, t) {
		let n = this.times, r = n.length, i = 0, a = r - 1;
		for (; i !== r && n[i] < e;) ++i;
		for (; a !== -1 && n[a] > t;) --a;
		if (++a, i !== 0 || a !== r) {
			i >= a && (a = Math.max(a, 1), i = a - 1);
			let e = this.getValueSize();
			this.times = n.slice(i, a), this.values = this.values.slice(i * e, a * e);
		}
		return this;
	}
	validate() {
		let e = !0, t = this.getValueSize();
		t - Math.floor(t) !== 0 && (H("KeyframeTrack: Invalid value size in track.", this), e = !1);
		let n = this.times, r = this.values, i = n.length;
		i === 0 && (H("KeyframeTrack: Track is empty.", this), e = !1);
		let a = null;
		for (let t = 0; t !== i; t++) {
			let r = n[t];
			if (typeof r == "number" && isNaN(r)) {
				H("KeyframeTrack: Time is not a valid number.", this, t, r), e = !1;
				break;
			}
			if (a !== null && a > r) {
				H("KeyframeTrack: Out of order keys.", this, t, r, a), e = !1;
				break;
			}
			a = r;
		}
		if (r !== void 0 && Ot(r)) for (let t = 0, n = r.length; t !== n; ++t) {
			let n = r[t];
			if (isNaN(n)) {
				H("KeyframeTrack: Value is not a valid number.", this, t, n), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), r = this.getInterpolation() === mt, i = e.length - 1, a = 1;
		for (let o = 1; o < i; ++o) {
			let i = !1, s = e[o];
			if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
				if (r) i = !0;
				else {
					let e = o * n, r = e - n, a = e + n;
					for (let o = 0; o !== n; ++o) {
						let n = t[e + o];
						if (n !== t[r + o] || n !== t[a + o]) {
							i = !0;
							break;
						}
					}
				}
			}
			if (i) {
				if (o !== a) {
					e[a] = e[o];
					let r = o * n, i = a * n;
					for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
				}
				++a;
			}
		}
		if (i > 0) {
			e[a] = e[i];
			for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
			++a;
		}
		return a === e.length ? (this.times = e, this.values = t) : (this.times = e.slice(0, a), this.values = t.slice(0, a * n)), this;
	}
	clone() {
		let e = this.times.slice(), t = this.values.slice(), n = this.constructor, r = new n(this.name, e, t);
		return r.createInterpolant = this.createInterpolant, as(this.settings) && (r.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		}), r;
	}
};
function hs(e, t) {
	for (let n = 0, r = e.length; n !== r; n += 2) e[n] += t;
}
function gs(e, t) {
	for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
}
ms.prototype.ValueTypeName = "", ms.prototype.TimeBufferType = Float32Array, ms.prototype.ValueBufferType = Float32Array, ms.prototype.DefaultInterpolation = pt;
var _s = class extends ms {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
_s.prototype.ValueTypeName = "bool", _s.prototype.ValueBufferType = Array, _s.prototype.DefaultInterpolation = ft, _s.prototype.InterpolantFactoryMethodLinear = void 0, _s.prototype.InterpolantFactoryMethodSmooth = void 0;
var vs = class extends ms {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
vs.prototype.ValueTypeName = "color";
var ys = class extends ms {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
ys.prototype.ValueTypeName = "number";
var bs = class extends os {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = (n - t) / (r - t), c = e * o;
		for (let e = c + o; c !== e; c += 4) fn.slerpFlat(i, 0, a, c - o, a, c, s);
		return i;
	}
}, xs = class extends ms {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	InterpolantFactoryMethodLinear(e) {
		return new bs(this.times, this.values, this.getValueSize(), e);
	}
};
xs.prototype.ValueTypeName = "quaternion", xs.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ss = class extends ms {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
Ss.prototype.ValueTypeName = "string", Ss.prototype.ValueBufferType = Array, Ss.prototype.DefaultInterpolation = ft, Ss.prototype.InterpolantFactoryMethodLinear = void 0, Ss.prototype.InterpolantFactoryMethodSmooth = void 0;
var Cs = class extends ms {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Cs.prototype.ValueTypeName = "vector";
var ws = class extends lr {
	static registerNode(e) {
		this.prototype._lightNode = e;
	}
	constructor(e, t = 1) {
		super(), this.isLight = !0, this.type = "Light", this.color = new J(e), this.intensity = t;
	}
	copy(e, t) {
		return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
	}
}, Ts = /*@__PURE__*/ new Pn(), Es = /*@__PURE__*/ new G(), Ds = /*@__PURE__*/ new G(), Os = class {
	constructor(e) {
		this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.filterNode = null, this.shadowNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new W(512, 512), this.mapType = de, this.map = null, this.mapPass = null, this.matrix = new Pn(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new ba(), this._frameExtents = new W(1, 1), this._viewportCount = 1, this._viewports = [new kn(0, 0, 1, 1)];
	}
	getViewportCount() {
		return this._viewportCount;
	}
	getCamera() {
		return this.camera;
	}
	getFrustum() {
		return this._frustum;
	}
	updateMatrices(e) {
		let t = this.camera;
		Es.setFromMatrixPosition(e.matrixWorld), t.position.copy(Es), Ds.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Ds), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
	}
	_updateMatrix(e, t, n, r) {
		Ts.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(Ts, e.coordinateSystem, e.reversedDepth);
		let i = this._frameExtents, a = r ? r.z / i.x : 1, o = r ? r.w / i.y : 1, s = r ? r.x / i.x : 0, c = r ? r.y / i.y : 0;
		e.coordinateSystem === 2001 || e.reversedDepth ? t.set(.5 * a, 0, 0, .5 * a + s, 0, .5 * o, 0, .5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(.5 * a, 0, 0, .5 * a + s, 0, .5 * o, 0, .5 * o + c, 0, 0, .5, .5, 0, 0, 0, 1), t.multiply(Ts);
	}
	getViewport(e) {
		return this._viewports[e];
	}
	getFrameExtents() {
		return this._frameExtents;
	}
	dispose() {
		this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
	}
	copy(e) {
		return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this.filterNode = e.filterNode, this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		let e = {};
		return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.autoUpdate = this.autoUpdate, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
	}
}, ks = /*@__PURE__*/ new G(), As = /*@__PURE__*/ new fn(), js = /*@__PURE__*/ new G(), Ms = class extends lr {
	constructor() {
		super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new Pn(), this.projectionMatrix = new Pn(), this.projectionMatrixInverse = new Pn(), this.coordinateSystem = Et, this._reversedDepth = !1;
	}
	get reversedDepth() {
		return this._reversedDepth;
	}
	copy(e, t) {
		return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
	}
	getWorldDirection(e) {
		return super.getWorldDirection(e).negate();
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e), this.matrixWorld.decompose(ks, As, js), js.x === 1 && js.y === 1 && js.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(ks, As, js.set(1, 1, 1)).invert();
	}
	updateWorldMatrix(e, t, n = !1) {
		let r = super.updateWorldMatrix(e, t, n);
		return this.matrixWorld.decompose(ks, As, js), js.x === 1 && js.y === 1 && js.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(ks, As, js.set(1, 1, 1)).invert(), r;
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, Ns = /*@__PURE__*/ new G(), Ps = /*@__PURE__*/ new W(), Fs = /*@__PURE__*/ new W(), Is = class extends Ms {
	constructor(e = 50, t = 1, n = .1, r = 2e3) {
		super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
	}
	setFocalLength(e) {
		let t = .5 * this.getFilmHeight() / e;
		this.fov = Vt * 2 * Math.atan(t), this.updateProjectionMatrix();
	}
	getFocalLength() {
		let e = Math.tan(Bt * .5 * this.fov);
		return .5 * this.getFilmHeight() / e;
	}
	getEffectiveFOV() {
		return Vt * 2 * Math.atan(Math.tan(Bt * .5 * this.fov) / this.zoom);
	}
	getFilmWidth() {
		return this.filmGauge * Math.min(this.aspect, 1);
	}
	getFilmHeight() {
		return this.filmGauge / Math.max(this.aspect, 1);
	}
	getViewBounds(e, t, n) {
		Ns.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), t.set(Ns.x, Ns.y).multiplyScalar(-e / Ns.z), Ns.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(Ns.x, Ns.y).multiplyScalar(-e / Ns.z);
	}
	getViewSize(e, t) {
		return this.getViewBounds(e, Ps, Fs), t.subVectors(Fs, Ps);
	}
	setViewOffset(e, t, n, r, i, a) {
		this.aspect = e / t, this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = this.near, t = e * Math.tan(Bt * .5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, i = -.5 * r, a = this.view;
		if (this.view !== null && this.view.enabled) {
			let e = a.fullWidth, o = a.fullHeight;
			i += a.offsetX * r / e, t -= a.offsetY * n / o, r *= a.width / e, n *= a.height / o;
		}
		let o = this.filmOffset;
		o !== 0 && (i += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
	}
}, Ls = class extends Ms {
	constructor(e = -1, t = 1, n = 1, r = -1, i = .1, a = 2e3) {
		super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = i, this.far = a, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
	}
	setViewOffset(e, t, n, r, i, a) {
		this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, i = n - e, a = n + e, o = r + t, s = r - t;
		if (this.view !== null && this.view.enabled) {
			let e = (this.right - this.left) / this.view.fullWidth / this.zoom, t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
			i += e * this.view.offsetX, a = i + e * this.view.width, o -= t * this.view.offsetY, s = o - t * this.view.height;
		}
		this.projectionMatrix.makeOrthographic(i, a, o, s, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
	}
}, Rs = class extends Os {
	constructor() {
		super(new Ls(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0;
	}
}, zs = class extends ws {
	constructor(e, t) {
		super(e, t), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(lr.DEFAULT_UP), this.updateMatrix(), this.target = new lr(), this.shadow = new Rs();
	}
	dispose() {
		super.dispose(), this.shadow.dispose();
	}
	copy(e, t) {
		return super.copy(e, t), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
	}
}, Bs = class extends ws {
	constructor(e, t) {
		super(e, t), this.isAmbientLight = !0, this.type = "AmbientLight";
	}
}, Vs = -90, Hs = 1, Us = class extends lr {
	constructor(e, t, n) {
		super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
		let r = new Is(Vs, Hs, e, t);
		r.layers = this.layers, this.add(r);
		let i = new Is(Vs, Hs, e, t);
		i.layers = this.layers, this.add(i);
		let a = new Is(Vs, Hs, e, t);
		a.layers = this.layers, this.add(a);
		let o = new Is(Vs, Hs, e, t);
		o.layers = this.layers, this.add(o);
		let s = new Is(Vs, Hs, e, t);
		s.layers = this.layers, this.add(s);
		let c = new Is(Vs, Hs, e, t);
		c.layers = this.layers, this.add(c);
	}
	updateCoordinateSystem() {
		let e = this.coordinateSystem, t = this.children.concat(), [n, r, i, a, o, s] = t;
		for (let e of t) this.remove(e);
		if (e === 2e3) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), i.up.set(0, 0, -1), i.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), s.up.set(0, 1, 0), s.lookAt(0, 0, -1);
		else if (e === 2001) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), i.up.set(0, 0, 1), i.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), s.up.set(0, -1, 0), s.lookAt(0, 0, -1);
		else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
		for (let e of t) this.add(e), e.updateMatrixWorld();
	}
	update(e, t) {
		this.parent === null && this.updateMatrixWorld();
		let { renderTarget: n, activeMipmapLevel: r } = this;
		this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
		let [i, a, o, s, c, l] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), p = e.xr.enabled;
		e.xr.enabled = !1;
		let m = n.texture.mipmapsAutoUpdate;
		n.texture.mipmapsAutoUpdate = !1;
		let h = !1;
		h = e.isWebGLRenderer === !0 ? e.state.buffers.depth.getReversed() : e.reversedDepthBuffer, e.setRenderTarget(n, 0, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, i), e.setRenderTarget(n, 1, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, s), e.setRenderTarget(n, 4, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, c), n.texture.mipmapsAutoUpdate = m, e.setRenderTarget(n, 5, r), h && e.autoClear === !1 && e.clearDepth(), e.render(t, l), e.setRenderTarget(u, d, f), e.xr.enabled = p, n.texture.needsPMREMUpdate = !0;
	}
}, Ws = class extends Is {
	constructor(e = []) {
		super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1;
	}
}, Gs = "\\[\\]\\.:\\/", Ks = /* @__PURE__ */ RegExp("[\\[\\]\\.:\\/]", "g"), qs = "[^\\[\\]\\.:\\/]", Js = "[^" + Gs.replace("\\.", "") + "]", Ys = /*@__PURE__*/ "((?:WC+[\\/:])*)".replace("WC", qs), Xs = /*@__PURE__*/ "(WCOD+)?".replace("WCOD", Js), Zs = /*@__PURE__*/ "(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC", qs), Qs = /*@__PURE__*/ "\\.(WC+)(?:\\[(.+)\\])?".replace("WC", qs), $s = RegExp("^" + Ys + Xs + Zs + Qs + "$"), ec = [
	"material",
	"materials",
	"bones",
	"map"
], tc = [
	"__proto__",
	"constructor",
	"prototype"
], nc = class {
	constructor(e, t, n) {
		let r = n || rc.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, r);
	}
	getValue(e, t) {
		this.bind();
		let n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
		r !== void 0 && r.getValue(e, t);
	}
	setValue(e, t) {
		let n = this._bindings;
		for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
	}
	bind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
	}
	unbind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
	}
}, rc = class e {
	constructor(t, n, r) {
		this.path = n, this.parsedPath = r || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, n, r) {
		return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
	}
	static sanitizeNodeName(e) {
		return e.replace(/\s/g, "_").replace(Ks, "");
	}
	static parseTrackName(e) {
		let t = $s.exec(e);
		if (t === null) throw Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
		let n = {
			nodeName: t[2],
			objectName: t[3],
			objectIndex: t[4],
			propertyName: t[5],
			propertyIndex: t[6]
		}, r = n.nodeName && n.nodeName.lastIndexOf(".");
		if (r !== void 0 && r !== -1) {
			let e = n.nodeName.substring(r + 1);
			ec.indexOf(e) !== -1 && (n.nodeName = n.nodeName.substring(0, r), n.objectName = e);
		}
		if (n.propertyName === null || n.propertyName.length === 0) throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
		return n;
	}
	static findNode(e, t) {
		if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
		if (e.skeleton) {
			let n = e.skeleton.getBoneByName(t);
			if (n !== void 0) return n;
		}
		if (e.children) {
			let n = function(e) {
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					if (i.name === t || i.uuid === t) return i;
					let a = n(i.children);
					if (a) return a;
				}
				return null;
			}, r = n(e.children);
			if (r) return r;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(e, t) {
		e[t] = this.targetObject[this.propertyName];
	}
	_getValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
	}
	_getValue_arrayElement(e, t) {
		e[t] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(e, t) {
		this.resolvedProperty.toArray(e, t);
	}
	_setValue_direct(e, t) {
		this.targetObject[this.propertyName] = e[t];
	}
	_setValue_direct_setNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
	}
	_setValue_array_setNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t];
	}
	_setValue_arrayElement_setNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(e, t) {
		this.resolvedProperty.fromArray(e, t);
	}
	_setValue_fromArray_setNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(e, t) {
		this.bind(), this.getValue(e, t);
	}
	_setValue_unbound(e, t) {
		this.bind(), this.setValue(e, t);
	}
	bind() {
		let t = this.node, n = this.parsedPath, r = n.objectName, i = n.propertyName, a = n.propertyIndex;
		if (t || (t = e.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			V("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (tc.includes(r) || tc.includes(n.objectIndex) || tc.includes(i) || tc.includes(a)) {
			H("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
			return;
		}
		if (r) {
			let e = n.objectIndex;
			switch (r) {
				case "materials":
					if (!t.material) {
						H("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						H("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						H("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let n = 0; n < t.length; n++) if (t[n].name === e) {
						e = n;
						break;
					}
					break;
				case "map":
					if ("map" in t) {
						t = t.map;
						break;
					}
					if (!t.material) {
						H("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.map) {
						H("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					t = t.material.map;
					break;
				default:
					if (t[r] === void 0) {
						H("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[r];
			}
			if (e !== void 0) {
				if (t[e] === void 0) {
					H("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[e];
			}
		}
		let o = t[i];
		if (o === void 0) {
			let e = n.nodeName;
			H("PropertyBinding: Trying to update property for track: " + e + "." + i + " but it wasn't found.", t);
			return;
		}
		let s = this.Versioning.None;
		this.targetObject = t, t.isMaterial === !0 ? s = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate);
		let c = this.BindingType.Direct;
		if (a !== void 0) {
			if (i === "morphTargetInfluences") {
				if (!t.geometry) {
					H("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!t.geometry.morphAttributes) {
					H("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
			}
			if (o[a] === void 0) {
				H("PropertyBinding: Trying to update property index for track: " + this.path + " but it wasn't found.", t);
				return;
			}
			c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = a;
		} else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
		this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][s];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
rc.Composite = nc, rc.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
}, rc.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
}, rc.prototype.GetterByBindingType = [
	rc.prototype._getValue_direct,
	rc.prototype._getValue_array,
	rc.prototype._getValue_arrayElement,
	rc.prototype._getValue_toArray
], rc.prototype.SetterByBindingTypeAndVersioning = [
	[
		rc.prototype._setValue_direct,
		rc.prototype._setValue_direct_setNeedsUpdate,
		rc.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		rc.prototype._setValue_array,
		rc.prototype._setValue_array_setNeedsUpdate,
		rc.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		rc.prototype._setValue_arrayElement,
		rc.prototype._setValue_arrayElement_setNeedsUpdate,
		rc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		rc.prototype._setValue_fromArray,
		rc.prototype._setValue_fromArray_setNeedsUpdate,
		rc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
var ic = /*@__PURE__*/ new Pn(), ac = class {
	constructor(e, t, n = 0, r = Infinity) {
		this.ray = new Ji(e, t), this.near = n, this.far = r, this.camera = null, this.layers = new Gn(), this.params = {
			Mesh: {},
			Line: { threshold: 1 },
			LOD: {},
			Points: { threshold: 1 },
			Sprite: {}
		};
	}
	set(e, t) {
		this.ray.set(e, t);
	}
	setFromCamera(e, t) {
		t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, .5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, t.projectionMatrix.elements[14]).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : H("Raycaster: Unsupported camera type: " + t.type);
	}
	setFromXRController(e) {
		return ic.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(ic), this;
	}
	intersectObject(e, t = !0, n = []) {
		return sc(e, this, n, t), n.sort(oc), n;
	}
	intersectObjects(e, t = !0, n = []) {
		for (let r = 0, i = e.length; r < i; r++) sc(e[r], this, n, t);
		return n.sort(oc), n;
	}
};
function oc(e, t) {
	return e.distance - t.distance;
}
function sc(e, t, n, r) {
	let i = !0;
	if (e.layers.test(t.layers) && e.raycast(t, n) === !1 && (i = !1), i === !0 && r === !0) {
		let r = e.children;
		for (let e = 0, i = r.length; e < i; e++) sc(r[e], t, n, !0);
	}
}
var cc = class {
	constructor(e = 1, t = 0, n = 0) {
		this.radius = e, this.phi = t, this.theta = n;
	}
	set(e, t, n) {
		return this.radius = e, this.phi = t, this.theta = n, this;
	}
	copy(e) {
		return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
	}
	makeSafe() {
		let e = 1e-6;
		return this.phi = U(this.phi, e, Math.PI - e), this;
	}
	setFromVector3(e) {
		return this.setFromCartesianCoords(e.x, e.y, e.z);
	}
	setFromCartesianCoords(e, t, n) {
		return this.radius = Math.sqrt(e * e + t * t + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, n), this.phi = Math.acos(U(t / this.radius, -1, 1))), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
(class {
	static {
		this.prototype.isMatrix2 = !0;
	}
	constructor(e, t, n, r) {
		this.elements = [
			1,
			0,
			0,
			1
		], e !== void 0 && this.set(e, t, n, r);
	}
	identity() {
		return this.set(1, 0, 0, 1), this;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
		return this;
	}
	set(e, t, n, r) {
		let i = this.elements;
		return i[0] = e, i[2] = t, i[1] = n, i[3] = r, this;
	}
});
var lc = class extends Lt {
	constructor(e, t = null) {
		super(), this.object = e, this.domElement = t, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = {
			LEFT: null,
			MIDDLE: null,
			RIGHT: null
		}, this.touches = {
			ONE: null,
			TWO: null
		};
	}
	connect(e) {
		this.domElement !== null && this.disconnect(), this.domElement = e;
	}
	disconnect() {}
	dispose() {}
	update() {}
};
function uc(e, t, n, r) {
	let i = dc(r);
	switch (n) {
		case we: return e * t;
		case ke: return e * t / i.components * i.byteLength;
		case Ae: return e * t / i.components * i.byteLength;
		case L: return e * t * 2 / i.components * i.byteLength;
		case je: return e * t * 2 / i.components * i.byteLength;
		case Te: return e * t * 3 / i.components * i.byteLength;
		case Ee: return e * t * 4 / i.components * i.byteLength;
		case Me: return e * t * 4 / i.components * i.byteLength;
		case Ne:
		case Pe: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case Fe:
		case R: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case z:
		case Le: return Math.max(e, 16) * Math.max(t, 8) / 4;
		case Ie:
		case B: return Math.max(e, 8) * Math.max(t, 8) / 2;
		case Re:
		case ze:
		case Ve:
		case He: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case Be:
		case Ue:
		case We: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Ge: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Ke: return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
		case qe: return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
		case Je: return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
		case Ye: return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
		case Xe: return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
		case Ze: return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
		case Qe: return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
		case $e: return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
		case et: return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
		case tt: return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
		case nt: return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
		case rt: return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
		case it: return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
		case at:
		case ot:
		case st: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
		case ct:
		case lt: return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
		case ut:
		case dt: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
	}
	throw Error(`Unable to determine texture byte length for ${n} format.`);
}
function dc(e) {
	switch (e) {
		case de:
		case fe: return {
			byteLength: 1,
			components: 1
		};
		case me:
		case pe:
		case ve: return {
			byteLength: 2,
			components: 1
		};
		case ye:
		case be: return {
			byteLength: 2,
			components: 4
		};
		case ge:
		case he:
		case _e: return {
			byteLength: 4,
			components: 1
		};
		case Se:
		case Ce: return {
			byteLength: 4,
			components: 3
		};
	}
	throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } })), typeof window < "u" && (window.__THREE__ ? V("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "188");
// node_modules/three/build/three.module.js
function fc() {
	let e = null, t = !1, n = null, r = null;
	function i(t, a) {
		r = e.requestAnimationFrame(i), n(t, a);
	}
	return {
		start: function() {
			t !== !0 && n !== null && e !== null && (r = e.requestAnimationFrame(i), t = !0);
		},
		stop: function() {
			e !== null && e.cancelAnimationFrame(r), t = !1;
		},
		setAnimationLoop: function(e) {
			n = e;
		},
		setContext: function(t) {
			e = t;
		}
	};
}
function pc(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(t, n) {
		let r = t.array, i = t.usage, a = r.byteLength, o = e.createBuffer();
		e.bindBuffer(n, o), e.bufferData(n, r, i), t.onUploadCallback();
		let s;
		if (r instanceof Float32Array) s = e.FLOAT;
		else if (typeof Float16Array < "u" && r instanceof Float16Array) s = e.HALF_FLOAT;
		else if (r instanceof Uint16Array) s = e.UNSIGNED_SHORT;
		else if (r instanceof Int16Array) s = e.SHORT;
		else if (r instanceof Uint32Array) s = e.UNSIGNED_INT;
		else if (r instanceof Int32Array) s = e.INT;
		else if (r instanceof Int8Array) s = e.BYTE;
		else if (r instanceof Uint8Array) s = e.UNSIGNED_BYTE;
		else if (r instanceof Uint8ClampedArray) s = e.UNSIGNED_BYTE;
		else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: " + r);
		return {
			buffer: o,
			type: s,
			bytesPerElement: r.BYTES_PER_ELEMENT,
			version: t.version,
			size: a
		};
	}
	function r(t, n, r) {
		let a = n.array, o = n.updateRanges;
		if (e.bindBuffer(r, t), o.length === 0) e.bufferSubData(r, 0, a);
		else {
			o.sort(i);
			let t = 0;
			for (let e = 1; e < o.length; e++) {
				let n = o[t], r = o[e];
				r.start <= n.start + n.count + 1 ? n.count = Math.max(n.count, r.start + r.count - n.start) : (++t, o[t] = r);
			}
			o.length = t + 1;
			for (let t = 0, n = o.length; t < n; t++) {
				let n = o[t];
				e.bufferSubData(r, n.start * a.BYTES_PER_ELEMENT, a, n.start, n.count);
			}
			n.clearUpdateRanges();
		}
		n.onUploadCallback();
	}
	function i(e, t) {
		return e.start - t.start;
	}
	function a(e) {
		return e.isInterleavedBufferAttribute && (e = e.data), t.get(e);
	}
	function o(n) {
		n.isInterleavedBufferAttribute && (n = n.data);
		let r = t.get(n);
		r && (e.deleteBuffer(r.buffer), t.delete(n));
	}
	function s(e, i) {
		if (e.isInterleavedBufferAttribute && (e = e.data), e.isGLBufferAttribute) {
			let n = t.get(e);
			(!n || n.version < e.version) && t.set(e, {
				buffer: e.buffer,
				type: e.type,
				bytesPerElement: e.elementSize,
				version: e.version
			});
			return;
		}
		let a = t.get(e);
		if (a === void 0) t.set(e, n(e, i));
		else if (a.version < e.version) {
			if (a.size !== e.array.byteLength) throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
			r(a.buffer, e, i), a.version = e.version;
		}
	}
	return {
		get: a,
		remove: o,
		update: s
	};
}
var Y = {
	alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",
	alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif",
	alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
	alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif",
	alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif",
	aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	#if defined( STANDARD )\n		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );\n	#else\n		reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#endif\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );\n	#endif\n#endif",
	aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
	batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec4 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );\n	}\n#endif",
	batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",
	begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif",
	beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
	bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated",
	iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif",
	bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
	clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif",
	clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
	clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
	clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
	color_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#endif",
	color_pars_fragment: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#endif",
	color_pars_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec4 vColor;\n#endif",
	color_vertex: "#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec4( 1.0 );\n#endif\n#ifdef USE_COLOR_ALPHA\n	vColor *= color;\n#elif defined( USE_COLOR )\n	vColor.rgb *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.rgb *= instanceColor.rgb;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );\n#endif",
	common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\n#define inverseTransformDirection transformDirectionByInverseViewMatrix\nvec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {\n	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );\n}\nvec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
	defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n#endif",
	displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
	displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
	emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
	emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
	colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
	colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
	envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );\n		#ifdef ENVMAP_BLENDING_MULTIPLY\n			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_MIX )\n			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n		#elif defined( ENVMAP_BLENDING_ADD )\n			outgoingLight += envColor.xyz * specularStrength * reflectivity;\n		#endif\n	#endif\n#endif",
	envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform mat3 envMapRotation;\n	uniform samplerCube envMap;\n	#ifdef ENVMAP_TYPE_PMREM\n		float roughnessToMip( const in float roughness ) {\n			float r = clamp( roughness, 0.0, 1.0 );\n			return ENVMAP_MAX_LOD * r * ( 2.0 - r );\n		}\n	#endif\n#endif",
	envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
	envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
	envmap_physical_pars_fragment: "#ifdef USE_ANISOTROPY\n	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n		vec3 bentNormal = cross( bitangent, viewDir );\n		bentNormal = normalize( cross( bentNormal, bitangent ) );\n		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n	}\n#endif\n#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_PMREM\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );\n			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );\n			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_RETROREFLECTION\n		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );\n				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );\n				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );\n				return envMapColor.rgb * envMapIntensity;\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_PMREM\n				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n		#ifdef USE_RETROREFLECTION\n			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n				#ifdef ENVMAP_TYPE_PMREM\n					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );\n				#else\n					return vec3( 0.0 );\n				#endif\n			}\n		#endif\n	#endif\n#endif",
	envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
	fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif",
	fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif",
	fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
	fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
	gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( textureLod( gradientMap, coord, 0.0 ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}",
	lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
	lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
	lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert",
	lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_SUN_LIGHTS > 0\n	struct SunLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];\n	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {\n		light.color = sunLight.color;\n		light.direction = sunLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {\n		float alpha = pow2( roughness );\n		float t = 2.0 * alpha / ( 1.0 + alpha );\n		float dotRL = dot( radianceVec, hemiLight.direction );\n		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );\n		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );\n		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );\n		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );\n		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );\n		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;\n	}\n#endif\nvec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {\n	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );\n		}\n		#pragma unroll_loop_end\n	#endif\n	return radiance;\n}\n#include <lightprobes_pars_fragment>",
	lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
	lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon",
	lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
	lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong",
	lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nmaterial.metalness = metalnessFactor;\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.045 );\nmaterial.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef USE_DIFFUSE_ROUGHNESS\n	float diffuseRoughnessFactor = diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;\n	#endif\n	material.diffuseRoughness = saturate( diffuseRoughnessFactor );\n#endif\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = vec3( 0.04 );\n	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	material.retroreflectivity = retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",
	lights_physical_pars_fragment: "uniform sampler2D dfgLUT;\nstruct PhysicalMaterial {\n	vec3 diffuseColor;\n	vec3 diffuseContribution;\n	vec3 specularColor;\n	vec3 specularColorBlended;\n	float roughness;\n	float metalness;\n	float specularF90;\n	float dispersion;\n	vec2 dfg;\n	vec3 multiScatteringCompensation;\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float diffuseRoughness;\n	#endif\n	#ifdef USE_RETROREFLECTION\n		float retroreflectivity;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0Dielectric;\n		vec3 iridescenceF0Metallic;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\n#ifdef USE_DIFFUSE_ROUGHNESS\n	const float EON_EPSILON = 1e-7;\n	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {\n		float muComp = 1.0 - mu;\n		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );\n		return A * ( 1.0 + roughness * gOverPi );\n	}\n	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float s = dot( lightDir, viewDir ) - dotNL * dotNV;\n		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI\n			* max( EON_EPSILON, 1.0 - albedoV )\n			* max( EON_EPSILON, 1.0 - albedoL )\n			/ max( EON_EPSILON, 1.0 - averageAlbedo );\n		return singleScatter + multiScatter;\n	}\n	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {\n		vec3 rho = saturate( diffuseColor );\n		if ( roughness <= EON_EPSILON ) return rho;\n		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );\n		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );\n		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );\n		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );\n		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );\n	}\n#endif\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		return 0.5 / max( gv + gl, EPSILON );\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = max( material.clearcoatRoughness, 0.045 );\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColorBlended;\n	float f90 = material.specularF90;\n	float roughness = max( material.roughness, 0.045 );\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float alphaT = max( material.alphaT, alpha );\n		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float rInv = 1.0 / ( roughness + 0.1 );\n	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;\n	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;\n	float DG = exp( a * dotNV + b );\n	return saturate( DG );\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = textureLod( ltc_1, uv, 0.0 );\n		vec4 t2 = textureLod( ltc_2, uv, 0.0 );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n		#ifdef USE_CLEARCOAT\n			vec3 Ncc = geometryClearcoatNormal;\n			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );\n			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );\n			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );\n			mat3 mInvClearcoat = mat3(\n				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),\n				vec3(             0, 1,             0 ),\n				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )\n			);\n			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;\n			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );\n		#endif\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n \n 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n \n 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );\n \n 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );\n \n 		irradiance *= sheenEnergyComp;\n \n 	#endif\n	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );\n		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );\n		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );\n	#endif\n	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;\n	vec3 halfDir = normalize( directLight.direction + geometryViewDir );\n	float dotVH = saturate( dot( geometryViewDir, halfDir ) );\n	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );\n	#ifdef USE_RETROREFLECTION\n		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );\n		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );\n		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );\n		F = mix( F, retroF, saturate( material.retroreflectivity ) );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );\n	#else\n		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );\n	#endif\n	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );\n	#endif\n	#ifdef USE_DIFFUSE_ROUGHNESS\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );\n		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );\n	#else\n		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );\n	#endif\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		diffuse *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectDiffuse += diffuse;\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	vec3 singleScatteringDielectric = vec3( 0.0 );\n	vec3 multiScatteringDielectric = vec3( 0.0 );\n	vec3 singleScatteringMetallic = vec3( 0.0 );\n	vec3 multiScatteringMetallic = vec3( 0.0 );\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );\n	#else\n		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );\n		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );\n	#endif\n	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );\n	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );\n	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );\n	#ifdef USE_SHEEN\n		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;\n		indirectSpecular *= sheenEnergyComp;\n	#endif\n	reflectedLight.indirectSpecular += indirectSpecular;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}\nvec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {\n	vec3 a = 2.0404 * albedo - 0.3324;\n	vec3 b = - 4.7951 * albedo + 0.6417;\n	vec3 c = 2.7552 * albedo + 0.6903;\n	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );\n}",
	lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );\n		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );\n		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );\n		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );\n	}\n#endif\n#ifdef STANDARD\n	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );\n	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;\n	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )\n		float EssMs = material.dfg.x + material.dfg.y;\n		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );\n	#endif\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )\n	SunLight sunLight;\n	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {\n		sunLight = sunLights[ i ];\n		getSunLightInfo( sunLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )\n		sunLightShadow = sunLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_LIGHT_PROBE_GRIDS > 0\n		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;\n		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );\n		int probeGrid = - 1;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;\n		}\n		#pragma unroll_loop_end\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {\n			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		vec3 radianceNormal = geometryNormal;\n	#endif\n	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );\n	#ifdef USE_RETROREFLECTION\n		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );\n	#endif\n	vec3 clearcoatRadiance = vec3( 0.0 );\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
	lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )\n		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )\n			irradiance += getIBLIrradiance( geometryNormal );\n		#endif\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_RETROREFLECTION\n		#ifdef USE_ANISOTROPY\n			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n		#else\n			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );\n		#endif\n		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );\n	#endif\n	radiance += iblRadiance;\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
	lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",
	lightprobes_pars_fragment: "#if NUM_LIGHT_PROBE_GRIDS > 0\nuniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];\nuniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];\nuniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];\nbool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {\n	vec3 spacing = ( probesMax - probesMin ) / probesResolution;\n	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );\n	vec3 margin = spacing * 0.01;\n	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );\n}\nvec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {\n	vec3 res = probesResolution;\n	vec3 gridRange = probesMax - probesMin;\n	vec3 probeSpacing = gridRange / res;\n	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;\n	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );\n	float nz          = res.z;\n	float paddedSlices = nz + 2.0;\n	float atlasDepth  = 7.0 * paddedSlices;\n	float uvZBase     = uvw.z * nz + 1.0;\n	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );\n	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );\n	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );\n	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );\n	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );\n	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );\n	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );\n	vec3 c0 = s0.xyz;\n	vec3 c1 = vec3( s0.w, s1.xy );\n	vec3 c2 = vec3( s1.zw, s2.x );\n	vec3 c3 = s2.yzw;\n	vec3 c4 = s3.xyz;\n	vec3 c5 = vec3( s3.w, s4.xy );\n	vec3 c6 = vec3( s4.zw, s5.x );\n	vec3 c7 = s5.yzw;\n	vec3 c8 = s6.xyz;\n	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;\n	vec3 result = c0 * 0.886227;\n	result += c1 * 2.0 * 0.511664 * y;\n	result += c2 * 2.0 * 0.511664 * z;\n	result += c3 * 2.0 * 0.511664 * x;\n	result += c4 * 2.0 * 0.429043 * x * y;\n	result += c5 * 2.0 * 0.429043 * y * z;\n	result += c6 * ( 0.743125 * z * z - 0.247708 );\n	result += c7 * 2.0 * 0.429043 * x * z;\n	result += c8 * 0.429043 * ( x * x - y * y );\n	return max( result, vec3( 0.0 ) );\n}\n#endif",
	logdepthbuf_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
	logdepthbuf_pars_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_pars_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",
	map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif",
	map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
	map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
	map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
	metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
	morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif",
	morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	#if defined( USE_COLOR_ALPHA )\n		vColor *= morphTargetBaseInfluence;\n	#elif defined( USE_COLOR )\n		vColor.rgb *= morphTargetBaseInfluence;\n	#endif\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif",
	morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif",
	morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
	normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#ifdef DOUBLE_SIDED\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;",
	normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#if defined( USE_PACKED_NORMALMAP )\n		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );\n	#endif\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
	normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
	normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n		#ifdef FLIP_SIDED\n			vBitangent = - vBitangent;\n		#endif\n	#endif\n#endif",
	normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif",
	clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif",
	clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
	clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif",
	iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif",
	opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
	packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n	\n		return depth * ( far - near ) - far;\n	#else\n		return depth * ( near - far ) - near;\n	#endif\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		return ( near * far ) / ( ( near - far ) * depth - near );\n	#else\n		return ( near * far ) / ( ( far - near ) * depth - far );\n	#endif\n}",
	premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
	project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
	dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
	dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
	roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
	roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
	shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		#define SUN_LIGHT_CASCADES 2\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];\n		#endif\n		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n		struct SunLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#else\n			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		#endif\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#if defined( SHADOWMAP_TYPE_PCF )\n			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#elif defined( SHADOWMAP_TYPE_BASIC )\n			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		#endif\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float interleavedGradientNoise( vec2 position ) {\n			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );\n		}\n		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {\n			const float goldenAngle = 2.399963229728653;\n			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );\n			float theta = float( sampleIndex ) * goldenAngle + phi;\n			return vec2( cos( theta ), sin( theta ) ) * r;\n		}\n	#endif\n	#if defined( SHADOWMAP_TYPE_PCF )\n		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n				vec2 radius = shadowRadius * texelSize;\n				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n				shadow = (\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +\n					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )\n				) * 0.2;\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#elif defined( SHADOWMAP_TYPE_VSM )\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;\n				float mean = distribution.x;\n				float variance = distribution.y * distribution.y;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					float hard_shadow = step( mean, shadowCoord.z );\n				#else\n					float hard_shadow = step( shadowCoord.z, mean );\n				#endif\n				\n				if ( hard_shadow == 1.0 ) {\n					shadow = 1.0;\n				} else {\n					variance = max( variance, 0.0000001 );\n					float d = shadowCoord.z - mean;\n					float p_max = variance / ( variance + d * d );\n					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );\n					shadow = max( hard_shadow, p_max );\n				}\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#else\n		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n			float shadow = 1.0;\n			shadowCoord.xyz /= shadowCoord.w;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				shadowCoord.z -= shadowBias;\n			#else\n				shadowCoord.z += shadowBias;\n			#endif\n			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n			if ( frustumTest ) {\n				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;\n				#ifdef USE_REVERSED_DEPTH_BUFFER\n					shadow = step( depth, shadowCoord.z );\n				#else\n					shadow = step( shadowCoord.z, depth );\n				#endif\n			}\n			return mix( 1.0, shadow, shadowIntensity );\n		}\n	#endif\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		float getSunShadow(\n			#if defined( SHADOWMAP_TYPE_PCF )\n				sampler2DShadow shadowMap,\n			#else\n				sampler2D shadowMap,\n			#endif\n			SunLightShadow sunLightShadow,\n			int shadowIndex\n		) {\n			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );\n			float viewDepth = vSunShadowWorldPosition.w;\n			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;\n			float shadow = 1.0;\n			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {\n				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];\n				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {\n					float cascadeShadow = getShadow(\n						shadowMap,\n						sunLightShadow.shadowMapSize,\n						sunLightShadow.shadowIntensity,\n						sunLightShadow.shadowBias,\n						sunLightShadow.shadowRadius,\n						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition\n					);\n					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );\n				}\n			}\n			return shadow;\n		}\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	#if defined( SHADOWMAP_TYPE_PCF )\n	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 bd3D = normalize( lightToPosition );\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float lightDistance = length( lightToPosition );\n			float depthRange = shadowCameraFar - shadowCameraNear;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				float depthA = - shadowCameraNear / depthRange - shadowBias;\n				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#else\n				float depthA = shadowCameraFar / depthRange + shadowBias;\n				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );\n			#endif\n			float texelSize = shadowRadius / shadowMapSize.x;\n			vec3 absDir = abs( bd3D );\n			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );\n			tangent = normalize( cross( bd3D, tangent ) );\n			vec3 bitangent = cross( bd3D, tangent );\n			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;\n			shadow = 0.0;\n			for ( int i = 0; i < 5; i ++ ) {\n				vec2 offset = vogelDiskSample( i, 5, phi );\n				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;\n				vec3 absDirection = abs( direction );\n				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );\n				shadow += texture( shadowMap, vec4( direction, dp ) );\n			}\n			shadow *= 0.2;\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#elif defined( SHADOWMAP_TYPE_BASIC )\n	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		vec3 absVec = abs( lightToPosition );\n		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );\n		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {\n			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );\n			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;\n			#ifdef USE_REVERSED_DEPTH_BUFFER\n				depth = 1.0 - depth;\n			#endif\n			shadow = step( dp, depth );\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	#endif\n	#endif\n#endif",
	shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		varying vec4 vSunShadowWorldPosition;\n		varying vec3 vSunShadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
	shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	#ifdef HAS_NORMAL\n		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );\n	#else\n		vec3 shadowWorldNormal = vec3( 0.0 );\n	#endif\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );\n		vSunShadowWorldNormal = shadowWorldNormal;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif",
	shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_SUN_LIGHT_SHADOWS > 0\n	SunLightShadow sunLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {\n		sunLight = sunLightShadows[ i ];\n		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
	skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
	skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif",
	skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
	skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
	specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
	specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
	tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
	tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
	transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
	transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif",
	uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	uniform mat3 diffuseRoughnessMapTransform;\n	varying vec2 vDiffuseRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
	uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESSMAP\n	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
	worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
	background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
	background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	backgroundCube_frag: "uniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <envmap_common_pars_fragment>\n#ifndef ENVMAP_TYPE_PMREM\nvec3 cubeDirection( int axis, float side, vec2 uv ) {\n	vec3 d = vec3( 2.0 * uv - 1.0, side );\n	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;\n}\nvec4 sampleBlurred( vec3 direction ) {\n	vec3 a = abs( direction );\n	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;\n	vec3 d = direction / max( max( a.x, a.y ), a.z );\n	float side = d[ axis ];\n	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;\n	float size = float( textureSize( envMap, 0 ).x );\n	vec2 p = uv * size - 0.5;\n	vec2 i = floor( p );\n	vec2 f = p - i;\n	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;\n	vec2 s0 = 1.0 - s1;\n	vec2 q = 1.0 - f;\n	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;\n	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;\n	return mix(\n		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),\n		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),\n		s1.y\n	);\n}\n#endif\nvoid main() {\n	#ifdef ENVMAP_TYPE_PMREM\n		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );\n	#else\n		vec3 direction = backgroundRotation * vWorldDirection;\n		vec4 texColor;\n		if ( backgroundBlurriness > 0.0 ) {\n			texColor = sampleBlurred( direction );\n		} else {\n			texColor = textureCube( envMap, direction );\n		}\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
	depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}",
	distance_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
	distance_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );\n}",
	equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
	equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
	linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
	meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
	meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
	meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}",
	meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}",
	meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DIFFUSE_ROUGHNESS\n	uniform float diffuseRoughness;\n	#ifdef USE_DIFFUSE_ROUGHNESSMAP\n		uniform sampler2D diffuseRoughnessMap;\n	#endif\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_RETROREFLECTION\n	uniform float retroreflectivity;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n \n		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;\n \n 	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
	points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
}, mc = class extends jn {
	constructor(e = 1, t = {}) {
		super(e, e, t), this.isWebGLCubeRenderTarget = !0;
		let n = {
			width: e,
			height: e,
			depth: 1
		}, r = [
			n,
			n,
			n,
			n,
			n,
			n
		];
		this.texture = new Wa(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
	}
	fromEquirectangularTexture(e, t) {
		this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
		let n = {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			",
			fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			"
		}, r = new Ya(5, 5, 5), i = new Qo({
			name: "CubemapFromEquirect",
			uniforms: Wo(n.uniforms),
			vertexShader: n.vertexShader,
			fragmentShader: n.fragmentShader,
			side: 1,
			blending: 0
		});
		i.uniforms.tEquirect.value = t;
		let a = new pa(r, i), o = t.minFilter;
		return t.minFilter === 1008 && (t.minFilter = ce), new Us(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
	}
	clear(e, t = !0, n = !0, r = !0) {
		let i = e.getRenderTarget();
		for (let i = 0; i < 6; i++) e.setRenderTarget(this, i), e.clear(t, n, r);
		e.setRenderTarget(i);
	}
}, hc = class {
	constructor(e, t) {
		this._renderer = e, this._name = t, this._cubeCamera = new Us(1, 10, null), this._boxMesh = new pa(new Ya(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
	}
	fromTexture(e, t) {
		let n;
		return e.mapping === 301 || e.mapping === 302 ? (this._cubemapMaterial === null && (this._cubemapMaterial = yc(this._name)), n = this._cubemapMaterial, n.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = vc(this._name)), n = this._equirectMaterial), n.uniforms.envMap.value = e, this.render(t, 0, n), t;
	}
	render(e, t, n) {
		let r = this._boxMesh, i = this._cubeCamera;
		r.material = n, i.renderTarget = e, i.activeMipmapLevel = t;
		let a = e.width >> t;
		e.viewport.set(0, 0, a, a), i.update(this._renderer, r), e.viewport.set(0, 0, e.width, e.height);
	}
	compileCubemapShader() {
		this._cubemapMaterial === null && (this._cubemapMaterial = yc(this._name), this._compileMaterial(this._cubemapMaterial));
	}
	compileEquirectangularShader() {
		this._equirectMaterial === null && (this._equirectMaterial = vc(this._name), this._compileMaterial(this._equirectMaterial));
	}
	dispose() {
		this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
	}
	_compileMaterial(e) {
		this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
	}
};
function gc(e, t, n) {
	return new mc(e, {
		minFilter: ue,
		generateMipmaps: t,
		type: ve,
		colorSpace: xt,
		depthBuffer: n
	});
}
function _c(e, t, n) {
	return new Qo({
		name: e,
		uniforms: t,
		vertexShader: Y.cube_vert,
		fragmentShader: n,
		side: 1,
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function vc(e) {
	return _c(e + "EquirectangularToCubemap", { envMap: { value: null } }, "\n\n		varying vec3 vWorldDirection;\n\n		uniform sampler2D envMap;\n\n		#include <common>\n\n		void main() {\n\n			// Average four subpixel samples to preserve small, bright features.\n			vec3 direction = normalize( vWorldDirection );\n			vec3 dx = dFdx( direction ) * 0.25;\n			vec3 dy = dFdy( direction ) * 0.25;\n\n			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;\n			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;\n			gl_FragColor = vec4( color * 0.25, 1.0 );\n\n		}\n	");
}
function yc(e) {
	return _c(e + "CubemapToCubemap", {
		envMap: { value: null },
		flipEnvMap: { value: -1 }
	}, "\n\n		varying vec3 vWorldDirection;\n\n		uniform samplerCube envMap;\n		uniform float flipEnvMap;\n\n		void main() {\n\n			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );\n\n		}\n	");
}
var bc = 256, xc = 256, Sc = 512, Cc = class {
	constructor(e) {
		this._cubeMapGenerator = new hc(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
	}
	fromTexture(e, t, n = null) {
		let r = t * 9 - 1, i = (r < 0 ? Math.max(r + 1, 0) : 2 ** r) / 64, a = Math.min(Math.max(on(6 / i), 16), bc), o = Math.min(2 * a, xc), s = 2 / o, c = 2 / a, l = Math.max(Math.sqrt(Math.max(i * i - c * c / 3 - s * s / 6, 0)), .25 * c);
		n !== null && n.width !== a && (n.dispose(), n = null), n === null && (n = gc(a, !1, !1), n.texture.minFilter = ce);
		let u = this._getSourceTarget(e);
		this._blurMaterial === null && (this._blurMaterial = wc());
		let d = this._blurMaterial.uniforms;
		return d.envMap.value = u.texture, d.falloff.value = -.5 / (l * l), d.level.value = Math.log2(u.width / o), d.sourceSize.value = o, d.radius.value = a > 16 ? Math.ceil(4 * l / s) : 0, this._cubeMapGenerator.render(n, 0, this._blurMaterial), n;
	}
	dispose() {
		this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
	}
	_getSourceTarget(e) {
		let t = e.image, n = e.mapping === 301 || e.mapping === 302 ? t[0].width || t[0].image.width : t.width / 8, r = Math.min(Math.max(on(n), xc), Sc);
		return this._sourceTarget !== null && this._sourceTarget.width !== r && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = gc(r, !0, !1)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
	}
};
function wc() {
	return _c("BackgroundBlur", {
		envMap: { value: null },
		falloff: { value: 0 },
		level: { value: 0 },
		sourceSize: { value: 0 },
		radius: { value: 0 }
	}, "\n\n		#include <common>\n\n		uniform samplerCube envMap;\n		uniform float falloff;\n		uniform float level;\n		uniform int sourceSize;\n		uniform int radius;\n\n		varying vec3 vWorldDirection;\n\n		// The texels of a cube map get smaller towards the edges of a face.\n		// Taps read a coarser level there, so that they do not skip texels.\n		vec3 sampleSource( vec3 tap ) {\n\n			vec3 a = abs( tap );\n\n			float m = max( a.x, max( a.y, a.z ) );\n\n			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;\n\n		}\n\n		void main() {\n\n			vec3 direction = normalize( vWorldDirection );\n			float spacing = 2.0 / float( sourceSize );\n			vec3 color = vec3( 0.0 );\n			float weightSum = 0.0;\n\n			if ( radius > 0 ) {\n\n				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );\n				vec3 tangent = normalize( cross( up, direction ) );\n				vec3 bitangent = cross( direction, tangent );\n\n				// Weight tangent-plane taps by angular Gaussian and solid angle.\n				// Uniform bounds prevent loop unrolling.\n				int radius2 = radius * radius;\n\n				for ( int i = - radius; i <= radius; i ++ ) {\n\n					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );\n					float ox = float( i ) * spacing;\n					vec3 row = direction + ox * tangent;\n\n					for ( int j = 0; j <= jMax; j ++ ) {\n\n						float oy = float( j ) * spacing;\n						float r2 = ox * ox + oy * oy;\n						float theta = atan( sqrt( r2 ) );\n						float invR = inversesqrt( 1.0 + r2 );\n						float weight = exp( falloff * theta * theta ) * invR * invR * invR;\n						vec3 dy = oy * bitangent;\n\n						color += weight * sampleSource( row + dy );\n						weightSum += weight;\n\n						// Mirrored taps share Gaussian and solid angle weights.\n						if ( j > 0 ) {\n\n							color += weight * sampleSource( row - dy );\n							weightSum += weight;\n\n						}\n\n					}\n\n				}\n\n			} else {\n\n				// Wide blurs pair every texel of the source with its antipode.\n				for ( int axis = 0; axis < 3; axis ++ ) {\n\n					for ( int y = 0; y < sourceSize; y ++ ) {\n\n						for ( int x = 0; x < sourceSize; x ++ ) {\n\n							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;\n\n							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );\n							float r2 = dot( d, d );\n							float solidAngle = inversesqrt( r2 * r2 * r2 );\n							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );\n							float weight = exp( falloff * theta * theta ) * solidAngle;\n\n							color += weight * textureLod( envMap, d, level ).rgb;\n							weightSum += weight;\n\n							theta = PI - theta;\n							weight = exp( falloff * theta * theta ) * solidAngle;\n\n							color += weight * textureLod( envMap, - d, level ).rgb;\n							weightSum += weight;\n\n						}\n\n					}\n\n				}\n\n			}\n\n			gl_FragColor = vec4( color / weightSum, 1.0 );\n\n		}\n	");
}
var X = {
	common: {
		diffuse: { value: /*@__PURE__*/ new J(16777215) },
		opacity: { value: 1 },
		map: { value: null },
		mapTransform: { value: /*@__PURE__*/ new K() },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new K() },
		alphaTest: { value: 0 }
	},
	specularmap: {
		specularMap: { value: null },
		specularMapTransform: { value: /*@__PURE__*/ new K() }
	},
	envmap: {
		envMap: { value: null },
		envMapRotation: { value: /*@__PURE__*/ new K() },
		reflectivity: { value: 1 },
		ior: { value: 1.5 },
		refractionRatio: { value: .98 },
		dfgLUT: { value: null }
	},
	aomap: {
		aoMap: { value: null },
		aoMapIntensity: { value: 1 },
		aoMapTransform: { value: /*@__PURE__*/ new K() }
	},
	lightmap: {
		lightMap: { value: null },
		lightMapIntensity: { value: 1 },
		lightMapTransform: { value: /*@__PURE__*/ new K() }
	},
	bumpmap: {
		bumpMap: { value: null },
		bumpMapTransform: { value: /*@__PURE__*/ new K() },
		bumpScale: { value: 1 }
	},
	normalmap: {
		normalMap: { value: null },
		normalMapTransform: { value: /*@__PURE__*/ new K() },
		normalScale: { value: /*@__PURE__*/ new W(1, 1) }
	},
	displacementmap: {
		displacementMap: { value: null },
		displacementMapTransform: { value: /*@__PURE__*/ new K() },
		displacementScale: { value: 1 },
		displacementBias: { value: 0 }
	},
	emissivemap: {
		emissiveMap: { value: null },
		emissiveMapTransform: { value: /*@__PURE__*/ new K() }
	},
	metalnessmap: {
		metalnessMap: { value: null },
		metalnessMapTransform: { value: /*@__PURE__*/ new K() }
	},
	roughnessmap: {
		roughnessMap: { value: null },
		roughnessMapTransform: { value: /*@__PURE__*/ new K() }
	},
	gradientmap: { gradientMap: { value: null } },
	fog: {
		fogDensity: { value: 25e-5 },
		fogNear: { value: 1 },
		fogFar: { value: 2e3 },
		fogColor: { value: /*@__PURE__*/ new J(16777215) }
	},
	lights: {
		ambientLightColor: { value: [] },
		sunLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		sunLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		sunShadowMatrix: { value: [] },
		sunShadowCascade: { value: [] },
		directionalLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		directionalLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		directionalShadowMatrix: { value: [] },
		spotLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				direction: {},
				distance: {},
				coneCos: {},
				penumbraCos: {},
				decay: {}
			}
		},
		spotLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		spotLightMap: { value: [] },
		spotLightMatrix: { value: [] },
		pointLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				decay: {},
				distance: {}
			}
		},
		pointLightShadows: {
			value: [],
			properties: {
				shadowIntensity: 1,
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {},
				shadowCameraNear: {},
				shadowCameraFar: {}
			}
		},
		pointShadowMatrix: { value: [] },
		hemisphereLights: {
			value: [],
			properties: {
				direction: {},
				skyColor: {},
				groundColor: {}
			}
		},
		rectAreaLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				width: {},
				height: {}
			}
		},
		ltc_1: { value: null },
		ltc_2: { value: null },
		probesSH: { value: [] },
		probesMin: { value: [] },
		probesMax: { value: [] },
		probesResolution: { value: [] },
		probesIntensity: { value: [] }
	},
	points: {
		diffuse: { value: /*@__PURE__*/ new J(16777215) },
		opacity: { value: 1 },
		size: { value: 1 },
		scale: { value: 1 },
		map: { value: null },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new K() },
		alphaTest: { value: 0 },
		uvTransform: { value: /*@__PURE__*/ new K() }
	},
	sprite: {
		diffuse: { value: /*@__PURE__*/ new J(16777215) },
		opacity: { value: 1 },
		center: { value: /*@__PURE__*/ new W(.5, .5) },
		rotation: { value: 0 },
		map: { value: null },
		mapTransform: { value: /*@__PURE__*/ new K() },
		alphaMap: { value: null },
		alphaMapTransform: { value: /*@__PURE__*/ new K() },
		alphaTest: { value: 0 }
	}
}, Tc = {
	basic: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.specularmap,
			X.envmap,
			X.aomap,
			X.lightmap,
			X.fog
		]),
		vertexShader: Y.meshbasic_vert,
		fragmentShader: Y.meshbasic_frag
	},
	lambert: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.specularmap,
			X.envmap,
			X.aomap,
			X.lightmap,
			X.emissivemap,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			X.fog,
			X.lights,
			{
				emissive: { value: /*@__PURE__*/ new J(0) },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: Y.meshlambert_vert,
		fragmentShader: Y.meshlambert_frag
	},
	phong: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.specularmap,
			X.envmap,
			X.aomap,
			X.lightmap,
			X.emissivemap,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			X.fog,
			X.lights,
			{
				emissive: { value: /*@__PURE__*/ new J(0) },
				specular: { value: /*@__PURE__*/ new J(1118481) },
				shininess: { value: 30 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: Y.meshphong_vert,
		fragmentShader: Y.meshphong_frag
	},
	standard: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.envmap,
			X.aomap,
			X.lightmap,
			X.emissivemap,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			X.roughnessmap,
			X.metalnessmap,
			X.fog,
			X.lights,
			{
				emissive: { value: /*@__PURE__*/ new J(0) },
				roughness: { value: 1 },
				metalness: { value: 0 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: Y.meshphysical_vert,
		fragmentShader: Y.meshphysical_frag
	},
	toon: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.aomap,
			X.lightmap,
			X.emissivemap,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			X.gradientmap,
			X.fog,
			X.lights,
			{ emissive: { value: /*@__PURE__*/ new J(0) } }
		]),
		vertexShader: Y.meshtoon_vert,
		fragmentShader: Y.meshtoon_frag
	},
	matcap: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			X.fog,
			{ matcap: { value: null } }
		]),
		vertexShader: Y.meshmatcap_vert,
		fragmentShader: Y.meshmatcap_frag
	},
	points: {
		uniforms: /*@__PURE__*/ Go([X.points, X.fog]),
		vertexShader: Y.points_vert,
		fragmentShader: Y.points_frag
	},
	dashed: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.fog,
			{
				scale: { value: 1 },
				dashSize: { value: 1 },
				totalSize: { value: 2 }
			}
		]),
		vertexShader: Y.linedashed_vert,
		fragmentShader: Y.linedashed_frag
	},
	depth: {
		uniforms: /*@__PURE__*/ Go([X.common, X.displacementmap]),
		vertexShader: Y.depth_vert,
		fragmentShader: Y.depth_frag
	},
	normal: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.bumpmap,
			X.normalmap,
			X.displacementmap,
			{ opacity: { value: 1 } }
		]),
		vertexShader: Y.meshnormal_vert,
		fragmentShader: Y.meshnormal_frag
	},
	sprite: {
		uniforms: /*@__PURE__*/ Go([X.sprite, X.fog]),
		vertexShader: Y.sprite_vert,
		fragmentShader: Y.sprite_frag
	},
	background: {
		uniforms: {
			uvTransform: { value: /*@__PURE__*/ new K() },
			t2D: { value: null },
			backgroundIntensity: { value: 1 }
		},
		vertexShader: Y.background_vert,
		fragmentShader: Y.background_frag
	},
	backgroundCube: {
		uniforms: {
			envMap: { value: null },
			backgroundBlurriness: { value: 0 },
			backgroundIntensity: { value: 1 },
			backgroundRotation: { value: /*@__PURE__*/ new K() }
		},
		vertexShader: Y.backgroundCube_vert,
		fragmentShader: Y.backgroundCube_frag
	},
	cube: {
		uniforms: {
			tCube: { value: null },
			tFlip: { value: -1 },
			opacity: { value: 1 }
		},
		vertexShader: Y.cube_vert,
		fragmentShader: Y.cube_frag
	},
	equirect: {
		uniforms: { tEquirect: { value: null } },
		vertexShader: Y.equirect_vert,
		fragmentShader: Y.equirect_frag
	},
	distance: {
		uniforms: /*@__PURE__*/ Go([
			X.common,
			X.displacementmap,
			{
				referencePosition: { value: /*@__PURE__*/ new G() },
				nearDistance: { value: 1 },
				farDistance: { value: 1e3 }
			}
		]),
		vertexShader: Y.distance_vert,
		fragmentShader: Y.distance_frag
	},
	shadow: {
		uniforms: /*@__PURE__*/ Go([
			X.lights,
			X.fog,
			{
				color: { value: /*@__PURE__*/ new J(0) },
				opacity: { value: 1 }
			}
		]),
		vertexShader: Y.shadow_vert,
		fragmentShader: Y.shadow_frag
	}
};
Tc.physical = {
	uniforms: /*@__PURE__*/ Go([Tc.standard.uniforms, {
		clearcoat: { value: 0 },
		clearcoatMap: { value: null },
		clearcoatMapTransform: { value: /*@__PURE__*/ new K() },
		clearcoatNormalMap: { value: null },
		clearcoatNormalMapTransform: { value: /*@__PURE__*/ new K() },
		clearcoatNormalScale: { value: /*@__PURE__*/ new W(1, 1) },
		clearcoatRoughness: { value: 0 },
		clearcoatRoughnessMap: { value: null },
		clearcoatRoughnessMapTransform: { value: /*@__PURE__*/ new K() },
		diffuseRoughness: { value: 0 },
		diffuseRoughnessMap: { value: null },
		diffuseRoughnessMapTransform: { value: /*@__PURE__*/ new K() },
		dispersion: { value: 0 },
		retroreflectivity: { value: 0 },
		iridescence: { value: 0 },
		iridescenceMap: { value: null },
		iridescenceMapTransform: { value: /*@__PURE__*/ new K() },
		iridescenceIOR: { value: 1.3 },
		iridescenceThicknessMinimum: { value: 100 },
		iridescenceThicknessMaximum: { value: 400 },
		iridescenceThicknessMap: { value: null },
		iridescenceThicknessMapTransform: { value: /*@__PURE__*/ new K() },
		sheen: { value: 0 },
		sheenColor: { value: /*@__PURE__*/ new J(0) },
		sheenColorMap: { value: null },
		sheenColorMapTransform: { value: /*@__PURE__*/ new K() },
		sheenRoughness: { value: 1 },
		sheenRoughnessMap: { value: null },
		sheenRoughnessMapTransform: { value: /*@__PURE__*/ new K() },
		transmission: { value: 0 },
		transmissionMap: { value: null },
		transmissionMapTransform: { value: /*@__PURE__*/ new K() },
		transmissionSamplerSize: { value: /*@__PURE__*/ new W() },
		transmissionSamplerMap: { value: null },
		thickness: { value: 0 },
		thicknessMap: { value: null },
		thicknessMapTransform: { value: /*@__PURE__*/ new K() },
		attenuationDistance: { value: 0 },
		attenuationColor: { value: /*@__PURE__*/ new J(0) },
		specularColor: { value: /*@__PURE__*/ new J(1, 1, 1) },
		specularColorMap: { value: null },
		specularColorMapTransform: { value: /*@__PURE__*/ new K() },
		specularIntensity: { value: 1 },
		specularIntensityMap: { value: null },
		specularIntensityMapTransform: { value: /*@__PURE__*/ new K() },
		anisotropyVector: { value: /*@__PURE__*/ new W() },
		anisotropyMap: { value: null },
		anisotropyMapTransform: { value: /*@__PURE__*/ new K() }
	}]),
	vertexShader: Y.meshphysical_vert,
	fragmentShader: Y.meshphysical_frag
};
var Ec = {
	r: 0,
	b: 0,
	g: 0
}, Dc = /*@__PURE__*/ new Pn(), Oc = /*@__PURE__*/ new K();
Oc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function kc(e, t, n, r, i, a) {
	let o = new J(0), s = i === !0 ? 0 : 1, c, l, u = null, d = 0, f = null, p = /* @__PURE__ */ new WeakMap(), m = null;
	function h(e) {
		let n = e.isScene === !0 ? e.background : null;
		if (n && n.isTexture) {
			let r = n.mapping;
			n = (r === 301 || r === 302 || r === 303 || r === 304) && e.backgroundBlurriness > 0 && n.isPMREMTexture === !1 ? g(e) : t.get(n);
		}
		return n;
	}
	function g(t) {
		let n = t.background, r = p.get(t);
		r === void 0 && (r = {
			texture: null,
			version: 0,
			blurriness: 0,
			renderTarget: null,
			onTextureDispose: function() {
				r.texture.removeEventListener("dispose", r.onTextureDispose), r.texture = null, r.renderTarget.dispose(), r.renderTarget = null;
			}
		}, p.set(t, r));
		let i = t.backgroundBlurriness;
		if (r.texture !== n || r.version !== n.pmremVersion || r.blurriness !== i) {
			let t = n.image;
			if (!(t && (n.isCubeTexture === !0 ? t.length === 6 && t.includes(void 0) === !1 : t.height > 0))) return null;
			m === null && (m = new Cc(e)), r.renderTarget = m.fromTexture(n, i, r.renderTarget), r.texture !== n && (r.texture !== null && r.texture.removeEventListener("dispose", r.onTextureDispose), n.addEventListener("dispose", r.onTextureDispose), r.texture = n), r.version = n.pmremVersion, r.blurriness = i;
		}
		return r.renderTarget.texture;
	}
	function _(t) {
		let r = !1, i = h(t);
		i === null ? y(o, s) : i && i.isColor && (y(i, 1), r = !0);
		let c = e.xr.getEnvironmentBlendMode();
		c === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : c === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (e.autoClear || r) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
	}
	function v(t, n) {
		let i = h(n);
		i && i.isCubeTexture ? (l === void 0 && (l = new pa(new Ya(1, 1, 1), new Qo({
			name: "BackgroundCubeMaterial",
			uniforms: Wo(Tc.backgroundCube.uniforms),
			vertexShader: Tc.backgroundCube.vertexShader,
			fragmentShader: Tc.backgroundCube.fragmentShader,
			side: 1,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(e, t, n) {
			this.matrixWorld.copyPosition(n.matrixWorld);
		}, Object.defineProperty(l.material, "envMap", { get: function() {
			return this.uniforms.envMap.value;
		} }), r.update(l)), l.material.uniforms.envMap.value = i, l.material.uniforms.backgroundBlurriness.value = n.backgroundBlurriness, l.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dc.makeRotationFromEuler(n.backgroundRotation)).transpose(), i.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(Oc), l.material.toneMapped = q.getTransfer(i.colorSpace) !== Ct, (u !== i || d !== i.version || f !== e.toneMapping) && (l.material.needsUpdate = !0, u = i, d = i.version, f = e.toneMapping), l.layers.enableAll(), t.unshift(l, l.geometry, l.material, 0, 0, null)) : i && i.isTexture && (c === void 0 && (c = new pa(new Vo(2, 2), new Qo({
			name: "BackgroundMaterial",
			uniforms: Wo(Tc.background.uniforms),
			vertexShader: Tc.background.vertexShader,
			fragmentShader: Tc.background.fragmentShader,
			side: 0,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
			return this.uniforms.t2D.value;
		} }), r.update(c)), c.material.uniforms.t2D.value = i, c.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, c.material.toneMapped = q.getTransfer(i.colorSpace) !== Ct, i.matrixAutoUpdate === !0 && i.updateMatrix(), c.material.uniforms.uvTransform.value.copy(i.matrix), (u !== i || d !== i.version || f !== e.toneMapping) && (c.material.needsUpdate = !0, u = i, d = i.version, f = e.toneMapping), c.layers.enableAll(), t.unshift(c, c.geometry, c.material, 0, 0, null));
	}
	function y(t, r) {
		t.getRGB(Ec, Jo(e)), n.buffers.color.setClear(Ec.r, Ec.g, Ec.b, r, a);
	}
	function b() {
		l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), p = /* @__PURE__ */ new WeakMap(), m !== null && (m.dispose(), m = null);
	}
	return {
		getClearColor: function() {
			return o;
		},
		setClearColor: function(e, t = 1) {
			o.set(e), s = t, y(o, s);
		},
		getClearAlpha: function() {
			return s;
		},
		setClearAlpha: function(e) {
			s = e, y(o, s);
		},
		render: _,
		addToRenderList: v,
		dispose: b
	};
}
function Ac(e, t) {
	let n = e.getParameter(e.MAX_VERTEX_ATTRIBS), r = {}, i = f(null), a = i, o = !1;
	function s(n, r, i, s, c) {
		let u = !1, f = d(n, s, i, r);
		a !== f && (a = f, l(a.object)), u = p(n, s, i, c), u && m(n, s, i, c), c !== null && t.update(c, e.ELEMENT_ARRAY_BUFFER), (u || o) && (o = !1, b(n, r, i, s), c !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(c).buffer));
	}
	function c() {
		return e.createVertexArray();
	}
	function l(t) {
		return e.bindVertexArray(t);
	}
	function u(t) {
		return e.deleteVertexArray(t);
	}
	function d(e, t, n, i) {
		let a = i.wireframe === !0, o = r[t.id];
		o === void 0 && (o = {}, r[t.id] = o);
		let s = e.isInstancedMesh === !0 ? e.id : 0, l = o[s];
		l === void 0 && (l = {}, o[s] = l);
		let u = l[n.id];
		u === void 0 && (u = {}, l[n.id] = u);
		let d = u[a];
		return d === void 0 && (d = f(c()), u[a] = d), d;
	}
	function f(e) {
		let t = [], r = [], i = [];
		for (let e = 0; e < n; e++) t[e] = 0, r[e] = 0, i[e] = 0;
		return {
			geometry: null,
			program: null,
			wireframe: !1,
			newAttributes: t,
			enabledAttributes: r,
			attributeDivisors: i,
			object: e,
			attributes: {},
			index: null
		};
	}
	function p(e, t, n, r) {
		let i = a.attributes, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = i[t], r = o[t];
			if (r === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (r = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (r = e.instanceColor)), n === void 0 || n.attribute !== r || r && n.data !== r.data) return !0;
			s++;
		}
		return a.attributesNum !== s || a.index !== r;
	}
	function m(e, t, n, r) {
		let i = {}, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = o[t];
			n === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (n = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (n = e.instanceColor));
			let r = {};
			r.attribute = n, n && n.data && (r.data = n.data), i[t] = r, s++;
		}
		a.attributes = i, a.attributesNum = s, a.index = r;
	}
	function h() {
		let e = a.newAttributes;
		for (let t = 0, n = e.length; t < n; t++) e[t] = 0;
	}
	function g(e) {
		_(e, 0);
	}
	function _(t, n) {
		let r = a.newAttributes, i = a.enabledAttributes, o = a.attributeDivisors;
		r[t] = 1, i[t] === 0 && (e.enableVertexAttribArray(t), i[t] = 1), o[t] !== n && (e.vertexAttribDivisor(t, n), o[t] = n);
	}
	function v() {
		let t = a.newAttributes, n = a.enabledAttributes;
		for (let r = 0, i = n.length; r < i; r++) n[r] !== t[r] && (e.disableVertexAttribArray(r), n[r] = 0);
	}
	function y(t, n, r, i, a, o, s) {
		s === !0 ? e.vertexAttribIPointer(t, n, r, a, o) : e.vertexAttribPointer(t, n, r, i, a, o);
	}
	function b(n, r, i, a) {
		h();
		let o = a.attributes, s = i.getAttributes(), c = r.defaultAttributeValues;
		for (let r in s) {
			let i = s[r];
			if (i.location >= 0) {
				let s = o[r];
				if (s === void 0 && (r === "instanceMatrix" && n.instanceMatrix && (s = n.instanceMatrix), r === "instanceColor" && n.instanceColor && (s = n.instanceColor)), s !== void 0) {
					let r = s.normalized, o = s.itemSize, c = t.get(s);
					if (c === void 0) continue;
					let l = c.buffer, u = c.type, d = c.bytesPerElement, f = u === e.INT || u === e.UNSIGNED_INT || s.gpuType === 1013;
					if (s.isInterleavedBufferAttribute) {
						let t = s.data, c = t.isInterleavedBuffer === !0 ? t.stride : t.itemSize, p = s.offset;
						if (t.isInstancedInterleavedBuffer || t.isInstancedBufferAttribute) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, t.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = t.meshPerAttribute * t.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, c * d, (p + o / i.locationSize * e) * d, f);
					} else {
						if (s.isInstancedBufferAttribute) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, s.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = s.meshPerAttribute * s.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, o * d, o / i.locationSize * e * d, f);
					}
				} else if (c !== void 0) {
					let t = c[r];
					if (t !== void 0) switch (t.length) {
						case 2:
							e.vertexAttrib2fv(i.location, t);
							break;
						case 3:
							e.vertexAttrib3fv(i.location, t);
							break;
						case 4:
							e.vertexAttrib4fv(i.location, t);
							break;
						default: e.vertexAttrib1fv(i.location, t);
					}
				}
			}
		}
		v();
	}
	function x() {
		T();
		for (let e in r) {
			let t = r[e];
			for (let e in t) {
				let n = t[e];
				for (let e in n) {
					let t = n[e];
					for (let e in t) u(t[e].object), delete t[e];
					delete n[e];
				}
			}
			delete r[e];
		}
	}
	function S(e) {
		if (r[e.id] === void 0) return;
		let t = r[e.id];
		for (let e in t) {
			let n = t[e];
			for (let e in n) {
				let t = n[e];
				for (let e in t) u(t[e].object), delete t[e];
				delete n[e];
			}
		}
		delete r[e.id];
	}
	function C(e) {
		for (let t in r) {
			let n = r[t];
			for (let t in n) {
				let r = n[t];
				if (r[e.id] === void 0) continue;
				let i = r[e.id];
				for (let e in i) u(i[e].object), delete i[e];
				delete r[e.id];
			}
		}
	}
	function w(e) {
		for (let t in r) {
			let n = r[t], i = e.isInstancedMesh === !0 ? e.id : 0, a = n[i];
			if (a !== void 0) {
				for (let e in a) {
					let t = a[e];
					for (let e in t) u(t[e].object), delete t[e];
					delete a[e];
				}
				delete n[i], Object.keys(n).length === 0 && delete r[t];
			}
		}
	}
	function T() {
		E(), o = !0, a !== i && (a = i, l(a.object));
	}
	function E() {
		i.geometry = null, i.program = null, i.wireframe = !1;
	}
	return {
		setup: s,
		reset: T,
		resetDefaultState: E,
		dispose: x,
		releaseStatesOfGeometry: S,
		releaseStatesOfObject: w,
		releaseStatesOfProgram: C,
		initAttributes: h,
		enableAttribute: g,
		disableUnusedAttributes: v
	};
}
function jc(e, t, n) {
	let r;
	function i(e) {
		r = e;
	}
	function a(t, i) {
		e.drawArrays(r, t, i), n.update(i, r, 1);
	}
	function o(t, i, a) {
		a !== 0 && (e.drawArraysInstanced(r, t, i, a), n.update(i, r, a));
	}
	function s(e, i, a) {
		if (a === 0) return;
		t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, e, 0, i, 0, a);
		let o = 0;
		for (let e = 0; e < a; e++) o += i[e];
		n.update(o, r, 1);
	}
	this.setMode = i, this.render = a, this.renderInstances = o, this.renderMultiDraw = s;
}
function Mc(e, t, n, r) {
	let i;
	function a() {
		if (i !== void 0) return i;
		if (t.has("EXT_texture_filter_anisotropic") === !0) {
			let n = t.get("EXT_texture_filter_anisotropic");
			i = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
		} else i = 0;
		return i;
	}
	function o(t) {
		return t === 1023 || r.convert(t) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT);
	}
	function s(n) {
		let i = n === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
		return !(n !== 1009 && n !== 1015 && !i && r.convert(n) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE));
	}
	function c(t) {
		if (t === "highp") {
			if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
			t = "mediump";
		}
		return t === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
	}
	let l = n.precision === void 0 ? "highp" : n.precision, u = c(l);
	u !== l && (V("WebGLRenderer:", l, "not supported, using", u, "instead."), l = u);
	let d = n.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), f = n.logarithmicDepthBuffer === !0 && d === !1;
	n.reversedDepthBuffer === !0 && d === !1 && V("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), n.logarithmicDepthBuffer === !0 && d === !0 && V("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
	let p = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), m = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS), h = e.getParameter(e.MAX_TEXTURE_SIZE), g = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE), _ = e.getParameter(e.MAX_VERTEX_ATTRIBS), v = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS), y = e.getParameter(e.MAX_VARYING_VECTORS), b = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS), x = e.getParameter(e.MAX_SAMPLES), S = e.getParameter(e.SAMPLES);
	return {
		isWebGL2: !0,
		getMaxAnisotropy: a,
		getMaxPrecision: c,
		textureFormatReadable: o,
		textureTypeReadable: s,
		precision: l,
		logarithmicDepthBuffer: f,
		reversedDepthBuffer: d,
		maxTextures: p,
		maxVertexTextures: m,
		maxTextureSize: h,
		maxCubemapSize: g,
		maxAttributes: _,
		maxVertexUniforms: v,
		maxVaryings: y,
		maxFragmentUniforms: b,
		maxSamples: x,
		samples: S
	};
}
function Nc(e) {
	let t = this, n = null, r = 0, i = !1, a = !1, o = new Ti(), s = new K(), c = {
		value: null,
		needsUpdate: !1
	};
	this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e, t) {
		let n = e.length !== 0 || t || r !== 0 || i;
		return i = t, r = e.length, n;
	}, this.beginShadows = function() {
		a = !0, u(null);
	}, this.endShadows = function() {
		a = !1;
	}, this.setGlobalState = function(e, t) {
		n = u(e, t, 0);
	}, this.setState = function(t, o, s) {
		let d = t.clippingPlanes, f = t.clipIntersection, p = t.clipShadows, m = e.get(t);
		if (!i || d === null || d.length === 0 || a && !p) a ? u(null) : l();
		else {
			let e = a ? 0 : r, t = e * 4, i = m.clippingState || null;
			c.value = i, i = u(d, o, t, s);
			for (let e = 0; e !== t; ++e) i[e] = n[e];
			m.clippingState = i, this.numIntersection = f ? this.numPlanes : 0, this.numPlanes += e;
		}
	};
	function l() {
		c.value !== n && (c.value = n, c.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0;
	}
	function u(e, n, r, i) {
		let a = e === null ? 0 : e.length, l = null;
		if (a !== 0) {
			if (l = c.value, i !== !0 || l === null) {
				let t = r + a * 4, i = n.matrixWorldInverse;
				s.getNormalMatrix(i), (l === null || l.length < t) && (l = new Float32Array(t));
				for (let t = 0, n = r; t !== a; ++t, n += 4) o.copy(e[t]).applyMatrix4(i, s), o.normal.toArray(l, n), l[n + 3] = o.constant;
			}
			c.value = l, c.needsUpdate = !0;
		}
		return t.numPlanes = a, t.numIntersection = 0, l;
	}
}
var Pc = 256, Fc = 3, Ic = 20, Lc = 256, Rc = 16, zc = 3, Bc = /*@__PURE__*/ new G(), Vc = /*@__PURE__*/ new J(), Hc = class e {
	constructor(e) {
		this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new hc(e, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
	}
	fromScene(e, t = 0, n = .1, r = 100, i = {}) {
		let { size: a = 256, position: o = Bc } = i, s = this._renderer;
		this._setSize(a);
		let c = this._allocateTarget(), l = this._getSourceTarget(!0);
		t > 0 && (l.texture.mipmapsAutoUpdate = !1);
		let u = s.autoClear, d = s.autoClearColor, f = s.autoClearDepth, p = s.autoClearStencil, m = e.background;
		s.autoClear = !0, s.autoClearColor = !0, s.autoClearDepth = !0, s.autoClearStencil = !0, m === null && (e.background = s.getClearColor(Vc));
		let h = new Us(n, r, l);
		return h.position.copy(o), h.update(s, e), s.autoClear = u, s.autoClearColor = d, s.autoClearDepth = f, s.autoClearStencil = p, e.background = m, t > 0 && (l.texture.mipmapsAutoUpdate = !0, this._blur(c, t)), this._applyPMREM(c), c;
	}
	fromEquirectangular(e, t = null) {
		return this._fromTexture(e, t);
	}
	fromCubemap(e, t = null) {
		return this._fromTexture(e, t);
	}
	compileCubemapShader() {
		this._cubeMapGenerator.compileCubemapShader();
	}
	compileEquirectangularShader() {
		this._cubeMapGenerator.compileEquirectangularShader();
	}
	dispose() {
		this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._cubeMapGenerator.dispose();
	}
	static lodToRoughness(e, t) {
		return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
	}
	_setSize(e) {
		this._cubeSize = Math.max(Pc, on(e));
	}
	_fromTexture(e, t) {
		e.mapping === 301 || e.mapping === 302 ? this._setSize(e.image.length === 0 ? Pc : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
		let n = t || this._allocateTarget();
		return this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(n), n;
	}
	_allocateTarget() {
		let e = this._cubeSize, t = gc(e, !1, !1), n = Math.log2(e) - Fc;
		for (let r = 0; r <= n; r++) t.texture.mipmaps.push({
			width: e >> r,
			height: e >> r
		});
		return t.texture.name = "PMREM", t.texture.isPMREMTexture = !0, t;
	}
	_getSourceTarget(e = !1) {
		let t = this._cubeSize, n = this._sourceTarget;
		return (n === null || n.width !== t || e && n.depthBuffer === !1) && (n !== null && n.dispose(), this._sourceTarget = gc(t, !0, e)), this._sourceTarget;
	}
	_applyPMREM(t) {
		this._ggxMaterial === null && (this._ggxMaterial = Uc(), this._integrationMaterial = Wc());
		let n = this._cubeSize, r = t.texture.mipmaps.length - 1, i = this._ggxMaterial.uniforms;
		i.envMap.value = this._sourceTarget.texture;
		let a = this._integrationMaterial.uniforms;
		a.envMap.value = this._sourceTarget.texture, a.sourceLod.value = Math.log2(n / Rc);
		for (let o = 0; o <= r; o++) {
			let s = e.lodToRoughness(o, r);
			if (o > r - zc) a.roughness.value = s, this._cubeMapGenerator.render(t, o, this._integrationMaterial);
			else {
				let e = s > 0 ? Math.log2(n) + .5 * Math.log2(6 / (Lc * s ** 4)) + .5 : 0;
				i.roughness.value = s, i.lodBias.value = e, this._cubeMapGenerator.render(t, o, this._ggxMaterial);
			}
		}
	}
	_blur(e, t) {
		this._blurMaterial === null && (this._blurMaterial = Gc());
		let n = this._blurMaterial, r = n.uniforms, i = this._sourceTarget;
		r.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, r.envMap.value = i.texture, this._cubeMapGenerator.render(e, 0, n), r.envMap.value = e.texture, this._cubeMapGenerator.render(i, 0, n);
	}
};
function Uc() {
	return _c("PMREMGGXConvolution", {
		envMap: { value: null },
		roughness: { value: 0 },
		lodBias: { value: 0 }
	}, `

		#define GGX_SAMPLES ${Lc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Wc() {
	return _c("PMREMGGXIntegration", {
		envMap: { value: null },
		roughness: { value: 0 },
		sourceLod: { value: 0 },
		sourceSize: { value: Rc }
	}, "\n\n		varying vec3 vWorldDirection;\n\n		uniform samplerCube envMap;\n		uniform float roughness;\n		uniform float sourceLod;\n		uniform int sourceSize;\n\n		void main() {\n\n			vec3 N = normalize( vWorldDirection );\n\n			float alpha = roughness * roughness;\n			float alpha2 = alpha * alpha;\n\n			float texelSize = 2.0 / float( sourceSize );\n\n			vec3 prefilteredColor = vec3( 0.0 );\n			float totalWeight = 0.0;\n\n			// Pair opposite texels: only the one in N's hemisphere contributes.\n			for ( int face = 0; face < 3; face ++ ) {\n\n				for ( int y = 0; y < sourceSize; y ++ ) {\n\n					for ( int x = 0; x < sourceSize; x ++ ) {\n\n						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;\n						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );\n\n						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );\n						float NdotL = dot( N, texelDirection );\n						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;\n						NdotL = abs( NdotL ) * invDistance;\n\n						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors\n						// in the GGX distribution and texel solid angle cancel when normalized.\n						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;\n						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );\n\n						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;\n						totalWeight += weight;\n\n					}\n\n				}\n\n			}\n\n			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );\n\n		}\n	");
}
function Gc() {
	return _c("PMREMSphericalGaussianBlur", {
		envMap: { value: null },
		sigma: { value: 0 }
	}, `

		#define SAMPLES ${Ic}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function Kc(e) {
	let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r = null;
	function i(e, t = !1) {
		return e == null ? null : t ? o(e) : a(e);
	}
	function a(n) {
		if (n && n.isTexture) {
			let r = n.mapping;
			if (r === 303 || r === 304) {
				if (t.has(n)) {
					let e = t.get(n).texture;
					return s(e, n.mapping);
				}
				{
					let r = n.image;
					if (r && r.height > 0) {
						let i = new mc(r.height);
						return i.fromEquirectangularTexture(e, n), t.set(n, i), n.addEventListener("dispose", l), s(i.texture, n.mapping);
					}
					return null;
				}
			}
		}
		return n;
	}
	function o(t) {
		if (t && t.isTexture && t.isPMREMTexture !== !0) {
			let i = t.mapping, a = i === 303 || i === 304, o = i === 301 || i === 302;
			if (a || o) {
				let i = n.get(t), s = i === void 0 ? 0 : i.texture.pmremVersion;
				if (t.isRenderTargetTexture && t.pmremVersion !== s) return r === null && (r = new Hc(e)), i = a ? r.fromEquirectangular(t, i) : r.fromCubemap(t, i), i.texture.pmremVersion = t.pmremVersion, n.set(t, i), i.texture;
				if (i !== void 0) return i.texture;
				{
					let s = t.image;
					return a && s && s.height > 0 || o && s && c(s) ? (r === null && (r = new Hc(e)), i = a ? r.fromEquirectangular(t) : r.fromCubemap(t), i.texture.pmremVersion = t.pmremVersion, n.set(t, i), t.addEventListener("dispose", u), i.texture) : null;
				}
			}
		}
		return t;
	}
	function s(e, t) {
		return t === 303 ? e.mapping = 301 : t === 304 && (e.mapping = 302), e;
	}
	function c(e) {
		let t = 0;
		for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
		return t === 6;
	}
	function l(e) {
		let n = e.target;
		n.removeEventListener("dispose", l);
		let r = t.get(n);
		r !== void 0 && (t.delete(n), r.dispose());
	}
	function u(e) {
		let t = e.target;
		t.removeEventListener("dispose", u);
		let r = n.get(t);
		r !== void 0 && (n.delete(t), r.dispose());
	}
	function d() {
		t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r !== null && (r.dispose(), r = null);
	}
	return {
		get: i,
		dispose: d
	};
}
function qc(e) {
	let t = {};
	function n(n) {
		if (t[n] !== void 0) return t[n];
		let r = e.getExtension(n);
		return t[n] = r, r;
	}
	return {
		has: function(e) {
			return n(e) !== null;
		},
		init: function() {
			n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent");
		},
		get: function(e) {
			let t = n(e);
			return t === null && Pt("WebGLRenderer: " + e + " extension not supported."), t;
		}
	};
}
function Jc(e, t, n, r) {
	let i = {}, a = /* @__PURE__ */ new WeakMap(), o = new FinalizationRegistry((e) => delete i[e]);
	function s(e) {
		c(e.target);
	}
	function c(e) {
		e.index !== null && t.remove(e.index);
		for (let n in e.attributes) t.remove(e.attributes[n]);
		e.removeEventListener("dispose", s), delete i[e.id], o.unregister(e);
		let c = a.get(e);
		c && (t.remove(c), a.delete(e)), r.releaseStatesOfGeometry(e), e.isInstancedBufferGeometry === !0 && delete e._maxInstanceCount, n.memory.geometries--;
	}
	function l(e, t) {
		return i[t.id] === void 0 && (t.addEventListener("dispose", s), i[t.id] = new WeakRef(t), o.register(t, t.id, t), n.memory.geometries++), t;
	}
	function u(n) {
		let r = n.attributes;
		for (let n in r) t.update(r[n], e.ARRAY_BUFFER);
	}
	function d(e) {
		let n = e.index, r = e.attributes.position, i = 0;
		if (r === void 0) return;
		let o = n === null ? r.count - 1 : n.count, s = new (r.count >= 65535 ? ni : ti)(Math.ceil(o / 3) * 6, 1), c = s.array;
		if (n !== null) {
			let e = n.array;
			i = n.version;
			for (let t = 0, n = 0; t < o; t += 3) {
				let r = e[t + 0], i = e[t + 1], a = e[t + 2];
				c[n++] = r, c[n++] = i, c[n++] = i, c[n++] = a, c[n++] = a, c[n++] = r;
			}
		} else {
			i = r.version;
			for (let e = 0, t = 0; e < o; e += 3) {
				let n = e + 0, r = e + 1, i = e + 2;
				c[t++] = n, c[t++] = r, c[t++] = r, c[t++] = i, c[t++] = i, c[t++] = n;
			}
		}
		s.version = i;
		let l = a.get(e);
		l && t.remove(l), a.set(e, s);
	}
	function f(e) {
		let t = a.get(e);
		if (t) {
			let n = e.index;
			n !== null && t.version < n.version && d(e);
		} else d(e);
		return a.get(e);
	}
	function p() {
		for (let e in i) {
			let t = i[e].deref();
			t !== void 0 && c(t);
		}
	}
	return {
		get: l,
		update: u,
		getWireframeAttribute: f,
		dispose: p
	};
}
function Yc(e, t, n) {
	let r;
	function i(e) {
		r = e;
	}
	let a, o;
	function s(e) {
		a = e.type, o = e.bytesPerElement;
	}
	function c(t, i) {
		e.drawElements(r, i, a, t * o), n.update(i, r, 1);
	}
	function l(t, i, s) {
		s !== 0 && (e.drawElementsInstanced(r, i, a, t * o, s), n.update(i, r, s));
	}
	function u(e, i, o) {
		if (o === 0) return;
		t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, i, 0, a, e, 0, o);
		let s = 0;
		for (let e = 0; e < o; e++) s += i[e];
		n.update(s, r, 1);
	}
	this.setMode = i, this.setIndex = s, this.render = c, this.renderInstances = l, this.renderMultiDraw = u;
}
function Xc(e) {
	let t = {
		geometries: 0,
		textures: 0
	}, n = {
		frame: 0,
		calls: 0,
		triangles: 0,
		points: 0,
		lines: 0
	};
	function r(t, r, i) {
		switch (n.calls++, r) {
			case e.TRIANGLES:
				n.triangles += t / 3 * i;
				break;
			case e.LINES:
				n.lines += t / 2 * i;
				break;
			case e.LINE_STRIP:
				n.lines += i * (t - 1);
				break;
			case e.LINE_LOOP:
				n.lines += i * t;
				break;
			case e.POINTS:
				n.points += i * t;
				break;
			default: H("WebGLInfo: Unknown draw mode:", r);
		}
	}
	function i() {
		n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
	}
	return {
		memory: t,
		render: n,
		programs: null,
		autoReset: !0,
		reset: i,
		update: r
	};
}
function Zc(e, t, n) {
	let r = /* @__PURE__ */ new WeakMap(), i = new kn();
	function a(a, o, s) {
		let c = a.morphTargetInfluences, l = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = l === void 0 ? 0 : l.length, d = r.get(o);
		if (d === void 0 || d.count !== u) {
			d !== void 0 && d.texture.dispose();
			let e = o.morphAttributes.position !== void 0, n = o.morphAttributes.normal !== void 0, a = o.morphAttributes.color !== void 0, s = o.morphAttributes.position || [], c = o.morphAttributes.normal || [], l = o.morphAttributes.color || [], f = 0;
			e === !0 && (f = 1), n === !0 && (f = 2), a === !0 && (f = 3);
			let p = o.attributes.position.count * f, m = 1;
			p > t.maxTextureSize && (m = Math.ceil(p / t.maxTextureSize), p = t.maxTextureSize);
			let h = new Float32Array(p * m * 4 * u), g = new Mn(h, p, m, u);
			g.type = _e, g.needsUpdate = !0;
			let _ = f * 4;
			for (let t = 0; t < u; t++) {
				let r = s[t], o = c[t], u = l[t], d = p * m * 4 * t;
				for (let t = 0; t < r.count; t++) {
					let s = t * _;
					e === !0 && (i.fromBufferAttribute(r, t), h[d + s + 0] = i.x, h[d + s + 1] = i.y, h[d + s + 2] = i.z, h[d + s + 3] = 0), n === !0 && (i.fromBufferAttribute(o, t), h[d + s + 4] = i.x, h[d + s + 5] = i.y, h[d + s + 6] = i.z, h[d + s + 7] = 0), a === !0 && (i.fromBufferAttribute(u, t), h[d + s + 8] = i.x, h[d + s + 9] = i.y, h[d + s + 10] = i.z, h[d + s + 11] = u.itemSize === 4 ? i.w : 1);
				}
			}
			d = {
				count: u,
				texture: g,
				size: new W(p, m)
			}, r.set(o, d);
			function v() {
				g.dispose(), r.delete(o), o.removeEventListener("dispose", v);
			}
			o.addEventListener("dispose", v);
		}
		if (a.isInstancedMesh === !0 && a.morphTexture !== null) s.getUniforms().setValue(e, "morphTexture", a.morphTexture, n);
		else {
			let t = 0;
			for (let e = 0; e < c.length; e++) t += c[e];
			let n = o.morphTargetsRelative ? 1 : 1 - t;
			s.getUniforms().setValue(e, "morphTargetBaseInfluence", n), s.getUniforms().setValue(e, "morphTargetInfluences", c);
		}
		s.getUniforms().setValue(e, "morphTargetsTexture", d.texture, n), s.getUniforms().setValue(e, "morphTargetsTextureSize", d.size);
	}
	return { update: a };
}
function Qc(e, t, n, r, i) {
	let a = /* @__PURE__ */ new WeakMap();
	function o(r) {
		let o = i.render.frame, s = r.geometry, l = t.get(r, s);
		if (a.get(l) !== o && (t.update(l), a.set(l, o)), r.isInstancedMesh && (r.hasEventListener("dispose", c) === !1 && r.addEventListener("dispose", c), a.get(r) !== o && (n.update(r.instanceMatrix, e.ARRAY_BUFFER), r.instanceColor !== null && n.update(r.instanceColor, e.ARRAY_BUFFER), a.set(r, o))), r.isSkinnedMesh) {
			let e = r.skeleton;
			a.get(e) !== o && (e.update(), a.set(e, o));
		}
		return l;
	}
	function s() {
		a = /* @__PURE__ */ new WeakMap();
	}
	function c(e) {
		let t = e.target;
		t.removeEventListener("dispose", c), r.releaseStatesOfObject(t), n.remove(t.instanceMatrix), t.instanceColor !== null && n.remove(t.instanceColor);
	}
	return {
		update: o,
		dispose: s
	};
}
var $c = {
	1: "LINEAR_TONE_MAPPING",
	2: "REINHARD_TONE_MAPPING",
	3: "CINEON_TONE_MAPPING",
	4: "ACES_FILMIC_TONE_MAPPING",
	6: "AGX_TONE_MAPPING",
	7: "NEUTRAL_TONE_MAPPING",
	5: "CUSTOM_TONE_MAPPING"
};
function el(e, t, n, r, i, a) {
	let o = new jn(t, n, {
		type: e,
		depthBuffer: i,
		stencilBuffer: a,
		samples: r ? 4 : 0,
		storeMultisampledDepthBuffer: !1,
		storeMultisampledStencilBuffer: !1,
		resolveDepthBuffer: !1,
		resolveStencilBuffer: !1
	}), s = null, c = null, l = null, u = new _i();
	u.setAttribute("position", new ri([
		-1,
		3,
		0,
		-1,
		-1,
		0,
		3,
		-1,
		0
	], 3)), u.setAttribute("uv", new ri([
		0,
		2,
		0,
		0,
		2,
		0
	], 2));
	let d = new $o({
		uniforms: { tDiffuse: { value: null } },
		vertexShader: "\n			precision highp float;\n\n			uniform mat4 modelViewMatrix;\n			uniform mat4 projectionMatrix;\n\n			attribute vec3 position;\n			attribute vec2 uv;\n\n			varying vec2 vUv;\n\n			void main() {\n				vUv = uv;\n				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n			}",
		fragmentShader: "\n			precision highp float;\n\n			uniform sampler2D tDiffuse;\n\n			varying vec2 vUv;\n\n			#include <tonemapping_pars_fragment>\n			#include <colorspace_pars_fragment>\n\n			void main() {\n				gl_FragColor = texture2D( tDiffuse, vUv );\n\n				#ifdef LINEAR_TONE_MAPPING\n					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n				#elif defined( REINHARD_TONE_MAPPING )\n					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n				#elif defined( CINEON_TONE_MAPPING )\n					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n				#elif defined( ACES_FILMIC_TONE_MAPPING )\n					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n				#elif defined( AGX_TONE_MAPPING )\n					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n				#elif defined( NEUTRAL_TONE_MAPPING )\n					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n				#elif defined( CUSTOM_TONE_MAPPING )\n					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );\n				#endif\n\n				#ifdef SRGB_TRANSFER\n					gl_FragColor = sRGBTransferOETF( gl_FragColor );\n				#endif\n			}",
		depthTest: !1,
		depthWrite: !1
	}), f = new pa(u, d), p = new Ls(-1, 1, 1, -1, 0, 1), m = null, h = null, g = !1, _, v = null, y = [], b = !1, x = performance.now();
	this.setSize = function(e, t) {
		o.setSize(e, t), s !== null && s.setSize(e, t), c !== null && c.setSize(e, t);
		for (let n = 0; n < y.length; n++) {
			let r = y[n];
			r.setSize && r.setSize(e, t);
		}
	}, this.setEffects = function(e) {
		y = e, b = y.length > 0 && y[0].isRenderPass === !0;
		let t = o.width, n = o.height;
		y.length > 0 && s === null && (s = new jn(t, n, {
			type: ve,
			depthBuffer: !1,
			stencilBuffer: !1
		}), c = new jn(t, n, {
			type: ve,
			depthBuffer: !1,
			stencilBuffer: !1
		}));
		let r = i === !0 && y.some((e) => e.needsDepthTexture === !0);
		r !== (o.depthTexture !== null) && (r === !0 && l === null && (l = new Ka(t, n), a === !0 && (l.format = Oe, l.type = xe)), o.dispose(), o.depthTexture = r ? l : null, o.resolveDepthBuffer = r, o.storeMultisampledDepthBuffer = r);
		for (let e = 0; e < y.length; e++) {
			let i = y[e];
			i.setSize && i.setSize(t, n), r && i.needsDepthTexture === !0 && i.setDepthTexture && i.setDepthTexture(l);
		}
	}, this.begin = function(e, t) {
		if (g || e.toneMapping === 0 && y.length === 0) return !1;
		if (v = t, t !== null) {
			let e = t.width, n = t.height;
			(o.width !== e || o.height !== n) && this.setSize(e, n);
		}
		return b === !1 && e.setRenderTarget(o), _ = e.toneMapping, e.toneMapping = 0, !0;
	}, this.hasRenderPass = function() {
		return b;
	}, this.end = function(e) {
		e.toneMapping = _, g = !0;
		let t = performance.now(), n = (t - x) / 1e3;
		x = t;
		let r = o, i = s;
		for (let t = 0; t < y.length; t++) {
			let a = y[t];
			a.enabled !== !1 && (a.render(e, i, r, n), a.needsSwap !== !1 && (r = i, i = i === s ? c : s));
		}
		if (m !== e.outputColorSpace || h !== e.toneMapping) {
			m = e.outputColorSpace, h = e.toneMapping, d.defines = {}, q.getTransfer(m) === "srgb" && (d.defines.SRGB_TRANSFER = "");
			let t = $c[h];
			t && (d.defines[t] = ""), d.needsUpdate = !0;
		}
		d.uniforms.tDiffuse.value = r.texture, e.setRenderTarget(v), e.render(f, p), v = null, g = !1;
	}, this.isCompositing = function() {
		return g;
	}, this.dispose = function() {
		o.dispose(), s !== null && s.dispose(), c !== null && c.dispose(), l !== null && l.dispose(), u.dispose(), d.dispose();
	};
}
var tl = /*@__PURE__*/ new On(), nl = /*@__PURE__*/ new Ka(1, 1), rl = /*@__PURE__*/ new qa(1), il = /*@__PURE__*/ new Mn(), al = /*@__PURE__*/ new Nn(), ol = /*@__PURE__*/ new Wa(), sl = [], cl = [], ll = /* @__PURE__ */ new Float32Array(16), ul = /* @__PURE__ */ new Float32Array(9), dl = /* @__PURE__ */ new Float32Array(4);
function fl(e, t, n) {
	let r = e[0];
	if (r <= 0 || r > 0) return e;
	let i = t * n, a = sl[i];
	if (a === void 0 && (a = new Float32Array(i), sl[i] = a), t !== 0) {
		r.toArray(a, 0);
		for (let r = 1, i = 0; r !== t; ++r) i += n, e[r].toArray(a, i);
	}
	return a;
}
function pl(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function ml(e, t) {
	for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function hl(e, t) {
	let n = cl[t];
	n === void 0 && (n = new Int32Array(t), cl[t] = n);
	for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
	return n;
}
function gl(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function _l(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pl(n, t)) return;
		e.uniform2fv(this.addr, t), ml(n, t);
	}
}
function vl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else if (t.r !== void 0) (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
	else {
		if (pl(n, t)) return;
		e.uniform3fv(this.addr, t), ml(n, t);
	}
}
function yl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pl(n, t)) return;
		e.uniform4fv(this.addr, t), ml(n, t);
	}
}
function bl(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pl(n, t)) return;
		e.uniformMatrix2fv(this.addr, !1, t), ml(n, t);
	} else {
		if (pl(n, r)) return;
		dl.set(r), e.uniformMatrix2fv(this.addr, !1, dl), ml(n, r);
	}
}
function xl(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pl(n, t)) return;
		e.uniformMatrix3fv(this.addr, !1, t), ml(n, t);
	} else {
		if (pl(n, r)) return;
		ul.set(r), e.uniformMatrix3fv(this.addr, !1, ul), ml(n, r);
	}
}
function Sl(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (pl(n, t)) return;
		e.uniformMatrix4fv(this.addr, !1, t), ml(n, t);
	} else {
		if (pl(n, r)) return;
		ll.set(r), e.uniformMatrix4fv(this.addr, !1, ll), ml(n, r);
	}
}
function Cl(e, t) {
	let n = this.cache;
	t = Number(t), n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function wl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pl(n, t)) return;
		e.uniform2iv(this.addr, t), ml(n, t);
	}
}
function Tl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (pl(n, t)) return;
		e.uniform3iv(this.addr, t), ml(n, t);
	}
}
function El(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pl(n, t)) return;
		e.uniform4iv(this.addr, t), ml(n, t);
	}
}
function Dl(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function Ol(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (pl(n, t)) return;
		e.uniform2uiv(this.addr, t), ml(n, t);
	}
}
function kl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (pl(n, t)) return;
		e.uniform3uiv(this.addr, t), ml(n, t);
	}
}
function Al(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (pl(n, t)) return;
		e.uniform4uiv(this.addr, t), ml(n, t);
	}
}
function jl(e) {
	return e.version === 0 && (e.compareFunction = 519, e.needsUpdate = !0), e;
}
function Ml(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i);
	let a;
	a = this.type === e.SAMPLER_2D_SHADOW ? jl(nl) : tl, n.setTexture2D(t || a, i);
}
function Nl(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture3D(t || al, i);
}
function Pl(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i);
	let a;
	a = this.type === e.SAMPLER_CUBE_SHADOW ? jl(rl) : ol, n.setTextureCube(t || a, i);
}
function Fl(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture2DArray(t || il, i);
}
function Il(e) {
	switch (e) {
		case 5126: return gl;
		case 35664: return _l;
		case 35665: return vl;
		case 35666: return yl;
		case 35674: return bl;
		case 35675: return xl;
		case 35676: return Sl;
		case 5124:
		case 35670: return Cl;
		case 35667:
		case 35671: return wl;
		case 35668:
		case 35672: return Tl;
		case 35669:
		case 35673: return El;
		case 5125: return Dl;
		case 36294: return Ol;
		case 36295: return kl;
		case 36296: return Al;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Ml;
		case 35679:
		case 36299:
		case 36307: return Nl;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return Pl;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return Fl;
	}
}
function Ll(e, t) {
	e.uniform1fv(this.addr, t);
}
function Rl(e, t) {
	let n = fl(t, this.size, 2);
	e.uniform2fv(this.addr, n);
}
function zl(e, t) {
	let n = fl(t, this.size, 3);
	e.uniform3fv(this.addr, n);
}
function Bl(e, t) {
	let n = fl(t, this.size, 4);
	e.uniform4fv(this.addr, n);
}
function Vl(e, t) {
	let n = fl(t, this.size, 4);
	e.uniformMatrix2fv(this.addr, !1, n);
}
function Hl(e, t) {
	let n = fl(t, this.size, 9);
	e.uniformMatrix3fv(this.addr, !1, n);
}
function Ul(e, t) {
	let n = fl(t, this.size, 16);
	e.uniformMatrix4fv(this.addr, !1, n);
}
function Wl(e, t) {
	e.uniform1iv(this.addr, t);
}
function Gl(e, t) {
	e.uniform2iv(this.addr, t);
}
function Kl(e, t) {
	e.uniform3iv(this.addr, t);
}
function ql(e, t) {
	e.uniform4iv(this.addr, t);
}
function Jl(e, t) {
	e.uniform1uiv(this.addr, t);
}
function Yl(e, t) {
	e.uniform2uiv(this.addr, t);
}
function Xl(e, t) {
	e.uniform3uiv(this.addr, t);
}
function Zl(e, t) {
	e.uniform4uiv(this.addr, t);
}
function Ql(e, t, n) {
	let r = this.cache, i = t.length, a = hl(n, i);
	pl(r, a) || (e.uniform1iv(this.addr, a), ml(r, a));
	let o;
	o = this.type === e.SAMPLER_2D_SHADOW ? jl(nl) : tl;
	for (let e = 0; e !== i; ++e) n.setTexture2D(t[e] || o, a[e]);
}
function $l(e, t, n) {
	let r = this.cache, i = t.length, a = hl(n, i);
	pl(r, a) || (e.uniform1iv(this.addr, a), ml(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture3D(t[e] || al, a[e]);
}
function eu(e, t, n) {
	let r = this.cache, i = t.length, a = hl(n, i);
	pl(r, a) || (e.uniform1iv(this.addr, a), ml(r, a));
	let o;
	o = this.type === e.SAMPLER_CUBE_SHADOW ? jl(rl) : ol;
	for (let e = 0; e !== i; ++e) n.setTextureCube(t[e] || o, a[e]);
}
function tu(e, t, n) {
	let r = this.cache, i = t.length, a = hl(n, i);
	pl(r, a) || (e.uniform1iv(this.addr, a), ml(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2DArray(t[e] || il, a[e]);
}
function nu(e) {
	switch (e) {
		case 5126: return Ll;
		case 35664: return Rl;
		case 35665: return zl;
		case 35666: return Bl;
		case 35674: return Vl;
		case 35675: return Hl;
		case 35676: return Ul;
		case 5124:
		case 35670: return Wl;
		case 35667:
		case 35671: return Gl;
		case 35668:
		case 35672: return Kl;
		case 35669:
		case 35673: return ql;
		case 5125: return Jl;
		case 36294: return Yl;
		case 36295: return Xl;
		case 36296: return Zl;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Ql;
		case 35679:
		case 36299:
		case 36307: return $l;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return eu;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return tu;
	}
}
var ru = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = Il(t.type);
	}
}, iu = class {
	constructor(e, t, n) {
		this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = nu(t.type);
	}
}, au = class {
	constructor(e) {
		this.id = e, this.seq = [], this.map = {};
	}
	setValue(e, t, n) {
		let r = this.seq;
		for (let i = 0, a = r.length; i !== a; ++i) {
			let a = r[i];
			a.setValue(e, t[a.id], n);
		}
	}
}, ou = /(\w+)(\])?(\[|\.)?/g;
function su(e, t) {
	e.seq.push(t), e.map[t.id] = t;
}
function cu(e, t, n) {
	let r = e.name, i = r.length;
	for (ou.lastIndex = 0;;) {
		let a = ou.exec(r), o = ou.lastIndex, s = a[1], c = a[2] === "]", l = a[3];
		if (c && (s |= 0), l === void 0 || l === "[" && o + 2 === i) {
			su(n, l === void 0 ? new ru(s, e, t) : new iu(s, e, t));
			break;
		}
		{
			let e = n.map[s];
			e === void 0 && (e = new au(s), su(n, e)), n = e;
		}
	}
}
var lu = class {
	constructor(e, t) {
		this.seq = [], this.map = {};
		let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
		for (let r = 0; r < n; ++r) {
			let n = e.getActiveUniform(t, r);
			cu(n, e.getUniformLocation(t, n.name), this);
		}
		let r = [], i = [];
		for (let t of this.seq) t.type === e.SAMPLER_2D_SHADOW || t.type === e.SAMPLER_CUBE_SHADOW || t.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(t) : i.push(t);
		r.length > 0 && (this.seq = r.concat(i));
	}
	setValue(e, t, n, r) {
		let i = this.map[t];
		i !== void 0 && i.setValue(e, n, r);
	}
	setOptional(e, t, n) {
		let r = t[n];
		r !== void 0 && this.setValue(e, n, r);
	}
	static upload(e, t, n, r) {
		for (let i = 0, a = t.length; i !== a; ++i) {
			let a = t[i], o = n[a.id];
			o.needsUpdate !== !1 && a.setValue(e, o.value, r);
		}
	}
	static seqWithValue(e, t) {
		let n = [];
		for (let r = 0, i = e.length; r !== i; ++r) {
			let i = e[r];
			i.id in t && n.push(i);
		}
		return n;
	}
};
function uu(e, t, n) {
	let r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
var du = 37297, fu = 0;
function pu(e, t) {
	let n = e.split("\n"), r = [], i = Math.max(t - 6, 0), a = Math.min(t + 6, n.length);
	for (let e = i; e < a; e++) {
		let i = e + 1;
		r.push(`${i === t ? ">" : " "} ${i}: ${n[e]}`);
	}
	return r.join("\n");
}
var mu = /*@__PURE__*/ new K();
function hu(e) {
	q._getMatrix(mu, q.workingColorSpace, e);
	let t = `mat3( ${mu.elements.map((e) => e.toFixed(4))} )`;
	switch (q.getTransfer(e)) {
		case St: return [t, "LinearTransferOETF"];
		case Ct: return [t, "sRGBTransferOETF"];
		default: return V("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
	}
}
function gu(e, t, n) {
	let r = e.getShaderParameter(t, e.COMPILE_STATUS), i = (e.getShaderInfoLog(t) || "").trim();
	if (r && i === "") return "";
	let a = /ERROR: 0:(\d+)/.exec(i);
	if (a) {
		let r = parseInt(a[1]);
		return n.toUpperCase() + "\n\n" + i + "\n\n" + pu(e.getShaderSource(t), r);
	}
	return i;
}
function _u(e, t) {
	let n = hu(t);
	return [
		`vec4 ${e}( vec4 value ) {`,
		`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,
		"}"
	].join("\n");
}
var vu = {
	1: "Linear",
	2: "Reinhard",
	3: "Cineon",
	4: "ACESFilmic",
	6: "AgX",
	7: "Neutral",
	5: "Custom"
};
function yu(e, t) {
	let n = vu[t];
	return n === void 0 ? (V("WebGLProgram: Unsupported toneMapping:", t), "vec3 " + e + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
var bu = /*@__PURE__*/ new G();
function xu() {
	return q.getLuminanceCoefficients(bu), [
		"float luminance( const in vec3 rgb ) {",
		`	const vec3 weights = vec3( ${bu.x.toFixed(4)}, ${bu.y.toFixed(4)}, ${bu.z.toFixed(4)} );`,
		"	return dot( weights, rgb );",
		"}"
	].join("\n");
}
function Su(e) {
	return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Tu).join("\n");
}
function Cu(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r !== !1 && t.push("#define " + n + " " + r);
	}
	return t.join("\n");
}
function wu(e, t) {
	let n = {}, r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
	for (let i = 0; i < r; i++) {
		let r = e.getActiveAttrib(t, i), a = r.name, o = 1;
		r.type === e.FLOAT_MAT2 && (o = 2), r.type === e.FLOAT_MAT3 && (o = 3), r.type === e.FLOAT_MAT4 && (o = 4), n[a] = {
			type: r.type,
			location: e.getAttribLocation(t, a),
			locationSize: o
		};
	}
	return n;
}
function Tu(e) {
	return e !== "";
}
function Eu(e, t) {
	let n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
	return e.replace(/NUM_SUN_LIGHTS/g, t.numSunLights).replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function Du(e, t) {
	return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var Ou = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ku(e) {
	return e.replace(Ou, Au);
}
function Au(e, t) {
	let n = Y[t];
	if (n === void 0) throw Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
	return ku(n);
}
var ju = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Mu(e) {
	return e.replace(ju, Nu);
}
function Nu(e, t, n, r) {
	let i = "";
	for (let e = parseInt(t); e < parseInt(n); e++) i += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
	return i;
}
function Pu(e) {
	let t = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
	return e.precision === "highp" ? t += "\n#define HIGH_PRECISION" : e.precision === "mediump" ? t += "\n#define MEDIUM_PRECISION" : e.precision === "lowp" && (t += "\n#define LOW_PRECISION"), t;
}
var Fu = {
	1: "SHADOWMAP_TYPE_PCF",
	3: "SHADOWMAP_TYPE_VSM"
};
function Iu(e) {
	return Fu[e.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var Lu = { 302: "ENVMAP_MODE_REFRACTION" };
function Ru(e) {
	return e.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : Lu[e.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var zu = {
	0: "ENVMAP_BLENDING_MULTIPLY",
	1: "ENVMAP_BLENDING_MIX",
	2: "ENVMAP_BLENDING_ADD"
};
function Bu(e) {
	return e.envMap === !1 ? "ENVMAP_BLENDING_NONE" : zu[e.combine] || "ENVMAP_BLENDING_NONE";
}
function Vu(e, t, n, r) {
	let i = e.getContext(), a = n.defines, o = n.vertexShader, s = n.fragmentShader, c = Iu(n), l = n.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", u = Ru(n), d = Bu(n), f = Su(n), p = Cu(a), m = i.createProgram(), h, g, _ = n.glslVersion ? "#version " + n.glslVersion + "\n" : "";
	n.isRawShaderMaterial ? (h = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p
	].filter(Tu).join("\n"), h.length > 0 && (h += "\n"), g = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p
	].filter(Tu).join("\n"), g.length > 0 && (g += "\n")) : (h = [
		Pu(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p,
		n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
		n.batching ? "#define USE_BATCHING" : "",
		n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
		n.instancing ? "#define USE_INSTANCING" : "",
		n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
		n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + u : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.mapUv ? "#define MAP_UV " + n.mapUv : "",
		n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
		n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
		n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
		n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
		n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
		n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
		n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
		n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
		n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
		n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
		n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
		n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
		n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
		n.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + n.diffuseRoughnessMapUv : "",
		n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
		n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
		n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
		n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
		n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
		n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
		n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
		n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
		n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexNormals ? "#define HAS_NORMAL" : "",
		n.vertexColors ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.skinning ? "#define USE_SKINNING" : "",
		n.morphTargets ? "#define USE_MORPHTARGETS" : "",
		n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
		n.morphColors ? "#define USE_MORPHCOLORS" : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 modelMatrix;",
		"uniform mat4 modelViewMatrix;",
		"uniform mat4 projectionMatrix;",
		"uniform mat4 viewMatrix;",
		"uniform mat3 normalMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		"#ifdef USE_INSTANCING",
		"	attribute mat4 instanceMatrix;",
		"#endif",
		"#ifdef USE_INSTANCING_COLOR",
		"	attribute vec3 instanceColor;",
		"#endif",
		"#ifdef USE_INSTANCING_MORPH",
		"	uniform sampler2D morphTexture;",
		"#endif",
		"attribute vec3 position;",
		"attribute vec3 normal;",
		"attribute vec2 uv;",
		"#ifdef USE_UV1",
		"	attribute vec2 uv1;",
		"#endif",
		"#ifdef USE_UV2",
		"	attribute vec2 uv2;",
		"#endif",
		"#ifdef USE_UV3",
		"	attribute vec2 uv3;",
		"#endif",
		"#ifdef USE_TANGENT",
		"	attribute vec4 tangent;",
		"#endif",
		"#if defined( USE_COLOR_ALPHA )",
		"	attribute vec4 color;",
		"#elif defined( USE_COLOR )",
		"	attribute vec3 color;",
		"#endif",
		"#ifdef USE_SKINNING",
		"	attribute vec4 skinIndex;",
		"	attribute vec4 skinWeight;",
		"#endif",
		"\n"
	].filter(Tu).join("\n"), g = [
		Pu(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		p,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
		n.map ? "#define USE_MAP" : "",
		n.matcap ? "#define USE_MATCAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + l : "",
		n.envMap ? "#define " + u : "",
		n.envMap ? "#define " + d : "",
		n.envMapPMREM ? "#define ENVMAP_MAX_LOD " + n.envMapMaxLod + ".0" : "",
		n.envMapPMREM ? "#define ENVMAP_SIZE " + n.envMapSize + ".0" : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoat ? "#define USE_CLEARCOAT" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
		n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
		n.dispersion ? "#define USE_DISPERSION" : "",
		n.retroreflection ? "#define USE_RETROREFLECTION" : "",
		n.iridescence ? "#define USE_IRIDESCENCE" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaTest ? "#define USE_ALPHATEST" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.sheen ? "#define USE_SHEEN" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
		n.vertexAlphas || n.batchingColor ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.gradientMap ? "#define USE_GRADIENTMAP" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
		n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
		n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 viewMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		n.toneMapping === 0 ? "" : "#define TONE_MAPPING",
		n.toneMapping === 0 ? "" : Y.tonemapping_pars_fragment,
		n.toneMapping === 0 ? "" : yu("toneMapping", n.toneMapping),
		n.dithering ? "#define DITHERING" : "",
		n.opaque ? "#define OPAQUE" : "",
		Y.colorspace_pars_fragment,
		_u("linearToOutputTexel", n.outputColorSpace),
		xu(),
		n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
		"\n"
	].filter(Tu).join("\n")), o = ku(o), o = Eu(o, n), o = Du(o, n), s = ku(s), s = Eu(s, n), s = Du(s, n), o = Mu(o), s = Mu(s), n.isRawShaderMaterial !== !0 && (_ = "#version 300 es\n", h = [
		f,
		"#define attribute in",
		"#define varying out",
		"#define texture2D texture"
	].join("\n") + "\n" + h, g = [
		"#define varying in",
		n.glslVersion === "300 es" ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
		n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
		"#define gl_FragDepthEXT gl_FragDepth",
		"#define texture2D texture",
		"#define textureCube texture",
		"#define texture2DProj textureProj",
		"#define texture2DLodEXT textureLod",
		"#define texture2DProjLodEXT textureProjLod",
		"#define textureCubeLodEXT textureLod",
		"#define texture2DGradEXT textureGrad",
		"#define texture2DProjGradEXT textureProjGrad",
		"#define textureCubeGradEXT textureGrad"
	].join("\n") + "\n" + g);
	let v = _ + h + o, y = _ + g + s, b = uu(i, i.VERTEX_SHADER, v), x = uu(i, i.FRAGMENT_SHADER, y);
	i.attachShader(m, b), i.attachShader(m, x), n.index0AttributeName === void 0 ? n.hasPositionAttribute === !0 && i.bindAttribLocation(m, 0, "position") : i.bindAttribLocation(m, 0, n.index0AttributeName), i.linkProgram(m);
	function S(t) {
		if (e.debug.checkShaderErrors) {
			let n = i.getProgramInfoLog(m) || "", r = i.getShaderInfoLog(b) || "", a = i.getShaderInfoLog(x) || "", o = n.trim(), s = r.trim(), c = a.trim(), l = !0, u = !0;
			if (i.getProgramParameter(m, i.LINK_STATUS) === !1) {
				if (l = !1, typeof e.debug.onShaderError == "function") e.debug.onShaderError(i, m, b, x);
				else {
					let e = gu(i, b, "vertex"), n = gu(i, x, "fragment");
					H("WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(m, i.VALIDATE_STATUS) + "\n\nMaterial Name: " + t.name + "\nMaterial Type: " + t.type + "\n\nProgram Info Log: " + o + "\n" + e + "\n" + n);
				}
			} else o === "" ? (s === "" || c === "") && (u = !1) : V("WebGLProgram: Program Info Log:", o);
			u && (t.diagnostics = {
				runnable: l,
				programLog: o,
				vertexShader: {
					log: s,
					prefix: h
				},
				fragmentShader: {
					log: c,
					prefix: g
				}
			});
		}
		i.deleteShader(b), i.deleteShader(x), C = new lu(i, m), w = wu(i, m);
	}
	let C;
	this.getUniforms = function() {
		return C === void 0 && S(this), C;
	};
	let w;
	this.getAttributes = function() {
		return w === void 0 && S(this), w;
	};
	let T = n.rendererExtensionParallelShaderCompile === !1;
	return this.isReady = function() {
		return T === !1 && (T = i.getProgramParameter(m, du)), T;
	}, this.destroy = function() {
		r.releaseStatesOfProgram(this), i.deleteProgram(m), this.program = void 0;
	}, this.type = n.shaderType, this.name = n.shaderName, this.id = fu++, this.cacheKey = t, this.usedTimes = 1, this.program = m, this.vertexShader = b, this.fragmentShader = x, this;
}
var Hu = 0, Uu = class {
	constructor() {
		this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
	}
	update(e, t, n) {
		let r = this._getShaderCacheForMaterial(e);
		return r.has(t) === !1 && (r.add(t), t.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this;
	}
	remove(e) {
		let t = this.materialCache.get(e);
		for (let e of t) e.usedTimes--, e.usedTimes === 0 && this.shaderCache.delete(e.code);
		return this.materialCache.delete(e), this;
	}
	getVertexShaderStage(e) {
		return this._getShaderStage(e.vertexShader);
	}
	getFragmentShaderStage(e) {
		return this._getShaderStage(e.fragmentShader);
	}
	dispose() {
		this.shaderCache.clear(), this.materialCache.clear();
	}
	_getShaderCacheForMaterial(e) {
		let t = this.materialCache, n = t.get(e);
		return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
	}
	_getShaderStage(e) {
		let t = this.shaderCache, n = t.get(e);
		return n === void 0 && (n = new Wu(e), t.set(e, n)), n;
	}
}, Wu = class {
	constructor(e) {
		this.id = Hu++, this.code = e, this.usedTimes = 0;
	}
};
function Gu(e) {
	return e === 1030 || e === 37490 || e === 36285;
}
function Ku(e, t, n, r, i, a) {
	let o = new Gn(), s = new Uu(), c = /* @__PURE__ */ new Set(), l = [], u = /* @__PURE__ */ new Map(), d = r.logarithmicDepthBuffer, f = {
		MeshDepthMaterial: "depth",
		MeshDistanceMaterial: "distance",
		MeshNormalMaterial: "normal",
		MeshBasicMaterial: "basic",
		MeshLambertMaterial: "lambert",
		MeshPhongMaterial: "phong",
		MeshToonMaterial: "toon",
		MeshStandardMaterial: "physical",
		MeshPhysicalMaterial: "physical",
		MeshMatcapMaterial: "matcap",
		LineBasicMaterial: "basic",
		LineDashedMaterial: "dashed",
		PointsMaterial: "points",
		ShadowMaterial: "shadow",
		SpriteMaterial: "sprite"
	};
	function p(e) {
		return c.add(e), e === 0 ? "uv" : `uv${e}`;
	}
	function m(i, o, l, u, m, h) {
		let g = u.fog, _ = m.geometry, v = i.isMeshStandardMaterial || i.isMeshLambertMaterial || i.isMeshPhongMaterial ? u.environment : null, y = i.isMeshStandardMaterial || i.isMeshLambertMaterial && !i.envMap || i.isMeshPhongMaterial && !i.envMap, b = t.get(i.envMap || v, y), x = f[i.type], S = r.precision;
		i.precision !== null && (S = r.getMaxPrecision(i.precision), S !== i.precision && V("WebGLProgram.getParameters:", i.precision, "not supported, using", S, "instead."));
		let C = _.morphAttributes.position || _.morphAttributes.normal || _.morphAttributes.color, w = C === void 0 ? 0 : C.length, T = 0;
		_.morphAttributes.position !== void 0 && (T = 1), _.morphAttributes.normal !== void 0 && (T = 2), _.morphAttributes.color !== void 0 && (T = 3);
		let E, D, O, k;
		if (x) {
			let e = Tc[x];
			E = e.vertexShader, D = e.fragmentShader;
		} else {
			E = i.vertexShader, D = i.fragmentShader;
			let e = s.getVertexShaderStage(i), t = s.getFragmentShaderStage(i);
			s.update(i, e, t), O = e.id, k = t.id;
		}
		let A = e.getRenderTarget(), j = e.state.buffers.depth.getReversed(), M = m.isInstancedMesh === !0, N = m.isBatchedMesh === !0, ee = !!i.map, te = !!i.matcap, P = !!b, F = P && b.isPMREMTexture === !0, ne = !!i.aoMap, re = !!i.lightMap, ie = !!i.bumpMap && i.wireframe === !1, ae = !!i.normalMap, I = !!i.displacementMap, oe = !!i.emissiveMap, se = !!i.metalnessMap, ce = !!i.roughnessMap, le = i.anisotropy > 0, ue = i.clearcoat > 0, de = i.diffuseRoughness > 0, fe = i.dispersion > 0, pe = i.retroreflectivity > 0, me = i.iridescence > 0, he = i.sheen > 0, ge = i.transmission > 0, _e = le && !!i.anisotropyMap, ve = ue && !!i.clearcoatMap, ye = ue && !!i.clearcoatNormalMap, be = ue && !!i.clearcoatRoughnessMap, xe = de && !!i.diffuseRoughnessMap, Se = me && !!i.iridescenceMap, Ce = me && !!i.iridescenceThicknessMap, we = he && !!i.sheenColorMap, Te = he && !!i.sheenRoughnessMap, Ee = !!i.specularMap, De = !!i.specularColorMap, Oe = !!i.specularIntensityMap, ke = ge && !!i.transmissionMap, Ae = ge && !!i.thicknessMap, L = !!i.gradientMap, je = !!i.alphaMap, Me = i.alphaTest > 0, Ne = !!i.alphaHash, Pe = !!i.extensions, Fe = 0;
		i.toneMapped && (A === null || A.isXRRenderTarget === !0) && (Fe = e.toneMapping);
		let R = F ? b.isCompressedCubeTexture ? b.image[0].mipmaps : b.mipmaps : null, Ie = {
			shaderID: x,
			shaderType: i.type,
			shaderName: i.name,
			vertexShader: E,
			fragmentShader: D,
			defines: i.defines,
			customVertexShaderID: O,
			customFragmentShaderID: k,
			isRawShaderMaterial: i.isRawShaderMaterial === !0,
			glslVersion: i.glslVersion,
			precision: S,
			batching: N,
			batchingColor: N && m._colorsTexture !== null,
			instancing: M,
			instancingColor: M && m.instanceColor !== null,
			instancingMorph: M && m.morphTexture !== null,
			outputColorSpace: A === null ? e.outputColorSpace : A.isXRRenderTarget === !0 ? A.texture.colorSpace : q.workingColorSpace,
			alphaToCoverage: !!i.alphaToCoverage,
			map: ee,
			matcap: te,
			envMap: P,
			envMapMode: P && b.mapping,
			envMapPMREM: F,
			envMapMaxLod: F ? R.length - 1 : null,
			envMapSize: F ? R[0].width : null,
			aoMap: ne,
			lightMap: re,
			bumpMap: ie,
			normalMap: ae,
			displacementMap: I,
			emissiveMap: oe,
			normalMapObjectSpace: ae && i.normalMapType === 1,
			normalMapTangentSpace: ae && i.normalMapType === 0,
			packedNormalMap: ae && i.normalMapType === 0 && Gu(i.normalMap.format),
			metalnessMap: se,
			roughnessMap: ce,
			anisotropy: le,
			anisotropyMap: _e,
			clearcoat: ue,
			clearcoatMap: ve,
			clearcoatNormalMap: ye,
			clearcoatRoughnessMap: be,
			diffuseRoughness: de,
			diffuseRoughnessMap: xe,
			dispersion: fe,
			retroreflection: pe,
			iridescence: me,
			iridescenceMap: Se,
			iridescenceThicknessMap: Ce,
			sheen: he,
			sheenColorMap: we,
			sheenRoughnessMap: Te,
			specularMap: Ee,
			specularColorMap: De,
			specularIntensityMap: Oe,
			transmission: ge,
			transmissionMap: ke,
			thicknessMap: Ae,
			gradientMap: L,
			opaque: i.transparent === !1 && i.blending === 1 && i.alphaToCoverage === !1,
			alphaMap: je,
			alphaTest: Me,
			alphaHash: Ne,
			combine: i.combine,
			mapUv: ee && p(i.map.channel),
			aoMapUv: ne && p(i.aoMap.channel),
			lightMapUv: re && p(i.lightMap.channel),
			bumpMapUv: ie && p(i.bumpMap.channel),
			normalMapUv: ae && p(i.normalMap.channel),
			displacementMapUv: I && p(i.displacementMap.channel),
			emissiveMapUv: oe && p(i.emissiveMap.channel),
			metalnessMapUv: se && p(i.metalnessMap.channel),
			roughnessMapUv: ce && p(i.roughnessMap.channel),
			anisotropyMapUv: _e && p(i.anisotropyMap.channel),
			clearcoatMapUv: ve && p(i.clearcoatMap.channel),
			clearcoatNormalMapUv: ye && p(i.clearcoatNormalMap.channel),
			clearcoatRoughnessMapUv: be && p(i.clearcoatRoughnessMap.channel),
			diffuseRoughnessMapUv: xe && p(i.diffuseRoughnessMap.channel),
			iridescenceMapUv: Se && p(i.iridescenceMap.channel),
			iridescenceThicknessMapUv: Ce && p(i.iridescenceThicknessMap.channel),
			sheenColorMapUv: we && p(i.sheenColorMap.channel),
			sheenRoughnessMapUv: Te && p(i.sheenRoughnessMap.channel),
			specularMapUv: Ee && p(i.specularMap.channel),
			specularColorMapUv: De && p(i.specularColorMap.channel),
			specularIntensityMapUv: Oe && p(i.specularIntensityMap.channel),
			transmissionMapUv: ke && p(i.transmissionMap.channel),
			thicknessMapUv: Ae && p(i.thicknessMap.channel),
			alphaMapUv: je && p(i.alphaMap.channel),
			vertexTangents: !!_.attributes.tangent && (ae || le),
			vertexNormals: !!_.attributes.normal,
			vertexColors: i.vertexColors,
			vertexAlphas: i.vertexColors === !0 && !!_.attributes.color && _.attributes.color.itemSize === 4,
			pointsUvs: m.isPoints === !0 && !!_.attributes.uv && (ee || je),
			fog: !!g,
			useFog: i.fog === !0,
			fogExp2: !!g && g.isFogExp2,
			flatShading: i.wireframe === !1 && (i.flatShading === !0 || _.attributes.normal === void 0 && ae === !1 && (i.isMeshLambertMaterial || i.isMeshPhongMaterial || i.isMeshStandardMaterial || i.isMeshPhysicalMaterial)),
			sizeAttenuation: i.sizeAttenuation === !0,
			logarithmicDepthBuffer: d,
			reversedDepthBuffer: j,
			skinning: m.isSkinnedMesh === !0,
			hasPositionAttribute: _.attributes.position !== void 0,
			morphTargets: _.morphAttributes.position !== void 0,
			morphNormals: _.morphAttributes.normal !== void 0,
			morphColors: _.morphAttributes.color !== void 0,
			morphTargetsCount: w,
			morphTextureStride: T,
			numSunLights: o.sun.length,
			numDirLights: o.directional.length,
			numPointLights: o.point.length,
			numSpotLights: o.spot.length,
			numSpotLightMaps: o.spotLightMap.length,
			numRectAreaLights: o.rectArea.length,
			numHemiLights: o.hemi.length,
			numSunLightShadows: o.sunShadowMap.length,
			numDirLightShadows: o.directionalShadowMap.length,
			numPointLightShadows: o.pointShadowMap.length,
			numSpotLightShadows: o.spotShadowMap.length,
			numSpotLightShadowsWithMaps: o.numSpotLightShadowsWithMaps,
			numLightProbeGrids: h.filter((e) => e.texture !== null).length,
			numClippingPlanes: a.numPlanes,
			numClipIntersection: a.numIntersection,
			dithering: i.dithering,
			shadowMapEnabled: e.shadowMap.enabled && l.length > 0,
			shadowMapType: e.shadowMap.type,
			toneMapping: Fe,
			decodeVideoTexture: ee && i.map.isVideoTexture === !0 && q.getTransfer(i.map.colorSpace) === "srgb",
			decodeVideoTextureEmissive: oe && i.emissiveMap.isVideoTexture === !0 && q.getTransfer(i.emissiveMap.colorSpace) === "srgb",
			premultipliedAlpha: i.premultipliedAlpha,
			doubleSided: i.side === 2,
			flipSided: i.side === 1,
			useDepthPacking: i.depthPacking >= 0,
			depthPacking: i.depthPacking || 0,
			index0AttributeName: i.index0AttributeName,
			extensionClipCullDistance: Pe && i.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
			extensionMultiDraw: (Pe && i.extensions.multiDraw === !0 || N) && n.has("WEBGL_multi_draw"),
			rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
			customProgramCacheKey: i.customProgramCacheKey()
		};
		return Ie.vertexUv1s = c.has(1), Ie.vertexUv2s = c.has(2), Ie.vertexUv3s = c.has(3), c.clear(), Ie;
	}
	function h(e) {
		let t = [];
		if (e.shaderID ? t.push(e.shaderID) : (t.push(e.customVertexShaderID), t.push(e.customFragmentShaderID)), e.defines !== void 0) for (let n in e.defines) t.push(n), t.push(e.defines[n]);
		return e.isRawShaderMaterial === !1 && (g(t, e), _(t, e)), t.push(e.customProgramCacheKey), t.join();
	}
	function g(e, t) {
		e.push(t.precision), e.push(t.outputColorSpace), e.push(t.envMapMode), e.push(t.envMapPMREM), e.push(t.envMapMaxLod), e.push(t.envMapSize), e.push(t.mapUv), e.push(t.alphaMapUv), e.push(t.lightMapUv), e.push(t.aoMapUv), e.push(t.bumpMapUv), e.push(t.normalMapUv), e.push(t.displacementMapUv), e.push(t.emissiveMapUv), e.push(t.metalnessMapUv), e.push(t.roughnessMapUv), e.push(t.anisotropyMapUv), e.push(t.clearcoatMapUv), e.push(t.clearcoatNormalMapUv), e.push(t.clearcoatRoughnessMapUv), e.push(t.diffuseRoughnessMapUv), e.push(t.iridescenceMapUv), e.push(t.iridescenceThicknessMapUv), e.push(t.sheenColorMapUv), e.push(t.sheenRoughnessMapUv), e.push(t.specularMapUv), e.push(t.specularColorMapUv), e.push(t.specularIntensityMapUv), e.push(t.transmissionMapUv), e.push(t.thicknessMapUv), e.push(t.combine), e.push(t.fogExp2), e.push(t.sizeAttenuation), e.push(t.morphTargetsCount), e.push(t.numSunLights), e.push(t.numDirLights), e.push(t.numPointLights), e.push(t.numSpotLights), e.push(t.numSpotLightMaps), e.push(t.numHemiLights), e.push(t.numRectAreaLights), e.push(t.numSunLightShadows), e.push(t.numDirLightShadows), e.push(t.numPointLightShadows), e.push(t.numSpotLightShadows), e.push(t.numSpotLightShadowsWithMaps), e.push(t.numLightProbeGrids), e.push(t.shadowMapType), e.push(t.toneMapping), e.push(t.numClippingPlanes), e.push(t.numClipIntersection), e.push(t.depthPacking);
	}
	function _(e, t) {
		o.disableAll(), t.instancing && o.enable(0), t.instancingColor && o.enable(1), t.instancingMorph && o.enable(2), t.matcap && o.enable(3), t.envMap && o.enable(4), t.normalMapObjectSpace && o.enable(5), t.normalMapTangentSpace && o.enable(6), t.clearcoat && o.enable(7), t.iridescence && o.enable(8), t.alphaTest && o.enable(9), t.vertexColors && o.enable(10), t.vertexAlphas && o.enable(11), t.vertexUv1s && o.enable(12), t.vertexUv2s && o.enable(13), t.vertexUv3s && o.enable(14), t.vertexTangents && o.enable(15), t.anisotropy && o.enable(16), t.alphaHash && o.enable(17), t.batching && o.enable(18), t.dispersion && o.enable(19), t.retroreflection && o.enable(24), t.diffuseRoughness && o.enable(25), t.batchingColor && o.enable(20), t.gradientMap && o.enable(21), t.packedNormalMap && o.enable(22), t.vertexNormals && o.enable(23), e.push(o.mask), o.disableAll(), t.fog && o.enable(0), t.useFog && o.enable(1), t.flatShading && o.enable(2), t.logarithmicDepthBuffer && o.enable(3), t.reversedDepthBuffer && o.enable(4), t.skinning && o.enable(5), t.morphTargets && o.enable(6), t.morphNormals && o.enable(7), t.morphColors && o.enable(8), t.premultipliedAlpha && o.enable(9), t.shadowMapEnabled && o.enable(10), t.doubleSided && o.enable(11), t.flipSided && o.enable(12), t.useDepthPacking && o.enable(13), t.dithering && o.enable(14), t.transmission && o.enable(15), t.sheen && o.enable(16), t.opaque && o.enable(17), t.pointsUvs && o.enable(18), t.decodeVideoTexture && o.enable(19), t.decodeVideoTextureEmissive && o.enable(20), t.alphaToCoverage && o.enable(21), t.numLightProbeGrids > 0 && o.enable(22), t.hasPositionAttribute && o.enable(23), e.push(o.mask);
	}
	function v(e) {
		let t = f[e.type], n;
		if (t) {
			let e = Tc[t];
			n = Yo.clone(e.uniforms);
		} else n = e.uniforms;
		return n;
	}
	function y(t, n) {
		let r = u.get(n);
		return r === void 0 ? (r = new Vu(e, n, t, i), l.push(r), u.set(n, r)) : ++r.usedTimes, r;
	}
	function b(e) {
		if (--e.usedTimes === 0) {
			let t = l.indexOf(e);
			l[t] = l[l.length - 1], l.pop(), u.delete(e.cacheKey), e.destroy();
		}
	}
	function x(e) {
		s.remove(e);
	}
	function S() {
		s.dispose();
	}
	return {
		getParameters: m,
		getProgramCacheKey: h,
		getUniforms: v,
		acquireProgram: y,
		releaseProgram: b,
		releaseShaderCache: x,
		programs: l,
		dispose: S
	};
}
function qu() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t) {
		return e.has(t);
	}
	function n(t) {
		let n = e.get(t);
		return n === void 0 && (n = {}, e.set(t, n)), n;
	}
	function r(t) {
		e.delete(t);
	}
	function i(t, n, r) {
		e.get(t)[n] = r;
	}
	function a() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		has: t,
		get: n,
		remove: r,
		update: i,
		dispose: a
	};
}
function Ju(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.material.id === t.material.id ? e.materialVariant === t.materialVariant ? e.z === t.z ? e.id - t.id : e.z - t.z : e.materialVariant - t.materialVariant : e.material.id - t.material.id : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Yu(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.z === t.z ? e.id - t.id : t.z - e.z : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function Xu() {
	let e = [], t = 0, n = [], r = [], i = [];
	function a() {
		t = 0, n.length = 0, r.length = 0, i.length = 0;
	}
	function o(e) {
		let t = 0;
		return e.isInstancedMesh && (t += 2), e.isSkinnedMesh && (t += 1), t;
	}
	function s(n, r, i, a, s, c) {
		let l = e[t];
		return l === void 0 ? (l = {
			id: n.id,
			object: n,
			geometry: r,
			material: i,
			materialVariant: o(n),
			groupOrder: a,
			renderOrder: n.renderOrder,
			z: s,
			group: c
		}, e[t] = l) : (l.id = n.id, l.object = n, l.geometry = r, l.material = i, l.materialVariant = o(n), l.groupOrder = a, l.renderOrder = n.renderOrder, l.z = s, l.group = c), t++, l;
	}
	function c(e, t, a, o, c, l, u) {
		u.reversedDepth === !0 && (c = -c);
		let d = s(e, t, a, o, c, l);
		a.transmission > 0 ? r.push(d) : a.transparent === !0 ? i.push(d) : n.push(d);
	}
	function l(e, t, a, o, c, l) {
		let u = s(e, t, a, o, c, l);
		a.transmission > 0 ? r.unshift(u) : a.transparent === !0 ? i.unshift(u) : n.unshift(u);
	}
	function u(e, t) {
		n.length > 1 && n.sort(e || Ju), r.length > 1 && r.sort(t || Yu), i.length > 1 && i.sort(t || Yu);
	}
	function d() {
		for (let n = t, r = e.length; n < r; n++) {
			let t = e[n];
			if (t.id === null) break;
			t.id = null, t.object = null, t.geometry = null, t.material = null, t.group = null;
		}
	}
	return {
		opaque: n,
		transmissive: r,
		transparent: i,
		init: a,
		push: c,
		unshift: l,
		finish: d,
		sort: u
	};
}
function Zu() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t, n) {
		let r = e.get(t), i;
		return r === void 0 ? (i = new Xu(), e.set(t, [i])) : n >= r.length ? (i = new Xu(), r.push(i)) : i = r[n], i;
	}
	function n() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: t,
		dispose: n
	};
}
function Qu() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "SunLight":
			case "DirectionalLight":
				n = {
					direction: new G(),
					color: new J()
				};
				break;
			case "SpotLight":
				n = {
					position: new G(),
					direction: new G(),
					color: new J(),
					distance: 0,
					coneCos: 0,
					penumbraCos: 0,
					decay: 0
				};
				break;
			case "PointLight":
				n = {
					position: new G(),
					color: new J(),
					distance: 0,
					decay: 0
				};
				break;
			case "HemisphereLight":
				n = {
					direction: new G(),
					skyColor: new J(),
					groundColor: new J()
				};
				break;
			case "RectAreaLight": n = {
				color: new J(),
				position: new G(),
				halfWidth: new G(),
				halfHeight: new G()
			};
		}
		return e[t.id] = n, n;
	} };
}
function $u() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "SunLight":
			case "DirectionalLight":
				n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new W()
				};
				break;
			case "SpotLight":
				n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new W()
				};
				break;
			case "PointLight": n = {
				shadowIntensity: 1,
				shadowBias: 0,
				shadowNormalBias: 0,
				shadowRadius: 1,
				shadowMapSize: new W(),
				shadowCameraNear: 1,
				shadowCameraFar: 1e3
			};
		}
		return e[t.id] = n, n;
	} };
}
var ed = 0;
function td(e, t) {
	return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + +!!t.map - !!e.map;
}
function nd(e) {
	let t = new Qu(), n = $u(), r = {
		version: 0,
		hash: {
			sunLength: -1,
			directionalLength: -1,
			pointLength: -1,
			spotLength: -1,
			rectAreaLength: -1,
			hemiLength: -1,
			numSunShadows: -1,
			numDirectionalShadows: -1,
			numPointShadows: -1,
			numSpotShadows: -1,
			numSpotMaps: -1
		},
		ambient: [
			0,
			0,
			0
		],
		sun: [],
		sunShadow: [],
		sunShadowMap: [],
		sunShadowMatrix: [],
		sunShadowCascade: [],
		directional: [],
		directionalShadow: [],
		directionalShadowMap: [],
		directionalShadowMatrix: [],
		spot: [],
		spotLightMap: [],
		spotShadow: [],
		spotShadowMap: [],
		spotLightMatrix: [],
		rectArea: [],
		rectAreaLTC1: null,
		rectAreaLTC2: null,
		point: [],
		pointShadow: [],
		pointShadowMap: [],
		pointShadowMatrix: [],
		hemi: [],
		numSpotLightShadowsWithMaps: 0
	}, i = new G(), a = new Pn(), o = new Pn();
	function s(i) {
		let a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0;
		i.sort(td);
		for (let e = 0, x = i.length; e < x; e++) {
			let x = i[e], S = x.color, C = x.intensity, w = x.distance, T = null;
			if (x.shadow && x.shadow.map && (T = x.shadow.map.texture.format === 1030 ? x.shadow.map.texture : x.shadow.map.depthTexture || x.shadow.map.texture), x.isAmbientLight) a += S.r * C, o += S.g * C, s += S.b * C;
			else if (x.isSunLight) {
				let e = t.get(x);
				if (e.color.copy(x.color).multiplyScalar(x.intensity), x.castShadow) {
					let e = x.shadow, t = n.get(x);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()), r.sunShadow[l] = t, r.sunShadowMap[l] = T;
					let i = e.getViewportCount();
					for (let t = 0; t < i; t++) r.sunShadowMatrix[u + t] = e.getMatrix(t), r.sunShadowCascade[u + t] = e._cascadeData[t];
					u += i, l++;
				}
				r.sun[c] = e, c++;
			} else if (x.isDirectionalLight) {
				let e = t.get(x);
				if (e.color.copy(x.color).multiplyScalar(x.intensity), x.castShadow) {
					let e = x.shadow, t = n.get(x);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, r.directionalShadow[d] = t, r.directionalShadowMap[d] = T, r.directionalShadowMatrix[d] = x.shadow.matrix, g++;
				}
				r.directional[d] = e, d++;
			} else if (x.isSpotLight) {
				let e = t.get(x);
				e.position.setFromMatrixPosition(x.matrixWorld), e.color.copy(S).multiplyScalar(C), e.distance = w, e.coneCos = Math.cos(x.angle), e.penumbraCos = Math.cos(x.angle * (1 - x.penumbra)), e.decay = x.decay, r.spot[p] = e;
				let i = x.shadow;
				if (x.map && (r.spotLightMap[y] = x.map, y++, i.updateMatrices(x), x.castShadow && b++), r.spotLightMatrix[p] = i.matrix, x.castShadow) {
					let e = n.get(x);
					e.shadowIntensity = i.intensity, e.shadowBias = i.bias, e.shadowNormalBias = i.normalBias, e.shadowRadius = i.radius, e.shadowMapSize = i.mapSize, r.spotShadow[p] = e, r.spotShadowMap[p] = T, v++;
				}
				p++;
			} else if (x.isRectAreaLight) {
				let e = t.get(x);
				e.color.copy(S).multiplyScalar(C), e.halfWidth.set(x.width * .5, 0, 0), e.halfHeight.set(0, x.height * .5, 0), r.rectArea[m] = e, m++;
			} else if (x.isPointLight) {
				let e = t.get(x);
				if (e.color.copy(x.color).multiplyScalar(x.intensity), e.distance = x.distance, e.decay = x.decay, x.castShadow) {
					let e = x.shadow, t = n.get(x);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, t.shadowCameraNear = e.camera.near, t.shadowCameraFar = e.camera.far, r.pointShadow[f] = t, r.pointShadowMap[f] = T, r.pointShadowMatrix[f] = x.shadow.matrix, _++;
				}
				r.point[f] = e, f++;
			} else if (x.isHemisphereLight) {
				let e = t.get(x);
				e.skyColor.copy(x.color).multiplyScalar(C), e.groundColor.copy(x.groundColor).multiplyScalar(C), r.hemi[h] = e, h++;
			}
		}
		m > 0 && (e.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = X.LTC_FLOAT_1, r.rectAreaLTC2 = X.LTC_FLOAT_2) : (r.rectAreaLTC1 = X.LTC_HALF_1, r.rectAreaLTC2 = X.LTC_HALF_2)), r.ambient[0] = a, r.ambient[1] = o, r.ambient[2] = s;
		let x = r.hash;
		(x.sunLength !== c || x.directionalLength !== d || x.pointLength !== f || x.spotLength !== p || x.rectAreaLength !== m || x.hemiLength !== h || x.numSunShadows !== l || x.numDirectionalShadows !== g || x.numPointShadows !== _ || x.numSpotShadows !== v || x.numSpotMaps !== y) && (r.sun.length = c, r.directional.length = d, r.spot.length = p, r.rectArea.length = m, r.point.length = f, r.hemi.length = h, r.sunShadow.length = l, r.sunShadowMap.length = l, r.sunShadowMatrix.length = u, r.sunShadowCascade.length = u, r.directionalShadow.length = g, r.directionalShadowMap.length = g, r.directionalShadowMatrix.length = g, r.pointShadow.length = _, r.pointShadowMap.length = _, r.pointShadowMatrix.length = _, r.spotShadow.length = v, r.spotShadowMap.length = v, r.spotLightMatrix.length = v + y - b, r.spotLightMap.length = y, r.numSpotLightShadowsWithMaps = b, x.sunLength = c, x.directionalLength = d, x.pointLength = f, x.spotLength = p, x.rectAreaLength = m, x.hemiLength = h, x.numSunShadows = l, x.numDirectionalShadows = g, x.numPointShadows = _, x.numSpotShadows = v, x.numSpotMaps = y, r.version = ed++);
	}
	function c(e, t) {
		let n = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = t.matrixWorldInverse;
		for (let t = 0, p = e.length; t < p; t++) {
			let p = e[t];
			if (p.isSunLight) {
				let e = r.sun[n];
				e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(f), n++;
			} else if (p.isDirectionalLight) {
				let e = r.directional[s];
				e.direction.setFromMatrixPosition(p.matrixWorld), i.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(f), s++;
			} else if (p.isSpotLight) {
				let e = r.spot[l];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), e.direction.setFromMatrixPosition(p.matrixWorld), i.setFromMatrixPosition(p.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(f), l++;
			} else if (p.isRectAreaLight) {
				let e = r.rectArea[u];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), o.identity(), a.copy(p.matrixWorld), a.premultiply(f), o.extractRotation(a), e.halfWidth.set(p.width * .5, 0, 0), e.halfHeight.set(0, p.height * .5, 0), e.halfWidth.applyMatrix4(o), e.halfHeight.applyMatrix4(o), u++;
			} else if (p.isPointLight) {
				let e = r.point[c];
				e.position.setFromMatrixPosition(p.matrixWorld), e.position.applyMatrix4(f), c++;
			} else if (p.isHemisphereLight) {
				let e = r.hemi[d];
				e.direction.setFromMatrixPosition(p.matrixWorld), e.direction.transformDirection(f), d++;
			}
		}
	}
	return {
		setup: s,
		setupView: c,
		state: r
	};
}
function rd(e) {
	let t = new nd(e), n = [], r = [], i = [];
	function a(e) {
		u.camera = e, n.length = 0, r.length = 0, i.length = 0;
	}
	function o(e) {
		e.isLightProbeGrid ? i.push(e) : n.push(e);
	}
	function s(e) {
		r.push(e);
	}
	function c() {
		t.setup(n), i.sort((e, t) => e.priority - t.priority || e.id - t.id);
	}
	function l(e) {
		t.setupView(n, e);
	}
	let u = {
		lightsArray: n,
		shadowsArray: r,
		lightProbeGridArray: i,
		camera: null,
		lights: t,
		transmissionRenderTarget: {},
		textureUnits: 0
	};
	return {
		init: a,
		state: u,
		setupLights: c,
		setupLightsView: l,
		pushLight: o,
		pushShadow: s
	};
}
function id(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(n, r = 0) {
		let i = t.get(n), a;
		return i === void 0 ? (a = new rd(e), t.set(n, [a])) : r >= i.length ? (a = new rd(e), i.push(a)) : a = i[r], a;
	}
	function r() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: n,
		dispose: r
	};
}
var ad = "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", od = "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );\n	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );\n}", sd = [
	/*@__PURE__*/ new G(1, 0, 0),
	/*@__PURE__*/ new G(-1, 0, 0),
	/*@__PURE__*/ new G(0, 1, 0),
	/*@__PURE__*/ new G(0, -1, 0),
	/*@__PURE__*/ new G(0, 0, 1),
	/*@__PURE__*/ new G(0, 0, -1)
], cd = [
	/*@__PURE__*/ new G(0, -1, 0),
	/*@__PURE__*/ new G(0, -1, 0),
	/*@__PURE__*/ new G(0, 0, 1),
	/*@__PURE__*/ new G(0, 0, -1),
	/*@__PURE__*/ new G(0, -1, 0),
	/*@__PURE__*/ new G(0, -1, 0)
], ld = /*@__PURE__*/ new Pn(), ud = /*@__PURE__*/ new G(), dd = /*@__PURE__*/ new G();
function fd(e, t, n) {
	let r = new ba(), i = new W(), a = new W(), o = new kn(), s = new ns(), c = new rs(), l = {}, u = n.maxTextureSize, d = {
		0: 1,
		1: 0,
		2: 2
	}, f = new Qo({
		defines: { VSM_SAMPLES: 8 },
		uniforms: {
			shadow_pass: { value: null },
			resolution: { value: new W() },
			radius: { value: 4 }
		},
		vertexShader: ad,
		fragmentShader: od
	}), p = f.clone();
	p.defines.HORIZONTAL_PASS = 1;
	let m = new _i();
	m.setAttribute("position", new ei(new Float32Array([
		-1,
		-1,
		.5,
		3,
		-1,
		.5,
		-1,
		3,
		.5
	]), 3));
	let h = new pa(m, f), g = this;
	this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
	let _ = this.type;
	this.render = function(t, n, s) {
		if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || t.length === 0) return;
		this.type === 2 && (V("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = 1);
		let c = e.getRenderTarget(), l = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), f = e.state;
		f.setBlending(0), f.buffers.depth.getReversed() === !0 ? f.buffers.color.setClear(0, 0, 0, 0) : f.buffers.color.setClear(1, 1, 1, 1), f.buffers.depth.setTest(!0), f.setScissorTest(!1);
		let p = _ !== this.type;
		p && n.traverse(function(e) {
			e.material && (Array.isArray(e.material) ? e.material.forEach((e) => e.needsUpdate = !0) : e.material.needsUpdate = !0);
		});
		for (let c = 0, l = t.length; c < l; c++) {
			let l = t[c], d = l.shadow;
			if (d === void 0) {
				V("WebGLShadowMap:", l, "has no shadow.");
				continue;
			}
			if (d.autoUpdate === !1 && d.needsUpdate === !1) continue;
			i.copy(d.mapSize);
			let m = d.getFrameExtents();
			i.multiply(m), a.copy(d.mapSize), (i.x > u || i.y > u) && (i.x > u && (a.x = Math.floor(u / m.x), i.x = a.x * m.x, d.mapSize.x = a.x), i.y > u && (a.y = Math.floor(u / m.y), i.y = a.y * m.y, d.mapSize.y = a.y));
			let h = e.state.buffers.depth.getReversed();
			if (d.camera._reversedDepth = h, d.map === null || p === !0) {
				if (d.map !== null && (d.map.depthTexture !== null && (d.map.depthTexture.dispose(), d.map.depthTexture = null), d.map.dispose()), this.type === 3) {
					if (l.isPointLight) {
						V("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
						continue;
					}
					d.map = new jn(i.x, i.y, {
						format: L,
						type: ve,
						minFilter: ce,
						magFilter: ce,
						generateMipmaps: !1
					}), d.map.texture.name = l.name + ".shadowMap", d.map.depthTexture = new Ka(i.x, i.y, _e), d.map.depthTexture.name = l.name + ".shadowMapDepth", d.map.depthTexture.format = De, d.map.depthTexture.compareFunction = null, d.map.depthTexture.minFilter = I, d.map.depthTexture.magFilter = I;
				} else l.isPointLight ? (d.map = new mc(i.x), d.map.depthTexture = new qa(i.x, ge)) : (d.map = new jn(i.x, i.y), d.map.depthTexture = new Ka(i.x, i.y, ge)), d.map.depthTexture.name = l.name + ".shadowMap", d.map.depthTexture.format = De, this.type === 1 ? (d.map.depthTexture.compareFunction = h ? 518 : 515, d.map.depthTexture.minFilter = ce, d.map.depthTexture.magFilter = ce) : (d.map.depthTexture.compareFunction = null, d.map.depthTexture.minFilter = I, d.map.depthTexture.magFilter = I);
				d.camera.updateProjectionMatrix();
			}
			d.map.isWebGLCubeRenderTarget !== !0 && (d.map.width !== i.x || d.map.height !== i.y) && d.map.setSize(i.x, i.y);
			let g = d.map.isWebGLCubeRenderTarget ? 6 : d.getViewportCount();
			l.isPointLight !== !0 && d.updateMatrices(l, s);
			let _ = d.camera.layers.mask & 4294967294 ? d.camera.layers : s.layers;
			for (let t = 0; t < g; t++) {
				let i = d.getCamera(t);
				if (l.isPointLight) {
					let e = d.camera, n = d.matrix, r = l.distance || e.far;
					r !== e.far && (e.far = r, e.updateProjectionMatrix()), ud.setFromMatrixPosition(l.matrixWorld), e.position.copy(ud), dd.copy(e.position), dd.add(sd[t]), e.up.copy(cd[t]), e.lookAt(dd), e.updateMatrixWorld(), n.makeTranslation(-ud.x, -ud.y, -ud.z), ld.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), d._frustum.setFromProjectionMatrix(ld, e.coordinateSystem, e.reversedDepth);
				}
				if (d.map.isWebGLCubeRenderTarget) e.setRenderTarget(d.map, t), e.clear();
				else {
					t === 0 && (e.setRenderTarget(d.map), e.clear());
					let n = d.getViewport(t);
					o.set(a.x * n.x, a.y * n.y, a.x * n.z, a.y * n.w), f.viewport(o);
				}
				r = d.getFrustum(t), b(n, s, i, l, _, this.type);
			}
			d.isPointLightShadow !== !0 && this.type === 3 && v(d, s), d.needsUpdate = !1;
		}
		_ = this.type, g.needsUpdate = !1, e.setRenderTarget(c, l, d);
	};
	function v(n, r) {
		let a = t.update(h);
		f.defines.VSM_SAMPLES !== n.blurSamples && (f.defines.VSM_SAMPLES = n.blurSamples, p.defines.VSM_SAMPLES = n.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), n.mapPass === null ? n.mapPass = new jn(i.x, i.y, {
			format: L,
			type: ve
		}) : (n.mapPass.width !== n.map.width || n.mapPass.height !== n.map.height) && n.mapPass.setSize(n.map.width, n.map.height), f.uniforms.shadow_pass.value = n.map.depthTexture, f.uniforms.resolution.value.set(n.map.width, n.map.height), f.uniforms.radius.value = n.radius, e.setRenderTarget(n.mapPass), e.clear(), e.renderBufferDirect(r, null, a, f, h, null), p.uniforms.shadow_pass.value = n.mapPass.texture, p.uniforms.resolution.value.set(n.map.width, n.map.height), p.uniforms.radius.value = n.radius, e.setRenderTarget(n.map), e.clear(), e.renderBufferDirect(r, null, a, p, h, null);
	}
	function y(t, n, r, i) {
		let a = null, o = r.isPointLight === !0 ? t.customDistanceMaterial : t.customDepthMaterial;
		if (o !== void 0) a = o;
		else if (a = r.isPointLight === !0 ? c : s, e.localClippingEnabled && n.clipShadows === !0 && Array.isArray(n.clippingPlanes) && n.clippingPlanes.length !== 0 || n.displacementMap && n.displacementScale !== 0 || n.alphaMap && n.alphaTest > 0 || n.map && n.alphaTest > 0 || n.alphaToCoverage === !0) {
			let e = a.uuid, t = n.uuid, r = l[e];
			r === void 0 && (r = {}, l[e] = r);
			let i = r[t];
			i === void 0 && (i = a.clone(), r[t] = i, n.addEventListener("dispose", x)), a = i;
		}
		if (a.visible = n.visible, a.wireframe = n.wireframe, i === 3 ? a.side = n.shadowSide === null ? n.side : n.shadowSide : a.side = n.shadowSide === null ? d[n.side] : n.shadowSide, a.alphaMap = n.alphaMap, a.alphaTest = n.alphaToCoverage === !0 ? .5 : n.alphaTest, a.map = n.map, a.clipShadows = n.clipShadows, a.clippingPlanes = n.clippingPlanes, a.clipIntersection = n.clipIntersection, a.displacementMap = n.displacementMap, a.displacementScale = n.displacementScale, a.displacementBias = n.displacementBias, a.wireframeLinewidth = n.wireframeLinewidth, a.linewidth = n.linewidth, r.isPointLight === !0 && a.isMeshDistanceMaterial === !0) {
			let t = e.properties.get(a);
			t.light = r;
		}
		return a;
	}
	function b(n, i, a, o, s, c) {
		if (n.visible === !1) return;
		if (n.layers.test(s) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && c === 3) && (!n.frustumCulled || n.intersectsFrustum(r))) {
			n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse, n.matrixWorld);
			let r = t.update(n), s = n.material;
			if (Array.isArray(s)) {
				let t = r.groups;
				for (let l = 0, u = t.length; l < u; l++) {
					let u = t[l], d = s[u.materialIndex];
					if (d && d.visible) {
						let t = y(n, d, o, c);
						n.onBeforeShadow(e, n, i, a, r, t, u), e.renderBufferDirect(a, null, r, t, n, u), n.onAfterShadow(e, n, i, a, r, t, u);
					}
				}
			} else if (s.visible) {
				let t = y(n, s, o, c);
				n.onBeforeShadow(e, n, i, a, r, t, null), e.renderBufferDirect(a, null, r, t, n, null), n.onAfterShadow(e, n, i, a, r, t, null);
			}
		}
		let l = n.children;
		for (let e = 0, t = l.length; e < t; e++) b(l[e], i, a, o, s, c);
	}
	function x(e) {
		e.target.removeEventListener("dispose", x);
		for (let t in l) {
			let n = l[t], r = e.target.uuid;
			r in n && (n[r].dispose(), delete n[r]);
		}
	}
}
function pd(e, t) {
	function n() {
		let t = !1, n = new kn(), r = null, i = new kn(0, 0, 0, 0);
		return {
			setMask: function(n) {
				r !== n && !t && (e.colorMask(n, n, n, n), r = n);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t, r, a, o, s) {
				s === !0 && (t *= o, r *= o, a *= o), n.set(t, r, a, o), i.equals(n) === !1 && (e.clearColor(t, r, a, o), i.copy(n));
			},
			reset: function() {
				t = !1, r = null, i.set(-1, 0, 0, 0);
			}
		};
	}
	function r() {
		let n = !1, r = !1, i = null, a = null, o = null;
		return {
			setReversed: function(e) {
				if (r !== e) {
					let n = t.get("EXT_clip_control");
					e ? n.clipControlEXT(n.LOWER_LEFT_EXT, n.ZERO_TO_ONE_EXT) : n.clipControlEXT(n.LOWER_LEFT_EXT, n.NEGATIVE_ONE_TO_ONE_EXT), r = e;
					let i = o;
					o = null, this.setClear(i);
				}
			},
			getReversed: function() {
				return r;
			},
			setTest: function(t) {
				t ? se(e.DEPTH_TEST) : ce(e.DEPTH_TEST);
			},
			setMask: function(t) {
				i !== t && !n && (e.depthMask(t), i = t);
			},
			setFunc: function(t) {
				if (r && (t = It[t]), a !== t) {
					switch (t) {
						case 0:
							e.depthFunc(e.NEVER);
							break;
						case 1:
							e.depthFunc(e.ALWAYS);
							break;
						case 2:
							e.depthFunc(e.LESS);
							break;
						case 3:
							e.depthFunc(e.LEQUAL);
							break;
						case 4:
							e.depthFunc(e.EQUAL);
							break;
						case 5:
							e.depthFunc(e.GEQUAL);
							break;
						case 6:
							e.depthFunc(e.GREATER);
							break;
						case 7:
							e.depthFunc(e.NOTEQUAL);
							break;
						default: e.depthFunc(e.LEQUAL);
					}
					a = t;
				}
			},
			setLocked: function(e) {
				n = e;
			},
			setClear: function(t) {
				o !== t && (o = t, r && (t = 1 - t), e.clearDepth(t));
			},
			reset: function() {
				n = !1, i = null, a = null, o = null, r = !1;
			}
		};
	}
	function i() {
		let t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
		return {
			setTest: function(n) {
				t || (n ? se(e.STENCIL_TEST) : ce(e.STENCIL_TEST));
			},
			setMask: function(r) {
				n !== r && !t && (e.stencilMask(r), n = r);
			},
			setFunc: function(t, n, o) {
				(r !== t || i !== n || a !== o) && (e.stencilFunc(t, n, o), r = t, i = n, a = o);
			},
			setOp: function(t, n, r) {
				(o !== t || s !== n || c !== r) && (e.stencilOp(t, n, r), o = t, s = n, c = r);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				l !== t && (e.clearStencil(t), l = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
			}
		};
	}
	let a = new n(), o = new r(), s = new i(), c = {}, l = /* @__PURE__ */ new WeakMap(), u = {}, d = {}, f = {}, p = /* @__PURE__ */ new WeakMap(), m = [], h = null, g = !1, _ = null, v = null, y = null, b = null, x = null, S = null, C = null, w = new J(0, 0, 0), T = 0, E = !1, D = null, O = null, k = null, A = null, j = null, M = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS), N = !1, ee = 0, te = e.getParameter(e.VERSION);
	te.indexOf("WebGL") === -1 ? te.indexOf("OpenGL ES") !== -1 && (ee = parseFloat(/^OpenGL ES (\d)/.exec(te)[1]), N = ee >= 2) : (ee = parseFloat(/^WebGL (\d)/.exec(te)[1]), N = ee >= 1);
	let P = null, F = {}, ne = e.getParameter(e.SCISSOR_BOX), re = e.getParameter(e.VIEWPORT), ie = new kn().fromArray(ne), ae = new kn().fromArray(re);
	function I(t, n, r, i) {
		let a = /* @__PURE__ */ new Uint8Array(4), o = e.createTexture();
		e.bindTexture(t, o), e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.NEAREST);
		for (let o = 0; o < r; o++) t === e.TEXTURE_3D || t === e.TEXTURE_2D_ARRAY ? e.texImage3D(n, 0, e.RGBA, 1, 1, i, 0, e.RGBA, e.UNSIGNED_BYTE, a) : e.texImage2D(n + o, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, a);
		return o;
	}
	let oe = {};
	oe[e.TEXTURE_2D] = I(e.TEXTURE_2D, e.TEXTURE_2D, 1), oe[e.TEXTURE_CUBE_MAP] = I(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), oe[e.TEXTURE_2D_ARRAY] = I(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), oe[e.TEXTURE_3D] = I(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), a.setClear(0, 0, 0, 1), o.setClear(1), s.setClear(0), se(e.DEPTH_TEST), o.setFunc(3), _e(!1), ve(1), se(e.CULL_FACE), he(0);
	function se(t) {
		u[t] !== !0 && (e.enable(t), u[t] = !0);
	}
	function ce(t) {
		u[t] !== !1 && (e.disable(t), u[t] = !1);
	}
	function le(t, n) {
		return t === e.FRAMEBUFFER ? f[e.DRAW_FRAMEBUFFER] === n && f[e.READ_FRAMEBUFFER] === n ? !1 : (e.bindFramebuffer(e.FRAMEBUFFER, n), f[e.DRAW_FRAMEBUFFER] = n, f[e.READ_FRAMEBUFFER] = n, !0) : f[t] !== n && (e.bindFramebuffer(t, n), f[t] = n, !0);
	}
	function ue(t) {
		return t === e.FRAMEBUFFER && (t = e.DRAW_FRAMEBUFFER), f[t] || null;
	}
	function de(t, n) {
		let r = m, i = !1;
		if (t) {
			r = p.get(n), r === void 0 && (r = [], p.set(n, r));
			let a = t.textures;
			if (r.length !== a.length || r[0] !== e.COLOR_ATTACHMENT0) {
				for (let t = 0, n = a.length; t < n; t++) r[t] = e.COLOR_ATTACHMENT0 + t;
				r.length = a.length, i = !0;
			}
		} else r[0] !== e.BACK && (r[0] = e.BACK, i = !0);
		i && e.drawBuffers(r);
	}
	function fe(t) {
		return h !== t && (e.useProgram(t), h = t, !0);
	}
	let pe = {
		100: e.FUNC_ADD,
		101: e.FUNC_SUBTRACT,
		102: e.FUNC_REVERSE_SUBTRACT
	};
	pe[103] = e.MIN, pe[104] = e.MAX;
	let me = {
		200: e.ZERO,
		201: e.ONE,
		202: e.SRC_COLOR,
		204: e.SRC_ALPHA,
		210: e.SRC_ALPHA_SATURATE,
		208: e.DST_COLOR,
		206: e.DST_ALPHA,
		203: e.ONE_MINUS_SRC_COLOR,
		205: e.ONE_MINUS_SRC_ALPHA,
		209: e.ONE_MINUS_DST_COLOR,
		207: e.ONE_MINUS_DST_ALPHA,
		211: e.CONSTANT_COLOR,
		212: e.ONE_MINUS_CONSTANT_COLOR,
		213: e.CONSTANT_ALPHA,
		214: e.ONE_MINUS_CONSTANT_ALPHA
	};
	function he(t, n, r, i, a, o, s, c, l, u) {
		if (t === 0) g === !0 && (ce(e.BLEND), g = !1);
		else if (g === !1 && (se(e.BLEND), g = !0), t !== 5) {
			if (t !== _ || u !== E) {
				if ((v !== 100 || x !== 100) && (e.blendEquation(e.FUNC_ADD), v = 100, x = 100), u) switch (t) {
					case 1:
						e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFunc(e.ONE, e.ONE);
						break;
					case 3:
						e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
						break;
					case 4:
						e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
						break;
					default: H("WebGLState: Invalid blending: ", t);
				}
				else switch (t) {
					case 1:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
						break;
					case 3:
						H("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
						break;
					case 4:
						H("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
						break;
					default: H("WebGLState: Invalid blending: ", t);
				}
				y = null, b = null, S = null, C = null, w.set(0, 0, 0), T = 0, _ = t, E = u;
			}
		} else a ||= n, o ||= r, s ||= i, (n !== v || a !== x) && (e.blendEquationSeparate(pe[n], pe[a]), v = n, x = a), (r !== y || i !== b || o !== S || s !== C) && (e.blendFuncSeparate(me[r], me[i], me[o], me[s]), y = r, b = i, S = o, C = s), (c.equals(w) === !1 || l !== T) && (e.blendColor(c.r, c.g, c.b, l), w.copy(c), T = l), _ = t, E = !1;
	}
	function ge(t, n) {
		t.side === 2 ? ce(e.CULL_FACE) : se(e.CULL_FACE);
		let r = t.side === 1;
		n && (r = !r), _e(r), t.blending === 1 && t.transparent === !1 ? he(0) : he(t.blending, t.blendEquation, t.blendSrc, t.blendDst, t.blendEquationAlpha, t.blendSrcAlpha, t.blendDstAlpha, t.blendColor, t.blendAlpha, t.premultipliedAlpha), o.setFunc(t.depthFunc), o.setTest(t.depthTest), o.setMask(t.depthWrite), a.setMask(t.colorWrite);
		let i = t.stencilWrite;
		s.setTest(i), i && (s.setMask(t.stencilWriteMask), s.setFunc(t.stencilFunc, t.stencilRef, t.stencilFuncMask), s.setOp(t.stencilFail, t.stencilZFail, t.stencilZPass)), be(t.polygonOffset, t.polygonOffsetFactor, t.polygonOffsetUnits), t.alphaToCoverage === !0 ? se(e.SAMPLE_ALPHA_TO_COVERAGE) : ce(e.SAMPLE_ALPHA_TO_COVERAGE);
	}
	function _e(t) {
		D !== t && (t ? e.frontFace(e.CW) : e.frontFace(e.CCW), D = t);
	}
	function ve(t) {
		t === 0 ? ce(e.CULL_FACE) : (se(e.CULL_FACE), t !== O && (t === 1 ? e.cullFace(e.BACK) : t === 2 ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))), O = t;
	}
	function ye(t) {
		t !== k && (N && e.lineWidth(t), k = t);
	}
	function be(t, n, r) {
		t ? (se(e.POLYGON_OFFSET_FILL), (A !== n || j !== r) && (A = n, j = r, o.getReversed() && (n = -n, r = -r), e.polygonOffset(n, r))) : ce(e.POLYGON_OFFSET_FILL);
	}
	function xe(t) {
		t ? se(e.SCISSOR_TEST) : ce(e.SCISSOR_TEST);
	}
	function Se(t) {
		t === void 0 && (t = e.TEXTURE0 + M - 1), P !== t && (e.activeTexture(t), P = t);
	}
	function Ce(t, n, r) {
		r === void 0 && (r = P === null ? e.TEXTURE0 + M - 1 : P);
		let i = F[r];
		i === void 0 && (i = {
			type: void 0,
			texture: void 0
		}, F[r] = i), (i.type !== t || i.texture !== n) && (P !== r && (e.activeTexture(r), P = r), e.bindTexture(t, n || oe[t]), i.type = t, i.texture = n);
	}
	function we() {
		let t = F[P];
		t !== void 0 && t.type !== void 0 && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
	}
	function Te() {
		try {
			e.compressedTexImage2D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Ee() {
		try {
			e.compressedTexImage3D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function De() {
		try {
			e.texSubImage2D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Oe() {
		try {
			e.texSubImage3D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function ke() {
		try {
			e.compressedTexSubImage2D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Ae() {
		try {
			e.compressedTexSubImage3D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function L() {
		try {
			e.texStorage2D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function je() {
		try {
			e.texStorage3D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Me() {
		try {
			e.texImage2D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Ne() {
		try {
			e.texImage3D(...arguments);
		} catch (e) {
			H("WebGLState:", e);
		}
	}
	function Pe(t) {
		return d[t] === void 0 ? e.getParameter(t) : d[t];
	}
	function Fe(t, n) {
		d[t] !== n && (e.pixelStorei(t, n), d[t] = n);
	}
	function R(t) {
		ie.equals(t) === !1 && (e.scissor(t.x, t.y, t.z, t.w), ie.copy(t));
	}
	function Ie(t) {
		ae.equals(t) === !1 && (e.viewport(t.x, t.y, t.z, t.w), ae.copy(t));
	}
	function z(t, n) {
		let r = l.get(n);
		r === void 0 && (r = /* @__PURE__ */ new WeakMap(), l.set(n, r));
		let i = r.get(t);
		i === void 0 && (i = e.getUniformBlockIndex(n, t.name), e.uniformBlockBinding(n, i, i), r.set(t, i));
	}
	function B(t, n, r) {
		let i = l.get(n).get(t);
		c[i] !== r && (e.bindBufferBase(e.UNIFORM_BUFFER, i, r), c[i] = r);
	}
	function Le() {
		e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), o.setReversed(!1), e.clearDepth(1), e.stencilMask(4294967295), e.stencilFunc(e.ALWAYS, 0, 4294967295), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), e.pixelStorei(e.PACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_ALIGNMENT, 4), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.BROWSER_DEFAULT_WEBGL), e.pixelStorei(e.PACK_ROW_LENGTH, 0), e.pixelStorei(e.PACK_SKIP_PIXELS, 0), e.pixelStorei(e.PACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_ROW_LENGTH, 0), e.pixelStorei(e.UNPACK_IMAGE_HEIGHT, 0), e.pixelStorei(e.UNPACK_SKIP_PIXELS, 0), e.pixelStorei(e.UNPACK_SKIP_ROWS, 0), e.pixelStorei(e.UNPACK_SKIP_IMAGES, 0), u = {}, d = {}, P = null, F = {}, f = {}, c = {}, p = /* @__PURE__ */ new WeakMap(), m = [], h = null, g = !1, _ = null, v = null, y = null, b = null, x = null, S = null, C = null, w = new J(0, 0, 0), T = 0, E = !1, D = null, O = null, k = null, A = null, j = null, ie.set(0, 0, e.canvas.width, e.canvas.height), ae.set(0, 0, e.canvas.width, e.canvas.height), a.reset(), o.reset(), s.reset();
	}
	return {
		buffers: {
			color: a,
			depth: o,
			stencil: s
		},
		enable: se,
		disable: ce,
		bindFramebuffer: le,
		getBoundFramebuffer: ue,
		drawBuffers: de,
		useProgram: fe,
		setBlending: he,
		setMaterial: ge,
		setFlipSided: _e,
		setCullFace: ve,
		setLineWidth: ye,
		setPolygonOffset: be,
		setScissorTest: xe,
		activeTexture: Se,
		bindTexture: Ce,
		unbindTexture: we,
		compressedTexImage2D: Te,
		compressedTexImage3D: Ee,
		texImage2D: Me,
		texImage3D: Ne,
		pixelStorei: Fe,
		getParameter: Pe,
		updateUBOMapping: z,
		uniformBlockBinding: B,
		texStorage2D: L,
		texStorage3D: je,
		texSubImage2D: De,
		texSubImage3D: Oe,
		compressedTexSubImage2D: ke,
		compressedTexSubImage3D: Ae,
		scissor: R,
		viewport: Ie,
		reset: Le
	};
}
function md(e, t, n, r, i, a, o) {
	let s = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new W(), u = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set(), f, p = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new Set(), h = new FinalizationRegistry((e) => m.delete(e)), g = !1;
	try {
		g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
	} catch {}
	function _(e, t) {
		return g ? new OffscreenCanvas(e, t) : kt("canvas");
	}
	function v(e, t, n) {
		let r = 1, i = B(e);
		if ((i.width > n || i.height > n) && (r = n / Math.max(i.width, i.height)), r < 1) {
			if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap || typeof VideoFrame < "u" && e instanceof VideoFrame) {
				let n = Math.floor(r * i.width), a = Math.floor(r * i.height);
				f === void 0 && (f = _(n, a));
				let o = t ? _(n, a) : f;
				return o.width = n, o.height = a, o.getContext("2d").drawImage(e, 0, 0, n, a), V("WebGLRenderer: Texture has been resized from (" + i.width + "x" + i.height + ") to (" + n + "x" + a + ")."), o;
			}
			return "data" in e && V("WebGLRenderer: Image in DataTexture is too big (" + i.width + "x" + i.height + ")."), e;
		}
		return e;
	}
	function y(e) {
		return e.type === 1015 && (t.has("OES_texture_float_linear") === !1 || t.has("EXT_color_buffer_float") === !1) ? !1 : e.generateMipmaps;
	}
	function b(t) {
		e.generateMipmap(t);
	}
	function x(t) {
		return t.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : t.isWebGL3DRenderTarget ? e.TEXTURE_3D : t.isWebGLArrayRenderTarget || t.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
	}
	function S(n, r, i, a, o, s = !1) {
		if (n !== null) {
			if (e[n] !== void 0) return e[n];
			V("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n + "'");
		}
		let c;
		a && (c = t.get("EXT_texture_norm16"), c || V("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
		let l = r;
		if (r === e.RED && (i === e.FLOAT && (l = e.R32F), i === e.HALF_FLOAT && (l = e.R16F), i === e.UNSIGNED_BYTE && (l = e.R8), i === e.UNSIGNED_SHORT && c && (l = c.R16_EXT), i === e.SHORT && c && (l = c.R16_SNORM_EXT)), r === e.RED_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.R8UI), i === e.UNSIGNED_SHORT && (l = e.R16UI), i === e.UNSIGNED_INT && (l = e.R32UI), i === e.BYTE && (l = e.R8I), i === e.SHORT && (l = e.R16I), i === e.INT && (l = e.R32I)), r === e.RG && (i === e.FLOAT && (l = e.RG32F), i === e.HALF_FLOAT && (l = e.RG16F), i === e.UNSIGNED_BYTE && (l = e.RG8), i === e.UNSIGNED_SHORT && c && (l = c.RG16_EXT), i === e.SHORT && c && (l = c.RG16_SNORM_EXT)), r === e.RG_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RG8UI), i === e.UNSIGNED_SHORT && (l = e.RG16UI), i === e.UNSIGNED_INT && (l = e.RG32UI), i === e.BYTE && (l = e.RG8I), i === e.SHORT && (l = e.RG16I), i === e.INT && (l = e.RG32I)), r === e.RGB_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RGB8UI), i === e.UNSIGNED_SHORT && (l = e.RGB16UI), i === e.UNSIGNED_INT && (l = e.RGB32UI), i === e.BYTE && (l = e.RGB8I), i === e.SHORT && (l = e.RGB16I), i === e.INT && (l = e.RGB32I)), r === e.RGBA_INTEGER && (i === e.UNSIGNED_BYTE && (l = e.RGBA8UI), i === e.UNSIGNED_SHORT && (l = e.RGBA16UI), i === e.UNSIGNED_INT && (l = e.RGBA32UI), i === e.BYTE && (l = e.RGBA8I), i === e.SHORT && (l = e.RGBA16I), i === e.INT && (l = e.RGBA32I)), r === e.RGB && (i === e.UNSIGNED_SHORT && c && (l = c.RGB16_EXT), i === e.SHORT && c && (l = c.RGB16_SNORM_EXT), i === e.UNSIGNED_INT_5_9_9_9_REV && (l = e.RGB9_E5), i === e.UNSIGNED_INT_10F_11F_11F_REV && (l = e.R11F_G11F_B10F)), r === e.RGBA) {
			let t = s ? St : q.getTransfer(o);
			i === e.FLOAT && (l = e.RGBA32F), i === e.HALF_FLOAT && (l = e.RGBA16F), i === e.UNSIGNED_BYTE && (l = t === "srgb" ? e.SRGB8_ALPHA8 : e.RGBA8), i === e.UNSIGNED_SHORT && c && (l = c.RGBA16_EXT), i === e.SHORT && c && (l = c.RGBA16_SNORM_EXT), i === e.UNSIGNED_SHORT_4_4_4_4 && (l = e.RGBA4), i === e.UNSIGNED_SHORT_5_5_5_1 && (l = e.RGB5_A1);
		}
		return (l === e.R16F || l === e.R32F || l === e.RG16F || l === e.RG32F || l === e.RGBA16F || l === e.RGBA32F) && t.get("EXT_color_buffer_float"), l;
	}
	function C(t, n) {
		let r;
		return t ? n === null || n === 1014 || n === 1020 ? r = e.DEPTH24_STENCIL8 : n === 1015 ? r = e.DEPTH32F_STENCIL8 : n === 1012 && (r = e.DEPTH24_STENCIL8, V("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : n === null || n === 1014 || n === 1020 ? r = e.DEPTH_COMPONENT24 : n === 1015 ? r = e.DEPTH_COMPONENT32F : n === 1012 && (r = e.DEPTH_COMPONENT16), r;
	}
	function w(e, t) {
		return y(e) === !0 || e.isFramebufferTexture && e.minFilter !== 1003 && e.minFilter !== 1006 ? Math.log2(Math.max(t.width, t.height)) + 1 : e.mipmaps.length > 0 ? e.mipmaps.length : e.isCompressedTexture && Array.isArray(e.image) ? t.mipmaps.length : 1;
	}
	function T(e) {
		let t = new WeakRef(e);
		r.get(e).__ref = t, m.add(t), h.register(e, t, t);
	}
	function E(e) {
		let t = r.get(e).__ref;
		t !== void 0 && (m.delete(t), h.unregister(t));
	}
	function D(e) {
		k(e.target);
	}
	function O(e) {
		A(e.target);
	}
	function k(e) {
		e.removeEventListener("dispose", D), E(e), M(e), e.isVideoTexture && u.delete(e), e.isHTMLTexture && d.delete(e);
	}
	function A(e) {
		e.removeEventListener("dispose", O), E(e), ee(e);
	}
	function j() {
		for (let e of m) {
			let t = e.deref();
			t !== void 0 && (t.isRenderTarget === !0 ? A(t) : k(t));
		}
		m.clear(), d.clear();
	}
	function M(e) {
		let t = r.get(e);
		if (t.__webglInit === void 0) return;
		let n = e.source, i = p.get(n);
		if (i) {
			let r = i[t.__cacheKey];
			r.usedTimes--, r.usedTimes === 0 && N(e), Object.keys(i).length === 0 && p.delete(n);
		}
		r.remove(e);
	}
	function N(t) {
		let n = r.get(t);
		e.deleteTexture(n.__webglTexture);
		let i = t.source, a = p.get(i);
		delete a[n.__cacheKey], o.memory.textures--;
	}
	function ee(t) {
		let n = r.get(t);
		n.__depthDisposeCallback && n.__depthDisposeCallback();
		let i = t.depthTexture;
		if (i && i.renderTarget === t && k(i), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) {
			if (Array.isArray(n.__webglFramebuffer[t])) for (let r = 0; r < n.__webglFramebuffer[t].length; r++) e.deleteFramebuffer(n.__webglFramebuffer[t][r]);
			else e.deleteFramebuffer(n.__webglFramebuffer[t]);
			n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer[t]);
		}
		else {
			if (Array.isArray(n.__webglFramebuffer)) for (let t = 0; t < n.__webglFramebuffer.length; t++) e.deleteFramebuffer(n.__webglFramebuffer[t]);
			else e.deleteFramebuffer(n.__webglFramebuffer);
			if (n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer), n.__webglMultisampledFramebuffer && e.deleteFramebuffer(n.__webglMultisampledFramebuffer), n.__webglColorRenderbuffer) for (let t = 0; t < n.__webglColorRenderbuffer.length; t++) n.__webglColorRenderbuffer[t] && e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);
			n.__webglDepthRenderbuffer && e.deleteRenderbuffer(n.__webglDepthRenderbuffer);
		}
		let a = t.textures;
		for (let t = 0, n = a.length; t < n; t++) {
			let n = r.get(a[t]);
			n.__webglTexture && (e.deleteTexture(n.__webglTexture), o.memory.textures--), r.remove(a[t]);
		}
		r.remove(t);
	}
	let te = 0;
	function P() {
		te = 0;
	}
	function F() {
		return te;
	}
	function ne(e) {
		te = e;
	}
	function de() {
		let e = te;
		return e >= i.maxTextures && V("WebGLTextures: Trying to use " + (e + 1) + " texture units while this GPU supports only " + i.maxTextures), te += 1, e;
	}
	function fe(e) {
		let t = [];
		return t.push(e.wrapS), t.push(e.wrapT), t.push(e.wrapR || 0), t.push(e.magFilter), t.push(e.minFilter), t.push(e.anisotropy), t.push(e.internalFormat), t.push(e.format), t.push(e.type), t.push(e.generateMipmaps), t.push(e.mipmapsAutoUpdate), t.push(e.premultiplyAlpha), t.push(e.flipY), t.push(e.unpackAlignment), t.push(e.colorSpace), t.join();
	}
	function pe(t, i) {
		let a = r.get(t);
		if (t.isVideoTexture && Ie(t), t.isRenderTargetTexture === !1 && t.isExternalTexture !== !0 && t.version > 0 && a.__version !== t.version) {
			let e = t.image;
			if (e === null) V("WebGLRenderer: Texture marked for update but no image data found.");
			else if (e.complete === !1) V("WebGLRenderer: Texture marked for update but image is incomplete");
			else {
				we(a, t, i);
				return;
			}
		} else t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null);
		n.bindTexture(e.TEXTURE_2D, a.__webglTexture, e.TEXTURE0 + i);
	}
	function me(t, i) {
		let a = r.get(t);
		t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version ? we(a, t, i) : (t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null), n.bindTexture(e.TEXTURE_2D_ARRAY, a.__webglTexture, e.TEXTURE0 + i));
	}
	function he(t, i) {
		let a = r.get(t);
		t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version ? we(a, t, i) : n.bindTexture(e.TEXTURE_3D, a.__webglTexture, e.TEXTURE0 + i);
	}
	function ge(t, i) {
		let a = r.get(t);
		t.version > 0 && a.__version !== t.version ? Te(a, t, i) : n.bindTexture(e.TEXTURE_CUBE_MAP, a.__webglTexture, e.TEXTURE0 + i);
	}
	let _e = {
		[re]: e.REPEAT,
		[ie]: e.CLAMP_TO_EDGE,
		[ae]: e.MIRRORED_REPEAT
	}, ve = {
		[I]: e.NEAREST,
		[oe]: e.NEAREST_MIPMAP_NEAREST,
		[se]: e.NEAREST_MIPMAP_LINEAR,
		[ce]: e.LINEAR,
		[le]: e.LINEAR_MIPMAP_NEAREST,
		[ue]: e.LINEAR_MIPMAP_LINEAR
	}, ye = {
		512: e.NEVER,
		519: e.ALWAYS,
		513: e.LESS,
		515: e.LEQUAL,
		514: e.EQUAL,
		518: e.GEQUAL,
		516: e.GREATER,
		517: e.NOTEQUAL
	};
	function be(n, a) {
		let o = a.magFilter, s = a.minFilter;
		if (a.type === 1015 && a.format !== 1026 && a.format !== 1027 && t.has("OES_texture_float_linear") === !1 && ((o !== 1003 || s !== 1003 && s !== 1004) && Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), o = I, s = s !== 1003 && s !== 1006 && a.mipmaps.length > 0 ? oe : I), e.texParameteri(n, e.TEXTURE_WRAP_S, _e[a.wrapS]), e.texParameteri(n, e.TEXTURE_WRAP_T, _e[a.wrapT]), (n === e.TEXTURE_3D || n === e.TEXTURE_2D_ARRAY) && e.texParameteri(n, e.TEXTURE_WRAP_R, _e[a.wrapR]), e.texParameteri(n, e.TEXTURE_MAG_FILTER, ve[o]), e.texParameteri(n, e.TEXTURE_MIN_FILTER, ve[s]), a.compareFunction && (e.texParameteri(n, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(n, e.TEXTURE_COMPARE_FUNC, ye[a.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
			if (a.magFilter === 1003 || a.minFilter !== 1005 && a.minFilter !== 1008 || a.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
			if (a.anisotropy > 1 || r.get(a).__currentAnisotropy) {
				let o = t.get("EXT_texture_filter_anisotropic");
				e.texParameterf(n, o.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, i.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy;
			}
		}
	}
	function xe(t, n) {
		let r = !1;
		t.__webglInit === void 0 && (t.__webglInit = !0, n.addEventListener("dispose", D), T(n));
		let i = n.source, a = p.get(i);
		a === void 0 && (a = {}, p.set(i, a));
		let s = fe(n);
		if (s !== t.__cacheKey) {
			a[s] === void 0 && (a[s] = {
				texture: e.createTexture(),
				usedTimes: 0
			}, o.memory.textures++, r = !0), a[s].usedTimes++;
			let i = a[t.__cacheKey];
			i !== void 0 && (a[t.__cacheKey].usedTimes--, i.usedTimes === 0 && N(n)), t.__cacheKey = s, t.__webglTexture = a[s].texture;
		}
		return r;
	}
	function Se(e, t, n) {
		return Math.floor(Math.floor(e / n) / t);
	}
	function Ce(t, r, i, a) {
		let o = t.updateRanges;
		if (o.length === 0) n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, r.width, r.height, i, a, r.data);
		else {
			o.sort((e, t) => e.start - t.start);
			let s = 0;
			for (let e = 1; e < o.length; e++) {
				let t = o[s], n = o[e], i = t.start + t.count, a = Se(n.start, r.width, 4), c = Se(t.start, r.width, 4);
				n.start <= i + 1 && a === c && Se(n.start + n.count - 1, r.width, 4) === a ? t.count = Math.max(t.count, n.start + n.count - t.start) : (++s, o[s] = n);
			}
			o.length = s + 1;
			let c = n.getParameter(e.UNPACK_ROW_LENGTH), l = n.getParameter(e.UNPACK_SKIP_PIXELS), u = n.getParameter(e.UNPACK_SKIP_ROWS);
			n.pixelStorei(e.UNPACK_ROW_LENGTH, r.width);
			for (let t = 0, s = o.length; t < s; t++) {
				let s = o[t], c = Math.floor(s.start / 4), l = Math.ceil(s.count / 4), u = c % r.width, d = Math.floor(c / r.width), f = l;
				n.pixelStorei(e.UNPACK_SKIP_PIXELS, u), n.pixelStorei(e.UNPACK_SKIP_ROWS, d), n.texSubImage2D(e.TEXTURE_2D, 0, u, d, f, 1, i, a, r.data);
			}
			t.clearUpdateRanges(), n.pixelStorei(e.UNPACK_ROW_LENGTH, c), n.pixelStorei(e.UNPACK_SKIP_PIXELS, l), n.pixelStorei(e.UNPACK_SKIP_ROWS, u);
		}
	}
	function we(t, o, s) {
		let c = e.TEXTURE_2D;
		(o.isDataArrayTexture || o.isCompressedArrayTexture) && (c = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (c = e.TEXTURE_3D);
		let l = xe(t, o), u = o.source;
		n.bindTexture(c, t.__webglTexture, e.TEXTURE0 + s);
		let f = r.get(u);
		if (u.version !== f.__version || l === !0) {
			if (n.activeTexture(e.TEXTURE0 + s), !(typeof ImageBitmap < "u" && o.image instanceof ImageBitmap)) {
				let t = q.getPrimaries(q.workingColorSpace), r = o.colorSpace === "" ? null : q.getPrimaries(o.colorSpace), i = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
				n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, i);
			}
			n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment);
			let r = v(o.image, !1, i.maxTextureSize);
			r = z(o, r);
			let p = a.convert(o.format, o.colorSpace), m = a.convert(o.type), h = S(o.internalFormat, p, m, o.normalized, o.colorSpace, o.isVideoTexture);
			be(c, o);
			let g, _ = o.mipmaps, x = o.isVideoTexture !== !0, T = f.__version === void 0 || l === !0, E = u.dataReady, D = w(o, r);
			if (o.isDepthTexture) h = C(o.format === Oe, o.type), T && (x ? n.texStorage2D(e.TEXTURE_2D, 1, h, r.width, r.height) : n.texImage2D(e.TEXTURE_2D, 0, h, r.width, r.height, 0, p, m, null));
			else if (o.isDataTexture) {
				if (_.length > 0) {
					x && T && n.texStorage2D(e.TEXTURE_2D, D, h, _[0].width, _[0].height);
					for (let t = 0, r = _.length; t < r; t++) g = _[t], x ? E && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, g.width, g.height, p, m, g.data) : n.texImage2D(e.TEXTURE_2D, t, h, g.width, g.height, 0, p, m, g.data);
					o.generateMipmaps = !1;
				} else x ? (T && n.texStorage2D(e.TEXTURE_2D, D, h, r.width, r.height), E && Ce(o, r, p, m)) : n.texImage2D(e.TEXTURE_2D, 0, h, r.width, r.height, 0, p, m, r.data);
			} else if (o.isCompressedTexture) {
				if (o.isCompressedArrayTexture) {
					x && T && n.texStorage3D(e.TEXTURE_2D_ARRAY, D, h, _[0].width, _[0].height, r.depth);
					for (let t = 0, i = _.length; t < i; t++) if (g = _[t], o.format !== 1023) {
						if (p !== null) {
							if (x) {
								if (E) {
									if (o.layerUpdates.size > 0) {
										let r = uc(g.width, g.height, o.format, o.type);
										for (let i of o.layerUpdates) {
											let a = g.data.subarray(i * r / g.data.BYTES_PER_ELEMENT, (i + 1) * r / g.data.BYTES_PER_ELEMENT);
											n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, i, g.width, g.height, 1, p, a);
										}
									} else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, g.width, g.height, r.depth, p, g.data);
								}
							} else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, t, h, g.width, g.height, r.depth, 0, g.data, 0, 0);
						} else V("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
					} else x ? E && n.texSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, g.width, g.height, r.depth, p, m, g.data) : n.texImage3D(e.TEXTURE_2D_ARRAY, t, h, g.width, g.height, r.depth, 0, p, m, g.data);
					o.layerUpdates.size > 0 && o.clearLayerUpdates();
				} else {
					x && T && n.texStorage2D(e.TEXTURE_2D, D, h, _[0].width, _[0].height);
					for (let t = 0, r = _.length; t < r; t++) g = _[t], o.format === 1023 ? x ? E && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, g.width, g.height, p, m, g.data) : n.texImage2D(e.TEXTURE_2D, t, h, g.width, g.height, 0, p, m, g.data) : p === null ? V("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : x ? E && n.compressedTexSubImage2D(e.TEXTURE_2D, t, 0, 0, g.width, g.height, p, g.data) : n.compressedTexImage2D(e.TEXTURE_2D, t, h, g.width, g.height, 0, g.data);
				}
			} else if (o.isDataArrayTexture) {
				if (x) {
					if (T && n.texStorage3D(e.TEXTURE_2D_ARRAY, D, h, r.width, r.height, r.depth), E) {
						if (o.layerUpdates.size > 0) {
							let t = uc(r.width, r.height, o.format, o.type);
							for (let i of o.layerUpdates) {
								let a = r.data.subarray(i * t / r.data.BYTES_PER_ELEMENT, (i + 1) * t / r.data.BYTES_PER_ELEMENT);
								n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, i, r.width, r.height, 1, p, m, a);
							}
							o.clearLayerUpdates();
						} else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, r.width, r.height, r.depth, p, m, r.data);
					}
				} else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, h, r.width, r.height, r.depth, 0, p, m, r.data);
			} else if (o.isData3DTexture) x ? (T && n.texStorage3D(e.TEXTURE_3D, D, h, r.width, r.height, r.depth), E && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, r.width, r.height, r.depth, p, m, r.data)) : n.texImage3D(e.TEXTURE_3D, 0, h, r.width, r.height, r.depth, 0, p, m, r.data);
			else if (o.isFramebufferTexture) {
				if (T) {
					if (x) n.texStorage2D(e.TEXTURE_2D, D, h, r.width, r.height);
					else {
						let t = r.width, i = r.height;
						for (let r = 0; r < D; r++) n.texImage2D(e.TEXTURE_2D, r, h, t, i, 0, p, m, null), t >>= 1, i >>= 1;
					}
				}
			} else if (o.isHTMLTexture) {
				if (typeof e.texElementSubImage2D == "function") {
					let i = e.canvas;
					if (i.getAttribute("content") !== "drawable" && i.setAttribute("content", "drawable"), r.hasAttribute("drawable") || r.setAttribute("drawable", ""), r.parentNode !== i) {
						i.appendChild(r), d.add(o), i.onpaint = (e) => {
							let t = e.changedElements;
							for (let e of d) t.includes(e.image) && (e.needsUpdate = !0);
						}, i.requestPaint();
						return;
					}
					let a;
					try {
						a = i.getElementImageDefaultSize(r);
					} catch (e) {
						if (e.name !== "InvalidStateError") throw e;
						i.requestPaint();
						return;
					}
					let s = Math.ceil(a.width), c = Math.ceil(a.height);
					if (s === 0 || c === 0) return;
					(T || t.__width !== s || t.__height !== c) && (n.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, s, c, 0, e.RGBA, e.UNSIGNED_BYTE, null), t.__width = s, t.__height = c), e.texElementSubImage2D(e.TEXTURE_2D, 0, 0, 0, r, {
						width: s,
						height: c
					}), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
				}
			} else if (_.length > 0) {
				if (x && T) {
					let t = B(_[0]);
					n.texStorage2D(e.TEXTURE_2D, D, h, t.width, t.height);
				}
				for (let t = 0, r = _.length; t < r; t++) g = _[t], x ? E && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, p, m, g) : n.texImage2D(e.TEXTURE_2D, t, h, p, m, g);
				o.generateMipmaps = !1;
			} else if (x) {
				if (T) {
					let t = B(r);
					n.texStorage2D(e.TEXTURE_2D, D, h, t.width, t.height);
				}
				E && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, p, m, r);
			} else n.texImage2D(e.TEXTURE_2D, 0, h, p, m, r);
			y(o) && o.mipmapsAutoUpdate === !0 && b(c), f.__version = u.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function Te(t, o, s) {
		if (o.image.length !== 6) return;
		let c = xe(t, o), l = o.source;
		n.bindTexture(e.TEXTURE_CUBE_MAP, t.__webglTexture, e.TEXTURE0 + s);
		let u = r.get(l);
		if (l.version !== u.__version || c === !0) {
			n.activeTexture(e.TEXTURE0 + s);
			let t = q.getPrimaries(q.workingColorSpace), r = o.colorSpace === "" ? null : q.getPrimaries(o.colorSpace), d = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
			n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), n.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, d);
			let f = o.isCompressedTexture || o.image[0].isCompressedTexture, p = o.image[0] && o.image[0].isDataTexture, m = [];
			for (let e = 0; e < 6; e++) !f && !p ? m[e] = v(o.image[e], !0, i.maxCubemapSize) : m[e] = p ? o.image[e].image : o.image[e], m[e] = z(o, m[e]);
			let h = m[0], g = a.convert(o.format, o.colorSpace), _ = a.convert(o.type), x = S(o.internalFormat, g, _, o.normalized, o.colorSpace), T = o.isVideoTexture !== !0, E = u.__version === void 0 || c === !0, D = l.dataReady, O = w(o, h);
			be(e.TEXTURE_CUBE_MAP, o);
			let k;
			if (o.isDepthTexture) {
				if (x = C(o.format === Oe, o.type), E) {
					if (T) n.texStorage2D(e.TEXTURE_CUBE_MAP, 1, x, h.width, h.height);
					else for (let t = 0; t < 6; t++) n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, h.width, h.height, 0, g, _, null);
				}
			} else if (f) {
				T && E && n.texStorage2D(e.TEXTURE_CUBE_MAP, O, x, h.width, h.height);
				for (let t = 0; t < 6; t++) {
					k = m[t].mipmaps;
					for (let r = 0; r < k.length; r++) {
						let i = k[r];
						o.format === 1023 ? T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, g, _, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, x, i.width, i.height, 0, g, _, i.data) : g === null ? V("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : T ? D && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, g, i.data) : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, x, i.width, i.height, 0, i.data);
					}
				}
			} else {
				if (k = o.mipmaps, T && E) {
					k.length > 0 && O++;
					let t = B(m[0]);
					n.texStorage2D(e.TEXTURE_CUBE_MAP, O, x, t.width, t.height);
				}
				for (let t = 0; t < 6; t++) if (p) {
					T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, m[t].width, m[t].height, g, _, m[t].data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, m[t].width, m[t].height, 0, g, _, m[t].data);
					for (let r = 0; r < k.length; r++) {
						let i = k[r].image[t].image;
						T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, i.width, i.height, g, _, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, x, i.width, i.height, 0, g, _, i.data);
					}
				} else {
					T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, g, _, m[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, x, g, _, m[t]);
					for (let r = 0; r < k.length; r++) {
						let i = k[r];
						T ? D && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, g, _, i.image[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, x, g, _, i.image[t]);
					}
				}
			}
			y(o) && o.mipmapsAutoUpdate === !0 && b(e.TEXTURE_CUBE_MAP), u.__version = l.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function Ee(t, i, o, c, l, u) {
		let d = a.convert(o.format, o.colorSpace), f = a.convert(o.type), p = S(o.internalFormat, d, f, o.normalized, o.colorSpace), m = r.get(i), h = r.get(o);
		if (h.__renderTarget = i, !m.__hasExternalTextures) {
			let t = Math.max(1, i.width >> u), r = Math.max(1, i.height >> u);
			l === e.TEXTURE_3D || l === e.TEXTURE_2D_ARRAY ? n.texImage3D(l, u, p, t, r, i.depth, 0, d, f, null) : n.texImage2D(l, u, p, t, r, 0, d, f, null);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, t), R(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, c, l, h.__webglTexture, 0, Fe(i)) : (l === e.TEXTURE_2D || l >= e.TEXTURE_CUBE_MAP_POSITIVE_X && l <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, c, l, h.__webglTexture, u), n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function De(t, n, r) {
		if (e.bindRenderbuffer(e.RENDERBUFFER, t), n.depthBuffer) {
			let i = n.depthTexture, a = i && i.isDepthTexture ? i.type : null, o = C(n.stencilBuffer, a), c = n.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
			R(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, Fe(n), o, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, Fe(n), o, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, o, n.width, n.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, c, e.RENDERBUFFER, t);
		} else {
			let t = n.textures;
			for (let i = 0; i < t.length; i++) {
				let o = t[i], c = a.convert(o.format, o.colorSpace), l = a.convert(o.type), u = S(o.internalFormat, c, l, o.normalized, o.colorSpace);
				R(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, Fe(n), u, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, Fe(n), u, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, u, n.width, n.height);
			}
		}
		e.bindRenderbuffer(e.RENDERBUFFER, null);
	}
	function ke(t, i, a) {
		let o = i.isWebGLCubeRenderTarget === !0;
		if (n.bindFramebuffer(e.FRAMEBUFFER, t), !(i.depthTexture && i.depthTexture.isDepthTexture)) throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
		let c = r.get(i.depthTexture);
		c.__renderTarget = i;
		let l = o ? i.depthTexture.image[0] : i.depthTexture.image;
		c.__webglTexture && l.width === i.width && l.height === i.height || (l.width = i.width, l.height = i.height, i.depthTexture.needsUpdate = !0), o ? ge(i.depthTexture, 0) : pe(i.depthTexture, 0);
		let u = c.__webglTexture, d = Fe(i), f = o ? e.TEXTURE_CUBE_MAP_POSITIVE_X + a : e.TEXTURE_2D, p = i.depthTexture.format === 1027 ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
		if (i.depthTexture.format === 1026) R(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, f, u, 0, d) : e.framebufferTexture2D(e.FRAMEBUFFER, p, f, u, 0);
		else if (i.depthTexture.format === 1027) R(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, p, f, u, 0, d) : e.framebufferTexture2D(e.FRAMEBUFFER, p, f, u, 0);
		else throw Error("THREE.WebGLTextures: Unknown depthTexture format.");
	}
	function Ae(t) {
		let i = r.get(t), a = t.isWebGLCubeRenderTarget === !0;
		if (i.__boundDepthTexture !== t.depthTexture) {
			let e = t.depthTexture;
			if (i.__depthDisposeCallback && i.__depthDisposeCallback(), e) {
				let t = () => {
					delete i.__boundDepthTexture, delete i.__depthDisposeCallback, e.removeEventListener("dispose", t);
				};
				e.addEventListener("dispose", t), i.__depthDisposeCallback = t;
			}
			i.__boundDepthTexture = e;
		}
		if (t.depthTexture && !i.__autoAllocateDepthBuffer) {
			if (a) for (let e = 0; e < 6; e++) ke(i.__webglFramebuffer[e], t, e);
			else t.texture.mipmaps.length > 0 ? ke(i.__webglFramebuffer[0], t, 0) : ke(i.__webglFramebuffer, t, 0);
		} else if (a) {
			i.__webglDepthbuffer = [];
			for (let r = 0; r < 6; r++) if (n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[r]), i.__webglDepthbuffer[r] === void 0) i.__webglDepthbuffer[r] = e.createRenderbuffer(), De(i.__webglDepthbuffer[r], t, !1);
			else {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, a = i.__webglDepthbuffer[r];
				e.bindRenderbuffer(e.RENDERBUFFER, a), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, a);
			}
		} else if (t.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[0]) : n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer), i.__webglDepthbuffer === void 0) i.__webglDepthbuffer = e.createRenderbuffer(), De(i.__webglDepthbuffer, t, !1);
		else {
			let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, r = i.__webglDepthbuffer;
			e.bindRenderbuffer(e.RENDERBUFFER, r), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, r);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function L(t, n, i) {
		let a = r.get(t);
		n !== void 0 && Ee(a.__webglFramebuffer, t, t.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), i !== void 0 && Ae(t);
	}
	function je(t) {
		let i = t.texture, s = r.get(t), c = r.get(i);
		t.addEventListener("dispose", O), T(t);
		let l = t.textures, u = t.isWebGLCubeRenderTarget === !0, d = l.length > 1;
		if (d || (c.__webglTexture === void 0 && (c.__webglTexture = e.createTexture()), c.__version = i.version, o.memory.textures++), u) {
			s.__webglFramebuffer = [];
			for (let t = 0; t < 6; t++) if (i.mipmaps.length > 0) {
				s.__webglFramebuffer[t] = [];
				for (let n = 0; n < i.mipmaps.length; n++) s.__webglFramebuffer[t][n] = e.createFramebuffer();
			} else s.__webglFramebuffer[t] = e.createFramebuffer();
		} else {
			if (i.mipmaps.length > 0) {
				s.__webglFramebuffer = [];
				for (let t = 0; t < i.mipmaps.length; t++) s.__webglFramebuffer[t] = e.createFramebuffer();
			} else s.__webglFramebuffer = e.createFramebuffer();
			if (d) for (let t = 0, n = l.length; t < n; t++) {
				let n = r.get(l[t]);
				n.__webglTexture === void 0 && (n.__webglTexture = e.createTexture(), o.memory.textures++);
			}
			if (t.samples > 0 && R(t) === !1) {
				s.__webglMultisampledFramebuffer = e.createFramebuffer(), s.__webglColorRenderbuffer = [], n.bindFramebuffer(e.FRAMEBUFFER, s.__webglMultisampledFramebuffer);
				for (let n = 0; n < l.length; n++) {
					let r = l[n];
					s.__webglColorRenderbuffer[n] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
					let i = a.convert(r.format, r.colorSpace), o = a.convert(r.type), c = S(r.internalFormat, i, o, r.normalized, r.colorSpace, t.isXRRenderTarget === !0), u = Fe(t);
					e.renderbufferStorageMultisample(e.RENDERBUFFER, u, c, t.width, t.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + n, e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
				}
				e.bindRenderbuffer(e.RENDERBUFFER, null), t.depthBuffer && (s.__webglDepthRenderbuffer = e.createRenderbuffer(), De(s.__webglDepthRenderbuffer, t, !0)), n.bindFramebuffer(e.FRAMEBUFFER, null);
			}
		}
		if (u) {
			n.bindTexture(e.TEXTURE_CUBE_MAP, c.__webglTexture), be(e.TEXTURE_CUBE_MAP, i);
			for (let n = 0; n < 6; n++) if (i.mipmaps.length > 0) for (let r = 0; r < i.mipmaps.length; r++) Ee(s.__webglFramebuffer[n][r], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, r);
			else Ee(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, 0);
			y(i) ? b(e.TEXTURE_CUBE_MAP) : i.mipmaps.length > 0 && e.texParameteri(e.TEXTURE_CUBE_MAP, e.TEXTURE_MAX_LEVEL, i.mipmaps.length - 1), n.unbindTexture();
		} else if (d) {
			for (let i = 0, a = l.length; i < a; i++) {
				let a = l[i], o = r.get(a), c = e.TEXTURE_2D;
				(t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (c = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(c, o.__webglTexture), be(c, a), Ee(s.__webglFramebuffer, t, a, e.COLOR_ATTACHMENT0 + i, c, 0), y(a) && b(c);
			}
			n.unbindTexture();
		} else {
			let r = e.TEXTURE_2D;
			if ((t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (r = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(r, c.__webglTexture), be(r, i), i.mipmaps.length > 0) for (let n = 0; n < i.mipmaps.length; n++) Ee(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, r, n);
			else Ee(s.__webglFramebuffer, t, i, e.COLOR_ATTACHMENT0, r, 0);
			y(i) ? b(r) : i.mipmaps.length > 0 && e.texParameteri(r, e.TEXTURE_MAX_LEVEL, i.mipmaps.length - 1), n.unbindTexture();
		}
		t.depthBuffer && Ae(t);
	}
	function Me(e) {
		let t = e.textures;
		for (let i = 0, a = t.length; i < a; i++) {
			let a = t[i];
			if (y(a) && a.mipmapsAutoUpdate === !0) {
				let t = x(e), i = r.get(a).__webglTexture;
				n.bindTexture(t, i), b(t), n.unbindTexture();
			}
		}
	}
	let Ne = [];
	function Pe(t) {
		if (t.samples > 0) {
			if (R(t) === !1) {
				let i = t.textures, a = t.width, o = t.height, s = e.COLOR_BUFFER_BIT, l = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, u = r.get(t), d = i.length > 1;
				if (d) for (let t = 0; t < i.length; t++) n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, null), n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, null, 0);
				n.bindFramebuffer(e.READ_FRAMEBUFFER, u.__webglMultisampledFramebuffer), t.texture.mipmaps.length > 0 ? n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer[0]) : n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer);
				for (let n = 0; n < i.length; n++) {
					if (t.resolveDepthBuffer && (t.depthBuffer && (s |= e.DEPTH_BUFFER_BIT), t.stencilBuffer && t.resolveStencilBuffer && (s |= e.STENCIL_BUFFER_BIT)), d) {
						e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, u.__webglColorRenderbuffer[n]);
						let t = r.get(i[n]).__webglTexture;
						e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0);
					}
					e.blitFramebuffer(0, 0, a, o, 0, 0, a, o, s, e.NEAREST), c === !0 && (Ne.length = 0, Ne.push(e.COLOR_ATTACHMENT0 + n), t.depthBuffer && t.storeMultisampledDepthBuffer === !1 && Ne.push(l), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, Ne));
				}
				if (n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), d) for (let t = 0; t < i.length; t++) {
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, u.__webglColorRenderbuffer[t]);
					let a = r.get(i[t]).__webglTexture;
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, a, 0);
				}
				n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
			} else if (t.depthBuffer && t.storeMultisampledDepthBuffer === !1 && c) {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
				e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [n]);
			}
		}
	}
	function Fe(e) {
		return Math.min(i.maxSamples, e.samples);
	}
	function R(e) {
		let n = r.get(e);
		return e.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && n.__useRenderToTexture !== !1;
	}
	function Ie(e) {
		let t = o.render.frame;
		u.get(e) !== t && (u.set(e, t), e.update());
	}
	function z(e, t) {
		let n = e.colorSpace, r = e.format, i = e.type;
		return e.isCompressedTexture === !0 || e.isVideoTexture === !0 || n !== "srgb-linear" && n !== "" && (q.getTransfer(n) === "srgb" ? (r !== 1023 || i !== 1009) && V("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : H("WebGLTextures: Unsupported texture color space:", n)), t;
	}
	function B(e) {
		return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement ? (l.width = e.naturalWidth || e.width, l.height = e.naturalHeight || e.height) : typeof VideoFrame < "u" && e instanceof VideoFrame ? (l.width = e.displayWidth, l.height = e.displayHeight) : (l.width = e.width, l.height = e.height), l;
	}
	this.allocateTextureUnit = de, this.resetTextureUnits = P, this.getTextureUnits = F, this.setTextureUnits = ne, this.setTexture2D = pe, this.setTexture2DArray = me, this.setTexture3D = he, this.setTextureCube = ge, this.rebindTextures = L, this.setupRenderTarget = je, this.updateRenderTargetMipmap = Me, this.updateMultisampleRenderTarget = Pe, this.setupDepthRenderbuffer = Ae, this.setupFrameBufferTexture = Ee, this.useMultisampledRTT = R, this.dispose = j;
}
function hd(e, t) {
	function n(n, r = "") {
		let i, a = q.getTransfer(r);
		if (n === 1009) return e.UNSIGNED_BYTE;
		if (n === 1017) return e.UNSIGNED_SHORT_4_4_4_4;
		if (n === 1018) return e.UNSIGNED_SHORT_5_5_5_1;
		if (n === 35902) return e.UNSIGNED_INT_5_9_9_9_REV;
		if (n === 35899) return e.UNSIGNED_INT_10F_11F_11F_REV;
		if (n === 1010) return e.BYTE;
		if (n === 1011) return e.SHORT;
		if (n === 1012) return e.UNSIGNED_SHORT;
		if (n === 1013) return e.INT;
		if (n === 1014) return e.UNSIGNED_INT;
		if (n === 1015) return e.FLOAT;
		if (n === 1016) return e.HALF_FLOAT;
		if (n === 1021) return e.ALPHA;
		if (n === 1022) return e.RGB;
		if (n === 1023) return e.RGBA;
		if (n === 1026) return e.DEPTH_COMPONENT;
		if (n === 1027) return e.DEPTH_STENCIL;
		if (n === 1028) return e.RED;
		if (n === 1029) return e.RED_INTEGER;
		if (n === 1030) return e.RG;
		if (n === 1031) return e.RG_INTEGER;
		if (n === 1033) return e.RGBA_INTEGER;
		if (n === 33776 || n === 33777 || n === 33778 || n === 33779) {
			if (a === "srgb") {
				if (i = t.get("WEBGL_compressed_texture_s3tc_srgb"), i !== null) {
					if (n === 33776) return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
					if (n === 33777) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
					if (n === 33778) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
					if (n === 33779) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
				} else return null;
			} else if (i = t.get("WEBGL_compressed_texture_s3tc"), i !== null) {
				if (n === 33776) return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
				if (n === 33777) return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
				if (n === 33778) return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
				if (n === 33779) return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
			} else return null;
		}
		if (n === 35840 || n === 35841 || n === 35842 || n === 35843) {
			if (i = t.get("WEBGL_compressed_texture_pvrtc"), i !== null) {
				if (n === 35840) return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
				if (n === 35841) return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
				if (n === 35842) return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
				if (n === 35843) return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
			} else return null;
		}
		if (n === 36196 || n === 37492 || n === 37496 || n === 37488 || n === 37489 || n === 37490 || n === 37491) {
			if (i = t.get("WEBGL_compressed_texture_etc"), i !== null) {
				if (n === 36196 || n === 37492) return a === "srgb" ? i.COMPRESSED_SRGB8_ETC2 : i.COMPRESSED_RGB8_ETC2;
				if (n === 37496) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i.COMPRESSED_RGBA8_ETC2_EAC;
				if (n === 37488) return i.COMPRESSED_R11_EAC;
				if (n === 37489) return i.COMPRESSED_SIGNED_R11_EAC;
				if (n === 37490) return i.COMPRESSED_RG11_EAC;
				if (n === 37491) return i.COMPRESSED_SIGNED_RG11_EAC;
			} else return null;
		}
		if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821) {
			if (i = t.get("WEBGL_compressed_texture_astc"), i !== null) {
				if (n === 37808) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i.COMPRESSED_RGBA_ASTC_4x4_KHR;
				if (n === 37809) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i.COMPRESSED_RGBA_ASTC_5x4_KHR;
				if (n === 37810) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i.COMPRESSED_RGBA_ASTC_5x5_KHR;
				if (n === 37811) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i.COMPRESSED_RGBA_ASTC_6x5_KHR;
				if (n === 37812) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i.COMPRESSED_RGBA_ASTC_6x6_KHR;
				if (n === 37813) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i.COMPRESSED_RGBA_ASTC_8x5_KHR;
				if (n === 37814) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i.COMPRESSED_RGBA_ASTC_8x6_KHR;
				if (n === 37815) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i.COMPRESSED_RGBA_ASTC_8x8_KHR;
				if (n === 37816) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i.COMPRESSED_RGBA_ASTC_10x5_KHR;
				if (n === 37817) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i.COMPRESSED_RGBA_ASTC_10x6_KHR;
				if (n === 37818) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i.COMPRESSED_RGBA_ASTC_10x8_KHR;
				if (n === 37819) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i.COMPRESSED_RGBA_ASTC_10x10_KHR;
				if (n === 37820) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i.COMPRESSED_RGBA_ASTC_12x10_KHR;
				if (n === 37821) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i.COMPRESSED_RGBA_ASTC_12x12_KHR;
			} else return null;
		}
		if (n === 36492 || n === 36494 || n === 36495) {
			if (i = t.get("EXT_texture_compression_bptc"), i !== null) {
				if (n === 36492) return a === "srgb" ? i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
				if (n === 36494) return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
				if (n === 36495) return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
			} else return null;
		}
		if (n === 36283 || n === 36284 || n === 36285 || n === 36286) {
			if (i = t.get("EXT_texture_compression_rgtc"), i !== null) {
				if (n === 36283) return i.COMPRESSED_RED_RGTC1_EXT;
				if (n === 36284) return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
				if (n === 36285) return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
				if (n === 36286) return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
			} else return null;
		}
		return n === 1020 ? e.UNSIGNED_INT_24_8 : e[n] === void 0 ? null : e[n];
	}
	return { convert: n };
}
var gd = "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", _d = "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", vd = class {
	constructor() {
		this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
	}
	init(e, t) {
		if (this.texture === null) {
			let n = new Ja(e.texture);
			(e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
		}
	}
	getMesh(e) {
		if (this.texture !== null && this.mesh === null) {
			let t = e.cameras[0].viewport, n = new Qo({
				vertexShader: gd,
				fragmentShader: _d,
				uniforms: {
					depthColor: { value: this.texture },
					depthWidth: { value: t.z },
					depthHeight: { value: t.w }
				}
			});
			this.mesh = new pa(new Vo(20, 20), n);
		}
		return this.mesh;
	}
	reset() {
		this.texture = null, this.mesh = null;
	}
	getDepthTexture() {
		return this.texture;
	}
}, yd = class extends Lt {
	constructor(e, t) {
		super();
		let n = this, r = null, i = 1, a = null, o = "local-floor", s = 1, c = null, l = null, u = null, d = null, f = null, p = null, m = typeof XRWebGLBinding < "u", h = new vd(), g = {}, _ = t.getContextAttributes(), v = null, y = null, b = [], x = [], S = new W(), C = null, w = null, T = new Is();
		T.viewport = new kn();
		let E = new Is();
		E.viewport = new kn();
		let D = [T, E], O = new Ws(), k = null, A = null;
		this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(e) {
			let t = b[e];
			return t === void 0 && (t = new fr(), b[e] = t), t.getTargetRaySpace();
		}, this.getControllerGrip = function(e) {
			let t = b[e];
			return t === void 0 && (t = new fr(), b[e] = t), t.getGripSpace();
		}, this.getHand = function(e) {
			let t = b[e];
			return t === void 0 && (t = new fr(), b[e] = t), t.getHandSpace();
		};
		function j(e) {
			let t = x.indexOf(e.inputSource);
			if (t === -1) return;
			let n = b[t];
			n !== void 0 && (n.update(e.inputSource, e.frame, c || a), n.dispatchEvent({
				type: e.type,
				data: e.inputSource
			}));
		}
		function M() {
			r.removeEventListener("select", j), r.removeEventListener("selectstart", j), r.removeEventListener("selectend", j), r.removeEventListener("squeeze", j), r.removeEventListener("squeezestart", j), r.removeEventListener("squeezeend", j), r.removeEventListener("end", M), r.removeEventListener("inputsourceschange", N);
			for (let e = 0; e < b.length; e++) {
				let t = x[e];
				t !== null && (x[e] = null, b[e].disconnect(t));
			}
			k = null, A = null, h.reset();
			for (let e in g) delete g[e];
			if (e.setRenderTarget(v), f = null, d = null, u = null, r = null, y = null, ne.stop(), n.isPresenting = !1, e.setPixelRatio(C), e.setSize(S.width, S.height, !1), w !== null) {
				let e = w.camera;
				e.fov = w.fov, e.zoom = w.zoom, e.updateProjectionMatrix(), w = null;
			}
			n.dispatchEvent({ type: "sessionend" });
		}
		this.setFramebufferScaleFactor = function(e) {
			i = e, n.isPresenting === !0 && V("WebXRManager: Cannot change framebuffer scale while presenting.");
		}, this.setReferenceSpaceType = function(e) {
			o = e, n.isPresenting === !0 && V("WebXRManager: Cannot change reference space type while presenting.");
		}, this.getReferenceSpace = function() {
			return c || a;
		}, this.setReferenceSpace = function(e) {
			c = e;
		}, this.getBaseLayer = function() {
			return d === null ? f : d;
		}, this.getBinding = function() {
			return u === null && m && (u = new XRWebGLBinding(r, t)), u;
		}, this.getFrame = function() {
			return p;
		}, this.getSession = function() {
			return r;
		}, this.setSession = async function(l) {
			if (r = l, r !== null) {
				if (v = e.getRenderTarget(), r.addEventListener("select", j), r.addEventListener("selectstart", j), r.addEventListener("selectend", j), r.addEventListener("squeeze", j), r.addEventListener("squeezestart", j), r.addEventListener("squeezeend", j), r.addEventListener("end", M), r.addEventListener("inputsourceschange", N), _.xrCompatible !== !0 && await t.makeXRCompatible(), C = e.getPixelRatio(), e.getSize(S), m && "createProjectionLayer" in XRWebGLBinding.prototype) {
					let n = null, a = null, o = null;
					_.depth && (o = _.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, n = _.stencil ? Oe : De, a = _.stencil ? xe : ge);
					let s = {
						colorFormat: t.RGBA8,
						depthFormat: o,
						scaleFactor: i
					};
					u = this.getBinding(), d = u.createProjectionLayer(s), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, !1), y = new jn(d.textureWidth, d.textureHeight, {
						format: Ee,
						type: de,
						depthTexture: new Ka(d.textureWidth, d.textureHeight, a, void 0, void 0, void 0, void 0, void 0, void 0, n),
						stencilBuffer: _.stencil,
						colorSpace: e.outputColorSpace,
						samples: _.antialias ? 4 : 0,
						resolveDepthBuffer: d.ignoreDepthValues === !1,
						resolveStencilBuffer: d.ignoreDepthValues === !1,
						storeMultisampledDepthBuffer: d.ignoreDepthValues === !1,
						storeMultisampledStencilBuffer: d.ignoreDepthValues === !1
					});
				} else {
					let n = {
						antialias: _.antialias,
						alpha: !0,
						depth: _.depth,
						stencil: _.stencil,
						framebufferScaleFactor: i
					};
					f = new XRWebGLLayer(r, t, n), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, !1), y = new jn(f.framebufferWidth, f.framebufferHeight, {
						format: Ee,
						type: de,
						colorSpace: e.outputColorSpace,
						stencilBuffer: _.stencil,
						resolveDepthBuffer: f.ignoreDepthValues === !1,
						resolveStencilBuffer: f.ignoreDepthValues === !1,
						storeMultisampledDepthBuffer: f.ignoreDepthValues === !1,
						storeMultisampledStencilBuffer: f.ignoreDepthValues === !1
					});
				}
				y.isXRRenderTarget = !0, this.setFoveation(s), c = null, a = await r.requestReferenceSpace(o), ne.setContext(r), ne.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
			}
		}, this.getEnvironmentBlendMode = function() {
			if (r !== null) return r.environmentBlendMode;
		}, this.getDepthTexture = function() {
			return h.getDepthTexture();
		};
		function N(e) {
			for (let t = 0; t < e.removed.length; t++) {
				let n = e.removed[t], r = x.indexOf(n);
				r >= 0 && (x[r] = null, b[r].disconnect(n));
			}
			for (let t = 0; t < e.added.length; t++) {
				let n = e.added[t], r = x.indexOf(n);
				if (r === -1) {
					for (let e = 0; e < b.length; e++) if (e >= x.length) {
						x.push(n), r = e;
						break;
					} else if (x[e] === null) {
						x[e] = n, r = e;
						break;
					}
					if (r === -1) break;
				}
				let i = b[r];
				i && i.connect(n);
			}
		}
		function ee(e, t) {
			t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
		}
		this.updateCamera = function(e) {
			if (r === null) return;
			let t = e.near, n = e.far;
			h.texture !== null && (h.depthNear > 0 && (t = h.depthNear), h.depthFar > 0 && (n = h.depthFar)), O.near = E.near = T.near = t, O.far = E.far = T.far = n, (k !== O.near || A !== O.far) && (r.updateRenderState({
				depthNear: O.near,
				depthFar: O.far
			}), k = O.near, A = O.far), O.layers.mask = e.layers.mask | 6, T.layers.mask = O.layers.mask & -5, E.layers.mask = O.layers.mask & -3;
			let i = e.parent, a = O.cameras;
			ee(O, i);
			for (let e = 0; e < a.length; e++) ee(a[e], i);
			O.projectionMatrix.copy(T.projectionMatrix), O.projectionMatrixInverse.copy(T.projectionMatrixInverse), w === null && e.isPerspectiveCamera && (w = {
				camera: e,
				fov: e.fov,
				zoom: e.zoom
			}), te(e, O, i);
		};
		function te(e, t, n) {
			n === null ? e.matrix.copy(t.matrixWorld) : (e.matrix.copy(n.matrixWorld), e.matrix.invert(), e.matrix.multiply(t.matrixWorld)), e.matrix.decompose(e.position, e.quaternion, e.scale), e.updateMatrixWorld(!0), e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse), e.isPerspectiveCamera && (e.fov = Vt * 2 * Math.atan(1 / e.projectionMatrix.elements[5]), e.zoom = 1);
		}
		this.getCamera = function() {
			return O;
		}, this.getFoveation = function() {
			if (d !== null || f !== null) return s;
		}, this.setFoveation = function(e) {
			s = e, d !== null && (d.fixedFoveation = e), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = e);
		}, this.hasDepthSensing = function() {
			return h.texture !== null;
		}, this.getDepthSensingMesh = function() {
			return h.getMesh(O);
		}, this.getCameraTexture = function(e) {
			return g[e];
		};
		let P = null;
		function F(t, i) {
			if (l = i.getViewerPose(c || a), p = i, l !== null) {
				let t = l.views;
				f !== null && (e.setRenderTargetFramebuffer(y, f.framebuffer), e.setRenderTarget(y));
				let i = !1;
				t.length !== O.cameras.length && (O.cameras.length = 0, i = !0);
				for (let n = 0; n < t.length; n++) {
					let r = t[n], a = null;
					if (f !== null) a = f.getViewport(r);
					else {
						let t = u.getViewSubImage(d, r);
						a = t.viewport, n === 0 && (e.setRenderTargetTextures(y, t.colorTexture, t.depthStencilTexture), e.setRenderTarget(y));
					}
					let o = D[n];
					o === void 0 && (o = new Is(), o.layers.enable(n), o.viewport = new kn(), D[n] = o), o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.projectionMatrix.fromArray(r.projectionMatrix), o.projectionMatrixInverse.copy(o.projectionMatrix).invert(), o.viewport.set(a.x, a.y, a.width, a.height), n === 0 && (O.matrix.copy(o.matrix), O.matrix.decompose(O.position, O.quaternion, O.scale)), i === !0 && O.cameras.push(o);
				}
				let a = r.enabledFeatures;
				if (a && a.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && m) {
					u = n.getBinding();
					let e = u.getDepthInformation(t[0]);
					e && e.isValid && e.texture && h.init(e, r.renderState);
				}
				if (a && a.includes("camera-access") && m) {
					e.state.unbindTexture(), u = n.getBinding();
					for (let e = 0; e < t.length; e++) {
						let n = t[e].camera;
						if (n) {
							let e = g[n];
							e || (e = new Ja(), g[n] = e);
							let t = u.getCameraImage(n);
							e.sourceTexture = t;
						}
					}
				}
			}
			for (let e = 0; e < b.length; e++) {
				let t = x[e], n = b[e];
				t !== null && n !== void 0 && n.update(t, i, c || a);
			}
			P && P(t, i), i.detectedPlanes && n.dispatchEvent({
				type: "planesdetected",
				data: i
			}), p = null;
		}
		let ne = new fc();
		ne.setAnimationLoop(F), this.setAnimationLoop = function(e) {
			P = e;
		}, this.dispose = function() {};
	}
}, bd = /*@__PURE__*/ new Pn(), xd = /*@__PURE__*/ new K();
xd.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Sd(e, t) {
	function n(e, t) {
		e.matrixAutoUpdate === !0 && e.updateMatrix(), t.value.copy(e.matrix);
	}
	function r(t, n) {
		n.color.getRGB(t.fogColor.value, Jo(e)), n.isFog ? (t.fogNear.value = n.near, t.fogFar.value = n.far) : n.isFogExp2 && (t.fogDensity.value = n.density);
	}
	function i(e, t, n, r, i) {
		t.isNodeMaterial ? t.uniformsNeedUpdate = !1 : t.isMeshBasicMaterial ? a(e, t) : t.isMeshLambertMaterial ? (a(e, t), t.envMap && (e.envMapIntensity.value = t.envMapIntensity)) : t.isMeshToonMaterial ? (a(e, t), d(e, t)) : t.isMeshPhongMaterial ? (a(e, t), u(e, t), t.envMap && (e.envMapIntensity.value = t.envMapIntensity)) : t.isMeshStandardMaterial ? (a(e, t), f(e, t), t.isMeshPhysicalMaterial && p(e, t, i)) : t.isMeshMatcapMaterial ? (a(e, t), m(e, t)) : t.isMeshDepthMaterial ? a(e, t) : t.isMeshDistanceMaterial ? (a(e, t), h(e, t)) : t.isMeshNormalMaterial ? a(e, t) : t.isLineBasicMaterial ? (o(e, t), t.isLineDashedMaterial && s(e, t)) : t.isPointsMaterial ? c(e, t, n, r) : t.isSpriteMaterial ? l(e, t) : t.isShadowMaterial ? (e.color.value.copy(t.color), e.opacity.value = t.opacity) : t.isShaderMaterial && (t.uniformsNeedUpdate = !1);
	}
	function a(e, r) {
		e.opacity.value = r.opacity, r.color && e.diffuse.value.copy(r.color), r.emissive && e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity), r.map && (e.map.value = r.map, n(r.map, e.mapTransform)), r.alphaMap && (e.alphaMap.value = r.alphaMap, n(r.alphaMap, e.alphaMapTransform)), r.bumpMap && (e.bumpMap.value = r.bumpMap, n(r.bumpMap, e.bumpMapTransform), e.bumpScale.value = r.bumpScale, r.side === 1 && (e.bumpScale.value *= -1)), r.normalMap && (e.normalMap.value = r.normalMap, n(r.normalMap, e.normalMapTransform), e.normalScale.value.copy(r.normalScale), r.side === 1 && e.normalScale.value.negate()), r.displacementMap && (e.displacementMap.value = r.displacementMap, n(r.displacementMap, e.displacementMapTransform), e.displacementScale.value = r.displacementScale, e.displacementBias.value = r.displacementBias), r.emissiveMap && (e.emissiveMap.value = r.emissiveMap, n(r.emissiveMap, e.emissiveMapTransform)), r.specularMap && (e.specularMap.value = r.specularMap, n(r.specularMap, e.specularMapTransform)), r.alphaTest > 0 && (e.alphaTest.value = r.alphaTest);
		let i = t.get(r), a = i.envMap, o = i.envMapRotation;
		a && (e.envMap.value = a, e.envMapRotation.value.setFromMatrix4(bd.makeRotationFromEuler(o)).transpose(), a.isCubeTexture && a.isRenderTargetTexture === !1 && e.envMapRotation.value.premultiply(xd), e.reflectivity.value = r.reflectivity, e.ior.value = r.ior, e.refractionRatio.value = r.refractionRatio), r.lightMap && (e.lightMap.value = r.lightMap, e.lightMapIntensity.value = r.lightMapIntensity, n(r.lightMap, e.lightMapTransform)), r.aoMap && (e.aoMap.value = r.aoMap, e.aoMapIntensity.value = r.aoMapIntensity, n(r.aoMap, e.aoMapTransform));
	}
	function o(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, t.map && (e.map.value = t.map, n(t.map, e.mapTransform));
	}
	function s(e, t) {
		e.dashSize.value = t.dashSize, e.totalSize.value = t.dashSize + t.gapSize, e.scale.value = t.scale;
	}
	function c(e, t, r, i) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.size.value = t.size * r, e.scale.value = i * .5, t.map && (e.map.value = t.map, n(t.map, e.uvTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function l(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.rotation.value = t.rotation, t.map && (e.map.value = t.map, n(t.map, e.mapTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function u(e, t) {
		e.specular.value.copy(t.specular), e.shininess.value = Math.max(t.shininess, 1e-4);
	}
	function d(e, t) {
		t.gradientMap && (e.gradientMap.value = t.gradientMap);
	}
	function f(e, t) {
		e.metalness.value = t.metalness, t.metalnessMap && (e.metalnessMap.value = t.metalnessMap, n(t.metalnessMap, e.metalnessMapTransform)), e.roughness.value = t.roughness, t.roughnessMap && (e.roughnessMap.value = t.roughnessMap, n(t.roughnessMap, e.roughnessMapTransform)), t.envMap && (e.envMapIntensity.value = t.envMapIntensity);
	}
	function p(e, t, r) {
		e.ior.value = t.ior, t.diffuseRoughness > 0 && (e.diffuseRoughness.value = t.diffuseRoughness, t.diffuseRoughnessMap && (e.diffuseRoughnessMap.value = t.diffuseRoughnessMap, n(t.diffuseRoughnessMap, e.diffuseRoughnessMapTransform))), t.sheen > 0 && (e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen), e.sheenRoughness.value = t.sheenRoughness, t.sheenColorMap && (e.sheenColorMap.value = t.sheenColorMap, n(t.sheenColorMap, e.sheenColorMapTransform)), t.sheenRoughnessMap && (e.sheenRoughnessMap.value = t.sheenRoughnessMap, n(t.sheenRoughnessMap, e.sheenRoughnessMapTransform))), t.clearcoat > 0 && (e.clearcoat.value = t.clearcoat, e.clearcoatRoughness.value = t.clearcoatRoughness, t.clearcoatMap && (e.clearcoatMap.value = t.clearcoatMap, n(t.clearcoatMap, e.clearcoatMapTransform)), t.clearcoatRoughnessMap && (e.clearcoatRoughnessMap.value = t.clearcoatRoughnessMap, n(t.clearcoatRoughnessMap, e.clearcoatRoughnessMapTransform)), t.clearcoatNormalMap && (e.clearcoatNormalMap.value = t.clearcoatNormalMap, n(t.clearcoatNormalMap, e.clearcoatNormalMapTransform), e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale), t.side === 1 && e.clearcoatNormalScale.value.negate())), t.dispersion > 0 && (e.dispersion.value = t.dispersion), t.retroreflectivity > 0 && (e.retroreflectivity.value = t.retroreflectivity), t.iridescence > 0 && (e.iridescence.value = t.iridescence, e.iridescenceIOR.value = t.iridescenceIOR, e.iridescenceThicknessMinimum.value = t.iridescenceThicknessMinimum, e.iridescenceThicknessMaximum.value = t.iridescenceThicknessMaximum, t.iridescenceMap && (e.iridescenceMap.value = t.iridescenceMap, n(t.iridescenceMap, e.iridescenceMapTransform)), t.iridescenceThicknessMap && (e.iridescenceThicknessMap.value = t.iridescenceThicknessMap, n(t.iridescenceThicknessMap, e.iridescenceThicknessMapTransform))), t.transmission > 0 && (e.transmission.value = t.transmission, e.transmissionSamplerMap.value = r.texture, e.transmissionSamplerSize.value.set(r.width, r.height), t.transmissionMap && (e.transmissionMap.value = t.transmissionMap, n(t.transmissionMap, e.transmissionMapTransform)), e.thickness.value = t.thickness, t.thicknessMap && (e.thicknessMap.value = t.thicknessMap, n(t.thicknessMap, e.thicknessMapTransform)), e.attenuationDistance.value = t.attenuationDistance, e.attenuationColor.value.copy(t.attenuationColor)), t.anisotropy > 0 && (e.anisotropyVector.value.set(t.anisotropy * Math.cos(t.anisotropyRotation), t.anisotropy * Math.sin(t.anisotropyRotation)), t.anisotropyMap && (e.anisotropyMap.value = t.anisotropyMap, n(t.anisotropyMap, e.anisotropyMapTransform))), e.specularIntensity.value = t.specularIntensity, e.specularColor.value.copy(t.specularColor), t.specularColorMap && (e.specularColorMap.value = t.specularColorMap, n(t.specularColorMap, e.specularColorMapTransform)), t.specularIntensityMap && (e.specularIntensityMap.value = t.specularIntensityMap, n(t.specularIntensityMap, e.specularIntensityMapTransform));
	}
	function m(e, t) {
		t.matcap && (e.matcap.value = t.matcap);
	}
	function h(e, n) {
		let r = t.get(n).light;
		e.referencePosition.value.setFromMatrixPosition(r.matrixWorld), e.nearDistance.value = r.shadow.camera.near, e.farDistance.value = r.shadow.camera.far;
	}
	return {
		refreshFogUniforms: r,
		refreshMaterialUniforms: i
	};
}
function Cd(e, t, n, r) {
	let i = {}, a = {};
	function o(e, t) {
		let n = t.program;
		r.uniformBlockBinding(e, n, i[e.id]);
	}
	function s(e, n) {
		let o = i[e.id];
		o === void 0 && (m(e), o = c(e), i[e.id] = o, e.addEventListener("dispose", g));
		let s = n.program;
		r.updateUBOMapping(e, s);
		let u = t.render.frame;
		a[e.id] !== u && (l(e), a[e.id] = u);
	}
	function c(t) {
		let n = e.createBuffer(), r = t.__size, i = t.usage;
		return e.bindBuffer(e.UNIFORM_BUFFER, n), e.bufferData(e.UNIFORM_BUFFER, r, i), e.bindBuffer(e.UNIFORM_BUFFER, null), n;
	}
	function l(t) {
		let n = i[t.id], r = t.uniforms, a = t.__cache;
		e.bindBuffer(e.UNIFORM_BUFFER, n);
		for (let e = 0, t = r.length; e < t; e++) {
			let t = r[e];
			if (Array.isArray(t)) for (let n = 0, r = t.length; n < r; n++) u(t[n], e, n, a);
			else u(t, e, 0, a);
		}
		e.bindBuffer(e.UNIFORM_BUFFER, null);
	}
	function u(t, n, r, i) {
		if (f(t, n, r, i) === !0) {
			let n = t.__offset, r = t.value;
			if (Array.isArray(r)) {
				let e = 0;
				for (let n = 0; n < r.length; n++) {
					let i = r[n], a = h(i, !0);
					d(i, t.__data, e), e += a.storage / Float32Array.BYTES_PER_ELEMENT;
				}
			} else d(r, t.__data, 0);
			e.bufferSubData(e.UNIFORM_BUFFER, n, t.__data);
		}
	}
	function d(e, t, n) {
		typeof e == "number" || typeof e == "boolean" ? t[n] = e : e.isMatrix3 ? (t[n] = e.elements[0], t[n + 1] = e.elements[1], t[n + 2] = e.elements[2], t[n + 3] = 0, t[n + 4] = e.elements[3], t[n + 5] = e.elements[4], t[n + 6] = e.elements[5], t[n + 7] = 0, t[n + 8] = e.elements[6], t[n + 9] = e.elements[7], t[n + 10] = e.elements[8], t[n + 11] = 0) : ArrayBuffer.isView(e) ? t.set(e.subarray(0, t.length - n), n) : e.toArray(t, n);
	}
	function f(e, t, n, r) {
		let i = e.value, a = t + "_" + n;
		if (Array.isArray(i)) {
			r[a] === void 0 && (r[a] = []);
			let e = r[a], t = !1;
			for (let n = 0; n < i.length; n++) p(i[n], e, n) === !0 && (t = !0);
			return t;
		}
		return p(i, r, a);
	}
	function p(e, t, n) {
		if (t[n] === void 0) return t[n] = typeof e == "number" || typeof e == "boolean" ? e : ArrayBuffer.isView(e) ? e.slice() : e.clone(), !0;
		{
			let r = t[n];
			if (typeof e == "number" || typeof e == "boolean") {
				if (r !== e) return t[n] = e, !0;
			} else if (ArrayBuffer.isView(e)) return !0;
			else if (r.equals(e) === !1) return r.copy(e), !0;
		}
		return !1;
	}
	function m(e) {
		let t = e.uniforms, n = 0;
		for (let e = 0, r = t.length; e < r; e++) {
			let r = Array.isArray(t[e]) ? t[e] : [t[e]];
			for (let i = 0, a = r.length; i < a; i++) {
				let a = r[i], o = Array.isArray(a.value) ? a.value : [a.value], s = Array.isArray(t[e]) || Array.isArray(a.value), c = n;
				for (let e = 0, t = o.length; e < t; e++) {
					let t = o[e], r = h(t, s), i = n % 16, a = i % r.boundary, l = i + a;
					n += a, l !== 0 && 16 - l < r.storage && (n += 16 - l), e === 0 && (c = n), n += r.storage;
				}
				a.__data = new (a.type === "int" ? Int32Array : a.type === "uint" ? Uint32Array : Float32Array)((n - c) / Float32Array.BYTES_PER_ELEMENT), a.__offset = c;
			}
		}
		let r = n % 16;
		return r > 0 && (n += 16 - r), e.__size = n, e.__cache = {}, this;
	}
	function h(e, t) {
		let n = {
			boundary: 0,
			storage: 0
		};
		return typeof e == "number" || typeof e == "boolean" ? (n.boundary = 4, n.storage = 4) : e.isVector2 ? (n.boundary = 8, n.storage = 8) : e.isVector3 || e.isColor ? (n.boundary = 16, n.storage = 12) : e.isVector4 ? (n.boundary = 16, n.storage = 16) : e.isMatrix3 ? (n.boundary = 16, n.storage = 48) : e.isMatrix4 ? (n.boundary = 16, n.storage = 64) : e.isTexture ? V("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(e) ? (n.boundary = 16, n.storage = e.byteLength) : V("WebGLRenderer: Unsupported uniform value type.", e), t === !0 && (n.boundary = 16, n.storage = Math.ceil(n.storage / 16) * 16), n;
	}
	function g(t) {
		let n = t.target;
		n.removeEventListener("dispose", g), e.deleteBuffer(i[n.id]), delete i[n.id], delete a[n.id];
	}
	function _() {
		for (let t in i) e.deleteBuffer(i[t]);
		i = {}, a = {};
	}
	return {
		bind: o,
		update: s,
		dispose: _
	};
}
var wd = new Uint16Array([
	12469,
	15057,
	12620,
	14925,
	13266,
	14620,
	13807,
	14376,
	14323,
	13990,
	14545,
	13625,
	14713,
	13328,
	14840,
	12882,
	14931,
	12528,
	14996,
	12233,
	15039,
	11829,
	15066,
	11525,
	15080,
	11295,
	15085,
	10976,
	15082,
	10705,
	15073,
	10495,
	13880,
	14564,
	13898,
	14542,
	13977,
	14430,
	14158,
	14124,
	14393,
	13732,
	14556,
	13410,
	14702,
	12996,
	14814,
	12596,
	14891,
	12291,
	14937,
	11834,
	14957,
	11489,
	14958,
	11194,
	14943,
	10803,
	14921,
	10506,
	14893,
	10278,
	14858,
	9960,
	14484,
	14039,
	14487,
	14025,
	14499,
	13941,
	14524,
	13740,
	14574,
	13468,
	14654,
	13106,
	14743,
	12678,
	14818,
	12344,
	14867,
	11893,
	14889,
	11509,
	14893,
	11180,
	14881,
	10751,
	14852,
	10428,
	14812,
	10128,
	14765,
	9754,
	14712,
	9466,
	14764,
	13480,
	14764,
	13475,
	14766,
	13440,
	14766,
	13347,
	14769,
	13070,
	14786,
	12713,
	14816,
	12387,
	14844,
	11957,
	14860,
	11549,
	14868,
	11215,
	14855,
	10751,
	14825,
	10403,
	14782,
	10044,
	14729,
	9651,
	14666,
	9352,
	14599,
	9029,
	14967,
	12835,
	14966,
	12831,
	14963,
	12804,
	14954,
	12723,
	14936,
	12564,
	14917,
	12347,
	14900,
	11958,
	14886,
	11569,
	14878,
	11247,
	14859,
	10765,
	14828,
	10401,
	14784,
	10011,
	14727,
	9600,
	14660,
	9289,
	14586,
	8893,
	14508,
	8533,
	15111,
	12234,
	15110,
	12234,
	15104,
	12216,
	15092,
	12156,
	15067,
	12010,
	15028,
	11776,
	14981,
	11500,
	14942,
	11205,
	14902,
	10752,
	14861,
	10393,
	14812,
	9991,
	14752,
	9570,
	14682,
	9252,
	14603,
	8808,
	14519,
	8445,
	14431,
	8145,
	15209,
	11449,
	15208,
	11451,
	15202,
	11451,
	15190,
	11438,
	15163,
	11384,
	15117,
	11274,
	15055,
	10979,
	14994,
	10648,
	14932,
	10343,
	14871,
	9936,
	14803,
	9532,
	14729,
	9218,
	14645,
	8742,
	14556,
	8381,
	14461,
	8020,
	14365,
	7603,
	15273,
	10603,
	15272,
	10607,
	15267,
	10619,
	15256,
	10631,
	15231,
	10614,
	15182,
	10535,
	15118,
	10389,
	15042,
	10167,
	14963,
	9787,
	14883,
	9447,
	14800,
	9115,
	14710,
	8665,
	14615,
	8318,
	14514,
	7911,
	14411,
	7507,
	14279,
	7198,
	15314,
	9675,
	15313,
	9683,
	15309,
	9712,
	15298,
	9759,
	15277,
	9797,
	15229,
	9773,
	15166,
	9668,
	15084,
	9487,
	14995,
	9274,
	14898,
	8910,
	14800,
	8539,
	14697,
	8234,
	14590,
	7790,
	14479,
	7409,
	14367,
	7067,
	14178,
	6621,
	15337,
	8619,
	15337,
	8631,
	15333,
	8677,
	15325,
	8769,
	15305,
	8871,
	15264,
	8940,
	15202,
	8909,
	15119,
	8775,
	15022,
	8565,
	14916,
	8328,
	14804,
	8009,
	14688,
	7614,
	14569,
	7287,
	14448,
	6888,
	14321,
	6483,
	14088,
	6171,
	15350,
	7402,
	15350,
	7419,
	15347,
	7480,
	15340,
	7613,
	15322,
	7804,
	15287,
	7973,
	15229,
	8057,
	15148,
	8012,
	15046,
	7846,
	14933,
	7611,
	14810,
	7357,
	14682,
	7069,
	14552,
	6656,
	14421,
	6316,
	14251,
	5948,
	14007,
	5528,
	15356,
	5942,
	15356,
	5977,
	15353,
	6119,
	15348,
	6294,
	15332,
	6551,
	15302,
	6824,
	15249,
	7044,
	15171,
	7122,
	15070,
	7050,
	14949,
	6861,
	14818,
	6611,
	14679,
	6349,
	14538,
	6067,
	14398,
	5651,
	14189,
	5311,
	13935,
	4958,
	15359,
	4123,
	15359,
	4153,
	15356,
	4296,
	15353,
	4646,
	15338,
	5160,
	15311,
	5508,
	15263,
	5829,
	15188,
	6042,
	15088,
	6094,
	14966,
	6001,
	14826,
	5796,
	14678,
	5543,
	14527,
	5287,
	14377,
	4985,
	14133,
	4586,
	13869,
	4257,
	15360,
	1563,
	15360,
	1642,
	15358,
	2076,
	15354,
	2636,
	15341,
	3350,
	15317,
	4019,
	15273,
	4429,
	15203,
	4732,
	15105,
	4911,
	14981,
	4932,
	14836,
	4818,
	14679,
	4621,
	14517,
	4386,
	14359,
	4156,
	14083,
	3795,
	13808,
	3437,
	15360,
	122,
	15360,
	137,
	15358,
	285,
	15355,
	636,
	15344,
	1274,
	15322,
	2177,
	15281,
	2765,
	15215,
	3223,
	15120,
	3451,
	14995,
	3569,
	14846,
	3567,
	14681,
	3466,
	14511,
	3305,
	14344,
	3121,
	14037,
	2800,
	13753,
	2467,
	15360,
	0,
	15360,
	1,
	15359,
	21,
	15355,
	89,
	15346,
	253,
	15325,
	479,
	15287,
	796,
	15225,
	1148,
	15133,
	1492,
	15008,
	1749,
	14856,
	1882,
	14685,
	1886,
	14506,
	1783,
	14324,
	1608,
	13996,
	1398,
	13702,
	1183
]), Td = null;
function Ed() {
	return Td === null && (Td = new ga(wd, 16, 16, L, ve), Td.name = "DFG_LUT", Td.minFilter = ce, Td.magFilter = ce, Td.wrapS = ie, Td.wrapT = ie, Td.generateMipmaps = !1, Td.needsUpdate = !0), Td;
}
var Dd = class {
	constructor(e = {}) {
		let { canvas: t = At(), context: n = null, depth: r = !0, stencil: i = !1, alpha: a = !1, antialias: o = !1, premultipliedAlpha: s = !0, preserveDrawingBuffer: c = !1, powerPreference: l = "default", failIfMajorPerformanceCaveat: u = !1, reversedDepthBuffer: d = !1, outputBufferType: f = de } = e;
		this.isWebGLRenderer = !0;
		let p;
		if (n !== null) {
			if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
			p = n.getContextAttributes().alpha;
		} else p = a;
		let m = f, h = /* @__PURE__ */ new Set([
			Me,
			je,
			Ae
		]), g = /* @__PURE__ */ new Set([
			de,
			ge,
			me,
			xe,
			ye,
			be
		]), _ = /* @__PURE__ */ new Uint32Array(4), v = /* @__PURE__ */ new Int32Array(4), y = {
			textures: [],
			min: [],
			max: [],
			resolution: [],
			intensity: []
		}, b = null, x = null, S = [], C = [], w = null;
		this.domElement = t, this.debug = {
			checkShaderErrors: !0,
			diagnostics: { keywords: !1 },
			onShaderError: null
		}, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
		let T = this, E = !1, D = null, O = null, k = null, A = null;
		this._outputColorSpace = bt;
		let j = 0, M = 0, N = null, ee = -1, te = null, P = new kn(), F = new kn(), ne = null, re = new J(0), ie = 0, ae = t.width, I = t.height, oe = 1, se = null, ce = null, le = new kn(0, 0, ae, I), fe = new kn(0, 0, ae, I), pe = !1, he = new ba(), _e = new Sa(), Se = !1, Ce = !1, we = new Pn(), Te = new G(), Ee = new kn(), De = {
			background: null,
			fog: null,
			environment: null,
			overrideMaterial: null,
			isScene: !0
		}, Oe = !1;
		function ke() {
			return N === null ? oe : 1;
		}
		let L = n;
		function Ne(e, n) {
			return t.getContext(e, n);
		}
		let Pe, Fe, R, Ie, z, B, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e;
		try {
			let e = {
				alpha: !0,
				depth: r,
				stencil: i,
				antialias: o,
				premultipliedAlpha: s,
				preserveDrawingBuffer: c,
				powerPreference: l,
				failIfMajorPerformanceCaveat: u
			};
			if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r188"), t.addEventListener("webglcontextlost", nt, !1), t.addEventListener("webglcontextrestored", rt, !1), t.addEventListener("webglcontextcreationerror", it, !1), L === null) {
				let t = "webgl2";
				if (L = Ne(t, e), L === null) throw Ne(t) ? Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : Error("THREE.WebGLRenderer: Error creating WebGL context.");
			}
			et();
		} catch (e) {
			throw t.removeEventListener("webglcontextlost", nt, !1), t.removeEventListener("webglcontextrestored", rt, !1), t.removeEventListener("webglcontextcreationerror", it, !1), H("WebGLRenderer: " + e.message), e;
		}
		function et() {
			Pe = new qc(L), Pe.init(), Ze = new hd(L, Pe), Fe = new Mc(L, Pe, e, Ze), R = new pd(L, Pe), Fe.reversedDepthBuffer && d && R.buffers.depth.setReversed(!0), O = L.createFramebuffer(), k = L.createFramebuffer(), A = L.createFramebuffer(), Ie = new Xc(L), z = new qu(), B = new md(L, Pe, R, z, Fe, Ze, Ie), Le = new Kc(T), Re = new pc(L), Qe = new Ac(L, Re), ze = new Jc(L, Re, Ie, Qe), Be = new Qc(L, ze, Re, Qe, Ie), Je = new Zc(L, Fe, B), Ge = new Nc(z), Ve = new Ku(T, Le, Pe, Fe, Qe, Ge), He = new Sd(T, z), Ue = new Zu(), We = new id(Pe), qe = new kc(T, Le, R, Be, p, s), Ke = new fd(T, Be, Fe), $e = new Cd(L, Ie, Fe, R), Ye = new jc(L, Pe, Ie), Xe = new Yc(L, Pe, Ie), Ie.programs = Ve.programs, T.capabilities = Fe, T.extensions = Pe, T.properties = z, T.renderLists = Ue, T.shadowMap = Ke, T.state = R, T.info = Ie;
		}
		m !== 1009 && (w = new el(m, t.width, t.height, o, r, i));
		let tt = new yd(T, L);
		this.xr = tt, this.getContext = function() {
			return L;
		}, this.getContextAttributes = function() {
			return L.getContextAttributes();
		}, this.forceContextLoss = function() {
			let e = Pe.get("WEBGL_lose_context");
			e && e.loseContext();
		}, this.forceContextRestore = function() {
			let e = Pe.get("WEBGL_lose_context");
			e && e.restoreContext();
		}, this.getPixelRatio = function() {
			return oe;
		}, this.setPixelRatio = function(e) {
			e !== void 0 && e !== oe && (oe = e, this.setSize(ae, I, !1));
		}, this.getSize = function(e) {
			return e.set(ae, I);
		}, this.setSize = function(e, n, r = !0) {
			tt.isPresenting ? V("WebGLRenderer: Can't change size while VR device is presenting.") : (ae = e, I = n, t.width = Math.floor(e * oe), t.height = Math.floor(n * oe), r === !0 && (t.style.width = e + "px", t.style.height = n + "px"), w !== null && w.setSize(t.width, t.height), this.setViewport(0, 0, e, n));
		}, this.getDrawingBufferSize = function(e) {
			return e.set(ae * oe, I * oe).floor();
		}, this.setDrawingBufferSize = function(e, n, r) {
			ae = e, I = n, oe = r, t.width = Math.floor(e * r), t.height = Math.floor(n * r), w !== null && w.setSize(t.width, t.height), this.setViewport(0, 0, e, n);
		}, this.setEffects = function(e) {
			if (m === 1009) H("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
			else {
				if (e) {
					for (let t = 0; t < e.length; t++) if (e[t].isOutputPass === !0) {
						V("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
						break;
					}
				}
				w.setEffects(e || []);
			}
		}, this.getCurrentViewport = function(e) {
			return e.copy(P);
		}, this.getViewport = function(e) {
			return e.copy(le);
		}, this.setViewport = function(e, t, n, r) {
			e.isVector4 ? le.set(e.x, e.y, e.z, e.w) : le.set(e, t, n, r), R.viewport(P.copy(le).multiplyScalar(ke()).round());
		}, this.getScissor = function(e) {
			return e.copy(fe);
		}, this.setScissor = function(e, t, n, r) {
			e.isVector4 ? fe.set(e.x, e.y, e.z, e.w) : fe.set(e, t, n, r), R.scissor(F.copy(fe).multiplyScalar(ke()).round());
		}, this.getScissorTest = function() {
			return pe;
		}, this.setScissorTest = function(e) {
			R.setScissorTest(pe = e);
		}, this.setOpaqueSort = function(e) {
			se = e;
		}, this.setTransparentSort = function(e) {
			ce = e;
		}, this.getClearColor = function(e) {
			return e.copy(qe.getClearColor());
		}, this.setClearColor = function() {
			qe.setClearColor(...arguments);
		}, this.getClearAlpha = function() {
			return qe.getClearAlpha();
		}, this.setClearAlpha = function() {
			qe.setClearAlpha(...arguments);
		}, this.clear = function(e = !0, t = !0, n = !0) {
			let r = 0;
			if (e) {
				let e = !1;
				if (N !== null) {
					let t = N.texture.format;
					e = h.has(t);
				}
				if (e) {
					let e = N.texture.type, t = g.has(e), n = qe.getClearColor(), r = qe.getClearAlpha(), i = n.r, a = n.g, o = n.b;
					t ? (_[0] = i, _[1] = a, _[2] = o, _[3] = r, L.clearBufferuiv(L.COLOR, 0, _)) : (v[0] = i, v[1] = a, v[2] = o, v[3] = r, L.clearBufferiv(L.COLOR, 0, v));
				} else r |= L.COLOR_BUFFER_BIT;
			}
			t && (r |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), n && (r |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), r !== 0 && L.clear(r);
		}, this.clearColor = function() {
			this.clear(!0, !1, !1);
		}, this.clearDepth = function() {
			this.clear(!1, !0, !1);
		}, this.clearStencil = function() {
			this.clear(!1, !1, !0);
		}, this.setNodesHandler = function(e) {
			e.setRenderer(this), D = e;
		}, this.dispose = function() {
			t.removeEventListener("webglcontextlost", nt, !1), t.removeEventListener("webglcontextrestored", rt, !1), t.removeEventListener("webglcontextcreationerror", it, !1), w !== null && w.dispose(), qe.dispose(), Ue.dispose(), We.dispose(), B.dispose(), z.dispose(), Le.dispose(), Be.dispose(), ze.dispose(), Qe.dispose(), $e.dispose(), Ve.dispose(), tt.dispose(), tt.removeEventListener("sessionstart", dt), tt.removeEventListener("sessionend", ft), pt.stop();
		};
		function nt(e) {
			e.preventDefault(), Mt("WebGLRenderer: Context Lost."), E = !0;
		}
		function rt() {
			Mt("WebGLRenderer: Context Restored."), E = !1;
			let e = Ie.autoReset, t = Ke.enabled, n = Ke.autoUpdate, r = Ke.needsUpdate, i = Ke.type;
			et(), Ie.autoReset = e, Ke.enabled = t, Ke.autoUpdate = n, Ke.needsUpdate = r, Ke.type = i;
		}
		function it(e) {
			H("WebGLRenderer: A WebGL context could not be created. Reason: ", e.statusMessage);
		}
		function at(e) {
			let t = e.target;
			t.removeEventListener("dispose", at), ot(t);
		}
		function ot(e) {
			st(e), z.remove(e);
		}
		function st(e) {
			let t = z.get(e).programs;
			t !== void 0 && (t.forEach(function(e) {
				Ve.releaseProgram(e);
			}), (e.isShaderMaterial || e.isNodeMaterial) && Ve.releaseShaderCache(e));
		}
		this.renderBufferDirect = function(e, t, n, r, i, a) {
			t === null && (t = De);
			let o = i.isMesh && i.matrixWorld.determinantAffine() < 0, s = Tt(e, t, n, r, i);
			R.setMaterial(r, o);
			let c = n.index, l = 1;
			if (r.wireframe === !0) {
				if (c = ze.getWireframeAttribute(n), c === void 0) return;
				l = 2;
			}
			let u = n.drawRange, d = n.attributes.position, f = u.start * l, p = (u.start + u.count) * l;
			a !== null && (f = Math.max(f, a.start * l), p = Math.min(p, (a.start + a.count) * l)), c === null ? d != null && (f = Math.max(f, 0), p = Math.min(p, d.count)) : (f = Math.max(f, 0), p = Math.min(p, c.count));
			let m = p - f;
			if (m < 0 || m === Infinity) return;
			Qe.setup(i, r, s, n, c);
			let h, g = Ye;
			if (c !== null && (h = Re.get(c), g = Xe, g.setIndex(h)), i.isMesh) r.wireframe === !0 ? (R.setLineWidth(r.wireframeLinewidth * ke()), g.setMode(L.LINES)) : g.setMode(L.TRIANGLES);
			else if (i.isLine) {
				let e = r.linewidth;
				e === void 0 && (e = 1), R.setLineWidth(e * ke()), i.isLineSegments ? g.setMode(L.LINES) : i.isLineLoop ? g.setMode(L.LINE_LOOP) : g.setMode(L.LINE_STRIP);
			} else i.isPoints ? g.setMode(L.POINTS) : i.isSprite && g.setMode(L.TRIANGLES);
			if (i.isBatchedMesh) {
				if (Pe.get("WEBGL_multi_draw")) g.renderMultiDraw(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount);
				else {
					let e = i._multiDrawStarts, t = i._multiDrawCounts, n = i._multiDrawCount, a = c ? Re.get(c).bytesPerElement : 1, o = z.get(r).currentProgram.getUniforms();
					for (let r = 0; r < n; r++) o.setValue(L, "_gl_DrawID", r), g.render(e[r] / a, t[r]);
				}
			} else if (i.isInstancedMesh) g.renderInstances(f, m, i.count);
			else if (n.isInstancedBufferGeometry) {
				let e = n._maxInstanceCount === void 0 ? Infinity : n._maxInstanceCount, t = Math.min(n.instanceCount, e);
				g.renderInstances(f, m, t);
			} else g.render(f, m);
		};
		function ct(e, t, n, r) {
			D !== null && e.isNodeMaterial && D.setObject(r, e), Se === !0 && Ge.setState(e, n, !1), e.transparent === !0 && e.side === 2 && e.forceSinglePass === !1 ? (e.side = 1, e.needsUpdate = !0, xt(e, t, r), e.side = 0, e.needsUpdate = !0, xt(e, t, r), e.side = 2) : xt(e, t, r);
		}
		this.compile = function(e, t, n = null) {
			n === null && (n = e), D !== null && D.renderStart(e, t, n), x = We.get(n), x.init(t), C.push(x), n.traverseVisible(function(e) {
				e.isLight && e.layers.test(t.layers) && (x.pushLight(e), e.castShadow && x.pushShadow(e));
			}), e !== n && e.traverseVisible(function(e) {
				e.isLight && e.layers.test(t.layers) && (x.pushLight(e), e.castShadow && x.pushShadow(e));
			}), x.setupLights(), D !== null && D.updateLights(x.state.lightsArray), Ce = this.localClippingEnabled, Se = Ge.init(this.clippingPlanes, Ce), Se === !0 && Ge.setGlobalState(this.clippingPlanes, t), D !== null && Ke.render(x.state.shadowsArray, n, t);
			let r = /* @__PURE__ */ new Set();
			return e.traverse(function(e) {
				if (!(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
				let i = e.material;
				if (i) {
					if (Array.isArray(i)) for (let a = 0; a < i.length; a++) {
						let o = i[a];
						ct(o, n, t, e), r.add(o);
					}
					else ct(i, n, t, e), r.add(i);
				}
			}), x = C.pop(), D !== null && D.renderEnd(), r;
		}, this.compileAsync = function(e, t, n = null) {
			let r = this.compile(e, t, n);
			return new Promise((t) => {
				function n() {
					r.forEach(function(e) {
						let t = z.get(e).currentProgram;
						(t === void 0 || t.isReady()) && r.delete(e);
					}), r.size === 0 ? t(e) : setTimeout(n, 10);
				}
				Pe.get("KHR_parallel_shader_compile") === null ? setTimeout(n, 10) : n();
			});
		};
		let lt = null;
		function ut(e) {
			lt && lt(e);
		}
		function dt() {
			pt.stop();
		}
		function ft() {
			pt.start();
		}
		let pt = new fc();
		pt.setAnimationLoop(ut), typeof self < "u" && pt.setContext(self), this.setAnimationLoop = function(e) {
			lt = e, tt.setAnimationLoop(e), e === null ? pt.stop() : pt.start();
		}, tt.addEventListener("sessionstart", dt), tt.addEventListener("sessionend", ft), this.render = function(e, t) {
			if (t !== void 0 && t.isCamera !== !0) {
				H("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
				return;
			}
			if (E === !0) return;
			D !== null && D.renderStart(e, t);
			let n = tt.enabled === !0 && tt.isPresenting === !0, r = w !== null && (N === null || n) && w.begin(T, N);
			if (e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(), t.parent === null && t.matrixWorldAutoUpdate === !0 && t.updateMatrixWorld(), tt.enabled === !0 && tt.isPresenting === !0 && (w === null || w.isCompositing() === !1) && (tt.cameraAutoUpdate === !0 && tt.updateCamera(t), t = tt.getCamera()), e.isScene === !0 && e.onBeforeRender(T, e, t, N), x = We.get(e, C.length), x.init(t), x.state.textureUnits = B.getTextureUnits(), C.push(x), we.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), t.isArrayCamera ? _e.setFromArrayCamera(t) : he.setFromProjectionMatrix(we, Et, t.reversedDepth), Ce = this.localClippingEnabled, Se = Ge.init(this.clippingPlanes, Ce), b = Ue.get(e, S.length), b.init(), S.push(b), this.info.render.frame++, tt.enabled === !0 && tt.isPresenting === !0) {
				let e = T.xr.getDepthSensingMesh();
				e !== null && mt(e, t, -Infinity, T.sortObjects);
			}
			mt(e, t, 0, T.sortObjects), b.finish(), D !== null && D.updateLights(x.state.lightsArray), T.sortObjects === !0 && b.sort(se, ce), Oe = tt.enabled === !1 || tt.isPresenting === !1 || tt.hasDepthSensing() === !1, Oe && qe.addToRenderList(b, e), this.info.autoReset === !0 && this.info.reset(), Se === !0 && Ge.beginShadows();
			let i = x.state.shadowsArray;
			if (Ke.render(i, e, t), Se === !0 && Ge.endShadows(), (r && w.hasRenderPass()) === !1) {
				let n = b.opaque, r = b.transmissive;
				if (x.setupLights(), t.isArrayCamera) {
					let i = t.cameras;
					if (r.length > 0) for (let t = 0, a = i.length; t < a; t++) {
						let a = i[t];
						gt(n, r, e, a);
					}
					Oe && qe.render(e);
					for (let t = 0, n = i.length; t < n; t++) {
						let n = i[t];
						ht(b, e, n, n.viewport);
					}
				} else r.length > 0 && gt(n, r, e, t), Oe && qe.render(e), ht(b, e, t);
			}
			N !== null && M === 0 && (B.updateMultisampleRenderTarget(N), B.updateRenderTargetMipmap(N)), r && w.end(T), e.isScene === !0 && e.onAfterRender(T, e, t), Qe.resetDefaultState(), ee = -1, te = null, C.pop(), C.length > 0 ? (x = C[C.length - 1], B.setTextureUnits(x.state.textureUnits), Se === !0 && Ge.setGlobalState(T.clippingPlanes, x.state.camera)) : x = null, S.pop(), b = S.length > 0 ? S[S.length - 1] : null, D !== null && D.renderEnd();
		};
		function mt(e, t, n, r) {
			if (e.visible === !1) return;
			if (e.layers.test(t.layers)) {
				if (e.isGroup) n = e.renderOrder;
				else if (e.isLOD) e.autoUpdate === !0 && e.update(t);
				else if (e.isLight) x.pushLight(e), e.castShadow && x.pushShadow(e);
				else if (e.isSprite) {
					let i = t.isArrayCamera ? _e : he;
					if (!e.frustumCulled || e.intersectsFrustum(i)) {
						r && Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);
						let i = Be.update(e), a = e.material;
						a.visible && b.push(e, i, a, n, Ee.z, null, t);
					}
				} else if (e.isMesh || e.isLine || e.isPoints) {
					let i = t.isArrayCamera ? _e : he;
					if (!e.frustumCulled || e.intersectsFrustum(i)) {
						let i = Be.update(e), a = e.material;
						if (r && (e.boundingSphere === void 0 ? (i.boundingSphere === null && i.computeBoundingSphere(), Ee.copy(i.boundingSphere.center)) : (e.boundingSphere === null && e.computeBoundingSphere(), Ee.copy(e.boundingSphere.center)), Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)), Array.isArray(a)) {
							let r = i.groups;
							for (let o = 0, s = r.length; o < s; o++) {
								let s = r[o], c = a[s.materialIndex];
								c && c.visible && b.push(e, i, c, n, Ee.z, s, t);
							}
						} else a.visible && b.push(e, i, a, n, Ee.z, null, t);
					}
				}
			}
			let i = e.children;
			for (let e = 0, a = i.length; e < a; e++) mt(i[e], t, n, r);
		}
		function ht(e, t, n, r) {
			let { opaque: i, transmissive: a, transparent: o } = e;
			x.setupLightsView(n), Se === !0 && Ge.setGlobalState(T.clippingPlanes, n), r && R.viewport(P.copy(r)), i.length > 0 && _t(i, t, n), a.length > 0 && _t(a, t, n), o.length > 0 && _t(o, t, n), R.buffers.depth.setTest(!0), R.buffers.depth.setMask(!0), R.buffers.color.setMask(!0), R.setPolygonOffset(!1);
		}
		function gt(e, t, n, r) {
			if ((n.isScene === !0 ? n.overrideMaterial : null) !== null) return;
			if (x.state.transmissionRenderTarget[r.id] === void 0) {
				let e = Pe.has("EXT_color_buffer_half_float") || Pe.has("EXT_color_buffer_float");
				x.state.transmissionRenderTarget[r.id] = new jn(1, 1, {
					generateMipmaps: !0,
					type: e ? ve : de,
					minFilter: ue,
					samples: Math.max(4, Fe.samples),
					stencilBuffer: i,
					resolveDepthBuffer: !1,
					resolveStencilBuffer: !1,
					storeMultisampledDepthBuffer: !1,
					storeMultisampledStencilBuffer: !1,
					colorSpace: q.workingColorSpace
				});
			}
			let a = x.state.transmissionRenderTarget[r.id], o = r.viewport || P;
			a.setSize(o.z * T.transmissionResolutionScale, o.w * T.transmissionResolutionScale);
			let s = T.getRenderTarget(), c = T.getActiveCubeFace(), l = T.getActiveMipmapLevel();
			T.setRenderTarget(a), T.getClearColor(re), ie = T.getClearAlpha(), ie < 1 && T.setClearColor(16777215, .5), T.clear(), Oe && qe.render(n);
			let u = T.toneMapping;
			T.toneMapping = 0;
			let d = r.viewport;
			if (r.viewport !== void 0 && (r.viewport = void 0), x.setupLightsView(r), Se === !0 && Ge.setGlobalState(T.clippingPlanes, r), _t(e, n, r), B.updateMultisampleRenderTarget(a), B.updateRenderTargetMipmap(a), Pe.has("WEBGL_multisampled_render_to_texture") === !1) {
				let e = !1;
				for (let i = 0, a = t.length; i < a; i++) {
					let { object: a, geometry: o, material: s, group: c } = t[i];
					if (s.side === 2 && a.layers.test(r.layers)) {
						let t = s.side;
						s.side = 1, s.needsUpdate = !0, vt(a, n, r, o, s, c), s.side = t, s.needsUpdate = !0, e = !0;
					}
				}
				e === !0 && (B.updateMultisampleRenderTarget(a), B.updateRenderTargetMipmap(a));
			}
			T.setRenderTarget(s, c, l), T.setClearColor(re, ie), d !== void 0 && (r.viewport = d), T.toneMapping = u;
		}
		function _t(e, t, n) {
			let r = t.isScene === !0 ? t.overrideMaterial : null;
			for (let i = 0, a = e.length; i < a; i++) {
				let a = e[i], { object: o, geometry: s, group: c } = a, l = a.material;
				l.allowOverride === !0 && r !== null && (l = r), o.layers.test(n.layers) && vt(o, t, n, s, l, c);
			}
		}
		function vt(e, t, n, r, i, a) {
			D !== null && i.isNodeMaterial && D.setObject(e, i), e.onBeforeRender(T, t, n, r, i, a), e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), i.onBeforeRender(T, t, n, r, e, a), i.transparent === !0 && i.side === 2 && i.forceSinglePass === !1 ? (i.side = 1, i.needsUpdate = !0, T.renderBufferDirect(n, t, r, i, e, a), i.side = 0, i.needsUpdate = !0, T.renderBufferDirect(n, t, r, i, e, a), i.side = 2) : T.renderBufferDirect(n, t, r, i, e, a), e.onAfterRender(T, t, n, r, i, a);
		}
		function yt(e) {
			let t = 0;
			for (let n of e) n.texture !== null && t++;
			return t;
		}
		function xt(e, t, n) {
			t.isScene !== !0 && (t = De);
			let r = z.get(e), i = x.state.lights, a = x.state.shadowsArray, o = i.state.version, s = Ve.getParameters(e, i.state, a, t, n, x.state.lightProbeGridArray), c = Ve.getProgramCacheKey(s), l = r.programs;
			r.environment = e.isMeshStandardMaterial || e.isMeshLambertMaterial || e.isMeshPhongMaterial ? t.environment : null, r.fog = t.fog;
			let u = e.isMeshStandardMaterial || e.isMeshLambertMaterial && !e.envMap || e.isMeshPhongMaterial && !e.envMap;
			r.envMap = Le.get(e.envMap || r.environment, u), r.envMapRotation = r.environment !== null && e.envMap === null ? t.environmentRotation : e.envMapRotation, l === void 0 && (e.addEventListener("dispose", at), l = /* @__PURE__ */ new Map(), r.programs = l, r.programVariants = /* @__PURE__ */ new Map());
			let d = l.get(c);
			if (d !== void 0) {
				if (r.currentProgram === d && r.lightsStateVersion === o) return wt(e, s), d;
			} else s.uniforms = Ve.getUniforms(e), D !== null && e.isNodeMaterial && D.build(e, n, s), e.onBeforeCompile(s, T), d = Ve.acquireProgram(s, c), l.set(c, d), r.uniforms = s.uniforms;
			let f = r.uniforms;
			return (!e.isShaderMaterial && !e.isRawShaderMaterial || e.clipping === !0) && (f.clippingPlanes = Ge.uniform), wt(e, s), r.needsLights = Ot(e), r.lightsStateVersion = o, r.needsLights && (f.ambientLightColor.value = i.state.ambient, f.sunLights.value = i.state.sun, f.sunLightShadows.value = i.state.sunShadow, f.directionalLights.value = i.state.directional, f.directionalLightShadows.value = i.state.directionalShadow, f.spotLights.value = i.state.spot, f.spotLightShadows.value = i.state.spotShadow, f.rectAreaLights.value = i.state.rectArea, f.ltc_1.value = i.state.rectAreaLTC1, f.ltc_2.value = i.state.rectAreaLTC2, f.pointLights.value = i.state.point, f.pointLightShadows.value = i.state.pointShadow, f.hemisphereLights.value = i.state.hemi, f.sunShadowMatrix.value = i.state.sunShadowMatrix, f.sunShadowCascade.value = i.state.sunShadowCascade, f.directionalShadowMatrix.value = i.state.directionalShadowMatrix, f.spotLightMatrix.value = i.state.spotLightMatrix, f.spotLightMap.value = i.state.spotLightMap, f.pointShadowMatrix.value = i.state.pointShadowMatrix), r.numLightProbeGrids = yt(x.state.lightProbeGridArray), r.currentProgram = d, r.uniformsList = null, d;
		}
		function St(e, t, n, r, i) {
			let a = z.get(e), o = a.currentProgram.id + "," + r + "," + i, s = a.programVariants.get(o);
			return s === void 0 ? (s = xt(e, t, n), a.programVariants.set(o, s)) : (a.currentProgram = s, a.uniformsList = null, a.outputColorSpace = r, a.toneMapping = i), s;
		}
		function Ct(e) {
			if (e.uniformsList === null) {
				let t = e.currentProgram.getUniforms();
				e.uniformsList = lu.seqWithValue(t.seq, e.uniforms);
			}
			return e.uniformsList;
		}
		function wt(e, t) {
			let n = z.get(e);
			n.outputColorSpace = t.outputColorSpace, n.batching = t.batching, n.batchingColor = t.batchingColor, n.instancing = t.instancing, n.instancingColor = t.instancingColor, n.instancingMorph = t.instancingMorph, n.skinning = t.skinning, n.morphTargets = t.morphTargets, n.morphNormals = t.morphNormals, n.morphColors = t.morphColors, n.morphTargetsCount = t.morphTargetsCount, n.numClippingPlanes = t.numClippingPlanes, n.numIntersection = t.numClipIntersection, n.vertexAlphas = t.vertexAlphas, n.vertexTangents = t.vertexTangents, n.toneMapping = t.toneMapping;
		}
		function Tt(e, t, n, r, i) {
			t.isScene !== !0 && (t = De), B.resetTextureUnits();
			let a = t.fog, o = r.isMeshStandardMaterial || r.isMeshLambertMaterial || r.isMeshPhongMaterial ? t.environment : null, s = N === null ? T.outputColorSpace : N.isXRRenderTarget === !0 ? N.texture.colorSpace : q.workingColorSpace, c = r.isMeshStandardMaterial || r.isMeshLambertMaterial && !r.envMap || r.isMeshPhongMaterial && !r.envMap, l = Le.get(r.envMap || o, c), u = r.vertexColors === !0 && !!n.attributes.color && n.attributes.color.itemSize === 4, d = !!n.attributes.tangent && (!!r.normalMap || r.anisotropy > 0), f = !!n.morphAttributes.position, p = !!n.morphAttributes.normal, m = !!n.morphAttributes.color, h = 0;
			r.toneMapped && (N === null || N.isXRRenderTarget === !0) && (h = T.toneMapping);
			let g = n.morphAttributes.position || n.morphAttributes.normal || n.morphAttributes.color, _ = g === void 0 ? 0 : g.length, v = z.get(r), b = x.state.lights;
			if (Se === !0 && (Ce === !0 || e !== te)) {
				let t = e === te && r.id === ee;
				Ge.setState(r, e, t);
			}
			let S = !1, C = !1;
			r.version === v.__version ? v.needsLights && v.lightsStateVersion !== b.state.version || i.isBatchedMesh && v.batching === !1 || !i.isBatchedMesh && v.batching === !0 || i.isBatchedMesh && v.batchingColor === !0 && i._colorsTexture === null || i.isBatchedMesh && v.batchingColor === !1 && i._colorsTexture !== null || i.isInstancedMesh && v.instancing === !1 || !i.isInstancedMesh && v.instancing === !0 || i.isSkinnedMesh && v.skinning === !1 || !i.isSkinnedMesh && v.skinning === !0 || i.isInstancedMesh && v.instancingColor === !0 && i.instanceColor === null || i.isInstancedMesh && v.instancingColor === !1 && i.instanceColor !== null || i.isInstancedMesh && v.instancingMorph === !0 && i.morphTexture === null || i.isInstancedMesh && v.instancingMorph === !1 && i.morphTexture !== null ? S = !0 : v.envMap === l ? r.fog === !0 && v.fog !== a || v.numClippingPlanes !== void 0 && (v.numClippingPlanes !== Ge.numPlanes || v.numIntersection !== Ge.numIntersection) ? S = !0 : v.vertexAlphas === u && v.vertexTangents === d && v.morphTargets === f && v.morphNormals === p && v.morphColors === m && v.morphTargetsCount === _ && v.numLightProbeGrids === yt(x.state.lightProbeGridArray) ? (v.outputColorSpace !== s || v.toneMapping !== h) && (C = !0) : S = !0 : S = !0 : (S = !0, v.__version = r.version);
			let w = v.currentProgram;
			(S === !0 || C === !0) && (w = C === !0 ? St(r, t, i, s, h) : xt(r, t, i), D && r.isNodeMaterial && D.onUpdateProgram(r, w, v));
			let E = !1, O = !1, k = !1, A = w.getUniforms(), j = v.uniforms;
			if (R.useProgram(w.program) && (E = !0, O = !0, k = !0), r.id !== ee && (ee = r.id, O = !0), E || te !== e) {
				R.buffers.depth.getReversed() && e.reversedDepth !== !0 && (e._reversedDepth = !0, e.updateProjectionMatrix()), A.setValue(L, "projectionMatrix", e.projectionMatrix), A.setValue(L, "viewMatrix", e.matrixWorldInverse);
				let t = A.map.cameraPosition;
				t !== void 0 && t.setValue(L, Te.setFromMatrixPosition(e.matrixWorld)), Fe.logarithmicDepthBuffer && A.setValue(L, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), (r.isMeshPhongMaterial || r.isMeshToonMaterial || r.isMeshLambertMaterial || r.isMeshBasicMaterial || r.isMeshStandardMaterial || r.isShaderMaterial) && A.setValue(L, "isOrthographic", e.isOrthographicCamera === !0), te !== e && (te = e, O = !0, k = !0);
			}
			if (v.needsLights && (b.state.sunShadowMap.length > 0 && A.setValue(L, "sunShadowMap", b.state.sunShadowMap, B), b.state.directionalShadowMap.length > 0 && A.setValue(L, "directionalShadowMap", b.state.directionalShadowMap, B), b.state.spotShadowMap.length > 0 && A.setValue(L, "spotShadowMap", b.state.spotShadowMap, B), b.state.pointShadowMap.length > 0 && A.setValue(L, "pointShadowMap", b.state.pointShadowMap, B)), i.isSkinnedMesh) {
				A.setOptional(L, i, "bindMatrix"), A.setOptional(L, i, "bindMatrixInverse");
				let e = i.skeleton;
				e && (e.boneTexture === null && e.computeBoneTexture(), A.setValue(L, "boneTexture", e.boneTexture, B));
			}
			i.isBatchedMesh && (A.setOptional(L, i, "batchingTexture"), A.setValue(L, "batchingTexture", i._matricesTexture, B), A.setOptional(L, i, "batchingIdTexture"), A.setValue(L, "batchingIdTexture", i._indirectTexture, B), A.setOptional(L, i, "batchingColorTexture"), i._colorsTexture !== null && A.setValue(L, "batchingColorTexture", i._colorsTexture, B));
			let M = n.morphAttributes;
			if ((M.position !== void 0 || M.normal !== void 0 || M.color !== void 0) && Je.update(i, n, w), (O || v.receiveShadow !== i.receiveShadow) && (v.receiveShadow = i.receiveShadow, A.setValue(L, "receiveShadow", i.receiveShadow)), (r.isMeshStandardMaterial || r.isMeshLambertMaterial || r.isMeshPhongMaterial) && r.envMap === null && t.environment !== null && (j.envMapIntensity.value = t.environmentIntensity), j.dfgLUT !== void 0 && (j.dfgLUT.value = Ed()), O) {
				if (A.setValue(L, "toneMappingExposure", T.toneMappingExposure), v.needsLights && Dt(j, k), a && r.fog === !0 && He.refreshFogUniforms(j, a), He.refreshMaterialUniforms(j, r, oe, I, x.state.transmissionRenderTarget[e.id]), v.needsLights && v.numLightProbeGrids > 0) {
					let e = y, t = 0;
					for (let n of x.state.lightProbeGridArray) n.texture !== null && (e.textures[t] = n.texture, e.min[t] = n.boundingBox.min, e.max[t] = n.boundingBox.max, e.resolution[t] = n.resolution, e.intensity[t] = n.intensity, t++);
					for (let n in e) e[n].length = t;
					j.probesSH.value = e.textures, j.probesMin.value = e.min, j.probesMax.value = e.max, j.probesResolution.value = e.resolution, j.probesIntensity.value = e.intensity;
				}
				lu.upload(L, Ct(v), j, B);
			}
			if (r.isShaderMaterial && r.uniformsNeedUpdate === !0 && (lu.upload(L, Ct(v), j, B), r.uniformsNeedUpdate = !1), r.isSpriteMaterial && A.setValue(L, "center", i.center), A.setValue(L, "modelViewMatrix", i.modelViewMatrix), A.setValue(L, "normalMatrix", i.normalMatrix), A.setValue(L, "modelMatrix", i.matrixWorld), r.uniformsGroups !== void 0) {
				let e = r.uniformsGroups;
				for (let t = 0, n = e.length; t < n; t++) {
					let n = e[t];
					$e.update(n, w), $e.bind(n, w);
				}
			}
			return w;
		}
		function Dt(e, t) {
			e.ambientLightColor.needsUpdate = t, e.sunLights.needsUpdate = t, e.sunLightShadows.needsUpdate = t, e.directionalLights.needsUpdate = t, e.directionalLightShadows.needsUpdate = t, e.pointLights.needsUpdate = t, e.pointLightShadows.needsUpdate = t, e.spotLights.needsUpdate = t, e.spotLightShadows.needsUpdate = t, e.rectAreaLights.needsUpdate = t, e.hemisphereLights.needsUpdate = t;
		}
		function Ot(e) {
			return e.isMeshLambertMaterial || e.isMeshToonMaterial || e.isMeshPhongMaterial || e.isMeshStandardMaterial || e.isShadowMaterial || e.isShaderMaterial && e.lights === !0;
		}
		this.getActiveCubeFace = function() {
			return j;
		}, this.getActiveMipmapLevel = function() {
			return M;
		}, this.getRenderTarget = function() {
			return N;
		}, this.setRenderTargetTextures = function(e, t, n) {
			let r = z.get(e);
			r.__autoAllocateDepthBuffer = e.resolveDepthBuffer === !1, r.__autoAllocateDepthBuffer === !1 && (r.__useRenderToTexture = !1), z.get(e.texture).__webglTexture = t, z.get(e.depthTexture).__webglTexture = r.__autoAllocateDepthBuffer ? void 0 : n, r.__hasExternalTextures = !0;
		}, this.setRenderTargetFramebuffer = function(e, t) {
			let n = z.get(e);
			n.__webglFramebuffer = t, n.__useDefaultFramebuffer = t === void 0;
		}, this.setRenderTarget = function(e, t = 0, n = 0) {
			N = e, j = t, M = n;
			let r = null, i = !1, a = !1;
			if (e) {
				let o = z.get(e);
				if (o.__useDefaultFramebuffer !== void 0) {
					R.bindFramebuffer(L.FRAMEBUFFER, o.__webglFramebuffer), P.copy(e.viewport), F.copy(e.scissor), ne = e.scissorTest, R.viewport(P), R.scissor(F), R.setScissorTest(ne), ee = -1;
					return;
				}
				if (o.__webglFramebuffer === void 0) B.setupRenderTarget(e);
				else if (o.__hasExternalTextures) B.rebindTextures(e, z.get(e.texture).__webglTexture, z.get(e.depthTexture).__webglTexture);
				else if (e.depthBuffer) {
					let t = e.depthTexture;
					if (o.__boundDepthTexture !== t) {
						if (t !== null && z.has(t) && (e.width !== t.image.width || e.height !== t.image.height)) throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
						B.setupDepthRenderbuffer(e);
					}
				}
				let s = e.texture;
				(s.isData3DTexture || s.isDataArrayTexture || s.isCompressedArrayTexture) && (a = !0);
				let c = z.get(e).__webglFramebuffer;
				e.isWebGLCubeRenderTarget ? (r = Array.isArray(c[t]) ? c[t][n] : c[t], i = !0) : r = e.samples > 0 && B.useMultisampledRTT(e) === !1 ? z.get(e).__webglMultisampledFramebuffer : Array.isArray(c) ? c[n] : c, P.copy(e.viewport), F.copy(e.scissor), ne = e.scissorTest;
			} else P.copy(le).multiplyScalar(oe).round(), F.copy(fe).multiplyScalar(oe).round(), ne = pe;
			if (n !== 0 && (r = O), R.bindFramebuffer(L.FRAMEBUFFER, r) && R.drawBuffers(e, r), R.viewport(P), R.scissor(F), R.setScissorTest(ne), i) {
				let r = z.get(e.texture);
				L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + t, r.__webglTexture, n);
			} else if (a) {
				let r = t;
				for (let t = 0; t < e.textures.length; t++) {
					let i = z.get(e.textures[t]);
					L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + t, i.__webglTexture, n, r);
				}
			} else if (e !== null && n !== 0) {
				let t = z.get(e.texture);
				L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, t.__webglTexture, n);
			}
			ee = -1;
		};
		function kt(e) {
			let t = z.get(e);
			return (t.__readFormat !== e.format || t.__readType !== e.type) && (t.__readFormat = e.format, t.__readType = e.type, t.__formatReadable = Fe.textureFormatReadable(e.format), t.__typeReadable = Fe.textureTypeReadable(e.type)), t;
		}
		this.readRenderTargetPixels = function(e, t, n, r, i, a, o, s = 0) {
			if (!(e && e.isWebGLRenderTarget)) {
				H("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
				return;
			}
			let c = z.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o]), Array.isArray(c) && (c = c[0]), c) {
				let o = R.getBoundFramebuffer(L.READ_FRAMEBUFFER);
				R.bindFramebuffer(L.READ_FRAMEBUFFER, c);
				try {
					let o = e.textures[s], c = o.format, l = o.type;
					e.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + s);
					let u = kt(o);
					if (u.__formatReadable === !1) {
						H("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
						return;
					}
					if (u.__typeReadable === !1) {
						H("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
						return;
					}
					t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i && L.readPixels(t, n, r, i, Ze.convert(c), Ze.convert(l), a);
				} finally {
					R.bindFramebuffer(L.READ_FRAMEBUFFER, o);
				}
			}
		}, this.readRenderTargetPixelsAsync = async function(e, t, n, r, i, a, o, s = 0) {
			if (!(e && e.isWebGLRenderTarget)) throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
			let c = z.get(e).__webglFramebuffer;
			if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o]), Array.isArray(c) && (c = c[0]), c) {
				if (t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i) {
					let o = R.getBoundFramebuffer(L.READ_FRAMEBUFFER);
					R.bindFramebuffer(L.READ_FRAMEBUFFER, c);
					let l = e.textures[s], u = l.format, d = l.type;
					e.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + s);
					let f = kt(l);
					if (f.__formatReadable === !1) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
					if (f.__typeReadable === !1) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
					let p = L.createBuffer();
					L.bindBuffer(L.PIXEL_PACK_BUFFER, p), L.bufferData(L.PIXEL_PACK_BUFFER, a.byteLength, L.STREAM_READ), L.readPixels(t, n, r, i, Ze.convert(u), Ze.convert(d), 0), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), R.bindFramebuffer(L.READ_FRAMEBUFFER, o);
					let m = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
					return L.flush(), await Ft(L, m, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, p), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, a), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), L.deleteBuffer(p), L.deleteSync(m), a;
				}
				throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
			}
		}, this.copyFramebufferToTexture = function(e, t = null, n = 0) {
			let r = 2 ** -n, i = Math.floor(e.image.width * r), a = Math.floor(e.image.height * r), o = t === null ? 0 : t.x, s = t === null ? 0 : t.y;
			B.setTexture2D(e, 0), R.activeTexture(L.TEXTURE0), L.copyTexSubImage2D(L.TEXTURE_2D, n, 0, 0, o, s, i, a), R.unbindTexture();
		}, this.copyTextureToTexture = function(e, t, n = null, r = null, i = 0, a = 0) {
			let o, s, c, l, u, d, f, p, m, h = e.isCompressedTexture ? e.mipmaps[a] : e.image;
			if (n !== null) o = n.max.x - n.min.x, s = n.max.y - n.min.y, c = n.isBox3 ? n.max.z - n.min.z : 1, l = n.min.x, u = n.min.y, d = n.isBox3 ? n.min.z : 0;
			else {
				let t = 2 ** -i;
				o = Math.floor(e.width * t), s = Math.floor(e.height * t), c = e.isDataArrayTexture ? h.depth : e.isData3DTexture ? Math.floor(h.depth * t) : 1, l = 0, u = 0, d = 0;
			}
			r === null ? (f = 0, p = 0, m = 0) : (f = r.x, p = r.y, m = r.z);
			let g = Ze.convert(t.format), _ = Ze.convert(t.type), v;
			t.isData3DTexture ? (B.setTexture3D(t, 0), v = L.TEXTURE_3D) : t.isDataArrayTexture || t.isCompressedArrayTexture ? (B.setTexture2DArray(t, 0), v = L.TEXTURE_2D_ARRAY) : (B.setTexture2D(t, 0), v = L.TEXTURE_2D), R.activeTexture(L.TEXTURE0), R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, t.flipY), R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha), R.pixelStorei(L.UNPACK_ALIGNMENT, t.unpackAlignment);
			let y = R.getParameter(L.UNPACK_ROW_LENGTH), b = R.getParameter(L.UNPACK_IMAGE_HEIGHT), x = R.getParameter(L.UNPACK_SKIP_PIXELS), S = R.getParameter(L.UNPACK_SKIP_ROWS), C = R.getParameter(L.UNPACK_SKIP_IMAGES);
			R.pixelStorei(L.UNPACK_ROW_LENGTH, h.width), R.pixelStorei(L.UNPACK_IMAGE_HEIGHT, h.height), R.pixelStorei(L.UNPACK_SKIP_PIXELS, l), R.pixelStorei(L.UNPACK_SKIP_ROWS, u), R.pixelStorei(L.UNPACK_SKIP_IMAGES, d);
			let w = e.isDataArrayTexture || e.isData3DTexture, T = t.isDataArrayTexture || t.isData3DTexture;
			if (e.isDepthTexture) {
				let n = z.get(e), r = z.get(t), h = z.get(n.__renderTarget), g = z.get(r.__renderTarget);
				R.bindFramebuffer(L.READ_FRAMEBUFFER, h.__webglFramebuffer), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, g.__webglFramebuffer);
				for (let n = 0; n < c; n++) w && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, z.get(e).__webglTexture, i, d + n), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, z.get(t).__webglTexture, a, m + n)), L.blitFramebuffer(l, u, l + o, u + s, f, p, f + o, p + s, L.DEPTH_BUFFER_BIT, L.NEAREST);
				R.bindFramebuffer(L.READ_FRAMEBUFFER, null), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
			} else if (i !== 0 || e.isRenderTargetTexture || z.has(e)) {
				let n = z.get(e), r = z.get(t);
				R.bindFramebuffer(L.READ_FRAMEBUFFER, k), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, A);
				for (let e = 0; e < c; e++) w ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, n.__webglTexture, i, d + e) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, n.__webglTexture, i), T ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, r.__webglTexture, a, m + e) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, r.__webglTexture, a), i === 0 ? T ? L.copyTexSubImage3D(v, a, f, p, m + e, l, u, o, s) : L.copyTexSubImage2D(v, a, f, p, l, u, o, s) : L.blitFramebuffer(l, u, l + o, u + s, f, p, f + o, p + s, L.COLOR_BUFFER_BIT, L.NEAREST);
				R.bindFramebuffer(L.READ_FRAMEBUFFER, null), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
			} else T ? e.isDataTexture || e.isData3DTexture ? L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h.data) : t.isCompressedArrayTexture ? L.compressedTexSubImage3D(v, a, f, p, m, h.width, h.height, c, g, h.data) : L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h) : e.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h.data) : e.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, a, f, p, h.width, h.height, g, h.data) : L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h);
			R.pixelStorei(L.UNPACK_ROW_LENGTH, y), R.pixelStorei(L.UNPACK_IMAGE_HEIGHT, b), R.pixelStorei(L.UNPACK_SKIP_PIXELS, x), R.pixelStorei(L.UNPACK_SKIP_ROWS, S), R.pixelStorei(L.UNPACK_SKIP_IMAGES, C), a === 0 && t.generateMipmaps === !0 && t.mipmapsAutoUpdate === !0 && L.generateMipmap(v), R.unbindTexture();
		}, this.initRenderTarget = function(e) {
			z.get(e).__webglFramebuffer === void 0 && B.setupRenderTarget(e);
		}, this.initTexture = function(e) {
			e.isCubeTexture ? B.setTextureCube(e, 0) : e.isData3DTexture ? B.setTexture3D(e, 0) : e.isDataArrayTexture || e.isCompressedArrayTexture ? B.setTexture2DArray(e, 0) : B.setTexture2D(e, 0), R.unbindTexture();
		}, this.resetState = function() {
			j = 0, M = 0, N = null, R.reset(), Qe.reset();
		}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	get coordinateSystem() {
		return Et;
	}
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	set outputColorSpace(e) {
		this._outputColorSpace = e;
		let t = this.getContext();
		t.drawingBufferColorSpace = q._getDrawingBufferColorSpace(e), t.unpackColorSpace = q._getUnpackColorSpace();
	}
}, Od = {
	kind: "none",
	cloud: .15,
	rain: 0,
	snow: 0,
	fog: 0,
	storm: !1,
	wind: 0,
	bearing: 270
}, kd = {
	sunny: {
		kind: "clear",
		cloud: .05,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	"clear-night": {
		kind: "clear",
		cloud: .05,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	partlycloudy: {
		kind: "partly",
		cloud: .45,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	cloudy: {
		kind: "cloudy",
		cloud: .88,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	fog: {
		kind: "fog",
		cloud: .8,
		rain: 0,
		snow: 0,
		fog: .85,
		storm: !1
	},
	rainy: {
		kind: "rain",
		cloud: .92,
		rain: .5,
		snow: 0,
		fog: .1,
		storm: !1
	},
	pouring: {
		kind: "pour",
		cloud: 1,
		rain: 1,
		snow: 0,
		fog: .25,
		storm: !1
	},
	lightning: {
		kind: "storm",
		cloud: .95,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !0
	},
	"lightning-rainy": {
		kind: "storm",
		cloud: 1,
		rain: .85,
		snow: 0,
		fog: .15,
		storm: !0
	},
	snowy: {
		kind: "snow",
		cloud: .92,
		rain: 0,
		snow: .7,
		fog: .15,
		storm: !1
	},
	"snowy-rainy": {
		kind: "sleet",
		cloud: .95,
		rain: .4,
		snow: .4,
		fog: .1,
		storm: !1
	},
	hail: {
		kind: "hail",
		cloud: .95,
		rain: .3,
		snow: .6,
		fog: 0,
		storm: !1,
		hail: !0
	},
	windy: {
		kind: "wind",
		cloud: .3,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	"windy-variant": {
		kind: "wind",
		cloud: .65,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	},
	exceptional: {
		kind: "cloudy",
		cloud: .75,
		rain: 0,
		snow: 0,
		fog: 0,
		storm: !1
	}
};
function Ad(e, t) {
	if (t === "off") return;
	if (t) return t;
	let n = Object.keys(e).filter((t) => t.startsWith("weather.") && e[t]?.state !== "unavailable").sort();
	return n.find((e) => /home|thuis|forecast/.test(e)) || n[0];
}
var jd = {
	"m/s": 1,
	"km/h": 1 / 3.6,
	mph: .44704,
	kn: .514444,
	"ft/s": .3048
}, Md = (e) => Math.min(Math.max(e, 0), 1);
function Nd(e, t) {
	let n = Ad(e, t), r = n ? e[n] : void 0, i = r && kd[r.state];
	if (!r || !i) return {
		...Od,
		entity: n
	};
	let a = r.attributes, o = {
		...i,
		entity: n,
		wind: 0,
		bearing: 270
	}, s = Number(a.cloud_coverage);
	a.cloud_coverage !== void 0 && a.cloud_coverage !== null && Number.isFinite(s) && (o.cloud = Md(Math.max(s / 100, o.rain || o.snow ? .8 : 0)));
	let c = Number(a.wind_speed);
	Number.isFinite(c) && (o.wind = c * (jd[String(a.wind_speed_unit || "km/h")] ?? 1 / 3.6)), i.kind === "wind" && o.wind < 8 && (o.wind = 10);
	let l = Number(a.wind_bearing);
	Number.isFinite(l) ? o.bearing = l : typeof a.wind_bearing == "string" && (o.bearing = Fd(a.wind_bearing));
	let u = Number(a.visibility), d = String(a.visibility_unit || "km");
	if (Number.isFinite(u) && u > 0) {
		let e = d === "mi" ? u * 1.609 : d === "m" ? u / 1e3 : u;
		e < 1 && (o.fog = Math.max(o.fog, Md(1 - e)));
	}
	return o;
}
var Pd = [
	"N",
	"NNE",
	"NE",
	"ENE",
	"E",
	"ESE",
	"SE",
	"SSE",
	"S",
	"SSW",
	"SW",
	"WSW",
	"W",
	"WNW",
	"NW",
	"NNW"
], Fd = (e) => {
	let t = Pd.indexOf(e.toUpperCase().replace(/O/g, "E").replace(/Z/g, "S"));
	return t < 0 ? 270 : t * 22.5;
}, Id = (e) => Md(1 - e.cloud * .88 - e.fog * .3), Ld = (e) => (1 - e.cloud * .28 - e.rain * .12 - e.fog * .05) * (e.snow > .3 ? 1.1 : 1);
function Rd(e, t) {
	let n = (e.bearing + 180 - t) * Math.PI / 180, r = Math.min(e.wind, 25);
	return [Math.sin(n) * r, -Math.cos(n) * r];
}
// node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function zd(e, t = !1) {
	let n = e[0].index !== null, r = new Set(Object.keys(e[0].attributes)), i = new Set(Object.keys(e[0].morphAttributes)), a = {}, o = {}, s = e[0].morphTargetsRelative, c = new _i();
	c.morphTargetsRelative = s;
	let l = 0;
	for (let u = 0; u < e.length; ++u) {
		let d = e[u], f = 0, p = 0;
		if (n !== (d.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
		for (let e in d.attributes) {
			if (!r.has(e)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure \"" + e + "\" attribute exists among all geometries, or in none of them."), null;
			a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++;
		}
		if (f !== r.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
		if (s !== d.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
		for (let t in d.morphAttributes) {
			if (!i.has(t)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
			if (d.morphAttributes[t].length !== e[0].morphAttributes[t].length) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have the same number of morph targets for the \"" + t + "\" morph attribute."), null;
			o[t] === void 0 && (o[t] = []), o[t].push(d.morphAttributes[t]), p++;
		}
		if (p !== i.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of morph attributes."), null;
		if (t) {
			let e;
			if (n) e = d.index.count;
			else if (d.attributes.position !== void 0) e = d.attributes.position.count;
			else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
			c.addGroup(l, e, u), l += e;
		}
	}
	if (n) {
		let t = 0, n = [];
		for (let r = 0; r < e.length; ++r) {
			let i = e[r].index;
			for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
			t += e[r].attributes.position.count;
		}
		c.setIndex(n);
	}
	for (let e in a) {
		let t = Bd(a[e]);
		if (!t) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " attribute."), null;
		c.setAttribute(e, t);
	}
	for (let e in o) {
		let t = o[e][0].length;
		if (t !== 0) {
			c.morphAttributes = c.morphAttributes || {}, c.morphAttributes[e] = [];
			for (let n = 0; n < t; ++n) {
				let t = [];
				for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
				let r = Bd(t);
				if (!r) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " morphAttribute."), null;
				c.morphAttributes[e].push(r);
			}
		}
	}
	return c;
}
function Bd(e) {
	let t, n, r, i = -1, a = 0;
	for (let o = 0; o < e.length; ++o) {
		let s = e[o];
		if (t === void 0 && (t = s.array.constructor), t !== s.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
		if (n === void 0 && (n = s.itemSize), n !== s.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
		if (r === void 0 && (r = s.normalized), r !== s.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
		let c = s.isInterleavedBufferAttribute ? _e : s.gpuType;
		if (i === -1 && (i = c), i !== c) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
		a += s.count * n;
	}
	let o = new t(a), s = new ei(o, n, r), c = 0;
	for (let t = 0; t < e.length; ++t) {
		let r = e[t];
		if (r.isInterleavedBufferAttribute) {
			let e = c / n;
			for (let t = 0, i = r.count; t < i; t++) for (let i = 0; i < n; i++) {
				let n = r.getComponent(t, i);
				s.setComponent(t + e, i, n);
			}
		} else o.set(r.array, c);
		c += r.count * n;
	}
	return i !== void 0 && (s.gpuType = i), s;
}
new Int32Array((/* @__PURE__ */ new Float64Array(1)).buffer);
// src/light.ts
var Vd = 1 / 62, Hd = (e, t, n) => {
	let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
	return r * r * (3 - 2 * r);
};
function Ud(e, t, n = !1) {
	let r = Wd(e, t), i = N(e)?.[2] ?? 0;
	if (!n || i <= .25) return r;
	let a = r.map(({ x: e, y: n, z: r, lumen: a }) => ({
		x: e,
		y: n,
		z: t - .03,
		lumen: a * i * .6,
		soft: .15 + (t - r) ** 2,
		shine: (e, t, n) => Math.max(-n, 0) / Math.PI
	}));
	return [...r, ...a];
}
function Wd(e, t) {
	let n = e.z < 0 ? t + e.z : Math.min(e.z, t - .02), r = e.angle * Math.PI / 180, a = N(e), o = a ? i(e) : e.beam, s = Math.min(o, 360) / 2 * Math.PI / 180, c = Math.cos(s), l = Math.cos(Math.max(s - .22, 0)), u;
	if (a) {
		let [e, t, n] = a, r = 1 / (2 * Math.PI * (1 - c));
		u = o >= 175 ? (r, i, a) => Math.max(r * e + i * t + a * n, 0) / Math.PI : (i, a, o) => r * Hd(c, Math.max(l, c + 1e-4), i * e + a * t + o * n);
	} else if (e.beam >= 330) u = () => 1 / (4 * Math.PI);
	else if (e.kind === "wall") {
		let e = Math.cos(r), t = Math.sin(r);
		u = (n, r, i) => Math.max(n * e + r * t, 0) / Math.PI * (1 + Math.abs(i) * .6);
	} else if (e.kind === "updown") {
		let e = 1 / (4 * Math.PI * (1 - c));
		u = (t, n, r) => e * Hd(c, Math.max(l, c + 1e-4), Math.abs(r));
	} else if (e.beam >= 175) u = (e, t, n) => Math.max(-n, 0) / Math.PI;
	else {
		let e = 1 / (2 * Math.PI * (1 - c));
		u = (t, n, r) => e * Hd(c, Math.max(l, c + 1e-4), -r);
	}
	if (e.kind === "pendant") {
		let e = u;
		u = (t, n, r) => e(t, n, r) * .85 + .15 / (4 * Math.PI);
	}
	if (e.kind === "column") return [{
		x: e.x,
		y: e.y,
		z: n,
		lumen: e.lumen,
		soft: .3,
		shine: u
	}];
	if (!k(e.kind)) return [
		0,
		1,
		2,
		3
	].map((t) => {
		let r = t * Math.PI / 2 + .6, i = .075;
		return {
			x: e.x + Math.cos(r) * i,
			y: e.y + Math.sin(r) * i,
			z: n - t % 2 * .03,
			lumen: e.lumen / 4,
			shine: u
		};
	});
	let d = Math.max(2, Math.round(e.length / (e.kind === "track" ? .5 : .4)));
	return Array.from({ length: d }, (t, i) => {
		let a = ((i + .5) / d - .5) * e.length;
		return {
			x: e.x + Math.cos(r) * a,
			y: e.y + Math.sin(r) * a,
			z: n,
			lumen: e.lumen / d,
			shine: u
		};
	});
}
function Gd(e, t, n, r, i, a, o, s, c = -1) {
	let l = a - n, u = o - r, d = s - i, f = 1;
	for (let t of e) {
		let e = l * t.dy - u * t.dx;
		if (e > -1e-9 && e < 1e-9) continue;
		let a = t.ax - n, o = t.ay - r, s = (a * t.dy - o * t.dx) / e;
		if (s <= 0 || s >= 1) continue;
		let c = (a * u - o * l) / e;
		if (c < 0 || c > t.length) continue;
		let p = i + d * s;
		if (p > t.height) continue;
		let m = 0;
		for (let e of t.holes) if (c > e.from && c < e.to && p > e.low && p < e.high) {
			m = e.pass(c, p);
			break;
		}
		if (m === 0) return 0;
		f *= m;
	}
	for (let e of t) {
		if (e.item === c) continue;
		let t = n - e.x, a = r - e.y, o = t * e.cos + a * e.sin, s = -t * e.sin + a * e.cos, f = l * e.cos + u * e.sin, p = -l * e.sin + u * e.cos, m = 0, h = 1;
		if (Math.abs(f) < 1e-9) {
			if (Math.abs(o) > e.w) continue;
		} else {
			let t = (-e.w - o) / f, n = (e.w - o) / f;
			m = Math.max(m, Math.min(t, n)), h = Math.min(h, Math.max(t, n));
		}
		if (Math.abs(p) < 1e-9) {
			if (Math.abs(s) > e.d) continue;
		} else {
			let t = (-e.d - s) / p, n = (e.d - s) / p;
			m = Math.max(m, Math.min(t, n)), h = Math.min(h, Math.max(t, n));
		}
		if (Math.abs(d) < 1e-9) {
			if (i < e.low || i > e.high) continue;
		} else {
			let t = (e.low - i) / d, n = (e.high - i) / d;
			m = Math.max(m, Math.min(t, n)), h = Math.min(h, Math.max(t, n));
		}
		if (m < h - 1e-6) return 0;
	}
	return f;
}
var Kd = .6, qd = Kd * Math.SQRT1_2 + .03, Jd = (e, t, n, r, i, a) => {
	let o = i - n, s = a - r, c = Math.min(Math.max(((e - n) * o + (t - r) * s) / (o * o + s * s || 1), 0), 1);
	return Math.hypot(n + o * c - e, r + s * c - t);
}, Yd = (e, t, n, r, i, a, o, s) => {
	let c = (e, t, n, r, i, a) => (n - e) * (a - t) - (r - t) * (i - e);
	return c(e, t, n, r, i, a) * c(e, t, n, r, o, s) < 0 && c(i, a, o, s, e, t) * c(i, a, o, s, n, r) < 0 ? 0 : Math.min(Jd(e, t, i, a, o, s), Jd(n, r, i, a, o, s), Jd(i, a, e, t, n, r), Jd(o, s, e, t, n, r));
};
function Xd(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = t.map((e) => Math.hypot(e.w, e.d));
	return (o, s) => {
		let c = Math.floor(o / Kd), l = Math.floor(s / Kd), u = c * 65536 + l, d = i.get(u);
		if (!d) {
			let o = (c + .5) * Kd, s = (l + .5) * Kd, [f, p] = n(o, s), m = Math.max(qd, r);
			i.set(u, d = {
				walls: e.filter((e) => Yd(o, s, f, p, e.ax, e.ay, e.ax + e.dx * e.length, e.ay + e.dy * e.length) <= m),
				blocks: t.filter((e, t) => Jd(e.x, e.y, o, s, f, p) <= a[t] + m)
			});
		}
		return d;
	};
}
function Zd(e, t, n, r, i, a = 0, o = 0, s = 0, c = -1) {
	let l = e.x - n, u = e.y - r, d = e.z - i, f = l * l + u * u + d * d, p = Math.sqrt(f) || .001, m = a || o || s ? (l * a + u * o + d * s) / p : .5;
	if (m <= 0) return 0;
	let h = e.lumen * Vd * e.shine(-l / p, -u / p, -d / p) * m / Math.max(f + (e.soft || 0), .06);
	if (h < .0015) return 0;
	let g = .015, { walls: _, blocks: v } = t(n, r);
	return h * Gd(_, v, n + a * g, r + o * g, i + s * g, e.x, e.y, e.z, c);
}
var Qd = 2048;
function $d(e, t, n) {
	let r = [], i = [], a = 0;
	return (o) => {
		let s = performance.now() + o;
		for (; a < e;) {
			for (let o = Math.min(a + Qd, e); a < o; a++) {
				let e = t(a);
				e > n && (r.push(a), i.push(e));
			}
			if (a < e && performance.now() > s) return;
		}
		return {
			index: Uint32Array.from(r),
			value: Float32Array.from(i)
		};
	};
}
function ef(e, t, n, r) {
	let i = n.filter((t) => !e.some(({ x: e, y: n, z: r }) => {
		let i = e - t.x, a = n - t.y;
		return Math.abs(i * t.cos + a * t.sin) <= t.w && Math.abs(-i * t.sin + a * t.cos) <= t.d && r >= t.low && r <= t.high;
	})), { position: a, normal: o } = r, s = e[0], c = Math.max(0, ...e.map((e) => Math.hypot(e.x - s.x, e.y - s.y))), l = c < .25 ? Xd(t, i, () => [s.x, s.y], c + .01) : void 0, u = e.map((e) => l || Xd(t, i, () => [e.x, e.y], 0));
	return $d(r.count, (t) => {
		let n = t * 3, i = 0;
		for (let s = 0; s < e.length; s++) i += Zd(e[s], u[s], a[n], a[n + 1], a[n + 2], o[n], o[n + 1], o[n + 2], r.item[t]);
		return i;
	}, 0);
}
function tf(e, t, n, r, i, a) {
	let { position: o, normal: s } = r, [c, l, u] = e, d = Math.min((i + .5) / Math.max(u, .02), 60), f = Xd(t, n, (e, t) => [e + c * d, t + l * d], 0);
	return $d(u > .02 ? r.count : 0, (e) => {
		let t = e * 3, n = s[t] * c + s[t + 1] * l + s[t + 2] * u;
		if (n <= 0) return 0;
		let d = o[t] + s[t] * .015, p = o[t + 1] + s[t + 1] * .015, m = o[t + 2] + s[t + 2] * .015, h = Math.min(Math.max((i - m) / u, 0), 60), g = d + c * h, _ = p + l * h;
		if (m < i && a(g, _)) return 0;
		let v = f(o[t], o[t + 1]);
		return Gd(v.walls, v.blocks, d, p, m, g, _, m + u * h, r.item[e]) * n;
	}, .004);
}
function nf(e, t, n) {
	let r = rf(e, t, n);
	return r(Infinity), r.out;
}
function rf(e, t, n) {
	let r = new Float32Array(n.count).fill(1), { position: i, normal: a } = n, o = .75, s = Xd(e, t, (e, t) => [e, t], qd + o), c = Array.from({ length: 10 }, (e, t) => {
		let n = t * 2.4, r = .25 + .7 * (t * .618 % 1), i = Math.sqrt(1 - r * r);
		return [
			Math.cos(n) * i,
			Math.sin(n) * i,
			r
		];
	}), l = (e) => {
		let t = e * 3, l = a[t], u = a[t + 1], d = a[t + 2];
		if (!l && !u && !d) return;
		let f = i[t] + l * .02, p = i[t + 1] + u * .02, m = i[t + 2] + d * .02, h = s(i[t], i[t + 1]), g = -u, _ = l, v = Math.hypot(g, _);
		v < .01 ? (g = 1, _ = 0) : (g /= v, _ /= v);
		let y = u * 0 - d * _, b = d * g - l * 0, x = l * _ - u * g, S = 0;
		for (let [t, r, i] of c) {
			let a = (g * t + y * r + l * i) * o, s = (_ * t + b * r + u * i) * o, c = (0 * t + x * r + d * i) * o;
			m + c < 0 ? S += .35 : S += +(Gd(h.walls, h.blocks, f, p, m, f + a, p + s, m + c, n.item[e]) > 0);
		}
		r[e] = .45 + .55 * S / c.length;
	}, u = 0;
	return Object.assign((e) => {
		let t = performance.now() + e;
		for (; u < n.count;) {
			for (let e = Math.min(u + Qd, n.count); u < e; u++) l(u);
			if (performance.now() > t) break;
		}
		return u >= n.count;
	}, { out: r });
}
var af = (e, t) => e * Vd * .42 / Math.max(t, 8);
function of(e, t = 1) {
	let n = Hd(-12, 13, e) * (.3 + .7 * t);
	return [
		.085 + .6 * n,
		.095 + .61 * n,
		.135 + .6 * n
	];
}
var sf = (e) => {
	let t = Hd(0, 24, e) * .95, n = 1 - Hd(0, 30, e);
	return [
		t,
		t * (.93 - .25 * n),
		t * (.8 - .45 * n)
	];
}, cf = {
	shutter: [0],
	screen: [.25],
	blind: [.12],
	pleated: [.2],
	venetian: [.14],
	curtain: [.1, !0],
	sheer: [.6, !0],
	vertical: [.15, !0]
};
function lf(e, t, n, r) {
	if (!e || t <= .005) return 1;
	if (e === "awning") return 1 - .75 * t;
	let [i, a] = cf[e] || [0];
	return (a ? Math.abs(n - .5) * 2 > 1 - t : r > 1 - t) ? i : 1;
}
var uf = (e, t) => 1 - t * (e === "awning" ? .35 : 1 - (cf[e]?.[0] ?? 0)), Z = (e, t) => "#" + [
	1,
	3,
	5
].map((n) => Math.min(255, Math.max(0, Math.round(parseInt(e.slice(n, n + 2), 16) * t))).toString(16).padStart(2, "0")).join(""), Q = "#2a2b2e", $ = "#9a9da1", df = "#f2f1ee", ff = "#a98560";
function pf(e, t, n, r) {
	let { w: i, d: a, h: o, color: s } = t, c = (e = s, t) => ({
		color: e,
		mat: t,
		room: n,
		item: r
	}), l = (t, n, r, i, a, o, l = s, u, d = .012) => e.box(t, n, r, i, a, o, c(l, u), d, Math.max(i, a, o) < .25 ? .5 : void 0), u = (t, n, r, i, a = s, o = 16, l = [1, 1], u) => e.lathe(t, n, r, i, c(a, u), o, l);
	return {
		m: e,
		w: i,
		d: a,
		h: o,
		c: s,
		p: c,
		b: l,
		l: u,
		cyl: (e, t, n, r, i, a = s, o = 14, c) => u(e, t, n, [
			[r, 0],
			[r, i],
			[0, i]
		], a, o, [1, 1], c),
		legs: (e, t, n, r = .045, i = Q, a = 0) => {
			for (let o of [-1, 1]) for (let s of [-1, 1]) l(o * e, s * t, a, r, r, n, i, void 0, .008);
		},
		glass: (t, n, r, i, a, o) => e.box(t, n, r, i, a, o, c("#cfe2ea", "glass"), .003, .6),
		leaves: (t, n, r, i, a, o, l = s) => e.leaves(t, n, r, i, a, o, c(l)),
		front: (t, n, r, i, a) => e.at_front(t, n, r, i, c(a)),
		fronts: (e, t, n, r, o = Z(s, 1.05), c, u = a / 2) => {
			for (let a = 0; a < e; a++) for (let s = 0; s < t; s++) {
				let d = (a + .5) / e * i - i / 2, f = n + s / t * r;
				l(d, u + .006, f + .006, i / e - .012, .016, r / t - .012, o, c, .004), l(d, u + .022, f + r / t - .05, Math.min(i / e * .4, .16), .014, .014, $, void 0, .004);
			}
		},
		hoop: (t, n, r, i = 0) => {
			let a = (r, a, o, s) => {
				let l = (e, r, a) => {
					let o = e / 20 * Math.PI * 2;
					return [
						i + a,
						t + Math.cos(o) * r,
						n + Math.sin(o) * r
					];
				};
				for (let t = 0; t < 20; t++) {
					let n = (t + .5) / 20 * Math.PI * 2, i = Math.cos(n), u = Math.sin(n), d = r - a;
					e.quad(l(t, r, -o), l(t, r, o), l(t + 1, r, -o), l(t + 1, r, o), [
						0,
						i,
						u
					], c(s), 1), e.quad(l(t, d, -o), l(t, d, o), l(t + 1, d, -o), l(t + 1, d, o), [
						0,
						-i,
						-u
					], c(s), 1);
					for (let n of [-o, o]) e.quad(l(t, d, n), l(t, r, n), l(t + 1, d, n), l(t + 1, r, n), [
						Math.sign(n),
						0,
						0
					], c(s), 1);
				}
			};
			a(r, .035, .018, "#1a1a1c"), a(r - .035, .014, .012, $), a(.03, .03, .03, $);
			for (let a = 0; a < 6; a++) {
				let o = a / 6 * Math.PI, s = Math.cos(o), l = Math.sin(o), u = r - .04, d = .003;
				for (let r of [-1, 1]) e.quad([
					i + r * .004,
					t - s * u - l * d,
					n - l * u + s * d
				], [
					i + r * .004,
					t - s * u + l * d,
					n - l * u - s * d
				], [
					i + r * .004,
					t + s * u - l * d,
					n + l * u + s * d
				], [
					i + r * .004,
					t + s * u + l * d,
					n + l * u - s * d
				], [
					r,
					0,
					0
				], c($), 1);
			}
		},
		slab: (t, n, r, i = s, a) => {
			let o = (e) => Ro.triangulateShape(e.map(([e, t]) => new W(e, t)), []), l = c(i, a), u = Math.sign(t.reduce((e, [n, r], i) => {
				let [a, o] = t[(i + 1) % t.length];
				return e + n * o - a * r;
			}, 0)) || 1;
			e.polygon(t, n + r, !0, l, o), e.polygon(t, n, !1, l, o), t.forEach(([i, a], o) => {
				let [s, c] = t[(o + 1) % t.length];
				e.quad([
					i,
					a,
					n
				], [
					s,
					c,
					n
				], [
					i,
					a,
					n + r
				], [
					s,
					c,
					n + r
				], [
					(c - a) * u,
					(i - s) * u,
					0
				], l, .3);
			});
		},
		corner: (e, t) => [
			[-i / 2, -a / 2],
			[i / 2, -a / 2],
			[i / 2, -a / 2 + e],
			[-i / 2 + t, -a / 2 + e],
			[-i / 2 + t, a / 2],
			[-i / 2, a / 2]
		],
		round: (e, t = e, n = 28) => Array.from({ length: n }, (r, i) => {
			let a = i / n * Math.PI * 2;
			return [Math.cos(a) * e, Math.sin(a) * t];
		})
	};
}
var mf = ({ b: e, w: t, d: n, h: r, c: i }, a, o, s, c, l) => {
	e(a, o, .08, s, c, .2, Z(i, .92), void 0, .04), e(a, o, .27, s - .02, c - .02, .16, Z(i, 1.06), void 0, .06);
}, hf = ({ b: e }, t, n, r, i = "#c0743f") => e(t, n, r, .42, .13, .36, i, void 0, .06), gf = (e, t) => {
	let { b: n, l: r, w: i, d: a, h: o } = e;
	for (let e = 0; e < t; e++) n((e + .5) / t * i - i / 2, 0, o - .04, i / t - .006, a, .04, void 0, "grain");
}, _f = ({ m: e, p: t, b: n, w: r, d: i, h: a, c: o }, s) => {
	let c = Math.min(a - .14, .34 * i / 2.5), l = a - c - .05, u = -i / 2 + .04, d = i / 2 - .05, f = (e) => l + c * (d - e) / (d - u), p = t(), m = [
		0,
		c,
		d - u
	], h = [
		0,
		-c,
		u - d
	], g = (t, n) => {
		let r = t - n / 2, i = t + n / 2, a = f(d), o = f(u), s = .1;
		e.quad([
			r,
			d,
			a + .045
		], [
			i,
			d,
			a + .045
		], [
			r,
			u,
			o + .045
		], [
			i,
			u,
			o + .045
		], m, p, .4), e.quad([
			r,
			d,
			a - s
		], [
			i,
			d,
			a - s
		], [
			r,
			u,
			o - s
		], [
			i,
			u,
			o - s
		], h, p, .4);
		for (let r of [-1, 1]) e.quad([
			t + r * n / 2,
			d,
			a - s
		], [
			t + r * n / 2,
			u,
			o - s
		], [
			t + r * n / 2,
			d,
			a + .045
		], [
			t + r * n / 2,
			u,
			o + .045
		], [
			r,
			0,
			0
		], p, .4);
	}, _ = Math.max(2, Math.round(r / .75));
	for (let e = 0; e <= _; e++) g((e / _ - .5) * (r - .08), e % _ ? .055 : .08);
	e.quad([
		-r / 2 + .04,
		d,
		f(d) + .01
	], [
		r / 2 - .04,
		d,
		f(d) + .01
	], [
		-r / 2 + .04,
		u,
		f(u) + .01
	], [
		r / 2 - .04,
		u,
		f(u) + .01
	], m, t("#cfe2ea", "glass"), .6), n(0, i / 2 - .06, l - .12, r, .12, .17, Z(o, 1.02)), n(0, i / 2 + .03, l - .03, r, .1, .09, Z(o, .93), void 0, .03), n(0, -i / 2 + .03, a - .15, r, .06, .15);
	for (let e = 0; e < s; e++) n((e / (s - 1) - .5) * (r - .12), i / 2 - .06, 0, .11, .11, l - .1);
}, vf = {
	cornersofa: (e) => {
		let { b: t, w: n, d: r, h: i, c: a } = e, o = Math.min(.95, r * .55);
		mf(e, 0, -r / 2 + o / 2, n, o, !0), mf(e, -n / 2 + o / 2, o / 2, o, r - o, !1), t(0, -r / 2 + .12, .08, n, .24, i - .08, a, void 0, .08), t(-n / 2 + .12, 0, .08, .24, r, i - .08, a, void 0, .08), t(n / 2 - .1, -r / 2 + o / 2, .08, .2, o, .5, a, void 0, .07), hf(e, n / 2 - .45, -r / 2 + .34, .44), hf(e, -n / 2 + .6, -r / 2 + .34, .44, "#d8cdbb");
	},
	pouf: ({ l: e, w: t, d: n, h: r }) => e(0, 0, 0, [
		[t * .42, 0],
		[t * .5, r * .25],
		[t * .5, r * .75],
		[t * .42, r * .97],
		[0, r]
	], void 0, 20, [1, n / t]),
	roundcoffee: ({ l: e, legs: t, w: n, d: r, h: i }) => {
		e(0, 0, i - .04, [
			[0, 0],
			[n / 2, 0],
			[n / 2, .04],
			[0, .04]
		], void 0, 28, [1, r / n], "grain"), t(n * .26, r * .26, i - .04, .035);
	},
	sidetable: ({ l: e, cyl: t, w: n, d: r, h: i }) => {
		e(0, 0, i - .025, [
			[0, 0],
			[n / 2, 0],
			[n / 2, .025],
			[0, .025]
		], void 0, 24, [1, r / n], "grain"), t(0, 0, .02, .018, i - .04, Q, 8), e(0, 0, 0, [
			[n * .36, 0],
			[n * .36, .015],
			[0, .02]
		], Q, 20);
	},
	tvunit: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, 0, .08, t, n, r - .08, void 0, "grain"), e(0, 0, 0, t - .2, n - .1, .08, Q), i(Math.max(2, Math.round(t / .6)), 1, .1, r - .14, void 0, "grain");
	},
	bookcase: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [-1, 1]) e(i * (t / 2 - .012), 0, 0, .024, n, r, void 0, "grain", .004);
		e(0, -n / 2 + .006, 0, t, .012, r, void 0, "grain", .002);
		let i = Math.max(2, Math.round(r / .36)), a = [
			"#8a4a3c",
			"#3f5f78",
			"#d3c3a0",
			"#56704f",
			"#a9843c",
			"#5a4a68",
			"#c9c5bd"
		];
		for (let o = 0; o <= i; o++) {
			let s = o / i * (r - .024);
			if (e(0, 0, s, t - .03, n, .024, void 0, "grain", .003), o < i) for (let c = -t / 2 + .05, l = o * 3; c < t / 2 - .09; l++) {
				let t = .026 + l * 7 % 5 * .008;
				(l * 13 + o) % 11 > 1 && e(c + t / 2, .01, s + .024, t - .003, n * .7, r / i * (.6 + l * 5 % 4 * .07), a[(l * 3 + o) % 7], void 0, .003), c += t;
			}
		}
	},
	fireplace: ({ b: e, w: t, d: n, h: r }) => {
		let i = t * .56, a = r * .55;
		for (let a of [-1, 1]) e(a * (i / 2 + (t - i) / 4), 0, 0, (t - i) / 2, n, r - .07);
		e(0, 0, a, i, n, r - .07 - a), e(0, .02, r - .07, t + .14, n + .08, .07, ff, "grain"), e(0, -n / 2 + .03, 0, i, .05, a, "#2c2724"), e(0, 0, 0, i, n, .03, "#2c2724");
		for (let t of [
			-1,
			0,
			1
		]) e(t * .13, .02, .03, .34, .09, .09, "#5a4030", "grain", .03);
	},
	woodstove: ({ b: e, cyl: t, glass: n, w: r, d: i, h: a, c: o }) => {
		e(0, 0, .12, r, i, a - .12, void 0, void 0, .02);
		for (let t of [-1, 1]) for (let n of [-1, 1]) e(t * (r / 2 - .05), n * (i / 2 - .05), 0, .04, .04, .12);
		e(0, i / 2, a * .42, r * .78, .02, a * .42, Z(o, .7)), n(0, i / 2 + .012, a * .45, r * .66, .01, a * .34), t(0, -i * .2, a, .07, 2.6 - a, o);
	},
	piano: ({ b: e, w: t, d: n, h: r }) => {
		e(0, -n * .18, 0, t, n * .62, r, void 0, void 0, .02), e(0, n * .22, r * .52, t, n * .54, .1), e(0, n * .3, r * .52 + .1, t - .14, .15, .015, "#f5f3ec");
		for (let i = 0; i < 20; i++) i % 7 != 2 && i % 7 != 6 && e(-t / 2 + .12 + i * (t - .24) / 20, n * .27, r * .52 + .114, .018, .09, .01, "#141414", void 0, .002);
		for (let i of [-1, 1]) e(i * (t / 2 - .05), n * .42, 0, .06, .06, r * .52);
		e(0, n / 2 + .25, .4, .75, .32, .07);
	},
	speaker: ({ b: e, front: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .015), t(0, r / 2, i * .8, n * .2, "#17181a"), t(0, r / 2, i * .5, n * .34, "#17181a"), t(0, r / 2 + .003, i * .5, n * .14, "#4a4d52");
	},
	roundrug: ({ l: e, w: t, d: n }) => e(0, 0, 0, [
		[t / 2, 0],
		[t / 2, .012],
		[t * .36, .014],
		[t * .18, .014],
		[0, .014]
	], void 0, 40, [1, n / t], "carpet"),
	roundtable: ({ l: e, cyl: t, leaves: n, w: r, d: i, h: a }) => {
		e(0, 0, a - .04, [
			[0, 0],
			[r / 2, 0],
			[r / 2, .04],
			[r / 4, .04],
			[0, .04]
		], void 0, 36, [1, i / r], "grain"), e(0, 0, 0, [
			[r * .27, 0],
			[r * .26, .03],
			[.05, .08],
			[.05, a - .04]
		], Q, 20), e(0, 0, a, [
			[.045, 0],
			[.06, .1],
			[.035, .2]
		], "#7e9a8c"), n(0, 0, a + .3, [
			.11,
			.11,
			.13
		], 26, .05, "#5b8653");
	},
	bench: (e) => {
		gf(e, 2), e.legs(e.w / 2 - .08, e.d / 2 - .06, e.h - .04);
	},
	barstool: ({ l: e, b: t, w: n, d: r, h: i }) => {
		let a = Math.min(i - .15, .72);
		e(0, 0, a, [
			[n * .4, 0],
			[n * .42, .06],
			[0, .07]
		], void 0, 18), e(0, 0, 0, [
			[n * .42, 0],
			[n * .42, .015],
			[.022, .03],
			[.022, a]
		], $, 14), t(0, -r * .4, a, n * .8, .04, i - a, void 0, void 0, .02);
	},
	basecabinet: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, -.02, 0, t - .02, n - .08, .1, Q), e(0, 0, .1, t, n - .03, r - .14), i(Math.max(1, Math.round(t / .6)), 2, .11, r - .16, void 0, void 0, n / 2 - .015), e(0, 0, r - .04, t + .004, n + .03, .04, "#efeeeb", "marble", .005);
	},
	cornercabinet: ({ b: e, slab: t, corner: n, h: r, c: i }) => {
		t(n(.6, .6), .1, r - .14, i), t(n(.54, .54), 0, .1, Q), t(n(.64, .64), r - .04, .04, "#efeeeb", "marble");
	},
	tallunit: ({ b: e, glass: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .006);
		for (let [t, o] of [[.06, .62], [i - .55, .5]]) e(0, r / 2 + .006, t, n - .012, .016, o, Z(a, 1.05), void 0, .004);
		for (let [t, i] of [[.74, .58], [1.36, .36]]) e(0, r / 2 + .008, t, n - .02, .02, i, "#1c1d20", void 0, .004), e(0, r / 2 + .035, t + i - .09, n * .75, .018, .018, $);
	},
	stove: ({ b: e, l: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i - .02), e(0, r / 2 + .006, .12, n - .04, .016, i * .58, "#1c1d20", void 0, .004), e(0, r / 2 + .035, i * .74, n * .8, .018, .018, $), e(0, 0, i - .02, n, r, .02, "#17181a");
		for (let e of [-1, 1]) for (let a of [-1, 1]) t(e * n * .23, a * r * .2, i, [
			[n * .13, .002],
			[n * .1, .004],
			[0, .004]
		], "#3a3c40");
		for (let t = 0; t < 5; t++) e((t - 2) * n * .17, r / 2 + .012, i - .085, .035, .03, .035, Q, void 0, .012);
	},
	hood: ({ b: e, w: t, d: n, h: r, m: i, p: a, c: o }) => {
		let s = .28, c = .13;
		e(0, 0, 0, t, n, .06, void 0, void 0, .004);
		for (let e of [-1, 1]) i.quad([
			-t / 2,
			e * n / 2,
			.06
		], [
			t / 2,
			e * n / 2,
			.06
		], [
			-.13,
			e * c - n * .12,
			s
		], [
			c,
			e * c - n * .12,
			s
		], [
			0,
			e,
			.8
		], a(Z(o, 1.04)), .4), i.quad([
			e * t / 2,
			-n / 2,
			.06
		], [
			e * t / 2,
			n / 2,
			.06
		], [
			e * c,
			-.13 - n * .12,
			s
		], [
			e * c,
			c - n * .12,
			s
		], [
			e,
			0,
			.8
		], a(Z(o, .96)), .4);
		e(0, -n * .12, s, c * 2, c * 2, r - s, void 0, void 0, .004);
	},
	sidebyside: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, .02, t, n, r - .02, void 0, void 0, .01);
		for (let a of [-1, 1]) e(a * t / 4, n / 2 + .008, .05, t / 2 - .01, .02, r - .08, Z(i, 1.05), void 0, .006), e(a * .045, n / 2 + .04, r * .32, .018, .022, r * .45, "#6d7073");
		e(-t / 4, n / 2 + .02, r * .55, t * .22, .01, r * .2, "#26282b");
	},
	dishwasher: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, t, n - .02, r - .04), e(0, n / 2 - .005, .1, t - .012, .02, r - .24, Z(i, 1.05), void 0, .004), e(0, n / 2 - .005, r - .135, t - .012, .02, .09, "#3a3c40", void 0, .004), e(0, n / 2 + .025, r - .18, t * .75, .018, .018, $), e(0, 0, r - .04, t + .004, n + .03, .04, "#efeeeb", "marble", .005);
	},
	microwave: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r), e(-t * .1, n / 2 + .004, .025, t * .72, .012, r - .05, "#101113", void 0, .004), e(t * .37, n / 2 + .004, r * .62, t * .16, .012, .05, "#5fb48a", void 0, .003);
	},
	coffeemaker: ({ b: e, cyl: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, .05, $), e(0, -r * .22, .05, n, r * .55, i - .05), e(0, .02, i * .62, n, r * .85, i * .38), t(0, r * .22, .055, .035, .07, df, 12);
	},
	singlebed: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, .08, t, n, .18, "#8b6a4c", "grain", .02), e(0, -n / 2 + .03, 0, t + .04, .06, r + .4, "#8b6a4c", "grain", .02), e(0, .03, .26, t - .04, n - .08, r - .28, df, void 0, .06), e(0, n * .16, r - .07, t + .02, n * .66, .1, void 0, void 0, .045), e(0, -n / 2 + .3, r - .02, t - .2, .38, .13, "#f6f4f0", void 0, .06);
	},
	bunkbed: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [-1, 1]) for (let a of [-1, 1]) e(i * (t / 2 - .035), a * (n / 2 - .035), 0, .07, .07, r, void 0, "grain");
		for (let i of [.25, r - .45]) e(0, 0, i, t - .04, n - .04, .09, void 0, "grain"), e(0, 0, i + .09, t - .12, n - .12, .13, df, void 0, .04), e(0, n * .14, i + .17, t - .1, n * .62, .08, i < .5 ? "#7f9db0" : "#c98f6a", void 0, .035), e(0, -n / 2 + .3, i + .21, t - .3, .34, .1, "#f6f4f0", void 0, .045);
		for (let i of [-1, 1]) e(i * (t / 2 - .03), i > 0 ? -n * .12 : 0, r - .16, .03, i > 0 ? n * .7 : n - .1, .1, void 0, "grain");
		for (let i of [0, 1]) e(t / 2 + .02, n * .3 + i * .34 - .05, 0, .04, .04, r, void 0, "grain");
		for (let i = .3; i < r - .3; i += .28) e(t / 2 + .02, n * .3 + .12, i, .03, .32, .03, void 0, "grain");
	},
	crib: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [-1, 1]) for (let a of [-1, 1]) e(i * (t / 2 - .025), a * (n / 2 - .025), 0, .05, .05, r);
		e(0, 0, .4, t - .06, n - .06, .12, "#e3ecef", void 0, .04), e(0, n * .15, .5, t - .12, n * .55, .05, "#9db8c4", void 0, .02);
		for (let i of [-1, 1]) {
			e(i * (t / 2 - .025), 0, r - .05, .03, n, .04), e(i * (t / 2 - .025), 0, .28, .03, n, .04);
			for (let a = -n / 2 + .12; a < n / 2 - .08; a += .1) e(i * (t / 2 - .025), a, .3, .018, .018, r - .34, void 0, void 0, .006);
			e(0, i * (n / 2 - .02), .28, t, .025, r - .28);
		}
	},
	nightstand: ({ b: e, l: t, w: n, d: r, h: i, fronts: a }) => {
		e(0, 0, .08, n, r, i - .08, void 0, "grain"), e(0, 0, 0, n - .08, r - .08, .08, Q), a(1, 2, .1, i - .12, void 0, "grain"), e(-n * .18, .02, i, .13, .19, .03, "#5f7f92");
	},
	wardrobe: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, -.02, 0, t, n - .04, r, void 0, void 0, .006);
		let a = Math.max(2, Math.round(t / .95));
		for (let o = 0; o < a; o++) {
			let s = (o + .5) / a * t - t / 2, c = n / 2 - .03 + o % 2 * .022;
			e(s, c, .05, t / a + .01, .02, r - .09, o === a - 1 ? "#b9cbd4" : Z(i, 1.03), void 0, .003);
			for (let n of [-1, 1]) e(s + n * (t / a / 2 - .012), c + .012, .05, .02, .012, r - .09, $, void 0, .003);
		}
	},
	dresser: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, 0, .1, t, n, r - .1), e(0, 0, r - .02, t + .02, n + .02, .025, ff, "grain");
		for (let r of [-1, 1]) for (let i of [-1, 1]) e(r * (t / 2 - .06), i * (n / 2 - .06), 0, .04, .04, .1, ff);
		i(t > 1.1 ? 2 : 1, 4, .11, r - .14);
	},
	vanity: ({ b: e, l: t, w: n, d: r, h: i }) => {
		e(0, 0, .72, n, r, .04), e(0, .01, .6, n - .04, r - .03, .12);
		for (let t of [-1, 1]) for (let i of [-1, 1]) e(t * (n / 2 - .04), i * (r / 2 - .04), 0, .035, .035, .72);
		e(0, -r / 2 + .02, .8, n * .6, .025, i - .8, ff, "grain", .01), e(0, -r / 2 + .036, .83, n * .6 - .05, .01, i - .86, "#c7d6de", void 0, .004), t(0, r / 2 + .22, 0, [
			[.16, 0],
			[.18, .36],
			[.15, .42],
			[0, .44]
		], "#d8c3b8");
	},
	walltoilet: ({ b: e, l: t, w: n, d: r, h: i, c: a }) => {
		e(0, -r / 2 + .015, .95, .24, .02, .16, "#d9dcdc"), t(0, .03, i - .24, [
			[n * .2, 0],
			[n * .4, .1],
			[n * .48, .2],
			[n * .48, .24],
			[n * .34, .24],
			[n * .2, .1],
			[0, .08]
		], a, 20, [1, 1.3]), e(0, -r / 2 + .1, i - .22, n * .8, .2, .2, a, void 0, .05);
	},
	doublesink: ({ b: e, l: t, w: n, d: r, h: i, fronts: a }) => {
		e(0, 0, .3, n, r, i - .42, ff, "grain"), a(2, 1, .31, i - .44, "#b08c66", "grain"), e(0, 0, i - .12, n + .02, r + .02, .12, void 0, void 0, .02);
		for (let a of [-1, 1]) t(a * n / 4, .03, i, [
			[n * .18, .003],
			[n * .1, .002],
			[0, .001]
		], "#cfd3d4", 18, [1, .62]), t(a * n / 4, -r / 2 + .07, i, [
			[.018, 0],
			[.018, .16],
			[0, .17]
		], $, 8), e(a * n / 4, -r / 2 + .12, i + .14, .024, .12, .02, $);
	},
	fountain: ({ b: e, l: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .03), t(0, .01, i, [[n * .34, .003], [0, .001]], "#cfd3d4", 18, [1, .55]), t(n * .3, -r / 2 + .05, i, [
			[.013, 0],
			[.013, .12],
			[0, .13]
		], $, 8), e(n * .22, -r / 2 + .06, i + .1, .09, .018, .018, $);
	},
	freebath: ({ l: e, b: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, [
			[n * .36, 0],
			[n * .42, i * .3],
			[n * .5, i],
			[n * .47, i],
			[n * .38, i * .32],
			[0, i * .28]
		], void 0, 32, [1, r / n]), e(n / 2 + .1, 0, 0, [
			[.02, 0],
			[.02, .95],
			[0, .96]
		], $, 8), t(n / 2 + .02, 0, .92, .2, .025, .025, $);
	},
	walkin: ({ b: e, l: t, glass: n, w: r, d: i, h: a }) => {
		e(0, 0, 0, r, i, .03, "#5d6166", void 0, .006), n(r * .12, i / 2 - .01, .03, r * .76, .012, a - .03), e(r * .12, i / 2 - .01, a, r * .76, .03, .03, Q), e(-r * .26, i / 2 - .01, 0, .025, .03, a + .03, Q), e(r * .1, -i / 2 + .05, .95, .025, .025, a - 1, $), t(r * .1, -i / 2 + .3, a - .08, [
			[0, 0],
			[.14, 0],
			[.14, .012],
			[0, .02]
		], $, 20), e(r * .1, -i / 2 + .18, a - .07, .02, .28, .02, $);
	},
	bathmirror: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, "#e8e8e6"), e(0, n / 2 + .004, .012, t - .02, .012, r - .024, void 0, void 0, .003), t > .6 && e(0, n / 2 + .012, .012, .004, .006, r - .024, "#6d7073", void 0, .001);
	},
	towelrail: ({ b: e, w: t, h: n }) => {
		for (let r of [-1, 1]) e(r * (t / 2 - .015), 0, 0, .03, .03, n);
		for (let r = .05, i = 0; r < n - .03; r += .062, i++) i % 6 != 5 && e(0, .01, r, t, .022, .022, void 0, void 0, .01);
		e(0, .03, n * .5, t * .7, .03, .4, "#9db8c4", void 0, .012);
	},
	dryer: ({ b: e, front: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .02), t(0, r / 2, i * .45, .2, "#d7dadc"), t(0, r / 2 + .012, i * .45, .16, "#8c9296"), e(0, r / 2, i - .13, n - .06, .012, .08, "#3a3c40");
	},
	laundrybasket: ({ l: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, [
			[t * .4, 0],
			[t * .5, r],
			[t * .46, r],
			[t * .38, .04],
			[0, .04]
		], void 0, 18, [1, n / t], "grain"), e(0, 0, r * .75, [
			[t * .42, 0],
			[t * .3, .1],
			[0, .14]
		], "#dfe5e8", 12, [1, n / t]);
	},
	cornerdesk: ({ slab: e, corner: t, b: n, legs: r, w: i, d: a, h: o, c: s }) => {
		e(t(.7, .7), o - .035, .035, s, "grain");
		for (let [e, t] of [
			[-i / 2 + .05, -a / 2 + .05],
			[i / 2 - .05, -a / 2 + .05],
			[i / 2 - .05, -a / 2 + .65],
			[-i / 2 + .05, a / 2 - .05],
			[-i / 2 + .65, a / 2 - .05]
		]) n(e, t, 0, .05, .05, o - .035, Q);
	},
	officechair: ({ l: e, b: t, cyl: n, w: r, h: i }) => {
		for (let n = 0; n < 5; n++) {
			let i = n / 5 * Math.PI * 2 + .3;
			t(Math.cos(i) * r * .24, Math.sin(i) * r * .24, .05, .07, .07, .03, $), e(Math.cos(i) * r * .42, Math.sin(i) * r * .42, 0, [
				[.03, 0],
				[.03, .05],
				[0, .06]
			], "#17181a", 8);
		}
		e(0, 0, .05, [[r * .42, .01], [.03, .05]], "#3a3c40", 5), n(0, 0, .08, .03, .36, $, 10), t(0, .02, .43, .5, .48, .08, void 0, void 0, .04), t(0, -.23, .55, .46, .07, i - .55, void 0, void 0, .035);
		for (let e of [-1, 1]) t(e * .28, 0, .64, .05, .26, .03, "#17181a"), t(e * .28, 0, .45, .025, .05, .2, "#17181a");
	},
	monitor: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, .22, n, .012, $), e(0, -.03, .01, .045, .03, r * .5, $), e(0, 0, r * .24, t, .03, r * .76, void 0, void 0, .006);
	},
	computer: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .01), e(0, n / 2 + .002, .05, t * .7, .006, r - .1, "#17181a"), e(0, n / 2 + .006, r - .07, .03, .006, .012, "#58c7e8");
	},
	printer: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .02), e(0, n / 2 - .02, r * .3, t * .7, .05, .05, Q), e(0, n / 2 + .05, r * .3, t * .55, .14, .008, "#fbfbf9"), e(-t * .25, n * .3, r, .12, .08, .01, Q);
	},
	filecabinet: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .006), i(1, Math.max(2, Math.round(r / .33)), .03, r - .05);
	},
	whiteboard: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n * .6, r, $, void 0, .004), e(0, n * .25, .02, t - .04, n * .4, r - .04, void 0, void 0, .002), e(0, n * .9, 0, t * .5, .06, .012, $), e(-t * .1, n * .5, r * .62, t * .45, .003, .012, "#3f7fb5", void 0, .001), e(-t * .16, n * .5, r * .5, t * .33, .003, .012, "#b5483f", void 0, .001);
	},
	airco: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, .03, t, n, r - .03, void 0, void 0, .045), e(0, .02, 0, t - .06, n * .7, .05, Z(i, .93), void 0, .02), e(0, n / 2 - .035, .018, t - .12, .05, .03, "#5b6166", void 0, .006), e(t * .36, n / 2 + .001, r * .5, .06, .004, .018, "#7fb7c9", void 0, .002), e(0, n / 2 - .002, r * .36, t - .05, .006, .006, Z(i, .82), void 0, .002);
	},
	aircofloor: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, .03, t, n, r - .03, void 0, void 0, .03), e(0, 0, 0, t - .1, n - .06, .03, "#5b6166"), e(0, n / 2 - .01, r - .09, t - .1, .03, .05, "#5b6166", void 0, .006), e(0, n / 2 + .004, .1, t - .08, .012, r - .26, Z(i, 1.03), void 0, .006);
	},
	mobileairco: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, .04, t, n, r - .04, void 0, void 0, .06);
		for (let r of [-1, 1]) for (let i of [-1, 1]) e(r * (t / 2 - .05), i * (n / 2 - .05), 0, .05, .05, .05, Q);
		for (let i = 0; i < 5; i++) e(0, n / 2 + .002, r * .68 + i * .035, t * .74, .01, .016, "#5b6166", void 0, .003);
		e(0, .03, r - .004, t * .5, .14, .012, Z(i, .8));
	},
	outdoorunit: ({ b: e, m: t, p: n, w: r, d: i, h: a, c: o }) => {
		for (let t of [-1, 1]) e(t * r * .32, 0, 0, .08, i, .08, Q);
		e(0, 0, .08, r, i, a - .08, void 0, void 0, .012), t.at_front(-r * .12, i / 2 + .002, a * .52, Math.min(r, a) * .36, n("#2c2e31"));
		for (let t = 0; t < 9; t++) e(r * .38, i / 2 + .003, a * .3 + t * .045, r * .16, .006, .014, Z(o, .75), void 0, .002);
	},
	radiator: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, t, n * .6, r, void 0, void 0, .008);
		let a = Math.round(t / .055);
		for (let o = 0; o < a; o++) e((o + .5) / a * t - t / 2, n * .3, .02, .03, n * .24, r - .04, Z(i, 1.02), void 0, .008);
		for (let o = 0; o < a; o += 2) e((o + .5) / a * t - t / 2, 0, r, .022, n * .5, .004, Z(i, .6), void 0, .001);
		e(t / 2 + .03, 0, r * .06, .05, .045, .045, "#f7f7f5", void 0, .015);
	},
	columnradiator: ({ b: e, w: t, d: n, h: r }) => {
		let i = Math.max(3, Math.round(t / .075));
		for (let a = 0; a < i; a++) e((a + .5) / i * t - t / 2, 0, 0, t / i * .72, n * .5, r, void 0, void 0, .014);
		for (let i of [.05, r - .09]) e(0, -n * .1, i, t, n * .4, .045);
	},
	thermostat: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .012), e(0, n / 2 + .001, r * .25, t * .6, .004, r * .5, "#26282b", void 0, .002), e(0, n / 2 + .004, r * .42, t * .3, .002, r * .16, "#ffb45e", void 0, 9e-4);
	},
	boiler: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .02), e(0, n / 2, .06, t * .6, .01, .12, "#3a3c40");
		for (let t of [
			-.12,
			-.04,
			.05,
			.13
		]) e(t, -.05, -.35, .022, .022, .35, "#b0784a");
		e(0, -.05, r, .1, .1, .45, df);
	},
	watertank: ({ l: e, cyl: t, w: n, h: r }) => {
		e(0, 0, .06, [
			[n * .5, 0],
			[n * .5, r - .14],
			[n * .42, r - .08],
			[0, r - .06]
		], void 0, 24), t(0, 0, 0, n * .4, .06, Q);
		for (let e of [-.12, .12]) t(e, 0, r - .07, .014, .4, "#b0784a", 8);
	},
	heater: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, .06, t, n * .6, r - .06, void 0, void 0, .02);
		for (let r of [-1, 1]) e(r * t * .36, 0, 0, .05, n, .05);
		for (let i = 0; i < 3; i++) e(0, n * .31, .16 + i * r * .24, t * .8, .02, .025, "#c9a08c");
	},
	fan: ({ l: e, b: t, w: n, h: r }) => {
		e(0, 0, 0, [
			[n * .4, 0],
			[n * .38, .03],
			[.018, .05],
			[.018, r - n * .5]
		], void 0, 18), t(0, -.07, r - n * .62, .11, .16, .13, void 0, void 0, .04);
	},
	ceilingfan: ({ cyl: e, l: t, w: n, h: r }) => {
		e(0, 0, .1, .014, r - .1, $, 8), t(0, 0, r - .05, [[.03, 0], [.07, .05]], $), t(0, 0, 0, [
			[0, 0],
			[.09, .02],
			[.1, .1],
			[.04, .14]
		], $, 18);
	},
	vent: ({ l: e, w: t, h: n }) => e(0, 0, 0, [
		[0, .008],
		[t * .28, .004],
		[t * .3, n * .6],
		[t * .36, n * .6],
		[t * .5, n * .7],
		[t * .5, n]
	], void 0, 20),
	ventunit: ({ b: e, cyl: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .02), e(0, r / 2, i * .7, n * .4, .01, .08, Q);
		for (let e of [
			-.24,
			-.08,
			.08,
			.24
		]) t(e * n / .7, 0, i, .065, .5, "#c7cacc", 12);
	},
	purifier: ({ b: e, l: t, w: n, h: r, c: i }) => {
		e(0, 0, 0, n, n, r, void 0, void 0, .05);
		for (let t = 0; t < 6; t++) e(0, n / 2, .06 + t * .055, n * .7, .006, .02, Z(i, .75), void 0, .002);
		t(0, 0, r, [
			[n * .36, 0],
			[n * .34, .012],
			[n * .2, .004],
			[0, .004]
		], "#4a4d52", 18);
	},
	camera: ({ b: e, front: t, w: n, d: r, h: i }) => {
		e(0, -r / 2 + .012, i * .2, n * .7, .02, i * .6), e(0, -r * .2, i * .4, .025, r * .5, .025), e(0, r * .16, 0, n * .75, r * .68, i * .7, void 0, void 0, .03), t(0, r / 2 - .008, i * .36, n * .24, "#101113");
	},
	doorbell: ({ b: e, front: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i, void 0, void 0, .01), t(0, r / 2 - .01, i * .75, n * .28, "#0b0c0e"), t(0, r / 2 - .01, i * .28, n * .3, "#8fd0e8");
	},
	smoke: ({ l: e, w: t, h: n }) => e(0, 0, 0, [
		[0, 0],
		[t * .3, .004],
		[t * .48, n * .45],
		[t * .5, n]
	], void 0, 18),
	motion: ({ b: e, w: t, d: n, h: r }) => {
		e(0, -n * .2, 0, t, n * .6, r, void 0, void 0, .012), e(0, n * .2, r * .12, t * .66, n * .5, r * .5, "#dfe2e3", void 0, .02);
	},
	alarm: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .01), e(0, n / 2 + .001, r * .62, t * .7, .004, r * .24, "#2a3f55", void 0, .001);
		for (let i = 0; i < 4; i++) for (let a = 0; a < 2; a++) e((i - 1.5) * t * .19, n / 2 + .002, r * (.12 + a * .22), t * .12, .004, r * .12, "#c9cdd0", void 0, .001);
	},
	lightswitch: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n * .5, r, void 0, void 0, .004), e(0, n * .3, r * .14, t * .7, n * .4, r * .72, "#ffffff", void 0, .003);
	},
	socket: ({ b: e, front: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r * .6, i, void 0, void 0, .004), t(0, r * .3 - .01, i / 2, n * .28, "#d5d7d6");
		for (let e of [-1, 1]) t(e * n * .11, r * .3 - .008, i / 2, .004, "#26282b");
	},
	accesspoint: ({ l: e, w: t, h: n }) => {
		e(0, 0, 0, [
			[0, 0],
			[t * .36, .004],
			[t * .5, n * .5],
			[t * .5, n]
		], void 0, 24), e(0, 0, -.001, [[0, 0], [t * .05, 0]], "#58a7e8", 10);
	},
	smartspeaker: ({ l: e, w: t, h: n }) => {
		e(0, 0, 0, [
			[t * .4, 0],
			[t * .5, n * .25],
			[t * .48, n * .75],
			[t * .36, n],
			[0, n]
		], void 0, 18, [1, 1], "carpet"), e(0, 0, n, [[t * .2, .002], [0, .002]], "#8fd0e8", 14);
	},
	tablet: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .006), e(0, n / 2 + .001, .012, t - .024, .003, r - .024, "#3f6f8f", void 0, .001);
	},
	robotvacuum: ({ l: e, w: t, h: n }) => {
		e(0, 0, .012, [
			[t * .48, 0],
			[t * .5, n * .2],
			[t * .5, n * .75],
			[t * .46, n * .88],
			[0, n * .88]
		], void 0, 24), e(0, -t * .12, n * .88, [
			[t * .13, 0],
			[t * .13, n * .18],
			[0, n * .2]
		], "#4a4d52", 16);
	},
	meterbox: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .008), e(0, n / 2 + .002, r * .08, t * .86, .006, r * .84, Z(i, 1.04), void 0, .002);
		for (let i = 0; i < 2; i++) for (let a = 0; a < 7; a++) e((a - 3) * t * .11, n / 2 + .01, r * (.2 + i * .3), t * .09, .012, r * .14, "#f7f7f5", void 0, .002);
		e(0, n / 2 + .01, r * .76, t * .4, .012, r * .1, "#3a5f4a", void 0, .002);
	},
	rack: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, .05, t, n, r - .05, void 0, void 0, .01);
		for (let i = 0, a = .12; a < r - .12; i++, a += .1) {
			e(0, n / 2 + .002, a, t * .84, .01, .08, i % 3 == 1 ? "#4a4d52" : "#35373b", void 0, .002);
			for (let r = 0; r < 4; r++) e(-t * .34 + r * .03, n / 2 + .009, a + .034, .012, .004, .012, (i + r) % 3 ? "#58d08a" : "#f0a63c", void 0, .001);
		}
	},
	battery: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .03), e(0, n / 2 + .001, r * .72, t * .02 + .012, .004, r * .18, "#58d08a", void 0, .001);
	},
	inverter: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, t, n, r, void 0, void 0, .02), e(0, n / 2 + .002, r * .62, t * .36, .006, r * .16, "#26282b", void 0, .002);
		for (let a = 0; a < 6; a++) e(0, -n / 2 + .01, r * .1 + a * r * .13, t + .02, .02, .012, Z(i, .7), void 0, .003);
	},
	solar: ({ m: e, p: t, b: n, w: r, d: i, h: a, c: o }) => {
		let s = Math.max(1, Math.round(r / 1.13)), c = .02;
		for (let n = 0; n < s; n++) {
			let l = n / s * r - r / 2 + c, u = (n + 1) / s * r - r / 2 - c, d = a - .03;
			e.quad([
				l,
				i / 2,
				.06
			], [
				u,
				i / 2,
				.06
			], [
				l,
				-i / 2,
				d
			], [
				u,
				-i / 2,
				d
			], [
				0,
				d - .06,
				i
			], t(o, "plain@roof"), .5), e.quad([
				l,
				i / 2,
				.04
			], [
				u,
				i / 2,
				.04
			], [
				l,
				-i / 2,
				d - .02
			], [
				u,
				-i / 2,
				d - .02
			], [
				0,
				-(d - .06),
				-i
			], t("#c9cbcc", "plain@roof"), .8);
			let f = (e) => .063 + (d - .06) * e;
			for (let n = 1; n < 6; n++) {
				let r = l + (u - l) * n / 6;
				e.quad([
					r - .003,
					i / 2,
					f(0)
				], [
					r + .003,
					i / 2,
					f(0)
				], [
					r - .003,
					-i / 2,
					f(1)
				], [
					r + .003,
					-i / 2,
					f(1)
				], [
					0,
					d - .06,
					i
				], t("#5a6c8c", "plain@roof"), 1);
			}
			for (let n = 1; n < 10; n++) {
				let r = n / 10, a = i / 2 - i * r;
				e.quad([
					l,
					a + .003,
					f(r - .003 / i)
				], [
					u,
					a + .003,
					f(r - .003 / i)
				], [
					l,
					a - .003,
					f(r + .003 / i)
				], [
					u,
					a - .003,
					f(r + .003 / i)
				], [
					0,
					d - .06,
					i
				], t("#5a6c8c", "plain@roof"), 1);
			}
		}
		for (let e of [-1, 1]) n(e * r * .36, -i * .35, 0, .04, .04, a * .7, $, "plain@roof");
	},
	charger: ({ b: e, l: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n * .5, r * .6, i * .75), e(0, 0, i * .66, n, r, i * .34, void 0, void 0, .03), e(0, r / 2 + .001, i * .92, n * .5, .004, .02, "#58d08a", void 0, .001), t(0, r / 2, i * .72, [
			[.035, 0],
			[.035, .06],
			[0, .07]
		], "#17181a", 10);
	},
	mirror: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r, ff, "grain", .008), e(0, n / 2 + .001, .035, t - .07, .006, r - .07, void 0, void 0, .002);
	},
	palm: ({ l: e, m: t, p: n, w: r, h: i, c: a }) => {
		e(0, 0, 0, [
			[r * .2, 0],
			[r * .27, i * .2],
			[r * .24, i * .2],
			[0, i * .18]
		], "#d9d4ca"), e(0, 0, i * .18, [[.022, 0], [.014, i * .45]], "#6b5138", 7);
		for (let e = 0; e < 13; e++) {
			let o = e * 2.4, s = r * (.5 + e % 3 * .06), c = i * (.6 + e % 5 * .03), l = i * (.1 + e % 4 * .07), u = Math.cos(o), d = Math.sin(o), f = (e) => [
				u * s * e,
				d * s * e,
				c + l * Math.sin(e * 2.4)
			];
			for (let r = 0; r < 5; r++) {
				let i = f(r / 5), o = f((r + 1) / 5), s = .055 * Math.sin((r + .35) / 5 * Math.PI) + .006, c = .055 * Math.sin(Math.min(r + 1.35, 5) / 5 * Math.PI) + .004;
				t.quad([
					i[0] - d * s,
					i[1] + u * s,
					i[2]
				], [
					i[0] + d * s,
					i[1] - u * s,
					i[2]
				], [
					o[0] - d * c,
					o[1] + u * c,
					o[2]
				], [
					o[0] + d * c,
					o[1] - u * c,
					o[2]
				], [
					0,
					0,
					1
				], {
					...n(Z(a, .85 + e % 4 * .12)),
					mat: "leaves"
				}, 1);
			}
		}
	},
	vase: ({ l: e, leaves: t, w: n, h: r, c: i }) => {
		e(0, 0, 0, [
			[n * .22, 0],
			[n * .3, r * .2],
			[n * .16, r * .42],
			[n * .2, r * .46]
		], "#e6e0d4", 16), t(0, 0, r * .68, [
			n * .4,
			n * .4,
			r * .2
		], 26, .04, "#5b8653"), t(0, 0, r * .84, [
			n * .45,
			n * .45,
			r * .14
		], 34, .035, i);
	},
	clock: ({ front: e, m: t, p: n, b: r, w: i, h: a }) => {
		let o = i / 2;
		e(0, -.02, a / 2, o, Q), e(0, -.012, a / 2, o * .9, "#f4f4f2"), r(0, .003, a / 2, .01, .004, o * .62, Q, void 0, .001), r(o * .2, .003, a / 2 - .005, o * .4, .004, .01, Q, void 0, .001);
	},
	shelf: ({ b: e, l: t, leaves: n, w: r, d: i, h: a }) => {
		e(0, 0, 0, r, i, .03, void 0, "grain", .004);
		for (let t = 0; t < 6; t++) e(-r * .36 + t * .036, 0, .03, .032, i * .7, a * (.55 + t * 5 % 4 * .1), [
			"#8a4a3c",
			"#3f5f78",
			"#d3c3a0",
			"#56704f",
			"#a9843c",
			"#c9c5bd"
		][t], void 0, .003);
		t(r * .3, 0, .03, [
			[.04, 0],
			[.055, .08],
			[0, .07]
		], "#d9d4ca", 12), n(r * .3, 0, .17, [
			.08,
			.08,
			.07
		], 30, .035, "#4f7a4a");
	},
	coatrack: ({ b: e, w: t, d: n, h: r }) => {
		e(0, -n / 2 + .012, r - .14, t, .022, .12, void 0, "grain"), e(0, 0, r - .02, t, n, .02, void 0, "grain", .004);
		let i = Math.max(3, Math.round(t / .2));
		for (let a = 0; a < i; a++) e((a + .5) / i * t - t / 2, -n / 2 + .05, r - .1, .018, .06, .018, $);
		e(-t * .28, -n / 2 + .09, 0, .36, .11, r - .12, "#4a5a68", void 0, .045), e(t * .12, -n / 2 + .08, .12, .3, .09, r - .24, "#a5583c", void 0, .04);
	},
	shoecabinet: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, 0, .06, t, n, r - .06), e(0, 0, 0, t - .06, n - .05, .06, Q), i(1, 3, .07, r - .1), e(0, 0, r - .01, t + .02, n + .02, .022, ff, "grain");
	},
	candles: ({ l: e, cyl: t, w: n, h: r, c: i }) => {
		e(0, 0, 0, [
			[n * .5, 0],
			[n * .5, .01],
			[0, .012]
		], Q, 20, [1, .7]);
		for (let [e, n, a] of [
			[
				-.06,
				.01,
				.8
			],
			[
				.02,
				-.03,
				.55
			],
			[
				.075,
				.025,
				.38
			]
		]) t(e, n, .012, .028, r * a, i, 12);
	},
	christmastree: ({ l: e, leaves: t, b: n, w: r, h: i, c: a }) => {
		e(0, 0, 0, [
			[.16, 0],
			[.2, .2],
			[0, .2]
		], "#8a4a3c"), e(0, 0, .15, [[.04, 0], [.03, i * .3]], "#6b5138", 8);
		for (let e = 0; e < 9; e++) {
			let n = e / 9;
			t(0, 0, i * (.2 + n * .72), [
				r * .5 * (1 - n) + .05,
				r * .5 * (1 - n) + .05,
				i * .06
			], Math.round(150 * (1 - n) + 20), .09, a);
		}
		for (let t = 0; t < 26; t++) {
			let n = (t + .5) / 26, a = t * 2.4, o = r * .5 * (1 - n) + .02;
			e(Math.cos(a) * o, Math.sin(a) * o, i * (.2 + n * .7), [
				[0, 0],
				[.03, .018],
				[.03, .036],
				[0, .055]
			], [
				"#b5303a",
				"#d8a63c",
				"#d5d8da"
			][t % 3], 8);
		}
		n(0, 0, i - .08, .09, .03, .09, "#e8c050", void 0, .02);
	},
	cornerstairs: ({ b: e, w: t, d: n, h: r }) => {
		let i = .9, a = Math.max(6, Math.round(r / .19)), o = Math.floor((a - 2) / 2), s = a - 2 - o, c = r / a;
		for (let r = 0; r < o; r++) e(-t / 2 + i / 2, n / 2 - (r + .5) / o * (n - i), 0, i, (n - i) / o + .01, c * (r + 1), void 0, "grain");
		e(-t / 2 + i / 2, -n / 2 + i / 2, 0, i, i, c * (o + 1), void 0, "grain");
		for (let r = 0; r < s + 1; r++) e(-t / 2 + i + (r + .5) / (s + 1) * (t - i), -n / 2 + i / 2, Math.max(0, c * (o + r) - .25), (t - i) / (s + 1) + .01, i, c * 2 + (c * (o + r) > .25 ? .25 : c * (o + r)), void 0, "grain");
	},
	spiral: ({ cyl: e, slab: t, b: n, w: r, h: i }) => {
		e(0, 0, 0, .05, i + .9, Q, 14);
		let a = Math.max(8, Math.round(i / .2)), o = Math.PI * 1.75 / a, s = r / 2;
		for (let e = 0; e < a; e++) {
			let r = e * o, c = r + o * 1.15;
			t([
				[Math.cos(r) * .05, Math.sin(r) * .05],
				[Math.cos(r) * s, Math.sin(r) * s],
				[Math.cos((r + c) / 2) * s, Math.sin((r + c) / 2) * s],
				[Math.cos(c) * s, Math.sin(c) * s]
			], (e + 1) / a * i - .04, .04, void 0, "grain");
			let l = (r + c) / 2;
			n(Math.cos(l) * (s - .03), Math.sin(l) * (s - .03), (e + 1) / a * i, .02, .02, .9, Q, void 0, .005);
		}
	},
	ladder: ({ m: e, p: t, w: n, d: r, h: i }) => {
		let a = t(void 0, "grain");
		for (let t of [-1, 1]) for (let [o, s] of [[0, 1], [.05, -1]]) e.quad([
			t * n / 2 - .02,
			r / 2 - o,
			0
		], [
			t * n / 2 + .02,
			r / 2 - o,
			0
		], [
			t * n / 2 - .02,
			-r / 2 - o,
			i
		], [
			t * n / 2 + .02,
			-r / 2 - o,
			i
		], [
			0,
			s * i,
			s * r
		], a, .6);
		let o = Math.round(i / .27);
		for (let t = 1; t < o; t++) e.box(0, r / 2 - r * t / o - .025, i * t / o, n, .06, .025, a, .005, .4);
	},
	railing: ({ b: e, w: t, h: n }) => {
		e(0, 0, n - .04, t, .05, .04), e(0, 0, .08, t, .025, .025);
		let r = Math.round(t / .11);
		for (let i = 0; i <= r; i++) e(i / r * (t - .03) - t / 2 + .015, 0, i % 9 ? .1 : 0, i % 9 ? .014 : .035, i % 9 ? .014 : .035, i % 9 ? n - .13 : n - .03, void 0, void 0, .004);
	},
	glassrailing: ({ b: e, glass: t, w: n, h: r }) => {
		e(0, 0, r - .035, n, .045, .035);
		let i = Math.max(1, Math.round(n / 1.1));
		for (let t = 0; t <= i; t++) e(t / i * (n - .04) - n / 2 + .02, 0, 0, .04, .04, r);
		for (let e = 0; e < i; e++) t((e + .5) / i * n - n / 2, 0, .08, n / i - .08, .012, r - .14);
	},
	column: ({ b: e, w: t, d: n, h: r }) => e(0, 0, 0, t, n, r, void 0, void 0, .006),
	roundcolumn: ({ l: e, w: t, d: n, h: r }) => e(0, 0, 0, [
		[t / 2, 0],
		[t / 2, r * .33],
		[t / 2, r * .66],
		[t / 2, r],
		[0, r]
	], void 0, 26, [1, n / t]),
	beam: ({ b: e, w: t, d: n, h: r }) => e(0, 0, 0, t, n, r, void 0, "grain", .008),
	lowwall: ({ b: e, w: t, d: n, h: r }) => {
		e(0, 0, 0, t, n, r - .03, void 0, void 0, .003), e(0, 0, r - .03, t + .03, n + .04, .03, ff, "grain");
	},
	glasswall: ({ b: e, glass: t, w: n, d: r, h: i }) => {
		let a = Math.max(1, Math.round(n / .7)), o = Math.max(1, Math.round(i / .8));
		for (let t = 0; t <= a; t++) e(t / a * (n - .04) - n / 2 + .02, 0, 0, .035, r, i, void 0, void 0, .004);
		for (let t = 0; t <= o; t++) e(0, 0, t / o * (i - .035), n, r, .035, void 0, void 0, .004);
		t(0, 0, .03, n - .05, .01, i - .06);
	},
	ductbox: ({ b: e, w: t, d: n, h: r }) => e(0, 0, 0, t, n, r, void 0, void 0, .004),
	toybox: ({ b: e, l: t, w: n, d: r, h: i }) => {
		e(0, 0, 0, n, r, i - .05), e(0, 0, i - .05, n + .03, r + .03, .05, "#e6bd76"), e(-n * .25, r * .1, i, .13, .13, .13, "#b5483f"), e(-.02, -r * .1, i, .13, .13, .13, "#3f7fb5"), t(n * .27, 0, i, [
			[0, 0],
			[.09, .05],
			[.09, .12],
			[0, .17]
		], "#58a06a", 12);
	},
	changing: ({ b: e, w: t, d: n, h: r, fronts: i }) => {
		e(0, 0, 0, t, n, r - .08), i(1, 3, .05, r - .16);
		for (let i of [-1, 1]) e(i * (t / 2 - .015), 0, r - .08, .03, n, .16);
		e(0, 0, r - .08, t - .1, n - .06, .09, "#a9c4cf", void 0, .035);
	},
	treadmill: ({ b: e, m: t, p: n, w: r, d: i, h: a }) => {
		e(0, 0, .04, r, i, .12), e(0, i * .04, .16, r * .64, i * .86, .006, "#111214");
		for (let t of [-1, 1]) e(t * (r / 2 - .05), -i / 2 + .16, .14, .06, .08, a - .2), e(t * (r / 2 - .05), -i / 2 + .34, a - .32, .05, .4, .05, "#4a4d52");
		e(0, -i / 2 + .16, a - .16, r, .09, .17), e(0, -i / 2 + .208, a - .12, r * .4, .006, .1, "#3f6f8f");
	},
	exercisebike: ({ b: e, hoop: t, w: n, d: r, h: i }) => {
		for (let t of [-1, 1]) e(0, t * (r / 2 - .05), 0, n, .07, .06);
		e(0, 0, .06, .07, r * .86, .08), t(r * .24, .36, .25), e(0, -r * .2, .12, .06, .07, i * .62), e(0, -r * .2, i * .68, .24, .28, .08, "#17181a", void 0, .035), e(0, r * .3, .14, .06, .07, i - .3), e(0, r * .24, i - .18, .44, .05, .05, "#17181a"), e(0, r * .3, i - .13, .22, .03, .13);
	},
	weights: ({ b: e, m: t, p: n, w: r, h: i }) => {
		e(0, .1, .38, .28, 1.05, .08, void 0, void 0, .03);
		for (let t of [-.3, .5]) e(0, t, 0, .4, .06, .38, "#4a4d52");
		for (let a of [-1, 1]) {
			e(a * .36, -.42, 0, .06, .06, i - .08, "#4a4d52");
			for (let [e, o] of [[r / 2 - .12, .2], [r / 2 - .19, .16]]) t.wheel(a * e, -.42, i - .06, o, .045, n("#1a1a1c"), n($));
		}
		e(0, -.42, i - .08, r, .03, .03, $);
	},
	billiard: ({ b: e, l: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, i - .24, n, r, .2, "#6f4a30", "grain", .03), e(0, 0, i - .05, n - .22, r - .22, .02, a, "carpet", .004);
		for (let t of [-1, 1]) e(0, t * (r / 2 - .06), i - .05, n, .12, .05, "#6f4a30", "grain", .015);
		for (let t of [-1, 1]) {
			e(t * (n / 2 - .06), 0, i - .05, .12, r, .05, "#6f4a30", "grain", .015);
			for (let a of [-1, 1]) e(t * (n / 2 - .2), a * (r / 2 - .2), 0, .14, .14, i - .24, "#6f4a30", "grain");
		}
		[
			"#d8a63c",
			"#b5303a",
			"#3f5fa5",
			"#f4f4f2",
			"#26282b",
			"#58a06a"
		].forEach((e, r) => t(r % 3 * .13 - n * .25 + (r > 2 ? .7 : 0), r % 2 * .16 - .1, i - .03, [
			[0, 0],
			[.026, .015],
			[.026, .037],
			[0, .055]
		], e, 10));
	},
	dogbed: ({ l: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, [
			[t * .46, 0],
			[t * .5, r * .5],
			[t * .45, r],
			[t * .38, r * .85],
			[t * .34, r * .4],
			[0, r * .4]
		], void 0, 26, [1, n / t]), e(0, 0, r * .41, [[t * .33, 0], [0, .03]], Z(i, 1.35), 20, [1, n / t]);
	},
	cattree: ({ b: e, cyl: t, l: n, w: r, d: i, h: a, c: o }) => {
		e(0, 0, 0, r, i, .05, void 0, "carpet"), t(-r * .25, -i * .15, .05, .045, a - .15, "#d8c7a4", 12), t(r * .25, i * .12, .05, .045, a * .45, "#d8c7a4", 12), e(r * .2, i * .08, a * .48, r * .6, i * .7, .04, void 0, "carpet"), e(r * .2, i * .08, a * .51, r * .5, i * .6, .24, Z(o, .86), "carpet", .03), n(-r * .2, -i * .1, a - .1, [
			[.14, 0],
			[.2, .05],
			[.2, .1],
			[.15, .05],
			[0, .04]
		], void 0, 18, [1, 1], "carpet");
	},
	conifer: ({ l: e, leaves: t, w: n, h: r, c: i }) => {
		e(0, 0, 0, [[.08, 0], [.05, r * .3]], "#6b5138", 8);
		for (let e = 0; e < 11; e++) {
			let a = e / 11, o = n * .52 * (1 - a) + .05;
			t(0, 0, r * (.1 + a * .85), [
				o,
				o,
				r * .055
			], Math.round(110 * (1 - a) + 14), .12, i);
		}
	},
	shrub: ({ leaves: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, r * .5, [
			t * .52,
			n * .52,
			r * .5
		], 260, .09, i), e(0, 0, r * .4, [
			t * .3,
			n * .3,
			r * .35
		], 90, .12, Z(i, .6));
	},
	flowerbed: ({ b: e, leaves: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, 0, n, r, .07, "#5a4434", "carpet", .02);
		let o = Math.max(3, Math.round(n * r * 9));
		for (let e = 0; e < o; e++) {
			let o = (e * .618 % 1 - .5) * (n - .2), s = ((e * .382 + .2) % 1 - .5) * (r - .2);
			t(o, s, i * .4, [
				.12,
				.12,
				i * .3
			], 16, .06, "#557a45"), t(o, s, i * .85, [
				.1,
				.1,
				.05
			], 12, .045, [
				a,
				"#e2b34a",
				"#e8e4ea",
				"#8a6ab0"
			][e % 4]);
		}
	},
	planter: ({ b: e, leaves: t, w: n, d: r, h: i, c: a }) => {
		let o = i * .6;
		e(0, 0, 0, n, r, o - .03, void 0, void 0, .01), e(0, 0, o - .03, n - .05, r - .05, .02, "#5a4434", "carpet");
		for (let t of [-1, 1]) e(0, t * (r / 2 - .012), o - .03, n, .024, .03, a);
		for (let t of [-1, 1]) e(t * (n / 2 - .012), 0, o - .03, .024, r, .03, a);
		let s = Math.max(2, Math.round(n / .32));
		for (let e = 0; e < s; e++) t((e + .5) / s * n - n / 2, 0, o + (i - o) * .5, [
			n / s * .55,
			r * .45,
			(i - o) * .6
		], 60, .07, e % 2 ? "#557a45" : "#7a8f4a");
	},
	gardenset: (e) => {
		let { b: t, legs: n, w: r, d: i } = e, a = r * .8, o = i * .42;
		for (let e = 0; e < 6; e++) t(0, (e - 2.5) * o / 6, .7, a, o / 6 - .008, .035, void 0, "grain", .004);
		n(a / 2 - .08, o / 2 - .08, .7, .05, Q);
		for (let e of [-a * .26, a * .26]) for (let n of [-1, 1]) {
			let r = n * (o / 2 + .24);
			for (let n of [-1, 1]) for (let i of [-1, 1]) t(e + n * .2, r + i * .19, 0, .03, .03, .43, Q, void 0, .006);
			t(e, r, .42, .46, .44, .045, void 0, "grain"), t(e, r + n * .21, .47, .46, .035, .4, void 0, "grain");
		}
	},
	loungeset: (e) => {
		let { b: t, w: n, d: r, h: i, c: a } = e, o = .75;
		t(0, -r / 2 + o / 2, .05, n, o, .24, a, "grain", .02), t(-n / 2 + o / 2, o / 2, .05, o, r - o, .24, a, "grain", .02), t(.03, -r / 2 + o / 2 + .05, .29, n - .1, .63, .13, "#d9d4c8", void 0, .05), t(-n / 2 + o / 2 + .05, o / 2, .29, .63, r - o - .02, .13, "#d9d4c8", void 0, .05), t(0, -r / 2 + .06, .29, n, .12, i - .29, "#cfc9bb", void 0, .05), t(-n / 2 + .06, .06, .29, .12, r - .12, i - .29, "#cfc9bb", void 0, .05), t(n * .18, r * .24, 0, .75, .6, .3, a, "grain", .02);
	},
	parasol: ({ l: e, cyl: t, w: n, h: r, c: i }) => {
		e(0, 0, 0, [
			[.3, 0],
			[.28, .07],
			[.03, .09]
		], Q, 18), t(0, 0, .08, .022, r - .12, "#8f7a62", 8), e(0, 0, r - .5, [
			[n * .5, 0],
			[n * .26, .28],
			[.02, .46]
		], i, 8), e(0, 0, r - .51, [
			[.02, .45],
			[n * .26, .27],
			[n * .5, 0]
		], Z(i, .9), 8);
	},
	lounger: ({ b: e, m: t, p: n, w: r, d: i, h: a, c: o }) => {
		e(0, i * .12, .26, r, i * .74, .06, "#8f7a62", "grain"), e(0, i * .12, .32, r - .06, i * .72, .07, o, void 0, .03);
		for (let t of [-1, 1]) for (let n of [-.2, .42]) e(t * (r / 2 - .05), n * i, 0, .05, .05, .26, "#8f7a62");
		let s = -i * .25;
		t.quad([
			-r / 2 + .03,
			s,
			.38
		], [
			r / 2 - .03,
			s,
			.38
		], [
			-r / 2 + .03,
			-i / 2,
			a
		], [
			r / 2 - .03,
			-i / 2,
			a
		], [
			0,
			a - .38,
			i * .25
		], n(o), .3), t.quad([
			-r / 2 + .03,
			s - .03,
			.3
		], [
			r / 2 - .03,
			s - .03,
			.3
		], [
			-r / 2 + .03,
			-i / 2 - .05,
			a - .03
		], [
			r / 2 - .03,
			-i / 2 - .05,
			a - .03
		], [
			0,
			-(a - .38),
			-i * .25
		], n("#8f7a62"), .3);
	},
	gardenbench: ({ b: e, w: t, d: n, h: r }) => {
		for (let r = 0; r < 4; r++) e(0, -n * .2 + r * n * .19, .42, t, n * .17, .03, void 0, "grain", .004);
		for (let i = 0; i < 3; i++) e(0, -n / 2 + .04, .52 + i * (r - .55) / 3, t, .03, (r - .55) / 3 - .03, void 0, "grain", .004);
		for (let i of [-1, 1]) e(i * (t / 2 - .08), -n / 2 + .05, 0, .055, .055, r, Q), e(i * (t / 2 - .08), n * .38, 0, .055, .055, .62, Q), e(i * (t / 2 - .08), -n * .04, .62, .06, n * .9, .035, Q);
	},
	bbq: ({ b: e, l: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, .1, n * .55, r * .85, i * .55, "#3a3c40");
		for (let t of [-1, 1]) e(t * n * .4, 0, i * .62, n * .22, r * .8, .03, $);
		t(0, 0, i * .62, [
			[n * .28, 0],
			[n * .29, i * .14],
			[n * .24, i * .28],
			[0, i * .34]
		], a, 22, [1, r / n * 1.6]), e(0, r * .46, i * .8, n * .4, .025, .025, $);
	},
	firepit: ({ l: e, b: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, 0, [
			[n * .18, 0],
			[n * .2, i * .3],
			[n * .5, i],
			[n * .46, i],
			[n * .2, i * .45],
			[0, i * .42]
		], a, 26, [1, r / n]);
		for (let e = 0; e < 3; e++) {
			let r = e * 1.05;
			t(Math.cos(r) * .04, Math.sin(r) * .04, i * .6 + e * .05, e === 1 ? .1 : n * .5, e === 1 ? n * .5 : .1, .09, "#5a4030", "grain", .03);
		}
	},
	pool: ({ b: e, w: t, d: n, h: r, c: i }) => {
		let a = .28;
		for (let i of [-1, 1]) e(0, i * (n / 2 - a / 2), 0, t, a, r, "#d5d1c8", "concrete", .015);
		for (let i of [-1, 1]) e(i * (t / 2 - a / 2), 0, 0, a, n - a * 2, r, "#d5d1c8", "concrete", .015);
		e(0, 0, 0, t - a * 2, n - a * 2, r * .55, i, "marble", .004);
		for (let n of [-1, 1]) e(t / 2 - a - .05, n * .22, r * .5, .035, .035, .75, $);
	},
	hottub: ({ slab: e, round: t, l: n, b: r, w: i, d: a, h: o, c: s }) => {
		let c = a / i;
		n(0, 0, 0, [
			[i * .5, 0],
			[i * .5, o * .5],
			[i * .5, o],
			[i * .42, o],
			[i * .4, o - .12]
		], s, 32, [1, c], "grain"), n(0, 0, o - .13, [
			[i * .41, 0],
			[i * .2, .012],
			[0, .004]
		], "#6fc0d4", 32, [1, c], "marble");
	},
	pond: ({ slab: e, round: t, b: n, leaves: r, w: i, d: a, h: o, c: s }) => {
		e(t(i * .46, a * .46), 0, o * .5, s, "marble");
		for (let e = 0; e < 22; e++) {
			let t = e / 22 * Math.PI * 2, r = .16 + e * 7 % 5 * .03;
			n(Math.cos(t) * i * .47, Math.sin(t) * a * .47, 0, r, r * .8, o + e % 3 * .03, e % 2 ? "#8d8a84" : "#a5a29b", "concrete", .04);
		}
		r(-i * .35, -a * .3, .25, [
			.14,
			.14,
			.25
		], 40, .08, "#557a45"), r(i * .12, a * .08, o * .6, [
			.22,
			.18,
			.01
		], 18, .09, "#5f8a50");
	},
	trampoline: ({ l: e, cyl: t, w: n, d: r, h: i, c: a }) => {
		let o = r / n;
		e(0, 0, i - .06, [
			[n * .5, 0],
			[n * .5, .05],
			[n * .41, .06]
		], "#3f7fb5", 32, [1, o]), e(0, 0, i - .02, [
			[n * .41, .01],
			[n * .2, .01],
			[0, .01]
		], a, 32, [1, o]), e(0, 0, i - .07, [[0, 0], [n * .5, 0]], a, 32, [1, o]);
		for (let e = 0; e < 8; e++) {
			let a = e / 8 * Math.PI * 2;
			t(Math.cos(a) * n * .48, Math.sin(a) * r * .48, 0, .02, i - .05, $, 8);
		}
	},
	swing: ({ b: e, m: t, p: n, w: r, d: i, h: a }) => {
		e(0, 0, a - .09, r, .09, .09, void 0, "grain");
		for (let e of [-1, 1]) for (let o of [-1, 1]) for (let [s, c] of [[0, 1], [.08, -1]]) t.quad([
			e * (r / 2 - .05) - .04,
			o * i / 2 - o * s,
			0
		], [
			e * (r / 2 - .05) + .04,
			o * i / 2 - o * s,
			0
		], [
			e * (r / 2 - .05) - .04,
			-o * s + o * .04,
			a - .04
		], [
			e * (r / 2 - .05) + .04,
			-o * s + o * .04,
			a - .04
		], [
			0,
			o * c * a,
			c * i / 2
		], n(void 0, "grain"), .7);
		for (let t of [-r * .2, r * .2]) {
			e(t, 0, .45, .44, .18, .03, t < 0 ? "#b5483f" : "#3f7fb5");
			for (let n of [-1, 1]) e(t + n * .19, 0, .47, .012, .012, a - .55, "#d8c7a4", void 0, .004);
		}
	},
	sandbox: ({ b: e, l: t, w: n, d: r, h: i, c: a }) => {
		e(0, 0, 0, n - .1, r - .1, i * .6, a, "carpet", .01);
		for (let t of [-1, 1]) e(0, t * (r / 2 - .06), 0, n, .12, i, "#a87f56", "grain");
		for (let t of [-1, 1]) e(t * (n / 2 - .06), 0, 0, .12, r - .24, i, "#a87f56", "grain");
		t(n * .15, r * .1, i * .6, [
			[.07, 0],
			[.09, .15],
			[.08, .15],
			[0, .1]
		], "#b5483f", 12);
	},
	shed: ({ b: e, m: t, p: n, glass: r, w: i, d: a, h: o, c: s }) => {
		let c = o * .76, l = .15, u = n(s, "boards");
		e(0, 0, 0, i, a, c, s, "boards", .006);
		for (let e of [-1, 1]) t.quad([
			-i / 2,
			e * a / 2,
			c
		], [
			i / 2,
			e * a / 2,
			c
		], [
			0,
			e * a / 2,
			o - .05
		], [
			0,
			e * a / 2,
			o - .05
		], [
			0,
			e,
			0
		], u, .4), t.quad([
			e * (i / 2 + l),
			-a / 2 - l,
			c - .05
		], [
			e * (i / 2 + l),
			a / 2 + l,
			c - .05
		], [
			0,
			-a / 2 - l,
			o
		], [
			0,
			a / 2 + l,
			o
		], [
			e * (o - c),
			0,
			i / 2
		], n("#4b4e55", "roof"), .5), t.quad([
			e * (i / 2 + l),
			-a / 2 - l,
			c - .09
		], [
			e * (i / 2 + l),
			a / 2 + l,
			c - .09
		], [
			0,
			-a / 2 - l,
			o - .04
		], [
			0,
			a / 2 + l,
			o - .04
		], [
			-e * (o - c),
			0,
			-i / 2
		], n("#d9d5cc"), .8);
		e(-i * .2, a / 2 + .01, 0, .85, .03, c - .12, Z(s, .75), "boards", .005), e(i * .25, a / 2 + .01, c * .45, i * .26, .03, c * .34, "#e8e5de"), e(i * .25, a / 2 + .022, c * .48, i * .26 - .08, .02, c * .28, "#53646c");
	},
	greenhouse: ({ b: e, m: t, p: n, glass: r, w: i, d: a, h: o }) => {
		let s = o * .7;
		for (let c of [-1, 1]) {
			r(c * (i / 2 - .01), 0, .1, .01, a, s - .1), r(0, c * (a / 2 - .01), .1, i, .01, s - .1), t.quad([
				c * i / 2,
				-a / 2,
				s
			], [
				c * i / 2,
				a / 2,
				s
			], [
				0,
				-a / 2,
				o
			], [
				0,
				a / 2,
				o
			], [
				c * (o - s),
				0,
				i / 2
			], n("#cfe2ea", "glass"), .8);
			for (let t = 0; t <= 4; t++) e(c * (i / 2 - .02), (t / 4 - .5) * (a - .04), 0, .035, .035, s, void 0, void 0, .005);
			e(0, c * (a / 2 - .02), s - .03, i, .035, .035), e(c * (i / 2 - .02), 0, s - .03, .035, a, .035), e(0, c * (a / 2 - .02), 0, i, .05, .1), e(c * (i / 2 - .02), 0, 0, .05, a, .1), e(0, c * (a / 2 - .02), s, .03, .03, o - s);
		}
		e(0, 0, o - .03, .05, a, .04), e(-i * .28, 0, .02, .5, a - .3, .22, "#5a4434", "carpet"), t.leaves(-i * .28, 0, .45, [
			.24,
			a * .36,
			.22
		], 120, .09, n("#557a45"));
	},
	pergola: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [-1, 1]) for (let a of [-1, 1]) e(i * (t / 2 - .07), a * (n / 2 - .07), 0, .13, .13, r - .16, void 0, void 0, .008);
		for (let i of [-1, 1]) e(0, i * (n / 2 - .07), r - .16, t, .12, .16);
		for (let i of [-1, 1]) e(i * (t / 2 - .07), 0, r - .16, .12, n, .16);
		let i = Math.round(t / .42);
		for (let a = 1; a < i; a++) e(a / i * t - t / 2, 0, r - .13, .05, n - .1, .1);
	},
	glassroof: (e) => _f(e, 0),
	glassveranda: (e) => _f(e, Math.max(2, Math.round(e.w / 3.2) + 1)),
	fence: ({ b: e, w: t, d: n, h: r, c: i }) => {
		let a = Math.max(1, Math.round(t / 1.8));
		for (let n = 0; n <= a; n++) e(n / a * (t - .08) - t / 2 + .04, 0, 0, .08, .08, r, Z(i, .8), "grain");
		e(0, 0, .05, t - .06, n * .4, r - .1, void 0, "boards", .004);
	},
	lowfence: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [.2, r - .25]) e(0, -n * .2, i, t, .025, .07);
		let i = Math.round(t / .13);
		for (let a = 0; a < i; a++) e((a + .5) / i * t - t / 2, n * .15, .04, .075, .02, r - .04 - a % 2 * .03, void 0, void 0, .006);
	},
	gate: ({ b: e, w: t, d: n, h: r, c: i }) => {
		for (let n of [-1, 1]) e(n * (t / 2 - .05), 0, 0, .1, .1, r + .05, Z(i, .75), "grain");
		e(0, 0, .06, t - .22, n * .5, r - .1, void 0, "boards", .005), e(t * .33, n * .45, r * .52, .03, .03, .14, $);
	},
	bins: ({ b: e, m: t, p: n, w: r, d: i, h: a }) => {
		let o = Math.max(1, Math.round(r / .6));
		for (let s = 0; s < o; s++) {
			let c = (s + .5) / o * r - r / 2, l = r / o - .05;
			e(c, .02, .06, l, i - .1, a - .14, void 0, void 0, .03), e(c, 0, a - .09, l + .03, i, .07, [
				"#4f7a4a",
				"#d08a3c",
				"#3f6f9f",
				"#4a4d52"
			][s % 4], void 0, .025);
			for (let e of [-1, 1]) t.wheel(c + e * (l / 2 - .02), -i / 2 + .1, .1, .1, .04, n("#1a1a1c"), n(Q));
		}
	},
	mower: ({ b: e, m: t, p: n, w: r, d: i, h: a, c: o }) => {
		e(0, 0, .06, r, i, a - .1, void 0, void 0, .07), e(0, -i * .05, a - .09, r * .6, i * .55, .08, Z(o, 1.7), void 0, .035);
		for (let e of [-1, 1]) t.wheel(e * (r / 2 - .02), -i * .28, .11, .11, .06, n("#1a1a1c"), n("#d08a3c"));
		e(0, -i * .1, a - .012, .1, .05, .012, "#b5303a");
	},
	rainbarrel: ({ l: e, b: t, w: n, h: r }) => {
		e(0, 0, 0, [
			[n * .4, 0],
			[n * .5, r * .45],
			[n * .43, r * .96],
			[n * .43, r],
			[0, r]
		], void 0, 24), t(0, n * .47, r * .15, .03, .09, .03, $), t(0, -n * .3, r, .07, .07, 1.2, "#8d9194");
	},
	van: ({ b: e, m: t, p: n, w: r, d: i, h: a }) => {
		for (let e of [-1, 1]) for (let a of [-.3, .32]) t.wheel(e * (r / 2 - .1), a * i, .36, .36, .22, n("#1a1a1c"), n($));
		e(0, -i * .09, .32, r, i * .8, a - .32, void 0, void 0, .12), e(0, i * .4, .32, r * .98, i * .2, a * .36, void 0, void 0, .12), e(0, i * .32, a * .46, r * .9, i * .08, a * .36, "#22262b", void 0, .05);
		for (let t of [-1, 1]) e(t * (r / 2 - .005), i * .22, a * .55, .02, i * .14, a * .27, "#22262b"), e(t * r * .36, i / 2 - .01, .62, .32, .04, .14, "#f4f2e8", void 0, .02), e(t * r * .42, -i * .49, .7, .12, .04, .35, "#a02a24", void 0, .02);
	},
	bicycle: ({ m: e, p: t, b: n, hoop: r, w: i, d: a, h: o, c: s }) => {
		let c = .33;
		for (let e of [-1, 1]) r(e * (a / 2 - c), c, c);
		let l = (n, r, i, a, o = .032) => {
			let c = Math.hypot(i - n, a - r), l = -(a - r) / c * o / 2, u = (i - n) / c * o / 2;
			for (let c of [-1, 1]) e.quad([
				c * o / 2,
				n + l,
				r + u
			], [
				c * o / 2,
				n - l,
				r - u
			], [
				c * o / 2,
				i + l,
				a + u
			], [
				c * o / 2,
				i - l,
				a - u
			], [
				c,
				0,
				0
			], t(s), 1), e.quad([
				-o / 2,
				n + c * l,
				r + c * u
			], [
				o / 2,
				n + c * l,
				r + c * u
			], [
				-o / 2,
				i + c * l,
				a + c * u
			], [
				o / 2,
				i + c * l,
				a + c * u
			], [
				0,
				c * l,
				c * u
			], t(s), 1);
		}, u = -a / 2 + c, d = a / 2 - c;
		l(u, c, -.04, .3), l(-.04, .3, -.2, .82), l(-.04, .3, d - .16, .78), l(-.17, .72, d - .17, .82), l(u, c, -.18, .76), l(d, c, d - .2, o - .08), n(0, -.22, .84, .14, .26, .06, "#17181a", void 0, .025), n(0, d - .22, o - .06, i, .03, .03, "#17181a");
	},
	motorbike: ({ b: e, hoop: t, w: n, d: r, h: i, c: a }) => {
		let o = .3;
		for (let e of [-1, 1]) t(e * (r / 2 - o), o, o, .03), t(e * (r / 2 - o), o, o, -.03);
		e(0, -.05, .28, .3, .7, .32, "#35373b", void 0, .05), e(0, .12, .58, .32, .5, .24, a, void 0, .09), e(0, -.36, .66, .28, .6, .12, "#17181a", void 0, .05), e(0, r / 2 - .46, .35, .16, .09, i - .42, $), e(0, r / 2 - .5, i - .1, n, .05, .05, "#17181a"), e(0, r / 2 - .38, i - .3, .2, .12, .18, "#f4f2e8", void 0, .05);
	},
	workbench: ({ b: e, legs: t, w: n, d: r, h: i }) => {
		e(0, 0, i - .06, n, r, .06, void 0, "grain"), t(n / 2 - .05, r / 2 - .05, i - .06, .08, "#7d5f42"), e(0, 0, .18, n - .1, r - .08, .03, "#7d5f42", "grain"), e(-n * .28, 0, .21, .5, .36, .26, "#b5483f"), e(0, -r / 2 + .015, i, n, .03, .75, "#c9b28c", "grain");
		for (let t = 0; t < 6; t++) e((t - 2.5) * n * .14, -r / 2 + .04, i + .25, .03, .02, .22 + t % 3 * .08, t % 2 ? "#b5483f" : $);
		e(n * .36, r * .3, i, .16, .2, .12, "#3f6f9f");
	},
	rackshelves: ({ b: e, w: t, d: n, h: r }) => {
		for (let i of [-1, 1]) for (let a of [-1, 1]) e(i * (t / 2 - .02), a * (n / 2 - .02), 0, .04, .04, r, void 0, void 0, .005);
		let i = Math.max(2, Math.round(r / .45));
		for (let a = 0; a <= i; a++) {
			let o = .06 + a / i * (r - .1);
			if (e(0, 0, o, t, n, .03, void 0, void 0, .004), a < i) for (let s = 0; s < 3; s++) (a + s) % 4 && e((s - 1) * t * .31, 0, o + .03, t * .27, n * .75, r / i * (.4 + (a + s * 2) % 3 * .14), [
				"#c49a6c",
				"#3f6f9f",
				"#d5d7d8",
				"#8a5a4a"
			][(a * 2 + s) % 4], void 0, .012);
		}
	},
	freezer: ({ b: e, w: t, d: n, h: r, c: i }) => {
		e(0, 0, 0, t, n, r - .08, void 0, void 0, .02), e(0, 0, r - .075, t + .01, n + .01, .075, Z(i, 1.03), void 0, .025), e(0, n / 2 + .01, r - .05, .22, .03, .03, $);
	}
}, yf = (e, t, n, r) => {
	let i = vf[t.kind];
	return i ? (i(pf(e, t, n, r)), !0) : !1;
};
Object.keys(vf);
// src/furniture.ts
function bf(e, t, n, r, i) {
	let { w: a, d: o, h: s, color: c } = t, l = (e, t) => ({
		color: e,
		mat: t,
		room: n,
		item: r
	}), u = l(c), d = l(c, "grain"), f = l("#2a2b2e"), p = l("#9a9da1"), m = l("#f2f1ee"), h = (t, n, r, i = .05, a = f) => {
		for (let o of [-1, 1]) for (let s of [-1, 1]) e.box(o * t, s * n, 0, i, i, r, a, .008, .5);
	};
	e.at(t.x, t.y, i, t.angle, () => {
		switch (t.kind) {
			case "sofa":
			case "armchair": {
				let n = Math.min(.2, a * .18), r = .24, i = Math.min(.42, s * .55), d = a - n * 2, f = Math.max(1, Math.round(d / .75));
				for (let t of [-1, 1]) for (let n of [-1, 1]) e.box(t * (a / 2 - .09), n * (o / 2 - .09), 0, .05, .05, .1, l("#5a4030"), .01, .5);
				e.box(0, 0, .1, a, o, i - .24, l(Z(c, .92)), .05);
				for (let t of [-1, 1]) e.box(t * (a / 2 - n / 2), 0, .1, n, o, i + .08, u, .07);
				e.box(0, -o / 2 + r / 2, .1, a, r, s - .1, u, .08);
				for (let t = 0; t < f; t++) {
					let n = (t + .5) / f * d - d / 2, a = d / f - .015;
					e.box(n, r / 2, i - .15, a, o - r - .01, .17, l(Z(c, 1.07)), .06), e.box(n, -o / 2 + r + .08, i, a, .18, s - i - .02, l(Z(c, 1.04)), .08);
				}
				t.kind === "sofa" && (e.box(-a / 2 + n + .22, -o / 2 + r + .24, i + .03, .4, .13, .36, l("#c0743f"), .06), e.box(a / 2 - n - .22, -o / 2 + r + .24, i + .03, .4, .13, .36, l("#d8cdbb"), .06));
				break;
			}
			case "table":
			case "desk":
			case "coffee":
				e.box(0, 0, s - .045, a, o, .045, d, .012, .12), h(a / 2 - .07, o / 2 - .07, s - .045, .055), t.kind === "table" && (e.lathe(.12, .05, s, [
					[0, .002],
					[.15, .008],
					[.17, .03],
					[.15, .022],
					[0, .014]
				], m), e.lathe(-.22, -.06, s, [
					[.045, 0],
					[.06, .1],
					[.035, .2],
					[.045, .22]
				], l("#7e9a8c")), e.leaves(-.22, -.06, s + .3, [
					.11,
					.11,
					.13
				], 26, .05, l("#5b8653"))), t.kind === "coffee" && e.box(-.15, 0, s, .3, .21, .03, l("#e6ddcf"), .004, .5), t.kind === "desk" && (e.box(0, -o / 2 + .16, s, .2, .14, .015, f, .004, .5), e.box(0, -o / 2 + .16, s, .03, .03, .14, f, .004, .5), e.box(0, -o / 2 + .17, s + .12, .58, .025, .34, f, .008), e.box(0, .08, s, .42, .13, .015, l("#d8d8d6"), .004, .5));
				break;
			case "oval": {
				let t = Array.from({ length: 40 }, (e, t) => {
					let n = t / 40 * Math.PI * 2;
					return [Math.cos(n) * a / 2, Math.sin(n) * o / 2];
				}), n = s - .045, r = (e) => Ro.triangulateShape(e.map(([e, t]) => new W(e, t)), []);
				e.polygon(t, s, !0, d, r), e.polygon(t, n, !1, d, r), t.forEach(([r, i], c) => {
					let [l, u] = t[(c + 1) % 40];
					e.quad([
						r,
						i,
						n
					], [
						l,
						u,
						n
					], [
						r,
						i,
						s
					], [
						l,
						u,
						s
					], [
						(r + l) / (a * a),
						(i + u) / (o * o),
						0
					], d, .2);
				});
				for (let t of [-1, 1]) e.box(t * a * .18, 0, 0, .09, .09, n, f, .02, .4);
				e.box(0, 0, 0, a * .55, .09, .04, f, .01, .4), e.box(0, 0, 0, .09, o * .6, .04, f, .01, .4);
				break;
			}
			case "aquarium":
				e.box(0, 0, 0, a, o, .05, f, .008), e.box(0, 0, .05, a - .04, o - .04, .05, l("#b8a684"), .01), e.box(0, 0, s - .06, a, o, .06, f, .008);
				for (let t of [-1, 1]) for (let n of [-1, 1]) e.box(t * (a / 2 - .01), n * (o / 2 - .01), .05, .02, .02, s - .1, f, .003, .5);
				for (let [t, n, r] of [
					[
						-.25,
						-.1,
						.35
					],
					[
						.18,
						.08,
						.28
					],
					[
						.02,
						-.12,
						.45
					]
				]) e.leaves(t * a, n * o, r * s, [
					a * .2,
					o * .25,
					s * .22
				], 70, .05, u);
				break;
			case "highchair":
				h(a / 2 - .03, o / 2 - .03, .55, .035, u), e.box(0, 0, .55, a - .04, o - .15, .045, u, .015), e.box(0, o / 2 - .08, .25, a - .08, .16, .03, u, .01);
				for (let t of [-1, 1]) e.box(t * (a / 2 - .04), -o / 2 + .07, .55, .035, .035, s - .55, u, .01);
				e.box(0, -o / 2 + .07, s - .1, a - .06, .03, .1, u, .012), e.box(0, o / 2 - .09, .72, a - .04, .03, .035, u, .012);
				break;
			case "chair":
				h(a / 2 - .05, o / 2 - .05, .42, .032), e.box(0, .01, .42, a, o - .02, .07, u, .03), e.box(0, -o / 2 + .035, .5, a, .055, s - .5, u, .026);
				break;
			case "bed": {
				e.box(0, 0, .08, a, o, .2, l("#8b6a4c", "grain"), .02), e.box(0, -o / 2 + .04, 0, a + .06, .08, s + .45, l("#8b6a4c", "grain"), .02), e.box(0, .04, .28, a - .05, o - .1, s - .3, m, .06), e.box(0, o * .16, s - .07, a + .03, o * .66, .1, u, .045);
				let t = a > 1.2 ? 2 : 1;
				for (let n = 0; n < t; n++) e.box((n + .5) / t * a - a / 2, -o / 2 + .33, s - .02, a / t - .14, .4, .13, l("#f6f4f0"), .06);
				break;
			}
			case "cabinet":
			case "fridge":
			case "upper": {
				e.box(0, 0, t.kind === "upper" ? 0 : .04, a, o, s - (t.kind === "upper" ? 0 : .04), u, .01);
				let n = t.kind === "fridge" ? 1 : Math.max(1, Math.round(a / .55));
				for (let t = 0; t < n; t++) {
					let r = (t + .5) / n * a - a / 2;
					e.box(r, o / 2 + .008, .07, a / n - .012, .018, s - .1, l(Z(c, 1.04)), .006, .4), e.box(r + (t % 2 ? -1 : 1) * (a / n / 2 - .06), o / 2 + .03, s * .42, .015, .02, Math.min(.3, s * .3), f, .005, .5);
				}
				t.kind === "fridge" && e.box(0, o / 2 + .012, s * .36, a, .012, .008, f, .002, .5);
				break;
			}
			case "sideboard": {
				e.box(0, 0, .12, a, o, s - .12, d, .012), h(a / 2 - .1, o / 2 - .07, .12, .035);
				let t = Math.max(2, Math.round(a / .6));
				for (let n = 1; n < t; n++) e.box(n / t * a - a / 2, o / 2, .15, .006, .006, s - .2, f, .002, .5);
				break;
			}
			case "kitchen":
			case "island": {
				let n = t.kind === "island", r = Math.max(1, Math.round(a / .6));
				e.box(0, 0, 0, a - .03, o - .08, .1, f, .004, .5), e.box(0, 0, .1, a, o - .03, s - .14, l(c, n ? "grain" : void 0), .008);
				for (let t = 0; t < r; t++) {
					let i = (t + .5) / r * a - a / 2;
					e.box(i, o / 2 - .008, .12, a / r - .012, .018, s - .18, l(Z(c, 1.05), n ? "grain" : void 0), .005, .4), e.box(i, o / 2 + .012, s - .12, a / r * .5, .016, .014, p, .005, .5);
				}
				e.box(0, 0, s - .04, a + .03, o + .03, .04, l("#efeeeb", "marble"), .006, .12), a > 1.5 && (e.box(a * .24, 0, s, .58, .5 * Math.min(1, o / .6), .006, l("#17181a"), .003, .3), n || (e.box(-a * .24, .02, s, .5, .38, .004, l("#b9bcbf"), .002, .3), e.box(-a * .24, .02, s + .002, .42, .3, .004, l("#6d7073"), .002, .3), e.lathe(-a * .24, -.22, s, [
					[.018, 0],
					[.018, .28],
					[0, .29]
				], p, 8), e.box(-a * .24, -.14, s + .27, .025, .18, .025, p, .01, .5)));
				break;
			}
			case "tv":
				e.box(0, 0, 0, a, Math.min(o, .05), s, l("#101114"), .008);
				break;
			case "picture":
				e.box(0, 0, 0, a, Math.min(o, .035), s, f, .004), e.box(0, .012, .03, a - .06, .02, s - .06, l("#f1eee6"), .002), e.box(0, .018, .1, a - .2, .02, s - .2, u, .002), e.box(a * .08, .02, .1, a * .3, .02, s * .35, l(Z(c, .65)), .002);
				break;
			case "toilet":
				e.box(0, -o / 2 + .09, 0, a * .95, .18, s + .36, m, .03), e.lathe(0, .08, 0, [
					[a * .28, 0],
					[a * .32, .12],
					[a * .47, s - .05],
					[a * .48, s],
					[a * .36, s],
					[a * .2, s - .16],
					[0, s - .18]
				], u, 18, [1, 1.25]);
				break;
			case "sink":
				e.box(0, 0, .3, a, o, s - .42, l("#a98560", "grain"), .01), e.box(0, 0, s - .12, a + .02, o + .02, .12, u, .03), e.lathe(0, .03, s, [
					[a * .32, .003],
					[a * .2, .002],
					[0, .001]
				], l("#cfd3d4"), 18, [1, .62]), e.lathe(0, -o / 2 + .07, s, [
					[.018, 0],
					[.018, .16],
					[0, .17]
				], p, 8), e.box(0, -o / 2 + .12, s + .14, .024, .12, .02, p, .008, .5);
				break;
			case "bath":
				e.box(0, -o / 2 + .035, 0, a, .07, s, u, .03), e.box(0, o / 2 - .035, 0, a, .07, s, u, .03);
				for (let t of [-1, 1]) e.box(t * (a / 2 - .05), 0, 0, .1, o, s, u, .03);
				e.box(0, 0, 0, a - .1, o - .08, .16, l("#e6eaea"), .03);
				break;
			case "shower":
				e.box(0, 0, 0, a, o, .05, m, .02);
				{
					let t = {
						...u,
						color: "#cfe2ea",
						mat: "glass"
					};
					e.box(0, o / 2 - .01, .05, a, .012, s - .05, t, .003, .6), e.box(a / 2 - .01, 0, .05, .012, o, s - .05, t, .003, .6), e.box(0, o / 2 - .01, s - .01, a, .03, .03, p, .005, .5), e.box(a / 2 - .01, 0, s - .01, .03, o, .03, p, .005, .5), e.box(a / 2 - .01, o / 2 - .01, .05, .03, .03, s - .05, p, .005, .5);
				}
				e.lathe(0, 0, .05, [[.05, .002], [0, .003]], p), e.box(-a / 2 + .03, -o / 2 + .06, .9, .03, .03, s - .9, p, .01, .4), e.lathe(-a / 2 + .2, -o / 2 + .2, s - .06, [
					[0, 0],
					[.12, 0],
					[.12, .015],
					[0, .03]
				], p);
				break;
			case "washer":
				e.box(0, 0, 0, a, o, s, u, .02), e.at_front(0, o / 2, s * .45, .19, l("#c3c7ca")), e.at_front(0, o / 2 + .012, s * .45, .14, l("#25282c")), e.box(0, o / 2, s - .13, a - .06, .012, .08, l("#d5d7d8"), .004, .5);
				break;
			case "stairs": {
				let t = Math.max(4, Math.round(s / .19));
				for (let n = 0; n < t; n++) {
					let r = o / 2 - (n + .5) / t * o;
					e.box(0, r, n / t * s, a, o / t + .02, s / t, d, .012);
				}
				e.box(-a / 2 + .02, 0, 0, .04, o, .02, f, .005, .5);
				break;
			}
			case "rug":
				e.box(0, 0, 0, a, o, .014, l(c, "carpet"), .006, .12);
				break;
			case "plant":
				e.lathe(0, 0, 0, [
					[a * .26, 0],
					[a * .36, s * .3],
					[a * .32, s * .3],
					[0, s * .27]
				], l("#d9d4ca")), e.lathe(0, 0, s * .27, [[.018, 0], [.012, s * .4]], l("#6b5138"), 6), e.leaves(0, 0, s * .68, [
					a * .62,
					a * .62,
					s * .34
				], 130, .12, u);
				break;
			case "tree":
				e.lathe(0, 0, 0, [[.11, 0], [.07, s * .55]], l("#6b5138"), 8), e.leaves(0, 0, s * .64, [
					a / 2,
					o / 2,
					s * .36
				], 520, .13, u);
				break;
			case "hedge":
				e.box(0, 0, 0, a - .1, o - .1, s - .06, l(Z(c, .6)), .08), e.hedge(a, o, s, u);
				break;
			case "car":
				for (let t of [-1, 1]) for (let n of [-.31, .3]) e.wheel(t * (a / 2 - .09), n * o, .32, .32, .2, l("#1a1a1c"), p);
				e.box(0, 0, .26, a, o, s * .38, u, .14), e.box(0, o * .03, s * .55, a * .86, o * .52, s * .42, l("#22262b"), .2), e.box(0, o * .03, s * .93, a * .78, o * .4, s * .06, u, .04);
				for (let t of [-1, 1]) e.box(t * a * .34, o / 2 - .01, .52, .3, .04, .1, l("#f4f2e8"), .02, .5), e.box(t * a * .36, -o / 2 + .01, .55, .24, .04, .1, l("#a02a24"), .02, .5);
				break;
			case "device": break;
			default: yf(e, t, n, r) || e.box(0, 0, 0, a, o, s, u, .02);
		}
	}, t.flip);
}
function xf(e, t, r) {
	let i = e.angle * Math.PI / 180, a = Math.cos(i), o = Math.sin(i), { w: s, d: c, h: l } = e, u = (n, i, s, c, l, u) => (n *= e.flip ? -1 : 1, {
		x: e.x + n * a - i * o,
		y: e.y + n * o + i * a,
		cos: a,
		sin: o,
		w: s / 2,
		d: c / 2,
		low: r + l,
		high: r + u,
		item: t
	}), d = (e, t, n, r) => u(0, e, s, t, n, r);
	switch (e.kind) {
		case "table":
		case "oval":
		case "roundtable":
		case "desk":
		case "coffee":
		case "roundcoffee":
		case "sidetable":
		case "bench": return [d(0, c, l - .045, l)];
		case "chair":
		case "highchair": return [d(0, c, .42, .49), d(-c / 2 + .03, .06, .5, l)];
		case "officechair": return [u(0, 0, .5, .48, .43, .51), u(0, -.23, .46, .07, .55, l)];
		case "sofa":
		case "armchair": return [d(0, c, .1, l * .5), d(-c / 2 + .15, .3, .1, l)];
		case "cornersofa":
		case "loungeset": {
			let e = Math.min(.95, c * .55);
			return [
				d(-c / 2 + e / 2, e, .05, l * .55),
				u(-s / 2 + e / 2, e / 2, e, c - e, .05, l * .55),
				d(-c / 2 + .12, .24, .05, l),
				u(-s / 2 + .12, 0, .24, c, .05, l)
			];
		}
		case "cornerdesk": return [d(-c / 2 + .35, .7, l - .035, l), u(-s / 2 + .35, .35, .7, c - .7, l - .035, l)];
		case "cornercabinet": return [d(-c / 2 + .3, .6, 0, l), u(-s / 2 + .3, .3, .6, c - .6, 0, l)];
		case "stairs": return [
			d(0, c, 0, .3),
			d(-c / 4, c / 2, .3, l * .6),
			d(-c / 2 + c / 8, c / 4, l * .6, l)
		];
		case "cornerstairs": return [u(-s / 2 + .45, 0, .9, c, 0, l * .3), d(-c / 2 + .45, .9, l * .3, l * .7)];
		case "bunkbed": return [d(0, c, .25, .5), d(0, c, l - .45, l - .2)];
		case "piano": return [d(-c * .18, c * .62, 0, l)];
		default: return n[e.kind]?.open ? [] : [d(0, c, 0, l)];
	}
}
// src/textures.ts
var Sf = (e, t = 1) => `rgba(${e | 0},${e | 0},${e | 0},${t})`, Cf = (e, t, n, r) => (i, a, o) => {
	for (let s = 0; s < e; s++) i.fillStyle = Sf(t + o() * (n - t), .5), i.fillRect(o() * a, o() * a, r * (.5 + o()), r * (.5 + o()));
}, wf = (e, t, n) => (r, i, a) => {
	r.fillStyle = n, r.fillRect(0, 0, i, i);
	let o = i / e, s = i / t;
	for (let n = 0; n < e; n++) for (let e = -1; e <= t; e++) {
		let t = 178 + a() * 60;
		r.fillStyle = `rgb(${t | 0},${t * (.94 + a() * .06) | 0},${t * (.92 + a() * .08) | 0})`;
		let i = (e + n % 2 / 2) * s;
		r.fillRect(i + 3, n * o + 3, s - 5, o - 5);
	}
}, Tf = {
	wood: [1.6, (e, t, n) => {
		let r = t / 10;
		for (let i = 0; i < 10; i++) {
			let a = -n() * t * .6;
			for (; a < t;) {
				let o = t * (.45 + n() * .35), s = 200 + n() * 50;
				e.fillStyle = `rgb(${s | 0},${s * .95 | 0},${s * .88 | 0})`, e.fillRect(a, i * r, o, r);
				for (let t = 0; t < 7; t++) {
					e.strokeStyle = `rgba(90,55,25,${.05 + n() * .09})`, e.beginPath();
					let t = i * r + n() * r;
					e.moveTo(a, t), e.bezierCurveTo(a + o / 3, t + n() * 5 - 2.5, a + o * .6, t + n() * 5 - 2.5, a + o, t), e.stroke();
				}
				e.fillStyle = "rgba(50,28,12,.5)", e.fillRect(a, i * r, 1.5, r), a += o;
			}
			e.fillStyle = "rgba(50,28,12,.45)", e.fillRect(0, i * r, t, 1.5);
		}
	}],
	grain: [1.2, (e, t, n) => {
		e.fillStyle = "#eee6da", e.fillRect(0, 0, t, t);
		for (let r = 0; r < 90; r++) {
			e.strokeStyle = `rgba(80,45,20,${.05 + n() * .12})`, e.lineWidth = .6 + n() * 2, e.beginPath();
			let r = n() * t;
			e.moveTo(0, r), e.bezierCurveTo(t / 3, r + n() * 14 - 7, t * .6, r + n() * 14 - 7, t, r), e.stroke();
		}
	}],
	tile: [1.2, (e, t, n) => {
		let r = t / 2;
		for (let t = 0; t < 2; t++) for (let i = 0; i < 2; i++) e.fillStyle = Sf(222 + n() * 22), e.fillRect(t * r, i * r, r, r);
		Cf(2600, 170, 250, 2)(e, t, n), e.fillStyle = "rgba(90,90,90,.55)";
		for (let n = 0; n < 2; n++) e.fillRect(n * r, 0, 2, t), e.fillRect(0, n * r, t, 2);
	}],
	slate: [1.2, (e, t, n) => {
		let r = t / 2;
		for (let t = 0; t < 2; t++) for (let i = 0; i < 2; i++) e.fillStyle = Sf(222 + n() * 22), e.fillRect(t * r, i * r, r, r);
		Cf(2600, 170, 250, 2)(e, t, n), e.fillStyle = "rgba(90,90,90,.55)";
		for (let n = 0; n < 2; n++) e.fillRect(n * r, 0, 2, t), e.fillRect(0, n * r, t, 2);
	}],
	carpet: [.6, (e, t, n) => {
		e.fillStyle = "#ddd", e.fillRect(0, 0, t, t), Cf(16e3, 180, 255, 2.4)(e, t, n);
	}],
	concrete: [2, (e, t, n) => {
		e.fillStyle = "#e2e2e0", e.fillRect(0, 0, t, t), Cf(9e3, 170, 255, 3)(e, t, n);
	}],
	grass: [1.4, (e, t, n) => {
		e.fillStyle = "#cfd6c0", e.fillRect(0, 0, t, t);
		for (let r = 0; r < 9e3; r++) {
			let r = 130 + n() * 125;
			e.strokeStyle = `rgba(${r * .93 | 0},${r | 0},${r * .8 | 0},.6)`, e.beginPath();
			let i = n() * t, a = n() * t;
			e.moveTo(i, a), e.lineTo(i + n() * 5 - 2.5, a - 2 - n() * 6), e.stroke();
		}
	}],
	paving: [1.2, (e, t, n) => {
		wf(8, 4, "#8d8a86")(e, t, n);
	}],
	brick: [.96, (e, t, n) => {
		wf(14, 4, "#efe9df")(e, t, n), Cf(1600, 150, 220, 1.6)(e, t, n);
	}],
	boards: [1.2, (e, t, n) => {
		let r = t / 8;
		for (let i = 0; i < 8; i++) e.fillStyle = Sf(222 + n() * 26), e.fillRect(0, i * r, t, r), e.fillStyle = "rgba(40,40,40,.5)", e.fillRect(0, i * r, t, 3);
	}],
	roof: [1.2, (e, t) => {
		let n = t / 5, r = t / 4;
		for (let t = 0; t < 4; t++) for (let i = 0; i < 5; i++) {
			let a = e.createLinearGradient(i * n, 0, (i + 1) * n, 0);
			a.addColorStop(0, "#777"), a.addColorStop(.4, "#fff"), a.addColorStop(1, "#8a8a8a"), e.fillStyle = a, e.fillRect(i * n, t * r, n, r);
		}
		for (let n = 0; n < 4; n++) {
			let i = e.createLinearGradient(0, n * r, 0, (n + 1) * r);
			i.addColorStop(0, "rgba(0,0,0,.65)"), i.addColorStop(.22, "rgba(0,0,0,0)"), e.fillStyle = i, e.fillRect(0, n * r, t, r);
		}
	}],
	marble: [1.6, (e, t, n) => {
		e.fillStyle = "#f4f3f1", e.fillRect(0, 0, t, t);
		for (let r = 0; r < 26; r++) {
			e.strokeStyle = Sf(130 + n() * 70, .12 + n() * .2), e.lineWidth = .5 + n() * 2.5, e.beginPath();
			let r = n() * t, i = n() * t;
			e.moveTo(r, i);
			for (let t = 0; t < 6; t++) e.lineTo(r += n() * 70 - 20, i += n() * 60 - 30);
			e.stroke();
		}
	}],
	slats: [.4, (e, t) => {
		let n = t / 8;
		for (let r = 0; r < 8; r++) {
			let i = e.createLinearGradient(0, r * n, 0, (r + 1) * n);
			i.addColorStop(0, "#777"), i.addColorStop(.25, "#fff"), i.addColorStop(.8, "#d8d8d8"), i.addColorStop(1, "#555"), e.fillStyle = i, e.fillRect(0, r * n, t, n);
		}
	}]
};
Tf.planks = [Tf.wood[0], (e, t, n) => {
	e.translate(t, 0), e.rotate(Math.PI / 2), Tf.wood[1](e, t, n), e.setTransform(1, 0, 0, 1, 0, 0);
}], Object.keys(Tf);
var Ef = (e) => Tf[e.split("@")[0]]?.[0] ?? 1, Df = /* @__PURE__ */ new Map();
function Of(e) {
	e = e.split("@")[0];
	let t = Tf[e];
	if (!t) return null;
	let n = Df.get(e);
	if (!n) {
		let r = document.createElement("canvas");
		r.width = r.height = 512;
		let i = 7, a = () => (i = i * 16807 % 2147483647) / 2147483647, o = r.getContext("2d");
		o.fillStyle = "#fff", o.fillRect(0, 0, 512, 512), t[1](o, 512, a), n = new Ga(r), n.wrapS = n.wrapT = re, n.colorSpace = bt, n.anisotropy = 8, Df.set(e, n);
	}
	return n;
}
// src/mesh.ts
var kf = /* @__PURE__ */ new Map();
function Af(e) {
	let t = kf.get(e);
	if (!t) {
		let n = new J(e);
		kf.set(e, t = [
			n.r,
			n.g,
			n.b
		]);
	}
	return t;
}
var jf = (e, t) => Math.max(1, Math.round(e / t)), Mf = class {
	constructor(e) {
		this.cell = e, this.parts = /* @__PURE__ */ new Map();
	}
	at(e, t, n, r, i, a = !1) {
		let o = r * Math.PI / 180;
		this.place = {
			x: e,
			y: t,
			z: n,
			cos: Math.cos(o),
			sin: Math.sin(o),
			side: a ? -1 : 1
		}, i(), this.place = void 0;
	}
	part(e = "plain") {
		let t = this.parts.get(e);
		return t || this.parts.set(e, t = {
			position: [],
			normal: [],
			uv: [],
			color: [],
			room: [],
			item: [],
			index: []
		}), t;
	}
	vertex(e, t, n, r, i) {
		let a = this.place;
		a && (a.side < 0 && (t = [
			-t[0],
			t[1],
			t[2]
		], n = [
			-n[0],
			n[1],
			n[2]
		]), t = [
			a.x + t[0] * a.cos - t[1] * a.sin,
			a.y + t[0] * a.sin + t[1] * a.cos,
			a.z + t[2]
		], n = [
			n[0] * a.cos - n[1] * a.sin,
			n[0] * a.sin + n[1] * a.cos,
			n[2]
		]);
		let o = Af(i.color);
		return e.position.push(t[0], t[1], t[2]), e.normal.push(n[0], n[1], n[2]), e.uv.push(r[0], r[1]), e.color.push(o[0], o[1], o[2]), e.room.push(i.room), e.item.push(i.item ?? -1), e.position.length / 3 - 1;
	}
	face(e, t, n, r) {
		let i = e.position, a = e.normal, o = t * 3, s = n * 3, c = r * 3, l = i[s] - i[o], u = i[s + 1] - i[o + 1], d = i[s + 2] - i[o + 2], f = i[c] - i[o], p = i[c + 1] - i[o + 1], m = i[c + 2] - i[o + 2];
		(u * m - d * p) * (a[o] + a[s] + a[c]) + (d * f - l * m) * (a[o + 1] + a[s + 1] + a[c + 1]) + (l * p - u * f) * (a[o + 2] + a[s + 2] + a[c + 2]) > 0 ? e.index.push(t, r, n) : e.index.push(t, n, r);
	}
	sheet(e, t) {
		for (let n = 0; n + 1 < t.length; n++) for (let r = 0; r + 1 < t[n].length; r++) this.face(e, t[n][r], t[n][r + 1], t[n + 1][r]), this.face(e, t[n + 1][r], t[n][r + 1], t[n + 1][r + 1]);
	}
	patch(e, t, n, r, i, a = [0, 0], o = this.cell) {
		let s = this.part(i.mat), c = Math.hypot(...t), l = Math.hypot(...n), u = jf(c, o), d = jf(l, o), f = Ef(i.mat || ""), p = [];
		for (let o = 0; o <= d; o++) {
			let m = [];
			for (let p = 0; p <= u; p++) {
				let h = p / u, g = o / d;
				m.push(this.vertex(s, [
					e[0] + t[0] * h + n[0] * g,
					e[1] + t[1] * h + n[1] * g,
					e[2] + t[2] * h + n[2] * g
				], r, [(a[0] + c * h) / f, (a[1] + l * g) / f], i));
			}
			p.push(m);
		}
		this.sheet(s, p);
	}
	quad(e, t, n, r, i, a, o = this.cell) {
		let s = this.part(a.mat), c = (e, t) => Math.hypot(t[0] - e[0], t[1] - e[1], t[2] - e[2]), l = Ef(a.mat || ""), u = c(e, t), d = Math.max(c(e, n), c(t, r)), f = jf(u, o), p = jf(d, o), m = Math.hypot(...i), h = i.map((e) => e / m), g = t.map((t, n) => (t - e[n]) / (u || 1));
		this.sheet(s, Array.from({ length: p + 1 }, (i, o) => Array.from({ length: f + 1 }, (i, c) => {
			let u = c / f, m = o / p, _ = e.map((i, a) => (e[a] * (1 - u) + t[a] * u) * (1 - m) + (n[a] * (1 - u) + r[a] * u) * m), v = _.reduce((t, n, r) => t + (n - e[r]) * g[r], 0);
			return this.vertex(s, _, h, [v / l, d * m / l], a);
		})));
	}
	polygon(e, t, n, r, i) {
		let a = this.part(r.mat), o = Ef(r.mat || ""), s = e.map((e) => e[0]), c = e.map((e) => e[1]), l = Math.min(...s), u = Math.min(...c), d = Math.max(...s) - l, f = Math.max(...c) - u, p = jf(d, this.cell), m = jf(f, this.cell), h = [
			0,
			0,
			n ? 1 : -1
		], g = (e) => this.vertex(a, [
			e[0],
			e[1],
			t
		], h, [e[0] / o, e[1] / o], r), _ = (e, t, n, r) => e.flatMap((i, a) => {
			let o = e[(a + 1) % e.length], s = (i[t] - n) * r, c = (o[t] - n) * r, l = s >= 0 ? [i] : [];
			if (s * c < 0) {
				let e = s / (s - c);
				l.push([i[0] + (o[0] - i[0]) * e, i[1] + (o[1] - i[1]) * e]);
			}
			return l;
		});
		for (let t = 0; t < p; t++) {
			let n = _(_(e, 0, l + d * t / p, 1), 0, l + d * (t + 1) / p, -1);
			for (let e = 0; e < m && n.length; e++) {
				let t = _(_(n, 1, u + f * e / m, 1), 1, u + f * (e + 1) / m, -1);
				if (t.length < 3) continue;
				let r = t.map(g);
				for (let [e, n, o] of t.length === 4 ? [[
					0,
					1,
					2
				], [
					0,
					2,
					3
				]] : i(t)) this.face(a, r[e], r[n], r[o]);
			}
		}
	}
	box(e, t, n, r, i, a, o, s = .015, c = Math.max(this.cell * 1.6, .16)) {
		let l = this.part(o.mat), u = Ef(o.mat || ""), d = [
			r / 2,
			i / 2,
			a / 2
		], f = [
			e,
			t,
			n + a / 2
		];
		s = Math.min(s, ...d.map((e) => e * .98));
		let p = (e) => {
			let t = e - s, n = jf(t * 2, c);
			return [
				-e,
				...Array.from({ length: n + 1 }, (e, r) => -t + 2 * t * r / n),
				e
			];
		};
		for (let e = 0; e < 3; e++) for (let t of [-1, 1]) {
			let n = (e + 1) % 3, c = (e + 2) % 3, m = [];
			for (let h of p(d[c])) {
				let g = [];
				for (let m of p(d[n])) {
					let p = [
						0,
						0,
						0
					];
					p[e] = t * d[e], p[n] = m, p[c] = h;
					let _ = p.map((e, t) => Math.min(Math.max(e, -d[t] + s), d[t] - s)), v = p.map((e, t) => e - _[t]), y = Math.hypot(...v) || 1, b = v.map((e) => e / y), x = [
						_[0] + f[0],
						_[1] + f[1],
						_[2]
					], [S, C] = e === 2 ? r >= i ? [x[0], x[1]] : [x[1], x[0]] : e === 0 ? [a > i ? x[2] : x[1], a > i ? x[1] : x[2]] : [a > r ? x[2] : x[0], a > r ? x[0] : x[2]];
					g.push(this.vertex(l, [
						f[0] + _[0] + b[0] * s,
						f[1] + _[1] + b[1] * s,
						f[2] + _[2] + b[2] * s
					], b, [S / u, C / u], o));
				}
				m.push(g);
			}
			this.sheet(l, m);
		}
	}
	lathe(e, t, n, r, i, a = 16, o = [1, 1]) {
		let s = this.part(i.mat);
		for (let c = 0; c + 1 < r.length; c++) {
			let [l, u] = r[c], [d, f] = r[c + 1], p = Math.hypot(d - l, f - u) || 1, m = (f - u) / p, h = -(d - l) / p, g = [];
			for (let [r, c] of [[l, u], [d, f]]) g.push(Array.from({ length: a + 1 }, (l, u) => {
				let d = u / a * Math.PI * 2, f = Math.cos(d), p = Math.sin(d);
				return this.vertex(s, [
					e + f * r * o[0],
					t + p * r * o[1],
					n + c
				], [
					f * m,
					p * m,
					h
				], [u / a * 2, c], i);
			}));
			this.sheet(s, g);
		}
	}
	at_front(e, t, n, r, i) {
		let a = this.part(i.mat), o = [
			0,
			1,
			0
		], s = this.vertex(a, [
			e,
			t + .012,
			n
		], o, [0, 0], i), c = Array.from({ length: 21 }, (s, c) => {
			let l = c / 20 * Math.PI * 2;
			return this.vertex(a, [
				e + Math.cos(l) * r,
				t + .012,
				n + Math.sin(l) * r
			], o, [0, 0], i);
		});
		for (let e = 0; e < 20; e++) this.face(a, s, c[e], c[e + 1]);
	}
	wheel(e, t, n, r, i, a, o) {
		let s = (r, i, a) => {
			let o = this.part(r.mat), s = [-a, a].map((a) => Array.from({ length: 19 }, (s, c) => {
				let l = c / 18 * Math.PI * 2, u = Math.cos(l), d = Math.sin(l);
				return this.vertex(o, [
					e + a,
					t + u * i,
					n + d * i
				], [
					0,
					u,
					d
				], [0, 0], r);
			}));
			this.sheet(o, s);
			for (let s of [-a, a]) {
				let a = [
					Math.sign(s),
					0,
					0
				], c = this.vertex(o, [
					e + s,
					t,
					n
				], a, [0, 0], r), l = Array.from({ length: 19 }, (c, l) => {
					let u = l / 18 * Math.PI * 2;
					return this.vertex(o, [
						e + s,
						t + Math.cos(u) * i,
						n + Math.sin(u) * i
					], a, [0, 0], r);
				});
				for (let e = 0; e < 18; e++) this.face(o, c, l[e], l[e + 1]);
			}
		};
		s(a, r, i / 2), s(o, r * .6, i / 2 + .01);
	}
	hedge(e, t, n, r) {
		let i = Math.max(1, Math.round(e / .3)), a = Math.max(1, Math.round(n / .28)), o = Math.max(1, Math.round(t / .3)), s = (e, t, n, i) => this.leaves(e, t, n, [
			.16,
			.13,
			.16
		], 7, .055 + i % 3 * .008, r);
		for (let r = 0; r < i; r++) {
			let c = (r + .5) / i * e - e / 2;
			for (let e = 0; e < a; e++) for (let i of [-1, 1]) s(c + (e % 2 ? .07 : -.07), i * (t / 2 - .05), (e + .5) / a * n, r + e);
			for (let e = 0; e < o; e++) s(c, (e + .5) / o * t - t / 2, n - .05, r + e);
		}
		for (let r of [-1, 1]) for (let i = 0; i < a; i++) for (let c = 0; c < o; c++) s(r * (e / 2 - .05), (c + .5) / o * t - t / 2, (i + .5) / a * n, c + i);
	}
	leaves(e, t, n, r, i, a, o) {
		let s = this.part("leaves"), c = 11 + Math.abs(Math.round(e * 977 + t * 613 + n * 389)), l = () => (c = c * 16807 % 2147483647) / 2147483647, u = Af(o.color);
		for (let c = 0; c < i; c++) {
			let i = l() * 2 - 1, c = l() * Math.PI * 2, d = Math.sqrt(1 - i * i), f = .55 + l() * .45, p = [
				Math.cos(c) * d,
				Math.sin(c) * d,
				i
			], m = [
				e + p[0] * r[0] * f,
				t + p[1] * r[1] * f,
				n + p[2] * r[2] * f
			], h = l() * Math.PI, g = a * (.7 + l() * .6), _ = [
				Math.cos(h) * g,
				Math.sin(h) * g,
				(l() - .5) * g
			], v = [
				-Math.sin(h) * g * .45,
				Math.cos(h) * g * .45,
				(l() - .7) * g * .5
			], y = [
				[-1, 0],
				[0, -1],
				[0, 1],
				[1, 0]
			].map(([e, t]) => this.vertex(s, [
				m[0] + _[0] * e + v[0] * t,
				m[1] + _[1] * e + v[1] * t,
				m[2] + _[2] * e + v[2] * t
			], [
				p[0] * .5,
				p[1] * .5,
				.5 + p[2] * .5
			], [0, 0], o)), b = .6 + l() * .7;
			for (let e of y) for (let t = 0; t < 3; t++) s.color[e * 3 + t] = u[t] * b;
			s.index.push(y[0], y[1], y[2], y[2], y[1], y[3]);
		}
	}
}, Nf = {
	heat: "#ff3d2a",
	cool: "#2f9dff",
	fan: "#dbe6ee",
	dry: "#e8c46a"
}, Pf = 26;
function Ff({ kind: e, w: t, d: n, h: r }) {
	let i = (e) => Math.max(3, Math.min(14, Math.round(e / .11)));
	switch (e) {
		case "airco": return {
			from: [n / 2, .02],
			way: [1, -.34],
			bend: -.42,
			long: 1.35,
			wide: t * .82,
			lanes: i(t)
		};
		case "aircofloor": return {
			from: [n / 2, r - .06],
			way: [1, .3],
			bend: -.12,
			long: 1.15,
			wide: t * .8,
			lanes: i(t)
		};
		case "mobileairco": return {
			from: [n / 2, r * .76],
			way: [1, .14],
			bend: -.05,
			long: 1.1,
			wide: t * .72,
			lanes: 5
		};
		case "outdoorunit": return {
			from: [n / 2, r * .52],
			way: [1, 0],
			bend: .05,
			long: .8,
			wide: t * .5,
			lanes: 5
		};
		case "fan": return {
			from: [.05, r - .2],
			way: [1, 0],
			bend: -.05,
			long: 1.2,
			wide: t * .8,
			lanes: 4
		};
		case "radiator":
		case "columnradiator":
		case "towelrail": return {
			from: [n * .2, r],
			way: [.1, .62],
			bend: .05,
			long: 1,
			wide: t * .85,
			lanes: i(t),
			only: ["heat"]
		};
		case "heater": return {
			from: [n / 2, r * .55],
			way: [.7, .28],
			bend: .2,
			long: 1,
			wide: t * .8,
			lanes: 5,
			only: ["heat"]
		};
		default: return;
	}
}
var If = class e {
	constructor(e, t) {
		this.item = e, this.jet = t, this.strength = 0, this.fresh = !0;
		let { lanes: n, wide: r } = t, i = [], a = [], o = [];
		for (let e = 0; e < n; e++) for (let t = 0; t < 2; t++) {
			let s = i.length / 3, c = ((e + .5) / n - .5) * r, l = (e * .618 + t / 2 + e % 2 * .13) % 1;
			for (let t = 0; t <= Pf; t++) for (let n of [-1, 1]) if (i.push(t / Pf, n, l), a.push(c, e), t < Pf && n < 0) {
				let e = s + t * 2;
				o.push(e, e + 1, e + 2, e + 1, e + 3, e + 2);
			}
		}
		let s = new _i();
		s.setAttribute("position", new ei(new Float32Array(i), 3)), s.setAttribute("lane", new ei(new Float32Array(a), 2)), s.setIndex(o);
		let c = new Qo({
			transparent: !0,
			depthWrite: !1,
			side: 2,
			blending: 1,
			uniforms: {
				time: { value: 0 },
				strength: { value: 0 },
				color: { value: new J() },
				from: { value: new G(0, t.from[1], t.from[0]) },
				way: { value: new G(0, t.way[1], t.way[0]) },
				bend: { value: t.bend },
				far: { value: t.long },
				spread: { value: .35 }
			},
			vertexShader: "\n        attribute vec2 lane; uniform float time, bend, far, spread; uniform vec3 from, way; varying float fade; varying float edge;\n        vec3 place(float t, float head) {\n          float u = head - (1. - t) * .34, s = max(u, 0.) * far, wave = sin(u * 30. + lane.y * 1.7) * .034 * smoothstep(0., .12, u);\n          return from + way * s + vec3(lane.x * (1. + u * spread) + wave, bend * u * u * far + wave * .8 + (fract(lane.y * .618) - .5) * .28 * u, 0.);\n        }\n        void main() {\n          float t = position.x, head = fract(time * .42 + position.z) * 1.34, u = head - (1. - t) * .34;\n          vec4 a = projectionMatrix * modelViewMatrix * vec4(place(t, head), 1.), b = projectionMatrix * modelViewMatrix * vec4(place(t + .02, head), 1.);\n          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];\n          vec2 d = b.xy / b.w - a.xy / a.w; d.x *= aspect; d = length(d) > 1e-6 ? normalize(d) : vec2(1., 0.);\n          float half_width = max(.013 * projectionMatrix[1][1] / a.w, .0034);\n          a.xy += vec2(-d.y / aspect, d.x) * position.y * half_width * a.w * (.35 + .65 * sin(t * 3.1416));\n          fade = smoothstep(0., .1, u) * (1. - smoothstep(.62, 1., u)) * smoothstep(0., .25, t) * (1. - smoothstep(.9, 1., t) * .5); edge = position.y; gl_Position = a;\n        }",
			fragmentShader: "uniform vec3 color; uniform float strength; varying float fade; varying float edge; void main() { gl_FragColor = vec4(color, fade * strength * (1. - pow(abs(edge), 4.) * .6)); if (gl_FragColor.a < .01) discard; }"
		});
		this.mesh = new pa(s, c), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 5, this.mesh.visible = !1, this.mesh.userData.air = !0;
	}
	static of(t) {
		let n = Ff(t);
		return n && new e(t, n);
	}
	set(e) {
		e && this.jet.only && !this.jet.only.includes(e) && (e = void 0), e && this.mesh.material.uniforms.color.value.set(Nf[e]).convertLinearToSRGB(), this.aim = e, this.fresh &&= (this.strength = +!!e, !1), this.mesh.material.uniforms.strength.value = this.strength, this.mesh.visible = this.strength > 0 || !!e;
	}
	step(e, t) {
		let n = this.mesh.material.uniforms, r = +!!this.aim;
		return this.strength = t ? r : r > this.strength ? Math.min(1, this.strength + e * 2) : Math.max(r, this.strength - e * 1.5), n.strength.value = this.strength, this.mesh.visible = this.strength > 0, t || (n.time.value += e), this.mesh.visible && !t;
	}
}, Lf = {
	fireplace: ({ d: e, h: t }) => [
		[
			-.12,
			e / 2 - .05,
			t * .2,
			.42,
			"#ff8a2a"
		],
		[
			.1,
			e / 2 - .05,
			t * .24,
			.5,
			"#ffa53a"
		],
		[
			0,
			e / 2 - .02,
			t * .15,
			.62,
			"#ff6a1a"
		]
	],
	woodstove: ({ d: e, h: t }) => [[
		0,
		e / 2 + .03,
		t * .6,
		.4,
		"#ff9a3a"
	], [
		.03,
		e / 2 + .03,
		t * .54,
		.5,
		"#ff6a1a"
	]],
	firepit: ({ h: e }) => [[
		0,
		0,
		e + .12,
		.7,
		"#ff8a2a"
	], [
		.05,
		.04,
		e + .3,
		.45,
		"#ffb04a"
	]],
	candles: ({ h: e }) => [
		[
			-.06,
			.01,
			e * .8 + .035,
			.13,
			"#ffc46a"
		],
		[
			.02,
			-.03,
			e * .55 + .035,
			.13,
			"#ffc46a"
		],
		[
			.075,
			.025,
			e * .38 + .035,
			.13,
			"#ffc46a"
		]
	],
	christmastree: ({ w: e, h: t }) => Array.from({ length: 34 }, (n, r) => {
		let i = (r + .3) / 34, a = r * 2.4 + 1, o = e * .5 * (1 - i) + .05;
		return [
			Math.cos(a) * o,
			Math.sin(a) * o,
			t * (.2 + i * .72),
			.14,
			"#ffd98a"
		];
	})
}, Rf = class e {
	constructor(e, t, n) {
		this.item = e, this.spots = t, this.on = !1, this.time = 0, this.sprites = t.map(([e, t, r, i, a]) => {
			let o = new Hi(new Oi({
				map: n,
				color: a,
				blending: 2,
				transparent: !0,
				depthWrite: !1
			}));
			return o.position.set(e, r, t), o.scale.setScalar(i), o.visible = !1, o;
		});
	}
	static of(t, n) {
		let r = Lf[t.kind]?.(t);
		return r && new e(t, r, n);
	}
	set(e) {
		this.on = e;
		for (let t of this.sprites) t.visible = e;
	}
	step(e, t) {
		return !this.on || t || this.item.kind === "christmastree" ? !1 : (this.time += e, this.sprites.forEach((e, t) => {
			let [, , n, r] = this.spots[t], i = 1 + .13 * Math.sin(this.time * 9 + t * 2) + .08 * Math.sin(this.time * 17 + t * 5);
			e.scale.set(r * (2 - i), r * i, 1), e.position.y = n + (i - 1) * r * .2;
		}), !0);
	}
}, zf = o + u, Bf = [
	.62,
	.63,
	.66
], Vf;
function Hf() {
	if (!Vf) {
		let e = document.createElement("canvas");
		e.width = e.height = 64;
		let t = e.getContext("2d"), n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
		n.addColorStop(0, "rgba(255,255,255,.9)"), n.addColorStop(.25, "rgba(255,255,255,.35)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 64, 64), Vf = new Ga(e);
	}
	return Vf;
}
function Uf(e, t, n) {
	let r = .02, i = r + n * Math.tan(t), a = e.map((e) => new Xa(i, r, n, 40, 8, !0).translate(0, n / 2 + .05, 0).applyQuaternion(new fn().setFromUnitVectors(new G(0, 1, 0), new G(e[0], e[2], e[1])))), o = new Qo({
		transparent: !0,
		depthWrite: !1,
		side: 2,
		blending: 2,
		uniforms: {
			color: { value: new J() },
			strength: { value: 0 }
		},
		vertexShader: "varying vec3 n; varying vec3 e; varying float s; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; e = -p.xyz; s = uv.y; gl_Position = projectionMatrix * p; }",
		fragmentShader: "uniform vec3 color; uniform float strength; varying vec3 n; varying vec3 e; varying float s; void main() { float face = abs(dot(normalize(n), normalize(e))); gl_FragColor = vec4(color, strength * pow(face, 2.2) * pow(1.0 - s, 1.7)); }"
	});
	return new pa(zd(a), o);
}
var Wf = (e) => Ro.triangulateShape(e.map(([e, t]) => new W(e, t)), []), Gf = class {
	constructor(t, n, r, i, a = !1) {
		this.house = t, this.floor = n, this.level = i, this.patient = a, this.group = new ur(), this.picks = [], this.lamps = [], this.openings = [], this.screens = [], this.shades = [], this.waves = [], this.glows = [], this.machines = [], this.spinners = [], this.moving = [], this.walls = [], this.blocks = [], this.attributes = [], this.staticCount = 0, this.jobDirection = "", this.sunOld = !1, this.sunKey = "", this.sunDirection = "", this.sunAt = 0, this.sunNow = {
			elevation: 0,
			azimuth: 0
		}, this.skyNow = Od, this.stale = !1, this.started = !1, this.layers = [], this.hazes = [], this.view = "cut", this.fresh = !1, this.shownAt = 0;
		let s = new Mf(r), c = p(n), l = C(n, c), u = n.height, d = t.outside, f = n.rooms.filter((e) => !e.outdoor), m = (t) => {
			let r = -1, i = Infinity;
			return n.rooms.forEach((n, a) => {
				let o = Math.abs(e(n.points));
				!n.outdoor && o < i && w(t, n.points) && (r = a, i = o);
			}), r;
		}, h = (e, t) => f.some((n) => w([e, t], n.points));
		n.rooms.forEach((t, n) => {
			let r = t.outdoor ? t.points : O(t.points), i = t.outdoor ? -1 : n, a = Math.sign(e(t.points)) || 1;
			s.polygon(r, t.outdoor ? -.02 - n * 4e-4 : 0, !0, {
				mat: t.floor,
				color: S[t.floor].color,
				room: i
			}, Wf), t.outdoor || (s.polygon(r, u, !1, {
				mat: "plain@inside",
				color: "#f3f1ec",
				room: n
			}, Wf), r.forEach((e, i) => {
				let o = r[(i + 1) % r.length], c = t.points[i];
				t.points[(i + 1) % r.length];
				let d = Math.hypot(o[0] - e[0], o[1] - e[1]);
				if (d < .02) return;
				let f = [(o[0] - e[0]) / d, (o[1] - e[1]) / d], p = [
					-f[1] * a,
					f[0] * a,
					0
				], m = l.flatMap(({ opening: t, x: n, y: r, from: i, to: a }) => {
					let o = Math.abs(-(n - c[0]) * f[1] + (r - c[1]) * f[0]), s = (n - e[0]) * f[0] + (r - e[1]) * f[1], l = (a - i) / 2;
					return o < .05 && s + l > 0 && s - l < d ? [{
						from: s - l,
						to: s + l,
						low: t.sill,
						high: Math.min(t.sill + t.height, u)
					}] : [];
				});
				this.wall(s, [e[0], e[1]], f, p, d, 0, u, m, {
					color: t.wall,
					room: n
				});
				let h = m.filter((e) => e.low < .05).sort((e, t) => e.from - t.from), g = 0;
				for (let t of [...h, {
					from: d,
					to: d
				}]) t.from - g > .05 && s.patch([
					e[0] + f[0] * g + p[0] * .012,
					e[1] + f[1] * g + p[1] * .012,
					0
				], [
					f[0] * (t.from - g),
					f[1] * (t.from - g),
					0
				], [
					0,
					0,
					.09
				], p, {
					color: "#f6f5f1",
					room: n
				}, [0, 0], .3), g = t.to;
			}));
		});
		for (let e of c) {
			let t = l.filter((t) => t.run === e).map((e) => ({
				from: e.from,
				to: e.to,
				low: e.opening.sill,
				high: Math.min(e.opening.sill + e.opening.height, u)
			})), n = (t, n) => {
				let r = (r) => h(t[0] + e.dir[0] * n * .1 + e.out[0] * r, t[1] + e.dir[1] * n * .1 + e.out[1] * r);
				return !r(.1) && !r(-.1);
			}, r = e.exterior && n(e.a, -1) ? zf : 0, a = e.exterior && n(e.b, 1) ? zf : 0, c = e.length + r + a, f = e.dir, p = e.out, m = e.a[0] - f[0] * r, g = e.a[1] - f[1] * r;
			e.exterior && this.wall(s, [m + p[0] * zf, g + p[1] * zf], f, [
				p[0],
				p[1],
				0
			], c, i ? -.3 : -.12, u, t.map((e) => ({
				...e,
				from: e.from + r,
				to: e.to + r
			})), {
				mat: d.wall === "plaster" ? "plain" : d.wall,
				color: d.color,
				room: -1
			});
			let _ = -o, v = e.exterior ? zf : o;
			s.patch([
				m + p[0] * _,
				g + p[1] * _,
				u
			], [
				f[0] * c,
				f[1] * c,
				0
			], [
				p[0] * (v - _),
				p[1] * (v - _),
				0
			], [
				0,
				0,
				1
			], {
				mat: "plain@cut",
				color: "#666e7d",
				room: -2
			}, [0, 0], .5), this.walls.push({
				ax: e.a[0],
				ay: e.a[1],
				dx: f[0],
				dy: f[1],
				length: e.length,
				height: u,
				holes: []
			});
		}
		n.items.forEach((e, t) => {
			let n = g(e, u);
			bf(s, e, m([e.x, e.y]), t, n), this.blocks.push(...xf(e, t, n));
		});
		for (let e of l) this.opening(s, e, this.walls[c.indexOf(e.run)], m([e.x - e.run.out[0] * .3, e.y - e.run.out[1] * .3]), m([e.x + e.run.out[0] * .3, e.y + e.run.out[1] * .3]));
		for (let e of n.lamps) this.lamp(s, e, m([e.x, e.y]));
		for (let e of n.items) this.item(e);
		this.roofs(s), i || this.ground(s), this.finish(s), n.rooms.forEach((e) => {
			e.air?.length && !e.outdoor && this.haze(e);
		}), this.group.position.y = i, this.indoors = h;
	}
	haze(e) {
		let t = O(e.points, -.02), n = t.map(([e, t]) => new W(e, t)), r = Ro.triangulateShape(n, []), i = new Yi({
			color: 14717743,
			transparent: !0,
			opacity: .14,
			depthWrite: !1,
			side: 2
		}), a = new ur();
		for (let e of [
			.08,
			.7,
			1.35
		]) {
			let n = new _i();
			n.setAttribute("position", new ei(new Float32Array(t.flatMap(([t, n]) => [
				t,
				e,
				n
			])), 3)), n.setIndex(r.flat());
			let o = new pa(n, i);
			o.renderOrder = 4, o.userData.air = !0, a.add(o);
		}
		a.visible = !1, a.name = `air_${e.id}`, this.group.add(a), this.hazes.push({
			room: e,
			material: i,
			group: a
		});
	}
	wall(e, t, n, r, i, a, o, s, c) {
		let l = [.../* @__PURE__ */ new Set([
			0,
			i,
			...s.flatMap((e) => [e.from, e.to])
		])].filter((e) => e >= 0 && e <= i).sort((e, t) => e - t);
		for (let i = 0; i + 1 < l.length; i++) {
			let u = l[i], d = l[i + 1], f = (u + d) / 2;
			if (d - u < .002) continue;
			let p = a;
			for (let i of [...s.filter((e) => e.from < f && e.to > f).sort((e, t) => e.low - t.low), {
				low: o,
				high: o
			}]) i.low - p > .004 && e.patch([
				t[0] + n[0] * u,
				t[1] + n[1] * u,
				p
			], [
				n[0] * (d - u),
				n[1] * (d - u),
				0
			], [
				0,
				0,
				i.low - p
			], r, c, [u, p]), p = Math.max(p, i.high);
		}
	}
	mesh(e, t, n, r, i, a = {}) {
		let o = new Yi({
			map: i || null,
			side: 2,
			...a
		}), s = new pa(e, o);
		return this.moving.push({
			material: o,
			color: Af(t),
			at: n,
			room: r
		}), s;
	}
	leaf(e, t, n, r, i, a) {
		let o = new pa(new Ya(e, t, n)), [s, c] = [i, a].map(([e, t]) => {
			let n = new Yi();
			return this.moving.push({
				material: n,
				color: Af(r),
				at: e,
				room: t
			}), n;
		});
		return o.material = [
			s,
			s,
			s,
			s,
			s,
			c
		], o;
	}
	pick(e, t, n, r, i, a, o, s, c, l = !1) {
		let u = new pa(new Ya(n, r, i), new Yi({ visible: !1 }));
		u.position.set(a, s, o), u.rotation.y = -c, u.userData = {
			type: e,
			id: t,
			roof: l
		}, this.group.add(u), this.picks.push(u);
	}
	opening(e, t, n, r, i) {
		let { opening: a, run: s, x: c, y: l } = t, u = t.to - t.from, d = Math.min(a.sill + a.height, this.floor.height), f = d - a.sill, p = a.sill, m = Math.atan2(s.dir[1], s.dir[0]), h = m * 180 / Math.PI, g = Math.sign(-s.dir[1] * s.out[0] + s.dir[0] * s.out[1]) || 1, _ = s.exterior ? zf : o, v = _ + o, x = this.house.outside.frame, S = A(a.kind), C = b(a.kind), w = a.flip ? -1 : 1, T = a.swing ? -1 : 1, E = (e) => [
			c + s.out[0] * e,
			l + s.out[1] * e,
			p + f / 2
		], D = (e) => g * e, O = {
			color: "#edeae3",
			room: r
		}, k = {
			placed: t,
			closed: 0,
			closedAim: 0,
			closed2: 0,
			closed2Aim: 0,
			open: 0,
			openAim: 0,
			show: () => {}
		}, j = [];
		k.show = () => j.forEach((e) => e()), this.openings.push(k), e.at(c, l, 0, h, () => {
			let t = D(-o), n = g * v;
			for (let r of [-1, 1]) e.patch([
				r * u / 2,
				t,
				p
			], [
				0,
				n,
				0
			], [
				0,
				0,
				f
			], [
				-r,
				0,
				0
			], O, [0, 0], .15);
			if (e.patch([
				-u / 2,
				t,
				d
			], [
				u,
				0,
				0
			], [
				0,
				n,
				0
			], [
				0,
				0,
				-1
			], O, [0, 0], .15), e.patch([
				-u / 2,
				t,
				p + .001
			], [
				u,
				0,
				0
			], [
				0,
				n,
				0
			], [
				0,
				0,
				1
			], p > .05 ? O : {
				color: "#8d8a84",
				room: r
			}, [0, 0], .15), a.kind === "gap") return;
			let c = .055, l = D(s.exterior ? .08 : 0), m = {
				color: C && !s.exterior ? "#f1efe9" : x,
				room: r
			};
			for (let t of [-1, 1]) e.box(t * (u / 2 - c / 2), l, p, c, .09, f, m, .006, .4);
			if (e.box(0, l, d - c, u, .09, c, m, .006, .4), a.kind === "slidingdoor" && e.box(w * u / 2, D(T < 0 ? _ + .045 : -o - .045), d + .02, u * 2 + .05, .05, .05, {
				color: "#3a3b3e",
				room: T < 0 ? s.exterior ? -1 : i : r
			}, .008, .4), S) {
				e.box(0, l, p, u, .09, c, m, .006, .4);
				let t = a.kind === "french" || a.kind === "gardendoor" ? 1 : a.kind === "glassdoor" ? Math.max(2, Math.round(u / 1.2)) : Math.max(1, Math.round(u / .95));
				for (let n = 1; n < t; n++) e.box(n / t * u - u / 2, l, p, c, .075, f, m, .006, .4);
				s.exterior && p > .1 && (e.box(0, D(_ + .02), p - .05, u + .1, .14, .05, {
					color: "#b9b7b1",
					room: -1
				}, .008, .4), e.box(0, D(-o - .05), p - .02, u + .08, .17, .03, {
					color: "#f4f2ed",
					room: r
				}, .008, .2));
			}
			s.exterior && p < .05 && e.box(0, D(_ + .12), -.1, u + .2, .36, .09, {
				color: "#a7a5a0",
				room: -1,
				mat: "concrete"
			}, .01, .4);
		});
		let M = new ur();
		M.name = `${a.kind}_${a.id}`, M.position.set(c, 0, l), M.rotation.y = -m, this.group.add(M);
		let N = (e, t, n, r, i = M) => (e.position.set(t, r, n), i.add(e), e), ee = D(s.exterior ? .08 : 0), te = (e, t) => new pa(new Vo(e, t), new Yi({
			color: "#a9c4d2",
			transparent: !0,
			opacity: .13,
			side: 2,
			depthWrite: !1
		})), P = [E(g * .14), g > 0 ? i : r], F = [E(-g * .14), g > 0 ? r : i], ne = (e, t, n, r, i, a, o = 0, s) => {
			if (s) {
				let [c, l] = s, u = t - i * 2, d = n - i * 2;
				for (let t = 1; t < c; t++) N(this.leaf(.024, d, .034, a, P, F), r * (i + u * t / c), 0, o + n / 2, e);
				for (let n = 1; n < l; n++) N(this.leaf(u, .024, .033, a, P, F), r * t / 2, 0, o + i + d * n / l, e);
			}
			for (let [s, c, l, u] of [
				[
					i / 2,
					n / 2,
					i,
					n
				],
				[
					t - i / 2,
					n / 2,
					i,
					n
				],
				[
					t / 2,
					i / 2,
					t - i * 2,
					i
				],
				[
					t / 2,
					n - i / 2,
					t - i * 2,
					i
				]
			]) N(this.leaf(l, u, .045, a, P, F), r * s, 0, o + c, e);
			N(te(t - i * 2, n - i * 2), r * t / 2, 0, o + n / 2, e);
		}, re = (e, t) => {
			for (let n of [-1, 1]) N(this.mesh(new Ya(.13, .022, .022), "#8e9194", E(-.1), r), t, n * .05, f * .49, e);
		}, ie = (e, t) => {
			let n = new ur(), r = f - .06, i = a.kind === "french" || a.kind === "gardendoor", o = a.bars ? [Math.max(2, Math.round(t / .42)), 3] : void 0, c = i ? x : s.exterior ? this.house.outside.door : "#f4f2ec";
			if (N(n, -e * (u / 2 - .055), ee, p), i && o) {
				let i = r * .2;
				N(this.leaf(t, i, .045, c, P, F), e * t / 2, 0, i / 2, n), N(this.leaf(t - .24, i - .16, .056, c, P, F), e * t / 2, 0, i / 2 + .03, n), ne(n, t, r - i, e, .1, c, i, o);
			} else if (i) ne(n, t, r, e, .075, c);
			else if (a.kind === "frontdoor") {
				let i = f * .36;
				N(this.leaf(t, i, .045, c, P, F), e * t / 2, 0, i / 2, n), ne(n, t, r - i, e, .13, c, i, o);
			} else {
				N(this.leaf(t, r, .045, c, P, F), e * t / 2, 0, r / 2, n);
				for (let [r, i] of [[f * .28, f * .36], [f * .72, f * .38]]) N(this.leaf(t * .68, i, .054, s.exterior ? c : "#e9e6df", P, F), e * t / 2, 0, r, n);
			}
			re(n, e * (t - .12)), j.push(() => {
				n.rotation.y = g * e * T * k.open * 1.4;
			});
		};
		if (a.kind === "window" || a.kind === "glassdoor") {
			let e = new ur(), t = Math.max(2, Math.round(u / 1.2)), n = u / t;
			if (N(e, 0, ee, p), a.kind === "window") {
				if (N(te(u - .1, f - .1), 0, 0, f / 2, e), a.bars) {
					let t = Math.max(2, Math.round(u / .42)), n = Math.max(2, Math.round(f / .45));
					for (let n = 1; n < t; n++) N(this.leaf(.024, f - .11, .034, x, P, F), (n / t - .5) * (u - .11), 0, f / 2, e);
					for (let t = 1; t < n; t++) N(this.leaf(u - .11, .024, .033, x, P, F), 0, 0, .055 + (f - .11) * t / n, e);
				}
				if (a.entity) for (let [t, n, i, a] of [
					[
						-u / 2 + .08,
						f / 2,
						.04,
						f - .12
					],
					[
						u / 2 - .08,
						f / 2,
						.04,
						f - .12
					],
					[
						0,
						.08,
						u - .12,
						.04
					],
					[
						0,
						f - .08,
						u - .12,
						.04
					]
				]) N(this.mesh(new Ya(i, a, .05), x, E(0), r), t, 0, n, e);
				j.push(() => {
					e.rotation.x = -g * k.open * .24;
				});
			} else {
				for (let r = 0; r < t; r++) r !== (w > 0 ? 0 : t - 1) && N(te(n - .05, f - .1), (r + .5) * n - u / 2, 0, f / 2, e);
				let r = new ur();
				N(r, 0, D(-.045), .03, e), ne(r, n, f - .07, w, .06, x), j.push(() => {
					r.position.x = w * (-u / 2 + k.open * (n - .06));
				});
			}
		}
		if ((a.kind === "door" || a.kind === "frontdoor" || a.kind === "gardendoor") && ie(w, u - .11), a.kind === "doubledoor" || a.kind === "french") for (let e of [-1, 1]) ie(e, (u - .115) / 2);
		if (a.kind === "slidingdoor") {
			let e = new ur(), t = u + .04, n = s.exterior ? this.house.outside.door : "#f4f2ec";
			N(e, 0, D(T < 0 ? _ + .04 : -o - .04), p), N(this.leaf(t, f + .02, .04, n, P, F), 0, 0, f / 2 + .012, e);
			for (let n of [
				-.3,
				0,
				.3
			]) N(this.leaf(.012, f - .1, .046, "#d9d5cb", P, F), n * t, 0, f / 2, e);
			re(e, -w * (t / 2 - .1)), j.push(() => {
				e.position.x = w * k.open * (u - .03);
			});
		}
		let ae = (e, t, n, i, a, o, c, l = {}) => {
			let u = Of(t).clone();
			u.needsUpdate = !0;
			let d = this.mesh(new Ya(i, 1, .025).translate(0, -.5, 0), e, E(n), s.exterior && n > .1 ? -1 : r, u, l);
			N(d, 0, D(n), c), j.push(() => {
				let e = Math.max(o(), .02) * a;
				d.scale.y = e, u.repeat.set(1, e / .4);
			});
		};
		a.kind === "garage" && ae(Kf(x), "slats", .06, u - .08, f - .05, () => 1 - k.open, d - .04);
		let I = y(a);
		I.forEach((t, n) => {
			if (!t) return;
			let a = () => n ? k.closed2 : k.closed, m = (t, n, r, i, a, o, s = .01, u = i) => e.at(c, l, 0, h, () => e.box(0, D(t), n, r, i, u, {
				color: a,
				room: o
			}, s, .4)), v = (e, t, n = {}) => {
				ae(e, t, -o - .05, u + .06, f + .06, a, d + .04, n), m(-o - .05, d + .02, u + .1, .07, "#efece5", r, .02);
			}, y = s.exterior ? -1 : i;
			switch (t.kind) {
				case "shutter":
					ae("#a9adb1", "slats", _ - .05, u - .02, f, a, d), m(_ - .03, d - .1, u, .1, "#8f9397", y);
					break;
				case "screen":
					ae("#4d5258", "carpet", _ - .04, u - .02, f, a, d, {
						transparent: !0,
						opacity: .86
					}), m(_ - .02, d - .09, u, .1, x, y);
					break;
				case "blind":
					v("#d9cdb9", "carpet");
					break;
				case "pleated":
					v("#e6dfd0", "slats");
					break;
				case "venetian":
					v("#c9b393", "slats", {
						transparent: !0,
						opacity: .92
					});
					break;
				case "awning": {
					let e = this.mesh(new Ya(u + .4, .02, 1).translate(0, 0, .5), "#b98a5a", E(_ + .6), y, Of("boards"));
					N(e, 0, D(_), d + .12), e.rotation.x = g * .32, g < 0 && (e.rotation.y = Math.PI), j.push(() => {
						e.scale.z = .08 + 1.7 * a();
					}), m(_ + .06, d + .06, u + .44, .12, "#d6d3cc", y, .03);
					break;
				}
				default: {
					let [e, n, i] = t.kind === "sheer" ? [
						"#fbfaf6",
						10,
						{
							transparent: !0,
							opacity: .55,
							depthWrite: !1
						}
					] : t.kind === "vertical" ? [
						"#e4ded1",
						9,
						{}
					] : [
						"#cfc3b0",
						7,
						{}
					], s = p > .1 ? .18 : .09, c = p > .5 ? p - .2 : .02, l = Math.min(d + .14, this.floor.height - .03) - c, f = u / 2 + .16, h = t.kind === "vertical", g = (e) => h ? e * n % 1 * 2 - 1 : Math.sin(e * Math.PI * 2 * n);
					for (let t of [-1, 1]) {
						let u = new Vo(1, l, n * 8, 1), d = u.attributes.position;
						for (let e = 0; e < d.count; e++) d.setZ(e, g(d.getX(e) + .5) * (h ? .02 : .035));
						let p = new Float32Array(d.count * 3);
						for (let e = 0; e < d.count; e++) p.fill(.8 + .2 * (h ? g(d.getX(e) + .5) : Math.sin((d.getX(e) + .5) * Math.PI * 2 * n + .7)), e * 3, e * 3 + 3);
						u.setAttribute("color", new ei(p, 3));
						let m = this.mesh(u.translate(-t * .5, 0, 0), e, E(-.15), r, null, {
							vertexColors: !0,
							...i
						});
						N(m, t * f, D(-o - s), c + l / 2), j.push(() => {
							m.scale.x = f * (.2 + .8 * a());
						});
					}
					m(-o - s, c + l, f * 2, .025, "#3a3b3e", r);
				}
			}
		}), this.pick("opening", a.id, u, f, .4, c, l, p + f / 2, m);
		let oe = {
			from: t.from,
			to: t.to,
			low: p,
			high: d,
			pass: (e, n) => {
				let r = (e - t.from) / u, i = (n - p) / f;
				return a.kind === "slidingdoor" ? +(w > 0 ? r < k.open : r > 1 - k.open) : a.kind === "frontdoor" && k.open <= .4 ? r > .18 && r < .82 && i > .42 && i < .92 ? .75 : 0 : C ? +(k.open > .4) : a.bars && (a.kind === "french" || a.kind === "gardendoor") && k.open <= .4 && i < .2 ? 0 : a.kind === "garage" ? +(i < k.open) : lf(I[0]?.kind, k.closed, r, i) * lf(I[1]?.kind, k.closed2, r, i);
			}
		};
		n.holes.push(oe);
	}
	column(e, t, n) {
		let { x: r, y: i, z: a } = t, o = .11, s = {
			color: "#2b2826",
			room: n
		}, c = v(t), l = c.length > 1 ? c[0].z - c[1].z : a, u = [];
		e.lathe(r, i, 0, [
			[.114, 0],
			[.114, .03],
			[0, .03]
		], s, 28);
		for (let t of [a / 3, a * 2 / 3]) e.lathe(r, i, t - .009, [
			[o, 0],
			[.115, 0],
			[.115, .018],
			[o, .018]
		], s, 28);
		e.lathe(r, i, a - .03, [
			[.114, 0],
			[.114, .03],
			[o * .62, .03],
			[o * .62, .012]
		], s, 28);
		for (let t of [0, 90]) e.at(r, i, a - .012, t, () => e.box(0, 0, 0, o * 1.3, .012, .01, s, .002, .5));
		let d = new Xa(o, o, a - .06, 28, 48, !0), f = d.attributes.position.count, p = new ei(new Float32Array(f * 3).fill(1), 3);
		d.setAttribute("color", p);
		let m = new pa(d, new Yi({
			vertexColors: !0,
			side: 2
		}));
		m.position.set(r, a / 2, i), m.name = `lamp_${t.id}`, this.group.add(m);
		let h = new Yi();
		this.moving.push({
			material: h,
			color: Af("#f1e9da"),
			at: [
				r,
				i,
				a * .5
			],
			room: n
		});
		for (let e of c) {
			let t = this.mesh(new Ho(.03, 10, 8), "#f2eee4", [
				r,
				i,
				e.z
			], n);
			t.position.set(r, e.z, i), this.group.add(t);
			let a = new Hi(new Oi({
				map: Hf(),
				blending: 2,
				transparent: !0,
				depthWrite: !1,
				opacity: 0
			}));
			a.scale.setScalar(.01), a.position.set(r, e.z, i), this.group.add(a);
			let o = {
				lamp: e,
				room: n,
				now: [
					0,
					0,
					0
				],
				aim: [
					0,
					0,
					0
				],
				bulb: t,
				halo: a,
				moving: this.moving[this.moving.length - 1]
			};
			this.lamps.push(o), u.push(o);
		}
		this.shades.push({
			color: p,
			own: h,
			bulbs: u,
			step: l
		}), this.pick("lamp", t.id, .28, a, .28, r, i, a / 2, 0);
	}
	lamp(e, t, n) {
		if (t.kind === "column") return this.column(e, t, n);
		let r = this.floor.height, a = t.z < 0 ? r + t.z : Math.min(t.z, r - .02), o = {
			color: "#26272a",
			room: n
		}, s = {
			color: "#efeeea",
			room: n
		}, { x: c, y: l } = t, u = t.angle * Math.PI / 180, d, f = a, p = .55, m = c, h = l, g = N(t), _ = t.kind === "spot" || t.kind === "updown" || t.kind === "gardenspot";
		if (g && _) {
			let i = new Xa(.04, .036, .11, 18), s = new fn().setFromUnitVectors(new G(0, 1, 0), new G(g[0], g[2], g[1])), u = this.mesh(i, "#2c2d31", [
				c - g[0] * .15,
				l - g[1] * .15,
				a - g[2] * .15
			], n);
			u.quaternion.copy(s), u.position.set(c, a, l), this.group.add(u), t.kind === "updown" ? e.at(c, l, a, t.angle, () => e.box(-.05, 0, -.03, .05, .05, .06, o, .005, .5)) : a < 1 ? e.lathe(c, l, 0, [
				[.03, 0],
				[.03, .012],
				[.009, .018],
				[.009, a]
			], o, 10) : r - a < .6 && e.lathe(c, l, a, [[.009, 0], [.009, r - a]], o, 8), d = new Xa(.031, .031, .006, 16).applyQuaternion(s), m += g[0] * .057, h += g[1] * .057, f += g[2] * .057, p = .4;
		} else switch (t.kind) {
			case "spot":
				e.lathe(c, l, r, [
					[.045, -.012],
					[.062, -.012],
					[.062, 0]
				], s, 14), d = new Xa(.044, .044, .008, 18), f = r - .008, p = .4;
				break;
			case "ceiling":
				d = new Ho(.17, 24, 10).scale(1, .36, 1), f = r - .045, p = .9;
				break;
			case "pendant":
				e.lathe(c, l, a, [
					[.17, -.02],
					[.13, .08],
					[.04, .15],
					[.02, .2]
				], o), e.lathe(c, l, a, [
					[.02, .19],
					[.125, .075],
					[.165, -.02]
				], {
					color: "#e9dcc0",
					room: n
				}), e.lathe(c, l, a, [[.005, .2], [.005, r - a]], o, 5), d = new Ho(.055, 14, 10), f = a + .03;
				break;
			case "wall":
				e.at(c, l, a, t.angle, () => e.box(-.045, 0, -.06, .03, .1, .12, o, .01, .5)), d = new Xa(.05, .05, .22, 16);
				break;
			case "floor":
			case "table": {
				let n = t.kind === "floor" ? 0 : Math.max(a - .45, 0), r = t.kind === "floor" ? .2 : .14;
				e.lathe(c, l, n, [
					[r * .7, 0],
					[r * .7, .02],
					[.012, .03],
					[.012, a - n - .08]
				], o, 14), d = new Xa(r * .68, r, r * 1.35, 20, 1, !0), p = .9;
				break;
			}
			case "chandelier": {
				e.lathe(c, l, a, [[.004, .1], [.004, r - a]], o, 5), e.lathe(c, l, a, [
					[.05, 0],
					[.03, .1],
					[0, .12]
				], o, 12);
				let t = [];
				for (let n = 0; n < 6; n++) {
					let r = n / 6 * Math.PI * 2, i = Math.cos(r), u = Math.sin(r);
					e.at(c, l, a, r * 180 / Math.PI, () => e.box(.17, 0, .02, .32, .016, .016, o, .005, .5)), e.lathe(c + i * .33, l + u * .33, a, [[.012, .02], [.012, .07]], s, 8), t.push(new Ho(.042, 12, 9).translate(i * .33, .1, u * .33));
				}
				d = zd(t), p = 1.1;
				break;
			}
			case "updown":
				e.at(c, l, a, t.angle, () => {
					e.box(-.05, 0, -.03, .03, .06, .06, o, .005, .5), e.box(0, 0, -.08, .075, .075, .16, o, .01, .5);
				}), d = zd([-.084, .084].map((e) => new Xa(.026, .026, .006, 14).translate(0, e, 0))), p = .45;
				break;
			case "bollard":
				e.lathe(c, l, 0, [[.055, 0], [.055, Math.max(a - .09, .02)]], o, 14), e.lathe(c, l, a + .06, [
					[0, 0],
					[.07, 0],
					[.07, .025],
					[0, .03]
				], o, 14), d = new Xa(.047, .047, .14, 14);
				break;
			case "track": {
				let n = Math.max(2, Math.round(t.length / .5)), i = [];
				e.at(c, l, 0, t.angle, () => {
					e.box(0, 0, r - .025, t.length, .035, .025, o, .004, .4);
					for (let s = 0; s < n; s++) {
						let c = ((s + .5) / n - .5) * t.length;
						e.lathe(c, 0, a, [
							[.038, 0],
							[.038, .09],
							[.012, .1],
							[.012, Math.max(r - a - .02, .1)]
						], o, 12), i.push(new Xa(.032, .032, .006, 14).translate(c, .004, 0));
					}
				}), d = zd(i), p = .35;
				break;
			}
			case "tube":
				e.at(c, l, 0, t.angle, () => e.box(0, 0, a + .02, t.length, .08, Math.max(r - a - .02, .03), s, .008, .4)), d = new Xa(.018, .018, t.length - .06, 12).rotateZ(Math.PI / 2), p = .5;
				break;
			case "string": {
				let n = Math.max(3, Math.round(t.length / .35)), r = [], i = (e) => -Math.min(.28, t.length * .07) * (1 - (e * 2 - 1) ** 2);
				e.at(c, l, a, t.angle, () => {
					for (let r = 0; r < n; r++) {
						let a = r / n, s = (r + 1) / n, c = t.length, l = [
							(a - .5) * c,
							0,
							i(a)
						], u = [
							(s - .5) * c,
							0,
							i(s)
						], d = (e, t) => [
							e[0],
							0,
							e[2] + t
						];
						for (let t of [-1, 1]) e.quad(l, u, d(l, .012), d(u, .012), [
							0,
							t,
							0
						], o, 1);
					}
				});
				for (let e = 0; e <= n; e++) r.push(new Ho(.03, 10, 8).translate((e / n - .5) * t.length, i(e / n) - .03, 0));
				d = zd(r), p = .4;
				break;
			}
			default: e.at(c, l, a, t.angle, () => e.box(0, 0, 0, t.length, .03, .015, {
				color: "#c9cacb",
				room: n
			}, .003, .4)), d = new Ya(t.length, .012, .022), p = .35, g && (m += g[0] * .016, h += g[1] * .016, f += .0075 + g[2] * .0125);
		}
		let v = this.mesh(d, "#f2eee4", [
			c,
			l,
			f - .12
		], n);
		v.name = `lamp_${t.id}`, v.position.set(m, f, h), g && _ || (v.rotation.y = -u), this.group.add(v);
		let y = new Hi(new Oi({
			map: Hf(),
			blending: 2,
			transparent: !0,
			depthWrite: !1,
			opacity: 0
		}));
		y.scale.setScalar(p), y.position.set(m + (g?.[0] ?? 0) * .02, f + (g ? g[2] : -1) * .02, h + (g?.[1] ?? 0) * .02), k(t.kind) && y.scale.set(t.length, .3, 1), this.group.add(y);
		let b, x = i(t), S = g ? [g] : t.kind === "updown" ? [[
			0,
			0,
			1
		], [
			0,
			0,
			-1
		]] : [];
		n < 0 && S.length && !k(t.kind) && x < 175 && (b = Uf(S, Math.min(x, 90) / 2 * Math.PI / 180, 1.8), b.position.set(c, a, l), b.userData.air = !0, b.renderOrder = 3, b.visible = !1, this.group.add(b)), this.lamps.push({
			lamp: t,
			room: n,
			now: [
				0,
				0,
				0
			],
			aim: [
				0,
				0,
				0
			],
			bulb: v,
			halo: y,
			rays: b,
			moving: this.moving[this.moving.length - 1]
		});
		let C = k(t.kind) ? t.length : .4;
		this.pick("lamp", t.id, C, t.kind === "floor" ? a + .2 : .42, .4, c, l, t.kind === "floor" ? a / 2 : f, u);
	}
	item(e) {
		let t = g(e, this.floor.height), r = e.angle * Math.PI / 180, i = new ur(), a = e.flip ? -1 : 1;
		i.position.set(e.x, t, e.y), i.rotation.y = -r;
		let o = (e, t, n, r) => (e.position.set(t * a, r, n), i.add(e), e), s = {
			tv: [
				.04,
				Math.min(e.d, .05) / 2 + .004,
				.02,
				e.h - .02
			],
			monitor: [
				.03,
				.019,
				e.h * .24 + .015,
				e.h - .015
			],
			tablet: [
				.024,
				e.d / 2 + .006,
				.012,
				e.h - .012
			]
		}[e.kind];
		if (s) {
			let t = document.createElement("canvas");
			t.width = 64, t.height = 36;
			let n = t.getContext("2d"), r = n.createLinearGradient(0, 0, 64, 36);
			r.addColorStop(0, "#3a6ea8"), r.addColorStop(.5, "#9cc4d8"), r.addColorStop(1, "#d99a62"), n.fillStyle = r, n.fillRect(0, 0, 64, 36);
			let [i, a, c, l] = s, u = new Yi({
				map: new Ga(t),
				color: 0,
				side: 2
			});
			o(new pa(new Vo(e.w - i, l - c), u), 0, a, (c + l) / 2), this.screens.push({
				item: e,
				material: u,
				on: !1
			});
		}
		let c = If.of(e);
		c && (o(c.mesh, 0, 0, 0), this.waves.push(c));
		let l = Rf.of(e, Hf());
		if (l) {
			for (let e of l.sprites) o(e, e.position.x, e.position.z, e.position.y);
			this.glows.push(l);
		}
		if (e.kind === "fan" || e.kind === "ceilingfan") {
			let n = new ur(), r = e.kind === "fan", i = e.w / 2, a = this.floor.rooms.findIndex((t) => !t.outdoor && w([e.x, e.y], t.points)), s = [
				e.x,
				e.y,
				t + (r ? e.h - i : .03)
			];
			for (let t = 0; t < (r ? 3 : 5); t++) {
				let o = new ur(), c = this.mesh(r ? new Ya(i * .78, i * .42, .008).translate(i * .46, 0, 0) : new Ya(i - .1, .012, .14).translate(i / 2 + .05, 0, 0), r ? "#b9c4cb" : e.color, s, a);
				c.rotation[r ? "y" : "x"] = .22, o.add(c), o.rotation[r ? "z" : "y"] = t / (r ? 3 : 5) * Math.PI * 2, n.add(o);
			}
			if (r) for (let [t, n] of [
				[i, .07],
				[i, -.03],
				[i * .55, .075],
				[.05, .08]
			]) o(this.mesh(new Uo(t, .006, 5, 30), "#d5d8da", s, a), 0, n, e.h - i);
			o(n, 0, r ? .02 : 0, r ? e.h - i : .06), this.spinners.push({
				item: e,
				group: n,
				on: !1,
				speed: r ? 14 : 5,
				axis: r ? "z" : "y"
			});
		}
		T.includes(e.kind) && this.machine(e, o, t), i.children.length && this.group.add(i), this.pick("item", e.id, e.w, Math.max(e.h, .1), Math.max(e.d, .15), e.x, e.y, t + e.h / 2, r, e.kind === "solar"), this.picks[this.picks.length - 1].userData.over = !!n[e.kind]?.over;
	}
	machine(e, t, n) {
		let { w: r, d: i, h: a } = e, o = this.floor.rooms.findIndex((t) => !t.outdoor && w([e.x, e.y], t.points)), s = document.createElement("canvas");
		s.width = 128, s.height = 48;
		let c = new Ga(s), l = new Yi({
			map: c,
			color: 328965
		}), u = e.kind === "dishwasher" ? i / 2 - .005 + .011 : i / 2 + .0075, d = (e.kind, a - .09);
		t(new pa(new Vo(Math.min(.13, r * .24), .045), l), Math.min(r * .2, .14), u, d);
		let f;
		if (e.kind !== "dishwasher") {
			f = new ur();
			let r = [
				e.x,
				e.y,
				n + a * .45
			], s = e.kind === "dryer" ? [
				"#f4f1ea",
				"#8fc3e6",
				"#f0a6b4",
				"#c9d6a3"
			] : [
				"#e5487a",
				"#3d8fd6",
				"#f2c447",
				"#f4f1ea"
			];
			s.forEach((e, t) => {
				let n = t / s.length * Math.PI * 2 + .4, i = .075, a = this.mesh(new Ya(.1, .055, .006), e, r, o);
				a.position.set(Math.cos(n) * i, Math.sin(n) * i, 0), a.rotation.z = n + .9, f.add(a);
			}), t(f, 0, i / 2 + .027, a * .45);
		}
		this.machines.push({
			item: e,
			drum: f,
			screen: l,
			canvas: s,
			texture: c,
			shown: "",
			turning: !1,
			speed: e.kind === "dryer" ? 3.2 : 4.6
		});
	}
	roofs(e) {
		let t = this.house.outside;
		this.floor.roofs.forEach((n, r) => e.at(n.x, n.y, this.floor.height + r * .004, n.angle, () => {
			let r = n.w / 2 + zf, i = n.d / 2 + zf, a = .32, o = Math.tan(n.pitch * Math.PI / 180), s = {
				mat: "roof@roof",
				color: n.color,
				room: -1
			}, c = {
				mat: "plain@roof",
				color: "#e9e7e1",
				room: -1
			}, l = {
				mat: `${t.wall === "plaster" ? "plain" : t.wall}@roof`,
				color: t.color,
				room: -1
			}, u = {
				mat: "plain@roof",
				color: "#dcdad4",
				room: -1
			}, d = (t, n, r, i, a) => {
				e.quad(t, n, r, i, a, s, .4);
				let o = (e) => [
					e[0],
					e[1],
					e[2] - .07
				];
				e.quad(o(t), o(n), o(r), o(i), [
					-a[0],
					-a[1],
					-a[2]
				], c, .8);
			}, f = i * o;
			if (n.kind === "flat") f = .1, e.box(0, 0, .01, r * 2 + .3, i * 2 + .3, .2, u, .01, .6), e.box(0, 0, .2, r * 2 + .1, i * 2 + .1, .015, {
				mat: "concrete@roof",
				color: n.color,
				room: -1
			}, .005, .6);
			else if (n.kind === "shed") {
				let t = i * 2 * o;
				d([
					-r - a,
					i + a,
					-.32 * o + .06
				], [
					r + a,
					i + a,
					-.32 * o + .06
				], [
					-r - a,
					-i - a,
					t + a * o + .06
				], [
					r + a,
					-i - a,
					t + a * o + .06
				], [
					0,
					o,
					1
				]), e.quad([
					-r,
					-i,
					0
				], [
					r,
					-i,
					0
				], [
					-r,
					-i,
					t
				], [
					r,
					-i,
					t
				], [
					0,
					-1,
					0
				], l, .3);
				for (let n of [-1, 1]) e.quad([
					n * r,
					i,
					0
				], [
					n * r,
					-i,
					0
				], [
					n * r,
					i,
					0
				], [
					n * r,
					-i,
					t
				], [
					n,
					0,
					0
				], l, .3);
				f = t * .5;
			} else {
				let t = n.kind === "hip" ? Math.min(i, r - .1) : 0, c = r + a, f = i + a, p = -.32 * o + .06, m = i * o + .06, h = t ? r - t : c;
				for (let e of [-1, 1]) d([
					-c,
					e * f,
					p
				], [
					c,
					e * f,
					p
				], [
					-h,
					0,
					m
				], [
					h,
					0,
					m
				], [
					0,
					e * o,
					1
				]);
				if (t) for (let e of [-1, 1]) d([
					e * c,
					-f,
					p
				], [
					e * c,
					f,
					p
				], [
					e * h,
					0,
					m
				], [
					e * h,
					0,
					m
				], [
					e * m / (c - h),
					0,
					1
				]);
				else for (let t of [-1, 1]) {
					e.quad([
						t * r,
						-i,
						0
					], [
						t * r,
						0,
						0
					], [
						t * r,
						-i,
						0
					], [
						t * r,
						0,
						i * o
					], [
						t,
						0,
						0
					], l, .25), e.quad([
						t * r,
						0,
						0
					], [
						t * r,
						i,
						0
					], [
						t * r,
						0,
						i * o
					], [
						t * r,
						i,
						0
					], [
						t,
						0,
						0
					], l, .25);
					for (let n of [-1, 1]) e.quad([
						t * (c + .01),
						n * f,
						p - .12
					], [
						t * (c + .01),
						0,
						m - .12
					], [
						t * (c + .01),
						n * f,
						p + .02
					], [
						t * (c + .01),
						0,
						m + .02
					], [
						t,
						0,
						0
					], u, .8);
				}
				e.box(0, 0, m - .03, h * 2, .2, .09, s, .04, .6);
				for (let t of [-1, 1]) e.box(0, t * (f + .05), p - .12, c * 2, .12, .12, {
					mat: "plain@roof",
					color: "#8d9194",
					room: -1
				}, .03, .8);
			}
			if (n.chimney) {
				let t = r * .42;
				e.box(t, 0, f * .5, .62, .5, f * .5 + .75, {
					mat: "brick@roof",
					color: "#a98577",
					room: -1
				}, .01, .3), e.box(t, 0, f + .75, .74, .62, .08, {
					mat: "concrete@roof",
					color: "#b9b6af",
					room: -1
				}, .01, .4), e.lathe(t, 0, f + .83, [
					[.1, 0],
					[.09, .22],
					[.07, .22],
					[.07, .05]
				], {
					mat: "plain@roof",
					color: "#8a5442",
					room: -1
				}, 12);
			}
		}));
	}
	ground(e) {
		let t = this.floor.rooms.flatMap((e) => e.points), n = t.map((e) => e[0]), r = t.map((e) => e[1]), i = (t.length ? Math.min(...n) : 0) - 7, a = (t.length ? Math.min(...r) : 0) - 7, o = (t.length ? Math.max(...n) : 8) + 7, s = (t.length ? Math.max(...r) : 6) + 7, c = {
			mat: "grass@ground",
			color: "#768760",
			room: -1
		}, l = (t, n, r, i, a) => e.patch([
			t,
			n,
			-.1
		], [
			r,
			0,
			0
		], [
			0,
			i,
			0
		], [
			0,
			0,
			1
		], c, [t, n], a);
		l(i, a, o - i, s - a, .45), l(i - 70, a - 70, o - i + 140, 70, 12), l(i - 70, s, o - i + 140, 70, 12), l(i - 70, a, 70, s - a, 12), l(o, a, 70, s - a, 12);
	}
	finish(e) {
		let t = [...e.parts.entries()], n = t.reduce((e, [, t]) => e + t.position.length / 3, 0), r = n + this.moving.length, i = new Float32Array(r * 3), a = new Float32Array(r * 3), o = new Int32Array(r).fill(-1);
		this.points = {
			count: r,
			position: i,
			normal: a,
			item: o
		}, this.staticCount = n, this.base = new Float32Array(r * 3), this.color = new Float32Array(r * 3), this.light = new Float32Array(r * 3), this.rooms = new Int16Array(r).fill(-1);
		let s = 0;
		for (let [e, n] of t) {
			let t = n.position.length / 3, r = s * 3, c = new Float32Array(t * 3), l = new Float32Array(t * 3);
			i.set(n.position, r), a.set(n.normal, r), this.base.set(n.color, r), this.rooms.set(n.room, s), o.set(n.item, s);
			for (let e = 0; e < t * 3; e += 3) c[e] = n.position[e], c[e + 1] = n.position[e + 2], c[e + 2] = n.position[e + 1], l[e] = n.normal[e], l[e + 1] = n.normal[e + 2], l[e + 2] = n.normal[e + 1];
			let u = new _i(), d = new ei(this.color.subarray(r, r + t * 3), 3);
			u.setAttribute("position", new ei(c, 3)), u.setAttribute("uv", new ei(new Float32Array(n.uv), 2)), u.setAttribute("color", d), u.setIndex(n.index);
			let f = new pa(u, new Yi({
				vertexColors: !0,
				map: Of(e),
				side: e === "leaves" || e === "glass" || e.endsWith("@roof") ? 2 : 0,
				...e === "glass" ? {
					transparent: !0,
					opacity: .24,
					depthWrite: !1
				} : {}
			}));
			this.attributes.push(d), this.group.add(f), this.layers.push({
				mesh: f,
				layer: e.split("@")[1] || "",
				start: s
			}), s += t;
		}
		this.moving.forEach((e, t) => {
			i.set(e.at, (n + t) * 3), this.base.set(e.color, (n + t) * 3), this.rooms[n + t] = e.room;
		});
		let c = {
			...this.points,
			count: n
		}, l = new Float32Array(r).fill(1);
		this.free = l, e.cell > .3 || this.patient ? l.fill(.9, 0, n) : l.set(nf(this.walls, this.blocks, c)), e.cell <= .3 && this.patient && (this.corners = rf(this.walls, this.blocks, c));
	}
	plain() {
		for (let e of this.openings) e.closed = 0, e.closed2 = 0, e.open = 0, e.show();
		let e = new Map(this.moving.map((e) => [e.material, e.color])), t = (t) => {
			let n = e.get(t), r = new es({
				map: t.map,
				side: t.side,
				vertexColors: t.vertexColors,
				transparent: t.transparent,
				opacity: t.opacity,
				roughness: .9,
				metalness: 0
			});
			return n ? r.color.setRGB(...n) : r.color.copy(t.color), r;
		}, n = (e) => {
			if (e.isSprite || e.userData.air || this.picks.includes(e)) return;
			let r = this.layers.find((t) => t.mesh === e)?.layer;
			if (r === "cut" || r === "ground") return;
			let i, a = e;
			if (a.isMesh) {
				let n = a.geometry.clone(), r = this.layers.find((t) => t.mesh === e)?.start;
				if (r !== void 0) {
					let e = n.attributes.position.count, t = new Float32Array(e * 3);
					for (let n = 0; n < e; n++) {
						let e = (r + n) * 3;
						t.set([
							this.points.normal[e],
							this.points.normal[e + 2],
							this.points.normal[e + 1]
						], n * 3);
					}
					n.setAttribute("color", new ei(this.base.slice(r * 3, (r + e) * 3), 3)), n.setAttribute("normal", new ei(t, 3));
				}
				i = new pa(n, Array.isArray(a.material) ? a.material.map(t) : t(a.material));
			} else i = new ur();
			i.name = r === "inside" ? "ceiling" : r || e.name, i.position.copy(e.position), i.rotation.copy(e.rotation), i.scale.copy(e.scale);
			for (let t of e.children) {
				let e = n(t);
				e && i.add(e);
			}
			return i;
		};
		return n(this.group);
	}
	show(e) {
		this.view = e;
		for (let t of this.hazes) t.group.visible = e === "cut" && !!this.lastSource && this.lastSource.quality(t.room) > 0;
		for (let { mesh: t, layer: n } of this.layers) t.visible = !n || (n === "cut" ? e === "cut" : e !== "cut");
	}
	aim(e) {
		this.lastSource = e;
		for (let t of this.lamps) {
			let { level: n, color: r } = e.light(t.lamp);
			t.aim = r.map((e) => e * n);
		}
		for (let t of this.openings) t.closedAim = e.cover(t.placed.opening, 0), t.closed2Aim = e.cover(t.placed.opening, 1), t.openAim = e.open(t.placed.opening);
		for (let t of [...this.screens, ...this.spinners]) t.on = e.on(t.item);
		for (let t of this.waves) t.set(e.air(t.item));
		for (let t of this.glows) t.set(e.on(t.item));
		for (let t of this.machines) this.display(t, e.machine(t.item));
		for (let t of this.hazes) {
			let n = e.quality(t.room);
			t.group.visible = n > 0 && this.view === "cut", t.material.color.set(n > 1 ? 15026253 : 14717743), t.material.opacity = n > 1 ? .11 : .08;
		}
		if (this.sunNow = e.sun(), this.skyNow = e.weather?.() ?? Od, !this.started) {
			this.started = !0;
			for (let e of this.lamps) e.now = [...e.aim];
			for (let e of this.openings) e.closed = e.closedAim, e.closed2 = e.closed2Aim, e.open = e.openAim, e.show();
			this.compose(!0);
		}
	}
	stir(e, t) {
		let n = !1;
		for (let r of [...this.waves, ...this.glows]) n = r.step(e, t) || n;
		if (!t) for (let t of this.machines) t.turning && t.drum && (t.drum.rotation.z = (t.drum.rotation.z - e * t.speed) % (Math.PI * 2), n = !0);
		if (!t) for (let { group: t, on: r, speed: i, axis: a } of this.spinners) r && (t.rotation[a] = (t.rotation[a] + e * i) % (Math.PI * 2), n = !0);
		return n;
	}
	display(e, t) {
		let n = t.stage !== "off", r = t.stage === "run" || t.stage === "pause" || t.stage === "wait" ? t.left === void 0 ? t.stage === "pause" ? "II" : "- -" : `${Math.floor(t.left / 60)}:${String(Math.round(t.left % 60)).padStart(2, "0")}` : t.stage === "done" ? "End" : t.stage === "error" ? "Err" : n ? "- -" : "";
		if (e.turning = t.stage === "run", e.screen.color.setScalar(n ? 1 : .02), r === e.shown) return;
		e.shown = r;
		let i = e.canvas.getContext("2d");
		i.fillStyle = "#0d0f12", i.fillRect(0, 0, 128, 48), n && (i.fillStyle = t.stage === "error" ? "#ff5a4f" : t.stage === "done" ? "#7ee08a" : "#ffb547", i.font = "bold 34px ui-monospace, Menlo, Consolas, monospace", i.textAlign = "center", i.textBaseline = "middle", i.fillText(r, 64, 26), t.stage === "run" && i.fillRect(8, 40, Math.max(4, 112 * (t.progress ?? 0) / 100), 4)), e.texture.needsUpdate = !0;
	}
	step(e) {
		let t = !1, n = !1, r = !1;
		for (let r of this.lamps) for (let i = 0; i < 3; i++) {
			let a = r.aim[i] - r.now[i];
			a && (n = !0, Math.abs(a) < .01 ? r.now[i] = r.aim[i] : (r.now[i] += a * Math.min(e * 9, 1), t = !0));
		}
		for (let n of this.openings) for (let [i, a, o] of [
			[
				"closed",
				"closedAim",
				.45
			],
			[
				"closed2",
				"closed2Aim",
				.45
			],
			[
				"open",
				"openAim",
				1.6
			]
		]) {
			let s = n[a] - n[i];
			s && (n[i] = Math.abs(s) <= o * e ? n[a] : n[i] + Math.sign(s) * o * e, r = !0, n.show(), n[i] !== n[a] && (t = !0));
		}
		r && (this.stale = !0);
		let i = this.stale && !this.openings.some((e) => e.closed !== e.closedAim || e.closed2 !== e.closed2Aim || e.open !== e.openAim);
		if (i) {
			for (let e of this.lamps) e.old = !0, e.job = void 0;
			this.stale = !1;
		}
		return (r && performance.now() - this.sunAt > 90 || i) && (this.sunKey = "", this.sunOld = !0, this.sunAt = performance.now()), (n || r || i || this.sunKey !== this.keyOfSun()) && this.compose(i), t;
	}
	get dark() {
		return this.started && (!!this.corners || !!this.sunJob || this.lamps.some((e) => this.waits(e)));
	}
	waits(e) {
		return (!e.reach || !!e.old) && e.now.some((e) => e > .002);
	}
	shineOf(e) {
		return ef(Ud(e.lamp, this.floor.height, e.room >= 0), this.walls, this.blocks, this.points);
	}
	work(e) {
		let t = performance.now() + e, n = this.fresh;
		for (; this.dark && performance.now() < t;) {
			let e = t - performance.now();
			if (this.corners) this.corners(e) && (this.free.set(this.corners.out), this.corners = void 0, n = !0);
			else if (this.sunJob) {
				let t = this.sunJob(e);
				t && (this.sun = t, this.sunJob = void 0, this.sunDirection = this.jobDirection, n = !0);
			} else {
				let t = this.lamps.find((e) => this.waits(e)), r = (t.job ??= this.shineOf(t))(e);
				r && (t.reach = r, t.old = !1, t.job = void 0, n = !0);
			}
		}
		return n && (!this.dark || performance.now() - this.shownAt > 500) ? (this.compose(!1), n = !1, this.shownAt = performance.now(), this.fresh = !1, !0) : (this.fresh = n, !1);
	}
	keyOfSun() {
		return `${Math.round(this.sunNow.elevation)}/${Math.round(this.sunNow.azimuth / 2)}/${Math.round(Id(this.skyNow) * 20)}/${Math.round(Ld(this.skyNow) * 20)}/${Math.round(this.skyNow.snow * 10)}`;
	}
	windows() {
		let t = new Float32Array(this.floor.rooms.length);
		for (let { placed: e, closed: n, closed2: r, open: i } of this.openings) {
			let a = e.opening;
			if (!e.run.exterior || b(a.kind) && a.kind !== "frontdoor" && i < .4) continue;
			let o = y(a), s = a.kind === "garage" ? i : a.kind === "frontdoor" ? Math.max(i, .3) : (o[0] ? uf(o[0].kind, n) : 1) * (o[1] ? uf(o[1].kind, r) : 1), c = this.floor.rooms.findIndex((t) => !t.outdoor && w([e.x - e.run.out[0] * .3, e.y - e.run.out[1] * .3], t.points));
			c >= 0 && (t[c] += (e.to - e.from) * a.height * s);
		}
		let n = this.floor.rooms.map((n, r) => Math.min(1, t[r] / Math.max(Math.abs(e(n.points)) * .12, .5)));
		for (let { placed: e, open: t } of this.openings) {
			if (e.run.exterior || t < .4) continue;
			let r = [.3, -.3].map((t) => this.floor.rooms.findIndex((n) => !n.outdoor && w([e.x + e.run.out[0] * t, e.y + e.run.out[1] * t], n.points)));
			if (r.includes(-1)) continue;
			let i = Math.min(.7, (e.to - e.from) * .4), [a, o] = [n[r[0]], n[r[1]]];
			n[r[0]] = Math.max(a, o * i), n[r[1]] = Math.max(o, a * i);
		}
		return n;
	}
	compose(t) {
		let { light: n, base: r, color: i, points: a, rooms: o, free: s } = this, c = of(this.sunNow.elevation).map((e) => .07 + e * .95 * Ld(this.skyNow)), l = this.windows(), u = a.count, d = a.normal, f = this.floor.rooms.map((e, t) => of(this.sunNow.elevation, l[t]).slice());
		for (let t of this.lamps) if (t.now.some((e) => e > .002) && (!this.patient && this.waits(t) && (t.reach = this.shineOf(t)(Infinity), t.old = !1), t.room >= 0)) {
			let n = this.floor.rooms[t.room].points, r = Math.abs(e(n)), i = n.reduce((e, t, r) => e + Math.hypot(n[(r + 1) % n.length][0] - t[0], n[(r + 1) % n.length][1] - t[1]), 0), a = af(t.lamp.lumen, r * 2 + i * this.floor.height);
			for (let e = 0; e < 3; e++) f[t.room][e] += a * t.now[e] * 1.6;
		}
		for (let { item: e, on: t } of this.screens) if (t) {
			let t = this.floor.rooms.findIndex((t) => !t.outdoor && w([e.x, e.y], t.points));
			t >= 0 && (f[t][0] += .015, f[t][1] += .022, f[t][2] += .035);
		}
		for (let e = 0, t = 0; e < u; e++, t += 3) {
			let r = o[e] === -2 ? Bf : o[e] < 0 ? c : f[o[e]], i = .86 + .1 * d[t + 2] + .05 * d[t] - .03 * d[t + 1], a = s[e] * i;
			n[t] = r[0] * a, n[t + 1] = r[1] * a, n[t + 2] = r[2] * a;
		}
		for (let { reach: e, now: t } of this.lamps) if (e && t.some((e) => e > .002)) for (let r = 0; r < e.index.length; r++) {
			let i = e.index[r] * 3, a = e.value[r];
			n[i] += a * t[0], n[i + 1] += a * t[1], n[i + 2] += a * t[2];
		}
		let p = this.keyOfSun(), m = p.split("/").slice(0, 2).join("/");
		if (this.sunKey = p, this.sunDirection !== m || !this.sun || this.sunOld) {
			let e = this.sunNow.elevation * Math.PI / 180, t = (this.sunNow.azimuth - this.house.north) * Math.PI / 180;
			this.sunJob || (this.sunJob = tf([
				Math.sin(t) * Math.cos(e),
				-Math.cos(t) * Math.cos(e),
				Math.sin(e)
			], this.walls, this.blocks, a, this.floor.height, this.indoors), this.jobDirection = m, this.sunOld = !1), this.patient || (this.sun = this.sunJob(Infinity), this.sunJob = void 0, this.sunDirection = m);
		}
		let h = Id(this.skyNow), g = sf(this.sunNow.elevation).map((e) => e * h);
		if (g[0] > .003 && this.sun) for (let e = 0; e < this.sun.index.length; e++) {
			let t = this.sun.index[e] * 3, r = this.sun.value[e];
			n[t] += r * g[0], n[t + 1] += r * g[1], n[t + 2] += r * g[2];
		}
		for (let e = 0; e < u * 3; e++) i[e] = r[e] * n[e];
		let _ = this.skyNow.snow > .25 ? Math.min(this.skyNow.snow * 1.15, .92) : 0;
		if (_) for (let e = 0, t = 0; e < u; e++, t += 3) {
			let r = o[e], a = d[t + 2];
			if (a < .55 || r >= 0 && !this.floor.rooms[r]?.outdoor || r === -2) continue;
			let s = _ * Math.min((a - .55) / .3, 1);
			for (let e = 0; e < 3; e++) i[t + e] = i[t + e] * (1 - s) + .93 * n[t + e] * s;
		}
		for (let e of this.attributes) e.needsUpdate = !0;
		this.moving.forEach((e, t) => {
			let n = (this.staticCount + t) * 3;
			e.material.color.setRGB(i[n] * 1.15, i[n + 1] * 1.15, i[n + 2] * 1.15);
		});
		for (let { now: e, bulb: t, halo: n, lamp: r, rays: i } of this.lamps) {
			let a = Math.max(...e);
			if (a > .004) {
				let r = .55 + .75 * Math.min(a, 1), i = Math.max(...e);
				t.material.color.setRGB(e[0] / i * r, e[1] / i * r, e[2] / i * r), n.material.color.setRGB(e[0] / i, e[1] / i, e[2] / i);
			}
			n.material.opacity = Math.min(a, 1) * (k(r.kind) ? .25 : .5), n.visible = a > .004, i && (i.material.uniforms.color.value.copy(n.material.color), i.material.uniforms.strength.value = Math.min(a, 1) * .5, i.visible = a > .004);
		}
		for (let { color: e, own: t, bulbs: n, step: r } of this.shades) {
			let i = e.array, a = i.length / 3 / 49, o = n[0].lamp.z + n[n.length - 1].lamp.z, s = [
				t.color.r,
				t.color.g,
				t.color.b
			], c = n[0].lamp.z - n[n.length - 1].lamp.z + r;
			for (let e = 0; e < 49; e++) {
				let t = o / 2 + c / 2 - e / 48 * c, l = s.map((e) => Math.min(e * .5, .3));
				for (let { lamp: e, now: i } of n) {
					let n = Math.max(...i);
					if (n < .004) continue;
					let a = (t - e.z) / Math.max(r, .16), o = Math.min(n, 1) * (.07 + .62 * Math.exp(-a * a * 3.2));
					for (let e = 0; e < 3; e++) l[e] += i[e] / n * o;
				}
				for (let t = 0; t < a; t++) for (let n = 0; n < 3; n++) i[(e * a + t) * 3 + n] = l[n];
			}
			e.needsUpdate = !0;
		}
		for (let { material: e, on: t } of this.screens) e.color.setScalar(t ? .95 : .012);
	}
	lightOn(e, t, n = 0) {
		let r = 0, i = Infinity;
		for (let a = 0, o = 0; a < this.staticCount; a++, o += 3) {
			let a = this.points.position, s = Math.hypot(a[o] - e, a[o + 1] - t, a[o + 2] - n);
			s < i && (i = s, r = o);
		}
		return [
			this.light[r],
			this.light[r + 1],
			this.light[r + 2]
		];
	}
	get size() {
		return this.staticCount;
	}
	dispose() {
		this.group.traverse((e) => {
			let t = e;
			t.geometry?.dispose?.();
			for (let e of [t.material].flat()) e && (e.map && e.map.isCanvasTexture && !this.layers.some((e) => e.mesh === t) && e.map !== Vf && e.map.dispose(), e.dispose());
		}), this.group.removeFromParent();
	}
}, Kf = (e) => "#" + [
	1,
	3,
	5
].map((t) => Math.min(255, Math.round(parseInt(e.slice(t, t + 2), 16) * 1.9 + 20)).toString(16).padStart(2, "0")).join(""), qf = (e) => [
	"light",
	"switch",
	"input_boolean",
	"group"
].includes(e.split(".")[0]), Jf = (e, t) => e.area && t?.areas?.[e.area]?.name || e.name, Yf = (t, n) => t.rooms.filter((e) => w(n, e.points)).sort((t, n) => Math.abs(e(t.points)) - Math.abs(e(n.points)))[0];
function Xf(e) {
	let t = e?.attributes.entity_id;
	return Array.isArray(t) ? t.filter((e) => typeof e == "string") : [];
}
var Zf = (e) => Object.values(e).filter((e) => !!e && [
	"light",
	"switch",
	"group"
].includes(e.entity_id.split(".")[0]) && (Xf(e).some(qf) || !!e.attributes.is_hue_group || !!e.attributes.is_deconz_group)).sort((t, n) => m(e, t.entity_id).localeCompare(m(e, n.entity_id))), Qf = (e) => `group:${e.id}`;
function $f(e, t, n) {
	if (!e.startsWith("group:")) return {
		ref: e,
		name: m(n, e),
		entities: [e],
		group: Xf(n[e]).length > 0,
		own: !1
	};
	let r = t.groups?.find((t) => Qf(t) === e);
	return r && {
		ref: e,
		name: r.name,
		entities: r.entities,
		group: !0,
		own: !0
	};
}
function ep(e, t, n, r, i) {
	let a = t.lamps.filter((n) => Yf(t, [n.x, n.y])?.id === e.id).flatMap(x), o = e.area ? Object.entries(i?.entities || {}).filter(([t, n]) => n && t.startsWith("light.") && r[t] && !n.hidden && !n.entity_category && (n.area_id || n.device_id && i?.devices?.[n.device_id]?.area_id) === e.area).map(([e]) => e).sort((e, t) => m(r, e).localeCompare(m(r, t))) : [], s = [.../* @__PURE__ */ new Set([...a, ...o])], c = new Set(s.flatMap((e) => Xf(r[e])));
	s = s.filter((e) => !c.has(e));
	for (let e of n.groups || []) if (e.entities.length > 1 && e.entities.every((e) => s.includes(e))) {
		let t = s.findIndex((t) => e.entities.includes(t));
		s[t] = Qf(e), s = s.filter((t) => !e.entities.includes(t));
	}
	return s;
}
var tp = (e, t, n, r, i) => (e.lights || ep(e, t, n, r, i)).map((e) => $f(e, n, r)).filter((e) => !!e);
function np(e, t) {
	let n = e.entities.map((e) => t[e]).filter((e) => e?.state === "on"), r = n.filter((e) => typeof e.attributes.brightness == "number"), i = e.entities.filter((e) => e.startsWith("light.") && (t[e]?.attributes.supported_color_modes || []).some((e) => e !== "onoff"));
	return {
		on: n.length > 0,
		gone: e.entities.every((e) => j(t, e)),
		dimmable: i,
		level: n.length ? r.length ? Math.max(1, Math.round(r.reduce((e, t) => e + t.attributes.brightness, 0) / r.length / 2.55)) : 100 : 0
	};
}
// node_modules/three/examples/jsm/controls/OrbitControls.js
var rp = { type: "change" }, ip = { type: "start" }, ap = { type: "end" }, op = new Ji(), sp = new Ti(), cp = Math.cos(70 * dn.DEG2RAD), lp = new G(), up = 2 * Math.PI, dp = {
	NONE: -1,
	ROTATE: 0,
	DOLLY: 1,
	PAN: 2,
	TOUCH_ROTATE: 3,
	TOUCH_PAN: 4,
	TOUCH_DOLLY_PAN: 5,
	TOUCH_DOLLY_ROTATE: 6
}, fp = 1e-6, pp = class extends lc {
	constructor(e, t = null) {
		super(e, t), this.state = dp.NONE, this.target = new G(), this.cursor = new G(), this.minDistance = 0, this.maxDistance = Infinity, this.minZoom = 0, this.maxZoom = Infinity, this.minTargetRadius = 0, this.maxTargetRadius = Infinity, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -Infinity, this.maxAzimuthAngle = Infinity, this.enableDamping = !1, this.dampingFactor = .05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = {
			LEFT: "ArrowLeft",
			UP: "ArrowUp",
			RIGHT: "ArrowRight",
			BOTTOM: "ArrowDown"
		}, this.mouseButtons = {
			LEFT: F.ROTATE,
			MIDDLE: F.DOLLY,
			RIGHT: F.PAN
		}, this.touches = {
			ONE: ne.ROTATE,
			TWO: ne.DOLLY_PAN
		}, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "", this._domElementKeyEvents = null, this._lastPosition = new G(), this._lastQuaternion = new fn(), this._lastTargetPosition = new G(), this._quat = new fn().setFromUnitVectors(e.up, new G(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new cc(), this._sphericalDelta = new cc(), this._scale = 1, this._panOffset = new G(), this._rotateStart = new W(), this._rotateEnd = new W(), this._rotateDelta = new W(), this._panStart = new W(), this._panEnd = new W(), this._panDelta = new W(), this._dollyStart = new W(), this._dollyEnd = new W(), this._dollyDelta = new W(), this._dollyDirection = new G(), this._mouse = new W(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = hp.bind(this), this._onPointerDown = mp.bind(this), this._onPointerUp = gp.bind(this), this._onContextMenu = Cp.bind(this), this._onMouseWheel = yp.bind(this), this._onKeyDown = bp.bind(this), this._onTouchStart = xp.bind(this), this._onTouchMove = Sp.bind(this), this._onMouseDown = _p.bind(this), this._onMouseMove = vp.bind(this), this._interceptControlDown = wp.bind(this), this._interceptControlUp = Tp.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
	}
	set cursorStyle(e) {
		this._cursorStyle = e, e === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "";
	}
	get cursorStyle() {
		return this._cursorStyle;
	}
	connect(e) {
		super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, {
			passive: !0,
			capture: !0
		}), this.domElement.style.touchAction = "none";
	}
	disconnect() {
		this.state = dp.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }), this._controlActive = !1, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this._cursorStyle === "grab" && (this.domElement.style.cursor = "");
	}
	dispose() {
		this.disconnect();
	}
	getPolarAngle() {
		return this._spherical.phi;
	}
	getAzimuthalAngle() {
		return this._spherical.theta;
	}
	getDistance() {
		return this.object.position.distanceTo(this.target);
	}
	listenToKeyEvents(e) {
		e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
	}
	stopListenToKeyEvents() {
		this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
	}
	saveState() {
		this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
	}
	reset() {
		this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0), this.object.updateProjectionMatrix(), this.dispatchEvent(rp), this.update(), this.state = dp.NONE;
	}
	pan(e, t) {
		this._pan(e, t), this.update();
	}
	dollyIn(e) {
		this._dollyIn(e), this.update();
	}
	dollyOut(e) {
		this._dollyOut(e), this.update();
	}
	rotateLeft(e) {
		this._rotateLeft(e), this.update();
	}
	rotateUp(e) {
		this._rotateUp(e), this.update();
	}
	update(e = null) {
		let t = this.object.position;
		lp.copy(t).sub(this.target), lp.applyQuaternion(this._quat), this._spherical.setFromVector3(lp), this.autoRotate && this.state === dp.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
		let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
		isFinite(n) && isFinite(r) && (n < -Math.PI ? n += up : n > Math.PI && (n -= up), r < -Math.PI ? r += up : r > Math.PI && (r -= up), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
		let i = !1;
		if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
		else {
			let e = this._spherical.radius;
			this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), i = e != this._spherical.radius;
		}
		if (lp.setFromSpherical(this._spherical), lp.applyQuaternion(this._quatInverse), t.copy(this.target).add(lp), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
			let e = null;
			if (this.object.isPerspectiveCamera) {
				let t = lp.length();
				e = this._clampDistance(t * this._scale);
				let n = t - e;
				this.object.position.addScaledVector(this._dollyDirection, n), this.object.updateMatrixWorld(), i = !!n;
			} else if (this.object.isOrthographicCamera) {
				let t = new G(this._mouse.x, this._mouse.y, 0);
				t.unproject(this.object);
				let n = this.object.zoom;
				this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), i = n !== this.object.zoom;
				let r = new G(this._mouse.x, this._mouse.y, 0);
				r.unproject(this.object), this.object.position.sub(r).add(t), this.object.updateMatrixWorld(), e = lp.length();
			} else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
			e !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position) : (op.origin.copy(this.object.position), op.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(op.direction)) < cp ? this.object.lookAt(this.target) : (sp.setFromNormalAndCoplanarPoint(this.object.up, this.target), op.intersectPlane(sp, this.target))));
		} else if (this.object.isOrthographicCamera) {
			let e = this.object.zoom;
			this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), e !== this.object.zoom && (this.object.updateProjectionMatrix(), i = !0);
		}
		return this._scale = 1, this._performCursorZoom = !1, i || this._lastPosition.distanceToSquared(this.object.position) > fp || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > fp || this._lastTargetPosition.distanceToSquared(this.target) > fp ? (this.dispatchEvent(rp), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
	}
	_getAutoRotationAngle(e) {
		return e === null ? up / 60 / 60 * this.autoRotateSpeed : up / 60 * this.autoRotateSpeed * e;
	}
	_getZoomScale(e) {
		let t = Math.abs(e * .01);
		return .95 ** (this.zoomSpeed * t);
	}
	_rotateLeft(e) {
		this._sphericalDelta.theta -= e;
	}
	_rotateUp(e) {
		this._sphericalDelta.phi -= e;
	}
	_panLeft(e, t) {
		lp.setFromMatrixColumn(t, 0), lp.multiplyScalar(-e), this._panOffset.add(lp);
	}
	_panUp(e, t) {
		this.screenSpacePanning === !0 ? lp.setFromMatrixColumn(t, 1) : (lp.setFromMatrixColumn(t, 0), lp.crossVectors(this.object.up, lp)), lp.multiplyScalar(e), this._panOffset.add(lp);
	}
	_pan(e, t) {
		let n = this.domElement;
		if (this.object.isPerspectiveCamera) {
			let r = this.object.position;
			lp.copy(r).sub(this.target);
			let i = lp.length();
			i *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * i / n.clientHeight, this.object.matrix), this._panUp(2 * t * i / n.clientHeight, this.object.matrix);
		} else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
	}
	_dollyOut(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_dollyIn(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_updateZoomParameters(e, t) {
		if (!this.zoomToCursor) return;
		this._performCursorZoom = !0;
		let n = this.domElement.getBoundingClientRect(), r = e - n.left, i = t - n.top, a = n.width, o = n.height;
		this._mouse.x = r / a * 2 - 1, this._mouse.y = -(i / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
	}
	_clampDistance(e) {
		return Math.max(this.minDistance, Math.min(this.maxDistance, e));
	}
	_handleMouseDownRotate(e) {
		this._rotateStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownDolly(e) {
		this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownPan(e) {
		this._panStart.set(e.clientX, e.clientY);
	}
	_handleMouseMoveRotate(e) {
		this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(up * this._rotateDelta.x / t.clientHeight), this._rotateUp(up * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
	}
	_handleMouseMoveDolly(e) {
		this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = !0, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update();
	}
	_handleMouseMovePan(e) {
		this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
	}
	_handleMouseWheel(e) {
		this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
	}
	_handleKeyDown(e) {
		let t = !1;
		switch (e.code) {
			case this.keys.UP:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(up * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = !0;
				break;
			case this.keys.BOTTOM:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-up * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = !0;
				break;
			case this.keys.LEFT:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(up * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = !0;
				break;
			case this.keys.RIGHT: e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-up * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = !0;
		}
		t && (e.preventDefault(), this.update());
	}
	_handleTouchStartRotate(e) {
		if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateStart.set(n, r);
		}
	}
	_handleTouchStartPan(e) {
		if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panStart.set(n, r);
		}
	}
	_handleTouchStartDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyStart.set(0, i);
	}
	_handleTouchStartDollyPan(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
	}
	_handleTouchStartDollyRotate(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
	}
	_handleTouchMoveRotate(e) {
		if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateEnd.set(n, r);
		}
		this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(up * this._rotateDelta.x / t.clientHeight), this._rotateUp(up * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
	}
	_handleTouchMovePan(e) {
		if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panEnd.set(n, r);
		}
		this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
	}
	_handleTouchMoveDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyEnd.set(0, i), this._dollyDelta.set(0, (this._dollyEnd.y / this._dollyStart.y) ** +this.zoomSpeed), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
		let a = (e.pageX + t.x) * .5, o = (e.pageY + t.y) * .5;
		this._updateZoomParameters(a, o);
	}
	_handleTouchMoveDollyPan(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
	}
	_handleTouchMoveDollyRotate(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
	}
	_addPointer(e) {
		this._pointers.push(e.pointerId);
	}
	_removePointer(e) {
		delete this._pointerPositions[e.pointerId];
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
			this._pointers.splice(t, 1);
			return;
		}
	}
	_isTrackingPointer(e) {
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
		return !1;
	}
	_trackPointer(e) {
		let t = this._pointerPositions[e.pointerId];
		t === void 0 && (t = new W(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
	}
	_getSecondPointerPosition(e) {
		let t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
		return this._pointerPositions[t];
	}
	_customWheelEvent(e) {
		let t = e.deltaMode, n = {
			clientX: e.clientX,
			clientY: e.clientY,
			deltaY: e.deltaY
		};
		switch (t) {
			case 1:
				n.deltaY *= 16;
				break;
			case 2: n.deltaY *= 100;
		}
		return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
	}
};
function mp(e) {
	this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(e.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), this._isTrackingPointer(e) || (this._addPointer(e), e.pointerType === "touch" ? this._onTouchStart(e) : this._onMouseDown(e), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function hp(e) {
	this.enabled !== !1 && (e.pointerType === "touch" ? this._onTouchMove(e) : this._onMouseMove(e));
}
function gp(e) {
	switch (this._removePointer(e), this._pointers.length) {
		case 0:
			this.domElement.releasePointerCapture(e.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(ap), this.state = dp.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
			break;
		case 1:
			let t = this._pointers[0], n = this._pointerPositions[t];
			this._onTouchStart({
				pointerId: t,
				pageX: n.x,
				pageY: n.y
			});
	}
}
function _p(e) {
	let t;
	switch (e.button) {
		case 0:
			t = this.mouseButtons.LEFT;
			break;
		case 1:
			t = this.mouseButtons.MIDDLE;
			break;
		case 2:
			t = this.mouseButtons.RIGHT;
			break;
		default: t = -1;
	}
	switch (t) {
		case F.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseDownDolly(e), this.state = dp.DOLLY;
			break;
		case F.ROTATE:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = dp.PAN;
			} else {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = dp.ROTATE;
			}
			break;
		case F.PAN:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = dp.ROTATE;
			} else {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = dp.PAN;
			}
			break;
		default: this.state = dp.NONE;
	}
	this.state !== dp.NONE && this.dispatchEvent(ip);
}
function vp(e) {
	switch (this.state) {
		case dp.ROTATE:
			if (this.enableRotate === !1) return;
			this._handleMouseMoveRotate(e);
			break;
		case dp.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseMoveDolly(e);
			break;
		case dp.PAN:
			if (this.enablePan === !1) return;
			this._handleMouseMovePan(e);
	}
}
function yp(e) {
	this.enabled !== !1 && this.enableZoom !== !1 && this.state === dp.NONE && (e.preventDefault(), this.dispatchEvent(ip), this._handleMouseWheel(this._customWheelEvent(e)), this.dispatchEvent(ap));
}
function bp(e) {
	this.enabled !== !1 && this._handleKeyDown(e);
}
function xp(e) {
	switch (this._trackPointer(e), this._pointers.length) {
		case 1:
			switch (this.touches.ONE) {
				case ne.ROTATE:
					if (this.enableRotate === !1) {
						this.state = dp.NONE;
						break;
					}
					this._handleTouchStartRotate(e), this.state = dp.TOUCH_ROTATE;
					break;
				case ne.PAN:
					if (this.enablePan === !1) {
						this.state = dp.NONE;
						break;
					}
					this._handleTouchStartPan(e), this.state = dp.TOUCH_PAN;
					break;
				default: this.state = dp.NONE;
			}
			break;
		case 2:
			switch (this.touches.TWO) {
				case ne.DOLLY_PAN:
					if (this.enableZoom === !1 && this.enablePan === !1) return;
					this._handleTouchStartDollyPan(e), this.state = dp.TOUCH_DOLLY_PAN;
					break;
				case ne.DOLLY_ROTATE:
					if (this.enableZoom === !1 && this.enableRotate === !1) return;
					this._handleTouchStartDollyRotate(e), this.state = dp.TOUCH_DOLLY_ROTATE;
					break;
				default: this.state = dp.NONE;
			}
			break;
		default: this.state = dp.NONE;
	}
	this.state !== dp.NONE && this.dispatchEvent(ip);
}
function Sp(e) {
	switch (this._trackPointer(e), this.state) {
		case dp.TOUCH_ROTATE:
			if (this.enableRotate === !1) return;
			this._handleTouchMoveRotate(e), this.update();
			break;
		case dp.TOUCH_PAN:
			if (this.enablePan === !1) return;
			this._handleTouchMovePan(e), this.update();
			break;
		case dp.TOUCH_DOLLY_PAN:
			if (this.enableZoom === !1 && this.enablePan === !1) return;
			this._handleTouchMoveDollyPan(e), this.update();
			break;
		case dp.TOUCH_DOLLY_ROTATE:
			if (this.enableZoom === !1 && this.enableRotate === !1) return;
			this._handleTouchMoveDollyRotate(e), this.update();
			break;
		default: this.state = dp.NONE;
	}
}
function Cp(e) {
	this.enabled !== !1 && e.preventDefault();
}
function wp(e) {
	e.key === "Control" && (this._controlActive = !0, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
function Tp(e) {
	e.key === "Control" && (this._controlActive = !1, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
// src/weather-fx.ts
var Ep = 16, Dp = (e, t) => e + Math.random() * (t - e), Op = class {
	constructor(e = 2600, t = 1800) {
		this.maxDrops = e, this.maxFlakes = t, this.group = new ur(), this.box = {
			x0: -10,
			x1: 10,
			z0: -10,
			z1: 10
		}, this.indoors = () => !1, this.north = 0, this.wind = [0, 0], this.next = 3, this.flashLeft = 0, this.time = 0, this.flash = 0, this.drops = new Float32Array(e * 6), this.flakes = new Float32Array(t * 3), this.seeds = new Float32Array(t);
		let n = new _i();
		n.setAttribute("position", new ei(this.drops, 3)), this.rain = new Fa(n, new Ca({
			color: 13161698,
			transparent: !0,
			opacity: .5,
			depthWrite: !1,
			fog: !0
		}));
		let r = new _i();
		r.setAttribute("position", new ei(this.flakes, 3)), this.snow = new Va(r, new Ia({
			color: 16777215,
			size: .09,
			map: kp(),
			transparent: !0,
			depthWrite: !1,
			alphaTest: .02,
			fog: !0
		}));
		let i = new _i();
		i.setAttribute("position", new ei(/* @__PURE__ */ new Float32Array(180), 3)), this.bolt = new Fa(i, new Ca({
			color: 15660031,
			transparent: !0,
			opacity: 1,
			blending: 2,
			depthWrite: !1,
			fog: !1
		}));
		for (let e of [
			this.rain,
			this.snow,
			this.bolt
		]) e.frustumCulled = !1, e.visible = !1, e.renderOrder = 5, this.group.add(e);
	}
	place(e, t, n) {
		this.box = e, this.indoors = t, this.north = n, this.fill();
	}
	set(e, t) {
		let n = this.sky;
		this.sky = e, this.wind = Rd(e, this.north), n && n.rain === e.rain && n.snow === e.snow || this.fill(), this.rain.material.color.set(new J(13161698).multiplyScalar(1 - t * .6)), this.rain.material.opacity = .32 + e.rain * .3, this.snow.material.size = e.hail ? .08 : .17, this.snow.material.color.set(new J(16777215).multiplyScalar(1 - t * .45)), e.storm || (this.flash = 0, this.bolt.visible = !1);
	}
	get moving() {
		let e = this.sky;
		return !!e && (e.rain > 0 || e.snow > 0 || e.storm);
	}
	spot() {
		for (let e = 0; e < 12; e++) {
			let e = Dp(this.box.x0, this.box.x1), t = Dp(this.box.z0, this.box.z1);
			if (!this.indoors(e, t)) return [e, t];
		}
		return [this.box.x0, Dp(this.box.z0, this.box.z1)];
	}
	fill() {
		let e = this.sky, t = Math.round((e?.rain || 0) * this.maxDrops), n = Math.round((e?.snow || 0) * this.maxFlakes);
		for (let e = 0; e < t; e++) {
			let [t, n] = this.spot(), r = Dp(0, Ep), i = e * 6;
			this.drops.set([
				t,
				r,
				n,
				t,
				r + .35,
				n
			], i);
		}
		for (let e = 0; e < n; e++) {
			let [t, n] = this.spot(), r = e * 3;
			this.flakes.set([
				t,
				Dp(0, Ep),
				n
			], r), this.seeds[e] = Math.random() * 6.3;
		}
		this.rain.geometry.setDrawRange(0, t * 2), this.snow.geometry.setDrawRange(0, n), this.rain.visible = t > 0, this.snow.visible = n > 0, this.rain.geometry.attributes.position.needsUpdate = !0, this.snow.geometry.attributes.position.needsUpdate = !0;
	}
	step(e, t) {
		let n = this.sky;
		if (!n || !this.moving) return !1;
		this.time += e;
		let [r, i] = this.wind;
		if (!t && this.rain.visible) {
			let t = 7.5 + n.rain * 3, a = this.rain.geometry.drawRange.count / 2, o = this.drops, s = .35 / t;
			for (let n = 0; n < a; n++) {
				let a = n * 6, c = o[a + 1] - t * e, l = o[a] + r * e, u = o[a + 2] + i * e;
				(c < 0 || l < this.box.x0 - 4 || l > this.box.x1 + 4 || u < this.box.z0 - 4 || u > this.box.z1 + 4) && ([l, u] = this.spot(), c += Ep, c < 0 && (c = Ep), l -= r * (Ep - c) / t, u -= i * (Ep - c) / t), o[a] = l, o[a + 1] = c, o[a + 2] = u, o[a + 3] = l - r * s, o[a + 4] = c + .35, o[a + 5] = u - i * s;
			}
			this.rain.geometry.attributes.position.needsUpdate = !0;
		}
		if (!t && this.snow.visible) {
			let t = n.hail ? 6 : .9, a = this.snow.geometry.drawRange.count, o = this.flakes;
			for (let s = 0; s < a; s++) {
				let a = s * 3, c = n.hail ? 0 : Math.sin(this.time * 1.3 + this.seeds[s]) * .25, l = o[a] + (r * .6 + c) * e, u = o[a + 1] - t * e, d = o[a + 2] + (i * .6 + Math.cos(this.time + this.seeds[s]) * .15) * e;
				(u < 0 || l < this.box.x0 - 4 || l > this.box.x1 + 4 || d < this.box.z0 - 4 || d > this.box.z1 + 4) && ([l, d] = this.spot(), u = Ep), o[a] = l, o[a + 1] = u, o[a + 2] = d;
			}
			this.snow.geometry.attributes.position.needsUpdate = !0;
		}
		if (n.storm && !t) {
			if (this.next -= e, this.next <= 0 && (this.next = Dp(4, 11), this.flashLeft = .5, this.strike()), this.flashLeft > 0) {
				this.flashLeft -= e;
				let t = .5 - this.flashLeft;
				this.flash = Math.max(0, t < .08 ? 1 : t < .14 ? .25 : t < .22 ? .8 : 1 - t * 2), this.bolt.visible = this.flash > .3, this.bolt.material.opacity = this.flash;
			} else this.flash = 0, this.bolt.visible = !1;
		}
		return !0;
	}
	strike() {
		let e = this.bolt.geometry.attributes.position.array, t = Dp(0, Math.PI * 2), n = (this.box.x0 + this.box.x1) / 2, r = (this.box.z0 + this.box.z1) / 2, i = n + Math.cos(t) * 38, a = 34, o = r + Math.sin(t) * 38, s = 0;
		for (; a > 0 && s < 30;) {
			let t = i + Dp(-1.6, 1.6), n = a - Dp(1.2, 2.4), r = o + Dp(-1.6, 1.6);
			e.set([
				i,
				a,
				o,
				t,
				Math.max(n, 0),
				r
			], s * 6), i = t, a = n, o = r, s++;
		}
		this.bolt.geometry.setDrawRange(0, s * 2), this.bolt.geometry.attributes.position.needsUpdate = !0;
	}
	dispose() {
		for (let e of [
			this.rain,
			this.snow,
			this.bolt
		]) e.geometry.dispose(), e.material.dispose();
		this.snow.material.map?.dispose();
	}
};
function kp() {
	let e = document.createElement("canvas");
	e.width = e.height = 32;
	let t = e.getContext("2d"), n = t.createRadialGradient(16, 16, 0, 16, 16, 16);
	return n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.45, "rgba(255,255,255,.75)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 32, 32), new Ga(e);
}
// src/start.ts
var Ap = Math.PI / 180, jp = (e, t) => [
	Math.sin(e * Ap) * Math.sin(t * Ap),
	Math.cos(t * Ap),
	Math.cos(e * Ap) * Math.sin(t * Ap)
];
function Mp(e, t, n, r, i, a = .92) {
	let [o, s, c] = jp(t, n), l = t * Ap, u = [
		Math.cos(l),
		0,
		-Math.sin(l)
	], d = [
		s * u[2] - c * u[1],
		c * u[0] - o * u[2],
		o * u[1] - s * u[0]
	], f = Math.tan(i / 2 * Ap) * a, p = f * r, m = 0;
	for (let t of [-e.w, e.w]) for (let n of [-e.d, e.d]) for (let r of [e.low - e.target, e.high - e.target]) {
		let e = (e) => e[0] * t + e[1] * r + e[2] * n, i = o * t + s * r + c * n;
		m = Math.max(m, Math.abs(e(u)) / p + i, Math.abs(e(d)) / f + i);
	}
	return m;
}
var Np = (e, t) => Math.round(e / t) * t, Pp = (e) => Math.round(e * 1e4) / 1e4, Fp = ({ turn: e, tilt: t, zoom: n, x: r, y: i }) => ({
	turn: Pp(((Np(e, .1) + 180) % 360 + 360) % 360 - 180),
	tilt: Pp(Math.min(Math.max(Np(t, .1), 0), 89)),
	zoom: Pp(Math.min(Math.max(Np(n, .005), .05), 5)),
	x: Pp(Math.min(Math.max(Np(r, .01), -100), 100)),
	y: Pp(Math.min(Math.max(Np(i, .01), -100), 100))
}), Ip = class {
	constructor(e, t = !1) {
		this.canvas = e, this.patient = t, this.scene = new br(), this.camera = new Is(36, 1, .05, 220), this.models = /* @__PURE__ */ new Map(), this.levels = /* @__PURE__ */ new Map(), this.cell = .12, this.active = "", this.view = "cut", this.frame = 0, this.last = 0, this.drawing = !1, this.marks = new ur(), this.fx = new Op(), this.sky = Od, this.compass = new ur(), this.showCompass = !1, this.eye = {
			yaw: 0,
			pitch: 0
		}, this.pointers = /* @__PURE__ */ new Set(), this.size = [1, 1], this.grabbed = 0, this.pointerDown = (e) => {
			if (this.pointers.add(e.pointerId), this.pointers.size > 1) this.down = void 0;
			else {
				if (this.down = {
					x: e.clientX,
					y: e.clientY,
					moved: !1,
					id: e.pointerId
				}, this.onGrab && this.view === "cut") {
					let t = this.hit(e.clientX, e.clientY);
					if (t.pick && this.onGrab(t.pick, t.floor)) {
						this.down.grab = t.pick, this.controls.enabled = !1;
						let e = this.floor, n = e?.lamps.find((e) => e.id === t.pick.id);
						this.grabbed = n ? n.z < 0 ? e.height + n.z : n.z : t.pick.type === "opening" ? 1 : .3;
					}
				}
				this.canvas.setPointerCapture?.(e.pointerId);
			}
		}, this.pointerMove = (e) => {
			let t = this.down;
			if (!t || t.id !== e.pointerId) return;
			let n = e.clientX - t.x, r = e.clientY - t.y;
			if (!(!t.moved && Math.hypot(n, r) < 7)) {
				if (t.moved = !0, t.grab) {
					let n = this.plan(e.clientX, e.clientY, this.grabbed);
					n && this.onMove?.(t.grab, n);
				} else this.view === "inside" && (this.eye.yaw += n * .0042, this.eye.pitch = Math.min(Math.max(this.eye.pitch + r * .0036, -1.2), 1.2), t.x = e.clientX, t.y = e.clientY, this.turn());
			}
		}, this.pointerUp = (e) => {
			this.pointers.delete(e.pointerId);
			let t = this.down;
			if (!t || t.id !== e.pointerId) return;
			if (this.down = void 0, t.grab && (this.controls.enabled = !0, t.moved)) {
				this.onDrop?.();
				return;
			}
			if (t.moved || e.type === "pointercancel") return;
			let n = this.hit(e.clientX, e.clientY);
			this.view === "inside" && !n.pick && n.point && this.floor?.rooms.some((e) => w(n.point, e.points)) ? (this.walk = new G(n.point[0], this.camera.position.y, n.point[1]), this.draw()) : this.onTap?.(n);
		}, this.wheel = (e) => {
			this.view === "inside" && (this.camera.fov = Math.min(Math.max(this.camera.fov + e.deltaY * .03, 32), 80), this.camera.updateProjectionMatrix(), this.draw());
		}, this.calm = matchMedia("(prefers-reduced-motion: reduce)"), this.rest = 0, this.paused = !1, this.lighting = 0, this.light = () => {
			this.lighting = 0;
			let e = [...this.models.values()].find((e) => e.group.visible && e.dark);
			e && !this.paused && (e.work(16) && this.draw(), this.before = 0, this.lighting = window.setTimeout(this.light));
		}, this.ratio = 1, this.lower = 0, this.pace = 0, this.before = 0, this.sharpen = 0, this.paced = 0, this.tick = (e) => {
			this.drawing = !1, clearTimeout(this.sharpen), this.before && e - this.before < 1e3 && this.measure(e - this.before - this.waited);
			let t = Math.min(this.last ? (e - this.last) / 1e3 : .016, .25), n = !1, r = !1;
			for (let e of this.models.values()) e.group.visible && (n = e.step(t) || n);
			if (this.walk) {
				let e = this.walk.clone().sub(this.camera.position);
				e.length() < .02 ? this.walk = void 0 : (this.camera.position.addScaledVector(e, Math.min(t * 5, 1)), n = !0);
			}
			this.controls.enabled && this.controls.update();
			for (let e of this.models.values()) e.group.visible && (r = e.stir(t, this.calm.matches) || r);
			this.fx.step(t, this.calm.matches) && !this.calm.matches && (r = !0);
			let i = this.fx.flash;
			this.renderer.toneMappingExposure = 1.05 + i * 1.6, this.dome.material.uniforms.flash.value = i;
			let a = n || r || this.drawing;
			this.use(a ? Math.min(this.sharp, [
				9,
				1.25,
				1,
				.75
			][this.lower]) : this.settled ? this.sharp : this.ratio), this.settled = !1, this.dome.position.copy(this.camera.position), this.renderer.render(this.scene, this.camera), this.onDraw?.(), this.last = n || r ? e : 0, this.before = a ? e : 0, this.waited = 0, !a && this.ratio !== this.sharp && (this.sharpen = window.setTimeout(() => {
				this.settled = !0, this.draw();
			}, 200)), this.patient && !this.lighting && this.dim && (this.lighting = window.setTimeout(this.light)), n ? this.draw() : r && !this.drawing && (clearTimeout(this.rest), this.waited = this.lower >= 3 ? 58 : 24, this.rest = window.setTimeout(() => this.draw(), this.waited));
		}, this.waited = 0, this.settled = !1, this.renderer = new Dd({
			canvas: e,
			antialias: !0,
			alpha: !0,
			powerPreference: "low-power"
		}), this.renderer.toneMapping = 7, this.renderer.toneMappingExposure = 1.05, this.controls = new pp(this.camera, e), this.controls.enableDamping = !0, this.controls.dampingFactor = .12, this.controls.screenSpacePanning = !1, this.controls.addEventListener("change", () => this.draw()), this.dome = new pa(new Ho(110, 32, 20), new Qo({
			side: 1,
			depthWrite: !1,
			fog: !1,
			uniforms: {
				low: { value: new J() },
				high: { value: new J() },
				sun: { value: new G(0, 1, 0) },
				glow: { value: 0 },
				cloud: { value: 0 },
				grey: { value: new J() },
				stars: { value: 0 },
				flash: { value: 0 }
			},
			vertexShader: Lp,
			fragmentShader: Rp
		})), this.dome.renderOrder = 1, e.addEventListener("webglcontextrestored", () => this.draw()), this.scene.add(this.dome, this.marks, this.fx.group, this.compass), e.addEventListener("pointerdown", this.pointerDown), e.addEventListener("pointermove", this.pointerMove), e.addEventListener("pointerup", this.pointerUp), e.addEventListener("pointercancel", this.pointerUp), e.addEventListener("wheel", this.wheel, { passive: !0 });
	}
	resize(e, t) {
		if (!e || !t || e === this.size[0] && t === this.size[1]) return;
		let n = this.size[0] === 1;
		this.size = [e, t], this.ratio = this.sharp, this.renderer.setPixelRatio(this.ratio), this.renderer.setSize(e, t, !1), this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), n && this.look(), this.draw();
	}
	setHouse(e, t = !1) {
		let n = !this.house;
		this.house = e, this.cell = t ? .35 : .12;
		for (let e of this.models.values()) e.dispose();
		this.models.clear(), this.levels.clear();
		let r = 0;
		for (let t of e.floors) this.levels.set(t.id, r), r += t.height + .28;
		e.floors.some((e) => e.id === this.active) || (this.active = e.floors[0]?.id || ""), this.placeWeather(), this.refresh(), (n || this.startKey !== JSON.stringify(e.start)) && this.look();
	}
	updateFloor(e, t, n = !1) {
		if (this.view !== "cut" || !this.house) return this.setHouse(e, n);
		this.house = e, this.startKey = JSON.stringify(e.start), n || this.placeWeather(), this.cell = n ? .35 : .12;
		let r = this.models.get(t);
		this.models.delete(t), this.refresh(), r?.dispose();
	}
	setFloor(e) {
		e !== this.active && (this.active = e, this.refresh(), this.look());
	}
	get floor() {
		return this.house?.floors.find((e) => e.id === this.active);
	}
	setView(e, t) {
		this.view = e, this.refresh(), e === "inside" ? this.enter(t) : this.look();
	}
	setStates(e) {
		this.source = e, this.sky = e.weather?.() ?? Od;
		for (let t of this.models.values()) t.aim(e);
		this.fx.set(this.sky, this.night()), this.fog(), this.paintSky(), this.draw();
	}
	night() {
		let e = this.source?.sun().elevation ?? 35;
		return Math.min(Math.max((2 - e) / 12, 0), 1);
	}
	placeWeather() {
		let e = this.house;
		if (!e) return;
		let t = e.floors.flatMap((e) => e.rooms.filter((e) => !e.outdoor)), n = e.floors.flatMap((e) => e.rooms), [r, i, a, o] = h({ rooms: n.length ? n : [{ points: [[0, 0], [1, 1]] }] });
		this.fx.place({
			x0: r - 9,
			x1: a + 9,
			z0: i - 9,
			z1: o + 9
		}, (e, n) => t.some((t) => w([e, n], t.points)), e.north || 0);
		for (let e of [...this.compass.children]) {
			let t = e;
			t.material.map?.dispose(), t.material.dispose(), t.removeFromParent();
		}
		let s = (r + a) / 2, c = (i + o) / 2, l = Math.hypot(a - r, o - i) / 2 + 1.6, u = (e.north || 0) * Math.PI / 180, d = document.documentElement.lang?.startsWith("nl") || navigator.language.startsWith("nl");
		this.compass.visible = this.showCompass && this.view !== "inside", (d ? [
			"N",
			"O",
			"Z",
			"W"
		] : [
			"N",
			"E",
			"S",
			"W"
		]).forEach((e, t) => {
			let n = t * Math.PI / 2 - u, r = new Hi(new Oi({
				map: zp(e, t === 0),
				transparent: !0,
				depthWrite: !1,
				fog: !1
			}));
			r.position.set(s + Math.sin(n) * l, .35, c - Math.cos(n) * l), r.scale.setScalar(t === 0 ? .85 : .65), r.renderOrder = 6, this.compass.add(r);
		});
	}
	fog() {
		let e = this.view !== "cut", t = this.sky.fog, n = Math.max(this.sky.rain, this.sky.snow) * .5;
		e ? this.scene.fog = new yr(16777215, Math.max(26 - t * 22 - n * 8, 3), Math.max(85 - t * 68 - n * 25, 14)) : this.scene.fog = t > .2 ? new vr(16777215, t * .035) : null;
	}
	northOnScreen() {
		let e = this.house;
		if (!e) return;
		let t = (e.north || 0) * Math.PI / 180, n = this.controls.target.clone(), r = n.clone().add(new G(-Math.sin(t), 0, -Math.cos(t)));
		this.view === "inside" && (n.copy(this.camera.position).add(new G(0, -1.2, 0).add(this.camera.getWorldDirection(new G()).setY(0).normalize().multiplyScalar(2))), r.copy(n).add(new G(-Math.sin(t), 0, -Math.cos(t)).multiplyScalar(.5)));
		let i = n.project(this.camera), a = r.project(this.camera), o = (a.x - i.x) * this.size[0], s = -(a.y - i.y) * this.size[1];
		return Math.hypot(o, s) < 1e-6 ? 0 : Math.atan2(o, -s) * 180 / Math.PI;
	}
	model(e) {
		let t = this.models.get(e.id), n = this.view === "cut" ? 0 : this.levels.get(e.id) || 0;
		return t && !t.level != !n && (t.dispose(), t.group.removeFromParent(), this.models.delete(e.id), t = void 0), t || (t = new Gf(this.house, e, this.cell, n, this.patient), this.models.set(e.id, t), this.scene.add(t.group), this.source && t.aim(this.source)), t;
	}
	refresh() {
		let e = this.view !== "cut";
		for (let t of this.house?.floors || []) if (e || t.id === this.active) {
			let n = this.model(t);
			n.group.visible = !0, n.group.position.y = e && this.levels.get(t.id) || 0, n.show(this.view);
		} else this.models.has(t.id) && (this.models.get(t.id).group.visible = !1);
		this.dome.visible = e, this.compass.visible = this.showCompass && this.view !== "inside", this.fog(), this.controls.enabled = this.view !== "inside" && !this.down?.grab, this.paintSky(), this.draw();
	}
	paintSky() {
		let e = this.source?.sun() ?? {
			elevation: 35,
			azimuth: 150
		}, t = e.elevation, n = (e) => {
			let n = 0;
			for (; n < e.length - 2 && t > e[n + 1][0];) n++;
			let [r, i] = e[n], [a, o] = e[n + 1];
			return new J(i).lerp(new J(o), Math.min(Math.max((t - r) / (a - r), 0), 1));
		}, r = this.sky, i = n([
			[-14, "#0b0d14"],
			[-5, "#3a3d48"],
			[0, "#7d7f86"],
			[10, "#a7abb2"],
			[25, "#b4b8be"]
		]), a = Math.min(r.cloud * .9 + r.fog * .6, 1), o = n([
			[-14, "#141a2b"],
			[-5, "#8c6a75"],
			[0, "#eda983"],
			[8, "#d8dfe6"],
			[25, "#d3e3ef"]
		]).lerp(i, a * .85), s = n([
			[-14, "#05070f"],
			[-5, "#1d2b50"],
			[0, "#3f6199"],
			[8, "#6d9acb"],
			[25, "#5f97d3"]
		]).lerp(i.clone().multiplyScalar(.92), a * .9), c = t * Math.PI / 180, l = (e.azimuth - (this.house?.north || 0)) * Math.PI / 180, u = this.dome.material.uniforms, d = (e) => e.clone().convertLinearToSRGB();
		u.low.value = d(o), u.high.value = d(s), u.grey.value = d(i), u.sun.value.set(Math.sin(l) * Math.cos(c), Math.sin(c), -Math.cos(l) * Math.cos(c)), u.glow.value = Math.max(0, 1 - a * 1.05) * Math.min(Math.max((t + 4) / 8, 0), 1), u.cloud.value = r.kind === "none" ? .18 : r.cloud, u.stars.value = this.night() * Math.max(0, 1 - r.cloud * 1.2 - r.fog), this.scene.fog && (this.scene.fog.color = o.clone().lerp(new J(16777215), r.fog * .25));
	}
	look() {
		let e = this.floor;
		if (this.startKey = JSON.stringify(this.house?.start), !e || this.view === "inside") return;
		let [t, n, r, i] = h(this.view === "outside" ? { rooms: e.rooms.filter((e) => !e.outdoor) } : e), a = r - t, o = i - n, s = this.view === "outside", c = s ? [...this.levels.values()].at(-1) + 4 : 0;
		this.controls.enableDamping = !1, this.controls.update(), this.camera.fov = 36, this.camera.updateProjectionMatrix();
		let l = Math.tan(this.camera.fov / 2 * Math.PI / 180), u = s ? Math.max((a + o) * .95 / this.camera.aspect, c * 2.05) / 2 / l + o / 2 : Math.max((a * 1.14 + 1.6) / this.camera.aspect, o * .95 + 2.6) / 2 / l, d = new G((t + r) / 2, s ? c * .42 : .2, (n + i) / 2), f = s ? 1.36 : .42, p = s ? .55 : 0, m = this.house?.start?.[s ? "outside" : "cut"];
		if (this.controls.target.copy(d), this.controls.minDistance = 2, this.controls.maxDistance = Math.max(u * 2.2, 14), this.controls.maxPolarAngle = s ? 1.53 : 1.25, this.camera.position.set(d.x + Math.sin(p) * Math.sin(f) * u, d.y + Math.cos(f) * u, d.z + Math.cos(p) * Math.sin(f) * u), m) {
			let e = this.whole(m.turn, m.tilt) * m.zoom, [t, n, r] = jp(m.turn, m.tilt);
			d.x += m.x, d.z += m.y, this.controls.target.copy(d), this.controls.maxDistance = Math.max(this.controls.maxDistance, e * 1.3), this.camera.position.set(d.x + t * e, d.y + n * e, d.z + r * e);
		}
		this.controls.update(), this.controls.enableDamping = !0, this.draw();
	}
	middle() {
		let e = this.floor, t = this.view === "outside", [n, r, i, a] = h(t ? { rooms: e.rooms.filter((e) => !e.outdoor) } : e), o = t ? [...this.levels.values()].at(-1) + 4 : 0;
		return {
			x: (n + i) / 2,
			z: (r + a) / 2,
			w: (i - n) / 2,
			d: (a - r) / 2,
			high: t ? o : e.height,
			target: t ? o * .42 : .2
		};
	}
	whole(e, t) {
		let { w: n, d: r, high: i, target: a } = this.middle();
		return Mp({
			w: n,
			d: r,
			low: 0,
			high: i,
			target: a
		}, e, t, this.camera.aspect, 36);
	}
	get start() {
		if (!this.floor || this.view === "inside") return;
		let e = this.middle(), t = this.controls.getAzimuthalAngle() * 180 / Math.PI, n = this.controls.getPolarAngle() * 180 / Math.PI;
		return Fp({
			turn: t,
			tilt: n,
			zoom: this.controls.getDistance() / this.whole(t, n),
			x: this.controls.target.x - e.x,
			y: this.controls.target.z - e.z
		});
	}
	enter(e) {
		let t = this.floor;
		if (!t) return;
		let n = t.rooms.filter((e) => !e.outdoor), r = e ? void 0 : [...n].sort((e, t) => Bp(t.points) - Bp(e.points))[0], [i, a] = e || (r ? E(r.points) : [0, 0]), o = n.find((e) => w([i, a], e.points)), s = [i, a];
		if (o && !e) {
			let e = [...o.points].sort((e, t) => Math.hypot(t[0] - i, t[1] - a) - Math.hypot(e[0] - i, e[1] - a))[0];
			s = [i + (e[0] - i) * .72, a + (e[1] - a) * .72], this.eye = {
				yaw: Math.atan2(-(i - s[0]), -(a - s[1])),
				pitch: -.12
			};
		}
		this.camera.position.set(s[0], (this.levels.get(t.id) || 0) + 1.6, s[1]), this.camera.fov = 64, this.camera.updateProjectionMatrix(), this.turn();
	}
	turn() {
		this.camera.rotation.set(this.eye.pitch, this.eye.yaw, 0, "YXZ"), this.draw();
	}
	ray(e, t) {
		let n = this.canvas.getBoundingClientRect(), r = new ac();
		return r.setFromCamera(new W((e - n.left) / n.width * 2 - 1, 1 - (t - n.top) / n.height * 2), this.camera), r;
	}
	hit(e, t) {
		let n = this.ray(e, t), r = [...this.models.entries()].filter(([, e]) => e.group.visible), i = n.intersectObjects(r.flatMap(([, e]) => e.picks.filter((e) => this.view !== "cut" || !e.userData.roof)), !1), a = i.filter((e) => !e.object.userData.over), o = a.length ? a : i, s = o.find((e) => e.object.userData.type === "lamp" && e.distance < o[0].distance + 1.2) || o[0], c = this.view === "cut" ? 0 : this.levels.get(this.active) || 0, l = n.ray.intersectPlane(new Ti(new G(0, 1, 0), -c), new G()), u = s && r.find(([, e]) => e.picks.includes(s.object));
		return {
			pick: s?.object.userData,
			floor: u?.[0] || this.active,
			point: l ? [l.x, l.z] : void 0
		};
	}
	plan(e, t, n) {
		let r = this.ray(e, t).ray.intersectPlane(new Ti(new G(0, 1, 0), -n), new G());
		return r ? [r.x, r.z] : void 0;
	}
	project(e, t, n) {
		let r = new G(e, n + (this.view === "cut" ? 0 : this.levels.get(this.active) || 0), t).project(this.camera);
		return r.z > 1 || r.z < -1 ? void 0 : [(r.x + 1) / 2 * this.size[0], (1 - r.y) / 2 * this.size[1]];
	}
	mark(e) {
		for (let e of [...this.marks.children]) e.geometry.dispose(), e.removeFromParent();
		let t = this.floor, n = (e, t, n, r, i, a = 16747068) => {
			let o = new Fa(new no(e, 1), new Ca({
				color: a,
				depthTest: !1,
				transparent: !0,
				opacity: .9
			}));
			o.position.set(t, r, n), o.rotation.y = -i, o.renderOrder = 9, this.marks.add(o);
		};
		if (e && t) {
			if (e.type === "lamp") {
				let r = t.lamps.find((t) => t.id === e.id);
				if (r) {
					let e = r.z < 0 ? t.height + r.z : r.z;
					n(new Ya(Math.max(.25, r.length), .2, .25), r.x, r.y, e, r.angle * Math.PI / 180);
					let a = N(r);
					if (a) {
						let t = .9, n = new G(a[0], a[2], a[1]), o = new Fa(new no(new Za(Math.tan(Math.min(i(r), 100) / 360 * Math.PI) * t, t, 16, 1, !0), 1), new Ca({
							color: 16762219,
							depthTest: !1,
							transparent: !0,
							opacity: .9
						}));
						o.quaternion.setFromUnitVectors(new G(0, -1, 0), n), o.position.set(r.x, e, r.y).addScaledVector(n, t / 2), o.renderOrder = 9, this.marks.add(o);
					} else if (r.beam < 175 && !k(r.kind) && r.kind !== "wall" && r.kind !== "updown") {
						let t = Math.min(e, .9);
						n(new Za(Math.tan(r.beam / 360 * Math.PI) * t, t, 24, 1, !0), r.x, r.y, e - t / 2, 0, 16762219);
					}
				}
			}
			if (e.type === "item") {
				let r = t.items.find((t) => t.id === e.id);
				r && n(new Ya(r.w + .06, r.h + .04, r.d + .06), r.x, r.y, g(r, t.height) + r.h / 2, r.angle * Math.PI / 180);
			}
			if (e.type === "opening") {
				let r = C(t).find((t) => t.opening.id === e.id);
				r && n(new Ya(r.to - r.from + .05, r.opening.height + .05, .4), r.x, r.y, r.opening.sill + r.opening.height / 2, Math.atan2(r.run.dir[1], r.run.dir[0]));
			}
		}
		this.draw();
	}
	pause() {
		this.paused = !0, clearTimeout(this.rest), clearTimeout(this.sharpen), clearTimeout(this.lighting), this.lighting = 0, cancelAnimationFrame(this.frame), this.drawing = !1, this.before = this.last = 0;
	}
	resume() {
		this.paused && (this.paused = !1, this.draw());
	}
	get dim() {
		return [...this.models.values()].some((e) => e.group.visible && e.dark);
	}
	get sharp() {
		return Math.min(window.devicePixelRatio || 1, 2);
	}
	use(e) {
		e !== this.ratio && (this.ratio = e, this.renderer.setPixelRatio(e));
	}
	measure(e) {
		this.pace = this.pace ? this.pace * .8 + e * .2 : e, ++this.paced < 10 || this.pace < 45 || this.lower >= 3 || (this.lower++, this.pace = this.paced = 0);
	}
	get tempo() {
		return {
			lower: this.lower,
			ratio: this.ratio
		};
	}
	draw() {
		this.drawing || this.paused || (clearTimeout(this.rest), this.drawing = !0, this.frame = requestAnimationFrame(this.tick));
	}
	lightOn(e, t, n = 0) {
		return this.models.get(this.active)?.lightOn(e, t, n);
	}
	get points() {
		return [...this.models.values()].reduce((e, t) => e + t.size, 0);
	}
	dispose() {
		this.pause(), this.fx.dispose();
		for (let e of this.models.values()) e.dispose();
		this.controls.dispose(), this.renderer.dispose(), this.renderer.forceContextLoss();
		for (let [e, t] of [
			["pointerdown", this.pointerDown],
			["pointermove", this.pointerMove],
			["pointerup", this.pointerUp],
			["pointercancel", this.pointerUp]
		]) this.canvas.removeEventListener(e, t);
		this.canvas.removeEventListener("wheel", this.wheel);
	}
}, Lp = "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}", Rp = "uniform vec3 low;uniform vec3 high;uniform vec3 sun;uniform float glow;uniform float cloud;uniform vec3 grey;uniform float stars;uniform float flash;varying vec3 p;\nfloat h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}\nfloat n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\nfloat fbm(vec2 q){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(q);q*=2.03;a*=.5;}return v;}\nvoid main(){float t=pow(clamp(p.y*1.7+.02,0.,1.),.62);vec3 c=mix(low,high,t);\n float s=max(dot(p,normalize(sun)),0.);c+=vec3(1.,.86,.62)*glow*(pow(s,600.)*3.+pow(s,24.)*.28);\n if(p.y>0.){vec2 q=p.xz/(p.y+.18)*1.6;float d=fbm(q)+fbm(q*2.7+7.)*.35;float k=smoothstep(1.05-cloud*.95,1.25-cloud*.8,d)*smoothstep(0.,.12,p.y);vec3 lit=mix(grey,vec3(1.),.35+glow*.4);c=mix(c,mix(grey*.85,lit,clamp(d-.4,0.,1.)),k*.92);\n  vec2 g=floor(p.xz/(p.y+.05)*140.);float st=step(.9965,h(g))*smoothstep(.05,.4,p.y)*stars;c+=vec3(st*.9);}\n c=mix(c,vec3(.86,.9,1.),flash*.7);gl_FragColor=vec4(c,1.);}";
function zp(e, t) {
	let n = document.createElement("canvas");
	n.width = n.height = 64;
	let r = n.getContext("2d");
	return r.fillStyle = t ? "rgba(224,72,60,.92)" : "rgba(20,24,34,.62)", r.beginPath(), r.arc(32, 32, 28, 0, Math.PI * 2), r.fill(), r.fillStyle = "#fff", r.font = "700 34px system-ui, sans-serif", r.textAlign = "center", r.textBaseline = "middle", r.fillText(e, 32, 34), new Ga(n);
}
var Bp = (e) => Math.abs(e.reduce((t, [n, r], i) => {
	let [a, o] = e[(i + 1) % e.length];
	return t + n * o - a * r;
}, 0) / 2), Vp = [
	"light",
	"switch",
	"cover",
	"scene",
	"script",
	"input_boolean",
	"fan",
	"media_player",
	"button",
	"input_button",
	"group",
	"humidifier",
	"siren",
	"climate",
	"lock",
	"vacuum",
	"alarm_control_panel"
], Hp = {
	s: {
		px: 46,
		en: "Small",
		nl: "Klein"
	},
	m: {
		px: 58,
		en: "Normal",
		nl: "Normaal"
	},
	l: {
		px: 74,
		en: "Large",
		nl: "Groot"
	}
}, Up = {
	round: {
		en: "Round button",
		nl: "Ronde knop",
		color: "#ffae3b",
		icon: "mdi:lightbulb-on"
	},
	square: {
		en: "Square button",
		nl: "Vierkante knop",
		color: "#4aa8ff",
		icon: "mdi:window-shutter"
	},
	push: {
		en: "Push button",
		nl: "Drukknop",
		color: "#ff7a59",
		icon: "mdi:power"
	}
}, Wp = "lightbulb lightbulb-group ceiling-light floor-lamp desk-lamp lamp chandelier wall-sconce led-strip-variant string-lights outdoor-lamp window-shutter curtains blinds roller-shade storefront garage gate door-open power power-socket-eu toggle-switch fan television speaker music movie-open sofa bed coffee shower pine-tree weather-night white-balance-sunny palette star home play thermostat robot-vacuum air-humidifier bullhorn lock shield-home cctv gesture-tap-button".split(" ").map((e) => `mdi:${e}`), Gp = [
	"#ffae3b",
	"#ff7a59",
	"#f26fa0",
	"#9b7bff",
	"#4aa8ff",
	"#2fc7b5",
	"#6ccf5f",
	"#f4f1ea"
], Kp = (e) => e.split(".")[0], qp = (e) => [
	"scene",
	"button",
	"input_button"
].includes(Kp(e)), Jp = (e, t) => !!t && (qp(t) ? !e[t] || e[t].state === "unavailable" : j(e, t)), Yp = (e) => [
	"garage",
	"gate",
	"door"
].includes(e?.attributes.device_class);
function Xp(e, t, n = !1) {
	let r = t ? e[t] : void 0, i = r?.attributes.device_class;
	if (!t) return "mdi:link-variant-plus";
	if (r?.attributes.icon) return r.attributes.icon;
	switch (Kp(t)) {
		case "light": return Array.isArray(r?.attributes.entity_id) ? "mdi:lightbulb-group" : n ? "mdi:lightbulb-on" : "mdi:lightbulb";
		case "cover": {
			let e = r?.state !== "closed";
			return {
				garage: e ? "mdi:garage-open" : "mdi:garage",
				gate: e ? "mdi:gate-open" : "mdi:gate",
				door: e ? "mdi:door-open" : "mdi:door-closed",
				curtain: e ? "mdi:curtains" : "mdi:curtains-closed",
				awning: "mdi:storefront",
				blind: e ? "mdi:blinds-open" : "mdi:blinds",
				shade: e ? "mdi:roller-shade" : "mdi:roller-shade-closed"
			}[i] || (e ? "mdi:window-shutter-open" : "mdi:window-shutter");
		}
		case "switch": return i === "outlet" ? "mdi:power-socket-eu" : "mdi:power";
		case "media_player": return i === "tv" ? "mdi:television" : "mdi:speaker";
		case "lock": return r?.state === "locked" ? "mdi:lock" : "mdi:lock-open-variant";
		default: return {
			scene: "mdi:palette",
			script: "mdi:play",
			input_boolean: "mdi:toggle-switch",
			fan: "mdi:fan",
			group: "mdi:lightbulb-group",
			humidifier: "mdi:air-humidifier",
			siren: "mdi:bullhorn",
			climate: "mdi:thermostat",
			vacuum: "mdi:robot-vacuum",
			alarm_control_panel: "mdi:shield-home",
			camera: "mdi:cctv"
		}[Kp(t)] || "mdi:gesture-tap-button";
	}
}
var Zp = (e) => new Set((e?.floors || []).flatMap((e) => e.openings.flatMap((e) => y(e).filter((e) => e?.invert && e.entity).map((e) => e.entity))));
function Qp(e, t, n = !1) {
	let { entity: r } = t, i = r ? e[r] : void 0, a = !r || Jp(e, r), o = (n, i = {}) => ({
		on: n,
		gone: a,
		moving: !1,
		icon: t.icon || Xp(e, r, n),
		...i
	});
	if (!r || !i || a) return o(!1);
	if (Kp(r) === "cover") {
		let t = M(e, r, n), a = Yp(i) ? 1 - t : t;
		return o(a > .01, {
			level: a,
			moving: i.state === "opening" || i.state === "closing"
		});
	}
	if (qp(r)) return o(!1);
	if (Kp(r) === "lock") return o(i.state === "unlocked" || i.state === "open");
	if (Kp(r) === "alarm_control_panel") return o(i.state !== "disarmed");
	if (Kp(r) === "vacuum") return o(["cleaning", "returning"].includes(i.state));
	let s = f(e, { entity: r }), c = i.attributes;
	return o(s, { level: s ? Kp(r) === "light" && typeof c.brightness == "number" ? Math.max(c.brightness / 255, .02) : Kp(r) === "fan" && typeof c.percentage == "number" ? c.percentage / 100 : 1 : void 0 });
}
var $p = (e) => !!e && ![
	"climate",
	"lock",
	"vacuum",
	"alarm_control_panel"
].includes(Kp(e)) && Vp.includes(Kp(e)), em = (e, t) => $p(t.entity) && (t.tap ? t.tap === "act" : !Yp(e[t.entity]));
function tm(e, t) {
	let n = t.entity, r = n ? e[n] : void 0;
	if (!n || !r || Jp(e, n) || !em(e, t)) return;
	let i = (e, t) => ({
		domain: e,
		service: t,
		data: { entity_id: n }
	}), a = Number(r.attributes.supported_features) || 0;
	switch (Kp(n)) {
		case "cover": return ["opening", "closing"].includes(r.state) && a & 8 ? i("cover", "stop_cover") : r.state === "opening" ? i("cover", "close_cover") : r.state === "closing" ? i("cover", "open_cover") : i("cover", M(e, n) > .5 ? "open_cover" : "close_cover");
		case "scene":
		case "script": return i(Kp(n), r.state === "on" ? "turn_off" : "turn_on");
		case "button":
		case "input_button": return i(Kp(n), "press");
		case "media_player": return ["off", "standby"].includes(r.state) ? i("media_player", "turn_on") : a & 256 ? i("media_player", "turn_off") : i("media_player", "media_play_pause");
		default: return i("homeassistant", f(e, { entity: n }) ? "turn_off" : "turn_on");
	}
}
var nm = 12, rm = 8, im = 22, am = 92, om = (e) => Hp[e.size]?.px ?? Hp.m.px, sm = (e) => Math.max(...e.map((e) => e.label ? am : om(e)), 0);
function cm(e, t, n) {
	let r = sm(t.some((t) => t.id === e.id) ? t : [...t, e]) / 2, i = Math.max(...t.map(om), om(e)) / 2, a = nm + r, o = n.top + nm + i;
	return [
		a,
		o,
		Math.max(n.w - nm - r, a),
		Math.max(n.h - n.bottom - nm - i - (e.label ? im : 0), o)
	];
}
var lm = (e, t, n) => {
	let [r, i, a, o] = cm(e, t, n);
	return [r + (a - r) * e.x, i + (o - i) * e.y];
}, um = (e, t, n) => n > t ? Math.round(Math.min(Math.max((e - t) / (n - t), 0), 1) * 1e4) / 1e4 : 0, dm = (e, [t, n], r, i) => {
	let [a, o, s, c] = cm(e, r, i);
	return {
		x: um(t, a, s),
		y: um(n, o, c)
	};
}, fm = (e, [t, n]) => {
	let r = om(e) / 2;
	return {
		x: t,
		top: n - r,
		end: n + r + (e.label ? im : 0),
		half: e.label ? am / 2 : r
	};
}, pm = (e, t) => Math.abs(e.x - t.x) < e.half + t.half + rm - .5 && e.top < t.end + rm - .5 && t.top < e.end + rm - .5;
function mm(e, t, n, r, i) {
	let a = (t) => {
		let r = fm(e, t);
		return !n.some((e) => pm(r, e));
	};
	if (a(t)) return t;
	let [o, s, c, l] = cm(e, r, i), u = t[0] - o < 2 || c - t[0] < 2, d = !u && (t[1] - s < 2 || l - t[1] < 2), f = (e, t, n) => {
		let r = [
			n,
			e,
			t
		];
		for (let n = e; n < t; n += 6) r.push(n);
		return r;
	}, p = om(e) / 2, m = e.label ? im : 0, h = e.label ? am / 2 : p, g = (e, t, n) => e >= t && e <= n, _ = [...f(o, c, t[0]), ...n.flatMap((e) => [
		e.x,
		e.x - e.half - rm - h,
		e.x + e.half + rm + h
	])].filter((e) => g(e, o, c)), v = [...f(s, l, t[1]), ...n.flatMap((e) => [e.end + rm + p, e.top - rm - m - p])].filter((e) => g(e, s, l)), y, b = Infinity;
	for (let e of _) for (let n of v) {
		let r = Math.abs(e - t[0]), i = Math.abs(n - t[1]), o = u ? i + r * 4 : d ? r + i * 4 : Math.hypot(r, i);
		o < b && a([e, n]) && (b = o, y = [e, n]);
	}
	return y || t;
}
function hm(e, t) {
	let n = /* @__PURE__ */ new Map(), r = [];
	for (let i of e) {
		let a = mm(i, lm(i, e, t), r, e, t);
		n.set(i.id, a), r.push(fm(i, a));
	}
	return n;
}
function gm(e, t, n, r) {
	let i = n.filter((t) => t.id !== e.id), a = hm(i, r), o = [...i, e], [s, c, l, u] = cm(e, o, r);
	return dm(e, mm(e, [Math.min(Math.max(t[0], s), l), Math.min(Math.max(t[1], c), u)], i.map((e) => fm(e, a.get(e.id))), o, r), o, r);
}
function _m(e, [t, n], r, i) {
	let a = r.filter((t) => t.id !== e.id), [o, s, c, l] = cm(e, r, i), u = [...hm(a, i).values()], d = (e, t, n, r) => (e = Math.min(Math.max(e, t), n), e - t < 18 ? t : n - e < 18 ? n : r.filter((r) => Math.abs(r - e) < 8 && r >= t && r <= n).sort((t, n) => Math.abs(t - e) - Math.abs(n - e))[0] ?? e);
	return [d(t, o, c, u.map((e) => e[0])), d(n, s, l, u.map((e) => e[1]))];
}
// node_modules/lit-html/directive.js
var vm = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, ym = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), bm = class {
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
}, xm = "important", Sm = " !" + xm, Cm = ym(class extends bm {
	constructor(e) {
		if (super(e), e.type !== vm.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
				let t = typeof r == "string" && r.endsWith(Sm);
				e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? xm : "") : n[e] = r;
			}
		}
		return d;
	}
}), wm = {
	round: "M50 6.5A43.5 43.5 0 0 1 50 93.5A43.5 43.5 0 0 1 50 6.5",
	square: "M50 6.5H67A26.5 26.5 0 0 1 93.5 33V67A26.5 26.5 0 0 1 67 93.5H33A26.5 26.5 0 0 1 6.5 67V33A26.5 26.5 0 0 1 33 6.5H50"
};
function Tm(e, n) {
	let r = e.shape === "square" ? wm.square : wm.round, i = Math.round((n.gone ? 0 : n.level ?? +!!n.on) * 100);
	return ee`<span class=${`face ${e.shape} ${n.on ? "on" : ""} ${n.gone ? "gone" : ""} ${n.moving ? "moving" : ""}`} style=${Cm({ "--c": e.color })}><i class="wave"></i><i class="rim"></i><i class="cap"></i>
    <svg viewBox="0 0 100 100" aria-hidden="true">${t`<path class="track" d=${r}></path><path class="level" d=${r} pathLength="100" stroke-dasharray=${`${i} 100`} style=${i ? "" : "opacity:0"}></path><path class="run" d=${r} pathLength="100" stroke-dasharray="16 84"></path>`}</svg><ha-icon icon=${n.icon}></ha-icon></span>`;
}
var Em = _`
  .face { position:relative; display:block; width:100%; height:100%; --r:50%; border-radius:var(--r); transition:transform .12s; } .face.square { --r:31%; } .face i,.face svg { position:absolute; inset:0; border-radius:var(--r); } .face svg { width:100%; height:100%; overflow:visible; pointer-events:none; }
  .rim { background:linear-gradient(150deg,#66708450,transparent 40%),linear-gradient(150deg,#596275,#2b313e 52%,#1c212b); box-shadow:0 9px 18px -7px rgba(0,0,0,.65),0 2px 4px rgba(0,0,0,.3),inset 0 1px 1px rgba(255,255,255,.34),inset 0 -2px 3px rgba(0,0,0,.45); transition:box-shadow .35s; }
  .face .cap { inset:13.5%; border-radius:var(--r); background:radial-gradient(circle at 34% 22%,#323949,#171b24 72%); box-shadow:inset 0 2px 5px rgba(0,0,0,.6),inset 0 -1px 1px rgba(255,255,255,.1); transition:background .3s,transform .12s,box-shadow .12s; }
  .face.on .rim { box-shadow:0 0 20px -2px var(--c),0 9px 18px -7px rgba(0,0,0,.6),inset 0 1px 1px rgba(255,255,255,.4),inset 0 -2px 3px rgba(0,0,0,.4); } .face.on .cap { background:radial-gradient(circle at 34% 20%,color-mix(in srgb,var(--c) 62%,#fff),var(--c) 62%,color-mix(in srgb,var(--c) 84%,#000)); box-shadow:inset 0 1px 3px rgba(0,0,0,.28),inset 0 1px 1px rgba(255,255,255,.4); }
  .push .rim,.push.on .rim { background:linear-gradient(150deg,#f3f5f8,#a7aebb 50%,#7a8291); } .push .cap { inset:17%; background:radial-gradient(circle at 36% 20%,color-mix(in srgb,var(--c) 62%,#4a4f5c),color-mix(in srgb,var(--c) 42%,#15181f) 70%); box-shadow:0 5px 7px -1px rgba(0,0,0,.55),0 0 0 1.5px rgba(0,0,0,.35),inset 0 2px 2px rgba(255,255,255,.35),inset 0 -3px 5px rgba(0,0,0,.3); } .push.on .cap { box-shadow:0 5px 7px -1px rgba(0,0,0,.5),0 0 0 1.5px rgba(0,0,0,.3),inset 0 2px 3px rgba(255,255,255,.65),inset 0 -3px 5px rgba(0,0,0,.18); }
  .face path { fill:none; stroke-width:5; } .track { stroke:rgba(255,255,255,.17); } .push .track { stroke:rgba(20,24,32,.24); } .level { stroke:color-mix(in srgb,var(--c) 66%,#fff); stroke-linecap:round; transition:stroke-dasharray .5s,opacity .3s; } .push .level { stroke:var(--c); } .run { stroke:#fff; opacity:0; } .moving .run { opacity:.95; animation:run 1.3s linear infinite; } @keyframes run { to { stroke-dashoffset:-100; } }
  .face ha-icon { position:absolute; inset:0; display:grid; place-items:center; --mdc-icon-size:calc(var(--s,58px)*.42); color:#eef1f6; transition:color .3s,transform .12s; } .push ha-icon { --mdc-icon-size:calc(var(--s,58px)*.36); } .face.on ha-icon { color:color-mix(in srgb,var(--c) 20%,#14100a); } .gone { opacity:.62; filter:grayscale(.9); }
  .wave { border:3px solid var(--c); opacity:0; pointer-events:none; }
`, Dm = class extends a {
	constructor(...e) {
		super(...e), this.buttons = [], this.states = {}, this.inverted = /* @__PURE__ */ new Set(), this.language = "en", this.top = 0, this.bottom = 0, this.edit = !1, this.size = [0, 0], this.timer = 0, this.held = !1, this.watch = new ResizeObserver(() => this.measure()), this.press = (e, t) => {
			e.button > 0 || (this.held = !1, clearTimeout(this.timer), this.edit ? (e.currentTarget.setPointerCapture(e.pointerId), this.down = {
				id: t.id,
				pointer: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				from: hm(this.buttons, this.area).get(t.id),
				moved: !1
			}, this.tell("button-choose", t.id)) : this.timer = window.setTimeout(() => {
				this.held = !0, this.tell("button-hold", t.id);
			}, 480));
		}, this.drag = (e, t) => {
			let n = this.down;
			if (!n || n.pointer !== e.pointerId) return;
			let r = e.clientX - n.x, i = e.clientY - n.y;
			!n.moved && Math.hypot(r, i) < 5 || (n.moved = !0, this.dragged = {
				id: t.id,
				at: _m(t, [n.from[0] + r, n.from[1] + i], this.buttons, this.area)
			});
		}, this.lift = (e, t) => {
			clearTimeout(this.timer);
			let n = this.down, r = this.dragged;
			n && n.pointer === e.pointerId && (this.down = this.dragged = void 0, n.moved && r && e.type !== "pointercancel" && this.tell("button-move", {
				id: t.id,
				...gm(t, r.at, this.buttons, this.area)
			}));
		}, this.key = (e, t) => {
			let n = e.shiftKey ? 40 : 8, r = {
				ArrowLeft: [-n, 0],
				ArrowRight: [n, 0],
				ArrowUp: [0, -n],
				ArrowDown: [0, n]
			};
			if (!this.edit || !r[e.key]) return;
			e.preventDefault(), e.stopPropagation();
			let i = hm(this.buttons, this.area).get(t.id);
			this.tell("button-move", {
				id: t.id,
				...gm(t, [i[0] + r[e.key][0], i[1] + r[e.key][1]], this.buttons, this.area)
			});
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.watch.observe(this), this.measure();
	}
	disconnectedCallback() {
		this.watch.disconnect(), clearTimeout(this.timer), this.down = this.dragged = void 0, super.disconnectedCallback();
	}
	measure() {
		let { offsetWidth: e, offsetHeight: t } = this;
		(e !== this.size[0] || t !== this.size[1]) && (this.size = [e, t]);
	}
	get area() {
		return {
			w: this.size[0],
			h: this.size[1],
			top: this.top,
			bottom: this.bottom
		};
	}
	tell(e, t) {
		this.dispatchEvent(new CustomEvent(e, { detail: t }));
	}
	free(e) {
		return gm(e, [1e6, 0], this.buttons, this.area);
	}
	pulse(e) {
		matchMedia("(prefers-reduced-motion: reduce)").matches || this.renderRoot.querySelector(`[data-button="${e}"] .wave`)?.animate([{
			opacity: .95,
			transform: "scale(1)"
		}, {
			opacity: 0,
			transform: "scale(1.6)"
		}], {
			duration: 560,
			easing: "cubic-bezier(.2,.7,.4,1)"
		});
	}
	tap(e) {
		this.edit ? this.tell("button-choose", e.id) : this.held ? this.held = !1 : this.tell("button-press", e.id);
	}
	render() {
		if (!this.size[0] || !this.buttons.length) return s;
		let e = this.language.startsWith("nl"), t = this.dragged, n = hm(t ? this.buttons.filter((e) => e.id !== t.id) : this.buttons, this.area);
		return t && n.set(t.id, t.at), this.buttons.map((r) => {
			let [i, a] = n.get(r.id), o = this.show?.(r) ?? Qp(this.states, r, this.inverted.has(r.entity || "")), c = r.name || m(this.states, r.entity) || (e ? "Knop" : "Button"), l = om(r);
			return ee`<button type="button" data-button=${r.id} class=${`${this.edit ? "edit" : ""} ${t?.id === r.id ? "dragged" : ""} ${this.chosen === r.id ? "chosen" : ""}`} style=${Cm({
				left: `${i}px`,
				top: `${a}px`,
				width: `${l}px`,
				height: `${l}px`,
				"--s": `${l}px`
			})} title=${c} aria-label=${c} aria-pressed=${this.edit ? this.chosen === r.id : o.on}
        @pointerdown=${(e) => this.press(e, r)} @pointermove=${(e) => this.drag(e, r)} @pointerup=${(e) => this.lift(e, r)} @pointercancel=${(e) => this.lift(e, r)} @pointerleave=${() => {
				this.edit || clearTimeout(this.timer);
			}} @contextmenu=${(e) => e.preventDefault()} @keydown=${(e) => this.key(e, r)} @click=${() => this.tap(r)}>${Tm(r, o)}${r.label ? ee`<span class="name">${c}</span>` : s}</button>`;
		});
	}
	static {
		this.styles = [Em, _`
    :host { position:absolute; inset:0; overflow:hidden; pointer-events:none; font:600 11.5px/1.3 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; } * { box-sizing:border-box; }
    button { position:absolute; margin:0; padding:0; border:0; background:none; color:inherit; font:inherit; transform:translate(-50%,-50%); pointer-events:auto; cursor:pointer; user-select:none; -webkit-user-select:none; -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
    button:focus-visible { outline:3px solid var(--orange,#f0a15e); outline-offset:4px; border-radius:24px; }
    @media(hover:hover) { button:hover .face { transform:scale(1.05); } } button:active:not(.edit) .face { transform:scale(.94); } button:active:not(.edit) .push { transform:none; } button:active:not(.edit) .push .cap { transform:translateY(3px) scale(.97); box-shadow:0 1px 2px rgba(0,0,0,.5),0 0 0 1.5px rgba(0,0,0,.35),inset 0 2px 5px rgba(0,0,0,.35); } button:active:not(.edit) .push ha-icon { transform:translateY(3px) scale(.97); }
    .name { position:absolute; left:50%; top:calc(100% + 4px); transform:translateX(-50%); max-width:92px; padding:1px 8px; border-radius:99px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; background:rgba(16,20,30,.68); color:#fff; }
    .edit { cursor:grab; touch-action:none; } .dragged { z-index:2; cursor:grabbing; } .dragged .face { transform:scale(1.08); } .chosen::before { content:""; position:absolute; inset:-6px; border:2.5px dashed var(--orange,#f0a15e); border-radius:36%; }
    @media(prefers-reduced-motion:reduce) { .moving .run { animation:none; } }
  `];
	}
};
D([l({ attribute: !1 })], Dm.prototype, "buttons", void 0), D([l({ attribute: !1 })], Dm.prototype, "states", void 0), D([l({ attribute: !1 })], Dm.prototype, "inverted", void 0), D([l()], Dm.prototype, "language", void 0), D([l({ type: Number })], Dm.prototype, "top", void 0), D([l({ type: Number })], Dm.prototype, "bottom", void 0), D([l({ type: Boolean })], Dm.prototype, "edit", void 0), D([l()], Dm.prototype, "chosen", void 0), D([l({ attribute: !1 })], Dm.prototype, "show", void 0), D([c()], Dm.prototype, "size", void 0), D([c()], Dm.prototype, "dragged", void 0), Dm = D([r("family-home-buttons")], Dm);
export { oe as $, Ad as A, Sn as B, $f as C, Of as D, Mf as E, ie as F, le as G, pt as H, J as I, pa as J, dn as K, Ua as L, Bs as M, ei as N, bf as O, _i as P, se as Q, zs as R, tp as S, Gf as T, ce as U, ft as V, ue as W, ae as X, ts as Y, I as Z, Qf as _, Gp as a, bt as at, Yf as b, Up as c, G as ct, tm as d, Is as et, Xp as f, ep as g, Ip as h, em as i, re as it, Dd as j, Nd as k, Hp as l, P as lt, Zp as m, Em as n, fn as nt, Vp as o, br as ot, Qp as p, Pn as q, Cm as r, Ee as rt, Wp as s, wn as st, Tm as t, rc as tt, $p as u, Zf as v, np as w, Jf as x, Xf as y, ur as z };
