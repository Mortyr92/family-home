import { a as e, c as t, i as n, l as r, n as i, o as a, r as o, t as s, u as c } from "./family-home-decorate-CNNUJrGC.js";
import { A as l, C as u, D as d, E as f, F as p, I as m, L as h, N as g, O as _, P as v, R as y, S as b, T as ee, _ as te, a as ne, b as re, c as ie, d as ae, f as oe, g as x, h as se, i as S, j as ce, k as C, l as w, m as le, p as ue, r as T, s as de, u as fe, w as E, x as D, y as pe } from "./family-home-house-BmxO3a_8.js";
import { A as me, D as he, E as ge, G as _e, M as ve, O as ye, P as be, T as xe, W as Se, X as Ce, _ as we, a as Te, at as Ee, c as De, i as Oe, k as O, n as ke, nt as Ae, o as je, r as Me, t as Ne, u as Pe, w as Fe, y as k } from "./family-home-controls-CVuW7iqi.js";
// src/catalog.ts
var A = (e) => e.split(" ").map((e) => ({
	tool: {
		type: "item",
		kind: e
	},
	...j(y[e])
})), j = ({ en: e, nl: t, icon: n, find: r }) => ({
	en: e,
	nl: t,
	icon: n,
	find: r
}), M = [
	{
		id: "openings",
		en: "Doors & windows",
		nl: "Deuren & ramen",
		icon: "mdi:door",
		entries: Object.entries(C).map(([e, t]) => ({
			tool: {
				type: "opening",
				kind: e
			},
			...j(t)
		}))
	},
	{
		id: "covers",
		en: "Shutters & shading",
		nl: "Rolluiken & zonwering",
		icon: "mdi:window-shutter",
		entries: Object.entries(w).map(([e, t]) => ({
			tool: {
				type: "cover",
				kind: e
			},
			...j(t)
		}))
	},
	{
		id: "lamps",
		en: "Lamps",
		nl: "Lampen",
		icon: "mdi:lightbulb-outline",
		entries: Object.entries(E).map(([e, t]) => ({
			tool: {
				type: "lamp",
				kind: e
			},
			...j(t)
		}))
	},
	{
		id: "climate",
		en: "Climate & ventilation",
		nl: "Airco & verwarming",
		icon: "mdi:air-conditioner",
		entries: A("airco aircofloor mobileairco outdoorunit radiator columnradiator towelrail thermostat heater boiler watertank woodstove fireplace fan ceilingfan ventunit vent purifier")
	},
	{
		id: "smart",
		en: "Smart home & power",
		nl: "Slim huis & elektra",
		icon: "mdi:home-automation",
		entries: A("device camera doorbell motion smoke alarm thermostat lightswitch socket tablet smartspeaker speaker accesspoint rack robotvacuum meterbox solar inverter battery charger")
	},
	{
		id: "living",
		en: "Living room",
		nl: "Woonkamer",
		icon: "mdi:sofa-outline",
		entries: A("sofa cornersofa armchair pouf coffee roundcoffee sidetable tv tvunit sideboard bookcase cabinet fireplace woodstove piano speaker aquarium rug roundrug")
	},
	{
		id: "kitchen",
		en: "Kitchen & dining",
		nl: "Keuken & eethoek",
		icon: "mdi:silverware-fork-knife",
		entries: A("table roundtable oval chair bench barstool highchair kitchen basecabinet cornercabinet island upper tallunit stove hood fridge sidebyside dishwasher microwave coffeemaker")
	},
	{
		id: "bedroom",
		en: "Bedroom",
		nl: "Slaapkamer",
		icon: "mdi:bed-outline",
		entries: A("bed singlebed bunkbed crib nightstand wardrobe cabinet dresser vanity changing")
	},
	{
		id: "bathroom",
		en: "Bathroom & laundry",
		nl: "Badkamer & was",
		icon: "mdi:shower",
		entries: A("toilet walltoilet fountain sink doublesink bathmirror bath freebath shower walkin towelrail washer dryer laundrybasket")
	},
	{
		id: "office",
		en: "Office",
		nl: "Werkkamer",
		icon: "mdi:desk",
		entries: A("desk cornerdesk officechair monitor computer printer filecabinet bookcase whiteboard")
	},
	{
		id: "decoration",
		en: "Decoration",
		nl: "Decoratie",
		icon: "mdi:flower-outline",
		entries: A("picture mirror clock shelf plant palm vase candles rug roundrug coatrack shoecabinet christmastree")
	},
	{
		id: "building",
		en: "Stairs & building parts",
		nl: "Trappen & bouwdelen",
		icon: "mdi:stairs",
		entries: A("stairs cornerstairs spiral ladder railing glassrailing column roundcolumn beam lowwall glasswall ductbox block")
	},
	{
		id: "hobby",
		en: "Children, sport & pets",
		nl: "Kind, sport & dier",
		icon: "mdi:teddy-bear",
		entries: A("crib changing bunkbed highchair toybox treadmill exercisebike weights billiard dogbed cattree")
	},
	{
		id: "garden",
		en: "Garden",
		nl: "Tuin",
		icon: "mdi:tree-outline",
		entries: A("tree conifer shrub hedge flowerbed planter gardenset loungeset gardenbench lounger parasol pergola glassroof glassveranda bbq firepit pool hottub pond trampoline swing sandbox shed greenhouse fence lowfence gate mower rainbarrel bins")
	},
	{
		id: "garage",
		en: "Garage & storage",
		nl: "Garage & berging",
		icon: "mdi:garage-variant",
		entries: A("car van charger bicycle motorbike workbench rackshelves freezer washer dryer boiler bins")
	}
];
function Ie(e) {
	let t = e.toLowerCase().split(/\s+/).filter(Boolean), n = /* @__PURE__ */ new Set();
	return t.length ? M.flatMap((e) => e.entries.map((t) => ({
		entry: t,
		text: `${t.en} ${t.nl} ${t.find || ""} ${e.en} ${e.nl}`.toLowerCase().replace(/\u00ad/g, ""),
		name: `${t.en} ${t.nl} ${t.find || ""}`.toLowerCase().replace(/\u00ad/g, "")
	}))).filter(({ text: e }) => t.every((t) => e.includes(t))).sort((e, n) => Number(!t.every((t) => e.name.includes(t))) - Number(!t.every((e) => n.name.includes(e)))).map(({ entry: e }) => e).filter(({ tool: e }) => {
		let t = `${e.type}/${e.kind}`;
		return !n.has(t) && !!n.add(t);
	}) : [];
}
// src/thumbs.ts
var Le = 112, N = /* @__PURE__ */ new Map(), P;
function Re() {
	if (!P) {
		let e = new he({
			alpha: !0,
			antialias: !0,
			preserveDrawingBuffer: !0
		}), t = new Ae(), n = new be(16777215, 2.3);
		e.setSize(Le, Le, !1), n.position.set(-1.5, 3, 2.4), t.add(n, new ye(16777215, 1.5)), P = {
			renderer: e,
			scene: t,
			camera: new Ce(24, 1, .01, 100)
		};
	}
	return P;
}
function F(e) {
	if (N.has(e)) return N.get(e) || void 0;
	let t = y[e], n = "";
	if (t && e !== "device") try {
		let { renderer: r, scene: i, camera: a } = Re(), o = new Fe(1), s = [];
		if (ge(o, {
			id: "",
			kind: e,
			x: 0,
			y: 0,
			w: t.w,
			d: t.d,
			h: t.h,
			color: t.color,
			angle: 0
		}, 0, 0, 0), (e === "tv" || e === "tablet") && o.at(0, 0, 0, 0, () => o.box(0, t.d / 2 + .004, .02, t.w - .04, .004, t.h - .04, {
			color: "#6fa3c4",
			room: 0
		}, .001)), e === "fan" || e === "ceilingfan") for (let n = 0; n < 5; n++) {
			let r = n / 5 * Math.PI * 2, i = Math.cos(r), a = Math.sin(r), s = t.w / 2, c = e === "fan" ? t.h - s : .06, l = .07, u = {
				color: e === "fan" ? "#b9c4cb" : t.color,
				room: 0
			};
			e === "fan" ? o.quad([
				-a * .05,
				.02,
				c + i * .05
			], [
				a * .05,
				.02,
				c - i * .05
			], [
				i * s - a * l,
				.02,
				c + a * s + i * l
			], [
				i * s + a * l,
				.02,
				c + a * s - i * l
			], [
				0,
				1,
				0
			], u, 1) : o.at(0, 0, 0, n * 72, () => o.box(s / 2 + .05, 0, c, s - .1, .14, .014, u));
		}
		for (let [e, t] of o.parts) {
			let n = new me(), r = (e) => new Float32Array(e.map((t, n) => e[n % 3 == 0 ? n : n % 3 == 1 ? n + 1 : n - 1]));
			n.setAttribute("position", new O(r(t.position), 3)), n.setAttribute("normal", new O(r(t.normal), 3)), n.setAttribute("uv", new O(new Float32Array(t.uv), 2)), n.setAttribute("color", new O(new Float32Array(t.color), 3)), n.setIndex(t.index);
			let a = e === "glass", o = new Se(n, new _e({
				vertexColors: !0,
				map: xe(e),
				side: 2,
				emissive: new ve(e === "leaves" ? 1713172 : 1052688),
				transparent: a,
				opacity: a ? .35 : 1
			}));
			i.add(o), s.push(o);
		}
		let c = [
			1e9,
			1e9,
			1e9
		], l = [
			-1e9,
			-1e9,
			-1e9
		];
		for (let e of o.parts.values()) e.position.forEach((e, t) => {
			c[t % 3] = Math.min(c[t % 3], e), l[t % 3] = Math.max(l[t % 3], e);
		});
		let [u, d, f] = c.map((e, t) => (e + l[t]) / 2), p = Math.hypot(...c.map((e, t) => l[t] - e)) / 2 / Math.sin(12 * Math.PI / 180) * 1, m = t.top ? -.3 : .42;
		a.position.set(u + p * .5, f + p * m, d + p * .78), a.lookAt(u, f, d), a.near = p / 50, a.far = p * 3, a.updateProjectionMatrix(), r.render(i, a), n = r.domElement.toDataURL("image/png");
		for (let e of s) e.removeFromParent(), e.geometry.dispose(), e.material.dispose();
	} catch {}
	return N.set(e, n), n || void 0;
}
function ze() {
	P?.renderer.dispose(), P?.renderer.forceContextLoss(), P = void 0;
}
// src/house-file.ts
var Be = (e) => JSON.stringify(e, null, 1), I = (e, t) => {
	throw Error(`${e || "file"}: ${t}`);
}, L = (e, t) => (n, r) => typeof n == "number" && Number.isFinite(n) && n >= e && n <= t ? n : I(r, `expected a number from ${e} to ${t}`), R = (e) => (t, n) => typeof t == "string" && t.length <= e ? t : I(n, `expected a text of at most ${e} characters`), z = (e, t, n = 1e3) => (r, i) => typeof r == "string" && r.length <= n && e.test(r) ? r : I(i, `expected ${t}`), B = (...e) => (t, n) => e.includes(t) ? t : I(n, `expected one of ${e.join(", ")}`), V = (e, t) => typeof e == "boolean" ? e : I(t, "expected true or false"), H = (e, t, n = 0) => (r, i) => Array.isArray(r) && r.length >= n && r.length <= t ? r.map((t, n) => e(t, `${i}[${n}]`)) : I(i, `expected a list of ${n} to ${t}`), U = (e) => ({ optional: e }), W = (e) => (t, n) => {
	if (!t || typeof t != "object" || Array.isArray(t)) return I(n, "expected an object");
	let r = {};
	for (let [i, a] of Object.entries(e)) {
		let e = t[i], o = n ? `${n}.${i}` : i;
		e === void 0 ? typeof a == "function" && I(o, "is missing") : r[i] = (typeof a == "function" ? a : a.optional)(e, o);
	}
	return r;
}, G = z(/^[A-Za-z0-9_-]{1,40}$/, "an id of letters, digits, _ or -"), K = z(/^#[0-9a-fA-F]{6}$/, "a color like #a98577"), q = z(/^([a-z0-9_]+\.[a-z0-9_]+)?$/, "an entity like light.kitchen"), Ve = z(/^([a-z0-9]+:[a-z0-9-]+)?$/, "an icon like mdi:fan", 80), J = L(-500, 500), Y = L(0, 100), X = L(-3600, 3600), He = H(J, 2, 2), Ue = W({
	id: G,
	name: R(80),
	floor: B("wood", "tile", "carpet", "concrete", "grass", "paving", "slate", "planks"),
	wall: K,
	points: H(He, 60, 3),
	outdoor: U(V),
	sensor: U(q),
	area: U(R(100)),
	hidden: U(V),
	lights: U(H(z(/^(group:[A-Za-z0-9_-]{1,40}|[a-z0-9_]+\.[a-z0-9_]+)$/, "a lamp like light.kitchen or a group"), 60))
}), We = W({
	id: G,
	name: R(80),
	entities: H(q, 100)
}), Ge = W({
	kind: B(...Object.keys(w)),
	entity: U(q),
	invert: U(V)
}), Ke = W({
	id: G,
	kind: B(...Object.keys(C)),
	x: J,
	y: J,
	width: Y,
	height: Y,
	sill: Y,
	entity: U(q),
	open: U(V),
	flip: U(V),
	swing: U(V),
	bars: U(V),
	cover: U(Ge),
	cover2: U(Ge)
}), qe = W({
	id: G,
	kind: B(...Object.keys(E)),
	x: J,
	y: J,
	z: L(-10, 20),
	beam: L(5, 360),
	angle: X,
	length: Y,
	lumen: L(0, 5e4),
	entity: U(q),
	parts: U(H(q, 6))
}), Je = W({
	id: G,
	kind: B(...Object.keys(y)),
	x: J,
	y: J,
	w: Y,
	d: Y,
	h: Y,
	angle: X,
	color: K,
	z: U(L(0, 20)),
	flip: U(V),
	entity: U(q),
	name: U(R(80)),
	icon: U(Ve)
}), Ye = W({
	id: G,
	kind: B("gable", "hip", "shed", "flat"),
	x: J,
	y: J,
	w: Y,
	d: Y,
	angle: X,
	pitch: L(0, 75),
	color: K,
	chimney: U(V)
}), Xe = W({
	src: z(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "a JPEG picture inside the file", 15e5),
	x: J,
	y: J,
	width: L(.1, 500),
	ratio: L(.01, 100)
}), Ze = W({
	id: G,
	name: R(80),
	height: L(1, 10),
	rooms: H(Ue, 80),
	openings: H(Ke, 200),
	lamps: H(qe, 200),
	items: H(Je, 400),
	roofs: U(H(Ye, 20)),
	underlay: U(Xe)
}), Qe = W({
	version: B(1),
	north: L(-360, 360),
	floors: H(Ze, 8, 1),
	outside: W({
		wall: B("brick", "plaster", "boards"),
		color: K,
		frame: K,
		door: K
	}),
	groups: U(H(We, 60)),
	names: U(V)
});
function $e(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return I("", "is not a house file (no valid JSON)");
	}
	let n = Qe(t, ""), r = /* @__PURE__ */ new Set();
	for (let e of n.floors) {
		e.roofs ??= [], r.has(e.id) && I("floors", `id ${e.id} is used twice`), r.add(e.id);
		let t = /* @__PURE__ */ new Set();
		for (let n of [
			...e.rooms,
			...e.openings,
			...e.lamps,
			...e.items,
			...e.roofs
		]) t.has(n.id) && I(e.name, `id ${n.id} is used twice`), t.add(n.id);
	}
	return n;
}
// src/house-builder.ts
var Z, Q = (e) => JSON.parse(JSON.stringify(e)), $ = class extends e {
	constructor(...e) {
		super(...e), this.revision = 0, this.states = {}, this.language = "en", this.floorId = "", this.group = "rooms", this.search = "", this.mode = window.innerWidth < 900 ? "plan" : "both", this.view = "cut", this.night = !0, this.lampsOn = !0, this.box = {
			x: -1,
			y: -1,
			w: 12
		}, this.planSize = [600, 500], this.notice = "", this.conflict = !1, this.busy = !1, this.dirty = !1, this.watch = new ResizeObserver(() => this.measure()), this.undo = [], this.redo = [], this.base = 0, this.tryout = /* @__PURE__ */ new Map(), this.fingers = /* @__PURE__ */ new Map(), this.settle = 0, this.queued = 0, this.key = (e) => {
			let t = e.composedPath()[0];
			if (![
				"INPUT",
				"SELECT",
				"TEXTAREA"
			].includes(t?.tagName)) {
				if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") e.preventDefault(), e.shiftKey ? this.back(this.redo, this.undo) : this.back(this.undo, this.redo);
				else if (e.key === "Escape") this.tool = void 0, this.drawing = void 0;
				else if ((e.key === "Delete" || e.key === "Backspace") && this.selected) e.preventDefault(), this.erase();
				else if (e.key.startsWith("Arrow") && this.selected && this.selected.type !== "opening") {
					e.preventDefault();
					let t = e.shiftKey ? .5 : .05, n = {
						ArrowLeft: [-t, 0],
						ArrowRight: [t, 0],
						ArrowUp: [0, -t],
						ArrowDown: [0, t]
					};
					this.edit(() => this.shift(...n[e.key]));
				}
			}
		}, this.planDown = (e) => {
			if (e.button > 0) return;
			if (e.currentTarget.setPointerCapture(e.pointerId), this.fingers.set(e.pointerId, [e.clientX, e.clientY]), this.fingers.size === 2) {
				let [e, t] = [...this.fingers.values()];
				this.drag?.before && (this.house = this.drag.before, this.undo.pop(), this.changed()), this.drag = void 0, this.tool?.type !== "shape" && (this.drawing = void 0), this.pinch = {
					gap: Math.hypot(e[0] - t[0], e[1] - t[1]),
					w: this.box.w,
					at: this.at({
						clientX: (e[0] + t[0]) / 2,
						clientY: (e[1] + t[1]) / 2
					})
				};
				return;
			}
			let t = this.at(e), n = e.target, r = n.closest("[data-type]")?.dataset, i = n.dataset.handle, a = (n, r) => {
				this.drag = {
					type: n,
					id: e.pointerId,
					from: t,
					last: t,
					screen: [e.clientX, e.clientY],
					moved: !1,
					index: r
				};
			};
			if (this.tool) this.tool.type === "room" || this.tool.type === "outdoor" ? (a("draw"), this.drawing = [m(this.floor, t)]) : a("pan");
			else if (i) {
				let [e, t] = i.split(":");
				a(e, Number(t));
			} else {
				if (r) {
					let e = this.selected?.id === r.id;
					if (r.type !== "room" || e) {
						this.select({
							type: r.type,
							id: r.id
						}), a("move");
						return;
					}
				}
				a("pan");
			}
		}, this.planMove = (e) => {
			if (this.fingers.has(e.pointerId) && this.fingers.set(e.pointerId, [e.clientX, e.clientY]), this.pinch && this.fingers.size === 2) {
				let [e, t] = [...this.fingers.values()], n = Math.min(Math.max(this.pinch.w * this.pinch.gap / Math.max(Math.hypot(e[0] - t[0], e[1] - t[1]), 20), 2), 120), r = this.plan.getBoundingClientRect(), i = n / this.planSize[0];
				this.box = {
					w: n,
					x: this.pinch.at[0] - ((e[0] + t[0]) / 2 - r.left) * i,
					y: this.pinch.at[1] - ((e[1] + t[1]) / 2 - r.top) * i
				};
				return;
			}
			let t = this.at(e);
			this.tool && (this.pointer = this.tool.type === "shape" || this.tool.type === "room" || this.tool.type === "outdoor" ? m(this.floor, t) : t);
			let n = this.drag;
			if (!n || n.id !== e.pointerId) return;
			if (!n.moved) {
				if (Math.hypot(e.clientX - n.screen[0], e.clientY - n.screen[1]) < 6) return;
				n.moved = !0, [
					"move",
					"corner",
					"edge"
				].includes(n.type) && (n.before = Q(this.house), this.remember());
			}
			if (n.type === "pan") {
				this.box = {
					...this.box,
					x: this.box.x - (t[0] - n.from[0]),
					y: this.box.y - (t[1] - n.from[1])
				};
				return;
			}
			if (n.type === "draw") {
				this.drawing = [this.drawing[0], m(this.floor, t)];
				return;
			}
			let r = this.selected;
			if (!r) return;
			this.house = Q(n.before);
			let i = t[0] - n.from[0], a = t[1] - n.from[1], o = this.floor;
			if (r.type === "room") {
				let e = this.thing("room", r.id);
				if (n.type === "corner") ee(o, e, n.index, m(o, [e.points[n.index][0] + i, e.points[n.index][1] + a], .1, e.id));
				else if (n.type === "edge") {
					let t = e.points[n.index], r = e.points[(n.index + 1) % e.points.length], s = Math.hypot(r[0] - t[0], r[1] - t[1]) || 1, c = [-(r[1] - t[1]) / s, (r[0] - t[0]) / s], l = i * c[0] + a * c[1], u = m(o, [t[0] + c[0] * l, t[1] + c[1] * l], .1, e.id), d = (u[0] - t[0]) * c[0] + (u[1] - t[1]) * c[1];
					f(o, e, n.index, c[0] * d, c[1] * d);
				} else {
					let t = e.points[0], n = m(o, [t[0] + i, t[1] + a], .1, e.id);
					this.shift(n[0] - t[0], n[1] - t[1]);
				}
			} else {
				let e = this.thing(r.type, r.id);
				this.moveTo(r.type, e, [e.x + i, e.y + a]);
			}
			this.changed(!0);
		}, this.planUp = (e) => {
			if (this.fingers.delete(e.pointerId), this.pinch) {
				this.fingers.size || (this.pinch = void 0);
				return;
			}
			let t = this.drag;
			if (!t || t.id !== e.pointerId) return;
			this.drag = void 0;
			let n = this.at(e);
			if (t.type === "draw") {
				let [e, t] = this.drawing || [];
				if (this.drawing = void 0, e && t && Math.abs(e[0] - t[0]) >= .5 && Math.abs(e[1] - t[1]) >= .5) {
					let [n, r] = [Math.min(e[0], t[0]), Math.max(e[0], t[0])], [i, a] = [Math.min(e[1], t[1]), Math.max(e[1], t[1])];
					this.addRoom([
						[n, i],
						[r, i],
						[r, a],
						[n, a]
					], this.tool?.type === "outdoor");
				} else this.notice = this.s("Drag from one corner of the room to the opposite one.", "Sleep van de ene hoek van de kamer naar de hoek ertegenover.");
			} else if (t.moved) t.before && this.changed();
			else if (this.tool?.type === "shape") {
				let e = m(this.floor, n), t = this.drawing || [];
				t.length > 2 && Math.hypot(e[0] - t[0][0], e[1] - t[0][1]) < Math.max(.25, 14 / this.scale) ? this.close() : (!t.length || Math.hypot(e[0] - t.at(-1)[0], e[1] - t.at(-1)[1]) > .05) && (this.drawing = [...t, e]);
			} else if (this.tool?.type === "measure") {
				let e = [...this.drawing || [], n];
				this.drawing = e;
			} else if (this.tool) this.put(n);
			else if (t.type === "pan") {
				let t = e.composedPath()[0]?.dataset ? this.under(e) : void 0;
				this.select(t);
			}
		}, this.wheel = (e) => {
			e.preventDefault(), this.zoom(e.deltaY > 0 ? 1.12 : .89, this.at(e));
		}, this.importHouse = async (e) => {
			let t = e.target, n = t.files?.[0];
			if (t.value = "", n) try {
				if (n.size > 15e6) throw Error(this.s("the file is too large", "het bestand is te groot"));
				let e = $e(await n.text());
				if (!D(this.house) && !confirm(this.s("Replace the house by the one in this file? Nothing is saved until you press Save.", "Het huis vervangen door dat uit dit bestand? Er wordt niets opgeslagen tot je op Opslaan drukt."))) return;
				this.edit(() => {
					this.house = e, this.floorId = e.floors[0].id, this.selected = void 0, this.tool = void 0, this.drawing = void 0;
				}), this.scene?.setHouse(this.house), this.light(), this.fit(), this.notice = this.s("Imported. Check the house and press Save.", "Geïmporteerd. Controleer het huis en druk op Opslaan.");
			} catch (e) {
				this.notice = `${this.s("This file cannot be imported", "Dit bestand kan niet worden geïmporteerd")}: ${e.message}`;
			}
		}, this.picture = async (e) => {
			let t = e.target, n = t.files?.[0];
			if (t.value = "", n) try {
				let e = await createImageBitmap(n), t = Math.min(1400 / Math.max(e.width, e.height), 1), r = "";
				for (let n = .82;; n -= .12) {
					let i = document.createElement("canvas");
					i.width = Math.max(1, Math.round(e.width * t)), i.height = Math.max(1, Math.round(e.height * t));
					let a = i.getContext("2d");
					if (a.fillStyle = "#fff", a.fillRect(0, 0, i.width, i.height), a.drawImage(e, 0, 0, i.width, i.height), r = i.toDataURL("image/jpeg", n), r.length < 9e5 || n < .4) break;
					t *= .85;
				}
				this.edit(() => this.floor.underlay = {
					src: r,
					x: 0,
					y: 0,
					width: 10,
					ratio: e.width / e.height
				}), this.fit();
			} catch {
				this.notice = this.s("This picture cannot be opened.", "Deze foto kan niet worden geopend.");
			}
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	get nl() {
		return this.language.startsWith("nl");
	}
	get floor() {
		return this.house.floors.find((e) => e.id === this.floorId) || this.house.floors[0];
	}
	connectedCallback() {
		super.connectedCallback(), Z ? ({house: this.house, undo: this.undo, redo: this.redo, revision: this.base} = Z, this.dirty = !0) : (this.house = this.saved ? Q(this.saved) : ue(this.s("Ground floor", "Begane grond")), this.base = this.revision), this.floorId = this.house.floors[0].id, window.addEventListener("keydown", this.key), this.fit(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		window.removeEventListener("keydown", this.key), this.watch.disconnect(), this.scene?.dispose(), this.scene = void 0, ze(), clearTimeout(this.settle), cancelAnimationFrame(this.queued), super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		this.plan && this.watch.observe(this.plan.parentElement), this.solid && this.watch.observe(this.solid);
		try {
			let e = this.solid.querySelector("canvas"), t = document.createElement("canvas");
			e.replaceWith(t), this.scene = new ke(t), this.scene.onTap = (e) => this.tapSolid(e), this.scene.onGrab = (e) => this.tool || e.id !== this.selected?.id ? !1 : (this.grabbed = void 0, this.remember(), !0), this.scene.onMove = (e, t) => {
				let n = this.thing(e.type, e.id);
				n && (this.grabbed ??= [t[0] - n.x, t[1] - n.y], this.moveTo(e.type, n, [t[0] - this.grabbed[0], t[1] - this.grabbed[1]]), this.changed(!0));
			}, this.scene.onDrop = () => this.changed(), this.solid.querySelector(".no3d").hidden = !0;
		} catch {
			this.scene = void 0;
		}
		this.measure(), this.fit(), this.scene?.setHouse(this.house), this.light();
	}
	measure() {
		let e = this.plan?.parentElement?.getBoundingClientRect(), t = this.solid?.getBoundingClientRect();
		if (e?.width) {
			let t = this.planSize[0] !== e.width;
			this.planSize = [e.width, e.height], t && !this.dirty && this.fit();
		}
		t?.width && this.scene?.resize(t.width, t.height);
	}
	light() {
		this.scene?.setStates({
			light: () => ({
				level: this.lampsOn ? .9 : 0,
				color: we(2800)
			}),
			cover: (e, t) => this.tryout.get(`${e.id}/${t}`) ?? 0,
			open: (e) => e.kind === "gap" ? 1 : this.tryout.get(`${e.id}/open`) ?? +!!e.open,
			on: () => this.lampsOn,
			air: (e) => this.airOf(e),
			sun: () => this.night ? {
				elevation: -9,
				azimuth: 280
			} : {
				elevation: 38,
				azimuth: 200
			}
		});
	}
	airOf(e) {
		return [
			void 0,
			"heat",
			"cool",
			"fan"
		][this.tryout.get(`${e.id}/air`) ?? (e.kind.includes("airco") ? 2 : e.kind === "fan" ? 3 : 1)];
	}
	changed(e = !1) {
		this.dirty = !0, Z = {
			house: this.house,
			revision: this.base,
			undo: this.undo,
			redo: this.redo
		}, this.requestUpdate(), clearTimeout(this.settle);
		let t = (e) => {
			this.scene?.updateFloor(this.house, this.floorId, e), this.light(), this.mark();
		};
		e ? (this.queued ||= requestAnimationFrame(() => {
			this.queued = 0, t(!0);
		}), this.settle = window.setTimeout(() => t(!1), 400)) : (cancelAnimationFrame(this.queued), this.queued = 0, this.settle = window.setTimeout(() => t(!1), 30));
	}
	mark() {
		let e = this.selected;
		this.scene?.mark(e && e.type !== "room" && e.type !== "roof" ? {
			type: e.type,
			id: e.id
		} : void 0);
	}
	remember() {
		this.undo.push(JSON.stringify(this.house)), this.undo.length > 60 && this.undo.shift(), this.redo = [];
	}
	edit(e) {
		this.remember(), e(), this.changed();
	}
	back(e, t) {
		let n = e.pop();
		n && (t.push(JSON.stringify(this.house)), this.house = JSON.parse(n), this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.selected && !this.thing(this.selected.type, this.selected.id) && (this.selected = void 0), this.tool?.type === "group" && !this.groupOpen && (this.tool = void 0), this.scene?.setHouse(this.house), this.changed());
	}
	list(e, t = this.floor) {
		return {
			room: t.rooms,
			opening: t.openings,
			lamp: t.lamps,
			item: t.items,
			roof: t.roofs
		}[e];
	}
	thing(e, t) {
		return this.list(e).find((e) => e.id === t);
	}
	moveTo(e, t, [n, r]) {
		if (e === "opening") {
			let e = d(h(this.floor), [n, r], t.width, 1.2);
			if (e) {
				let n = v(e.at, .05);
				t.x = v(e.run.a[0] + e.run.dir[0] * n, .001), t.y = v(e.run.a[1] + e.run.dir[1] * n, .001);
			}
			return;
		}
		let i = e === "item" && Math.min(t.w, t.d) < .3 ? .01 : .05;
		t.x = v(n, i), t.y = v(r, i);
	}
	shift(e, t) {
		let n = this.selected;
		if (n) {
			if (n.type === "room") {
				let r = this.thing("room", n.id), i = l(this.floor, r);
				for (let n of r.points) n[0] = v(n[0] + e, .001), n[1] = v(n[1] + t, .001);
				for (let n of [
					...i.lamps,
					...i.items,
					...i.openings
				]) n.x = v(n.x + e, .001), n.y = v(n.y + t, .001);
			} else {
				let r = this.thing(n.type, n.id);
				r.x = v(r.x + e, .001), r.y = v(r.y + t, .001);
			}
		}
	}
	erase() {
		let e = this.selected;
		e && this.edit(() => {
			let t = this.list(e.type), n = t.findIndex((t) => t.id === e.id);
			n >= 0 && t.splice(n, 1), this.selected = void 0;
		});
	}
	duplicate() {
		let e = this.selected;
		if (!e || e.type === "room" || e.type === "roof") return;
		let t = Q(this.thing(e.type, e.id));
		t.id = _(), this.edit(() => {
			this.moveTo(e.type, t, [t.x + .6, t.y + (e.type === "opening" ? .6 : 0)]), this.list(e.type).push(t), this.selected = {
				type: e.type,
				id: t.id
			};
		});
	}
	addRoom(e, t = !1) {
		this.edit(() => {
			let n = this.floor.rooms.length + 1, r = {
				id: _(),
				name: t ? this.s("Garden", "Tuin") : `${this.s("Room", "Kamer")} ${n}`,
				points: e,
				floor: t ? "paving" : "wood",
				wall: "#ece7de",
				...t ? { outdoor: t } : {}
			};
			this.floor.rooms.push(r), this.selected = {
				type: "room",
				id: r.id
			};
		});
	}
	put(e) {
		let t = this.tool;
		if (t) {
			if (t.type === "group") {
				let t = this.floor.lamps.map((t) => ({
					lamp: t,
					gap: Math.hypot(t.x - e[0], t.y - e[1]) - (b(t.kind) ? t.length / 2 : 0)
				})).sort((e, t) => e.gap - t.gap)[0];
				t && t.gap < Math.max(.3, 20 / this.scale) && this.inGroup(t.lamp);
			} else if (t.type === "opening") {
				let { width: n, height: r, sill: i } = C[t.kind], a = d(h(this.floor), e, n, .8);
				if (!a) {
					this.notice = this.s("Tap on a wall to place it there.", "Tik op een muur om het daar te plaatsen.");
					return;
				}
				let o = {
					id: _(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					width: n,
					height: Math.min(r, this.floor.height - i),
					sill: i,
					...re(t.kind) && !a.run.exterior ? { open: !0 } : {}
				};
				if (this.moveTo("opening", o, e), te(this.floor, o)) {
					this.notice = this.s("There is already a door or window here. Tap another place, or press Done to change that one.", "Hier zit al een deur of raam. Tik ergens anders, of druk op Klaar om die aan te passen.");
					return;
				}
				this.notice = "", this.edit(() => {
					this.floor.openings.push(o), this.selected = {
						type: "opening",
						id: o.id
					};
				});
			} else if (t.type === "cover") {
				let n = ce(this.floor).filter((e) => x(e.opening.kind)).map((t) => {
					let n = (e[0] - t.x) * t.run.dir[0] + (e[1] - t.y) * t.run.dir[1], r = (e[0] - t.x) * t.run.out[0] + (e[1] - t.y) * t.run.out[1];
					return {
						opening: t.opening,
						gap: Math.hypot(Math.max(Math.abs(n) - (t.to - t.from) / 2, 0), r)
					};
				}).sort((e, t) => e.gap - t.gap)[0];
				n && n.gap < .9 ? this.cover(n.opening, t.kind) : this.notice = this.s("Tap a window or a glass door.", "Tik op een raam of een glazen deur.");
			} else if (t.type === "lamp") {
				let { z: n, beam: r, lumen: i, length: a } = E[t.kind], o = {
					id: _(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					z: n,
					beam: r,
					lumen: i,
					length: a,
					angle: 0,
					...t.kind === "column" ? { parts: [
						,
						,
						,
						,
						,
						,
					].fill("") } : {}
				};
				if (t.kind === "wall" || t.kind === "updown") {
					let t = d(h(this.floor), e, 0, 1.5);
					if (t) {
						let n = Math.sign((e[0] - t.x) * -t.run.dir[1] + (e[1] - t.y) * t.run.dir[0]) || 1, r = [-t.run.dir[1] * n, t.run.dir[0] * n], i = t.run.exterior && r[0] * t.run.out[0] + r[1] * t.run.out[1] > 0 ? .3 : .12;
						e = [t.x + r[0] * i, t.y + r[1] * i], o.angle = Math.round(Math.atan2(r[1], r[0]) * 180 / Math.PI);
					}
				}
				this.edit(() => {
					o.x = v(e[0], ["wall", "updown"].includes(t.kind) ? .01 : .05), o.y = v(e[1], ["wall", "updown"].includes(t.kind) ? .01 : .05), this.floor.lamps.push(o), this.selected = {
						type: "lamp",
						id: o.id
					};
				});
			} else if (t.type === "item") {
				let { w: n, d: r, h: i, color: a } = y[t.kind], o = {
					id: _(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					w: n,
					d: r,
					h: i,
					color: a,
					angle: 0
				};
				t.kind === "solar" && this.onRoof(o, e), this.edit(() => {
					this.moveTo("item", o, t.kind === "solar" ? e : this.toWall(o, e)), this.floor.items.push(o), this.selected = {
						type: "item",
						id: o.id
					};
				});
			}
		}
	}
	cover(e, t) {
		this.edit(() => {
			let n = !!w[t].outside;
			p(e, n, t), this.tryout.set(`${e.id}/${+(fe(e, n) === "cover2")}`, .5), this.selected = {
				type: "opening",
				id: e.id
			};
		}), this.notice = "";
	}
	onRoof(e, [t, n]) {
		let r = this.floor.roofs.find((e) => {
			let r = -e.angle * Math.PI / 180, i = (t - e.x) * Math.cos(r) - (n - e.y) * Math.sin(r), a = (t - e.x) * Math.sin(r) + (n - e.y) * Math.cos(r);
			return Math.abs(i) <= e.w / 2 && Math.abs(a) <= e.d / 2;
		});
		if (!r) return;
		if (r.kind === "flat") {
			e.z = this.floor.height + .23;
			return;
		}
		let i = r.angle * Math.PI / 180, a = -(t - r.x) * Math.sin(i) + (n - r.y) * Math.cos(i), o = Math.tan(r.pitch * Math.PI / 180), s = r.d / 2 + .24, c = r.kind !== "shed" && a < 0, l = r.kind === "shed" ? a : Math.abs(a);
		e.d = v(e.d * Math.cos(Math.atan(o)), .01), e.h = v(e.d * o + .09, .01), e.angle = r.angle + (c ? 180 : 0), e.z = v(this.floor.height + Math.max((s - l - e.d / 2) * o, 0) + .08, .01);
	}
	toWall(e, t) {
		let n = y[e.kind];
		if (!n?.wall) return t;
		let r = d(h(this.floor), t, 0, e.d / 2 + .5);
		if (!r) return t;
		let i = Math.sign((t[0] - r.x) * -r.run.dir[1] + (t[1] - r.y) * r.run.dir[0]) || 1, a = [-r.run.dir[1] * i, r.run.dir[0] * i], o = r.run.exterior && a[0] * r.run.out[0] + a[1] * r.run.out[1] > 0, s = e.d / 2 + (o ? .25 : .065) + (n.z ? 0 : .015);
		return e.angle = Math.round(Math.atan2(a[1], a[0]) * 180 / Math.PI - 90), [r.x + a[0] * s, r.y + a[1] * s];
	}
	get groupOpen() {
		let e = this.tool;
		return e?.type === "group" ? this.house.groups?.find((t) => t.id === e.id) : void 0;
	}
	inGroup(e) {
		let t = this.groupOpen, n = u(e);
		if (!t) return;
		if (!n.length) {
			this.notice = this.s("This lamp has no device of Home Assistant yet. Press Done, tap the lamp and choose one.", "Deze lamp is nog niet gekoppeld aan Home Assistant. Druk op Klaar, tik de lamp aan en kies een apparaat.");
			return;
		}
		let r = n.every((e) => t.entities.includes(e));
		this.notice = "", this.edit(() => {
			t.entities = r ? t.entities.filter((e) => !n.includes(e)) : [.../* @__PURE__ */ new Set([...t.entities, ...n])];
		});
	}
	newGroup(e = []) {
		let t = new Set((this.house.groups || []).map((e) => e.name)), n = 1;
		for (; t.has(`${this.s("Group", "Groep")} ${n}`);) n++;
		let r = {
			id: _(),
			name: `${this.s("Group", "Groep")} ${n}`,
			entities: e
		};
		return this.edit(() => {
			this.house.groups = [...this.house.groups || [], r];
		}), r;
	}
	openGroup(e) {
		this.group = "groups", this.selected = void 0, this.picker = void 0, this.notice = "", this.drawing = void 0, this.tool = {
			type: "group",
			id: e
		}, this.mark();
	}
	dropGroup(e) {
		this.edit(() => {
			let t = Oe(e);
			this.house.groups = this.house.groups.filter((t) => t !== e), this.house.groups.length || delete this.house.groups;
			for (let e of this.house.floors) for (let n of e.rooms) n.lights &&= n.lights.filter((e) => e !== t);
		}), this.tool = void 0;
	}
	tapSolid(e) {
		if (this.tool?.type === "group") {
			let t = e.pick?.type === "lamp" && this.floor.lamps.find((t) => t.id === e.pick.id);
			t && this.inGroup(t);
		} else {
			if (this.tool?.type === "cover" && e.pick?.type === "opening") {
				let t = this.floor.openings.find((t) => t.id === e.pick.id);
				if (t && x(t.kind)) return this.cover(t, this.tool.kind);
			}
			if (this.tool) e.point && [
				"opening",
				"cover",
				"lamp",
				"item"
			].includes(this.tool.type) ? this.put(e.point) : this.notice = this.s("Draw rooms on the floor plan.", "Kamers teken je op de plattegrond.");
			else if (e.pick && e.floor === this.floorId) this.select({
				type: e.pick.type,
				id: e.pick.id
			});
			else {
				let t = e.point && this.floor.rooms.find((t) => pe(e.point, t.points));
				this.select(t ? {
					type: "room",
					id: t.id
				} : void 0);
			}
		}
	}
	select(e) {
		this.selected = e, this.picker = void 0, this.mark();
	}
	get scale() {
		return this.planSize[0] / this.box.w;
	}
	fit() {
		let [e, t, n, r] = ne(this.floor), i = Math.max(n - e + 1.6, (r - t + 1.6) * this.planSize[0] / this.planSize[1]);
		this.box = {
			x: (e + n - i) / 2,
			y: (t + r) / 2 - i * this.planSize[1] / this.planSize[0] / 2,
			w: i
		};
	}
	at(e) {
		let t = this.plan.getBoundingClientRect();
		return [this.box.x + (e.clientX - t.left) / this.scale, this.box.y + (e.clientY - t.top) / this.scale];
	}
	zoom(e, [t, n]) {
		let r = Math.min(Math.max(this.box.w * e, 2), 120), i = r / this.box.w;
		this.box = {
			x: t - (t - this.box.x) * i,
			y: n - (n - this.box.y) * i,
			w: r
		};
	}
	under(e) {
		let t = this.at(e), n = this.floor.rooms.filter((e) => pe(t, e.points)).sort((e, t) => Math.abs(T(e.points)) - Math.abs(T(t.points)))[0];
		return n ? {
			type: "room",
			id: n.id
		} : void 0;
	}
	close() {
		let e = this.drawing;
		this.drawing = void 0, e && e.length > 2 && this.addRoom(e);
	}
	corner(e, t, n) {
		this.edit(() => {
			if (n) {
				let n = e.points[t], r = e.points[(t + 1) % e.points.length];
				e.points.splice(t + 1, 0, [v((n[0] + r[0]) / 2, .1), v((n[1] + r[1]) / 2, .1)]);
			} else e.points.length > 3 && e.points.splice(t, 1);
		});
	}
	doorLines(e, t, n, i, o) {
		let s = e.flip ? -1 : 1, c = -n * (e.swing ? -1 : 1), l = (e, t, n) => r`<path d=${`M${e} 0 l0 ${c * t} a${t} ${t} 0 0 ${+(n * c < 0)} ${n * t} ${-c * t}`} fill="none" stroke-width=${o * 1.4}></path>`;
		if (e.kind === "door" || e.kind === "frontdoor" || e.kind === "gardendoor") return l(-s * t / 2, t, s);
		if (e.kind === "doubledoor" || e.kind === "french") return r`${l(-t / 2, t / 2, 1)}${l(t / 2, t / 2, -1)}`;
		if (e.kind === "slidingdoor") {
			let e = c * (i / 2 + .05);
			return r`<path d=${`M${-t / 2} ${e}H${t / 2}M${s * t / 2} ${e}h${s * t * .6}m${-s * .12} -.08l${s * .12} .08l${-s * .12} .08`} fill="none" stroke-width=${o * 1.8}></path>`;
		}
		return e.kind === "glassdoor" ? r`<path d=${`M${-s * t * .4} 0h${s * t * .3}m${-s * .1} -.07l${s * .1} .07l${-s * .1} .07`} fill="none" stroke-width=${o * 1.6}></path>` : a;
	}
	drawPlan() {
		let { x: e, y: n, w: i } = this.box, o = i * this.planSize[1] / this.planSize[0], s = 1 / this.scale, c = this.floor, l = this.selected, d = h(c), f = ce(c, d), p = (e) => e.map((e) => e.join(",")).join(" "), m = matchMedia("(pointer:coarse)").matches ? 15 : 9, g = l?.type === "room" ? c.rooms.find((e) => e.id === l.id) : void 0, _ = (e) => e.toLocaleString(this.language, { maximumFractionDigits: 2 }), v = (e, t, n, i = 12) => r`<text class=${n} x=${e[0]} y=${e[1]} font-size=${i * s}>${t}</text>`;
		return t`<svg viewBox=${`${e} ${n} ${i} ${o}`} @pointerdown=${this.planDown} @pointermove=${this.planMove} @pointerup=${this.planUp} @pointercancel=${this.planUp} @wheel=${this.wheel} class=${this.tool ? "plan placing" : "plan"} aria-label=${this.s("Floor plan", "Plattegrond")}>
      <defs><pattern id="fine" width=".5" height=".5" patternUnits="userSpaceOnUse"><path d="M.5 0H0V.5" fill="none" class="grid" stroke-width=${s * .6}></path></pattern><pattern id="coarse" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#fine)"></rect><path d="M5 0H0V5" fill="none" class="grid" stroke-width=${s * 1.6}></path></pattern></defs>
      <rect x=${e} y=${n} width=${i} height=${o} fill="url(#coarse)"></rect>
      ${c.underlay ? r`<image href=${c.underlay.src} x=${c.underlay.x} y=${c.underlay.y} width=${c.underlay.width} height=${c.underlay.width / c.underlay.ratio} opacity=".55" preserveAspectRatio="none"></image>` : a}
      ${[...c.rooms].sort((e, t) => Number(!!t.outdoor) - Number(!!e.outdoor)).map((e) => r`<polygon class=${`room ${e.outdoor ? "outdoor" : ""} ${l?.id === e.id ? "chosen" : ""}`} data-type="room" data-id=${e.id} points=${p(e.points)} fill=${se[e.floor].color} stroke-width=${s * 1.5}></polygon>`)}
      ${d.map((e) => r`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12} stroke-linecap="square"></line>`)}
      ${[...c.items].sort((e, t) => S(e, c.height) + e.h * .01 - S(t, c.height) - t.h * .01).filter((e) => e.kind !== "solar" || this.group === "roof" || l?.id === e.id).map((e) => {
			let { w: t, d: n } = e, i = S(e, c.height) > 1.4 || [
				"pergola",
				"parasol",
				"solar"
			].includes(e.kind), o = s * 1.4, u = y[e.kind], d = e.kind === "cornersofa" ? Math.min(.95, n * .55) : e.kind === "loungeset" ? .75 : e.kind === "cornerdesk" ? .7 : e.kind === "cornercabinet" ? .6 : e.kind === "cornerstairs" ? .9 : 0, f = (/* @__PURE__ */ "pouf.roundcoffee.sidetable.roundrug.oval.roundtable.barstool.watertank.robotvacuum.spiral.roundcolumn.plant.palm.vase.christmastree.tree.conifer.shrub.parasol.firepit.hottub.pond.trampoline.rainbarrel.smoke.vent.accesspoint.ceilingfan.fan.purifier.smartspeaker.dogbed.laundrybasket.freebath".split(".")).includes(e.kind);
			return r`<g data-type="item" data-id=${e.id} class=${`item ${i ? "high" : ""} ${u?.over ? "over" : ""} ${l?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})${e.flip ? " scale(-1 1)" : ""}`}>${Math.min(t, n) < 24 * s ? r`<rect class="touch" x=${-Math.max(t / 2, 12 * s)} y=${-Math.max(n / 2, 12 * s)} width=${Math.max(t, 24 * s)} height=${Math.max(n, 24 * s)}></rect>` : a}${u?.over ? r`<rect class="edge" x=${-t / 2} y=${-n / 2} width=${t} height=${n} stroke-width=${22 * s}></rect>` : a}${e.kind === "device" ? r`<circle r=".2" stroke-width=${o} fill="#4f7fb5"></circle>` : d ? r`<path class="shape" d=${`M${-t / 2} ${-n / 2}H${t / 2}V${-n / 2 + d}H${-t / 2 + d}V${n / 2}H${-t / 2}Z`} fill=${e.color} stroke-width=${o}></path>` : f ? r`<ellipse class="shape" rx=${t / 2} ry=${n / 2} fill=${e.color} stroke-width=${o}></ellipse>` : r`<rect x=${-t / 2} y=${-n / 2} width=${t} height=${n} rx=${Math.min(.05, n / 3)} fill=${e.color} stroke-width=${o}></rect>${u?.wall && n > .2 ? r`<line x1=${-t / 2 + .06} x2=${t / 2 - .06} y1=${-n / 2 + .07} y2=${-n / 2 + .07} stroke-width=${s * 2}></line>` : a}`}</g>`;
		})}
      ${f.map(({ opening: e, run: t, from: n, to: i, x: o, y: c }) => {
			let u = i - n, d = Math.atan2(t.dir[1], t.dir[0]) * 180 / Math.PI, f = Math.sign(-t.dir[1] * t.out[0] + t.dir[0] * t.out[1]) || 1, p = t.exterior ? .24 : .12;
			return r`<g data-type="opening" data-id=${e.id} class=${`opening ${l?.id === e.id ? "chosen" : ""}`} transform=${`translate(${o} ${c}) rotate(${d})`}><rect class="touch" x=${-u / 2} y=${-Math.max(.2, 14 * s)} width=${u} height=${Math.max(.4, 28 * s)}></rect><rect class=${e.kind} x=${-u / 2} y=${-p / 2 - .01} width=${u} height=${p + .02} stroke-width=${s * 1.2}></rect>${this.doorLines(e, u, f, p, s)}${ae(e).map((e) => {
				if (!e) return a;
				let t = f * (w[e.kind].outside ? .2 : -.2);
				return r`<line class="cover" x1=${-u / 2} x2=${u / 2} y1=${t} y2=${t} stroke-width=${s * 3}></line>`;
			})}</g>`;
		})}
      ${c.lamps.map((e) => r`<g data-type="lamp" data-id=${e.id} class=${`lamp ${l?.id === e.id || u(e).some((e) => this.groupOpen?.entities.includes(e)) ? "chosen" : ""} ${u(e).length ? "" : "loose"}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><circle class="touch" r=${Math.max(.2, 15 * s)}></circle>${b(e.kind) ? r`<rect x=${-e.length / 2} y="-.05" width=${e.length} height=".1" rx=".05" stroke-width=${s * 1.5}></rect>` : r`<circle r=${Math.max(.1, 6 * s)} stroke-width=${s * 1.8}></circle>`}${e.kind === "wall" || e.kind === "updown" ? r`<line x1="0" x2=".35" y1="0" y2="0" stroke-width=${s * 2}></line>` : a}</g>`)}
      ${l?.type === "roof" || this.group === "roof" ? c.roofs.map((e) => r`<g data-type="roof" data-id=${e.id} class=${`roof ${l?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><rect x=${-e.w / 2} y=${-e.d / 2} width=${e.w} height=${e.d} stroke-width=${s * 2}></rect>${e.kind === "gable" || e.kind === "hip" ? r`<line x1=${-e.w / 2} x2=${e.w / 2} y1="0" y2="0" stroke-width=${s * 2}></line>` : a}</g>`) : a}
      ${c.rooms.map((e) => {
			let [t, n] = ie(e.points);
			return r`${v([t, n], De(e, this.registry), "name", 13)}${v([t, n + 15 * s], `${_(Math.abs(T(e.points)))} m²`, "size", 11)}`;
		})}
      ${g ? r`${g.points.map((e, t) => {
			let n = g.points[(t + 1) % g.points.length], i = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2], a = Math.hypot(n[0] - e[0], n[1] - e[1]), o = Math.sign(T(g.points)) || 1, c = [(n[1] - e[1]) / a * o, -(n[0] - e[0]) / a * o];
			return r`${v([i[0] + c[0] * 24 * s, i[1] + c[1] * 24 * s + 4 * s], `${_(a)} m`, "size", 12)}<rect class="handle" data-handle=${`edge:${t}`} x=${i[0] - m * s} y=${i[1] - m * s * .55} width=${m * 2 * s} height=${m * 1.1 * s} rx=${4 * s} stroke-width=${s * 2} transform=${`rotate(${Math.atan2(n[1] - e[1], n[0] - e[0]) * 180 / Math.PI} ${i[0]} ${i[1]})`} @dblclick=${() => this.corner(g, t, !0)}></rect>`;
		})}${g.points.map((e, t) => r`<circle class="handle" data-handle=${`corner:${t}`} cx=${e[0]} cy=${e[1]} r=${m * .8 * s} stroke-width=${s * 2} @dblclick=${() => this.corner(g, t, !1)}></circle>`)}` : a}
      ${this.drawing?.length ? this.tool?.type === "shape" || this.tool?.type === "measure" ? r`<polyline class="draw" points=${p([...this.drawing, ...this.pointer && !(this.tool.type === "measure" && this.drawing.length > 1) ? [this.pointer] : []])} stroke-width=${s * 2.5}></polyline>${this.drawing.map((e) => r`<circle class="handle" cx=${e[0]} cy=${e[1]} r=${5 * s} stroke-width=${s * 2}></circle>`)}` : this.drawing[1] ? r`<rect class="draw" x=${Math.min(this.drawing[0][0], this.drawing[1][0])} y=${Math.min(this.drawing[0][1], this.drawing[1][1])} width=${Math.abs(this.drawing[0][0] - this.drawing[1][0])} height=${Math.abs(this.drawing[0][1] - this.drawing[1][1])} stroke-width=${s * 2.5}></rect>${v([(this.drawing[0][0] + this.drawing[1][0]) / 2, (this.drawing[0][1] + this.drawing[1][1]) / 2], `${_(Math.abs(this.drawing[0][0] - this.drawing[1][0]))} × ${_(Math.abs(this.drawing[0][1] - this.drawing[1][1]))} m`, "name", 14)}` : a : a}
    </svg>`;
	}
	number(e, n, r, { step: i = .1, min: a = .05, max: o = 100, unit: s = "m" } = {}) {
		return t`<label class="field"><span>${e}</span><span class="unit"><input type="number" step=${i} min=${a} max=${o} .value=${String(Math.round(n * 100) / 100)} @change=${(e) => {
			let t = Number(e.target.value);
			Number.isFinite(t) && this.edit(() => r(Math.min(Math.max(t, a), o)));
		}}><i>${s}</i></span></label>`;
	}
	text(e, n, r, i = 80) {
		return t`<label class="field"><span>${e}</span><input maxlength=${i} .value=${n} @change=${(e) => this.edit(() => r(e.target.value.trim()))}></label>`;
	}
	choose(e, n, r, i, a = !1) {
		return t`<label class=${a ? "field wide" : "field"}><span>${e}</span><select @change=${(e) => this.edit(() => i(e.target.value))}>${r.map(([e, r]) => t`<option value=${e} ?selected=${e === n}>${r}</option>`)}</select></label>`;
	}
	color(e, n, r) {
		return t`<label class="field"><span>${e}</span><input type="color" .value=${n} @change=${(e) => this.edit(() => r(e.target.value))}></label>`;
	}
	check(e, n, r) {
		return t`<label class="tick"><input type="checkbox" .checked=${n} @change=${(e) => this.edit(() => r(e.target.checked))}><span>${e}</span></label>`;
	}
	entity(e, n, r, i, o) {
		let s = this.picker?.key === e, c = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), l = s ? Object.values(this.states).filter((e) => e && (!i.length || i.includes(e.entity_id.split(".")[0]))).map((e) => ({
			id: e.entity_id,
			name: k(this.states, e.entity_id)
		})).filter((e) => c.every((t) => `${e.name} ${e.id}`.toLowerCase().includes(t))).sort((e, t) => e.name.localeCompare(t.name, this.language)) : [];
		return t`<div class="field wide"><span>${n}</span>${s ? t`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}>
        <div class="found">${r ? t`<button @click=${() => {
			this.picker = void 0, this.edit(() => o(""));
		}}><ha-icon icon="mdi:link-off"></ha-icon>${this.s("No device", "Geen apparaat")}</button>` : a}${l.slice(0, 40).map((e) => t`<button class=${e.id === r ? "active" : ""} @click=${() => {
			this.picker = void 0, this.edit(() => o(e.id));
		}}><span><b>${e.name}</b><small>${e.id}</small></span></button>`)}${l.length ? a : t`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div>` : t`<button class=${r ? "pickbtn active" : "pickbtn"} @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon=${r ? "mdi:link-variant" : "mdi:link-variant-plus"}></ha-icon><span>${r ? this.states[r] ? k(this.states, r) : `${r} (${this.s("not found", "niet gevonden")})` : this.s("Choose a device", "Apparaat kiezen")}</span></button>`}</div>`;
	}
	several(e, n, r, i, o, s = []) {
		let c = this.picker?.key === e, l = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), u = [
			"light",
			"switch",
			"input_boolean",
			...i ? ["group"] : []
		], d = i ? (this.house.groups || []).map(Oe) : [], f = new Set(Te(this.states).map((e) => e.entity_id)), p = (e) => e.startsWith("group:") ? this.s("Own group", "Eigen groep") : f.has(e) ? this.s("Group in Home Assistant", "Groep in Home Assistant") : e, m = (e) => Pe(e, this.house, this.states)?.name || e, h = (e) => e.startsWith("group:") ? 0 : s.includes(e) ? 1 : f.has(e) ? 2 : e.startsWith("light.") ? 3 : 4, g = c ? [...d, ...Object.keys(this.states).filter((e) => u.includes(e.split(".")[0]) && (!e.startsWith("group.") || f.has(e)))].filter((e) => !r.includes(e)).map((e) => ({
			ref: e,
			name: m(e)
		})).filter((e) => l.every((t) => `${e.name} ${p(e.ref)} ${e.ref}`.toLowerCase().includes(t))).sort((e, t) => h(e.ref) - h(t.ref) || e.name.localeCompare(t.name, this.language)) : [];
		return t`<div class="field wide"><span>${n}</span>${r.length ? t`<ul class="chips">${r.map((e) => t`<li><ha-icon icon=${e.startsWith("group:") || f.has(e) ? "mdi:lightbulb-group-outline" : "mdi:lightbulb-outline"}></ha-icon><span>${m(e)}${e.startsWith("group:") || this.states[e] ? a : ` (${this.s("not found", "niet gevonden")})`}</span><button class="round" aria-label=${this.s(`Remove ${m(e)}`, `${m(e)} weghalen`)} @click=${() => this.edit(() => o(r.filter((t) => t !== e)))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : t`<p class="muted">${this.s("Nothing chosen yet.", "Nog niets gekozen.")}</p>`}
      ${c ? t`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}><div class="found">${g.slice(0, 60).map(({ ref: e, name: n }) => t`<button @click=${() => this.edit(() => o([...r, e]))}><span><b>${n}</b><small>${p(e)}</small></span></button>`)}${g.length ? a : t`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div><button @click=${() => this.picker = void 0}>${this.s("Finished choosing", "Klaar met kiezen")}</button>` : t`<button class="pickbtn" @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon="mdi:plus"></ha-icon><span>${i ? this.s("Add a lamp or group", "Lamp of groep toevoegen") : this.s("Add a lamp", "Lamp toevoegen")}</span></button>`}</div>`;
	}
	groupFields(e) {
		return t`<h3>${this.s("Group of lamps", "Lampgroep")}</h3><label class="field wide"><span>${this.s("Name", "Naam")}</span><input maxlength="80" .value=${e.name} @change=${(t) => {
			let n = t.target.value.trim();
			n && this.edit(() => e.name = n);
		}}></label>
      ${this.several(`group/${e.id}`, this.s("Lamps in this group", "Lampen in deze groep"), e.entities, !1, (t) => e.entities = t)}<p class="muted wide">${this.s("Or tap the lamps on the plan or in 3D. Tap again to take one out.", "Of tik de lampen aan op de plattegrond of in 3D. Nog eens tikken haalt ze eruit.")}</p>
      <div class="row"><button class="danger" @click=${() => this.dropGroup(e)}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete group", "Groep verwijderen")}</button></div>`;
	}
	roomLights(e) {
		let n = Me(e, this.floor, this.house, this.states, this.registry), r = n.map((e) => Pe(e, this.house, this.states)?.name || e);
		return t`<h3>${this.s("Tap on this room", "Tik op deze kamer")}</h3>${this.check(this.s("Choose which lamps you see", "Zelf kiezen welke lampen je ziet"), !!e.lights, (t) => {
			t ? e.lights = n : delete e.lights;
		})}
      ${e.lights ? this.several(`lights/${e.id}`, this.s("Lamps and groups", "Lampen en groepen"), e.lights, !0, (t) => e.lights = t, n) : t`<p class="muted wide">${r.length ? this.s(`Automatic: ${r.join(", ")}.`, `Automatisch: ${r.join(", ")}.`) : this.s("Automatic: the lamps in this room. There are none yet with a device.", "Automatisch: de lampen in deze kamer. Er is er nog geen gekoppeld.")}</p>`}`;
	}
	tryIt(e, n, r) {
		return t`<label class="field wide"><span>${e}</span><input type="range" min="0" max="100" .value=${String(Math.round((this.tryout.get(n) ?? r) * 100))} @input=${(e) => {
			this.tryout.set(n, Number(e.target.value) / 100), this.light();
		}}></label>`;
	}
	properties() {
		let e = this.selected, n = this.floor, r = (e) => this.nl ? e.nl : e.en, i = (e) => Object.entries(e).map(([e, t]) => [e, r(t)]), o = this.groupOpen;
		if (o) return this.groupFields(o);
		let s = e && this.thing(e.type, e.id);
		if (!e || !s) return this.floorFields();
		let c = t`<div class="row">${e.type !== "room" && e.type !== "roof" ? t`<button @click=${() => this.duplicate()}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button>` : a}<button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
		if (e.type === "room") {
			let e = s, r = e.points.length === 4 && [0, 1].every((t) => Math.abs(Math.abs(e.points[t][0] - e.points[t + 1][0]) * Math.abs(e.points[t][1] - e.points[t + 1][1])) < 1e-6), o = e.points.map((e) => e[0]), l = e.points.map((e) => e[1]), u = Math.min(...o), d = Math.max(...o), p = Math.min(...l), m = Math.max(...l), h = (t, n) => e.points.findIndex((r, i) => r[t] === n && e.points[(i + 1) % 4][t] === n), g = Object.values(this.registry?.areas || {}).filter((e) => !!e).sort((e, t) => e.name.localeCompare(t.name, this.language));
			return t`<h3>${e.outdoor ? this.s("Outdoor area", "Buitenruimte") : this.s("Room", "Kamer")}</h3>${g.length || e.area ? t`<label class="field wide"><span>${this.s("Area in Home Assistant", "Ruimte in Home Assistant")}</span><select @change=${(t) => {
				let n = t.target.value;
				this.edit(() => {
					n ? (e.area = n, e.name = (this.registry?.areas?.[n]?.name || e.name).slice(0, 80)) : delete e.area;
				});
			}}><option value="" ?selected=${!e.area}>${this.s("Not linked, own name", "Niet gekoppeld, eigen naam")}</option>${g.map((n) => t`<option value=${n.area_id} ?selected=${n.area_id === e.area}>${n.name}</option>`)}${e.area && !this.registry?.areas?.[e.area] ? t`<option value=${e.area} selected>${e.name} (${this.s("not found", "niet gevonden")})</option>` : a}</select></label>` : a}
        ${e.area ? a : t`<div class="wide">${this.text(this.s("Name", "Naam"), e.name, (t) => e.name = t || e.name)}</div>`}${this.check(this.s("Hide the name in the house", "Naam verbergen in het huis"), !!e.hidden, (t) => {
				t ? e.hidden = !0 : delete e.hidden;
			})}
        ${r ? t`${this.number(this.s("Width", "Breedte"), d - u, (t) => f(n, e, h(0, d), t - (d - u), 0), { min: .5 })}${this.number(this.s("Depth", "Diepte"), m - p, (t) => f(n, e, h(1, m), 0, t - (m - p)), { min: .5 })}` : a}
        ${this.choose(this.s("Floor", "Vloer"), e.floor, i(se), (t) => e.floor = t)}${e.outdoor ? a : this.color(this.s("Walls", "Muren"), e.wall, (t) => e.wall = t)}
        ${this.entity("sensor", this.s("Temperature", "Temperatuur"), e.sensor, ["sensor", "climate"], (t) => e.sensor = t)}
        ${this.roomLights(e)}
        <p class="muted wide">${this.s("Drag a side or a corner. Double-click a side to add a corner, and a corner to remove it.", "Sleep aan een zijde of hoek. Dubbelklik op een zijde voor een extra hoek, en op een hoek om die weg te halen.")}</p>${c}`;
		}
		if (e.type === "opening") {
			let e = s, o = x(e.kind), l = re(e.kind) || e.kind === "french" || e.kind === "gardendoor" || e.kind === "glassdoor", u = l && e.kind !== "slidingdoor" && e.kind !== "glassdoor", d = e.kind === "doubledoor" || e.kind === "french", f = (n, r, i) => t`<button class=${e[i] ? "active" : ""} aria-pressed=${!!e[i]} @click=${() => {
				this.tryout.set(`${e.id}/open`, 1), this.edit(() => e[i] = !e[i]);
			}}><ha-icon icon=${n}></ha-icon>${r}</button>`, m = (n) => {
				let i = fe(e, n), o = i && e[i], s = +(i === "cover2"), c = Object.entries(w).filter(([, e]) => !!e.outside === n).map(([e, t]) => [e, r(t)]);
				return t`${this.choose(n ? this.s("Outside: shutter or awning", "Buiten: rolluik of zonwering") : this.s("Inside: curtain or blind", "Binnen: gordijn of jaloezie"), o?.kind || "", [["", this.s("None", "Geen")], ...c], (t) => p(e, n, t), !0)}
          ${o ? t`${this.entity(i, r(w[o.kind]), o.entity, ["cover"], (e) => o.entity = e)}${this.check(this.s("Open and closed are swapped", "Open en dicht zijn omgedraaid"), !!o.invert, (e) => o.invert = e)}${this.tryIt(this.s("Try out: open to closed", "Uitproberen: open naar dicht"), `${e.id}/${s}`, 0)}` : a}`;
			};
			return t`<h3>${r(C[e.kind])}</h3>${this.choose(this.s("Kind", "Soort"), e.kind, i(C), (t) => e.kind = t, !0)}${this.number(this.s("Width", "Breedte"), e.width, (t) => e.width = t, {
				min: .3,
				max: 12
			})}${this.number(this.s("Height", "Hoogte"), e.height, (t) => e.height = Math.min(t, n.height - e.sill), {
				min: .3,
				max: 8
			})}${this.number(this.s("Above the floor", "Boven de vloer"), e.sill, (t) => e.sill = Math.min(t, n.height - .3), {
				min: 0,
				max: 6
			})}
        ${l ? t`<div class="field wide"><span>${this.s("Mirror", "Spiegelen")}</span><div class="row mirrors">${d ? a : f("mdi:flip-horizontal", u ? this.s("Hinges left/right", "Scharnier links/rechts") : this.s("Slides left/right", "Schuift links/rechts"), "flip")}${e.kind === "glassdoor" ? a : f("mdi:flip-vertical", u ? this.s("Opens in/out", "Opent naar binnen/buiten") : this.s("Other side of the wall", "Andere kant van de muur"), "swing")}</div></div>` : a}
        ${de(e.kind) ? this.check(this.s("Small panes", "Ruitjes"), !!e.bars, (t) => e.bars = t) : a}
        ${e.kind === "garage" || l ? this.tryIt(this.s("Try out: closed to open", "Uitproberen: dicht naar open"), `${e.id}/open`, +!!e.open) : a}
        ${e.kind === "gap" ? a : this.entity("contact", e.kind === "garage" ? this.s("Garage door", "Garagedeur") : this.s("Open/closed sensor", "Open/dicht-sensor"), e.entity, e.kind === "garage" ? ["cover"] : ["binary_sensor", "cover"], (t) => e.entity = t)}
        ${l && !e.entity ? this.check(this.s("Usually open", "Staat meestal open"), !!e.open, (t) => {
				this.tryout.delete(`${e.id}/open`), e.open = t;
			}) : a}
        ${o ? t`${m(!0)}${m(!1)}` : a}${c}`;
		}
		if (e.type === "lamp") {
			let e = s, n = e.z < 0;
			return t`<h3>${r(E[e.kind])}</h3>${this.entity("lamp", e.kind === "column" ? this.s("Whole lamp or group (optional)", "Hele lamp of groep (mag leeg)") : this.s("Lamp in Home Assistant", "Lamp in Home Assistant"), e.entity, [
				"light",
				"switch",
				"input_boolean"
			], (t) => e.entity = t)}
        ${u(e).length ? t`<div class="field wide"><span>${this.s("In groups", "In groepen")}</span><div class="row">${(this.house.groups || []).map((n) => {
				let r = u(e).every((e) => n.entities.includes(e));
				return t`<button class=${r ? "active" : ""} aria-pressed=${r} @click=${() => this.edit(() => {
					let t = u(e);
					n.entities = r ? n.entities.filter((e) => !t.includes(e)) : [.../* @__PURE__ */ new Set([...n.entities, ...t])];
				})}>${n.name}</button>`;
			})}<button @click=${() => this.openGroup(this.newGroup(u(e)).id)}><ha-icon icon="mdi:plus"></ha-icon>${this.s("New group", "Nieuwe groep")}</button></div></div>` : a}
        ${this.choose(this.s("Kind", "Soort"), e.kind, i(E), (t) => {
				let { z: n, beam: r, lumen: i, length: a } = E[t];
				Object.assign(e, {
					kind: t,
					z: n,
					beam: r,
					lumen: i,
					length: a
				}), t === "column" ? e.parts = [
					,
					,
					,
					,
					,
					,
				].fill("") : delete e.parts;
			})}
        ${e.kind === "column" ? t`${this.number(this.s("Number of bulbs", "Aantal lampen"), e.parts?.length || 1, (t) => e.parts = Array.from({ length: Math.round(t) }, (t, n) => e.parts?.[n] || ""), {
				step: 1,
				min: 1,
				max: 6,
				unit: ""
			})}${(e.parts || []).map((t, n, r) => this.entity(`bulb${n}`, `${this.s("Bulb", "Lamp")} ${n + 1}${n ? n === r.length - 1 ? this.s(" (bottom)", " (onderste)") : "" : this.s(" (top)", " (bovenste)")}`, t, [
				"light",
				"switch",
				"input_boolean"
			], (t) => {
				e.parts = e.parts.map((e, r) => r === n ? t : e);
			}))}` : a}
        ${e.beam < 330 && e.kind !== "wall" ? this.number(this.s("Beam", "Stralingshoek"), e.beam, (t) => e.beam = t, {
				step: 5,
				min: 10,
				max: 180,
				unit: "°"
			}) : a}${this.number(this.s("Light output", "Lichtopbrengst"), e.lumen, (t) => e.lumen = t, {
				step: 50,
				min: 10,
				max: 2e4,
				unit: "lm"
			})}
        ${this.number(n ? this.s("Below the ceiling", "Onder het plafond") : this.s("Height", "Hoogte"), Math.abs(e.z), (t) => e.z = n ? -Math.max(t, .01) : t, {
				step: .05,
				min: .01,
				max: 8
			})}
        ${b(e.kind) ? this.number(this.s("Length", "Lengte"), e.length, (t) => e.length = t, {
				min: .2,
				max: 30
			}) : a}${b(e.kind) || e.kind === "wall" || e.kind === "updown" ? this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			}) : a}${c}`;
		}
		if (e.type === "item") {
			let e = s, i = y[e.kind];
			return t`<h3>${i ? r(i) : e.kind}</h3>${e.kind === "device" ? t`${this.text(this.s("Name", "Naam"), e.name || "", (t) => e.name = t)}${this.text(this.s("Icon", "Icoon"), e.icon || "", (t) => {
				!t || /^[a-z0-9]+:[a-z0-9-]+$/.test(t) ? e.icon = t : this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan.");
			})}` : a}
        ${i?.device ? this.entity("item", this.s("Device", "Apparaat"), e.entity, Array.isArray(i.device) ? i.device : [], (t) => e.entity = t) : a}
        ${e.kind.includes("airco") ? t`<div class="field wide"><span>${this.s("Try out", "Uitproberen")}</span><div class="seg" role="group" aria-label=${this.s("Try out", "Uitproberen")}>${[
				[
					0,
					"mdi:power",
					this.s("Off", "Uit")
				],
				[
					1,
					"mdi:fire",
					this.s("Heat", "Warm")
				],
				[
					2,
					"mdi:snowflake",
					this.s("Cool", "Koel")
				]
			].map(([n, r, i]) => {
				let a = (this.tryout.get(`${e.id}/air`) ?? 2) === n;
				return t`<button class=${a ? "active" : ""} aria-pressed=${a} @click=${() => {
					this.tryout.set(`${e.id}/air`, n), this.light(), this.requestUpdate();
				}}><ha-icon icon=${r}></ha-icon>${i}</button>`;
			})}</div></div>` : a}
        ${e.kind === "device" ? a : t`${this.number(this.s("Width", "Breedte"), e.w, (t) => e.w = t, {
				step: .05,
				max: 40
			})}${this.number(this.s("Depth", "Diepte"), e.d, (t) => e.d = t, {
				step: .05,
				min: .02,
				max: 40
			})}`}${this.number(this.s("Height", "Hoogte"), e.h, (t) => e.h = t, {
				step: .05,
				min: .01,
				max: 12
			})}${this.number(this.s("Above the floor", "Boven de vloer"), S(e, n.height), (t) => e.z = t, {
				step: .05,
				min: 0,
				max: 10
			})}
        ${e.kind === "device" ? a : t`${this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			})}${this.color(this.s("Color", "Kleur"), e.color, (t) => e.color = t)}`}
        <div class="row"><button @click=${() => this.edit(() => e.angle = (e.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button>${e.kind === "device" ? a : t`<button class=${e.flip ? "active" : ""} aria-pressed=${!!e.flip} @click=${() => this.edit(() => e.flip = !e.flip)}><ha-icon icon="mdi:flip-horizontal"></ha-icon>${this.s("Mirror", "Spiegelen")}</button>`}</div>${c}`;
		}
		let l = s;
		return t`<h3>${this.s("Roof", "Dak")}</h3>${this.choose(this.s("Kind", "Soort"), l.kind, [
			["gable", this.s("Gable roof", "Zadeldak")],
			["hip", this.s("Hip roof", "Schilddak")],
			["shed", this.s("Sloping roof", "Lessenaarsdak")],
			["flat", this.s("Flat roof", "Plat dak")]
		], (e) => l.kind = e)}
      ${this.number(this.s("Along the ridge", "Langs de nok"), l.w, (e) => l.w = e, { min: .5 })}${this.number(this.s("Across", "Dwars"), l.d, (e) => l.d = e, { min: .5 })}${l.kind === "flat" ? a : this.number(this.s("Slope", "Helling"), l.pitch, (e) => l.pitch = e, {
			step: 1,
			min: 5,
			max: 70,
			unit: "°"
		})}${this.color(this.s("Color", "Kleur"), l.color, (e) => l.color = e)}${this.check(this.s("Chimney", "Schoorsteen"), !!l.chimney, (e) => l.chimney = e)}
      <div class="row"><button @click=${() => this.edit(() => l.angle = (l.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button></div>${c}`;
	}
	floorFields() {
		let e = this.floor, n = this.house, r = e.underlay;
		return t`<h3>${this.s("Floor", "Verdieping")}</h3>${this.text(this.s("Name", "Naam"), e.name, (t) => e.name = t || e.name)}${this.number(this.s("Height of the ceiling", "Hoogte van het plafond"), e.height, (t) => e.height = t, {
			step: .05,
			min: 1.5,
			max: 8
		})}
      <div class="field wide"><span>${this.s("Drawing to trace", "Tekening om over te trekken")}</span><div class="row"><label class="filebtn"><ha-icon icon="mdi:image-plus-outline"></ha-icon>${r ? this.s("Other picture", "Andere foto") : this.s("Choose a picture", "Foto kiezen")}<input type="file" accept="image/*" @change=${this.picture}></label>${r ? t`<button @click=${() => this.edit(() => delete e.underlay)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : a}</div></div>
      ${r ? t`${this.number(this.s("Width of the picture", "Breedte van de foto"), r.width, (e) => r.width = e, {
			min: 1,
			max: 300
		})}<button class="wide" @click=${() => {
			this.tool = { type: "measure" }, this.drawing = [];
		}}><ha-icon icon="mdi:tape-measure"></ha-icon>${this.s("Set to scale with a known length", "Op schaal zetten met een bekende maat")}</button>` : a}
      <h3>${this.s("Names of rooms", "Namen van kamers")}</h3>${this.check(this.s("Show the names in the house", "Namen tonen in het huis"), n.names !== !1, (e) => {
			e ? delete n.names : n.names = !1;
		})}
      <h3>${this.s("Outside of the house", "Buitenkant van het huis")}</h3>${this.choose(this.s("Walls", "Gevel"), n.outside.wall, [
			["brick", this.s("Brick", "Baksteen")],
			["plaster", this.s("Plaster", "Stucwerk")],
			["boards", this.s("Boards", "Hout")]
		], (e) => {
			n.outside.wall = e;
		})}${this.color(this.s("Color of the walls", "Kleur van de gevel"), n.outside.color, (e) => n.outside.color = e)}${this.color(this.s("Window frames", "Kozijnen"), n.outside.frame, (e) => n.outside.frame = e)}${this.color(this.s("Outer doors", "Buitendeuren"), n.outside.door, (e) => n.outside.door = e)}
      ${this.number(this.s("Direction of the top of the plan", "Richting van de bovenkant van de plattegrond"), n.north, (e) => n.north = e, {
			step: 5,
			min: 0,
			max: 359,
			unit: "°"
		})}<p class="muted wide">${this.s("0 is north, 90 east, 180 south. This is how the sun gets into the right rooms.", "0 is noord, 90 oost, 180 zuid. Zo schijnt de zon in de goede kamers.")}</p>
      ${n.floors.length > 1 ? t`<button class="danger wide" @click=${() => {
			confirm(this.s(`Delete ${e.name} with everything on it?`, `${e.name} verwijderen, met alles erop?`)) && this.edit(() => {
				n.floors = n.floors.filter((t) => t !== e), this.openFloor(n.floors[0].id), this.scene?.setHouse(n);
			});
		}}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete this floor", "Deze verdieping verwijderen")}</button>` : a}${this.fileSection()}`;
	}
	fileSection() {
		return t`<h3>${this.s("House file", "Huisbestand")}</h3><div class="row wide"><label class="filebtn"><ha-icon icon="mdi:file-import-outline"></ha-icon>${this.s("Import", "Importeren")}<input type="file" accept=".json,application/json" @change=${this.importHouse}></label><button ?disabled=${D(this.house)} @click=${() => this.download(new Blob([Be(this.house)], { type: "application/json" }), "family-home.json")}><ha-icon icon="mdi:file-export-outline"></ha-icon>${this.s("Export", "Exporteren")}</button><button ?disabled=${this.busy || D(this.house)} @click=${() => this.download3d()}><ha-icon icon="mdi:cube-send"></ha-icon>${this.s("Download 3D", "3D downloaden")}</button></div>`;
	}
	async download3d() {
		this.busy = !0;
		try {
			let { houseGlb: e } = await import("./family-home-export-3d-Dh8jHP56.js");
			this.download(new Blob([await e(this.house)], { type: "model/gltf-binary" }), "family-home.glb");
		} catch (e) {
			console.error(e), this.notice = this.s("The 3D file could not be made.", "Het 3D-bestand kon niet worden gemaakt.");
		} finally {
			this.busy = !1;
		}
	}
	download(e, t) {
		let n = document.createElement("a");
		n.href = URL.createObjectURL(e), n.download = t, n.click(), setTimeout(() => URL.revokeObjectURL(n.href), 1e4);
	}
	setScale(e) {
		e.preventDefault();
		let [t, n] = this.drawing || [], r = Number(this.renderRoot.querySelector("#real").value), i = this.floor.underlay;
		if (!t || !n || !i || !(r > 0)) return;
		let a = r / Math.max(Math.hypot(n[0] - t[0], n[1] - t[1]), .01);
		this.edit(() => {
			i.x = v(t[0] - (t[0] - i.x) * a, .001), i.y = v(t[1] - (t[1] - i.y) * a, .001), i.width = Math.min(Math.max(i.width * a, .1), 500);
		}), this.tool = void 0, this.drawing = void 0;
	}
	openFloor(e) {
		this.floorId = e, this.selected = void 0, this.drawing = void 0, this.scene?.setFloor(e), this.light(), this.fit();
	}
	addFloor() {
		this.edit(() => {
			let e = this.floor, t = oe(this.s(`Floor ${this.house.floors.length}`, `Verdieping ${this.house.floors.length}`));
			if (confirm(this.s(`Start with the outline of ${e.name}?`, `Beginnen met de omtrek van ${e.name}?`))) {
				let [n, r, i, a] = ne({ rooms: e.rooms.filter((e) => !e.outdoor) });
				t.rooms.push({
					id: _(),
					name: this.s("Room", "Kamer"),
					points: [
						[n, r],
						[i, r],
						[i, a],
						[n, a]
					],
					floor: "wood",
					wall: "#ece7de"
				});
			}
			this.house.floors.push(t), this.scene?.setHouse(this.house), this.openFloor(t.id);
		});
	}
	async store(e = !1) {
		this.busy = !0, this.conflict = !1;
		try {
			let t = await this.save(this.house, e ? void 0 : this.base);
			t.error === "changed" ? this.conflict = !0 : t.error ? this.notice = this.s("Saving did not work. Your work is still here; try again.", "Opslaan is niet gelukt. Je werk staat hier nog; probeer het opnieuw.") : (this.base = t.revision ?? this.base, this.dirty = !1, Z = void 0, this.notice = this.s("Saved", "Opgeslagen"));
		} finally {
			this.busy = !1;
		}
	}
	discard() {
		confirm(this.s("Go back to the saved house? Your changes are lost.", "Terug naar het opgeslagen huis? Je wijzigingen gaan verloren.")) && (Z = void 0, this.undo = [], this.redo = [], this.house = this.saved ? Q(this.saved) : ue(this.s("Ground floor", "Begane grond")), this.base = this.revision, this.floorId = this.house.floors[0].id, this.selected = void 0, this.conflict = !1, this.scene?.setHouse(this.house), this.light(), this.fit(), this.dirty = !1);
	}
	take(e) {
		let t = JSON.stringify(e) === JSON.stringify(this.tool);
		this.tool = t ? void 0 : e, this.drawing = void 0, this.notice = "", this.selected = void 0, this.mark(), !t && [
			"room",
			"outdoor",
			"shape"
		].includes(e.type) && this.mode === "solid" && (this.mode = "plan");
	}
	palette() {
		let e = (e) => JSON.stringify(e) === JSON.stringify(this.tool), n = window.innerWidth <= 900, r = (n, r, i, a) => t`<button class=${e(n) ? "tool active" : "tool"} aria-pressed=${e(n)} title=${i} @click=${() => this.take(n)}>${a ? t`<img src=${a} alt="" draggable="false">` : t`<ha-icon icon=${r}></ha-icon>`}<span>${i}</span></button>`, i = (e) => r(e.tool, e.icon, this.nl ? e.nl : e.en, e.tool.type === "item" ? F(e.tool.kind) : void 0), o = t`<label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder=${this.s("Search everything", "Zoek in alles")} aria-label=${this.s("Search everything", "Zoek in alles")} .value=${this.search} @input=${(e) => this.search = e.target.value}></label>`;
		if (this.search.trim()) {
			let e = Ie(this.search).slice(0, 40);
			return t`${o}<div class="tools">${e.map(i)}</div>${e.length ? a : t`<p class="muted">${this.s("Nothing found. Try another word, or use Block or Device button.", "Niets gevonden. Probeer een ander woord, of gebruik Blok of Apparaatknop.")}</p>`}`;
		}
		let s = [
			[
				"rooms",
				"mdi:floor-plan",
				this.s("Rooms", "Kamers")
			],
			...M.map(({ id: e, icon: t, en: n, nl: r }) => [
				e,
				t,
				this.nl ? r : n
			]),
			[
				"roof",
				"mdi:home-roof",
				this.s("Roof", "Dak")
			]
		];
		s.splice(s.findIndex(([e]) => e === "lamps") + 1, 0, [
			"groups",
			"mdi:lightbulb-group-outline",
			this.s("Groups of lamps", "Lampgroepen")
		]);
		let c = () => t`<div class="tools">${this.group === "rooms" ? t`${r({ type: "room" }, "mdi:vector-square", this.s("Rectangular room", "Rechte kamer"))}${r({ type: "shape" }, "mdi:vector-polygon", this.s("Room with more corners", "Kamer met meer hoeken"))}${r({ type: "outdoor" }, "mdi:pine-tree", this.s("Garden or terrace", "Tuin of terras"))}` : this.group === "groups" ? this.groupList() : this.group === "roof" ? t`<button class="tool" ?disabled=${!this.floor.rooms.length} @click=${() => this.edit(() => {
			let e = g(this.floor);
			this.floor.roofs.push(e), this.selected = {
				type: "roof",
				id: e.id
			}, this.view === "cut" && (this.view = "outside", this.scene?.setView("outside"));
		})}><ha-icon icon="mdi:home-roof"></ha-icon><span>${this.s("Roof on this floor", "Dak op deze verdieping")}</span></button>${this.floor.roofs.map((e, n) => t`<button class=${this.selected?.id === e.id ? "tool active" : "tool"} @click=${() => this.select({
			type: "roof",
			id: e.id
		})}><ha-icon icon="mdi:pencil"></ha-icon><span>${this.s("Roof", "Dak")} ${n + 1}</span></button>`)}${r({
			type: "item",
			kind: "solar"
		}, y.solar.icon, this.nl ? y.solar.nl : y.solar.en, F("solar"))}${["glassroof", "glassveranda"].map((e) => r({
			type: "item",
			kind: e
		}, y[e].icon, this.nl ? y[e].nl : y[e].en, F(e)))}` : M.find(({ id: e }) => e === this.group)?.entries.map(i)}</div>`;
		return t`${o}<div class="groups" role="tablist">${s.map(([e, r, i]) => t`<button role="tab" aria-selected=${this.group === e} class=${this.group === e ? "active" : ""} @click=${() => {
			this.group = e, this.tool = void 0, this.drawing = void 0, e !== "roof" && this.selected?.type === "roof" && this.select();
		}}><ha-icon icon=${r}></ha-icon><span>${i}</span></button>${!n && this.group === e ? c() : a}`)}</div>${n ? c() : a}`;
	}
	groupList() {
		let e = Te(this.states), n = this.groupOpen;
		return t`<button class="tool" @click=${() => this.openGroup(this.newGroup().id)}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("New group", "Nieuwe groep")}</span></button>
      ${(this.house.groups || []).map((e) => t`<button class=${n === e ? "tool active" : "tool"} aria-pressed=${n === e} @click=${() => {
			n === e ? this.tool = void 0 : this.openGroup(e.id);
		}}><ha-icon icon="mdi:lightbulb-group"></ha-icon><span>${e.name}</span><small class="muted">${e.entities.length}</small></button>`)}
      <div class="homegroups"><b>${this.s("From Home Assistant", "Uit Home Assistant")}</b>${e.length ? t`<ul>${e.map((e) => {
			let n = je(e);
			return t`<li title=${n.map((e) => k(this.states, e)).join(", ")}><ha-icon icon="mdi:home-assistant"></ha-icon><span>${k(this.states, e.entity_id)}</span>${n.length ? t`<small class="muted">${n.length}</small>` : a}</li>`;
		})}</ul><p class="muted">${this.s("You can choose these with a lamp and with a room.", "Deze kun je kiezen bij een lamp en bij een kamer.")}</p>` : t`<p class="muted">${this.s("Home Assistant has no groups of lamps.", "Home Assistant heeft geen lampgroepen.")}</p>`}</div>`;
	}
	hint() {
		let e = this.tool;
		return e ? e.type === "group" ? this.notice || this.s("Tap the lamps that belong to this group.", "Tik de lampen aan die bij deze groep horen.") : e.type === "room" || e.type === "outdoor" ? this.s("Drag from corner to corner on the floor plan.", "Sleep op de plattegrond van hoek naar hoek.") : e.type === "shape" ? this.s("Tap every corner; end at the first one.", "Tik elke hoek aan; eindig bij de eerste.") : e.type === "measure" ? this.drawing?.length === 2 ? this.s("How long is this in real life?", "Hoe lang is dit in het echt?") : this.s("Tap both ends of something you know the length of.", "Tik de twee uiteinden aan van iets waarvan je de maat weet.") : this.notice || (e.type === "cover" ? this.s("Tap a window or a glass door. Tap again for another one.", "Tik op een raam of glazen deur. Tik nog eens voor de volgende.") : e.type === "opening" ? this.s("Tap a wall. Tap again for another one.", "Tik op een muur. Tik nog eens voor de volgende.") : this.s("Tap where it goes, on the plan or in 3D.", "Tik waar het moet komen, op de plattegrond of in 3D.")) : this.notice;
	}
	render() {
		let e = D(this.house), n = this.hint(), r = [
			[
				"plan",
				"mdi:floor-plan",
				this.s("Plan", "Plattegrond")
			],
			[
				"both",
				"mdi:view-split-vertical",
				this.s("Both", "Beide")
			],
			[
				"solid",
				"mdi:cube-outline",
				"3D"
			]
		];
		return t`<div class="top"><div class="seg floors" role="group" aria-label=${this.s("Floor", "Verdieping")}>${this.house.floors.map((e) => t`<button class=${e.id === this.floor.id ? "active" : ""} @click=${() => this.openFloor(e.id)}>${e.name}</button>`)}<button class="round" title=${this.s("Add a floor", "Verdieping toevoegen")} aria-label=${this.s("Add a floor", "Verdieping toevoegen")} ?disabled=${this.house.floors.length > 7} @click=${() => this.addFloor()}><ha-icon icon="mdi:plus"></ha-icon></button></div>
        <div class="seg" role="group" aria-label=${this.s("Show", "Tonen")}>${r.map(([e, n, r]) => t`<button class=${this.mode === e ? "active" : ""} aria-pressed=${this.mode === e} title=${r} @click=${() => this.mode = e}><ha-icon icon=${n}></ha-icon><span>${r}</span></button>`)}</div>
        <div class="end"><button class="round" title=${this.s("Undo", "Ongedaan maken")} aria-label=${this.s("Undo", "Ongedaan maken")} ?disabled=${!this.undo.length} @click=${() => this.back(this.undo, this.redo)}><ha-icon icon="mdi:undo"></ha-icon></button><button class="round" title=${this.s("Redo", "Opnieuw")} aria-label=${this.s("Redo", "Opnieuw")} ?disabled=${!this.redo.length} @click=${() => this.back(this.redo, this.undo)}><ha-icon icon="mdi:redo"></ha-icon></button>${this.dirty ? t`<button class="round" title=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} aria-label=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} @click=${() => this.discard()}><ha-icon icon="mdi:restore"></ha-icon></button>` : a}<button class="primary" ?disabled=${!this.dirty || this.busy || e} @click=${() => this.store()}><ha-icon icon="mdi:content-save-outline"></ha-icon>${this.s("Save", "Opslaan")}</button></div></div>
      ${this.conflict ? t`<div class="card notice" role="alert"><span>${this.s("The house was changed on another device in the meantime.", "Het huis is intussen op een ander apparaat aangepast.")}</span><button @click=${() => this.store(!0)}>${this.s("Keep mine", "Die van mij bewaren")}</button><button @click=${() => this.discard()}>${this.s("Take over the other one", "De andere overnemen")}</button></div>` : a}
      <div class="work" data-mode=${this.mode}>
        <div class="left card">${this.palette()}</div>
        <div class="views"><div class="pane planpane">${this.drawPlan()}<div class="corner"><button class="round" aria-label=${this.s("Zoom in", "Inzoomen")} @click=${() => this.zoom(.8, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:plus"></ha-icon></button><button class="round" aria-label=${this.s("Zoom out", "Uitzoomen")} @click=${() => this.zoom(1.25, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:minus"></ha-icon></button><button class="round" aria-label=${this.s("Everything in view", "Alles in beeld")} @click=${() => this.fit()}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div>
            ${e && !this.tool ? t`<div class="empty card"><h3>${this.s("Build your house", "Bouw je huis")}</h3><p class="muted">${this.s("Draw the rooms one by one; the walls come by themselves. Do you have a drawing or photo of the floor plan? Put it underneath and trace it.", "Teken de kamers een voor een; de muren komen vanzelf. Heb je een tekening of foto van de plattegrond? Leg die eronder en trek hem over.")}</p><div class="row"><button class="primary" @click=${() => {
			this.group = "rooms", this.take({ type: "room" });
		}}>${this.s("Draw the first room", "Eerste kamer tekenen")}</button><button @click=${() => {
			this.edit(() => {
				this.house = le(this.nl), this.floorId = this.house.floors[0].id;
			}), this.scene?.setHouse(this.house), this.light(), this.fit();
		}}>${this.s("Try an example house", "Voorbeeldhuis proberen")}</button></div></div>` : a}</div>
          <div class="pane solid"><canvas></canvas><p class="no3d">${this.s("This device cannot show 3D pictures.", "Dit apparaat kan geen 3D tonen.")}</p><div class="corner"><div class="seg">${[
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
		].map(([e, n, r]) => t`<button class=${`round ${this.view === e ? "active" : ""}`} title=${r} aria-label=${r} @click=${() => {
			this.view = e, this.scene?.setView(e), this.light(), this.mark();
		}}><ha-icon icon=${n}></ha-icon></button>`)}</div><div class="seg"><button class="round" title=${this.s("Day or evening", "Dag of avond")} aria-label=${this.s("Day or evening", "Dag of avond")} @click=${() => {
			this.night = !this.night, this.light();
		}}><ha-icon icon=${this.night ? "mdi:weather-night" : "mdi:weather-sunny"}></ha-icon></button><button class=${`round ${this.lampsOn ? "active" : ""}`} title=${this.s("Lamps on or off", "Lampen aan of uit")} aria-label=${this.s("Lamps on or off", "Lampen aan of uit")} @click=${() => {
			this.lampsOn = !this.lampsOn, this.light();
		}}><ha-icon icon="mdi:lightbulb-outline"></ha-icon></button></div></div></div>
          ${n ? t`<div class="hint" role="status"><span>${n}</span>${this.tool?.type === "measure" && this.drawing?.length === 2 ? t`<form class="row" @submit=${(e) => this.setScale(e)}><input id="real" type="number" step="0.01" min="0.1" aria-label=${this.s("Length in meters", "Lengte in meters")} placeholder="m"><button class="primary">${this.s("Set", "Instellen")}</button></form>` : a}${this.tool?.type === "shape" && (this.drawing?.length || 0) > 2 ? t`<button @click=${() => this.close()}>${this.s("Close shape", "Vorm sluiten")}</button>` : a}<button @click=${() => {
			this.tool = void 0, this.drawing = void 0, this.notice = "";
		}}>${this.tool ? this.s("Done", "Klaar") : "OK"}</button></div>` : a}</div>
        <div class="right card">${this.properties()}</div>
      </div>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [Ne, c`
    :host { display:flex; flex-direction:column; gap:10px; height:100%; min-height:0; }
    .top { display:flex; flex-wrap:wrap; gap:8px; align-items:center; } .end { display:flex; gap:8px; margin-left:auto; } .floors { overflow-x:auto; max-width:100%; } .floors button { flex:none; }
    .work { flex:1; min-height:0; display:grid; grid-template-columns:232px minmax(0,1fr) 276px; gap:10px; }
    .left,.right { overflow-y:auto; padding:12px; min-height:0; }
    .search { position:relative; display:block; margin-bottom:8px; } .search ha-icon { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none; } .search input { padding-left:38px; }
    .groups { display:grid; gap:2px; } .groups>button { justify-content:flex-start; text-align:left; line-height:1.2; min-height:40px; border-color:transparent; background:transparent; color:var(--muted); } .groups>button.active { color:var(--orange); background:var(--orange-soft); }
    .tools { display:grid; grid-template-columns:repeat(auto-fill,minmax(82px,1fr)); gap:6px; } .groups .tools { padding:6px 0 12px; } .tool { flex-direction:column; justify-content:flex-start; gap:4px; min-height:66px; min-width:0; padding:7px 4px; font-size:12px; line-height:1.2; text-align:center; } .tool ha-icon { --mdc-icon-size:23px; margin:auto 0 2px; } .tool span { overflow-wrap:anywhere; hyphens:auto; margin-bottom:auto; } .tool img { width:100%; max-width:72px; height:56px; object-fit:contain; border-radius:10px; background:#b9c4ce; }
    .views { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; min-width:0; } .pane { position:relative; overflow:hidden; min-height:0; border:1px solid var(--line); border-radius:20px; background:color-mix(in srgb,var(--surface) 92%,transparent); } .solid { background:linear-gradient(180deg,#1b2434,#0d121d); }
    .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-columns:1fr; } .work[data-mode=plan] .solid,.work[data-mode=solid] .planpane { display:none; }
    .corner { position:absolute; right:10px; bottom:10px; display:flex; gap:6px; } .no3d { position:absolute; inset:0; display:grid; place-items:center; color:#fff; } .no3d[hidden] { display:none; }
    .hint { position:absolute; left:50%; top:10px; z-index:3; transform:translateX(-50%); display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center; width:max-content; max-width:calc(100% - 20px); padding:7px 8px 7px 16px; border:1px solid var(--line); border-radius:18px; background:var(--surface); box-shadow:0 14px 34px -14px rgba(0,0,0,.6); font-weight:600; } .hint button { min-height:38px; } .hint input { width:90px; }
    .empty { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:min(380px,calc(100% - 24px)); padding:20px; } .empty p { margin:8px 0 14px; }
    svg.plan { display:block; width:100%; height:100%; touch-action:none; user-select:none; -webkit-user-select:none; cursor:grab; } svg.placing { cursor:crosshair; }
    .grid { stroke:var(--line); } .room { stroke:transparent; fill-opacity:.5; cursor:pointer; } .room.outdoor { fill-opacity:.35; stroke:var(--muted); stroke-dasharray:.15 .1; } .room.chosen { fill-opacity:.75; stroke:var(--orange); }
    .wall { stroke:var(--text); pointer-events:none; } .touch { fill:transparent; stroke:none; } g { cursor:pointer; }
    .high { opacity:.55; } .over rect:not(.edge) { pointer-events:none; } .edge { fill:none !important; stroke:transparent !important; pointer-events:stroke; } .right .seg { box-shadow:none; } .right .seg button { flex:1; padding:0 6px; font-size:13px; } .mirrors button { flex:1 1 100%; justify-content:flex-start; text-align:left; font-size:13px; line-height:1.2; padding:7px 11px; }
    .item rect:not(.touch),.item circle,.item .shape { stroke:var(--text); stroke-opacity:.5; fill-opacity:.85; } .item line { stroke:var(--text); stroke-opacity:.45; }
    .opening rect:not(.touch) { fill:var(--surface); stroke:var(--text); } .opening .window,.opening .glassdoor,.opening .french,.opening .gardendoor { fill:#9fd0ea !important; } .opening .garage { fill:#9aa0a6 !important; } .opening path { stroke:var(--text); } .cover { stroke:var(--violet); }
    .lamp circle:not(.touch),.lamp rect { fill:#ffd25e; stroke:#7a5200; } .lamp line { stroke:#c98a00; } .lamp.loose circle:not(.touch),.lamp.loose rect { fill:var(--surface); }
    .chosen>rect:not(.touch),.chosen>circle:not(.touch),.chosen>.shape { stroke:var(--orange) !important; stroke-opacity:1 !important; stroke-width:.05; } .roof rect { fill:var(--violet); fill-opacity:.12; stroke:var(--violet); } .roof line { stroke:var(--violet); }
    text { text-anchor:middle; fill:var(--text); pointer-events:none; paint-order:stroke; stroke:var(--surface); stroke-width:.05; stroke-linejoin:round; } .name { font-weight:700; } .size { fill:var(--text); }
    .handle { fill:var(--surface); stroke:var(--orange); cursor:move; } .draw { fill:var(--orange); fill-opacity:.15; stroke:var(--orange); }
    .right { display:grid; grid-template-columns:1fr 1fr; gap:10px; align-content:start; } h3 { grid-column:1/-1; font-size:16px; } h3:not(:first-child) { margin-top:10px; padding-top:14px; border-top:1px solid var(--line); }
    .field { display:grid; gap:5px; align-content:end; min-width:0; font-size:13px; font-weight:600; } .wide,.row,.right>p { grid-column:1/-1; } .right .muted { font-size:12.5px; }
    .unit { position:relative; } .unit input { padding-right:32px; } .unit i { position:absolute; right:11px; top:50%; transform:translateY(-50%); font-style:normal; font-weight:500; color:var(--muted); pointer-events:none; }
    .tick { grid-column:1/-1; display:flex; align-items:center; gap:10px; min-height:36px; font-size:13px; font-weight:600; } .row { display:flex; flex-wrap:wrap; gap:8px; }
    .pickbtn { justify-content:flex-start; text-align:left; font-size:13px; padding:7px 11px; } .pickbtn span { overflow-wrap:anywhere; } .found { display:grid; gap:4px; max-height:260px; overflow-y:auto; } .found button { justify-content:flex-start; text-align:left; min-height:42px; padding:6px 10px; } .found small { display:block; color:var(--muted); font-weight:500; overflow-wrap:anywhere; }
    .chips,.homegroups ul { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .chips li { display:flex; align-items:center; gap:8px; padding-left:10px; border:1px solid var(--line); border-radius:12px; } .chips span { flex:1; min-width:0; overflow-wrap:anywhere; } .chips .round { min-height:38px; width:38px; border-color:transparent; background:transparent; } .homegroups { grid-column:1/-1; display:grid; gap:6px; margin-top:6px; font-size:12.5px; min-width:180px; } .homegroups li { display:flex; align-items:center; gap:7px; min-height:26px; } .homegroups li span { flex:1; min-width:0; overflow-wrap:anywhere; } .homegroups ha-icon { --mdc-icon-size:16px; color:var(--muted); }
    .filebtn { position:relative; display:inline-flex; align-items:center; gap:7px; min-height:44px; padding:0 13px; border:1px solid var(--line); border-radius:14px; background:var(--surface); cursor:pointer; } .filebtn input { position:absolute; inset:0; opacity:0; cursor:pointer; }
    @media(max-width:1250px) { .work { grid-template-columns:200px minmax(0,1fr) 244px; } }
    @media(max-width:1650px) { .views { grid-template-columns:1fr; grid-template-rows:1fr 1fr; } .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-rows:1fr; } }
    @media(max-width:900px) {
      :host { height:auto; min-height:100%; } .work { display:flex; flex-direction:column; } .views { height:max(340px,54vh); order:0; } .views,.left,.right { flex:none; } .left { order:1; } .right { order:2; }
      .groups { display:flex; overflow-x:auto; padding-bottom:8px; margin-bottom:8px; border-bottom:1px solid var(--line); } .groups>button { flex:none; } .tools { display:flex; overflow-x:auto; } .tool { flex:none; width:92px; } .top .seg button span { display:none; } .top .floors { order:3; } .top .seg button { padding:0 11px; } .top,.end { gap:6px; }
    }
  `];
	}
};
s([o({ attribute: !1 })], $.prototype, "saved", void 0), s([o({ type: Number })], $.prototype, "revision", void 0), s([o({ attribute: !1 })], $.prototype, "states", void 0), s([o({ attribute: !1 })], $.prototype, "registry", void 0), s([o()], $.prototype, "language", void 0), s([o({ attribute: !1 })], $.prototype, "save", void 0), s([i()], $.prototype, "house", void 0), s([i()], $.prototype, "floorId", void 0), s([i()], $.prototype, "tool", void 0), s([i()], $.prototype, "selected", void 0), s([i()], $.prototype, "group", void 0), s([i()], $.prototype, "search", void 0), s([i()], $.prototype, "mode", void 0), s([i()], $.prototype, "view", void 0), s([i()], $.prototype, "night", void 0), s([i()], $.prototype, "lampsOn", void 0), s([i()], $.prototype, "box", void 0), s([i()], $.prototype, "planSize", void 0), s([i()], $.prototype, "drawing", void 0), s([i()], $.prototype, "pointer", void 0), s([i()], $.prototype, "picker", void 0), s([i()], $.prototype, "notice", void 0), s([i()], $.prototype, "conflict", void 0), s([i()], $.prototype, "busy", void 0), s([i()], $.prototype, "dirty", void 0), s([Ee(".solid")], $.prototype, "solid", void 0), s([Ee("svg.plan")], $.prototype, "plan", void 0), $ = s([n("family-home-builder")], $);
export { $ as FamilyHomeBuilder };
