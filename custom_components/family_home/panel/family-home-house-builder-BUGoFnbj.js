import { A as e, C as t, D as n, E as r, I as i, J as a, M as o, N as s, O as c, P as l, R as u, Y as d, _ as f, a as p, b as m, c as h, et as g, f as _, g as v, h as ee, i as te, j as y, l as ne, lt as re, n as ie, o as ae, ot as oe, s as se, t as ce, u as le, v as ue, x as de, y as fe } from "./family-home-button-layer-KPwiSreK.js";
import { $ as pe, A as me, B as he, Bt as b, C as ge, Ct as x, Ft as _e, G as ve, I as ye, It as be, J as S, K as xe, Lt as C, Nt as w, Pt as T, Q as Se, St as Ce, T as E, U as we, V as Te, Vt as Ee, X as De, Y as Oe, Z as ke, at as Ae, bt as je, ct as D, dt as Me, et as Ne, ft as Pe, gt as Fe, ht as Ie, it as Le, k as Re, lt as O, mt as k, n as ze, nt as Be, ot as Ve, pt as A, q as He, r as j, st as M, tt as Ue, ut as We, vt as Ge, xt as N, yt as P, z as Ke, zt as F } from "./family-home-pad-styles-sOemA2wv.js";
// src/link.ts
var qe = (e) => e.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, ""), Je = (e) => e.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((e) => e.length > 1), Ye = {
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
}, Xe = {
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
}, Ze = (e) => {
	let t = x[e];
	return new Set(Je(`${t ? `${t.en} ${t.nl} ${t.find || ""}` : ""} ${Ye[e] || ""}`).filter((e) => e.length > 2));
}, Qe = (e, t) => {
	let n = Je(e), r = qe(e);
	return n.some((e) => t.has(e)) || [...t].some((e) => e.length > 4 && r.includes(e));
};
function $e(e, t = {}) {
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
function et(e, t, n = {}) {
	let r = [], i = $e(t, n), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
	for (let r of e.floors) {
		for (let e of r.rooms) {
			e.area && o.add(e.area), e.sensor && a.add(e.sensor);
			for (let t of e.air || []) a.add(t);
		}
		for (let e of [...r.items, ...r.openings]) e.entity && a.add(e.entity);
		for (let e of r.lamps) for (let t of D(e)) a.add(t);
		for (let e of r.openings) for (let t of De(e)) t?.entity && a.add(t.entity);
		for (let e of r.items) if (e.entity && Re.includes(e.kind)) for (let r of ye(t, n, e.entity).ids) a.add(r);
	}
	let s = (e) => !a.has(e), c = (e) => (a.add(e), e), l = Object.values(n.areas || {}).filter((e) => !!e), u = /* @__PURE__ */ new Map();
	for (let t of e.floors) for (let e of t.rooms) {
		if (e.area) {
			u.set(e.id, e.area);
			continue;
		}
		let n = qe(e.name), i = l.filter((e) => !o.has(e.area_id) && (qe(e.name) === n || qe(e.area_id) === n));
		n.length > 2 && i.length === 1 && (o.add(i[0].area_id), u.set(e.id, i[0].area_id), r.push({
			type: "room",
			floor: t.id,
			id: e.id,
			area: i[0].area_id
		}));
	}
	let d = (e, t, n) => {
		let r = m(e, [t, n]);
		return r && u.get(r.id);
	};
	for (let o of e.floors) {
		for (let e of o.rooms) {
			let n = u.get(e.id);
			if (!n || e.sensor || e.outdoor) continue;
			let a = i.all.filter((e) => s(e) && e.startsWith("sensor.") && t[e].attributes.device_class === "temperature" && i.areaOf(e) === n && !/cpu|battery|batterij|device|chip|water|outdoor|buiten|fridge|koelkast|freezer|vriezer|oven/i.test(`${e} ${E(t, e)} ${i.deviceName(e)}`));
			a.length === 1 && r.push({
				type: "sensor",
				floor: o.id,
				id: e.id,
				entity: c(a[0])
			});
		}
		for (let e of o.rooms) {
			let n = u.get(e.id);
			if (!n || e.air?.length || e.outdoor) continue;
			let a = /* @__PURE__ */ new Map();
			for (let e of i.all) {
				let r = me(t[e]);
				r && s(e) && i.areaOf(e) === n && !/outdoor|buiten|fridge|koelkast|freezer|vriezer|weather|weer/i.test(`${e} ${E(t, e)} ${i.deviceName(e)}`) && a.set(r, [...a.get(r) || [], e]);
			}
			let l = [...a.values()].filter((e) => e.length === 1).map((e) => e[0]);
			l.some((e) => me(t[e]) !== "humidity") && r.push({
				type: "air",
				floor: o.id,
				id: e.id,
				entities: l.map(c)
			});
		}
		let e = o.items.filter((e) => !e.entity && x[e.kind]?.device && e.kind !== "device");
		for (let l of e) {
			let u = x[l.kind], f = Array.isArray(u.device) ? u.device : void 0, p = Ze(l.kind), m = d(o, l.x, l.y), h = Re.includes(l.kind), g = (e) => Qe(`${E(t, e)} ${i.deviceName(e)} ${e.split(".")[1]}`, p), _ = i.all.filter((e) => s(e) && (!f || f.includes(e.split(".")[0])) && (!h || [
				"sensor",
				"binary_sensor",
				"switch"
			].includes(e.split(".")[0])));
			h && (_ = [...new Set(_.filter(g).map((e) => ye(t, n, e).status || e))].filter(s));
			let v = ((t) => {
				let n = t.filter(g);
				if (n.length === 1) return n[0];
				let r = e.filter((e) => e.kind === l.kind && d(o, e.x, e.y) === m);
				return !h && f && !n.length && t.length === 1 && r.length === 1 && m ? t[0] : void 0;
			})(_.filter((e) => m && i.areaOf(e) === m)) ?? (_.filter(g).length === 1 && !_.filter(g).some((e) => i.areaOf(e) && m && i.areaOf(e) !== m) ? _.filter(g)[0] : void 0);
			if (v && (r.push({
				type: "item",
				floor: o.id,
				id: l.id,
				entity: c(v)
			}), h)) for (let e of ye(t, n, v).ids) a.add(e);
		}
		let l = (e) => i.all.filter((n) => s(n) && n.startsWith("light.") && i.areaOf(n) === e && !t[n].attributes.entity_id?.length), f = /* @__PURE__ */ new Map();
		for (let e of o.lamps) {
			if (D(e).length) continue;
			let t = m(o, [e.x, e.y]);
			t && u.get(t.id) && f.set(t.id, [...f.get(t.id) || [], e]);
		}
		for (let [e, n] of f) {
			let i = u.get(e), a = [...n];
			for (let e of l(i)) {
				let n = `${E(t, e)} ${e.split(".")[1]}`, i = [...new Set(a.map((e) => e.kind))].filter((e) => Xe[e] && Qe(n, new Set(Je(Xe[e]))));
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
		for (let e of Fe(o)) {
			let t = e.opening;
			if (!Ue(t.kind)) continue;
			let n = m(o, [e.x - e.run.out[0] * .3, e.y - e.run.out[1] * .3]);
			n && u.get(n.id) && De(t).forEach((e, r) => {
				e && !e.entity && p.set(n.id, [...p.get(n.id) || [], {
					id: t.id,
					index: r
				}]);
			});
		}
		for (let [e, n] of p) {
			let a = i.all.filter((n) => s(n) && n.startsWith("cover.") && i.areaOf(n) === u.get(e) && !/garage|poort|gate/i.test(`${n} ${E(t, n)}`));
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
function tt(e, t) {
	let n = e.floors.find((e) => e.id === t.floor);
	if (n) {
		if (t.type === "room") {
			let e = n.rooms.find((e) => e.id === t.id);
			e && (e.area = t.area);
		} else if (t.type === "sensor") {
			let e = n.rooms.find((e) => e.id === t.id);
			e && (e.sensor = t.entity);
		} else if (t.type === "air") {
			let e = n.rooms.find((e) => e.id === t.id);
			e && (e.air = [...t.entities]);
		} else if (t.type === "item") {
			let e = n.items.find((e) => e.id === t.id);
			e && (e.entity = t.entity);
		} else if (t.type === "lamp") for (let e of n.lamps) t.ids.includes(e.id) && (e.entity = t.entity);
		else {
			let e = n.openings.find((e) => e.id === t.id), r = e && De(e)[t.index];
			r && (r.entity = t.entity);
		}
	}
}
var nt = (e) => `${e.type}/${e.floor}/${"ids" in e ? e.ids.join(",") : e.id}/${"index" in e ? e.index : ""}`, I = (e) => e.split(" ").map((e) => ({
	tool: {
		type: "item",
		kind: e
	},
	...rt(x[e])
})), rt = ({ en: e, nl: t, icon: n, find: r }) => ({
	en: e,
	nl: t,
	icon: n,
	find: r
}), it = [
	{
		id: "openings",
		en: "Doors & windows",
		nl: "Deuren & ramen",
		icon: "mdi:door",
		entries: Object.entries(k).map(([e, t]) => ({
			tool: {
				type: "opening",
				kind: e
			},
			...rt(t)
		}))
	},
	{
		id: "covers",
		en: "Shutters & shading",
		nl: "Rolluiken & zonwering",
		icon: "mdi:window-shutter",
		entries: Object.entries(S).map(([e, t]) => ({
			tool: {
				type: "cover",
				kind: e
			},
			...rt(t)
		}))
	},
	{
		id: "lamps",
		en: "Lamps",
		nl: "Lampen",
		icon: "mdi:lightbulb-outline",
		entries: Object.entries(O).map(([e, t]) => ({
			tool: {
				type: "lamp",
				kind: e
			},
			...rt(t)
		}))
	},
	{
		id: "climate",
		en: "Climate & ventilation",
		nl: "Airco & verwarming",
		icon: "mdi:air-conditioner",
		entries: I("airco aircofloor mobileairco outdoorunit radiator columnradiator towelrail thermostat heater boiler watertank woodstove fireplace fan ceilingfan ventunit vent purifier")
	},
	{
		id: "smart",
		en: "Smart home & power",
		nl: "Slim huis & elektra",
		icon: "mdi:home-automation",
		entries: I("camera doorbell motion smoke alarm thermostat lightswitch socket tablet smartspeaker speaker accesspoint rack robotvacuum meterbox solar inverter battery charger")
	},
	{
		id: "living",
		en: "Living room",
		nl: "Woonkamer",
		icon: "mdi:sofa-outline",
		entries: I("sofa cornersofa armchair pouf coffee roundcoffee sidetable tv tvunit sideboard bookcase cabinet fireplace woodstove piano speaker aquarium rug roundrug")
	},
	{
		id: "kitchen",
		en: "Kitchen & dining",
		nl: "Keuken & eethoek",
		icon: "mdi:silverware-fork-knife",
		entries: I("table roundtable oval chair bench barstool highchair kitchen basecabinet cornercabinet island upper tallunit stove hood fridge sidebyside dishwasher microwave coffeemaker")
	},
	{
		id: "bedroom",
		en: "Bedroom",
		nl: "Slaapkamer",
		icon: "mdi:bed-outline",
		entries: I("bed singlebed bunkbed crib nightstand wardrobe cabinet dresser vanity changing")
	},
	{
		id: "bathroom",
		en: "Bathroom & laundry",
		nl: "Badkamer & was",
		icon: "mdi:shower",
		entries: I("toilet walltoilet fountain sink doublesink bathmirror bath freebath shower walkin towelrail washer dryer laundrybasket")
	},
	{
		id: "office",
		en: "Office",
		nl: "Werkkamer",
		icon: "mdi:desk",
		entries: I("desk cornerdesk officechair monitor computer printer filecabinet bookcase whiteboard")
	},
	{
		id: "decoration",
		en: "Decoration",
		nl: "Decoratie",
		icon: "mdi:flower-outline",
		entries: I("picture mirror clock shelf plant palm vase candles rug roundrug coatrack shoecabinet christmastree")
	},
	{
		id: "building",
		en: "Stairs & building parts",
		nl: "Trappen & bouwdelen",
		icon: "mdi:stairs",
		entries: I("stairs cornerstairs spiral ladder railing glassrailing column roundcolumn beam lowwall glasswall ductbox block")
	},
	{
		id: "hobby",
		en: "Children, sport & pets",
		nl: "Kind, sport & dier",
		icon: "mdi:teddy-bear",
		entries: I("crib changing bunkbed highchair toybox treadmill exercisebike weights billiard dogbed cattree")
	},
	{
		id: "garden",
		en: "Garden",
		nl: "Tuin",
		icon: "mdi:tree-outline",
		entries: I("tree conifer shrub hedge flowerbed planter gardenset loungeset gardenbench lounger parasol pergola glassroof glassveranda bbq firepit pool hottub pond trampoline swing sandbox shed greenhouse fence lowfence gate mower rainbarrel bins")
	},
	{
		id: "garage",
		en: "Garage & storage",
		nl: "Garage & berging",
		icon: "mdi:garage-variant",
		entries: I("car van charger bicycle motorbike workbench rackshelves freezer washer dryer boiler bins")
	}
];
function at(e) {
	let t = e.toLowerCase().split(/\s+/).filter(Boolean), n = /* @__PURE__ */ new Set();
	return t.length ? it.flatMap((e) => e.entries.map((t) => ({
		entry: t,
		text: `${t.en} ${t.nl} ${t.find || ""} ${e.en} ${e.nl}`.toLowerCase().replace(/\u00ad/g, ""),
		name: `${t.en} ${t.nl} ${t.find || ""}`.toLowerCase().replace(/\u00ad/g, "")
	}))).filter(({ text: e }) => t.every((t) => e.includes(t))).sort((e, n) => Number(!t.every((t) => e.name.includes(t))) - Number(!t.every((e) => n.name.includes(e)))).map(({ entry: e }) => e).filter(({ tool: e }) => {
		let t = `${e.type}/${e.kind}`;
		return !n.has(t) && !!n.add(t);
	}) : [];
}
// src/thumbs.ts
var ot = 112, st = /* @__PURE__ */ new Map(), L;
function ct() {
	if (!L) {
		let e = new y({
			alpha: !0,
			antialias: !0,
			preserveDrawingBuffer: !0
		}), t = new oe(), n = new u(16777215, 2.3);
		e.setSize(ot, ot, !1), n.position.set(-1.5, 3, 2.4), t.add(n, new o(16777215, 1.5)), L = {
			renderer: e,
			scene: t,
			camera: new g(24, 1, .01, 100)
		};
	}
	return L;
}
function lt(e) {
	if (st.has(e)) return st.get(e) || void 0;
	let t = x[e], o = "";
	if (t && e !== "device") try {
		let { renderer: u, scene: f, camera: p } = ct(), m = new r(1), h = [];
		if (c(m, {
			id: "",
			kind: e,
			x: 0,
			y: 0,
			w: t.w,
			d: t.d,
			h: t.h,
			color: t.color,
			angle: 0
		}, 0, 0, 0), (e === "tv" || e === "tablet") && m.at(0, 0, 0, 0, () => m.box(0, t.d / 2 + .004, .02, t.w - .04, .004, t.h - .04, {
			color: "#6fa3c4",
			room: 0
		}, .001)), e === "fan" || e === "ceilingfan") for (let n = 0; n < 5; n++) {
			let r = n / 5 * Math.PI * 2, i = Math.cos(r), a = Math.sin(r), o = t.w / 2, s = e === "fan" ? t.h - o : .06, c = .07, l = {
				color: e === "fan" ? "#b9c4cb" : t.color,
				room: 0
			};
			e === "fan" ? m.quad([
				-a * .05,
				.02,
				s + i * .05
			], [
				a * .05,
				.02,
				s - i * .05
			], [
				i * o - a * c,
				.02,
				s + a * o + i * c
			], [
				i * o + a * c,
				.02,
				s + a * o - i * c
			], [
				0,
				1,
				0
			], l, 1) : m.at(0, 0, 0, n * 72, () => m.box(o / 2 + .05, 0, s, o - .1, .14, .014, l));
		}
		for (let [e, t] of m.parts) {
			let r = new l(), o = (e) => new Float32Array(e.map((t, n) => e[n % 3 == 0 ? n : n % 3 == 1 ? n + 1 : n - 1]));
			r.setAttribute("position", new s(o(t.position), 3)), r.setAttribute("normal", new s(o(t.normal), 3)), r.setAttribute("uv", new s(new Float32Array(t.uv), 2)), r.setAttribute("color", new s(new Float32Array(t.color), 3)), r.setIndex(t.index);
			let c = e === "glass", u = new a(r, new d({
				vertexColors: !0,
				map: n(e),
				side: 2,
				emissive: new i(e === "leaves" ? 1713172 : 1052688),
				transparent: c,
				opacity: c ? .35 : 1
			}));
			f.add(u), h.push(u);
		}
		let g = [
			1e9,
			1e9,
			1e9
		], _ = [
			-1e9,
			-1e9,
			-1e9
		];
		for (let e of m.parts.values()) e.position.forEach((e, t) => {
			g[t % 3] = Math.min(g[t % 3], e), _[t % 3] = Math.max(_[t % 3], e);
		});
		let [v, ee, te] = g.map((e, t) => (e + _[t]) / 2), y = Math.hypot(...g.map((e, t) => _[t] - e)) / 2 / Math.sin(12 * Math.PI / 180) * 1, ne = t.top ? -.3 : .42;
		p.position.set(v + y * .5, te + y * ne, ee + y * .78), p.lookAt(v, te, ee), p.near = y / 50, p.far = y * 3, p.updateProjectionMatrix(), u.render(f, p), o = u.domElement.toDataURL("image/png");
		for (let e of h) e.removeFromParent(), e.geometry.dispose(), e.material.dispose();
	} catch {}
	return st.set(e, o), o || void 0;
}
function ut() {
	L?.renderer.dispose(), L?.renderer.forceContextLoss(), L = void 0;
}
// src/house-file.ts
var dt = (e) => JSON.stringify(e, null, 1), R = (e, t) => {
	throw Error(`${e || "file"}: ${t}`);
}, z = (e, t) => (n, r) => typeof n == "number" && Number.isFinite(n) && n >= e && n <= t ? n : R(r, `expected a number from ${e} to ${t}`), B = (e) => (t, n) => typeof t == "string" && t.length <= e ? t : R(n, `expected a text of at most ${e} characters`), V = (e, t, n = 1e3) => (r, i) => typeof r == "string" && r.length <= n && e.test(r) ? r : R(i, `expected ${t}`), H = (...e) => (t, n) => e.includes(t) ? t : R(n, `expected one of ${e.join(", ")}`), U = (e, t) => typeof e == "boolean" ? e : R(t, "expected true or false"), W = (e, t, n = 0) => (r, i) => Array.isArray(r) && r.length >= n && r.length <= t ? r.map((t, n) => e(t, `${i}[${n}]`)) : R(i, `expected a list of ${n} to ${t}`), G = (e) => ({ optional: e }), K = (e) => (t, n) => {
	if (!t || typeof t != "object" || Array.isArray(t)) return R(n, "expected an object");
	let r = {};
	for (let [i, a] of Object.entries(e)) {
		let e = t[i], o = n ? `${n}.${i}` : i;
		e === void 0 ? typeof a == "function" && R(o, "is missing") : r[i] = (typeof a == "function" ? a : a.optional)(e, o);
	}
	return r;
}, q = V(/^[A-Za-z0-9_-]{1,40}$/, "an id of letters, digits, _ or -"), J = V(/^#[0-9a-fA-F]{6}$/, "a color like #a98577"), Y = V(/^([a-z0-9_]+\.[a-z0-9_]+)?$/, "an entity like light.kitchen"), ft = V(/^([a-z0-9]+:[a-z0-9-]+)?$/, "an icon like mdi:fan", 80), X = z(-500, 500), Z = z(0, 100), pt = z(-3600, 3600), mt = W(X, 2, 2), ht = K({
	id: q,
	name: B(80),
	floor: H("wood", "tile", "carpet", "concrete", "grass", "paving", "slate", "planks"),
	wall: J,
	points: W(mt, 60, 3),
	outdoor: G(U),
	sensor: G(Y),
	air: G(W(V(/^sensor\.[a-z0-9_]+$/, "a sensor like sensor.co2"), 8)),
	area: G(B(100)),
	hidden: G(U),
	lights: G(W(V(/^(group:[A-Za-z0-9_-]{1,40}|[a-z0-9_]+\.[a-z0-9_]+)$/, "a lamp like light.kitchen or a group"), 60))
}), gt = K({
	id: q,
	name: B(80),
	entities: W(Y, 100)
}), _t = K({
	kind: H(...Object.keys(S)),
	entity: G(Y),
	invert: G(U)
}), vt = K({
	id: q,
	kind: H(...Object.keys(k)),
	x: X,
	y: X,
	width: Z,
	height: Z,
	sill: Z,
	entity: G(Y),
	open: G(U),
	flip: G(U),
	swing: G(U),
	bars: G(U),
	cover: G(_t),
	cover2: G(_t)
}), yt = K({
	id: q,
	kind: H(...Object.keys(O)),
	x: X,
	y: X,
	z: z(-10, 20),
	beam: z(5, 360),
	angle: pt,
	tilt: G(z(0, 180)),
	length: Z,
	lumen: z(0, 5e4),
	entity: G(Y),
	parts: G(W(Y, 6))
}), bt = K({
	meter: V(/^sensor\.[a-z0-9_]+$/, "a sensor like sensor.gas"),
	mode: H("rule", "entity"),
	climates: G(W(V(/^climate\.[a-z0-9_]+$/, "a thermostat like climate.living"), 20)),
	power: G(Y),
	watts: G(z(0, 1e4)),
	heating: G(Y),
	tapwater: G(Y)
}), xt = K({
	id: q,
	kind: H(...Object.keys(x)),
	x: X,
	y: X,
	w: Z,
	d: Z,
	h: Z,
	angle: pt,
	color: J,
	z: G(z(0, 20)),
	flip: G(U),
	entity: G(Y),
	name: G(B(80)),
	icon: G(ft),
	gas: G(bt)
}), St = K({
	turn: z(-360, 360),
	tilt: z(0, 90),
	zoom: z(.05, 5),
	x: z(-100, 100),
	y: z(-100, 100)
}), Ct = K({
	id: q,
	shape: H("round", "square", "push"),
	size: H("s", "m", "l"),
	color: J,
	x: z(0, 1),
	y: z(0, 1),
	entity: G(Y),
	name: G(B(80)),
	icon: G(ft),
	label: G(U),
	tap: G(H("act", "card"))
}), wt = K({
	id: q,
	kind: H("gable", "hip", "shed", "flat"),
	x: X,
	y: X,
	w: Z,
	d: Z,
	angle: pt,
	pitch: z(0, 75),
	color: J,
	chimney: G(U)
}), Tt = K({
	src: V(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "a JPEG picture inside the file", 15e5),
	x: X,
	y: X,
	width: z(.1, 500),
	ratio: z(.01, 100)
}), Et = K({
	id: q,
	name: B(80),
	height: z(1, 10),
	rooms: W(ht, 80),
	openings: W(vt, 200),
	lamps: W(yt, 200),
	items: W(xt, 400),
	roofs: G(W(wt, 20)),
	underlay: G(Tt)
}), Dt = K({
	version: H(1),
	north: z(-360, 360),
	floors: W(Et, 8, 1),
	outside: K({
		wall: H("brick", "plaster", "boards"),
		color: J,
		frame: J,
		door: J
	}),
	groups: G(W(gt, 60)),
	names: G(U),
	weather: G(V(/^(off|weather\.[a-z0-9_]+)$/, "off or a weather entity like weather.home")),
	start: G(K({
		cut: G(St),
		outside: G(St)
	})),
	buttons: G(W(Ct, 40))
});
function Ot(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return R("", "is not a house file (no valid JSON)");
	}
	let n = Dt(t, ""), r = /* @__PURE__ */ new Set();
	for (let e of n.floors) {
		e.roofs ??= [], r.has(e.id) && R("floors", `id ${e.id} is used twice`), r.add(e.id);
		let t = /* @__PURE__ */ new Set();
		for (let n of [
			...e.rooms,
			...e.openings,
			...e.lamps,
			...e.items,
			...e.roofs
		]) t.has(n.id) && R(e.name, `id ${n.id} is used twice`), t.add(n.id);
	}
	return n;
}
// src/house-builder.ts
var kt = (e) => {
	let t = Ke(e);
	return !!t && Math.hypot(t[0], t[1]) > .01;
}, Q, At = (e) => JSON.parse(JSON.stringify(e)), $ = class extends be {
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
				else if ((e.key === "Delete" || e.key === "Backspace") && (this.selected || this.button)) e.preventDefault(), this.erase();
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
		}, this.showButton = (e) => {
			let t = this.lampsOn && !!e.entity;
			return {
				on: t,
				gone: !1,
				moving: !1,
				level: t ? .7 : 0,
				icon: e.icon || _(this.states, e.entity, t)
			};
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
			if (this.tool) this.tool.type === "room" || this.tool.type === "outdoor" ? (a("draw"), this.drawing = [N(this.floor, t)]) : a("pan");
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
			this.tool && (this.pointer = this.tool.type === "shape" || this.tool.type === "room" || this.tool.type === "outdoor" ? N(this.floor, t) : t);
			let n = this.drag;
			if (!n || n.id !== e.pointerId) return;
			if (!n.moved) {
				if (Math.hypot(e.clientX - n.screen[0], e.clientY - n.screen[1]) < 6) return;
				n.moved = !0, [
					"move",
					"corner",
					"edge"
				].includes(n.type) && (n.before = At(this.house), this.remember());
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
				this.drawing = [this.drawing[0], N(this.floor, t)];
				return;
			}
			let r = this.selected;
			if (!r) return;
			this.house = At(n.before);
			let i = t[0] - n.from[0], a = t[1] - n.from[1], o = this.floor;
			if (r.type === "room") {
				let e = this.thing("room", r.id);
				if (n.type === "corner") We(o, e, n.index, N(o, [e.points[n.index][0] + i, e.points[n.index][1] + a], .1, e.id));
				else if (n.type === "edge") {
					let t = e.points[n.index], r = e.points[(n.index + 1) % e.points.length], s = Math.hypot(r[0] - t[0], r[1] - t[1]) || 1, c = [-(r[1] - t[1]) / s, (r[0] - t[0]) / s], l = i * c[0] + a * c[1], u = N(o, [t[0] + c[0] * l, t[1] + c[1] * l], .1, e.id), d = (u[0] - t[0]) * c[0] + (u[1] - t[1]) * c[1];
					Me(o, e, n.index, c[0] * d, c[1] * d);
				} else {
					let t = e.points[0], n = N(o, [t[0] + i, t[1] + a], .1, e.id);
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
				let e = N(this.floor, n), t = this.drawing || [];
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
				let e = Ot(await n.text());
				if (!Ve(this.house) && !confirm(this.s("Replace the house by the one in this file? Nothing is saved until you press Save.", "Het huis vervangen door dat uit dit bestand? Er wordt niets opgeslagen tot je op Opslaan drukt."))) return;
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
		super.connectedCallback(), Q ? ({house: this.house, undo: this.undo, redo: this.redo, revision: this.base} = Q, this.dirty = !0) : (this.house = this.saved ? At(this.saved) : Se(this.s("Ground floor", "Begane grond")), this.base = this.revision), this.floorId = this.house.floors[0].id, window.addEventListener("keydown", this.key), this.fit(), this.hasUpdated && this.start();
	}
	disconnectedCallback() {
		window.removeEventListener("keydown", this.key), this.watch.disconnect(), this.scene?.dispose(), this.scene = void 0, ut(), clearTimeout(this.settle), cancelAnimationFrame(this.queued), super.disconnectedCallback();
	}
	firstUpdated() {
		this.start();
	}
	start() {
		this.plan && this.watch.observe(this.plan.parentElement), this.solid && this.watch.observe(this.solid);
		try {
			let e = this.solid.querySelector("canvas"), t = document.createElement("canvas");
			e.replaceWith(t), window.dispatchEvent(new Event("family-home-free-3d")), this.scene = new ee(t), this.scene.showCompass = !0, this.scene.onTap = (e) => this.tapSolid(e), this.scene.onGrab = (e) => this.tool || e.id !== this.selected?.id ? !1 : (this.grabbed = void 0, this.remember(), !0), this.scene.onMove = (e, t) => {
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
				color: ge(2800)
			}),
			cover: (e, t) => this.tryout.get(`${e.id}/${t}`) ?? 0,
			open: (e) => e.kind === "gap" ? 1 : this.tryout.get(`${e.id}/open`) ?? +!!e.open,
			on: () => this.lampsOn,
			air: (e) => this.airOf(e),
			quality: () => 0,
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
		this.dirty = !0, Q = {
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
	editFlat(e) {
		this.remember(), e(), this.dirty = !0, Q = {
			house: this.house,
			revision: this.base,
			undo: this.undo,
			redo: this.redo
		}, this.requestUpdate();
	}
	edit(e) {
		this.remember(), e(), this.changed();
	}
	back(e, t) {
		let n = e.pop();
		n && (t.push(JSON.stringify(this.house)), this.house = JSON.parse(n), this.house.floors.some((e) => e.id === this.floorId) || (this.floorId = this.house.floors[0].id), this.selected && !this.thing(this.selected.type, this.selected.id) && (this.selected = void 0), this.buttonId && !this.button && (this.buttonId = void 0), this.tool?.type === "group" && !this.groupOpen && (this.tool = void 0), this.scene?.setHouse(this.house), this.changed());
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
			let e = Pe(Ce(this.floor), [n, r], t.width, 1.2);
			if (e) {
				let n = P(e.at, .05);
				t.x = P(e.run.a[0] + e.run.dir[0] * n, .001), t.y = P(e.run.a[1] + e.run.dir[1] * n, .001);
			}
			return;
		}
		let i = e === "item" && Math.min(t.w, t.d) < .3 ? .01 : .05;
		t.x = P(n, i), t.y = P(r, i);
	}
	shift(e, t) {
		let n = this.selected;
		if (n) {
			if (n.type === "room") {
				let r = this.thing("room", n.id), i = Ie(this.floor, r);
				for (let n of r.points) n[0] = P(n[0] + e, .001), n[1] = P(n[1] + t, .001);
				for (let n of [
					...i.lamps,
					...i.items,
					...i.openings
				]) n.x = P(n.x + e, .001), n.y = P(n.y + t, .001);
			} else {
				let r = this.thing(n.type, n.id);
				r.x = P(r.x + e, .001), r.y = P(r.y + t, .001);
			}
		}
	}
	erase() {
		if (this.button) {
			let e = this.buttonId;
			this.edit(() => {
				this.house.buttons = this.house.buttons.filter((t) => t.id !== e), this.house.buttons.length || delete this.house.buttons, this.buttonId = void 0;
			});
			return;
		}
		let e = this.selected;
		e && this.edit(() => {
			let t = this.list(e.type), n = t.findIndex((t) => t.id === e.id);
			n >= 0 && t.splice(n, 1), this.selected = void 0;
		});
	}
	get button() {
		return this.house.buttons?.find((e) => e.id === this.buttonId);
	}
	chooseButton(e) {
		this.select(), this.tool = void 0, this.notice = "", this.buttonId = e;
	}
	async addButton(e) {
		if ((this.house.buttons?.length || 0) >= 40) return;
		this.mode === "plan" && (this.mode = "solid", await this.updateComplete);
		let t = e.shape || "round", n = {
			id: A(),
			shape: t,
			size: "m",
			color: h[t].color,
			x: 1,
			y: 0,
			...e
		}, r = this.renderRoot.querySelector("family-home-buttons");
		Object.assign(n, r?.free(n)), this.editFlat(() => {
			this.house.buttons = [...this.house.buttons || [], n];
		}), this.chooseButton(n.id), this.notice = n.entity ? this.s("The button is there. Drag it to its place on the screen.", "De knop staat er. Sleep hem naar zijn plek op het scherm.") : this.s("Choose what it works, and drag it to its place on the screen.", "Kies wat hij bedient en sleep hem naar zijn plek op het scherm.");
	}
	offerButton(e) {
		return e && le(e) && !this.house.buttons?.some((t) => t.entity === e) ? F`<button class="wide pickbtn" @click=${() => void this.addButton({
			entity: e,
			shape: e.startsWith("cover.") ? "square" : "round"
		})}><ha-icon icon="mdi:gesture-tap-button"></ha-icon><span>${this.s("Make a button for it on the screen", "Maak hiervoor een knop op het scherm")}</span></button>` : C;
	}
	buttonList() {
		let e = (e) => this.nl ? e.nl : e.en, t = this.house.buttons || [];
		return F`${Object.keys(h).map((t) => F`<button class="tool" title=${e(h[t])} @click=${() => void this.addButton({ shape: t })}><span class="sample">${ce({
			shape: t,
			color: h[t].color
		}, {
			on: !0,
			gone: !1,
			moving: !1,
			level: .7,
			icon: h[t].icon
		})}</span><span>${e(h[t])}</span></button>`)}
      ${t.length ? F`<div class="mine"><b>${this.s("On the screen", "Op het scherm")}</b>${t.map((e) => F`<button class=${this.buttonId === e.id ? "active" : ""} aria-pressed=${this.buttonId === e.id} @click=${() => this.chooseButton(e.id)}><span class="dot" style=${`--c:${e.color}`}></span><span>${e.name || E(this.states, e.entity) || this.s("Not linked yet", "Nog niet gekoppeld")}</span></button>`)}</div>` : C}`;
	}
	buttonFields(e) {
		let t = (e) => this.nl ? e.nl : e.en, n = te(this.states, e), r = e.icon && !se.includes(e.icon) ? [e.icon, ...se] : se, i = (t) => this.edit(() => {
			t ? e.icon = t : delete e.icon;
		}), a = (e, t, n, r) => F`<button class=${e ? "active" : ""} aria-pressed=${e} @click=${() => this.edit(r)}>${n ? F`<ha-icon icon=${n}></ha-icon>` : C}${t}</button>`;
		return F`<h3>${this.s("Button", "Knop")}</h3><p class="muted wide">${this.s("Drag the button in the 3D picture to its place. It stays there when you turn the house.", "Sleep de knop in het 3D-beeld naar zijn plek. Daar blijft hij staan, ook als je het huis draait.")}</p>
      ${this.entity("button", this.s("Works", "Bedient"), e.entity, ae, (t) => {
			t ? e.entity = t : delete e.entity;
		})}
      ${e.entity ? F`<div class="field wide"><span>${this.s("A tap", "Een tik")}</span>${le(e.entity) ? F`<div class="two">${a(n, this.s("Works it at once", "Bedient direct"), "mdi:flash", () => e.tap = "act")}${a(!n, this.s("Shows the card", "Toont de kaart"), "mdi:card-text-outline", () => e.tap = "card")}</div>` : F`<p class="muted">${this.s("Shows the card: this kind of device should not change by accident.", "Toont de kaart: dit soort apparaat mag niet per ongeluk veranderen.")}</p>`}</div>
        <p class="muted wide">${e.entity.startsWith("cover.") ? this.s("A tap opens or closes it, and stops it while it moves. Hold the button for the position.", "Een tik opent of sluit, en stopt zolang hij beweegt. Houd de knop vast voor de stand.") : this.s("Hold the button for its card, for instance to dim a lamp.", "Houd de knop vast voor de kaart, bijvoorbeeld om een lamp te dimmen.")}</p>` : C}
      <div class="wide">${this.text(this.s("Name", "Naam"), e.name || "", (t) => {
			t ? e.name = t : delete e.name;
		})}</div>${this.check(this.s("Show the name below the button", "Naam onder de knop tonen"), !!e.label, (t) => {
			t ? e.label = !0 : delete e.label;
		})}
      <div class="field wide"><span>${this.s("Shape", "Vorm")}</span><div class="shapes" role="group" aria-label=${this.s("Shape", "Vorm")}>${Object.keys(h).map((n) => F`<button class=${e.shape === n ? "active" : ""} aria-pressed=${e.shape === n} title=${t(h[n])} aria-label=${t(h[n])} @click=${() => this.edit(() => e.shape = n)}><span class="sample">${ce({
			shape: n,
			color: e.color
		}, {
			on: !0,
			gone: !1,
			moving: !1,
			level: .7,
			icon: e.icon || _(this.states, e.entity, !0)
		})}</span></button>`)}</div></div>
      <div class="field wide"><span>${this.s("Color when it is on", "Kleur als hij aan is")}</span><div class="swatches" role="group" aria-label=${this.s("Color when it is on", "Kleur als hij aan is")}>${p.map((t) => F`<button class=${e.color === t ? "active" : ""} aria-pressed=${e.color === t} aria-label=${t} style=${`--c:${t}`} @click=${() => this.edit(() => e.color = t)}></button>`)}<input type="color" aria-label=${this.s("Own color", "Eigen kleur")} title=${this.s("Own color", "Eigen kleur")} .value=${e.color} @change=${(t) => this.edit(() => e.color = t.target.value)}></div></div>
      <div class="field wide"><span>${this.s("Size", "Grootte")}</span><div class="seg" role="group" aria-label=${this.s("Size", "Grootte")}>${Object.keys(ne).map((n) => a(e.size === n, t(ne[n]), "", () => e.size = n))}</div></div>
      <div class="field wide"><span>${this.s("Icon", "Icoon")}</span><div class="icons" role="group" aria-label=${this.s("Icon", "Icoon")}><button class=${e.icon ? "auto" : "auto active"} aria-pressed=${!e.icon} @click=${() => i("")}><ha-icon icon=${_(this.states, e.entity)}></ha-icon>${this.s("Automatic", "Automatisch")}</button>${r.map((t) => F`<button class=${e.icon === t ? "active" : ""} aria-pressed=${e.icon === t} title=${t} aria-label=${t.slice(4)} @click=${() => i(t)}><ha-icon icon=${t}></ha-icon></button>`)}</div></div>
      <div class="wide">${this.text(this.s("Or another icon of Home Assistant", "Of een ander icoon van Home Assistant"), e.icon || "", (t) => {
			t ? /^[a-z0-9]+:[a-z0-9-]+$/.test(t) ? e.icon = t : this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan.") : delete e.icon;
		})}</div>
      <div class="row"><button @click=${() => {
			let { id: t, ...n } = e;
			this.addButton(n);
		}}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button><button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
	}
	duplicate() {
		let e = this.selected;
		if (!e || e.type === "room" || e.type === "roof") return;
		let t = At(this.thing(e.type, e.id));
		t.id = A(), this.edit(() => {
			this.moveTo(e.type, t, [t.x + .6, t.y + (e.type === "opening" ? .6 : 0)]), this.list(e.type).push(t), this.selected = {
				type: e.type,
				id: t.id
			};
		});
	}
	addRoom(e, t = !1) {
		this.edit(() => {
			let n = this.floor.rooms.length + 1, r = {
				id: A(),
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
					gap: Math.hypot(t.x - e[0], t.y - e[1]) - (M(t.kind) ? t.length / 2 : 0)
				})).sort((e, t) => e.gap - t.gap)[0];
				t && t.gap < Math.max(.3, 20 / this.scale) && this.inGroup(t.lamp);
			} else if (t.type === "opening") {
				let { width: n, height: r, sill: i } = k[t.kind], a = Pe(Ce(this.floor), e, n, .8);
				if (!a) {
					this.notice = this.s("Tap on a wall to place it there.", "Tik op een muur om het daar te plaatsen.");
					return;
				}
				let o = {
					id: A(),
					kind: t.kind,
					x: e[0],
					y: e[1],
					width: n,
					height: Math.min(r, this.floor.height - i),
					sill: i,
					...Ae(t.kind) && !a.run.exterior ? { open: !0 } : {}
				};
				if (this.moveTo("opening", o, e), Be(this.floor, o)) {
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
				let n = Fe(this.floor).filter((e) => Ue(e.opening.kind)).map((t) => {
					let n = (e[0] - t.x) * t.run.dir[0] + (e[1] - t.y) * t.run.dir[1], r = (e[0] - t.x) * t.run.out[0] + (e[1] - t.y) * t.run.out[1];
					return {
						opening: t.opening,
						gap: Math.hypot(Math.max(Math.abs(n) - (t.to - t.from) / 2, 0), r)
					};
				}).sort((e, t) => e.gap - t.gap)[0];
				n && n.gap < .9 ? this.cover(n.opening, t.kind) : this.notice = this.s("Tap a window or a glass door.", "Tik op een raam of een glazen deur.");
			} else if (t.type === "lamp") {
				let { z: n, beam: r, lumen: i, length: a, tilt: o } = O[t.kind], s = {
					id: A(),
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
					let t = Pe(Ce(this.floor), e, 0, 1.5);
					if (t) {
						let n = Math.sign((e[0] - t.x) * -t.run.dir[1] + (e[1] - t.y) * t.run.dir[0]) || 1, r = [-t.run.dir[1] * n, t.run.dir[0] * n], i = t.run.exterior && r[0] * t.run.out[0] + r[1] * t.run.out[1] > 0 ? .3 : .12;
						e = [t.x + r[0] * i, t.y + r[1] * i], s.angle = Math.round(Math.atan2(r[1], r[0]) * 180 / Math.PI);
					}
				}
				this.edit(() => {
					s.x = P(e[0], ["wall", "updown"].includes(t.kind) ? .01 : .05), s.y = P(e[1], ["wall", "updown"].includes(t.kind) ? .01 : .05), this.floor.lamps.push(s), this.selected = {
						type: "lamp",
						id: s.id
					};
				});
			} else if (t.type === "item") {
				let { w: n, d: r, h: i, color: a } = x[t.kind], o = {
					id: A(),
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
			let n = !!S[t].outside;
			je(e, n, t), this.tryout.set(`${e.id}/${+(Oe(e, n) === "cover2")}`, .5), this.selected = {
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
		e.d = P(e.d * Math.cos(Math.atan(o)), .01), e.h = P(e.d * o + .09, .01), e.angle = r.angle + (c ? 180 : 0), e.z = P(this.floor.height + Math.max((s - l - e.d / 2) * o, 0) + .08, .01);
	}
	toWall(e, t) {
		let n = x[e.kind];
		if (!n?.wall) return t;
		let r = Pe(Ce(this.floor), t, 0, e.d / 2 + .5);
		if (!r) return t;
		let i = Math.sign((t[0] - r.x) * -r.run.dir[1] + (t[1] - r.y) * r.run.dir[0]) || 1, a = [-r.run.dir[1] * i, r.run.dir[0] * i], o = r.run.exterior && a[0] * r.run.out[0] + a[1] * r.run.out[1] > 0, s = e.d / 2 + (o ? .25 : .065) + (n.z ? 0 : .015);
		return e.angle = Math.round(Math.atan2(a[1], a[0]) * 180 / Math.PI - 90), [r.x + a[0] * s, r.y + a[1] * s];
	}
	get groupOpen() {
		let e = this.tool;
		return e?.type === "group" ? this.house.groups?.find((t) => t.id === e.id) : void 0;
	}
	inGroup(e) {
		let t = this.groupOpen, n = D(e);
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
			id: A(),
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
			let t = f(e);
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
				if (t && Ue(t.kind)) return this.cover(t, this.tool.kind);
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
				let t = e.point && this.floor.rooms.find((t) => Le(e.point, t.points));
				this.select(t ? {
					type: "room",
					id: t.id
				} : void 0);
			}
		}
	}
	select(e) {
		this.selected = e, this.buttonId = void 0, this.picker = void 0, this.mark();
	}
	get scale() {
		return this.planSize[0] / this.box.w;
	}
	fit() {
		let [e, t, n, r] = we(this.floor), i = Math.max(n - e + 1.6, (r - t + 1.6) * this.planSize[0] / this.planSize[1]);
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
		let t = this.at(e), n = this.floor.rooms.filter((e) => Le(t, e.points)).sort((e, t) => Math.abs(he(e.points)) - Math.abs(he(t.points)))[0];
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
				e.points.splice(t + 1, 0, [P((n[0] + r[0]) / 2, .1), P((n[1] + r[1]) / 2, .1)]);
			} else e.points.length > 3 && e.points.splice(t, 1);
		});
	}
	doorLines(e, t, n, r, i) {
		let a = e.flip ? -1 : 1, o = -n * (e.swing ? -1 : 1), s = (e, t, n) => b`<path d=${`M${e} 0 l0 ${o * t} a${t} ${t} 0 0 ${+(n * o < 0)} ${n * t} ${-o * t}`} fill="none" stroke-width=${i * 1.4}></path>`;
		if (e.kind === "door" || e.kind === "frontdoor" || e.kind === "gardendoor") return s(-a * t / 2, t, a);
		if (e.kind === "doubledoor" || e.kind === "french") return b`${s(-t / 2, t / 2, 1)}${s(t / 2, t / 2, -1)}`;
		if (e.kind === "slidingdoor") {
			let e = o * (r / 2 + .05);
			return b`<path d=${`M${-t / 2} ${e}H${t / 2}M${a * t / 2} ${e}h${a * t * .6}m${-a * .12} -.08l${a * .12} .08l${-a * .12} .08`} fill="none" stroke-width=${i * 1.8}></path>`;
		}
		return e.kind === "glassdoor" ? b`<path d=${`M${-a * t * .4} 0h${a * t * .3}m${-a * .1} -.07l${a * .1} .07l${-a * .1} .07`} fill="none" stroke-width=${i * 1.6}></path>` : C;
	}
	drawPlan() {
		let { x: e, y: t, w: n } = this.box, r = n * this.planSize[1] / this.planSize[0], i = 1 / this.scale, a = this.floor, o = this.selected, s = Ce(a), c = Fe(a, s), l = (e) => e.map((e) => e.join(",")).join(" "), u = matchMedia("(pointer:coarse)").matches ? 15 : 9, d = o?.type === "room" ? a.rooms.find((e) => e.id === o.id) : void 0, f = (e) => e.toLocaleString(this.language, { maximumFractionDigits: 2 }), p = (e, t, n, r = 12) => b`<text class=${n} x=${e[0]} y=${e[1]} font-size=${r * i}>${t}</text>`;
		return F`<svg viewBox=${`${e} ${t} ${n} ${r}`} @pointerdown=${this.planDown} @pointermove=${this.planMove} @pointerup=${this.planUp} @pointercancel=${this.planUp} @wheel=${this.wheel} class=${this.tool ? "plan placing" : "plan"} aria-label=${this.s("Floor plan", "Plattegrond")}>
      <defs><pattern id="fine" width=".5" height=".5" patternUnits="userSpaceOnUse"><path d="M.5 0H0V.5" fill="none" class="grid" stroke-width=${i * .6}></path></pattern><pattern id="coarse" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#fine)"></rect><path d="M5 0H0V5" fill="none" class="grid" stroke-width=${i * 1.6}></path></pattern></defs>
      <rect x=${e} y=${t} width=${n} height=${r} fill="url(#coarse)"></rect>
      ${(() => {
			let r = -(this.house.north || 0) * Math.PI / 180, a = e + n - 34 * i, o = t + 34 * i, s = Math.sin(r), c = -Math.cos(r);
			return b`<g class="north" pointer-events="none"><circle cx=${a} cy=${o} r=${18 * i}></circle><path transform=${`translate(${a} ${o}) rotate(${-(this.house.north || 0)}) scale(${i})`} d="M0 -14 L6 6 L0 2 L-6 6 Z"></path><text x=${a + s * 27 * i} y=${o + c * 27 * i + 3.5 * i} font-size=${10 * i}>N</text></g>`;
		})()}
      ${a.underlay ? b`<image href=${a.underlay.src} x=${a.underlay.x} y=${a.underlay.y} width=${a.underlay.width} height=${a.underlay.width / a.underlay.ratio} opacity=".55" preserveAspectRatio="none"></image>` : C}
      ${[...a.rooms].sort((e, t) => Number(!!t.outdoor) - Number(!!e.outdoor)).map((e) => b`<polygon class=${`room ${e.outdoor ? "outdoor" : ""} ${o?.id === e.id ? "chosen" : ""}`} data-type="room" data-id=${e.id} points=${l(e.points)} fill=${Ne[e.floor].color} stroke-width=${i * 1.5}></polygon>`)}
      ${s.map((e) => b`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12} stroke-linecap="square"></line>`)}
      ${[...a.items].sort((e, t) => Te(e, a.height) + e.h * .01 - Te(t, a.height) - t.h * .01).filter((e) => e.kind !== "solar" || this.group === "roof" || o?.id === e.id).map((e) => {
			let { w: t, d: n } = e, r = Te(e, a.height) > 1.4 || [
				"pergola",
				"parasol",
				"solar"
			].includes(e.kind), s = i * 1.4, c = x[e.kind], l = e.kind === "cornersofa" ? Math.min(.95, n * .55) : e.kind === "loungeset" ? .75 : e.kind === "cornerdesk" ? .7 : e.kind === "cornercabinet" ? .6 : e.kind === "cornerstairs" ? .9 : 0, u = (/* @__PURE__ */ "pouf.roundcoffee.sidetable.roundrug.oval.roundtable.barstool.watertank.robotvacuum.spiral.roundcolumn.plant.palm.vase.christmastree.tree.conifer.shrub.parasol.firepit.hottub.pond.trampoline.rainbarrel.smoke.vent.accesspoint.ceilingfan.fan.purifier.smartspeaker.dogbed.laundrybasket.freebath".split(".")).includes(e.kind);
			return b`<g data-type="item" data-id=${e.id} class=${`item ${r ? "high" : ""} ${c?.over ? "over" : ""} ${o?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})${e.flip ? " scale(-1 1)" : ""}`}>${Math.min(t, n) < 24 * i ? b`<rect class="touch" x=${-Math.max(t / 2, 12 * i)} y=${-Math.max(n / 2, 12 * i)} width=${Math.max(t, 24 * i)} height=${Math.max(n, 24 * i)}></rect>` : C}${c?.over ? b`<rect class="edge" x=${-t / 2} y=${-n / 2} width=${t} height=${n} stroke-width=${22 * i}></rect>` : C}${e.kind === "device" ? b`<circle r=".2" stroke-width=${s} fill="#4f7fb5"></circle>` : l ? b`<path class="shape" d=${`M${-t / 2} ${-n / 2}H${t / 2}V${-n / 2 + l}H${-t / 2 + l}V${n / 2}H${-t / 2}Z`} fill=${e.color} stroke-width=${s}></path>` : u ? b`<ellipse class="shape" rx=${t / 2} ry=${n / 2} fill=${e.color} stroke-width=${s}></ellipse>` : b`<rect x=${-t / 2} y=${-n / 2} width=${t} height=${n} rx=${Math.min(.05, n / 3)} fill=${e.color} stroke-width=${s}></rect>${c?.wall && n > .2 ? b`<line x1=${-t / 2 + .06} x2=${t / 2 - .06} y1=${-n / 2 + .07} y2=${-n / 2 + .07} stroke-width=${i * 2}></line>` : C}`}</g>`;
		})}
      ${c.map(({ opening: e, run: t, from: n, to: r, x: a, y: s }) => {
			let c = r - n, l = Math.atan2(t.dir[1], t.dir[0]) * 180 / Math.PI, u = Math.sign(-t.dir[1] * t.out[0] + t.dir[0] * t.out[1]) || 1, d = t.exterior ? .24 : .12;
			return b`<g data-type="opening" data-id=${e.id} class=${`opening ${o?.id === e.id ? "chosen" : ""}`} transform=${`translate(${a} ${s}) rotate(${l})`}><rect class="touch" x=${-c / 2} y=${-Math.max(.2, 14 * i)} width=${c} height=${Math.max(.4, 28 * i)}></rect><rect class=${e.kind} x=${-c / 2} y=${-d / 2 - .01} width=${c} height=${d + .02} stroke-width=${i * 1.2}></rect>${this.doorLines(e, c, u, d, i)}${De(e).map((e) => {
				if (!e) return C;
				let t = u * (S[e.kind].outside ? .2 : -.2);
				return b`<line class="cover" x1=${-c / 2} x2=${c / 2} y1=${t} y2=${t} stroke-width=${i * 3}></line>`;
			})}</g>`;
		})}
      ${a.lamps.map((e) => b`<g data-type="lamp" data-id=${e.id} class=${`lamp ${o?.id === e.id || D(e).some((e) => this.groupOpen?.entities.includes(e)) ? "chosen" : ""} ${D(e).length ? "" : "loose"}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><circle class="touch" r=${Math.max(.2, 15 * i)}></circle>${M(e.kind) ? b`<rect x=${-e.length / 2} y="-.05" width=${e.length} height=".1" rx=".05" stroke-width=${i * 1.5}></rect>` : b`<circle r=${Math.max(.1, 6 * i)} stroke-width=${i * 1.8}></circle>`}${kt(e) && M(e.kind) ? b`<line x1="0" x2="0" y1="0" y2=".35" stroke-width=${i * 2}></line>` : C}${e.kind === "wall" || e.kind === "updown" || kt(e) && !M(e.kind) ? b`<line x1="0" x2=".35" y1="0" y2="0" stroke-width=${i * 2}></line>` : C}</g>`)}
      ${o?.type === "roof" || this.group === "roof" ? a.roofs.map((e) => b`<g data-type="roof" data-id=${e.id} class=${`roof ${o?.id === e.id ? "chosen" : ""}`} transform=${`translate(${e.x} ${e.y}) rotate(${e.angle})`}><rect x=${-e.w / 2} y=${-e.d / 2} width=${e.w} height=${e.d} stroke-width=${i * 2}></rect>${e.kind === "gable" || e.kind === "hip" ? b`<line x1=${-e.w / 2} x2=${e.w / 2} y1="0" y2="0" stroke-width=${i * 2}></line>` : C}</g>`) : C}
      ${a.rooms.map((e) => {
			let [t, n] = He(e.points);
			return b`${p([t, n], de(e, this.registry), "name", 13)}${p([t, n + 15 * i], `${f(Math.abs(he(e.points)))} m²`, "size", 11)}`;
		})}
      ${d ? b`${d.points.map((e, t) => {
			let n = d.points[(t + 1) % d.points.length], r = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2], a = Math.hypot(n[0] - e[0], n[1] - e[1]), o = Math.sign(he(d.points)) || 1, s = [(n[1] - e[1]) / a * o, -(n[0] - e[0]) / a * o];
			return b`${p([r[0] + s[0] * 24 * i, r[1] + s[1] * 24 * i + 4 * i], `${f(a)} m`, "size", 12)}<rect class="handle" data-handle=${`edge:${t}`} x=${r[0] - u * i} y=${r[1] - u * i * .55} width=${u * 2 * i} height=${u * 1.1 * i} rx=${4 * i} stroke-width=${i * 2} transform=${`rotate(${Math.atan2(n[1] - e[1], n[0] - e[0]) * 180 / Math.PI} ${r[0]} ${r[1]})`} @dblclick=${() => this.corner(d, t, !0)}></rect>`;
		})}${d.points.map((e, t) => b`<circle class="handle" data-handle=${`corner:${t}`} cx=${e[0]} cy=${e[1]} r=${u * .8 * i} stroke-width=${i * 2} @dblclick=${() => this.corner(d, t, !1)}></circle>`)}` : C}
      ${this.drawing?.length ? this.tool?.type === "shape" || this.tool?.type === "measure" ? b`<polyline class="draw" points=${l([...this.drawing, ...this.pointer && !(this.tool.type === "measure" && this.drawing.length > 1) ? [this.pointer] : []])} stroke-width=${i * 2.5}></polyline>${this.drawing.map((e) => b`<circle class="handle" cx=${e[0]} cy=${e[1]} r=${5 * i} stroke-width=${i * 2}></circle>`)}` : this.drawing[1] ? b`<rect class="draw" x=${Math.min(this.drawing[0][0], this.drawing[1][0])} y=${Math.min(this.drawing[0][1], this.drawing[1][1])} width=${Math.abs(this.drawing[0][0] - this.drawing[1][0])} height=${Math.abs(this.drawing[0][1] - this.drawing[1][1])} stroke-width=${i * 2.5}></rect>${p([(this.drawing[0][0] + this.drawing[1][0]) / 2, (this.drawing[0][1] + this.drawing[1][1]) / 2], `${f(Math.abs(this.drawing[0][0] - this.drawing[1][0]))} × ${f(Math.abs(this.drawing[0][1] - this.drawing[1][1]))} m`, "name", 14)}` : C : C}
    </svg>`;
	}
	number(e, t, n, { step: r = .1, min: i = .05, max: a = 100, unit: o = "m" } = {}) {
		return F`<label class="field"><span>${e}</span><span class="unit"><input type="number" step=${r} min=${i} max=${a} .value=${String(Math.round(t * 100) / 100)} @change=${(e) => {
			let t = Number(e.target.value);
			Number.isFinite(t) && this.edit(() => n(Math.min(Math.max(t, i), a)));
		}}><i>${o}</i></span></label>`;
	}
	text(e, t, n, r = 80) {
		return F`<label class="field"><span>${e}</span><input maxlength=${r} .value=${t} @change=${(e) => this.edit(() => n(e.target.value.trim()))}></label>`;
	}
	choose(e, t, n, r, i = !1) {
		return F`<label class=${i ? "field wide" : "field"}><span>${e}</span><select @change=${(e) => this.edit(() => r(e.target.value))}>${n.map(([e, n]) => F`<option value=${e} ?selected=${e === t}>${n}</option>`)}</select></label>`;
	}
	color(e, t, n) {
		return F`<label class="field"><span>${e}</span><input type="color" .value=${t} @change=${(e) => this.edit(() => n(e.target.value))}></label>`;
	}
	check(e, t, n) {
		return F`<label class="tick"><input type="checkbox" .checked=${t} @change=${(e) => this.edit(() => n(e.target.checked))}><span>${e}</span></label>`;
	}
	aiming(e) {
		if (!ve(e.kind)) return C;
		let t = O[e.kind], n = e.kind === "updown" ? this.s("Up and down", "Omhoog en omlaag") : e.kind === "wall" ? this.s("Normal", "Gewoon") : t.beam >= 330 ? this.s("All around", "Rondom") : "", r = e.tilt ?? (n ? void 0 : 0), i = (n) => {
			n === void 0 ? (delete e.tilt, e.beam = t.beam) : (e.tilt = n, e.beam >= 330 && (e.beam = 120));
		}, a = (e, t, n) => F`<button class=${r === n ? "active" : ""} aria-pressed=${r === n} @click=${() => this.edit(() => i(n))}><ha-icon icon=${t}></ha-icon>${e}</button>`;
		return F`<div class="field wide"><span>${this.s("Shines", "Straalt")}</span><div class="row" role="group" aria-label=${this.s("Shines", "Straalt")}>${n ? a(n, e.kind === "updown" ? "mdi:arrow-up-down" : "mdi:lightbulb-on-outline") : C}${a(this.s("Down", "Omlaag"), "mdi:arrow-down", 0)}${a(this.s("Sideways", "Opzij"), "mdi:arrow-right", 90)}${a(this.s("Up", "Omhoog"), "mdi:arrow-up", 180)}</div></div>
      ${r === void 0 ? C : this.number(this.s("Tilt", "Kanteling"), r, (e) => i(e), {
			step: 15,
			min: 0,
			max: 180,
			unit: "°"
		})}
      ${kt(e) ? F`<div class="field"><span>${this.s("Turn", "Draaien")}</span><div class="row"><button @click=${() => this.edit(() => e.angle = (e.angle + (M(e.kind) ? 180 : 45)) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>${M(e.kind) ? this.s("Other side", "Andere kant") : "45°"}</button></div></div>` : C}`;
	}
	findLinks() {
		this.selected = void 0, this.tool = void 0, this.linking = {
			list: et(this.house, this.states, this.registry),
			off: /* @__PURE__ */ new Set()
		};
	}
	describe(e) {
		let t = this.house.floors.find((t) => t.id === e.floor), n = (e, n) => {
			let r = m(t, [e, n]);
			return r ? de(r, this.registry) : t.name;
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
				E(this.states, e.entity)
			];
		}
		if (e.type === "air") {
			let n = t.rooms.find((t) => t.id === e.id);
			return [
				"mdi:air-filter",
				this.s(`Air in ${this.areaName(n)}`, `Lucht in ${this.areaName(n)}`),
				e.entities.map((e) => E(this.states, e)).join(", ")
			];
		}
		if (e.type === "item") {
			let i = t.items.find((t) => t.id === e.id);
			return [
				x[i.kind]?.icon || "mdi:devices",
				this.s(`${r(x[i.kind])} in ${n(i.x, i.y)}`, `${r(x[i.kind])} in ${n(i.x, i.y)}`),
				E(this.states, e.entity)
			];
		}
		if (e.type === "lamp") {
			let i = t.lamps.filter((t) => e.ids.includes(t.id)), a = i[0];
			return [
				O[a.kind].icon,
				`${i.length > 1 ? `${i.length}× ` : ""}${r(O[a.kind])} ${this.s("in", "in")} ${n(a.x, a.y)}`,
				E(this.states, e.entity)
			];
		}
		let i = Fe(t).find((t) => t.opening.id === e.id), a = De(i.opening)[e.index];
		return [
			S[a.kind].icon,
			`${r(S[a.kind])} ${this.s("in", "in")} ${n(i.x - i.run.out[0] * .3, i.y - i.run.out[1] * .3)}`,
			E(this.states, e.entity)
		];
	}
	suggestion(e) {
		let t = et(this.house, this.states, this.registry).find((t) => t.type === "item" && t.id === e);
		return !t || t.type !== "item" ? C : F`<div class="field wide"><span>${this.s("Suggestion", "Voorstel")}</span><button class="suggest" @click=${() => this.edit(() => tt(this.house, t))}><ha-icon icon="mdi:auto-fix"></ha-icon><span>${E(this.states, t.entity)}</span></button></div>`;
	}
	areaName(e) {
		return de(e, this.registry);
	}
	linkFields(e) {
		let t = e.list.filter((t) => !e.off.has(nt(t))), n = () => this.linking = void 0;
		return e.list.length ? F`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Untick what is not right. Nothing is saved until you press Save.", "Haal het vinkje weg bij wat niet klopt. Er wordt pas iets bewaard als je op Opslaan drukt.")}</p>
      <div class="links wide">${e.list.map((t) => {
			let [n, r, i] = this.describe(t), a = nt(t), o = !e.off.has(a);
			return F`<label class="link"><input type="checkbox" .checked=${o} @change=${(t) => {
				let n = new Set(e.off);
				t.target.checked ? n.delete(a) : n.add(a), this.linking = {
					...e,
					off: n
				};
			}}><ha-icon icon=${n}></ha-icon><span><b>${r}</b><small>${i}</small></span></label>`;
		})}</div>
      <div class="row wide"><button class="primary" ?disabled=${!t.length} @click=${() => {
			this.edit(() => {
				for (let e of t) tt(this.house, e);
			}), this.notice = this.s(`${t.length} linked. Check them in the house and press Save.`, `${t.length} gekoppeld. Kijk ze na in het huis en druk op Opslaan.`), n();
		}}><ha-icon icon="mdi:link-variant"></ha-icon>${this.s(`Link ${t.length}`, `${t.length} koppelen`)}</button><button @click=${n}>${this.s("Cancel", "Annuleren")}</button></div>` : F`<h3>${this.s("Link automatically", "Automatisch koppelen")}</h3><p class="muted wide">${this.s("Nothing found that is clear enough. Link rooms to an area of Home Assistant first: then lamps, machines and shutters in them are found by their area. Names help too, such as \"Washing machine\" or \"Kitchen spots\".", "Niets gevonden dat duidelijk genoeg is. Koppel eerst kamers aan een ruimte van Home Assistant: dan worden lampen, machines en rolluiken erin gevonden via hun ruimte. Namen helpen ook, zoals \"Wasmachine\" of \"Keuken spots\".")}</p><button class="wide" @click=${n}>OK</button>`;
	}
	entity(e, t, n, r, i) {
		let a = this.picker?.key === e, o = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), s = a ? Object.values(this.states).filter((e) => e && (!r.length || r.includes(e.entity_id.split(".")[0]))).map((e) => ({
			id: e.entity_id,
			name: E(this.states, e.entity_id)
		})).filter((e) => o.every((t) => `${e.name} ${e.id}`.toLowerCase().includes(t))).sort((e, t) => e.name.localeCompare(t.name, this.language)) : [];
		return F`<div class="field wide"><span>${t}</span>${a ? F`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}>
        <div class="found">${n ? F`<button @click=${() => {
			this.picker = void 0, this.edit(() => i(""));
		}}><ha-icon icon="mdi:link-off"></ha-icon>${this.s("No device", "Geen apparaat")}</button>` : C}${s.slice(0, 40).map((e) => F`<button class=${e.id === n ? "active" : ""} @click=${() => {
			this.picker = void 0, this.edit(() => i(e.id));
		}}><span><b>${e.name}</b><small>${e.id}</small></span></button>`)}${s.length ? C : F`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div>` : F`<button class=${n ? "pickbtn active" : "pickbtn"} @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon=${n ? "mdi:link-variant" : "mdi:link-variant-plus"}></ha-icon><span>${n ? this.states[n] ? E(this.states, n) : `${n} (${this.s("not found", "niet gevonden")})` : this.s("Choose a device", "Apparaat kiezen")}</span></button>`}</div>`;
	}
	gasFields(e) {
		let t = e.gas, n = t?.mode, r = this.states, i = Object.values(r).filter((e) => e && e.entity_id.startsWith("sensor.") && e.attributes.device_class === "gas").map((e) => e.entity_id), a = (n) => {
			if (!n) delete e.gas;
			else if (e.gas = {
				meter: t?.meter || i[0] || "",
				...t || {},
				mode: n
			}, n === "rule" && !e.gas.climates?.length) {
				let t = new Set(this.house.floors.flatMap((e) => e.items).filter((e) => e.kind === "airco").map((e) => e.entity)), n = Object.keys(r).filter((e) => e.startsWith("climate.") && !t.has(e) && !/airco|warmtepomp|heat ?pump|\bac\b/i.test(`${e} ${r[e]?.attributes?.friendly_name || ""}`));
				n.length && (e.gas.climates = n);
			}
		}, o = (e, t, r) => F`<button class=${n === r ? "active" : ""} aria-pressed=${n === r} @click=${() => this.edit(() => a(r))}><ha-icon icon=${t}></ha-icon>${e}</button>`, s = (t) => {
			let n = {
				...e.gas,
				...t
			};
			for (let e of Object.keys(n)) (n[e] === "" || Array.isArray(n[e]) && !n[e].length) && delete n[e];
			e.gas = n;
		}, c = (e) => {
			let t = r[`sensor.family_home_gas_${e}`];
			return t && !["unavailable", "unknown"].includes(t.state) ? `${Number(t.state).toFixed(2).replace(".", ",")} m³` : void 0;
		}, l = t?.climates || [];
		return F`<h3 class="wide">${this.s("Gas: heating and hot water", "Gas: verwarming en warm water")}</h3>
      <div class="row wide" role="group" aria-label=${this.s("Split the gas", "Gas verdelen")}>${o(this.s("Off", "Uit"), "mdi:close", void 0)}${o(this.s("By a rule", "Via voorwaarde"), "mdi:thermostat", "rule")}${o(this.s("By entities", "Via entiteit"), "mdi:chip", "entity")}</div>
      ${t ? F`
        ${this.entity("gasmeter", this.s("Gas meter", "Gasmeter"), t.meter || void 0, ["sensor"], (e) => s({ meter: e }))}
        ${n === "rule" ? F`${[...l, ""].slice(0, 20).map((e, t) => this.entity(`gasclimate${t}`, t ? "" : this.s("Heating while one of these thermostats heats", "Verwarming als een van deze thermostaten verwarmt"), e || void 0, ["climate"], (e) => {
			let n = [...l];
			e ? n[t] = e : n.splice(t, 1), s({ climates: [...new Set(n.filter(Boolean))] });
		}))}
          ${this.entity("gaspower", this.s("Power of the boiler (if you like)", "Vermogen van de ketel (mag leeg)"), t.power || void 0, ["sensor"], (e) => s({ power: e }))}
          ${t.power ? this.number(this.s("Burns from", "Brandt vanaf"), t.watts ?? 30, (e) => s({ watts: e }), {
			step: 5,
			min: 0,
			max: 1e3,
			unit: "W"
		}) : C}
          <p class="muted wide">${t.power ? this.s("Gas while a thermostat heats counts as heating; the boiler burning while none heats counts as hot water.", "Gas terwijl een thermostaat verwarmt telt als verwarming; brandt de ketel terwijl er geen verwarmt, dan is het warm water.") : this.s("Gas while a thermostat heats counts as heating, all other gas as hot water. Cooking on gas counts as hot water too.", "Gas terwijl een thermostaat verwarmt telt als verwarming, al het andere gas als warm water. Koken op gas telt dan ook als warm water.")}</p>` : F`${this.entity("gasheating", this.s("Heating active", "Verwarming actief"), t.heating || void 0, [
			"binary_sensor",
			"switch",
			"input_boolean"
		], (e) => s({ heating: e }))}
          ${this.entity("gastap", this.s("Hot water active", "Warm water actief"), t.tapwater || void 0, [
			"binary_sensor",
			"switch",
			"input_boolean"
		], (e) => s({ tapwater: e }))}
          <p class="muted wide">${this.s("With EMS-ESP: heating active and tapwater active of the boiler. The gas is shared out by how long each was on.", "Met EMS-ESP: heating active en tapwater active van de ketel. Het gas wordt verdeeld naar hoe lang elk aan stond.")}</p>`}
        <p class="muted wide">${this.s("Two meters: Gas heating and Gas hot water. They count from saving. To see them over the years, add them to the Energy dashboard of Home Assistant as gas instead of the main gas meter, or it counts twice.", "Twee meters: Gas verwarming en Gas warm water. Ze tellen vanaf het opslaan. Wil je ze over de jaren zien, zet ze dan als gas in het Energie-dashboard van Home Assistant in plaats van de gewone gasmeter, anders telt het dubbel.")}${c("heating") ? F` ${this.s("So far", "Tot nu")}: ${c("heating")} ${this.s("heating", "verwarming")}, ${c("hot_water")} ${this.s("hot water", "warm water")}.` : C}</p>` : F`<p class="muted wide">${this.s("Splits the gas of the meter into heating and hot water, in two meters of their own that Home Assistant keeps the history of.", "Verdeelt het gas van de meter in verwarming en warm water, in twee eigen meters waarvan Home Assistant de geschiedenis bewaart.")}</p>`}`;
	}
	airField(e) {
		let t = `air-${e.id}`, n = this.picker?.key === t, r = e.air || [], i = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), a = this.registry?.entities || {}, o = this.registry?.devices || {}, s = (t) => this.edit(() => {
			let n = [...new Set(t)].slice(0, 8);
			n.length ? e.air = n : delete e.air;
		}), c = (e) => {
			let t = me(this.states[e]);
			return t ? {
				co2: "CO₂",
				pm25: "PM2.5",
				pm10: "PM10",
				voc: "VOC",
				aqi: "AQI",
				humidity: this.s("humidity", "vochtigheid")
			}[t] : "";
		}, l = (e) => !a[e]?.hidden && !a[e]?.entity_category, u = Object.keys(this.states).filter((e) => e.startsWith("sensor.") && l(e) && me(this.states[e])), d = /* @__PURE__ */ new Map();
		for (let e of u) {
			let t = a[e]?.device_id;
			t && d.set(t, [...d.get(t) || [], e]);
		}
		let f = (e) => i.every((t) => e.toLowerCase().includes(t)), p = n ? [...d].map(([e, t]) => ({
			id: e,
			list: t.filter((e) => !r.includes(e)),
			name: o[e]?.name_by_user || o[e]?.name || e
		})).filter((e) => e.list.length && f(`${e.name} ${e.list.join(" ")}`)).sort((e, t) => e.name.localeCompare(t.name, this.language)) : [], m = n ? [...u, ...i.length ? Object.keys(this.states).filter((e) => e.startsWith("sensor.") && l(e) && !me(this.states[e])) : []].filter((e) => !r.includes(e) && f(`${E(this.states, e)} ${e}`)).sort((e, t) => E(this.states, e).localeCompare(E(this.states, t), this.language)) : [];
		return F`<div class="field wide"><span>${this.s("Air quality (CO₂, fine dust, VOC, humidity)", "Luchtkwaliteit (CO₂, fijnstof, VOC, vochtigheid)")}</span>
      ${r.length ? F`<ul class="chips">${r.map((e) => F`<li><ha-icon icon="mdi:air-filter"></ha-icon><span class="two"><b>${this.states[e] ? E(this.states, e) : e}</b><small>${[c(e), this.states[e] ? `${this.states[e].state} ${this.states[e].attributes.unit_of_measurement || ""}`.trim() : this.s("not found", "niet gevonden")].filter(Boolean).join(" · ")}</small></span><button class="round" aria-label=${this.s(`Remove ${E(this.states, e)}`, `${E(this.states, e)} verwijderen`)} @click=${() => s(r.filter((t) => t !== e))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : C}
      ${r.length >= 8 ? C : n ? F`<input autofocus placeholder=${this.s("Search a device or sensor", "Zoek een apparaat of sensor")} .value=${this.picker.query} @input=${(e) => this.picker = {
			key: t,
			query: e.target.value
		}}>
        <div class="found">${p.map((e) => F`<button @click=${() => {
			this.picker = void 0, s([...r, ...e.list]);
		}}><ha-icon icon="mdi:devices"></ha-icon><span><b>${e.name}</b><small>${this.s(`Device · ${e.list.length} sensors: `, `Apparaat · ${e.list.length} sensoren: `)}${e.list.map(c).join(", ")}</small></span></button>`)}
          ${m.slice(0, 40).map((e) => F`<button @click=${() => {
			this.picker = void 0, s([...r, e]);
		}}><ha-icon icon="mdi:air-filter"></ha-icon><span><b>${E(this.states, e)}</b><small>${[c(e), e].filter(Boolean).join(" · ")}</small></span></button>`)}
          ${p.length || m.length ? C : F`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}<button @click=${() => this.picker = void 0}>${this.s("Cancel", "Annuleren")}</button></div>` : F`<button class="pickbtn" @click=${async () => {
			this.picker = {
				key: t,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("Add a device or sensor", "Apparaat of sensor toevoegen")}</span></button>`}</div>`;
	}
	several(e, n, r, i, a, o = []) {
		let s = this.picker?.key === e, c = (this.picker?.query || "").toLowerCase().split(/\s+/).filter(Boolean), l = [
			"light",
			"switch",
			"input_boolean",
			...i ? ["group"] : []
		], u = i ? (this.house.groups || []).map(f) : [], d = new Set(ue(this.states).map((e) => e.entity_id)), p = (e) => e.startsWith("group:") ? this.s("Own group", "Eigen groep") : d.has(e) ? this.s("Group in Home Assistant", "Groep in Home Assistant") : e, m = (e) => t(e, this.house, this.states)?.name || e, h = (e) => e.startsWith("group:") ? 0 : o.includes(e) ? 1 : d.has(e) ? 2 : e.startsWith("light.") ? 3 : 4, g = s ? [...u, ...Object.keys(this.states).filter((e) => l.includes(e.split(".")[0]) && (!e.startsWith("group.") || d.has(e)))].filter((e) => !r.includes(e)).map((e) => ({
			ref: e,
			name: m(e)
		})).filter((e) => c.every((t) => `${e.name} ${p(e.ref)} ${e.ref}`.toLowerCase().includes(t))).sort((e, t) => h(e.ref) - h(t.ref) || e.name.localeCompare(t.name, this.language)) : [];
		return F`<div class="field wide"><span>${n}</span>${r.length ? F`<ul class="chips">${r.map((e) => F`<li><ha-icon icon=${e.startsWith("group:") || d.has(e) ? "mdi:lightbulb-group-outline" : "mdi:lightbulb-outline"}></ha-icon><span>${m(e)}${e.startsWith("group:") || this.states[e] ? C : ` (${this.s("not found", "niet gevonden")})`}</span><button class="round" aria-label=${this.s(`Remove ${m(e)}`, `${m(e)} weghalen`)} @click=${() => this.edit(() => a(r.filter((t) => t !== e)))}><ha-icon icon="mdi:close"></ha-icon></button></li>`)}</ul>` : F`<p class="muted">${this.s("Nothing chosen yet.", "Nog niets gekozen.")}</p>`}
      ${s ? F`<input autofocus placeholder=${this.s("Search by name", "Zoek op naam")} .value=${this.picker.query} @input=${(t) => this.picker = {
			key: e,
			query: t.target.value
		}}><div class="found">${g.slice(0, 60).map(({ ref: e, name: t }) => F`<button @click=${() => this.edit(() => a([...r, e]))}><span><b>${t}</b><small>${p(e)}</small></span></button>`)}${g.length ? C : F`<p class="muted">${this.s("Nothing found.", "Niets gevonden.")}</p>`}</div><button @click=${() => this.picker = void 0}>${this.s("Finished choosing", "Klaar met kiezen")}</button>` : F`<button class="pickbtn" @click=${async () => {
			this.picker = {
				key: e,
				query: ""
			}, await this.updateComplete, this.renderRoot.querySelector("input[autofocus]")?.focus();
		}}><ha-icon icon="mdi:plus"></ha-icon><span>${i ? this.s("Add a lamp or group", "Lamp of groep toevoegen") : this.s("Add a lamp", "Lamp toevoegen")}</span></button>`}</div>`;
	}
	groupFields(e) {
		return F`<h3>${this.s("Group of lamps", "Lampgroep")}</h3><label class="field wide"><span>${this.s("Name", "Naam")}</span><input maxlength="80" .value=${e.name} @change=${(t) => {
			let n = t.target.value.trim();
			n && this.edit(() => e.name = n);
		}}></label>
      ${this.several(`group/${e.id}`, this.s("Lamps in this group", "Lampen in deze groep"), e.entities, !1, (t) => e.entities = t)}<p class="muted wide">${this.s("Or tap the lamps on the plan or in 3D. Tap again to take one out.", "Of tik de lampen aan op de plattegrond of in 3D. Nog eens tikken haalt ze eruit.")}</p>
      <div class="row"><button class="danger" @click=${() => this.dropGroup(e)}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete group", "Groep verwijderen")}</button></div>`;
	}
	roomLights(e) {
		let n = v(e, this.floor, this.house, this.states, this.registry), r = n.map((e) => t(e, this.house, this.states)?.name || e);
		return F`<h3>${this.s("Tap on this room", "Tik op deze kamer")}</h3>${this.check(this.s("Choose which lamps you see", "Zelf kiezen welke lampen je ziet"), !!e.lights, (t) => {
			t ? e.lights = n : delete e.lights;
		})}
      ${e.lights ? this.several(`lights/${e.id}`, this.s("Lamps and groups", "Lampen en groepen"), e.lights, !0, (t) => e.lights = t, n) : F`<p class="muted wide">${r.length ? this.s(`Automatic: ${r.join(", ")}.`, `Automatisch: ${r.join(", ")}.`) : this.s("Automatic: the lamps in this room. There are none yet with a device.", "Automatisch: de lampen in deze kamer. Er is er nog geen gekoppeld.")}</p>`}`;
	}
	tryIt(e, t, n) {
		return F`<label class="field wide"><span>${e}</span><input type="range" min="0" max="100" .value=${String(Math.round((this.tryout.get(t) ?? n) * 100))} @input=${(e) => {
			this.tryout.set(t, Number(e.target.value) / 100), this.light();
		}}></label>`;
	}
	properties() {
		let e = this.selected, t = this.floor, n = (e) => this.nl ? e.nl : e.en, r = (e) => Object.entries(e).map(([e, t]) => [e, n(t)]);
		if (this.linking) return this.linkFields(this.linking);
		let i = this.groupOpen;
		if (i) return this.groupFields(i);
		if (this.button) return this.buttonFields(this.button);
		let a = e && this.thing(e.type, e.id);
		if (!e || !a) return this.floorFields();
		let o = F`<div class="row">${e.type !== "room" && e.type !== "roof" ? F`<button @click=${() => this.duplicate()}><ha-icon icon="mdi:content-copy"></ha-icon>${this.s("Duplicate", "Kopiëren")}</button>` : C}<button class="danger" @click=${() => this.erase()}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete", "Verwijderen")}</button></div>`;
		if (e.type === "room") {
			let e = a, n = e.points.length === 4 && [0, 1].every((t) => Math.abs(Math.abs(e.points[t][0] - e.points[t + 1][0]) * Math.abs(e.points[t][1] - e.points[t + 1][1])) < 1e-6), i = e.points.map((e) => e[0]), s = e.points.map((e) => e[1]), c = Math.min(...i), l = Math.max(...i), u = Math.min(...s), d = Math.max(...s), f = (t, n) => e.points.findIndex((r, i) => r[t] === n && e.points[(i + 1) % 4][t] === n), p = Object.values(this.registry?.areas || {}).filter((e) => !!e).sort((e, t) => e.name.localeCompare(t.name, this.language));
			return F`<h3>${e.outdoor ? this.s("Outdoor area", "Buitenruimte") : this.s("Room", "Kamer")}</h3>${p.length || e.area ? F`<label class="field wide"><span>${this.s("Area in Home Assistant", "Ruimte in Home Assistant")}</span><select @change=${(t) => {
				let n = t.target.value;
				this.edit(() => {
					n ? (e.area = n, e.name = (this.registry?.areas?.[n]?.name || e.name).slice(0, 80)) : delete e.area;
				});
			}}><option value="" ?selected=${!e.area}>${this.s("Not linked, own name", "Niet gekoppeld, eigen naam")}</option>${p.map((t) => F`<option value=${t.area_id} ?selected=${t.area_id === e.area}>${t.name}</option>`)}${e.area && !this.registry?.areas?.[e.area] ? F`<option value=${e.area} selected>${e.name} (${this.s("not found", "niet gevonden")})</option>` : C}</select></label>` : C}
        ${e.area ? C : F`<div class="wide">${this.text(this.s("Name", "Naam"), e.name, (t) => e.name = t || e.name)}</div>`}${this.check(this.s("Hide the name in the house", "Naam verbergen in het huis"), !!e.hidden, (t) => {
				t ? e.hidden = !0 : delete e.hidden;
			})}
        ${n ? F`${this.number(this.s("Width", "Breedte"), l - c, (n) => Me(t, e, f(0, l), n - (l - c), 0), { min: .5 })}${this.number(this.s("Depth", "Diepte"), d - u, (n) => Me(t, e, f(1, d), 0, n - (d - u)), { min: .5 })}` : C}
        ${this.choose(this.s("Floor", "Vloer"), e.floor, r(Ne), (t) => e.floor = t)}${e.outdoor ? C : this.color(this.s("Walls", "Muren"), e.wall, (t) => e.wall = t)}
        ${this.entity("sensor", this.s("Temperature", "Temperatuur"), e.sensor, ["sensor", "climate"], (t) => e.sensor = t)}
        ${e.outdoor ? C : F`${this.airField(e)}<p class="muted wide">${this.s("When the air is bad, the room gets a colored haze in the house, with what to do about it.", "Is de lucht slecht, dan krijgt de kamer een gekleurde waas in het huis, met advies wat je eraan doet.")}</p>`}
        ${this.roomLights(e)}
        <p class="muted wide">${this.s("Drag a side or a corner. Double-click a side to add a corner, and a corner to remove it.", "Sleep aan een zijde of hoek. Dubbelklik op een zijde voor een extra hoek, en op een hoek om die weg te halen.")}</p>${o}`;
		}
		if (e.type === "opening") {
			let e = a, i = Ue(e.kind), s = Ae(e.kind) || e.kind === "french" || e.kind === "gardendoor" || e.kind === "glassdoor", c = s && e.kind !== "slidingdoor" && e.kind !== "glassdoor", l = e.kind === "doubledoor" || e.kind === "french", u = (t, n, r) => F`<button class=${e[r] ? "active" : ""} aria-pressed=${!!e[r]} @click=${() => {
				this.tryout.set(`${e.id}/open`, 1), this.edit(() => e[r] = !e[r]);
			}}><ha-icon icon=${t}></ha-icon>${n}</button>`, d = (t) => {
				let r = Oe(e, t), i = r && e[r], a = +(r === "cover2"), o = Object.entries(S).filter(([, e]) => !!e.outside === t).map(([e, t]) => [e, n(t)]);
				return F`${this.choose(t ? this.s("Outside: shutter or awning", "Buiten: rolluik of zonwering") : this.s("Inside: curtain or blind", "Binnen: gordijn of jaloezie"), i?.kind || "", [["", this.s("None", "Geen")], ...o], (n) => je(e, t, n), !0)}
          ${i ? F`${this.entity(r, n(S[i.kind]), i.entity, ["cover"], (e) => i.entity = e)}${this.offerButton(i.entity)}${this.check(this.s("Open and closed are swapped", "Open en dicht zijn omgedraaid"), !!i.invert, (e) => i.invert = e)}${this.tryIt(this.s("Try out: open to closed", "Uitproberen: open naar dicht"), `${e.id}/${a}`, 0)}` : C}`;
			};
			return F`<h3>${n(k[e.kind])}</h3>${this.choose(this.s("Kind", "Soort"), e.kind, r(k), (t) => e.kind = t, !0)}${this.number(this.s("Width", "Breedte"), e.width, (t) => e.width = t, {
				min: .3,
				max: 12
			})}${this.number(this.s("Height", "Hoogte"), e.height, (n) => e.height = Math.min(n, t.height - e.sill), {
				min: .3,
				max: 8
			})}${this.number(this.s("Above the floor", "Boven de vloer"), e.sill, (n) => e.sill = Math.min(n, t.height - .3), {
				min: 0,
				max: 6
			})}
        ${s ? F`<div class="field wide"><span>${this.s("Mirror", "Spiegelen")}</span><div class="row mirrors">${l ? C : u("mdi:flip-horizontal", c ? this.s("Hinges left/right", "Scharnier links/rechts") : this.s("Slides left/right", "Schuift links/rechts"), "flip")}${e.kind === "glassdoor" ? C : u("mdi:flip-vertical", c ? this.s("Opens in/out", "Opent naar binnen/buiten") : this.s("Other side of the wall", "Andere kant van de muur"), "swing")}</div></div>` : C}
        ${xe(e.kind) ? this.check(this.s("Small panes", "Ruitjes"), !!e.bars, (t) => e.bars = t) : C}
        ${e.kind === "garage" || s ? this.tryIt(this.s("Try out: closed to open", "Uitproberen: dicht naar open"), `${e.id}/open`, +!!e.open) : C}
        ${e.kind === "gap" ? C : this.entity("contact", e.kind === "garage" ? this.s("Garage door", "Garagedeur") : this.s("Open/closed sensor", "Open/dicht-sensor"), e.entity, e.kind === "garage" ? ["cover"] : ["binary_sensor", "cover"], (t) => e.entity = t)}
        ${s && !e.entity ? this.check(this.s("Usually open", "Staat meestal open"), !!e.open, (t) => {
				this.tryout.delete(`${e.id}/open`), e.open = t;
			}) : C}
        ${i ? F`${d(!0)}${d(!1)}` : C}${o}`;
		}
		if (e.type === "lamp") {
			let e = a, t = e.z < 0;
			return F`<h3>${n(O[e.kind])}</h3>${this.offerButton(D(e)[0])}${this.entity("lamp", e.kind === "column" ? this.s("Whole lamp or group (optional)", "Hele lamp of groep (mag leeg)") : this.s("Lamp in Home Assistant", "Lamp in Home Assistant"), e.entity, [
				"light",
				"switch",
				"input_boolean"
			], (t) => e.entity = t)}
        ${D(e).length ? F`<div class="field wide"><span>${this.s("In groups", "In groepen")}</span><div class="row">${(this.house.groups || []).map((t) => {
				let n = D(e).every((e) => t.entities.includes(e));
				return F`<button class=${n ? "active" : ""} aria-pressed=${n} @click=${() => this.edit(() => {
					let r = D(e);
					t.entities = n ? t.entities.filter((e) => !r.includes(e)) : [.../* @__PURE__ */ new Set([...t.entities, ...r])];
				})}>${t.name}</button>`;
			})}<button @click=${() => this.openGroup(this.newGroup(D(e)).id)}><ha-icon icon="mdi:plus"></ha-icon>${this.s("New group", "Nieuwe groep")}</button></div></div>` : C}
        ${this.choose(this.s("Kind", "Soort"), e.kind, r(O), (t) => {
				let { z: n, beam: r, lumen: i, length: a, tilt: o } = O[t];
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
        ${e.kind === "column" ? F`${this.number(this.s("Number of bulbs", "Aantal lampen"), e.parts?.length || 1, (t) => e.parts = Array.from({ length: Math.round(t) }, (t, n) => e.parts?.[n] || ""), {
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
			}))}` : C}
        ${this.aiming(e)}${e.beam < 330 && (e.kind !== "wall" || e.tilt !== void 0) ? this.number(this.s("Beam", "Stralingshoek"), e.beam, (t) => e.beam = t, {
				step: 5,
				min: 10,
				max: 180,
				unit: "°"
			}) : C}${this.number(this.s("Light output", "Lichtopbrengst"), e.lumen, (t) => e.lumen = t, {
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
        ${M(e.kind) ? this.number(this.s("Length", "Lengte"), e.length, (t) => e.length = t, {
				min: .2,
				max: 30
			}) : C}${M(e.kind) || e.kind === "wall" || e.kind === "updown" || kt(e) ? this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			}) : C}${o}`;
		}
		if (e.type === "item") {
			let e = a, r = x[e.kind];
			return F`<h3>${r ? n(r) : e.kind}</h3>${e.kind === "device" ? F`${this.text(this.s("Name", "Naam"), e.name || "", (t) => e.name = t)}${this.text(this.s("Icon", "Icoon"), e.icon || "", (t) => {
				!t || /^[a-z0-9]+:[a-z0-9-]+$/.test(t) ? e.icon = t : this.notice = this.s("An icon looks like mdi:fan.", "Een icoon ziet eruit als mdi:fan.");
			})}` : C}
        ${r?.device ? this.entity("item", this.s("Device", "Apparaat"), e.entity, Array.isArray(r.device) ? r.device : [], (t) => e.entity = t) : C}${r?.device && !e.entity ? this.suggestion(e.id) : C}
        ${e.kind === "boiler" ? this.gasFields(e) : C}
        ${Re.includes(e.kind) ? F`<p class="muted wide">${this.s("Choose the status of WashData or of the machine's own integration, or its smart plug. The drum turns while it runs.", "Kies de status van WashData of van de eigen integratie van de machine, of de slimme stekker. De trommel draait zolang hij loopt.")}</p>` : C}
        ${e.kind.includes("airco") ? F`<div class="field wide"><span>${this.s("Try out", "Uitproberen")}</span><div class="seg" role="group" aria-label=${this.s("Try out", "Uitproberen")}>${[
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
				return F`<button class=${i ? "active" : ""} aria-pressed=${i} @click=${() => {
					this.tryout.set(`${e.id}/air`, t), this.light(), this.requestUpdate();
				}}><ha-icon icon=${n}></ha-icon>${r}</button>`;
			})}</div></div>` : C}
        ${e.kind === "device" ? C : F`${this.number(this.s("Width", "Breedte"), e.w, (t) => e.w = t, {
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
			})}${this.number(this.s("Above the floor", "Boven de vloer"), Te(e, t.height), (t) => e.z = t, {
				step: .05,
				min: 0,
				max: 10
			})}
        ${e.kind === "device" ? C : F`${this.number(this.s("Turned", "Gedraaid"), e.angle, (t) => e.angle = t, {
				step: 15,
				min: -360,
				max: 360,
				unit: "°"
			})}${this.color(this.s("Color", "Kleur"), e.color, (t) => e.color = t)}`}
        <div class="row"><button @click=${() => this.edit(() => e.angle = (e.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button>${e.kind === "device" ? C : F`<button class=${e.flip ? "active" : ""} aria-pressed=${!!e.flip} @click=${() => this.edit(() => e.flip = !e.flip)}><ha-icon icon="mdi:flip-horizontal"></ha-icon>${this.s("Mirror", "Spiegelen")}</button>`}</div>${o}`;
		}
		let s = a;
		return F`<h3>${this.s("Roof", "Dak")}</h3>${this.choose(this.s("Kind", "Soort"), s.kind, [
			["gable", this.s("Gable roof", "Zadeldak")],
			["hip", this.s("Hip roof", "Schilddak")],
			["shed", this.s("Sloping roof", "Lessenaarsdak")],
			["flat", this.s("Flat roof", "Plat dak")]
		], (e) => s.kind = e)}
      ${this.number(this.s("Along the ridge", "Langs de nok"), s.w, (e) => s.w = e, { min: .5 })}${this.number(this.s("Across", "Dwars"), s.d, (e) => s.d = e, { min: .5 })}${s.kind === "flat" ? C : this.number(this.s("Slope", "Helling"), s.pitch, (e) => s.pitch = e, {
			step: 1,
			min: 5,
			max: 70,
			unit: "°"
		})}${this.color(this.s("Color", "Kleur"), s.color, (e) => s.color = e)}${this.check(this.s("Chimney", "Schoorsteen"), !!s.chimney, (e) => s.chimney = e)}
      <div class="row"><button @click=${() => this.edit(() => s.angle = (s.angle + 90) % 360)}><ha-icon icon="mdi:rotate-right"></ha-icon>90°</button></div>${o}`;
	}
	takeStart() {
		let e = this.scene?.start, t = this.view === "outside" ? "outside" : "cut";
		e && (this.edit(() => {
			this.house.start = {
				...this.house.start,
				[t]: e
			};
		}), this.notice = this.s("This is the start position now, on every device. Press Save to keep it.", "Dit is nu de startpositie, op elk apparaat. Druk op Opslaan om het te bewaren."));
	}
	look(e) {
		this.view = e, this.mode === "plan" && (this.mode = window.innerWidth < 900 ? "solid" : "both"), this.scene?.setView(e), this.light(), this.mark();
	}
	startFields() {
		let e = this.view === "outside" ? "outside" : "cut", t = this.house.start?.[e], n = () => {
			let { [e]: t, ...n } = this.house.start || {};
			Object.keys(n).length ? this.house.start = n : delete this.house.start;
		}, r = (n) => {
			this.house.start = {
				...this.house.start,
				[e]: {
					...t,
					...n
				}
			}, this.scene?.look();
		};
		return F`<h3>${this.s("Start position of the 3D", "Startpositie van de 3D")}</h3><p class="muted wide">${this.s("Turn, tilt and zoom the house in the 3D picture the way you want to see it, and take that over. Every device then opens like that.", "Draai, kantel en zoom het huis in het 3D-beeld zoals je het wilt zien, en neem dat over. Elk apparaat opent dan zo.")}</p>
      <div class="field wide"><span>${this.s("For the view", "Voor de weergave")}</span><div class="seg" role="group" aria-label=${this.s("For the view", "Voor de weergave")}>${[["cut", this.s("Above", "Boven")], ["outside", this.s("Outside", "Buiten")]].map(([t, n]) => F`<button class=${e === t ? "active" : ""} aria-pressed=${e === t} @click=${() => this.look(t)}>${n}</button>`)}</div></div>
      <button class="primary wide" ?disabled=${!this.scene} @click=${() => {
			this.view === "inside" || this.mode === "plan" ? (this.look(e), this.notice = this.s("Turn the house the way you want it, and press again.", "Draai het huis zoals je het wilt, en druk nog eens.")) : this.takeStart();
		}}><ha-icon icon="mdi:rotate-3d-variant"></ha-icon>${this.s("Use as start position", "Gebruik als startpositie")}</button>
      ${t ? F`${this.number(this.s("Turned", "Gedraaid"), t.turn, (e) => r({ turn: e }), {
			step: 5,
			min: -180,
			max: 180,
			unit: "°"
		})}${this.number(this.s("Tilted", "Gekanteld"), t.tilt, (e) => r({ tilt: e }), {
			step: 5,
			min: 0,
			max: e === "outside" ? 87 : 71,
			unit: "°"
		})}<div class="row"><button @click=${() => this.look(e)}><ha-icon icon="mdi:eye-outline"></ha-icon>${this.s("Look", "Bekijken")}</button><button @click=${() => {
			this.edit(n), this.scene?.look();
		}}><ha-icon icon="mdi:restore"></ha-icon>${this.s("Standard", "Standaard")}</button></div>` : F`<p class="muted wide">${this.s("Not set yet: it starts straight from the front.", "Nog niet ingesteld: hij begint recht van voren.")}</p>`}`;
	}
	floorFields() {
		let t = this.floor, n = this.house, r = t.underlay;
		return F`<h3>${this.s("Link with Home Assistant", "Koppelen met Home Assistant")}</h3><p class="muted wide">${this.s("Find the areas of the rooms and the devices of lamps, machines and shutters by their names and areas. You see everything first.", "Zoek de ruimtes van de kamers en de apparaten van lampen, machines en rolluiken op naam en ruimte. Je ziet alles eerst.")}</p><button class="primary wide" @click=${() => this.findLinks()}><ha-icon icon="mdi:auto-fix"></ha-icon>${this.s("Link automatically", "Automatisch koppelen")}</button>
      <h3>${this.s("Floor", "Verdieping")}</h3>${this.text(this.s("Name", "Naam"), t.name, (e) => t.name = e || t.name)}${this.number(this.s("Height of the ceiling", "Hoogte van het plafond"), t.height, (e) => t.height = e, {
			step: .05,
			min: 1.5,
			max: 8
		})}
      <div class="field wide"><span>${this.s("Drawing to trace", "Tekening om over te trekken")}</span><div class="row"><label class="filebtn"><ha-icon icon="mdi:image-plus-outline"></ha-icon>${r ? this.s("Other picture", "Andere foto") : this.s("Choose a picture", "Foto kiezen")}<input type="file" accept="image/*" @change=${this.picture}></label>${r ? F`<button @click=${() => this.edit(() => delete t.underlay)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : C}</div></div>
      ${r ? F`${this.number(this.s("Width of the picture", "Breedte van de foto"), r.width, (e) => r.width = e, {
			min: 1,
			max: 300
		})}<button class="wide" @click=${() => {
			this.tool = { type: "measure" }, this.drawing = [];
		}}><ha-icon icon="mdi:tape-measure"></ha-icon>${this.s("Set to scale with a known length", "Op schaal zetten met een bekende maat")}</button>` : C}
      ${this.startFields()}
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
      <h3>${this.s("North and the sun", "Noorden en de zon")}</h3>${this.compassDial()}${this.number(this.s("Direction of the top of the plan", "Richting van de bovenkant van de plattegrond"), n.north, (e) => n.north = e, {
			step: 5,
			min: 0,
			max: 359,
			unit: "°"
		})}<p class="muted wide">${this.s("Turn the N to where north is on your plan. 0 is north at the top, 90 east, 180 south. The sun shines into the rooms from where it really is.", "Draai de N naar waar het noorden op je plattegrond is. 0 is noord boven, 90 oost, 180 zuid. De zon schijnt dan van de echte kant de kamers in.")}</p>
      <h3>${this.s("Weather in 3D", "Weer in 3D")}</h3>${this.choose(this.s("Weather", "Weer"), n.weather === "off" ? "off" : n.weather ? "entity" : "auto", [
			["auto", this.s("Automatic", "Automatisch")],
			["entity", this.s("Choose", "Kiezen")],
			["off", this.s("Off", "Uit")]
		], (t) => {
			t === "auto" ? delete n.weather : t === "off" ? n.weather = "off" : n.weather = e(this.states) || "off";
		})}
      ${n.weather && n.weather !== "off" ? this.entity("weather", this.s("Weather entity", "Weer-entiteit"), n.weather, ["weather"], (e) => {
			e ? n.weather = e : delete n.weather;
		}) : C}
      <p class="muted wide">${n.weather === "off" ? this.s("The sky follows only the sun.", "De lucht volgt alleen de zon.") : this.s(`Clouds, rain, snow, fog and thunder in the picture, from ${E(this.states, e(this.states, n.weather) || "") || this.s("the weather of Home Assistant", "het weer van Home Assistant")}. Rain and snow move, which costs a tablet a bit more power.`, `Wolken, regen, sneeuw, mist en onweer in het beeld, uit ${E(this.states, e(this.states, n.weather) || "") || "het weer van Home Assistant"}. Regen en sneeuw bewegen; dat kost een tablet iets meer stroom.`)}</p>
      ${n.floors.length > 1 ? F`<button class="danger wide" @click=${() => {
			confirm(this.s(`Delete ${t.name} with everything on it?`, `${t.name} verwijderen, met alles erop?`)) && this.edit(() => {
				n.floors = n.floors.filter((e) => e !== t), this.openFloor(n.floors[0].id), this.scene?.setHouse(n);
			});
		}}><ha-icon icon="mdi:delete-outline"></ha-icon>${this.s("Delete this floor", "Deze verdieping verwijderen")}</button>` : C}${this.fileSection()}`;
	}
	compassDial() {
		let e = this.house.north || 0, t = -e, n = this.language.startsWith("nl") ? [
			"N",
			"O",
			"Z",
			"W"
		] : [
			"N",
			"E",
			"S",
			"W"
		], r = (e) => {
			let t = e.currentTarget.getBoundingClientRect(), n = e.clientX - t.left - t.width / 2, r = e.clientY - t.top - t.height / 2;
			if (Math.hypot(n, r) < 8) return;
			let i = Math.atan2(n, -r) * 180 / Math.PI, a = Math.round((-i % 360 + 360) % 360 / 5) * 5 % 360;
			a !== this.house.north && this.edit(() => {
				this.house.north = a;
			});
		};
		return F`<div class="dial wide"><svg viewBox="-60 -60 120 120" role="slider" aria-label=${this.s("Direction of north", "Richting van het noorden")} aria-valuemin="0" aria-valuemax="359" aria-valuenow=${e} tabindex="0"
      @pointerdown=${(e) => {
			e.currentTarget.setPointerCapture(e.pointerId), r(e);
		}} @pointermove=${(e) => {
			e.buttons && r(e);
		}}
      @keydown=${(t) => {
			let n = t.key === "ArrowRight" || t.key === "ArrowUp" ? -5 : t.key === "ArrowLeft" || t.key === "ArrowDown" ? 5 : 0;
			n && (t.preventDefault(), this.edit(() => {
				this.house.north = ((e + n) % 360 + 360) % 360;
			}));
		}}>
      <circle r="56" class="ring"></circle><rect x="-17" y="-13" width="34" height="26" rx="3" class="house"></rect><text y="4" class="top">${this.s("plan", "plan")}</text><path d="M-6 -13 L0 -21 L6 -13" class="house"></path>
      <g transform=${`rotate(${t})`}>${n.map((e, n) => b`<g transform=${`rotate(${n * 90}) translate(0 -43)`}><circle r=${n ? 9 : 11} class=${n ? "pt" : "pt n"}></circle><text y="4" transform=${`rotate(${-n * 90 - t})`} class=${n ? "lt" : "lt n"}>${e}</text></g>`)}</g></svg></div>`;
	}
	fileSection() {
		return F`<h3>${this.s("House file", "Huisbestand")}</h3><div class="row wide"><label class="filebtn"><ha-icon icon="mdi:file-import-outline"></ha-icon>${this.s("Import", "Importeren")}<input type="file" accept=".json,application/json" @change=${this.importHouse}></label><button ?disabled=${Ve(this.house)} @click=${() => this.download(new Blob([dt(this.house)], { type: "application/json" }), "family-home.json")}><ha-icon icon="mdi:file-export-outline"></ha-icon>${this.s("Export", "Exporteren")}</button><button ?disabled=${this.busy || Ve(this.house)} @click=${() => this.download3d()}><ha-icon icon="mdi:cube-send"></ha-icon>${this.s("Download 3D", "3D downloaden")}</button></div>`;
	}
	async download3d() {
		this.busy = !0;
		try {
			let { houseGlb: e } = await import("./family-home-export-3d-LfIz3x7_.js");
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
			i.x = P(t[0] - (t[0] - i.x) * a, .001), i.y = P(t[1] - (t[1] - i.y) * a, .001), i.width = Math.min(Math.max(i.width * a, .1), 500);
		}), this.tool = void 0, this.drawing = void 0;
	}
	openFloor(e) {
		this.floorId = e, this.selected = void 0, this.drawing = void 0, this.scene?.setFloor(e), this.light(), this.fit();
	}
	addFloor() {
		this.edit(() => {
			let e = this.floor, t = ke(this.s(`Floor ${this.house.floors.length}`, `Verdieping ${this.house.floors.length}`));
			if (confirm(this.s(`Start with the outline of ${e.name}?`, `Beginnen met de omtrek van ${e.name}?`))) {
				let [n, r, i, a] = we({ rooms: e.rooms.filter((e) => !e.outdoor) });
				t.rooms.push({
					id: A(),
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
			t.error === "changed" ? this.conflict = !0 : t.error ? this.notice = this.s("Saving did not work. Your work is still here; try again.", "Opslaan is niet gelukt. Je werk staat hier nog; probeer het opnieuw.") : (this.base = t.revision ?? this.base, this.dirty = !1, Q = void 0, this.notice = this.s("Saved", "Opgeslagen"));
		} finally {
			this.busy = !1;
		}
	}
	discard() {
		confirm(this.s("Go back to the saved house? Your changes are lost.", "Terug naar het opgeslagen huis? Je wijzigingen gaan verloren.")) && (Q = void 0, this.undo = [], this.redo = [], this.house = this.saved ? At(this.saved) : Se(this.s("Ground floor", "Begane grond")), this.base = this.revision, this.floorId = this.house.floors[0].id, this.selected = void 0, this.conflict = !1, this.scene?.setHouse(this.house), this.light(), this.fit(), this.dirty = !1);
	}
	take(e) {
		this.buttonId = void 0;
		let t = JSON.stringify(e) === JSON.stringify(this.tool);
		this.tool = t ? void 0 : e, this.drawing = void 0, this.notice = "", this.selected = void 0, this.mark(), !t && [
			"room",
			"outdoor",
			"shape"
		].includes(e.type) && this.mode === "solid" && (this.mode = "plan");
	}
	palette() {
		let e = (e) => JSON.stringify(e) === JSON.stringify(this.tool), t = window.innerWidth <= 900, n = (t, n, r, i) => F`<button class=${e(t) ? "tool active" : "tool"} aria-pressed=${e(t)} title=${r} @click=${() => this.take(t)}>${i ? F`<img src=${i} alt="" draggable="false">` : F`<ha-icon icon=${n}></ha-icon>`}<span>${r}</span></button>`, r = (e) => n(e.tool, e.icon, this.nl ? e.nl : e.en, e.tool.type === "item" ? lt(e.tool.kind) : void 0), i = F`<label class="search"><ha-icon icon="mdi:magnify"></ha-icon><input type="search" placeholder=${this.s("Search everything", "Zoek in alles")} aria-label=${this.s("Search everything", "Zoek in alles")} .value=${this.search} @input=${(e) => this.search = e.target.value}></label>`;
		if (this.search.trim()) {
			let e = at(this.search).slice(0, 40);
			return F`${i}<div class="tools">${e.map(r)}</div>${e.length ? C : F`<p class="muted">${this.s("Nothing found. Try another word, or use Block.", "Niets gevonden. Probeer een ander woord, of gebruik Blok.")}</p>`}`;
		}
		let a = [
			[
				"rooms",
				"mdi:floor-plan",
				this.s("Rooms", "Kamers")
			],
			...it.map(({ id: e, icon: t, en: n, nl: r }) => [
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
		a.splice(a.findIndex(([e]) => e === "lamps") + 1, 0, [
			"groups",
			"mdi:lightbulb-group-outline",
			this.s("Groups of lamps", "Lampgroepen")
		], [
			"buttons",
			"mdi:gesture-tap-button",
			this.s("Buttons on the screen", "Knoppen op het scherm")
		]);
		let o = () => F`<div class="tools">${this.group === "rooms" ? F`${n({ type: "room" }, "mdi:vector-square", this.s("Rectangular room", "Rechte kamer"))}${n({ type: "shape" }, "mdi:vector-polygon", this.s("Room with more corners", "Kamer met meer hoeken"))}${n({ type: "outdoor" }, "mdi:pine-tree", this.s("Garden or terrace", "Tuin of terras"))}` : this.group === "groups" ? this.groupList() : this.group === "buttons" ? this.buttonList() : this.group === "roof" ? F`<button class="tool" ?disabled=${!this.floor.rooms.length} @click=${() => this.edit(() => {
			let e = Ge(this.floor);
			this.floor.roofs.push(e), this.selected = {
				type: "roof",
				id: e.id
			}, this.view === "cut" && (this.view = "outside", this.scene?.setView("outside"));
		})}><ha-icon icon="mdi:home-roof"></ha-icon><span>${this.s("Roof on this floor", "Dak op deze verdieping")}</span></button>${this.floor.roofs.map((e, t) => F`<button class=${this.selected?.id === e.id ? "tool active" : "tool"} @click=${() => this.select({
			type: "roof",
			id: e.id
		})}><ha-icon icon="mdi:pencil"></ha-icon><span>${this.s("Roof", "Dak")} ${t + 1}</span></button>`)}${n({
			type: "item",
			kind: "solar"
		}, x.solar.icon, this.nl ? x.solar.nl : x.solar.en, lt("solar"))}${["glassroof", "glassveranda"].map((e) => n({
			type: "item",
			kind: e
		}, x[e].icon, this.nl ? x[e].nl : x[e].en, lt(e)))}` : it.find(({ id: e }) => e === this.group)?.entries.map(r)}</div>`;
		return F`${i}<div class="groups" role="tablist">${a.map(([e, n, r]) => F`<button role="tab" aria-selected=${this.group === e} class=${this.group === e ? "active" : ""} @click=${() => {
			this.group = e, this.tool = void 0, this.drawing = void 0, e === "buttons" && (this.mode = "solid"), e !== "roof" && this.selected?.type === "roof" && this.select();
		}}><ha-icon icon=${n}></ha-icon><span>${r}</span></button>${!t && this.group === e ? o() : C}`)}</div>${t ? o() : C}`;
	}
	groupList() {
		let e = ue(this.states), t = this.groupOpen;
		return F`<button class="tool" @click=${() => this.openGroup(this.newGroup().id)}><ha-icon icon="mdi:plus"></ha-icon><span>${this.s("New group", "Nieuwe groep")}</span></button>
      ${(this.house.groups || []).map((e) => F`<button class=${t === e ? "tool active" : "tool"} aria-pressed=${t === e} @click=${() => {
			t === e ? this.tool = void 0 : this.openGroup(e.id);
		}}><ha-icon icon="mdi:lightbulb-group"></ha-icon><span>${e.name}</span><small class="muted">${e.entities.length}</small></button>`)}
      <div class="homegroups"><b>${this.s("From Home Assistant", "Uit Home Assistant")}</b>${e.length ? F`<ul>${e.map((e) => {
			let t = fe(e);
			return F`<li title=${t.map((e) => E(this.states, e)).join(", ")}><ha-icon icon="mdi:home-assistant"></ha-icon><span>${E(this.states, e.entity_id)}</span>${t.length ? F`<small class="muted">${t.length}</small>` : C}</li>`;
		})}</ul><p class="muted">${this.s("You can choose these with a lamp and with a room.", "Deze kun je kiezen bij een lamp en bij een kamer.")}</p>` : F`<p class="muted">${this.s("Home Assistant has no groups of lamps.", "Home Assistant heeft geen lampgroepen.")}</p>`}</div>`;
	}
	hint() {
		let e = this.tool;
		return e ? e.type === "group" ? this.notice || this.s("Tap the lamps that belong to this group.", "Tik de lampen aan die bij deze groep horen.") : e.type === "room" || e.type === "outdoor" ? this.s("Drag from corner to corner on the floor plan.", "Sleep op de plattegrond van hoek naar hoek.") : e.type === "shape" ? this.s("Tap every corner; end at the first one.", "Tik elke hoek aan; eindig bij de eerste.") : e.type === "measure" ? this.drawing?.length === 2 ? this.s("How long is this in real life?", "Hoe lang is dit in het echt?") : this.s("Tap both ends of something you know the length of.", "Tik de twee uiteinden aan van iets waarvan je de maat weet.") : this.notice || (e.type === "cover" ? this.s("Tap a window or a glass door. Tap again for another one.", "Tik op een raam of glazen deur. Tik nog eens voor de volgende.") : e.type === "opening" ? this.s("Tap a wall. Tap again for another one.", "Tik op een muur. Tik nog eens voor de volgende.") : this.s("Tap where it goes, on the plan or in 3D.", "Tik waar het moet komen, op de plattegrond of in 3D.")) : this.notice;
	}
	render() {
		let e = Ve(this.house), t = this.hint(), n = [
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
		return F`<div class="top"><div class="seg floors" role="group" aria-label=${this.s("Floor", "Verdieping")}>${this.house.floors.map((e) => F`<button class=${e.id === this.floor.id ? "active" : ""} @click=${() => this.openFloor(e.id)}>${e.name}</button>`)}<button class="round" title=${this.s("Add a floor", "Verdieping toevoegen")} aria-label=${this.s("Add a floor", "Verdieping toevoegen")} ?disabled=${this.house.floors.length > 7} @click=${() => this.addFloor()}><ha-icon icon="mdi:plus"></ha-icon></button></div>
        <div class="seg" role="group" aria-label=${this.s("Show", "Tonen")}>${n.map(([e, t, n]) => F`<button class=${this.mode === e ? "active" : ""} aria-pressed=${this.mode === e} title=${n} @click=${() => this.mode = e}><ha-icon icon=${t}></ha-icon><span>${n}</span></button>`)}</div>
        <div class="end"><button class="round" title=${this.s("Undo", "Ongedaan maken")} aria-label=${this.s("Undo", "Ongedaan maken")} ?disabled=${!this.undo.length} @click=${() => this.back(this.undo, this.redo)}><ha-icon icon="mdi:undo"></ha-icon></button><button class="round" title=${this.s("Redo", "Opnieuw")} aria-label=${this.s("Redo", "Opnieuw")} ?disabled=${!this.redo.length} @click=${() => this.back(this.redo, this.undo)}><ha-icon icon="mdi:redo"></ha-icon></button>${this.dirty ? F`<button class="round" title=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} aria-label=${this.s("Back to the saved house", "Terug naar het opgeslagen huis")} @click=${() => this.discard()}><ha-icon icon="mdi:restore"></ha-icon></button>` : C}<button class="primary" ?disabled=${!this.dirty || this.busy || e} @click=${() => this.store()}><ha-icon icon="mdi:content-save-outline"></ha-icon>${this.s("Save", "Opslaan")}</button></div></div>
      ${this.conflict ? F`<div class="card notice" role="alert"><span>${this.s("The house was changed on another device in the meantime.", "Het huis is intussen op een ander apparaat aangepast.")}</span><button @click=${() => this.store(!0)}>${this.s("Keep mine", "Die van mij bewaren")}</button><button @click=${() => this.discard()}>${this.s("Take over the other one", "De andere overnemen")}</button></div>` : C}
      <div class="work" data-mode=${this.mode}>
        <div class="left card">${this.palette()}</div>
        <div class="views"><div class="pane planpane">${this.drawPlan()}<div class="corner"><button class="round" aria-label=${this.s("Zoom in", "Inzoomen")} @click=${() => this.zoom(.8, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:plus"></ha-icon></button><button class="round" aria-label=${this.s("Zoom out", "Uitzoomen")} @click=${() => this.zoom(1.25, [this.box.x + this.box.w / 2, this.box.y + this.box.w * this.planSize[1] / this.planSize[0] / 2])}><ha-icon icon="mdi:minus"></ha-icon></button><button class="round" aria-label=${this.s("Everything in view", "Alles in beeld")} @click=${() => this.fit()}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button></div>
            ${e && !this.tool ? F`<div class="empty card"><h3>${this.s("Build your house", "Bouw je huis")}</h3><p class="muted">${this.s("Draw the rooms one by one; the walls come by themselves. Do you have a drawing or photo of the floor plan? Put it underneath and trace it.", "Teken de kamers een voor een; de muren komen vanzelf. Heb je een tekening of foto van de plattegrond? Leg die eronder en trek hem over.")}</p><div class="row"><button class="primary" @click=${() => {
			this.group = "rooms", this.take({ type: "room" });
		}}>${this.s("Draw the first room", "Eerste kamer tekenen")}</button><button @click=${() => {
			this.edit(() => {
				this.house = pe(this.nl), this.floorId = this.house.floors[0].id;
			}), this.scene?.setHouse(this.house), this.light(), this.fit();
		}}>${this.s("Try an example house", "Voorbeeldhuis proberen")}</button></div></div>` : C}</div>
          <div class="pane solid"><canvas></canvas>
            <family-home-buttons edit .buttons=${[...this.house.buttons || []]} .states=${this.states} .language=${this.language} .bottom=${window.innerWidth <= 900 ? 118 : 64} .chosen=${this.buttonId} .show=${this.showButton} @button-choose=${(e) => {
			e.detail !== this.buttonId && this.chooseButton(e.detail);
		}} @button-move=${(e) => {
			let { id: t, x: n, y: r } = e.detail;
			this.editFlat(() => {
				Object.assign(this.house.buttons.find((e) => e.id === t), {
					x: n,
					y: r
				});
			});
		}}></family-home-buttons>
            ${this.view === "inside" || e ? C : F`<button class="setstart" title=${this.s("Every device opens like this", "Elk apparaat opent dan zo")} @click=${() => this.takeStart()}><ha-icon icon="mdi:rotate-3d-variant"></ha-icon><span>${this.s("Use as start position", "Gebruik als startpositie")}</span></button>`}<p class="no3d">${this.s("This device cannot show 3D pictures.", "Dit apparaat kan geen 3D tonen.")}</p><div class="corner"><div class="seg">${[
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
		].map(([e, t, n]) => F`<button class=${`round ${this.view === e ? "active" : ""}`} title=${n} aria-label=${n} @click=${() => {
			this.view = e, this.scene?.setView(e), this.light(), this.mark();
		}}><ha-icon icon=${t}></ha-icon></button>`)}</div><div class="seg"><button class="round" title=${this.s("Day or evening", "Dag of avond")} aria-label=${this.s("Day or evening", "Dag of avond")} @click=${() => {
			this.night = !this.night, this.light();
		}}><ha-icon icon=${this.night ? "mdi:weather-night" : "mdi:weather-sunny"}></ha-icon></button><button class=${`round ${this.lampsOn ? "active" : ""}`} title=${this.s("Lamps on or off", "Lampen aan of uit")} aria-label=${this.s("Lamps on or off", "Lampen aan of uit")} @click=${() => {
			this.lampsOn = !this.lampsOn, this.light();
		}}><ha-icon icon="mdi:lightbulb-outline"></ha-icon></button></div></div></div>
          ${t ? F`<div class="hint" role="status"><span>${t}</span>${this.tool?.type === "measure" && this.drawing?.length === 2 ? F`<form class="row" @submit=${(e) => this.setScale(e)}><input id="real" type="number" step="0.01" min="0.1" aria-label=${this.s("Length in meters", "Lengte in meters")} placeholder="m"><button class="primary">${this.s("Set", "Instellen")}</button></form>` : C}${this.tool?.type === "shape" && (this.drawing?.length || 0) > 2 ? F`<button @click=${() => this.close()}>${this.s("Close shape", "Vorm sluiten")}</button>` : C}<button @click=${() => {
			this.tool = void 0, this.drawing = void 0, this.notice = "";
		}}>${this.tool ? this.s("Done", "Klaar") : "OK"}</button></div>` : C}</div>
        <div class="right card">${this.properties()}</div>
      </div>`;
	}
	get stage() {
		return this.scene;
	}
	static {
		this.styles = [
			ze,
			ie,
			Ee`
    :host { display:flex; flex-direction:column; gap:10px; height:100%; min-height:0; }
    .top { display:flex; flex-wrap:wrap; gap:8px; align-items:center; } .end { display:flex; gap:8px; margin-left:auto; } .floors { overflow-x:auto; max-width:100%; } .floors button { flex:none; }
    .work { flex:1; min-height:0; display:grid; grid-template-columns:232px minmax(0,1fr) 276px; gap:10px; }
    .left,.right { overflow-y:auto; padding:12px; min-height:0; }
    .search { position:relative; display:block; margin-bottom:8px; } .search ha-icon { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none; } .search input { padding-left:38px; }
    .groups { display:grid; gap:2px; } .groups>button { justify-content:flex-start; text-align:left; line-height:1.2; min-height:40px; border-color:transparent; background:transparent; color:var(--muted); } .groups>button.active { color:var(--orange); background:var(--orange-soft); }
    .tools { display:grid; grid-template-columns:repeat(auto-fill,minmax(82px,1fr)); gap:6px; } .groups .tools { padding:6px 0 12px; } .tool { flex-direction:column; justify-content:flex-start; gap:4px; min-height:66px; min-width:0; padding:7px 4px; font-size:12px; line-height:1.2; text-align:center; } .tool ha-icon { --mdc-icon-size:23px; margin:auto 0 2px; } .tool span { overflow-wrap:anywhere; hyphens:auto; margin-bottom:auto; } .tool img { width:100%; max-width:72px; height:56px; object-fit:contain; border-radius:10px; background:#b9c4ce; }
    .views { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; min-width:0; } .pane { position:relative; overflow:hidden; min-height:0; border:1px solid var(--line); border-radius:20px; background:color-mix(in srgb,var(--surface) 92%,transparent); } .solid { background:linear-gradient(180deg,#1b2434,#0d121d); }
    .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-columns:1fr; } .work[data-mode=plan] .solid,.work[data-mode=solid] .planpane { display:none; }
    .setstart { position:absolute; left:10px; bottom:10px; min-height:48px; padding:0 12px; font-size:13px; border-radius:12px; background:color-mix(in srgb,var(--surface) 90%,transparent); }
    .sample { --s:46px; display:block; flex:none; width:46px; height:46px; margin:4px auto; } .sample ha-icon { margin:0 !important; } .shapes .sample { --s:50px; width:50px; height:50px; }
    .mine { grid-column:1/-1; display:grid; gap:3px; margin-top:6px; font-size:12.5px; min-width:180px; } .mine button { justify-content:flex-start; text-align:left; min-height:40px; padding:5px 10px; font-size:13px; line-height:1.2; } .mine button span:last-child { min-width:0; overflow-wrap:anywhere; } .dot { flex:none; width:14px; height:14px; border-radius:50%; background:var(--c); }
    .shapes,.two { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; } .two { grid-template-columns:1fr 1fr; } .two button { padding:6px 8px; font-size:12.5px; line-height:1.2; text-align:left; } .shapes button { min-height:72px; padding:2px; } .shapes img { width:64px; height:64px; object-fit:contain; }
    .swatches { display:flex; flex-wrap:wrap; gap:6px; align-items:center; } .swatches button { width:34px; min-height:34px; padding:0; border-radius:50%; border:2px solid var(--line); background:var(--c) !important; } .swatches button.active { border-color:var(--surface); box-shadow:0 0 0 2.5px var(--orange); } .swatches input { width:44px; min-height:34px; }
    .icons { display:grid; grid-template-columns:repeat(auto-fill,minmax(40px,1fr)); gap:4px; max-height:226px; overflow-y:auto; padding:2px; } .icons button { min-height:40px; padding:0; border-radius:11px; } .icons .auto { grid-column:1/-1; }
    .corner { position:absolute; right:10px; bottom:10px; display:flex; gap:6px; } .no3d { position:absolute; inset:0; display:grid; place-items:center; color:#fff; } .no3d[hidden] { display:none; }
    .hint { position:absolute; left:50%; top:10px; z-index:3; transform:translateX(-50%); display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center; width:max-content; max-width:calc(100% - 20px); padding:7px 8px 7px 16px; border:1px solid var(--line); border-radius:18px; background:var(--surface); box-shadow:0 14px 34px -14px rgba(0,0,0,.6); font-weight:600; } .hint button { min-height:38px; } .hint input { width:90px; }
    .empty { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:min(380px,calc(100% - 24px)); padding:20px; } .empty p { margin:8px 0 14px; }
    svg.plan .north circle { fill:color-mix(in srgb,var(--panel,#111) 80%,transparent); stroke:var(--line); } svg.plan .north path { fill:#e0483c; } svg.plan .north text { fill:var(--text); font-weight:700; text-anchor:middle; }
    .dial { display:flex; justify-content:center; } .dial svg { width:150px; height:150px; touch-action:none; cursor:grab; } .dial .ring { fill:var(--row,var(--soft)); stroke:var(--line); } .dial .house { fill:none; stroke:var(--muted); stroke-width:1.5; } .dial .top { fill:var(--muted); font-size:8px; text-anchor:middle; } .dial .pt { fill:var(--panel,var(--surface)); stroke:var(--line); } .dial .pt.n { fill:#e0483c; stroke:none; } .dial .lt { fill:var(--text); font-size:10px; font-weight:700; text-anchor:middle; } .dial .lt.n { fill:#fff; font-size:12px; }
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
    .chips,.homegroups ul { list-style:none; margin:0; padding:0; display:grid; gap:4px; } .chips li { display:flex; align-items:center; gap:8px; padding-left:10px; border:1px solid var(--line); border-radius:12px; } .chips span { flex:1; min-width:0; overflow-wrap:anywhere; } .chips .two { display:grid; } .chips small { color:var(--muted); font-size:12px; } .chips .round { min-height:38px; width:38px; border-color:transparent; background:transparent; } .homegroups { grid-column:1/-1; display:grid; gap:6px; margin-top:6px; font-size:12.5px; min-width:180px; } .homegroups li { display:flex; align-items:center; gap:7px; min-height:26px; } .homegroups li span { flex:1; min-width:0; overflow-wrap:anywhere; } .homegroups ha-icon { --mdc-icon-size:16px; color:var(--muted); }
    .filebtn { position:relative; display:inline-flex; align-items:center; gap:7px; min-height:44px; padding:0 13px; border:1px solid var(--line); border-radius:14px; background:var(--surface); cursor:pointer; } .filebtn input { position:absolute; inset:0; opacity:0; cursor:pointer; }
    @media(max-width:1250px) { .work { grid-template-columns:200px minmax(0,1fr) 244px; } }
    @media(max-width:1650px) { .views { grid-template-columns:1fr; grid-template-rows:1fr 1fr; } .work[data-mode=plan] .views,.work[data-mode=solid] .views { grid-template-rows:1fr; } }
    @media(max-width:900px) {
      .mine { display:none; }
      .setstart { bottom:68px; left:auto; right:10px; min-height:44px; }
      :host { height:auto; min-height:100%; } .work { display:flex; flex-direction:column; } .views { height:max(340px,54vh); order:0; } .views,.left,.right { flex:none; } .left { order:1; } .right { order:2; }
      .groups { display:flex; overflow-x:auto; padding-bottom:8px; margin-bottom:8px; border-bottom:1px solid var(--line); } .groups>button { flex:none; } .tools { display:flex; overflow-x:auto; } .tool { flex:none; width:92px; } .top .seg button span { display:none; } .top .floors { order:3; } .top .seg button { padding:0 11px; } .top,.end { gap:6px; }
    }
  `
		];
	}
};
j([T({ attribute: !1 })], $.prototype, "saved", void 0), j([T({ type: Number })], $.prototype, "revision", void 0), j([T({ attribute: !1 })], $.prototype, "states", void 0), j([T({ attribute: !1 })], $.prototype, "registry", void 0), j([T()], $.prototype, "language", void 0), j([T({ attribute: !1 })], $.prototype, "save", void 0), j([w()], $.prototype, "house", void 0), j([w()], $.prototype, "floorId", void 0), j([w()], $.prototype, "tool", void 0), j([w()], $.prototype, "selected", void 0), j([w()], $.prototype, "buttonId", void 0), j([w()], $.prototype, "group", void 0), j([w()], $.prototype, "search", void 0), j([w()], $.prototype, "mode", void 0), j([w()], $.prototype, "view", void 0), j([w()], $.prototype, "night", void 0), j([w()], $.prototype, "lampsOn", void 0), j([w()], $.prototype, "box", void 0), j([w()], $.prototype, "planSize", void 0), j([w()], $.prototype, "drawing", void 0), j([w()], $.prototype, "pointer", void 0), j([w()], $.prototype, "picker", void 0), j([w()], $.prototype, "notice", void 0), j([w()], $.prototype, "linking", void 0), j([w()], $.prototype, "conflict", void 0), j([w()], $.prototype, "busy", void 0), j([w()], $.prototype, "dirty", void 0), j([re(".solid")], $.prototype, "solid", void 0), j([re("svg.plan")], $.prototype, "plan", void 0), $ = j([_e("family-home-builder")], $);
export { $ as FamilyHomeBuilder };
