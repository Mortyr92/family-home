// src/house.ts
var e = .06, t = .18, n = () => Math.random().toString(36).slice(2, 10), r = (e, t = .01) => Math.round(e / t) * t, i = (e) => Math.round(e * 1e3) / 1e3, a = (e) => ({
	id: n(),
	name: e,
	height: 2.6,
	rooms: [],
	openings: [],
	lamps: [],
	items: [],
	roofs: []
}), o = {
	wall: "brick",
	color: "#a98577",
	frame: "#2c2e33",
	door: "#2f4f49"
}, s = (e) => ({
	version: 1,
	north: 0,
	outside: { ...o },
	floors: [a(e)]
}), c = (e) => !e?.floors?.some((e) => e.rooms.length), l = {
	window: {
		en: "Window",
		nl: "Raam",
		icon: "mdi:window-closed-variant",
		width: 1.4,
		height: 1.3,
		sill: .9
	},
	door: {
		en: "Door",
		nl: "Deur",
		icon: "mdi:door",
		width: .9,
		height: 2.1,
		sill: 0
	},
	glassdoor: {
		en: "Glass door",
		nl: "Glazen pui",
		icon: "mdi:door-sliding",
		width: 2.4,
		height: 2.2,
		sill: 0
	},
	gap: {
		en: "Open passage",
		nl: "Open doorgang",
		icon: "mdi:arch",
		width: 1.2,
		height: 2.2,
		sill: 0
	},
	garage: {
		en: "Garage door",
		nl: "Garagedeur",
		icon: "mdi:garage",
		width: 2.4,
		height: 2.1,
		sill: 0
	}
}, u = {
	shutter: {
		en: "Roller shutter",
		nl: "Rolluik",
		icon: "mdi:window-shutter"
	},
	blind: {
		en: "Blind",
		nl: "Rolgordijn",
		icon: "mdi:roller-shade"
	},
	curtain: {
		en: "Curtains",
		nl: "Gordijnen",
		icon: "mdi:curtains"
	},
	awning: {
		en: "Awning",
		nl: "Zonnescherm",
		icon: "mdi:storefront-outline"
	}
}, d = {
	spot: {
		en: "Ceiling spot",
		nl: "Inbouwspot",
		icon: "mdi:light-recessed",
		z: -.02,
		beam: 120,
		lumen: 450,
		length: 0
	},
	ceiling: {
		en: "Ceiling lamp",
		nl: "Plafondlamp",
		icon: "mdi:ceiling-light",
		z: -.1,
		beam: 180,
		lumen: 1200,
		length: 0
	},
	pendant: {
		en: "Hanging lamp",
		nl: "Hanglamp",
		icon: "mdi:ceiling-light-outline",
		z: 1.7,
		beam: 150,
		lumen: 900,
		length: 0
	},
	wall: {
		en: "Wall lamp",
		nl: "Wandlamp",
		icon: "mdi:wall-sconce",
		z: 1.8,
		beam: 180,
		lumen: 500,
		length: 0
	},
	floor: {
		en: "Floor lamp",
		nl: "Staande lamp",
		icon: "mdi:floor-lamp",
		z: 1.55,
		beam: 360,
		lumen: 700,
		length: 0
	},
	table: {
		en: "Table lamp",
		nl: "Tafellamp",
		icon: "mdi:lamp",
		z: 1,
		beam: 360,
		lumen: 400,
		length: 0
	},
	strip: {
		en: "LED strip",
		nl: "Ledstrip",
		icon: "mdi:led-strip-variant",
		z: -.05,
		beam: 180,
		lumen: 1200,
		length: 2
	}
}, f = {
	sofa: {
		en: "Sofa",
		nl: "Bank",
		icon: "mdi:sofa",
		w: 2.2,
		d: .95,
		h: .8,
		color: "#7d8a94"
	},
	armchair: {
		en: "Armchair",
		nl: "Fauteuil",
		icon: "mdi:sofa-single",
		w: .85,
		d: .85,
		h: .85,
		color: "#a4745a"
	},
	table: {
		en: "Table",
		nl: "Tafel",
		icon: "mdi:table-furniture",
		w: 1.8,
		d: .9,
		h: .75,
		color: "#a87f56"
	},
	coffee: {
		en: "Coffee table",
		nl: "Salontafel",
		icon: "mdi:table-picnic",
		w: 1.1,
		d: .6,
		h: .4,
		color: "#8f6a48"
	},
	oval: {
		en: "Oval table",
		nl: "Ovale tafel",
		icon: "mdi:ellipse-outline",
		w: 1.9,
		d: 1,
		h: .76,
		color: "#a87f56"
	},
	highchair: {
		en: "High chair",
		nl: "Kinderstoel",
		icon: "mdi:seat",
		w: .46,
		d: .55,
		h: .86,
		color: "#b9b7b0"
	},
	aquarium: {
		en: "Aquarium",
		nl: "Aquarium",
		icon: "mdi:fishbowl-outline",
		w: .75,
		d: .5,
		h: .7,
		color: "#4f8f4a"
	},
	chair: {
		en: "Chair",
		nl: "Stoel",
		icon: "mdi:chair-rolling",
		w: .45,
		d: .48,
		h: .88,
		color: "#5d5f63"
	},
	bed: {
		en: "Bed",
		nl: "Bed",
		icon: "mdi:bed",
		w: 1.6,
		d: 2.1,
		h: .55,
		color: "#dcd6cc"
	},
	cabinet: {
		en: "Cabinet",
		nl: "Kast",
		icon: "mdi:wardrobe",
		w: 1.2,
		d: .45,
		h: 2,
		color: "#d8d2c6"
	},
	sideboard: {
		en: "Sideboard",
		nl: "Dressoir",
		icon: "mdi:dresser",
		w: 1.8,
		d: .45,
		h: .55,
		color: "#8f6a48"
	},
	kitchen: {
		en: "Kitchen unit",
		nl: "Keukenblok",
		icon: "mdi:countertop",
		w: 2.4,
		d: .62,
		h: .92,
		color: "#e4e2dc"
	},
	tv: {
		en: "Television",
		nl: "Televisie",
		icon: "mdi:television",
		w: 1.3,
		d: .08,
		h: .75,
		color: "#1b1c20",
		device: !0
	},
	toilet: {
		en: "Toilet",
		nl: "Toilet",
		icon: "mdi:toilet",
		w: .4,
		d: .65,
		h: .42,
		color: "#f1f1ee"
	},
	island: {
		en: "Kitchen island",
		nl: "Kookeiland",
		icon: "mdi:countertop-outline",
		w: 1.8,
		d: .9,
		h: .92,
		color: "#6f4a30"
	},
	upper: {
		en: "Wall cabinet",
		nl: "Bovenkastje",
		icon: "mdi:cupboard-outline",
		w: 1.8,
		d: .35,
		h: .7,
		color: "#e4e2dc"
	},
	fridge: {
		en: "Fridge",
		nl: "Koelkast",
		icon: "mdi:fridge",
		w: .62,
		d: .65,
		h: 1.85,
		color: "#d7dadb",
		device: !0
	},
	desk: {
		en: "Desk",
		nl: "Bureau",
		icon: "mdi:desk",
		w: 1.4,
		d: .7,
		h: .75,
		color: "#c4a27a"
	},
	picture: {
		en: "Picture",
		nl: "Schilderij",
		icon: "mdi:image-frame",
		w: .9,
		d: .04,
		h: .65,
		color: "#6d8794"
	},
	sink: {
		en: "Washbasin",
		nl: "Wastafel",
		icon: "mdi:faucet",
		w: .7,
		d: .48,
		h: .85,
		color: "#f1f1ee"
	},
	bath: {
		en: "Bath",
		nl: "Bad",
		icon: "mdi:bathtub",
		w: 1.7,
		d: .75,
		h: .58,
		color: "#f1f1ee"
	},
	shower: {
		en: "Shower",
		nl: "Douche",
		icon: "mdi:shower",
		w: .9,
		d: .9,
		h: 2,
		color: "#cfdde2"
	},
	washer: {
		en: "Washing machine",
		nl: "Wasmachine",
		icon: "mdi:washing-machine",
		w: .6,
		d: .6,
		h: .85,
		color: "#eceded",
		device: !0
	},
	stairs: {
		en: "Stairs",
		nl: "Trap",
		icon: "mdi:stairs",
		w: .9,
		d: 2.6,
		h: 2.5,
		color: "#b08a62"
	},
	rug: {
		en: "Rug",
		nl: "Vloerkleed",
		icon: "mdi:rug",
		w: 2.4,
		d: 1.6,
		h: .02,
		color: "#b9a58c"
	},
	plant: {
		en: "Plant",
		nl: "Plant",
		icon: "mdi:flower",
		w: .45,
		d: .45,
		h: 1.1,
		color: "#4f7a4a"
	},
	tree: {
		en: "Tree",
		nl: "Boom",
		icon: "mdi:tree",
		w: 1.6,
		d: 1.6,
		h: 2.6,
		color: "#4a7244"
	},
	hedge: {
		en: "Hedge",
		nl: "Heg",
		icon: "mdi:grass",
		w: 3,
		d: .6,
		h: 1.2,
		color: "#3f6238"
	},
	car: {
		en: "Car",
		nl: "Auto",
		icon: "mdi:car-side",
		w: 1.8,
		d: 4.3,
		h: 1.45,
		color: "#5f7386"
	},
	block: {
		en: "Block",
		nl: "Blok",
		icon: "mdi:cube-outline",
		w: 1,
		d: 1,
		h: 1,
		color: "#b9b4aa"
	},
	device: {
		en: "Device button",
		nl: "Apparaatknop",
		icon: "mdi:gesture-tap-button",
		w: .3,
		d: .3,
		h: 1.3,
		color: "#4f7fb5",
		device: !0
	}
}, p = {
	planks: {
		en: "Parquet, top to bottom",
		nl: "Parket, van boven naar onder",
		color: "#a2745a"
	},
	slate: {
		en: "Dark tiles",
		nl: "Donkere tegels",
		color: "#4b4c50"
	},
	wood: {
		en: "Wood",
		nl: "Hout",
		color: "#b59a7a"
	},
	tile: {
		en: "Tiles",
		nl: "Tegels",
		color: "#c4c4c1"
	},
	carpet: {
		en: "Carpet",
		nl: "Tapijt",
		color: "#a39c92"
	},
	concrete: {
		en: "Concrete",
		nl: "Beton",
		color: "#a9a8a4"
	},
	grass: {
		en: "Grass",
		nl: "Gras",
		color: "#84966f"
	},
	paving: {
		en: "Paving",
		nl: "Bestrating",
		color: "#a19a90"
	}
}, m = (e) => e.reduce((t, [n, r], i) => {
	let [a, o] = e[(i + 1) % e.length];
	return t + n * o - a * r;
}, 0) / 2;
function h([e, t], n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function g(e) {
	let t = m(e);
	if (Math.abs(t) < 1e-6) return e[0] || [0, 0];
	let n = 0, r = 0;
	e.forEach(([t, i], a) => {
		let [o, s] = e[(a + 1) % e.length], c = t * s - o * i;
		n += (t + o) * c, r += (i + s) * c;
	});
	let i = [n / (6 * t), r / (6 * t)];
	return h(i, e) ? i : [(e[0][0] + e[1][0] + e[2][0]) / 3, (e[0][1] + e[1][1] + e[2][1]) / 3];
}
function _(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.rooms) {
		if (n.outdoor) continue;
		let e = Math.sign(m(n.points)) || 1;
		n.points.forEach((r, i) => {
			let a = n.points[(i + 1) % n.points.length], o = Math.hypot(a[0] - r[0], a[1] - r[1]);
			if (o < .02) return;
			let s = [(a[0] - r[0]) / o, (a[1] - r[1]) / o], c = -e;
			(s[0] < -1e-4 || Math.abs(s[0]) <= 1e-4 && s[1] < 0) && (s = [-s[0], -s[1]], c = -c);
			let l = -r[0] * s[1] + r[1] * s[0], u = [...t.values()].find((e) => Math.abs(e.dir[0] * s[1] - e.dir[1] * s[0]) < .004 && Math.abs(e.offset - l) < .03);
			u || t.set(`${t.size}`, u = {
				dir: s,
				offset: l,
				parts: []
			});
			let d = r[0] * u.dir[0] + r[1] * u.dir[1], f = a[0] * u.dir[0] + a[1] * u.dir[1];
			u.parts.push({
				from: Math.min(d, f),
				to: Math.max(d, f),
				side: c
			});
		});
	}
	let n = [];
	for (let { dir: e, offset: r, parts: a } of t.values()) {
		let t = [...new Set(a.flatMap((e) => [i(e.from), i(e.to)]))].sort((e, t) => e - t), o, s = () => {
			if (!o || o.to - o.from < .02) return;
			let t = (t) => [i(t * e[0] - r * e[1]), i(t * e[1] + r * e[0])];
			n.push({
				a: t(o.from),
				b: t(o.to),
				dir: e,
				length: o.to - o.from,
				exterior: o.exterior,
				out: [-e[1] * o.side, e[0] * o.side]
			});
		};
		for (let e = 0; e + 1 < t.length; e++) {
			let n = (t[e] + t[e + 1]) / 2, r = a.filter((e) => e.from - .005 < n && e.to + .005 > n);
			if (t[e + 1] - t[e] < .02) {
				o && r.length && (o.to = t[e + 1]);
				continue;
			}
			let i = new Set(r.map((e) => e.side)).size === 1, c = r[0]?.side ?? 1;
			r.length && o && o.to === t[e] && o.exterior === i && (!i || o.side === c) ? o.to = t[e + 1] : (s(), o = r.length ? {
				from: t[e],
				to: t[e + 1],
				exterior: i,
				side: c
			} : void 0);
		}
		s();
	}
	return n;
}
function v(e, [t, n], r = 0, i = .45) {
	let a;
	for (let o of e) {
		let e = (t - o.a[0]) * o.dir[0] + (n - o.a[1]) * o.dir[1], s = Math.min(r, o.length) / 2;
		if (e < -.3 || e > o.length + .3) continue;
		let c = Math.min(Math.max(e, s), o.length - s), l = o.a[0] + o.dir[0] * c, u = o.a[1] + o.dir[1] * c, d = Math.abs(-(t - o.a[0]) * o.dir[1] + (n - o.a[1]) * o.dir[0]);
		d <= i && (!a || d + Math.abs(e - c) * .5 < a.distance) && (a = {
			run: o,
			at: c,
			x: l,
			y: u,
			distance: d + Math.abs(e - c) * .5
		});
	}
	return a;
}
function y(e, t = _(e)) {
	return e.openings.flatMap((e) => {
		let n = v(t, [e.x, e.y], e.width);
		if (!n) return [];
		let r = Math.min(e.width, n.run.length - .04) / 2;
		return [{
			opening: e,
			run: n.run,
			from: n.at - r,
			to: n.at + r,
			x: n.x,
			y: n.y
		}];
	});
}
function b(t, n = e) {
	let r = Math.sign(m(t)) || 1, i = t.length;
	return t.map((e, a) => {
		let o = t[(a + i - 1) % i], s = t[(a + 1) % i], c = (e, t) => {
			let n = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1;
			return [-(t[1] - e[1]) / n * r, (t[0] - e[0]) / n * r];
		}, l = c(o, e), u = c(e, s), d = 1 + l[0] * u[0] + l[1] * u[1], f = n / Math.max(d, .3);
		return [e[0] + (l[0] + u[0]) * f, e[1] + (l[1] + u[1]) * f];
	});
}
function x(e) {
	let t = e.rooms.flatMap((e) => e.points);
	return t.length ? [
		Math.min(...t.map((e) => e[0])),
		Math.min(...t.map((e) => e[1])),
		Math.max(...t.map((e) => e[0])),
		Math.max(...t.map((e) => e[1]))
	] : [
		0,
		0,
		8,
		6
	];
}
function S(e) {
	let [t, r, a, o] = x({ rooms: e.rooms.filter((e) => !e.outdoor) }), s = a - t >= o - r;
	return {
		id: n(),
		kind: "gable",
		x: i((t + a) / 2),
		y: i((r + o) / 2),
		w: i(s ? a - t : o - r),
		d: i(s ? o - r : a - t),
		angle: s ? 0 : 90,
		pitch: 40,
		color: "#5a5d64"
	};
}
var C = {
	upper: 1.45,
	picture: 1.3,
	tv: .65
};
function w(e, [t, n], a = .1, o) {
	let s = e.rooms.filter((e) => e.id !== o).flatMap((e) => e.points), c = (e, t) => {
		let n = r(e, a), o = .12;
		for (let r of s) Math.abs(r[t] - e) < o && (o = Math.abs(r[t] - e), n = r[t]);
		return i(n);
	};
	return [c(t, 0), c(n, 1)];
}
var T = (e, t, n, r) => {
	let i = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1, a = (r[0] - n[0]) / i, o = (r[1] - n[1]) / i, s = (e - n[0]) * a + (t - n[1]) * o;
	return s > -.05 && s < i + .05 && Math.abs(-(e - n[0]) * o + (t - n[1]) * a) < .1;
};
function E(e, t) {
	let n = (e) => h([e.x, e.y], t.points);
	return {
		lamps: e.lamps.filter(n),
		items: e.items.filter(n),
		openings: e.openings.filter((e) => t.points.some((n, r) => T(e.x, e.y, n, t.points[(r + 1) % t.points.length])))
	};
}
function D(e, t, n, r, a) {
	let o = t.points[n], s = t.points[(n + 1) % t.points.length], c = [[...o], [...s]];
	for (let t of e.openings) T(t.x, t.y, ...c) && (t.x = i(t.x + r), t.y = i(t.y + a));
	for (let t of e.rooms) for (let e of t.points) T(e[0], e[1], ...c) && (e[0] = i(e[0] + r), e[1] = i(e[1] + a));
}
function O(e, t, n, r) {
	let [a, o] = t.points[n];
	for (let t of e.rooms) for (let e of t.points) Math.hypot(e[0] - a, e[1] - o) < .02 && (e[0] = i(r[0]), e[1] = i(r[1]));
}
function k(e) {
	let t = (t, n) => e ? n : t, r = (e, t, r, i, a, o, s = "#ece7de", c = !1) => ({
		id: n(),
		name: e,
		points: [
			[t, r],
			[t + i, r],
			[t + i, r + a],
			[t, r + a]
		],
		floor: o,
		wall: s,
		...c ? { outdoor: c } : {}
	}), i = (e, t, r, i = {}) => {
		let { width: a, height: o, sill: s } = l[e];
		return {
			id: n(),
			kind: e,
			x: t,
			y: r,
			width: a,
			height: o,
			sill: s,
			...i
		};
	}, s = (e, t, r, i = {}) => {
		let { z: a, beam: o, lumen: s, length: c } = d[e];
		return {
			id: n(),
			kind: e,
			x: t,
			y: r,
			z: a,
			beam: o,
			lumen: s,
			length: c,
			angle: 0,
			...i
		};
	}, c = (e, t, r, i = 0, a = {}) => {
		let { w: o, d: s, h: c, color: l } = f[e];
		return {
			id: n(),
			kind: e,
			x: t,
			y: r,
			w: o,
			d: s,
			h: c,
			color: l,
			angle: i,
			...a
		};
	}, u = {
		...a(t("Ground floor", "Begane grond")),
		rooms: [
			r(t("Living room", "Woonkamer"), 0, 0, 5.4, 4.6, "wood"),
			r(t("Kitchen", "Keuken"), 5.4, 0, 3.4, 4.6, "tile", "#e6e9e4"),
			r(t("Hall", "Hal"), 0, 4.6, 3.6, 2, "tile"),
			r(t("Toilet", "Toilet"), 3.6, 4.6, 1.4, 2, "tile", "#dfe7ea"),
			r(t("Office", "Werkkamer"), 5, 4.6, 3.8, 2, "wood", "#dde3dc"),
			r(t("Garden", "Tuin"), 0, -2.6, 8.8, 2.6, "grass", "#ece7de", !0)
		],
		openings: [
			i("glassdoor", 2.6, 0, { cover: { kind: "curtain" } }),
			i("window", 7.1, 0, { cover: { kind: "shutter" } }),
			i("window", 0, 2.3, {
				width: 1.8,
				cover: { kind: "shutter" }
			}),
			i("gap", 5.4, 1.6, { width: 1.6 }),
			i("door", 1.4, 4.6, { open: !0 }),
			i("door", 4.3, 4.6),
			i("door", 6, 4.6),
			i("door", 1.2, 6.6, { flip: !0 }),
			i("window", 6.9, 6.6, { cover: { kind: "blind" } })
		],
		lamps: [
			...[
				1.2,
				2.7,
				4.2
			].flatMap((e) => [1.2, 3.4].map((t) => s("spot", e, t))),
			s("floor", .45, .5),
			s("pendant", 7, 2.7),
			s("strip", 7.1, 4.2, {
				length: 2.6,
				z: 1.45,
				beam: 180
			}),
			s("ceiling", 1.8, 5.6),
			s("spot", 4.3, 5.6),
			s("ceiling", 6.9, 5.6),
			s("wall", 4.4, -.2, { angle: 270 })
		],
		items: [
			c("rug", 2.5, 2.5),
			c("sofa", 2.5, 3.9, 180),
			c("coffee", 2.5, 2.6),
			c("armchair", 4.5, 2.6, 90),
			c("sideboard", 4, .35, 0, { w: 1.5 }),
			c("plant", .45, 4.1),
			c("table", 7, 2.7, 0, { w: 1.6 }),
			c("chair", 6.6, 2.05),
			c("chair", 7.4, 2.05),
			c("chair", 6.6, 3.35, 180),
			c("chair", 7.4, 3.35, 180),
			c("kitchen", 7.1, 4.2, 180, { w: 3 }),
			c("toilet", 4.3, 6.1, 180),
			c("table", 7.9, 5.9, 0, {
				w: 1.4,
				d: .7
			}),
			c("chair", 7.9, 5.3),
			c("cabinet", 5.4, 6.2, 180, { w: .6 }),
			c("tree", 7.8, -1.6),
			c("tree", .9, -1.8, 0, {
				w: 1.2,
				d: 1.2,
				h: 1.9
			})
		]
	};
	return u.roofs = [{
		id: n(),
		kind: "gable",
		x: 4.4,
		y: 3.3,
		w: 8.8,
		d: 6.6,
		angle: 0,
		pitch: 38,
		color: "#5a5d64",
		chimney: !0
	}], {
		version: 1,
		north: 0,
		outside: { ...o },
		floors: [u]
	};
}
function A(e) {
	let t = e;
	if (t && Array.isArray(t.floors) && t.floors.length) return {
		version: 1,
		north: t.north || 0,
		outside: {
			...o,
			...t.outside
		},
		floors: t.floors.map((e) => ({
			...a(""),
			...e,
			rooms: (e.rooms || []).filter((e) => e.points?.length > 2),
			openings: e.openings || [],
			lamps: e.lamps || [],
			items: e.items || [],
			roofs: e.roofs || []
		}))
	};
}
export { y as C, w as D, r as E, _ as O, E as S, S as T, O as _, g as a, n as b, s as c, b as d, h as f, d as g, f as h, x as i, k as l, C as m, t as n, u as o, c as p, m as r, a as s, e as t, p as u, D as v, A as w, l as x, v as y };
