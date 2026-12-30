import { $ as e, A as t, At as n, B as r, Ct as i, Et as a, F as o, G as s, H as c, I as l, J as u, L as d, M as f, O as p, Ot as m, P as h, Q as g, R as _, S as v, St as y, Tt as ee, U as te, V as ne, W as re, X as b, Y as ie, Z as x, at as S, ct as C, dt as w, et as ae, ft as T, it as oe, k as se, kt as E, lt as ce, nt as D, p as le, q as ue, r as de, rt as O, st as fe, t as k, tt as A, ut as j, wt as pe, x as me, y as he, z as M } from "./family-home-decorate-C25pYCo8.js";
import { M as ge, N as _e, R as ve, S as ye, W as be, _ as xe, a as Se, b as Ce, f as we, g as Te, h as Ee, i as De, l as Oe, m as ke, n as Ae, o as N, p as je, q as Me, r as Ne, s as Pe, t as Fe, v as Ie } from "./family-home-scene-VcdJ6A9y.js";
// src/link.ts
var P = (e) => e.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, ""), Le = (e) => e.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((e) => e.length > 1), Re = {
	washer: "wasmachine washing washer waschmaschine wasautomaat lave",
	dryer: "droger dryer trockner wasdroger condensdroger warmtepompdroger",
	dishwasher: "vaatwasser vaatwasmachine afwasmachine dishwasher spulmaschine geschirrspuler",
	fridge: "koelkast fridge refrigerator kuhlschrank",
	sidebyside: "koelkast fridge refrigerator",
	freezer: "vriezer vrieskist freezer",
	tv: "tv televisie television fernseher",
	airco: "airco ac airconditioning",
	aircofloor: "airco ac",
	mobileairco: "airco ac",
	oven: "oven",
	microwave: "magnetron microwave",
	coffeemaker: "koffie coffee espresso",
	hood: "afzuigkap kap hood",
	robotvacuum: "robot stofzuiger vacuum roborock",
	mower: "maaier mower",
	boiler: "cv ketel boiler",
	charger: "laadpaal charger wallbox",
	radiator: "radiator verwarming",
	thermostat: "thermostaat thermostat",
	camera: "camera",
	doorbell: "deurbel doorbell"
}, ze = {
	spot: "spot spots spotjes inbouwspot downlight",
	ceiling: "plafond plafondlamp ceiling",
	pendant: "hanglamp hang pendant pendel",
	wall: "wandlamp wand wall",
	floor: "staande vloerlamp floor",
	table: "tafellamp schemerlamp schemer table",
	strip: "led ledstrip strip lightstrip",
	chandelier: "kroonluchter chandelier",
	track: "rail track",
	tube: "tl tube",
	updown: "updown up down gevel buitenlamp",
	bollard: "tuinpaal paal bollard",
	string: "slinger lichtslinger string",
	column: "zuil column",
	gardenspot: "tuinspot tuin garden"
}, Be = (e) => {
	let t = T[e];
	return new Set(Le(`${t ? `${t.en} ${t.nl} ${t.find || ""}` : ""} ${Re[e] || ""}`).filter((e) => e.length > 2));
}, Ve = (e, t) => {
	let n = Le(e), r = P(e);
	return n.some((e) => t.has(e)) || [...t].some((e) => e.length > 4 && r.includes(e));
};
function He(e, t = {}) {
	let n = t.entities || {}, r = t.devices || {}, i = (t) => {
		let r = n[t];
		return !!e[t] && !r?.hidden && !r?.entity_category;
	};
	return {
		entries: n,
		devices: r,
		visible: i,
		areaOf: (e) => {
			let t = n[e];
			return t?.area_id || (t?.device_id ? r[t.device_id]?.area_id : void 0) || void 0;
		},
		deviceName: (e) => {
			let t = r[n[e]?.device_id || ""];
			return [
				t?.name_by_user,
				t?.name,
				t?.model
			].filter(Boolean).join(" ");
		},
		all: Object.keys(e).filter(i)
	};
}
function Ue(e, t, n = {}) {
	let r = [], i = He(t, n), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
	for (let r of e.floors) {
		for (let e of r.rooms) e.area && o.add(e.area), e.sensor && a.add(e.sensor);
		for (let e of [...r.items, ...r.openings]) e.entity && a.add(e.entity);
		for (let e of r.lamps) for (let t of x(e)) a.add(t);
		for (let e of r.openings) for (let t of M(e)) t?.entity && a.add(t.entity);
		for (let e of r.items) if (e.entity && le.includes(e.kind)) for (let r of me(t, n, e.entity).ids) a.add(r);
	}
	let s = (e) => !a.has(e), c = (e) => (a.add(e), e), l = Object.values(n.areas || {}).filter((e) => !!e), u = /* @__PURE__ */ new Map();
	for (let t of e.floors) for (let e of t.rooms) {
		if (e.area) {
			u.set(e.id, e.area);
			continue;
		}
		let n = P(e.name), i = l.filter((e) => !o.has(e.area_id) && (P(e.name) === n || P(e.area_id) === n));
		n.length > 2 && i.length === 1 && (o.add(i[0].area_id), u.set(e.id, i[0].area_id), r.push({
			type: "room",
			floor: t.id,
			id: e.id,
			area: i[0].area_id
		}));
	}
	let d = (e, t, n) => {
		let r = N(e, [t, n]);
		return r && u.get(r.id);
	};
	for (let o of e.floors) {
		for (let e of o.rooms) {
			let n = u.get(e.id);
			if (!n || e.sensor || e.outdoor) continue;
			let a = i.all.filter((e) => s(e) && e.startsWith("sensor.") && t[e].attributes.device_class === "temperature" && i.areaOf(e) === n && !/cpu|battery|batterij|device|chip|water|outdoor|buiten|fridge|koelkast|freezer|vriezer|oven/i.test(`${e} ${v(t, e)} ${i.deviceName(e)}`));
			a.length === 1 && r.push({
				type: "sensor",
				floor: o.id,
				id: e.id,
				entity: c(a[0])
			});
		}
		let e = o.items.filter((e) => !e.entity && T[e.kind]?.device && e.kind !== "device");
		for (let l of e) {
			let u = T[l.kind], f = Array.isArray(u.device) ? u.device : void 0, p = Be(l.kind), m = d(o, l.x, l.y), h = le.includes(l.kind), g = (e) => Ve(`${v(t, e)} ${i.deviceName(e)} ${e.split(".")[1]}`, p), _ = i.all.filter((e) => s(e) && (!f || f.includes(e.split(".")[0])) && (!h || [
				"sensor",
				"binary_sensor",
				"switch"
			].includes(e.split(".")[0])));
			h && (_ = [...new Set(_.filter(g).map((e) => me(t, n, e).status || e))].filter(s));
			let y = ((t) => {
				let n = t.filter(g);
				if (n.length === 1) return n[0];
				let r = e.filter((e) => e.kind === l.kind && d(o, e.x, e.y) === m);
				return !h && f && !n.length && t.length === 1 && r.length === 1 && m ? t[0] : void 0;
			})(_.filter((e) => m && i.areaOf(e) === m)) ?? (_.filter(g).length === 1 && !_.filter(g).some((e) => i.areaOf(e) && m && i.areaOf(e) !== m) ? _.filter(g)[0] : void 0);
			if (y && (r.push({
				type: "item",
				floor: o.id,
				id: l.id,
				entity: c(y)
			}), h)) for (let e of me(t, n, y).ids) a.add(e);
		}
		let l = (e) => i.all.filter((n) => s(n) && n.startsWith("light.") && i.areaOf(n) === e && !t[n].attributes.entity_id?.length), f = /* @__PURE__ */ new Map();
		for (let e of o.lamps) {
			if (x(e).length) continue;
			let t = N(o, [e.x, e.y]);
			t && u.get(t.id) && f.set(t.id, [...f.get(t.id) || [], e]);
		}
		for (let [e, n] of f) {
			let i = u.get(e), a = [...n];
			for (let e of l(i)) {
				let n = `${v(t, e)} ${e.split(".")[1]}`, i = [...new Set(a.map((e) => e.kind))].filter((e) => ze[e] && Ve(n, new Set(Le(ze[e]))));
				if (i.length !== 1) continue;
				let s = a.filter((e) => e.kind === i[0]).map((e) => e.id);
				a = a.filter((e) => !s.includes(e.id)), r.push({
					type: "lamp",
					floor: o.id,
					ids: s,
					entity: c(e)
				});
			}
			let s = l(i);
			a.length && s.length === 1 && new Set(a.map((e) => e.kind)).size === 1 && r.push({
				type: "lamp",
				floor: o.id,
				ids: a.map((e) => e.id),
				entity: c(s[0])
			});
		}
		let p = /* @__PURE__ */ new Map();
		for (let e of S(o)) {
			let t = e.opening;
			if (!re(t.kind)) continue;
			let n = N(o, [e.x - e.run.out[0] * .3, e.y - e.run.out[1] * .3]);
			n && u.get(n.id) && M(t).forEach((e, r) => {
				e && !e.entity && p.set(n.id, [...p.get(n.id) || [], {
					id: t.id,
					index: r
				}]);
			});
		}
		for (let [e, n] of p) {
			let a = i.all.filter((n) => s(n) && n.startsWith("cover.") && i.areaOf(n) === u.get(e) && !/garage|poort|gate/i.test(`${n} ${v(t, n)}`));
			n.length === 1 && a.length === 1 && r.push({
				type: "cover",
				floor: o.id,
				id: n[0].id,
				index: n[0].index,
				entity: c(a[0])
			});
		}
	}
	return r;
}
function We(e, t) {
	let n = e.floors.find((e) => e.id === t.floor);
	if (n) {
		if (t.type === "room") {
			let e = n.rooms.find((e) => e.id === t.id);
			e && (e.area = t.area);
		} else if (t.type === "sensor") {
			let e = n.rooms.find((e) => e.id === t.id);
			e && (e.sensor = t.entity);
		} else if (t.type === "item") {
			let e = n.items.find((e) => e.id === t.id);
			e && (e.entity = t.entity);
		} else if (t.type === "lamp") for (let e of n.lamps) t.ids.includes(e.id) && (e.entity = t.entity);
		else {
			let e = n.openings.find((e) => e.id === t.id), r = e && M(e)[t.index];
			r && (r.entity = t.entity);
		}
	}
}
var Ge = (e) => `${e.type}/${e.floor}/${"ids" in e ? e.ids.join(",") : e.id}/${"index" in e ? e.index : ""}`, F = (e) => e.split(" ").map((e) => ({
	tool: {
		type: "item",
		kind: e
	},
	...Ke(T[e])
})), Ke = ({ en: e, nl: t, icon: n, find: r }) => ({
	en: e,
	nl: t,
	icon: n,
	find: r
}), qe = [
	{
		id: "openings",
		en: "Doors & windows",
		nl: "Deuren & ramen",
		icon: "mdi:door",
		entries: Object.entries(O).map(([e, t]) => ({
			tool: {
				type: "opening",
				kind: e
			},
			...Ke(t)
		}))
	},
	{
		id: "covers",
		en: "Shutters & shading",
		nl: "Rolluiken & zonwering",
		icon: "mdi:window-shutter",
		entries: Object.entries(d).map(([e, t]) => ({
			tool: {
				type: "cover",
				kind: e
			},
			...Ke(t)
		}))
	},
	{
		id: "lamps",
		en: "Lamps",
		nl: "Lampen",
		icon: "mdi:lightbulb-outline",
		entries: Object.entries(g).map(([e, t]) => ({
			tool: {
				type: "lamp",
				kind: e
			},
			...Ke(t)
		}))
	},
	{
		id: "climate",
		en: "Climate & ventilation",
		nl: "Airco & verwarming",
		icon: "mdi:air-conditioner",
		entries: F("airco aircofloor mobileairco outdoorunit radiator columnradiator towelrail thermostat heater boiler watertank woodstove fireplace fan ceilingfan ventunit vent purifier")
	},
	{
		id: "smart",
		en: "Smart home & power",
		nl: "Slim huis & elektra",
		icon: "mdi:home-automation",
		entries: F("device camera doorbell motion smoke alarm thermostat lightswitch socket tablet smartspeaker speaker accesspoint rack robotvacuum meterbox solar inverter battery charger")
	},
	{
		id: "living",
		en: "Living room",
		nl: "Woonkamer",
		icon: "mdi:sofa-outline",
		entries: F("sofa cornersofa armchair pouf coffee roundcoffee sidetable tv tvunit sideboard bookcase cabinet fireplace woodstove piano speaker aquarium rug roundrug")
	},
	{
		id: "kitchen",
		en: "Kitchen & dining",
		nl: "Keuken & eethoek",
		icon: "mdi:silverware-fork-knife",
		entries: F("table roundtable oval chair bench barstool highchair kitchen basecabinet cornercabinet island upper tallunit stove hood fridge sidebyside dishwasher microwave coffeemaker")
	},
	{
		id: "bedroom",
		en: "Bedroom",
		nl: "Slaapkamer",
		icon: "mdi:bed-outline",
		entries: F("bed singlebed bunkbed crib nightstand wardrobe cabinet dresser vanity changing")
	},
	{
		id: "bathroom",
		en: "Bathroom & laundry",
		nl: "Badkamer & was",
		icon: "mdi:shower",
		entries: F("toilet walltoilet fountain sink doublesink bathmirror bath freebath shower walkin towelrail washer dryer laundrybasket")
	},
	{
		id: "office",
		en: "Office",
		nl: "Werkkamer",
		icon: "mdi:desk",
		entries: F("desk cornerdesk officechair monitor computer printer filecabinet bookcase whiteboard")
	},
	{
		id: "decoration",
		en: "Decoration",
		nl: "Decoratie",
		icon: "mdi:flower-outline",
		entries: F("picture mirror clock shelf plant palm vase candles rug roundrug coatrack shoecabinet christmastree")
	},
	{
		id: "building",
		en: "Stairs & building parts",
		nl: "Trappen & bouwdelen",
		icon: "mdi:stairs",
		entries: F("stairs cornerstairs spiral ladder railing glassrailing column roundcolumn beam lowwall glasswall ductbox block")
	},
	{
		id: "hobby",
		en: "Children, sport & pets",
		nl: "Kind, sport & dier",
		icon: "mdi:teddy-bear",
		entries: F("crib changing bunkbed highchair toybox treadmill exercisebike weights billiard dogbed cattree")
	},
	{
		id: "garden",
		en: "Garden",
		nl: "Tuin",
		icon: "mdi:tree-outline",
		entries: F("tree conifer shrub hedge flowerbed planter gardenset loungeset gardenbench lounger parasol pergola glassroof glassveranda bbq firepit pool hottub pond trampoline swing sandbox shed greenhouse fence lowfence gate mower rainbarrel bins")
	},
	{
		id: "garage",
		en: "Garage & storage",
		nl: "Garage & berging",
		icon: "mdi:garage-variant",
		entries: F("car van charger bicycle motorbike workbench rackshelves freezer washer dryer boiler bins")
	}
];
function Je(e) {
	let t = e.toLowerCase().split(/\s+/).filter(Boolean), n = /* @__PURE__ */ new Set();
	return t.length ? qe.flatMap((e) => e.entries.map((t) => ({
		entry: t,
		text: `${t.en} ${t.nl} ${t.find || ""} ${e.en} ${e.nl}`.toLowerCase().replace(/\u00ad/g, ""),
		name: `${t.en} ${t.nl} ${t.find || ""}`.toLowerCase().replace(/\u00ad/g, "")
	}))).filter(({ text: e }) => t.every((t) => e.includes(t))).sort((e, n) => Number(!t.every((t) => e.name.includes(t))) - Number(!t.every((e) => n.name.includes(e)))).map(({ entry: e }) => e).filter(({ tool: e }) => {
		let t = `${e.type}/${e.kind}`;
		return !n.has(t) && !!n.add(t);
	}) : [];
}
// src/thumbs.ts
var Ye = 112, Xe = /* @__PURE__ */ new Map(), I;
function Ze() {
	if (!I) {
		let e = new Ee({
			alpha: !0,
			antialias: !0,
			preserveDrawingBuffer: !0
		}), t = new be(), n = new ye(16777215, 2.3);
		e.setSize(Ye, Ye, !1), n.position.set(-1.5, 3, 2.4), t.add(n, new Te(16777215, 1.5)), I = {
			renderer: e,
			scene: t,
			camera: new ve(24, 1, .01, 100)
		};
	}
	return I;
}
function Qe(e) {
	if (Xe.has(e)) return Xe.get(e) || void 0;
	let t = T[e], n = "";
	if (t && e !== "device") try {
		let { renderer: r, scene: i, camera: a } = Ze(), o = new we(1), s = [];
		if (ke(o, {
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
			let n = new Ie(), r = (e) => new Float32Array(e.map((t, n) => e[n % 3 == 0 ? n : n % 3 == 1 ? n + 1 : n - 1]));
			n.setAttribute("position", new xe(r(t.position), 3)), n.setAttribute("normal", new xe(r(t.normal), 3)), n.setAttribute("uv", new xe(new Float32Array(t.uv), 2)), n.setAttribute("color", new xe(new Float32Array(t.color), 3)), n.setIndex(t.index);
			let a = e === "glass", o = new ge(n, new _e({
				vertexColors: !0,
				map: je(e),
				side: 2,
				emissive: new Ce(e === "leaves" ? 1713172 : 1052688),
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
	return Xe.set(e, n), n || void 0;
}
function $e() {
	I?.renderer.dispose(), I?.renderer.forceContextLoss(), I = void 0;
}
// src/house-file.ts
var et = (e) => JSON.stringify(e, null, 1), L = (e, t) => {
	throw Error(`${e || "file"}: ${t}`);
}, R = (e, t) => (n, r) => typeof n == "number" && Number.isFinite(n) && n >= e && n <= t ? n : L(r, `expected a number from ${e} to ${t}`), z = (e) => (t, n) => typeof t == "string" && t.length <= e ? t : L(n, `expected a text of at most ${e} characters`), B = (e, t, n = 1e3) => (r, i) => typeof r == "string" && r.length <= n && e.test(r) ? r : L(i, `expected ${t}`), V = (...e) => (t, n) => e.includes(t) ? t : L(n, `expected one of ${e.join(", ")}`), H = (e, t) => typeof e == "boolean" ? e : L(t, "expected true or false"), U = (e, t, n = 0) => (r, i) => Array.isArray(r) && r.length >= n && r.length <= t ? r.map((t, n) => e(t, `${i}[${n}]`)) : L(i, `expected a list of ${n} to ${t}`), W = (e) => ({ optional: e }), G = (e) => (t, n) => {
	if (!t || typeof t != "object" || Array.isArray(t)) return L(n, "expected an object");
	let r = {};
	for (let [i, a] of Object.entries(e)) {
		let e = t[i], o = n ? `${n}.${i}` : i;
		e === void 0 ? typeof a == "function" && L(o, "is missing") : r[i] = (typeof a == "function" ? a : a.optional)(e, o);
	}
	return r;
}, K = B(/^[A-Za-z0-9_-]{1,40}$/, "an id of letters, digits, _ or -"), q = B(/^#[0-9a-fA-F]{6}$/, "a color like #a98577"), J = B(/^([a-z0-9_]+\.[a-z0-9_]+)?$/, "an entity like light.kitchen"), tt = B(/^([a-z0-9]+:[a-z0-9-]+)?$/, "an icon like mdi:fan", 80), Y = R(-500, 500), X = R(0, 100), nt = R(-3600, 3600), rt = U(Y, 2, 2), it = G({
	id: K,
	name: z(80),
	floor: V("wood", "tile", "carpet", "concrete", "grass", "paving", "slate", "planks"),
	wall: q,
	points: U(rt, 60, 3),
	outdoor: W(H),
	sensor: W(J),
	area: W(z(100)),
	hidden: W(H),
	lights: W(U(B(/^(group:[A-Za-z0-9_-]{1,40}|[a-z0-9_]+\.[a-z0-9_]+)$/, "a lamp like light.kitchen or a group"), 60))
}), at = G({
	id: K,
	name: z(80),
	entities: U(J, 100)
}), ot = G({
	kind: V(...Object.keys(d)),
	entity: W(J),
	invert: W(H)
}), st = G({
	id: K,
	kind: V(...Object.keys(O)),
	x: Y,
	y: Y,
	width: X,
	height: X,
	sill: X,
	entity: W(J),
	open: W(H),
	flip: W(H),
	swing: W(H),
	bars: W(H),
	cover: W(ot),
	cover2: W(ot)
}), ct = G({
	id: K,
	kind: V(...Object.keys(g)),
	x: Y,
	y: Y,
	z: R(-10, 20),
	beam: R(5, 360),
	angle: nt,
	tilt: W(R(0, 180)),
	length: X,
	lumen: R(0, 5e4),
	entity: W(J),
	parts: W(U(J, 6))
}), lt = G({
	id: K,
	kind: V(...Object.keys(T)),
	x: Y,
	y: Y,
	w: X,
	d: X,
	h: X,
	angle: nt,
	color: q,
	z: W(R(0, 20)),
	flip: W(H),
	entity: W(J),
	name: W(z(80)),
	icon: W(tt)
}), ut = G({
	id: K,
	kind: V("gable", "hip", "shed", "flat"),
	x: Y,
	y: Y,
	w: X,
	d: X,
	angle: nt,
	pitch: R(0, 75),
	color: q,
	chimney: W(H)
}), dt = G({
	src: B(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "a JPEG picture inside the file", 15e5),
	x: Y,
	y: Y,
	width: R(.1, 500),
	ratio: R(.01, 100)
}), ft = G({
	id: K,
	name: z(80),
	height: R(1, 10),
	rooms: U(it, 80),
	openings: U(st, 200),
	lamps: U(ct, 200),
	items: U(lt, 400),
	roofs: W(U(ut, 20)),
	underlay: W(dt)
}), pt = G({
	version: V(1),
	north: R(-360, 360),
	floors: U(ft, 8, 1),
	outside: G({
		wall: V("brick", "plaster", "boards"),
		color: q,
		frame: q,
		door: q
	}),
	groups: W(U(at, 60)),
	names: W(H)
});
function mt(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return L("", "is not a house file (no valid JSON)");
	}
	let n = pt(t, ""), r = /* @__PURE__ */ new Set();
	for (let e of n.floors) {
		e.roofs ??= [], r.has(e.id) && L("floors", `id ${e.id} is used twice`), r.add(e.id);
		let t = /* @__PURE__ */ new Set();
		for (let n of [
			...e.rooms,
			...e.openings,
			...e.lamps,
			...e.items,
			...e.roofs
		]) t.has(n.id) && L(e.name, `id ${n.id} is used twice`), t.add(n.id);
	}
	return n;
}
// src/house-builder.ts
var ht = (e) => {
	let t = p(e);
	return !!t && Math.hypot(t[0], t[1]) > .01;
}, Z, Q = (e) => JSON.parse(JSON.stringify(e)), $ = class extends ee {
	constructor(...t) {
		super(...t), this.revision = 0, this.states = {}, this.language = "en", this.floorId = "", this.group = "rooms", this.search = "", this.mode = window.innerWidth < 900 ? "plan" : "both", this.view = "cut", this.night = !0, this.lampsOn = !0, this.box = {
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
			if (this.tool) this.tool.type === "room" || this.tool.type === "outdoor" ? (a("draw"), this.drawing = [j(this.floor, t)]) : a("pan");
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
		}, this.planMove = (t) => {
			if (this.fingers.has(t.pointerId) && this.fingers.set(t.pointerId, [t.clientX, t.clientY]), this.pinch && this.fingers.size === 2) {
				let [e, t] = [...this.fingers.values()], n = Math.min(Math.max(this.pinch.w * this.pinch.gap / Math.max(Math.hypot(e[0] - t[0], e[1] - t[1]), 20), 2), 120), r = this.plan.getBoundingClientRect(), i = n / this.planSize[0];
				this.box = {
					w: n,
					x: this.pinch.at[0] - ((e[0] + t[0]) / 2 - r.left) * i,
					y: this.pinch.at[1] - ((e[1] + t[1]) / 2 - r.top) * i
				};
				return;
			}
			let n = this.at(t);
			this.tool && (this.pointer = this.tool.type === "shape" || this.tool.type === "room" || this.tool.type === "outdoor" ? j(this.floor, n) : n);
			let r = this.drag;
			if (!r || r.id !== t.pointerId) return;
			if (!r.moved) {
				if (Math.hypot(t.clientX - r.screen[0], t.clientY - r.screen[1]) < 6) return;
				r.moved = !0, [
					"move",
					"corner",
					"edge"
				].includes(r.type) && (r.before = Q(this.house), this.remember());
			}
			if (r.type === "pan") {
				this.box = {
					...this.box,
					x: this.box.x - (n[0] - r.from[0]),
					y: this.box.y - (n[1] - r.from[1])
				};
				return;
			}
			if (r.type === "draw") {
				this.drawing = [this.drawing[0], j(this.floor, n)];
				return;
			}
			let i = this.selected;
			if (!i) return;
			this.house = Q(r.before);
			let a = n[0] - r.from[0], o = n[1] - r.from[1], s = this.floor;
			if (i.type === "room") {
				let t = this.thing("room", i.id);
				if (r.type === "corner") e(s, t, r.index, j(s, [t.points[r.index][0] + a, t.points[r.index][1] + o], .1, t.id));
				else if (r.type === "edge") {
					let e = t.points[r.index], n = t.points[(r.index + 1) % t.points.length], i = Math.hypot(n[0] - e[0], n[1] - e[1]) || 1, c = [-(n[1] - e[1]) / i, (n[0] - e[0]) / i], l = a * c[0] + o * c[1], u = j(s, [e[0] + c[0] * l, e[1] + c[1] * l], .1, t.id), d = (u[0] - e[0]) * c[0] + (u[1] - e[1]) * c[1];
					ae(s, t, r.index, c[0] * d, c[1] * d);
				} else {
					let e = t.points[0], n = j(s, [e[0] + a, e[1] + o], .1, t.id);
					this.shift(n[0] - e[0], n[1] - e[1]);
				}
			} else {
				let e = this.thing(i.type, i.id);
				this.moveTo(i.type, e, [e.x + a, e.y + o]);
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
				let e = j(this.floor, n), t = this.drawing || [];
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
				let e = mt(await n.text());
				if (!ie(this.house) && !confirm(this.s("Replace the house by the one in this file? Nothing is saved until you press Save.", "Het huis vervangen door dat uit dit bestand? Er wordt niets opgeslagen tot je op Opslaan drukt."))) return;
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
		super.connectedCallback(), Z ? ({house: this.house, undo: this.undo, redo: this.redo, revision: this.base} = Z, this.dirty = !0) : (this.house = this.saved ? Q(this.saved) : ne(this.s("Ground floor", "Begane grond")), this.base = this.revision), this.floorId = this.house.floors[0].id, window.addEventListener("keydown", this.key), this.fit(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		window.removeEventListener("keydown", this.key), this.watch.disconnect(), this.scene?.dispose(), this.scene = void 0, $e(), clearTimeout(this.settle), cancelAnimationFrame(this.queued), super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		this.plan && this.watch.observe(this.plan.parentElement), this.solid && this.watch.observe(this.solid);
		try {
			let e = this.solid.querySelector("canvas"), t = document.createElement("canvas");
			e.replaceWith(t), this.scene = new Fe(t), this.scene.onTap = (e) => this.tapSolid(e), this.scene.onGrab = (e) => this.tool || e.id !== this.selected?.id ? !1 : (this.grabbed = void 0, this.remember(), !0), this.scene.onMove = (e, t) => {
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
				color: he(2800)
			}),
			cover: (e, t) => this.tryout.get(`${e.id}/${t}`) ?? 0,
			open: (e) => e.kind === "gap" ? 1 : this.tryout.get(`${e.id}/open`) ?? +!!e.open,
			on: () => this.lampsOn,
			air: (e) => this.airOf(e),
			machine: () => this.lampsOn ? {
				stage: "run",
				left: 42,
				progress: 60,
				ids: []
			} : {
				stage: "off",
				ids: []
			},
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
			let e = A(w(this.floor), [n, r], t.width, 1.2);
			if (e) {
				let n = C(e.at, .05);
				t.x = C(e.run.a[0] + e.run.dir[0] * n, .001), t.y = C(e.run.a[1] + e.run.dir[1] * n, .001);
			}
			return;
		}
		let i = e === "item" && Math.min(t.w, t.d) < .3 ? .01 : .05;
		t.x = C(n, i), t.y = C(r, i);
	}
	shift(e, t) {
		let n = this.selected;
		if (n) {
			if (n.type === "room") {
				let r = this.thing("room", n.id), i = oe(this.floor, r);
				for (let n of r.points) n[0] = C(n[0] + e, .001), n[1] = C(n[1] + t, .001);
				for (let n of [
					...i.lamps,
					...i.items,
					...i.openings
				]) n.x = C(n.x + e, .001), n.y = C(n.y + t, .001);
			} else {
				let r = this.thing(n.type, n.id);
				r.x = C(r.x + e, .001), r.y = C(r.y + t, .001);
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
		t.id = D(), this.edit(() => {
			this.moveTo(e.type, t, [t.x + .6, t.y + (e.type === "opening" ? .6 : 0)]), this.list(e.type).push(t), this.selected = {
				type: e.type,
				id: t.id
			};
		});
	}
	addRoom(e, t = !1) {
		this.edit(() => {
			let n = this.floor.rooms.length + 1, r = {
				id: D(),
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
				let { width: n, height: r, sill: i } = O[t.kind], a = A(w(this.floor), e, n, .8);
				if (!a) {
					this.notice = this.s("Tap on a wall to place it there.", "Tik op een muur om het daar te plaatsen.");
					return;
				}
				let o = {
					id: D(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					width: n,
					height: Math.min(r, this.floor.height - i),
					sill: i,
					...u(t.kind) && !a.run.exterior ? { open: !0 } : {}
				};
				if (this.moveTo("opening", o, e), s(this.floor, o)) {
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
				let n = S(this.floor).filter((e) => re(e.opening.kind)).map((t) => {
					let n = (e[0] - t.x) * t.run.dir[0] + (e[1] - t.y) * t.run.dir[1], r = (e[0] - t.x) * t.run.out[0] + (e[1] - t.y) * t.run.out[1];
					return {
						opening: t.opening,
						gap: Math.hypot(Math.max(Math.abs(n) - (t.to - t.from) / 2, 0), r)
					};
				}).sort((e, t) => e.gap - t.gap)[0];
				n && n.gap < .9 ? this.cover(n.opening, t.kind) : this.notice = this.s("Tap a window or a glass door.", "Tik op een raam of een glazen deur.");
			} else if (t.type === "lamp") {
				let { z: n, beam: r, lumen: i, length: a, tilt: o } = g[t.kind], s = {
					id: D(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					z: n,
					beam: r,
					lumen: i,
					length: a,
					angle: 0,
					...o === void 0 ? {} : { tilt: o },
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
					let t = A(w(this.floor), e, 0, 1.5);
					if (t) {
						let n = Math.sign((e[0] - t.x) * -t.run.dir[1] + (e[1] - t.y) * t.run.dir[0]) || 1, r = [-t.run.dir[1] * n, t.run.dir[0] * n], i = t.run.exterior && r[0] * t.run.out[0] + r[1] * t.run.out[1] > 0 ? .3 : .12;
						e = [t.x + r[0] * i, t.y + r[1] * i], s.angle = Math.round(Math.atan2(r[1], r[0]) * 180 / Math.PI);
					}
				}
				this.edit(() => {
					s.x = C(e[0], ["wall", "updown"].includes(t.kind) ? .01 : .05), s.y = C(e[1], ["wall", "updown"].includes(t.kind) ? .01 : .05), this.floor.lamps.push(s), this.selected = {
						type: "lamp",
						id: s.id
					};
				});
			} else if (t.type === "item") {
				let { w: n, d: r, h: i, color: a } = T[t.kind], o = {
					id: D(),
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
			let n = !!d[t].outside;
			ce(e, n, t), this.tryout.set(`${e.id}/${+(_(e, n) === "cover2")}`, .5), this.selected = {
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
		e.d = C(e.d * Math.cos(Math.atan(o)), .01), e.h = C(e.d * o + .09, .01), e.angle = r.angle + (c ? 180 : 0), e.z = C(this.floor.height + Math.max((s - l - e.d / 2) * o, 0) + .08, .01);
	}
	toWall(e, t) {
		let n = T[e.kind];
		if (!n?.wall) return t;
		let r = A(w(this.floor), t, 0, e.d / 2 + .5);
		if (!r) return t;
		let i = Math.sign((t[0] - r.x) * -r.run.dir[1] + (t[1] - r.y) * r.run.dir[0]) || 1, a = [-r.run.dir[1] * i, r.run.dir[0] * i], o = r.run.exterior && a[0] * r.run.out[0] + a[1] * r.run.out[1] > 0, s = e.d / 2 + (o ? .25 : .065) + (n.z ? 0 : .015);
		return e.angle = Math.round(Math.atan2(a[1], a[0]) * 180 / Math.PI - 90), [r.x + a[0] * s, r.y + a[1] * s];
	}
	get groupOpen() {
		let e = this.tool;
		return e?.type === "group" ? this.house.groups?.find((t) => t.id === e.id) : void 0;
	}
	inGroup(e) {
		let t = this.groupOpen, n = x(e);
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
			id: D(),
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
			let t = Ne(e);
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
				if (t && re(t.kind)) return this.cover(t, this.tool.kind);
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
				let t = e.point && this.floor.rooms.find((t) => ue(e.point, t.points));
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
		let [e, t, n, r] = f(this.floor), i = Math.max(n - e + 1.6, (r - t + 1.6) * this.planSize[0] / this.planSize[1]);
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
		let t = this.at(e), n = this.floor.rooms.filter((e) => ue(t, e.points)).sort((e, t) => Math.abs(se(e.points)) - Math.abs(se(t.points)))[0];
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
				e.points.splice(t + 1, 0, [C((n[0] + r[0]) / 2, .1), C((n[1] + r[1]) / 2, .1)]);
			} else e.points.length > 3 && e.points.splice(t, 1);
		});
	}
	doorLines(e, t, n, r, i) {
		let o = e.flip ? -1 : 1, s = -n * (e.swing ? -1 : 1), c = (e, t, n) => E`<path d=${`M${e} 0 l0 ${s * t} a${t} ${t} 0 0 ${+(n * s < 0)} ${n * t} ${-s * t}`} fill="none" stroke-width=${i * 1.4}></path>`;
		if (e.kind === "door" || e.kind === "frontdoor" || e.kind === "gardendoor") return c(-o * t / 2, t, o);
		if (e.kind === "doubledoor" || e.kind === "french") return E`${c(-t / 2, t / 2, 1)}${c(t / 2, t / 2, -1)}`;
		if (e.kind === "slidingdoor") {
			let e = s * (r / 2 + .05);
			return E`<path d=${`M${-t / 2} ${e}H${t / 2}M${o * t / 2} ${e}h${o * t * .6}m${-o * .12} -.08l${o * .12} .08l${-o * .12} .08`} fill="none" stroke-width=${i * 1.8}></path>`;
		}
		return e.kind === "glassdoor" ? E`<path d=${`M${-o * t * .4} 0h${o * t * .3}m${-o * .1} -.07l${o * .1} .07l${-o * .1} .07`} fill="none" stroke-width=${i * 1.6}></path>` : a;
	}
	drawPlan() {
		let { x: e, y: n, w: r } = this.box, i = r * this.planSize[1] / this.planSize[0], o = 1 / this.scale, s = this.floor, c = this.selected, u = w(s), f = S(s, u), p = (e) => e.map((e) => e.join(",")).join(" "), h = matchMedia("(pointer:coarse)").matches ? 15 : 9, g = c?.type === "room" ? s.rooms.find((e) => e.id === c.id) : void 0, _ = (e) => e.toLocaleString(this.language, { maximumFractionDigits: 2 }), v = (e, t, n, r = 12) => E`<text class=${n} x=${e[0]} y=${e[1]} font-size=${r * o}>${t}</text>`;
		return m`<svg viewBox=${`${e} ${n} ${r} ${i}`} @pointerdown=${this.planDown} @pointermove=${this.planMove} @pointerup=${this.planUp} @pointercancel=${this.planUp} @wheel=${this.wheel} class=${this.tool ? "plan placing" : "plan"} aria-label=${this.s("Floor plan", "Plattegrond")}>
      <defs><pattern id="fine" width=".5" height=".5" patternUnits="userSpaceOnUse"><path d="M.5 0H0V.5" fill="none" class="grid" stroke-width=${o * .6}></path></pattern><pattern id="coarse" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#fine)"></rect><path d="M5 0H0V5" fill="none" class="grid" stroke-width=${o * 1.6}></path></pattern></defs>
      <rect x=${e} y=${n} width=${r} height=${i} fill="url(#coarse)"></rect>
      ${s.underlay ? E`<image href=${s.underlay.src} x=${s.underlay.x} y=${s.underlay.y} width=${s.underlay.width} height=${s.underlay.width / s.underlay.ratio} opacity=".55" preserveAspectRatio="none"></image>` : a}
      ${[...s.rooms].sort((e, t) => Number(!!t.outdoor) - Number(!!e.outdoor)).map((e) => E`<polygon class=${`room ${e.outdoor ? "outdoor" : ""} ${c?.id === e.id ? "chosen" : ""}`} data-type="room" data-id=${e.id} points=${p(e.points)} fill=${te[e.floor].color} stroke-width=${o * 1.5}></polygon>`)}
      ${u.map((e) => E`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12} stroke-linecap="square"></line>`)}
      ${[...s.items].sort((e, n) => t(e, s.height) + e.h * .01 - t(n, s.height) - n.h * .01).filter((e) => e.kind !== "solar" || this.group === "roof" || c?.id === e.id).map((e) => {
			let { w: n, d: r } = e, i = t(e, s.height) > 1.4 || [
				"pergola",
				"parasol",
				"solar"
			].includes(e.kind), l = o * 1.4, u = T[e.kind], d = e.kind === "cornersofa" ? Math.min(.95, r * .55) : e.kind === "loungeset" ? .75 : e.kind === "cornerdesk" ? .7 : e.kind === "cornercabinet" ? .6 : e.kind === "cornerstairs" ? .9 : 0, f = (/* @__PURE__ */ "pouf.roundcoffee.sidetable.roundrug.oval.roundtable.barstool.watertank.robotvacuum.spiral.roundcolumn.plant.palm.vase.christmastree.tree.conifer.shrub.parasol.firepit.hottub.pond.trampoline.rainbarrel.smoke.vent.accesspoint.ceilingfan.fan.purifier.smartspeaker.dogbed.laundrybasket.freebath".split(".")).includes(e.kind);
			return E`<g data-type="item" data-id=${e.id} class=${`item ${i ? "high" : ""} ${u?.over ? "over" : ""} ${c?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})${e.flip ? " scale(-1 1)" : ""}`}>${Math.min(n, r) < 24 * o ? E`<rect class="touch" x=${-Math.max(n / 2, 12 * o)} y=${-Math.max(r / 2, 12 * o)} width=${Math.max(n, 24 * o)} height=${Math.max(r, 24 * o)}></rect>` : a}${u?.over ? E`<rect class="edge" x=${-n / 2} y=${-r / 2} width=${n} height=${r} stroke-width=${22 * o}></rect>` : a}${e.kind === "device" ? E`<circle r=".2" stroke-width=${l} fill="#4f7fb5"></circle>` : d ? E`<path class="shape" d=${`M${-n / 2} ${-r / 2}H${n / 2}V${-r / 2 + d}H${-n / 2 + d}V${r / 2}H${-n / 2}Z`} fill=${e.color} stroke-width=${l}></path>` : f ? E`<ellipse class="shape" rx=${n / 2} ry=${r / 2} fill=${e.color} stroke-width=${l}></ellipse>` : E`<rect x=${-n / 2} y=${-r / 2} width=${n} height=${r} rx=${Math.min(.05, r / 3)} fill=${e.color} stroke-width=${l}></rect>${u?.wall && r > .2 ? E`<line x1=${-n / 2 + .06} x2=${n / 2 - .06} y1=${-r / 2 + .07} y2=${-r / 2 + .07} stroke-width=${o * 2}></line>` : a}`}</g>`;
		})}
      ${f.map(({ opening: e, run: t, from: n, to: r, x: i, y: s }) => {
			let l = r - n, u = Math.atan2(t.dir[1], t.dir[0]) * 180 / Math.PI, f = Math.sign(-t.dir[1] * t.out[0] + t.dir[0] * t.out[1]) || 1, p = t.exterior ? .24 : .12;
			return E`<g data-type="opening" data-id=${e.id} class=${`opening ${c?.id === e.id ? "chosen" : ""}`} transform=${`translate(${i} ${s}) rotate(${u})`}><rect class="touch" x=${-l / 2} y=${-Math.max(.2, 14 * o)} width=${l} height=${Math.max(.4, 28 * o)}></rect><rect class=${e.kind} x=${-l / 2} y=${-p / 2 - .01} width=${l} height=${p + .02} stroke-width=${o * 1.2}></rect>${this.doorLines(e, l, f, p, o)}${M(e).map((e) => {
				if (!e) return a;
				let t = f * (d[e.kind].outside ? .2 : -.2);
				return E`<line class="cover" x1=${-l / 2} x2=${l / 2} y1=${t} y2=${t} stroke-width=${o * 3}></line>`;
			})}</g>`;
		})}
      ${s.lamps.map((e) => E`<g data-type="lamp" data-id=${e.id} class=${`lamp ${c?.id === e.id || x(e).some((e) => this.groupOpen?.entities.includes(e)) ? "chosen" : ""} ${x(e).length ? "" : "loose"}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><circle class="touch" r=${Math.max(.2, 15 * o)}></circle>${b(e.kind) ? E`<rect x=${-e.length / 2} y="-.05" width=${e.length} height=".1" rx=".05" stroke-width=${o * 1.5}></rect>` : E`<circle r=${Math.max(.1, 6 * o)} stroke-width=${o * 1.8}></circle>`}${ht(e) && b(e.kind) ? E`<line x1="0" x2="0" y1="0" y2=".35" stroke-width=${o * 2}></line>` : a}${e.kind === "wall" || e.kind === "updown" || ht(e) && !b(e.kind) ? E`<line x1="0" x2=".35" y1="0" y2="0" stroke-width=${o * 2}></line>` : a}</g>`)}
      ${c?.type === "roof" || this.group === "roof" ? s.roofs.map((e) => E`<g data-type="roof" data-id=${e.id} class=${`roof ${c?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><rect x=${-e.w / 2} y=${-e.d / 2} width=${e.w} height=${e.d} stroke-width=${o * 2}></rect>${e.kind === "gable" || e.kind === "hip" ? E`<line x1=${-e.w / 2} x2=${e.w / 2} y1="0" y2="0" stroke-width=${o * 2}></line>` : a}</g>`) : a}
      ${s.rooms.map((e) => {
			let [t, n] = l(e.points);
			return E`${v([t, n], Pe(e, this.registry), "name", 13)}${v([t, n + 15 * o], `${_(Math.abs(se(e.points)))} m²`, "size", 11)}`;
		})}
      ${g ? E`${g.points.map((e, t) => {
			let n = g.points[(t + 1) % g.points.length], r = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2], i = Math.hypot(n[0] - e[0], n[1] - e[1]), a = Math.sign(se(g.points)) || 1, s = [(n[1] - e[1]) / i * a, -(n[0] - e[0]) / i * a];
			return E`${v([r[0] + s[0] * 24 * o, r[1] + s[1] * 24 * o + 4 * o], `${_(i)} m`, "size", 12)}<rect class="handle" data-handle=${`edge:${t}`} x=${r[0] - h * o} y=${r[1] - h * o * .55} width=${h * 2 * o} height=${h * 1.1 * o} rx=${4 * o} stroke-width=${o * 2} transform=${`rotate(${Math.atan2(n[1] - e[1], n[0] - e[0]) * 180 / Math.PI} ${r[0]} ${r[1]})`} @dblclick=${() => this.corner(g, t, !0)}></rect>`;
		})}${g.points.map((e, t) => E`<circle class="handle" data-handle=${`corner:${t}`} cx=${e[0]} cy=${e[1]} r=${h * .8 * o} stroke-width=${o * 2} @dblclick=${() => this.corner(g, t, !1)}></circle>`)}` : a}
      ${this.drawing?.length ? this.tool?.type === "shape" || this.tool?.type === "measure" ? E`<polyline class="draw" points=${p([...this.drawing, ...this.pointer && !(this.tool.type === "measure" && this.drawing.length > 1) ? [this.pointer] : []])} stroke-width=${o * 2.5}></polyline>${this.drawing.map((e) => E`<circle class="handle" cx=${e[0]} cy=${e[1]} r=${5 * o} stroke-width=${o * 2}></circle>`)}` : this.drawing[1] ? E`<rect class="draw" x=${Math.min(this.drawing[0][0], this.drawing[1][0])} y=${Math.min(this.drawing[0][1], this.drawing[1][1])} width=${Math.abs(this.drawing[0][0] - this.drawing[1][0])} height=${Math.abs(this.drawing[0][1] - this.drawing[1][1])} stroke-width=${o * 2.5}></rect>${v([(this.drawing[0][0] + this.drawing[1][0]) / 2, (this.drawing[0][1] + this.drawing[1][1]) / 2], `${_(Math.abs(this.drawing[0][0] - this.drawing[1][0]))} × ${_(Math.abs(this.drawing[0][1] - this.drawing[1][1]))} m`, "name", 14)}` : a : a}
    </svg>`;
	}
	number(e, t, n, { step: r = .1, min: i = .05, max: a = 100, unit: o = "m" } = {}) {
		return m`<label class="field"><span>${e}</span><span class="unit"><input type="number" step=${r} min=${i} max=${a} .value=${String(Math.round(t * 100) / 100)} @change=${(e) => {
			let t = Number(e.target.value);
			Number.isFinite(t) && this.edit(() => n(Math.min(Math.max(t, i), a)));
		}}><i>${o}</i></span></label>`;
	}
	text(e, t, n, r = 80) {
		return m`<label class="field"><span>${e}</span><input maxlength=${r} .value=${t} @change=${(e) => this.edit(() => n(e.target.value.trim()))}></label>`;
	}
	choose(e, t, n, r, i = !1) {
		return m`<label class=${i ? "field wide" : "field"}><span>${e}</span><select @change=${(e) => this.edit(() => r(e.target.value))}>${n.map(([e, n]) => m`<option value=${e} ?selected=${e === t}>${n}</option>`)}</select></label>`;
	}
	color(e, t, n) {
		return m`<label class="field"><span>${e}</span><input type="color" .value=${t} @change=${(e) => this.edit(() => n(e.target.value))}></label>`;
	}
	check(e, t, n) {
		return m`<label class="tick"><input type="checkbox" .checked=${t} @change=${(e) => this.edit(() => n(e.target.checked))}><span>${e}</span></label>`;
	}
	aiming(e) {
		if (!h(e.kind)) return a;
		let t = g[e.kind], n = e.kind === "updown" ? this.s("Up and down", "Omhoog en omlaag") : e.kind === "wall" ? this.s("Normal", "Gewoon") : t.beam >= 330 ? this.s("All around", "Rondom") : "", r = e.tilt ?? (n ? void 0 : 0), i = (n) => {
			n === void 0 ? (delete e.tilt, e.beam = t.beam) : (e.tilt = n, e.beam >= 330 && (e.beam = 120));
		}, o = (e, t, n) => m`<button class=${r === n ? "active" : ""} aria-pressed=${r === n} @click=${() => this.edit(() => i(n))}><ha-icon icon=${t}></ha-icon>${e}</button>`;
		return m`<div class="field wide"><span>${this.s("Shines", "Straalt")}</span><div class="row" role="group" aria-label=${this.s("Shines", "Straalt")}>${n ? o(n, e.kind === "updown" ? "mdi:arrow-up-down" : "mdi:lightbulb-on-outline") : a}${o(this.s("Down", "Omlaag"), "mdi:arrow-down", 0)}${o(this.s("Sideways", "Opzij"), "mdi:arrow-right", 90)}${o(this.s("Up", "Omhoog"), "mdi:arrow-up", 180)}</div></div>
      ${r === void 0 ? a : this.number(this.s("Tilt", "Kanteling"), r, (e) => i(e), {
			step: 15,
			min: 0,
			max: 180,
			unit: "°"
		})}
      ${ht(e) ? m`<div class="field"><span>${this.s("Turn", "Draaien")}</span><div class="row"><button @click=${() => this.edit(() => e.angle = (e.angle + (b(e.kind) ? 180 : 45)) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>${b(e.kind) ? this.s("Other side", "Andere kant") : "45°"}</button></div></div>` : a}`;
	}
	findLinks() {
		this.selected = void 0, this.tool = void 0, this.linking = {
			list: Ue(this.house, this.states, this.registry),
			off: /* @__PURE__ */ new Set()
		};
	}
	describe(e) {
		let t = this.house.floors.find((t) => t.id === e.floor), n = (e, n) => {
			let r = N(t, [e, n]);
			return r ? Pe(r, this.registry) : t.name;
		}, r = (e) => e ? this.nl ? e.nl : e.en : "";
		if (e.type === "room") {
			let n = t.rooms.find((t) => t.id === e.id);
			return [
				"mdi:floor-plan",
				this.s(`Room ${n.name}`, `Kamer ${n.name}`),
				this.s(`area ${this.registry?.areas?.[e.area]?.name || e.area}`, `ruimte ${this.registry?.areas?.[e.area]?.name || e.area}`)
			];
		}
		if (e.type === "sensor") {
			let n = t.rooms.find((t) => t.id === e.id);
			return [
				"mdi:thermometer",
				this.s(`Temperature in ${this.areaName(n)}`, `Temperatuur in ${this.areaName(n)}`),
				v(this.states, e.entity)
			];
		}
		if (e.type === "item") {
			let i = t.items.find((t) => t.id === e.id);
			return [
				T[i.kind]?.icon || "mdi:devices",
				this.s(`${r(T[i.kind])} in ${n(i.x, i.y)}`, `${r(T[i.kind])} in ${n(i.x, i.y)}`),
				v(this.states, e.entity)
			];
		}
		if (e.type === "lamp") {
			let i = t.lamps.filter((t) => e.ids.includes(t.id)), a = i[0];
			return [
				g[a.kind].icon,
				`${i.length > 1 ? `${i.length}× ` : ""}${r(g[a.kind])} ${this.s("in", "in")} ${n(a.x, a.y)}`,
				v(this.states, e.entity)
			];
		}
		let i = S(t).find((t) => t.opening.id === e.id), a = M(i.opening)[e.index];
		return [
			d[a.kind].icon,
			`${r(d[a.kind])} ${this.s("in", "in")} ${n(i.x - i.run.out[0] * .3, i.y - i.run.out[1] * .3)}`,
			v(this.states, e.entity)
		];
	}
	suggestion(e) {
		let t = Ue(this.house, this.states, this.registry).find((t) => t.type === "item" && t.id === e);
		return !t || t.type !== "item" ? a : m`<div class="field wide"><span>${this.s("Suggestion", "Voorstel")}</span><button class="suggest" @click=${() => this.edit(() => We(this.house, t))}><ha-icon icon="mdi:auto-fix"></ha-icon><span>${v(this.states, t.entity)}</span></button></div>`;
	}
	areaName(e) {
		return Pe(e, this.registry);
	}
	linkFields(e) {
		let t = e.list.filter((t) => !e.off.has(Ge(t))), n = () => this.linking = void 0;
		return e.list.length ? m`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Untick what is not right. Nothing is saved until you press Save.", "Haal het vinkje weg bij wat niet klopt. Er wordt pas iets bewaard als je op Opslaan drukt.")}</p>
      <div class="links wide">${e.list.map((t) => {
			let [n, r, i] = this.describe(t), a = Ge(t), o = !e.off.has(a);
			return m`<label class="link"><input type="checkbox" .checked=${o} @change=${(t) => {
				let n = new Set(e.off);
				t.target.checked ? n.delete(a) : n.add(a), this.linking = {
					...e,
					off: n
				};
			}}><ha-icon icon=${n}></ha-icon><span><b>${r}</b><small>${i}</small></span></label>`;
		})}</div>
      <div class="row wide"><button class="primary" ?disabled=${!t.length} @click=${() => {
			this.edit(() => {
				for (let e of t) We(this.house, e);
			}), this.notice = this.s(`${t.length} linked. Check them in the house and press Save.`, `${t.length} gekoppeld. Kijk ze na in het huis en druk op Opslaan.`), n();
		}}><ha-icon icon="mdi:link-variant"></ha-icon>${this.s(`Link ${t.length}`, `${t.length} koppelen`)}</button><button @click=${n}>${this.s("Cancel", "Annuleren")}</button></div>` : m`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Nothing found that is clear enough. Link rooms to an area of Home Assistant first: then lamps, machines and shutters in them are found by their area. Names help too, such as \"Washing machine\" or \"Kitchen spots\".", "Niets gevonden dat duidelijk genoeg is. Koppel eerst kamers aan een ruimte van Home Assistant: dan worden lampen, machines en rolluiken erin gevonden via hun ruimte. Namen helpen ook, zoals \"Wasmachine\" of \"Keuken spots\".")}</p><button class="wide" @click=${n}>OK</button>`;
	}
	entity(e, t, n, r, i) {
		let o = this.picker?.key === e, s = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), c = o ? Object.values(this.states).filter((e) => e && (!r.length || r.includes(e.entity_id.split(".")[0]))).map((e) => ({
			id: e.entity_id,
			name: v(this.states, e.entity_id)
		})).filter((e) => s.every((t) => `${e.name} ${e.id}`.toLowerCase().includes(t))).sort((e, t) => e.name.localeCompare(t.name, this.language)) : [];
		return m`<div class="field wide"><span>${t}</span>${o ? m`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}>
        <div class="found">${n ? m`<button @click=${() => {
			this.picker = void 0, this.edit(() => i(""));
		}}><ha-icon icon="mdi:link-off"></ha-icon>${this.s("No device", "Geen apparaat")}</button>` : a}${c.slice(0, 40).map((e) => m`<button class=${e.id === n ? "active" : ""} @click=${() => {
			this.picker = void 0, this.edit(() => i(e.id));
		}}><span><b>${e.name}</b><small>${e.id}</small></span></button>`)}${c.length ? a : m`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div>` : m`<button class=${n ? "pickbtn active" : "pickbtn"} @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon=${n ? "mdi:link-variant" : "mdi:link-variant-plus"}></ha-icon><span>${n ? this.states[n] ? v(this.states, n) : `${n} (${this.s("not found", "niet gevonden")})` : this.s("Choose a device", "Apparaat kiezen")}</span></button>`}</div>`;
	}
	several(e, t, n, r, i, o = []) {
		let s = this.picker?.key === e, c = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), l = [
			"light",
			"switch",
			"input_boolean",
			...r ? ["group"] : []
		], u = r ? (this.house.groups || []).map(Ne) : [], d = new Set(De(this.states).map((e) => e.entity_id)), f = (e) => e.startsWith("group:") ? this.s("Own group", "Eigen groep") : d.has(e) ? this.s("Group in Home Assistant", "Groep in Home Assistant") : e, p = (e) => Oe(e, this.house, this.states)?.name || e, h = (e) => e.startsWith("group:") ? 0 : o.includes(e) ? 1 : d.has(e) ? 2 : e.startsWith("light.") ? 3 : 4, g = s ? [...u, ...Object.keys(this.states).filter((e) => l.includes(e.split(".")[0]) && (!e.startsWith("group.") || d.has(e)))].filter((e) => !n.includes(e)).map((e) => ({
			ref: e,
			name: p(e)
		})).filter((e) => c.every((t) => `${e.name} ${f(e.ref)} ${e.ref}`.toLowerCase().includes(t))).sort((e, t) => h(e.ref) - h(t.ref) || e.name.localeCompare(t.name, this.language)) : [];
		return m`<div class="field wide"><span>${t}</span>${n.length ? m`<ul class="chips">${n.map((e) => m`<li><ha-icon icon=${e.startsWith("group:") || d.has(e) ? "mdi:lightbulb-group-outline" : "mdi:lightbulb-outline"}></ha-icon><span>${p(e)}${e.startsWith("group:") || this.states[e] ? a : ` (${this.s("not found", "niet gevonden")})`}</span><button class="round" aria-label=${this.s(`Remove ${p(e)}`, `${p(e)} weghalen`)} @click=${() => this.edit(() => i(n.filter((t) => t !== e)))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : m`<p class="muted">${this.s("Nothing chosen yet.", "Nog niets gekozen.")}</p>`}
      ${s ? m`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}><div class="found">${g.slice(0, 60).map(({ ref: e, name: t }) => m`<button @click=${() => this.edit(() => i([...n, e]))}><span><b>${t}</b><small>${f(e)}</small></span></button>`)}${g.length ? a : m`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div><button @click=${() => this.picker = void 0}>${this.s("Finished choosing", "Klaar met kiezen")}</button>` : m`<button class="pickbtn" @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon="mdi:plus"></ha-icon><span>${r ? this.s("Add a lamp or group", "Lamp of groep toevoegen") : this.s("Add a lamp", "Lamp toevoegen")}</span></button>`}</div>`;
	}
	groupFields(e) {
		return m`<h3>${this.s("Group of lamps", "Lampgroep")}</h3><label class="field wide"><span>${this.s("Name", "Naam")}</span><input maxlength="80" .value=${e.name} @change=${(t) => {
			let n = t.target.value.trim();
			n && this.edit(() => e.name = n);
		}}></label>
      ${this.several(`group/${e.id}`, this.s("Lamps in this group", "Lampen in deze groep"), e.entities, !1, (t) => e.entities = t)}<p class="muted wide">${this.s("Or tap the lamps on the plan or in 3D. Tap again to take one out.", "Of tik de lampen aan op de plattegrond of in 3D. Nog eens tikken haalt ze eruit.")}</p>
      <div class="row"><button class="danger" @click=${() => this.dropGroup(e)}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete group", "Groep verwijderen")}</button></div>`;
	}
	roomLights(e) {
		let t = Ae(e, this.floor, this.house, this.states, this.registry), n = t.map((e) => Oe(e, this.house, this.states)?.name || e);
		return m`<h3>${this.s("Tap on this room", "Tik op deze kamer")}</h3>${this.check(this.s("Choose which lamps you see", "Zelf kiezen welke lampen je ziet"), !!e.lights, (n) => {
			n ? e.lights = t : delete e.lights;
		})}
      ${e.lights ? this.several(`lights/${e.id}`, this.s("Lamps and groups", "Lampen en groepen"), e.lights, !0, (t) => e.lights = t, t) : m`<p class="muted wide">${n.length ? this.s(`Automatic: ${n.join(", ")}.`, `Automatisch: ${n.join(", ")}.`) : this.s("Automatic: the lamps in this room. There are none yet with a device.", "Automatisch: de lampen in deze kamer. Er is er nog geen gekoppeld.")}</p>`}`;
	}
	tryIt(e, t, n) {
		return m`<label class="field wide"><span>${e}</span><input type="range" min="0" max="100" .value=${String(Math.round((this.tryout.get(t) ?? n) * 100))} @input=${(e) => {
			this.tryout.set(t, Number(e.target.value) / 100), this.light();
		}}></label>`;
	}
	properties() {
		let e = this.selected, n = this.floor, r = (e) => this.nl ? e.nl : e.en, i = (e) => Object.entries(e).map(([e, t]) => [e, r(t)]);
		if (this.linking) return this.linkFields(this.linking);
		let s = this.groupOpen;
		if (s) return this.groupFields(s);
		let c = e && this.thing(e.type, e.id);
		if (!e || !c) return this.floorFields();
		let l = m`<div class="row">${e.type !== "room" && e.type !== "roof" ? m`<button @click=${() => this.duplicate()}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button>` : a}<button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
		if (e.type === "room") {
			let e = c, t = e.points.length === 4 && [0, 1].every((t) => Math.abs(Math.abs(e.points[t][0] - e.points[t + 1][0]) * Math.abs(e.points[t][1] - e.points[t + 1][1])) < 1e-6), r = e.points.map((e) => e[0]), o = e.points.map((e) => e[1]), s = Math.min(...r), u = Math.max(...r), d = Math.min(...o), f = Math.max(...o), p = (t, n) => e.points.findIndex((r, i) => r[t] === n && e.points[(i + 1) % 4][t] === n), h = Object.values(this.registry?.areas || {}).filter((e) => !!e).sort((e, t) => e.name.localeCompare(t.name, this.language));
			return m`<h3>${e.outdoor ? this.s("Outdoor area", "Buitenruimte") : this.s("Room", "Kamer")}</h3>${h.length || e.area ? m`<label class="field wide"><span>${this.s("Area in Home Assistant", "Ruimte in Home Assistant")}</span><select @change=${(t) => {
				let n = t.target.value;
				this.edit(() => {
					n ? (e.area = n, e.name = (this.registry?.areas?.[n]?.name || e.name).slice(0, 80)) : delete e.area;
				});
			}}><option value="" ?selected=${!e.area}>${this.s("Not linked, own name", "Niet gekoppeld, eigen naam")}</option>${h.map((t) => m`<option value=${t.area_id} ?selected=${t.area_id === e.area}>${t.name}</option>`)}${e.area && !this.registry?.areas?.[e.area] ? m`<option value=${e.area} selected>${e.name} (${this.s("not found", "niet gevonden")})</option>` : a}</select></label>` : a}
        ${e.area ? a : m`<div class="wide">${this.text(this.s("Name", "Naam"), e.name, (t) => e.name = t || e.name)}</div>`}${this.check(this.s("Hide the name in the house", "Naam verbergen in het huis"), !!e.hidden, (t) => {
				t ? e.hidden = !0 : delete e.hidden;
			})}
        ${t ? m`${this.number(this.s("Width", "Breedte"), u - s, (t) => ae(n, e, p(0, u), t - (u - s), 0), { min: .5 })}${this.number(this.s("Depth", "Diepte"), f - d, (t) => ae(n, e, p(1, f), 0, t - (f - d)), { min: .5 })}` : a}
        ${this.choose(this.s("Floor", "Vloer"), e.floor, i(te), (t) => e.floor = t)}${e.outdoor ? a : this.color(this.s("Walls", "Muren"), e.wall, (t) => e.wall = t)}
        ${this.entity("sensor", this.s("Temperature", "Temperatuur"), e.sensor, ["sensor", "climate"], (t) => e.sensor = t)}
        ${this.roomLights(e)}
        <p class="muted wide">${this.s("Drag a side or a corner. Double-click a side to add a corner, and a corner to remove it.", "Sleep aan een zijde of hoek. Dubbelklik op een zijde voor een extra hoek, en op een hoek om die weg te halen.")}</p>${l}`;
		}
		if (e.type === "opening") {
			let e = c, t = re(e.kind), s = u(e.kind) || e.kind === "french" || e.kind === "gardendoor" || e.kind === "glassdoor", f = s && e.kind !== "slidingdoor" && e.kind !== "glassdoor", p = e.kind === "doubledoor" || e.kind === "french", h = (t, n, r) => m`<button class=${e[r] ? "active" : ""} aria-pressed=${!!e[r]} @click=${() => {
				this.tryout.set(`${e.id}/open`, 1), this.edit(() => e[r] = !e[r]);
			}}><ha-icon icon=${t}></ha-icon>${n}</button>`, g = (t) => {
				let n = _(e, t), i = n && e[n], o = +(n === "cover2"), s = Object.entries(d).filter(([, e]) => !!e.outside === t).map(([e, t]) => [e, r(t)]);
				return m`${this.choose(t ? this.s("Outside: shutter or awning", "Buiten: rolluik of zonwering") : this.s("Inside: curtain or blind", "Binnen: gordijn of jaloezie"), i?.kind || "", [["", this.s("None", "Geen")], ...s], (n) => ce(e, t, n), !0)}
          ${i ? m`${this.entity(n, r(d[i.kind]), i.entity, ["cover"], (e) => i.entity = e)}${this.check(this.s("Open and closed are swapped", "Open en dicht zijn omgedraaid"), !!i.invert, (e) => i.invert = e)}${this.tryIt(this.s("Try out: open to closed", "Uitproberen: open naar dicht"), `${e.id}/${o}`, 0)}` : a}`;
			};
			return m`<h3>${r(O[e.kind])}</h3>${this.choose(this.s("Kind", "Soort"), e.kind, i(O), (t) => e.kind = t, !0)}${this.number(this.s("Width", "Breedte"), e.width, (t) => e.width = t, {
				min: .3,
				max: 12
			})}${this.number(this.s("Height", "Hoogte"), e.height, (t) => e.height = Math.min(t, n.height - e.sill), {
				min: .3,
				max: 8
			})}${this.number(this.s("Above the floor", "Boven de vloer"), e.sill, (t) => e.sill = Math.min(t, n.height - .3), {
				min: 0,
				max: 6
			})}
        ${s ? m`<div class="field wide"><span>${this.s("Mirror", "Spiegelen")}</span><div class="row mirrors">${p ? a : h("mdi:flip-horizontal", f ? this.s("Hinges left/right", "Scharnier links/rechts") : this.s("Slides left/right", "Schuift links/rechts"), "flip")}${e.kind === "glassdoor" ? a : h("mdi:flip-vertical", f ? this.s("Opens in/out", "Opent naar binnen/buiten") : this.s("Other side of the wall", "Andere kant van de muur"), "swing")}</div></div>` : a}
        ${o(e.kind) ? this.check(this.s("Small panes", "Ruitjes"), !!e.bars, (t) => e.bars = t) : a}
        ${e.kind === "garage" || s ? this.tryIt(this.s("Try out: closed to open", "Uitproberen: dicht naar open"), `${e.id}/open`, +!!e.open) : a}
        ${e.kind === "gap" ? a : this.entity("contact", e.kind === "garage" ? this.s("Garage door", "Garagedeur") : this.s("Open/closed sensor", "Open/dicht-sensor"), e.entity, e.kind === "garage" ? ["cover"] : ["binary_sensor", "cover"], (t) => e.entity = t)}
        ${s && !e.entity ? this.check(this.s("Usually open", "Staat meestal open"), !!e.open, (t) => {
				this.tryout.delete(`${e.id}/open`), e.open = t;
			}) : a}
        ${t ? m`${g(!0)}${g(!1)}` : a}${l}`;
		}
		if (e.type === "lamp") {
			let e = c, t = e.z < 0;
			return m`<h3>${r(g[e.kind])}</h3>${this.entity("lamp", e.kind === "column" ? this.s("Whole lamp or group (optional)", "Hele lamp of groep (mag leeg)") : this.s("Lamp in Home Assistant", "Lamp in Home Assistant"), e.entity, [
				"light",
				"switch",
				"input_boolean"
			], (t) => e.entity = t)}
        ${x(e).length ? m`<div class="field wide"><span>${this.s("In groups", "In groepen")}</span><div class="row">${(this.house.groups || []).map((t) => {
				let n = x(e).every((e) => t.entities.includes(e));
				return m`<button class=${n ? "active" : ""} aria-pressed=${n} @click=${() => this.edit(() => {
					let r = x(e);
					t.entities = n ? t.entities.filter((e) => !r.includes(e)) : [.../* @__PURE__ */ new Set([...t.entities, ...r])];
				})}>${t.name}</button>`;
			})}<button @click=${() => this.openGroup(this.newGroup(x(e)).id)}><ha-icon icon="mdi:plus"></ha-icon>${this.s("New group", "Nieuwe groep")}</button></div></div>` : a}
        ${this.choose(this.s("Kind", "Soort"), e.kind, i(g), (t) => {
				let { z: n, beam: r, lumen: i, length: a, tilt: o } = g[t];
				Object.assign(e, {
					kind: t,
					z: n,
					beam: r,
					lumen: i,
					length: a
				}), o === void 0 ? delete e.tilt : e.tilt = o, t === "column" ? e.parts = [
					,
					,
					,
					,
					,
					,
				].fill("") : delete e.parts;
			})}
        ${e.kind === "column" ? m`${this.number(this.s("Number of bulbs", "Aantal lampen"), e.parts?.length || 1, (t) => e.parts = Array.from({ length: Math.round(t) }, (t, n) => e.parts?.[n] || ""), {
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
        ${this.aiming(e)}${e.beam < 330 && (e.kind !== "wall" || e.tilt !== void 0) ? this.number(this.s("Beam", "Stralingshoek"), e.beam, (t) => e.beam = t, {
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
        ${this.number(t ? this.s("Below the ceiling", "Onder het plafond") : this.s("Height", "Hoogte"), Math.abs(e.z), (n) => e.z = t ? -Math.max(n, .01) : n, {
				step: .05,
				min: .01,
				max: 8
			})}
        ${b(e.kind) ? this.number(this.s("Length", "Lengte"), e.length, (t) => e.length = t, {
				min: .2,
				max: 30
			}) : a}${b(e.kind) || e.kind === "wall" || e.kind === "updown" || ht(e) ? this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			}) : a}${l}`;
		}
		if (e.type === "item") {
			let e = c, i = T[e.kind];
			return m`<h3>${i ? r(i) : e.kind}</h3>${e.kind === "device" ? m`${this.text(this.s("Name", "Naam"), e.name || "", (t) => e.name = t)}${this.text(this.s("Icon", "Icoon"), e.icon || "", (t) => {
				!t || /^[a-z0-9]+:[a-z0-9-]+$/.test(t) ? e.icon = t : this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan.");
			})}` : a}
        ${i?.device ? this.entity("item", this.s("Device", "Apparaat"), e.entity, Array.isArray(i.device) ? i.device : [], (t) => e.entity = t) : a}${i?.device && !e.entity ? this.suggestion(e.id) : a}
        ${le.includes(e.kind) ? m`<p class="muted wide">${this.s("Choose the status of WashData or of the machine's own integration, or its smart plug. The drum turns while it runs.", "Kies de status van WashData of van de eigen integratie van de machine, of de slimme stekker. De trommel draait zolang hij loopt.")}</p>` : a}
        ${e.kind.includes("airco") ? m`<div class="field wide"><span>${this.s("Try out", "Uitproberen")}</span><div class="seg" role="group" aria-label=${this.s("Try out", "Uitproberen")}>${[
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
			].map(([t, n, r]) => {
				let i = (this.tryout.get(`${e.id}/air`) ?? 2) === t;
				return m`<button class=${i ? "active" : ""} aria-pressed=${i} @click=${() => {
					this.tryout.set(`${e.id}/air`, t), this.light(), this.requestUpdate();
				}}><ha-icon icon=${n}></ha-icon>${r}</button>`;
			})}</div></div>` : a}
        ${e.kind === "device" ? a : m`${this.number(this.s("Width", "Breedte"), e.w, (t) => e.w = t, {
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
			})}${this.number(this.s("Above the floor", "Boven de vloer"), t(e, n.height), (t) => e.z = t, {
				step: .05,
				min: 0,
				max: 10
			})}
        ${e.kind === "device" ? a : m`${this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			})}${this.color(this.s("Color", "Kleur"), e.color, (t) => e.color = t)}`}
        <div class="row"><button @click=${() => this.edit(() => e.angle = (e.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button>${e.kind === "device" ? a : m`<button class=${e.flip ? "active" : ""} aria-pressed=${!!e.flip} @click=${() => this.edit(() => e.flip = !e.flip)}><ha-icon icon="mdi:flip-horizontal"></ha-icon>${this.s("Mirror", "Spiegelen")}</button>`}</div>${l}`;
		}
		let f = c;
		return m`<h3>${this.s("Roof", "Dak")}</h3>${this.choose(this.s("Kind", "Soort"), f.kind, [
			["gable", this.s("Gable roof", "Zadeldak")],
			["hip", this.s("Hip roof", "Schilddak")],
			["shed", this.s("Sloping roof", "Lessenaarsdak")],
			["flat", this.s("Flat roof", "Plat dak")]
		], (e) => f.kind = e)}
      ${this.number(this.s("Along the ridge", "Langs de nok"), f.w, (e) => f.w = e, { min: .5 })}${this.number(this.s("Across", "Dwars"), f.d, (e) => f.d = e, { min: .5 })}${f.kind === "flat" ? a : this.number(this.s("Slope", "Helling"), f.pitch, (e) => f.pitch = e, {
			step: 1,
			min: 5,
			max: 70,
			unit: "°"
		})}${this.color(this.s("Color", "Kleur"), f.color, (e) => f.color = e)}${this.check(this.s("Chimney", "Schoorsteen"), !!f.chimney, (e) => f.chimney = e)}
      <div class="row"><button @click=${() => this.edit(() => f.angle = (f.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button></div>${l}`;
	}
	floorFields() {
		let e = this.floor, t = this.house, n = e.underlay;
		return m`<h3>${this.s("Link with Home Assistant", "Koppelen met Home Assistant")}</h3><p class="muted wide">${this.s("Find the areas of the rooms and the devices of lamps, machines and shutters by their names and areas. You see everything first.", "Zoek de ruimtes van de kamers en de apparaten van lampen, machines en rolluiken op naam en ruimte. Je ziet alles eerst.")}</p><button class="primary wide" @click=${() => this.findLinks()}><ha-icon icon="mdi:auto-fix"></ha-icon>${this.s("Link automatically", "Automatisch koppelen")}</button>
      <h3>${this.s("Floor", "Verdieping")}</h3>${this.text(this.s("Name", "Naam"), e.name, (t) => e.name = t || e.name)}${this.number(this.s("Height of the ceiling", "Hoogte van het plafond"), e.height, (t) => e.height = t, {
			step: .05,
			min: 1.5,
			max: 8
		})}
      <div class="field wide"><span>${this.s("Drawing to trace", "Tekening om over te trekken")}</span><div class="row"><label class="filebtn"><ha-icon icon="mdi:image-plus-outline"></ha-icon>${n ? this.s("Other picture", "Andere foto") : this.s("Choose a picture", "Foto kiezen")}<input type="file" accept="image/*" @change=${this.picture}></label>${n ? m`<button @click=${() => this.edit(() => delete e.underlay)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : a}</div></div>
      ${n ? m`${this.number(this.s("Width of the picture", "Breedte van de foto"), n.width, (e) => n.width = e, {
			min: 1,
			max: 300
		})}<button class="wide" @click=${() => {
			this.tool = { type: "measure" }, this.drawing = [];
		}}><ha-icon icon="mdi:tape-measure"></ha-icon>${this.s("Set to scale with a known length", "Op schaal zetten met een bekende maat")}</button>` : a}
      <h3>${this.s("Names of rooms", "Namen van kamers")}</h3>${this.check(this.s("Show the names in the house", "Namen tonen in het huis"), t.names !== !1, (e) => {
			e ? delete t.names : t.names = !1;
		})}
      <h3>${this.s("Outside of the house", "Buitenkant van het huis")}</h3>${this.choose(this.s("Walls", "Gevel"), t.outside.wall, [
			["brick", this.s("Brick", "Baksteen")],
			["plaster", this.s("Plaster", "Stucwerk")],
			["boards", this.s("Boards", "Hout")]
		], (e) => {
			t.outside.wall = e;
		})}${this.color(this.s("Color of the walls", "Kleur van de gevel"), t.outside.color, (e) => t.outside.color = e)}${this.color(this.s("Window frames", "Kozijnen"), t.outside.frame, (e) => t.outside.frame = e)}${this.color(this.s("Outer doors", "Buitendeuren"), t.outside.door, (e) => t.outside.door = e)}
      ${this.number(this.s("Direction of the top of the plan", "Richting van de bovenkant van de plattegrond"), t.north, (e) => t.north = e, {
			step: 5,
			min: 0,
			max: 359,
			unit: "°"
		})}<p class="muted wide">${this.s("0 is north, 90 east, 180 south. This is how the sun gets into the right rooms.", "0 is noord, 90 oost, 180 zuid. Zo schijnt de zon in de goede kamers.")}</p>
      ${t.floors.length > 1 ? m`<button class="danger wide" @click=${() => {
			confirm(this.s(`Delete ${e.name} with everything on it?`, `${e.name} verwijderen, met alles erop?`)) && this.edit(() => {
				t.floors = t.floors.filter((t) => t !== e), this.openFloor(t.floors[0].id), this.scene?.setHouse(t);
			});
		}}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete this floor", "Deze verdieping verwijderen")}</button>` : a}${this.fileSection()}`;
	}
	fileSection() {
		return m`<h3>${this.s("House file", "Huisbestand")}</h3><div class="row wide"><label class="filebtn"><ha-icon icon="mdi:file-import-outline"></ha-icon>${this.s("Import", "Importeren")}<input type="file" accept=".json,application/json" @change=${this.importHouse}></label><button ?disabled=${ie(this.house)} @click=${() => this.download(new Blob([et(this.house)], { type: "application/json" }), "family-home.json")}><ha-icon icon="mdi:file-export-outline"></ha-icon>${this.s("Export", "Exporteren")}</button><button ?disabled=${this.busy || ie(this.house)} @click=${() => this.download3d()}><ha-icon icon="mdi:cube-send"></ha-icon>${this.s("Download 3D", "3D downloaden")}</button></div>`;
	}
	async download3d() {
		this.busy = !0;
		try {
			let { houseGlb: e } = await import("./family-home-export-3d-DzbM45Pu.js");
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
			i.x = C(t[0] - (t[0] - i.x) * a, .001), i.y = C(t[1] - (t[1] - i.y) * a, .001), i.width = Math.min(Math.max(i.width * a, .1), 500);
		}), this.tool = void 0, this.drawing = void 0;
	}
	openFloor(e) {
		this.floorId = e, this.selected = void 0, this.drawing = void 0, this.scene?.setFloor(e), this.light(), this.fit();
	}
	addFloor() {
		this.edit(() => {
			let e = this.floor, t = r(this.s(`Floor ${this.house.floors.length}`, `Verdieping ${this.house.floors.length}`));
			if (confirm(this.s(`Start with the outline of ${e.name}?`, `Beginnen met de omtrek van ${e.name}?`))) {
				let [n, r, i, a] = f({ rooms: e.rooms.filter((e) => !e.outdoor) });
				t.rooms.push({
					id: D(),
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
		confirm(this.s("Go back to the saved house? Your changes are lost.", "Terug naar het opgeslagen huis? Je wijzigingen gaan verloren.")) && (Z = void 0, this.undo = [], this.redo = [], this.house = this.saved ? Q(this.saved) : ne(this.s("Ground floor", "Begane grond")), this.base = this.revision, this.floorId = this.house.floors[0].id, this.selected = void 0, this.conflict = !1, this.scene?.setHouse(this.house), this.light(), this.fit(), this.dirty = !1);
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
		let e = (e) => JSON.stringify(e) === JSON.stringify(this.tool), t = window.innerWidth <= 900, n = (t, n, r, i) => m`<button class=${e(t) ? "tool active" : "tool"} aria-pressed=${e(t)} title=${r} @click=${() => this.take(t)}>${i ? m`<img src=${i} alt="" draggable="false">` : m`<ha-icon icon=${n}></ha-icon>`}<span>${r}</span></button>`, r = (e) => n(e.tool, e.icon, this.nl ? e.nl : e.en, e.tool.type === "item" ? Qe(e.tool.kind) : void 0), i = m`<label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder=${this.s("Search everything", "Zoek in alles")} aria-label=${this.s("Search everything", "Zoek in alles")} .value=${this.search} @input=${(e) => this.search = e.target.value}></label>`;
		if (this.search.trim()) {
			let e = Je(this.search).slice(0, 40);
			return m`${i}<div class="tools">${e.map(r)}</div>${e.length ? a : m`<p class="muted">${this.s("Nothing found. Try another word, or use Block or Device button.", "Niets gevonden. Probeer een ander woord, of gebruik Blok of Apparaatknop.")}</p>`}`;
		}
		let o = [
			[
				"rooms",
				"mdi:floor-plan",
				this.s("Rooms", "Kamers")
			],
			...qe.map(({ id: e, icon: t, en: n, nl: r }) => [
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
		o.splice(o.findIndex(([e]) => e === "lamps") + 1, 0, [
			"groups",
			"mdi:lightbulb-group-outline",
			this.s("Groups of lamps", "Lampgroepen")
		]);
		let s = () => m`<div class="tools">${this.group === "rooms" ? m`${n({ type: "room" }, "mdi:vector-square", this.s("Rectangular room", "Rechte kamer"))}${n({ type: "shape" }, "mdi:vector-polygon", this.s("Room with more corners", "Kamer met meer hoeken"))}${n({ type: "outdoor" }, "mdi:pine-tree", this.s("Garden or terrace", "Tuin of terras"))}` : this.group === "groups" ? this.groupList() : this.group === "roof" ? m`<button class="tool" ?disabled=${!this.floor.rooms.length} @click=${() => this.edit(() => {
			let e = fe(this.floor);
			this.floor.roofs.push(e), this.selected = {
				type: "roof",
				id: e.id
			}, this.view === "cut" && (this.view = "outside", this.scene?.setView("outside"));
		})}><ha-icon icon="mdi:home-roof"></ha-icon><span>${this.s("Roof on this floor", "Dak op deze verdieping")}</span></button>${this.floor.roofs.map((e, t) => m`<button class=${this.selected?.id === e.id ? "tool active" : "tool"} @click=${() => this.select({
			type: "roof",
			id: e.id
		})}><ha-icon icon="mdi:pencil"></ha-icon><span>${this.s("Roof", "Dak")} ${t + 1}</span></button>`)}${n({
			type: "item",
			kind: "solar"
		}, T.solar.icon, this.nl ? T.solar.nl : T.solar.en, Qe("solar"))}${["glassroof", "glassveranda"].map((e) => n({
			type: "item",
			kind: e
		}, T[e].icon, this.nl ? T[e].nl : T[e].en, Qe(e)))}` : qe.find(({ id: e }) => e === this.group)?.entries.map(r)}</div>`;
		return m`${i}<div class="groups" role="tablist">${o.map(([e, n, r]) => m`<button role="tab" aria-selected=${this.group === e} class=${this.group === e ? "active" : ""} @click=${() => {
			this.group = e, this.tool = void 0, this.drawing = void 0, e !== "roof" && this.selected?.type === "roof" && this.select();
		}}><ha-icon icon=${n}></ha-icon><span>${r}</span></button>${!t && this.group === e ? s() : a}`)}</div>${t ? s() : a}`;
	}
	groupList() {
		let e = De(this.states), t = this.groupOpen;
		return m`<button class="tool" @click=${() => this.openGroup(this.newGroup().id)}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("New group", "Nieuwe groep")}</span></button>
      ${(this.house.groups || []).map((e) => m`<button class=${t === e ? "tool active" : "tool"} aria-pressed=${t === e} @click=${() => {
			t === e ? this.tool = void 0 : this.openGroup(e.id);
		}}><ha-icon icon="mdi:lightbulb-group"></ha-icon><span>${e.name}</span><small class="muted">${e.entities.length}</small></button>`)}
      <div class="homegroups"><b>${this.s("From Home Assistant", "Uit Home Assistant")}</b>${e.length ? m`<ul>${e.map((e) => {
			let t = Se(e);
			return m`<li title=${t.map((e) => v(this.states, e)).join(", ")}><ha-icon icon="mdi:home-assistant"></ha-icon><span>${v(this.states, e.entity_id)}</span>${t.length ? m`<small class="muted">${t.length}</small>` : a}</li>`;
		})}</ul><p class="muted">${this.s("You can choose these with a lamp and with a room.", "Deze kun je kiezen bij een lamp en bij een kamer.")}</p>` : m`<p class="muted">${this.s("Home Assistant has no groups of lamps.", "Home Assistant heeft geen lampgroepen.")}</p>`}</div>`;
	}
	hint() {
		let e = this.tool;
		return e ? e.type === "group" ? this.notice || this.s("Tap the lamps that belong to this group.", "Tik de lampen aan die bij deze groep horen.") : e.type === "room" || e.type === "outdoor" ? this.s("Drag from corner to corner on the floor plan.", "Sleep op de plattegrond van hoek naar hoek.") : e.type === "shape" ? this.s("Tap every corner; end at the first one.", "Tik elke hoek aan; eindig bij de eerste.") : e.type === "measure" ? this.drawing?.length === 2 ? this.s("How long is this in real life?", "Hoe lang is dit in het echt?") : this.s("Tap both ends of something you know the length of.", "Tik de twee uiteinden aan van iets waarvan je de maat weet.") : this.notice || (e.type === "cover" ? this.s("Tap a window or a glass door. Tap again for another one.", "Tik op een raam of glazen deur. Tik nog eens voor de volgende.") : e.type === "opening" ? this.s("Tap a wall. Tap again for another one.", "Tik op een muur. Tik nog eens voor de volgende.") : this.s("Tap where it goes, on the plan or in 3D.", "Tik waar het moet komen, op de plattegrond of in 3D.")) : this.notice;
	}
	render() {
		let e = ie(this.house), t = this.hint(), n = [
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
		return m`<div class="top"><div class="seg floors" role="group" aria-label=${this.s("Floor", "Verdieping")}>${this.house.floors.map((e) => m`<button class=${e.id === this.floor.id ? "active" : ""} @click=${() => this.openFloor(e.id)}>${e.name}</button>`)}<button class="round" title=${this.s("Add a floor", "Verdieping toevoegen")} aria-label=${this.s("Add a floor", "Verdieping toevoegen")} ?disabled=${this.house.floors.length > 7} @click=${() => this.addFloor()}><ha-icon icon="mdi:plus"></ha-icon></button></div>
        <div class="seg" role="group" aria-label=${this.s("Show", "Tonen")}>${n.map(([e, t, n]) => m`<button class=${this.mode === e ? "active" : ""} aria-pressed=${this.mode === e} title=${n} @click=${() => this.mode = e}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        <div class="end"><button class="round" title=${this.s("Undo", "Ongedaan maken")} aria-label=${this.s("Undo", "Ongedaan maken")} ?disabled=${!this.undo.length} @click=${() => this.back(this.undo, this.redo)}><ha-icon icon="mdi:undo"></ha-icon></button><button class="round" title=${this.s("Redo", "Opnieuw")} aria-label=${this.s("Redo", "Opnieuw")} ?disabled=${!this.redo.length} @click=${() => this.back(this.redo, this.undo)}><ha-icon icon="mdi:redo"></ha-icon></button>${this.dirty ? m`<button class="round" title=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} aria-label=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} @click=${() => this.discard()}><ha-icon icon="mdi:restore"></ha-icon></button>` : a}<button class="primary" ?disabled=${!this.dirty || this.busy || e} @click=${() => this.store()}><ha-icon icon="mdi:content-save-outline"></ha-icon>${this.s("Save", "Opslaan")}</button></div></div>
      ${this.conflict ? m`<div class="card notice" role="alert"><span>${this.s("The house was changed on another device in the meantime.", "Het huis is intussen op een ander apparaat aangepast.")}</span><button @click=${() => this.store(!0)}>${this.s("Keep mine", "Die van mij bewaren")}</button><button @click=${() => this.discard()}>${this.s("Take over the other one", "De andere overnemen")}</button></div>` : a}
      <div class="work" data-mode=${this.mode}>
        <div class="left card">${this.palette()}</div>
        <div class="views"><div class="pane planpane">${this.drawPlan()}<div class="corner"><button class="round" aria-label=${this.s("Zoom in", "Inzoomen")} @click=${() => this.zoom(.8, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:plus"></ha-icon></button><button class="round" aria-label=${this.s("Zoom out", "Uitzoomen")} @click=${() => this.zoom(1.25, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:minus"></ha-icon></button><button class="round" aria-label=${this.s("Everything in view", "Alles in beeld")} @click=${() => this.fit()}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div>
            ${e && !this.tool ? m`<div class="empty card"><h3>${this.s("Build your house", "Bouw je huis")}</h3><p class="muted">${this.s("Draw the rooms one by one; the walls come by themselves. Do you have a drawing or photo of the floor plan? Put it underneath and trace it.", "Teken de kamers een voor een; de muren komen vanzelf. Heb je een tekening of foto van de plattegrond? Leg die eronder en trek hem over.")}</p><div class="row"><button class="primary" @click=${() => {
			this.group = "rooms", this.take({ type: "room" });
		}}>${this.s("Draw the first room", "Eerste kamer tekenen")}</button><button @click=${() => {
			this.edit(() => {
				this.house = c(this.nl), this.floorId = this.house.floors[0].id;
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
		].map(([e, t, n]) => m`<button class=${`round ${this.view === e ? "active" : ""}`} title=${n} aria-label=${n} @click=${() => {
			this.view = e, this.scene?.setView(e), this.light(), this.mark();
		}}><ha-icon icon=${t}></ha-icon></button>`)}</div><div class="seg"><button class="round" title=${this.s("Day or evening", "Dag of avond")} aria-label=${this.s("Day or evening", "Dag of avond")} @click=${() => {
			this.night = !this.night, this.light();
		}}><ha-icon icon=${this.night ? "mdi:weather-night" : "mdi:weather-sunny"}></ha-icon></button><button class=${`round ${this.lampsOn ? "active" : ""}`} title=${this.s("Lamps on or off", "Lampen aan of uit")} aria-label=${this.s("Lamps on or off", "Lampen aan of uit")} @click=${() => {
			this.lampsOn = !this.lampsOn, this.light();
		}}><ha-icon icon="mdi:lightbulb-outline"></ha-icon></button></div></div></div>
          ${t ? m`<div class="hint" role="status"><span>${t}</span>${this.tool?.type === "measure" && this.drawing?.length === 2 ? m`<form class="row" @submit=${(e) => this.setScale(e)}><input id="real" type="number" step="0.01" min="0.1" aria-label=${this.s("Length in meters", "Lengte in meters")} placeholder="m"><button class="primary">${this.s("Set", "Instellen")}</button></form>` : a}${this.tool?.type === "shape" && (this.drawing?.length || 0) > 2 ? m`<button @click=${() => this.close()}>${this.s("Close shape", "Vorm sluiten")}</button>` : a}<button @click=${() => {
			this.tool = void 0, this.drawing = void 0, this.notice = "";
		}}>${this.tool ? this.s("Done", "Klaar") : "OK"}</button></div>` : a}</div>
        <div class="right card">${this.properties()}</div>
      </div>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [de, n`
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
    .links { display:grid; gap:4px; } .link { display:flex; align-items:center; gap:10px; min-height:48px; padding:6px 8px; border-radius:12px; background:var(--row); font-size:13px; } .link ha-icon { flex:none; color:var(--orange); } .link span { display:grid; min-width:0; } .link small { color:var(--muted); font-weight:500; overflow-wrap:anywhere; }
    .tick { grid-column:1/-1; display:flex; align-items:center; gap:10px; min-height:36px; font-size:13px; font-weight:600; } .row { display:flex; flex-wrap:wrap; gap:8px; }
    .pickbtn,.suggest { justify-content:flex-start; text-align:left; font-size:13px; padding:7px 11px; } .pickbtn span,.suggest span { overflow-wrap:anywhere; } .suggest { border-style:dashed; } .found { display:grid; gap:4px; max-height:260px; overflow-y:auto; } .found button { justify-content:flex-start; text-align:left; min-height:42px; padding:6px 10px; } .found small { display:block; color:var(--muted); font-weight:500; overflow-wrap:anywhere; }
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
k([i({ attribute: !1 })], $.prototype, "saved", void 0), k([i({ type: Number })], $.prototype, "revision", void 0), k([i({ attribute: !1 })], $.prototype, "states", void 0), k([i({ attribute: !1 })], $.prototype, "registry", void 0), k([i()], $.prototype, "language", void 0), k([i({ attribute: !1 })], $.prototype, "save", void 0), k([y()], $.prototype, "house", void 0), k([y()], $.prototype, "floorId", void 0), k([y()], $.prototype, "tool", void 0), k([y()], $.prototype, "selected", void 0), k([y()], $.prototype, "group", void 0), k([y()], $.prototype, "search", void 0), k([y()], $.prototype, "mode", void 0), k([y()], $.prototype, "view", void 0), k([y()], $.prototype, "night", void 0), k([y()], $.prototype, "lampsOn", void 0), k([y()], $.prototype, "box", void 0), k([y()], $.prototype, "planSize", void 0), k([y()], $.prototype, "drawing", void 0), k([y()], $.prototype, "pointer", void 0), k([y()], $.prototype, "picker", void 0), k([y()], $.prototype, "notice", void 0), k([y()], $.prototype, "linking", void 0), k([y()], $.prototype, "conflict", void 0), k([y()], $.prototype, "busy", void 0), k([y()], $.prototype, "dirty", void 0), k([Me(".solid")], $.prototype, "solid", void 0), k([Me("svg.plan")], $.prototype, "plan", void 0), $ = k([pe("family-home-builder")], $);
export { $ as FamilyHomeBuilder };
