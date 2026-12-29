// src/items.ts
var e = (e, t, n, r, i, a, o, s = {}) => ({
	en: e,
	nl: t,
	icon: `mdi:${n}`,
	w: r,
	d: i,
	h: a,
	color: o,
	...s
}), t = !0, n = !0, r = !0, i = !0, a = !0, o = [
	"climate",
	"water_heater",
	"fan",
	"switch"
], s = {
	sofa: e("Sofa", "Bank", "sofa", 2.2, .95, .8, "#7d8a94", {
		wall: t,
		find: "couch zitbank"
	}),
	cornersofa: e("Corner sofa", "Hoekbank", "sofa-outline", 2.8, 1.9, .8, "#7d8a94", {
		wall: t,
		mirror: i,
		find: "lounge chaise"
	}),
	armchair: e("Armchair", "Fauteuil", "sofa-single", .85, .85, .85, "#a4745a", {
		wall: t,
		find: "leunstoel"
	}),
	pouf: e("Pouf", "Poef", "circle-slice-8", .55, .55, .42, "#b98a5e", { find: "hocker" }),
	coffee: e("Coffee table", "Salontafel", "table-picnic", 1.1, .6, .4, "#8f6a48"),
	roundcoffee: e("Round coffee table", "Ronde salontafel", "circle-outline", .85, .85, .4, "#8f6a48"),
	sidetable: e("Side table", "Bijzettafel", "table-furniture", .42, .42, .52, "#8f6a48"),
	tv: e("Television", "Televisie", "television", 1.3, .08, .75, "#1b1c20", {
		device: [
			"media_player",
			"switch",
			"remote"
		],
		wall: t,
		z: .65,
		open: n,
		find: "tv scherm"
	}),
	tvunit: e("TV unit", "Tv-meubel", "television-classic", 1.8, .42, .45, "#8f6a48", { wall: t }),
	sideboard: e("Sideboard", "Dressoir", "dresser", 1.8, .45, .55, "#8f6a48", { wall: t }),
	bookcase: e("Bookcase", "Boekenkast", "bookshelf", 1, .32, 2, "#b08a62", {
		wall: t,
		find: "boeken"
	}),
	cabinet: e("Cabinet", "Kast", "wardrobe", 1.2, .45, 2, "#d8d2c6", { wall: t }),
	fireplace: e("Fireplace", "Open haard", "fireplace", 1.4, .42, 1.15, "#d9d4ca", {
		device: r,
		wall: t,
		find: "haard schouw vuur"
	}),
	woodstove: e("Wood stove", "Houtkachel", "stove", .5, .45, .95, "#2c2d30", {
		device: r,
		wall: t,
		find: "pelletkachel haard"
	}),
	piano: e("Piano", "Piano", "piano", 1.5, .6, 1.2, "#26231f", { wall: t }),
	speaker: e("Speaker", "Luidspreker", "speaker", .25, .28, .95, "#2a2b2e", {
		device: ["media_player", "switch"],
		wall: t,
		find: "sonos box audio"
	}),
	aquarium: e("Aquarium", "Aquarium", "fishbowl-outline", .75, .5, .7, "#4f8f4a", { wall: t }),
	rug: e("Rug", "Vloerkleed", "rug", 2.4, 1.6, .02, "#b9a58c", {
		open: n,
		find: "tapijt karpet"
	}),
	roundrug: e("Round rug", "Rond vloerkleed", "circle-opacity", 2, 2, .02, "#b9a58c", { open: n }),
	table: e("Table", "Eettafel", "table-furniture", 1.8, .9, .75, "#a87f56", { find: "tafel" }),
	oval: e("Oval table", "Ovale tafel", "ellipse-outline", 1.9, 1, .76, "#a87f56"),
	roundtable: e("Round table", "Ronde tafel", "circle-double", 1.2, 1.2, .76, "#a87f56"),
	chair: e("Chair", "Stoel", "chair-rolling", .45, .48, .88, "#5d5f63", { find: "eetkamerstoel" }),
	bench: e("Bench", "Eetbankje", "bench-back", 1.5, .38, .46, "#a87f56"),
	barstool: e("Bar stool", "Barkruk", "seat-outline", .42, .42, .95, "#5a4a3c"),
	highchair: e("High chair", "Kinderstoel", "seat", .46, .55, .86, "#b9b7b0"),
	kitchen: e("Kitchen unit", "Keukenblok", "countertop", 2.4, .62, .92, "#e4e2dc", {
		wall: t,
		find: "aanrecht onderkast"
	}),
	basecabinet: e("Base cabinet", "Onderkast", "cupboard-outline", .6, .62, .92, "#e4e2dc", {
		wall: t,
		find: "keukenkast aanrecht"
	}),
	cornercabinet: e("Corner unit", "Hoekkast keuken", "vector-square", .95, .95, .92, "#e4e2dc", {
		wall: t,
		mirror: i
	}),
	island: e("Kitchen island", "Kookeiland", "countertop-outline", 1.8, .9, .92, "#6f4a30"),
	upper: e("Wall cabinet", "Bovenkastje", "cupboard", 1.8, .35, .7, "#e4e2dc", {
		wall: t,
		z: 1.45
	}),
	tallunit: e("Tall unit with ovens", "Hoge kast met oven", "toaster-oven", .6, .62, 2.1, "#e4e2dc", {
		device: r,
		wall: t,
		find: "magnetron oven"
	}),
	stove: e("Stove", "Fornuis", "stove", .6, .62, .92, "#c9cbcc", {
		device: r,
		wall: t,
		find: "kookplaat oven gas"
	}),
	hood: e("Extractor hood", "Afzuigkap", "kettle-steam-outline", .7, .48, .75, "#b5b8ba", {
		device: ["fan", "switch"],
		wall: t,
		z: 1.6,
		find: "wasemkap"
	}),
	fridge: e("Fridge", "Koelkast", "fridge", .62, .65, 1.85, "#d7dadb", {
		device: r,
		wall: t,
		find: "vriezer"
	}),
	sidebyside: e("American fridge", "Amerikaanse koelkast", "fridge-outline", .92, .72, 1.8, "#b9bdbf", {
		device: r,
		wall: t
	}),
	dishwasher: e("Dishwasher", "Vaatwasser", "dishwasher", .6, .62, .92, "#d7dadb", {
		device: r,
		wall: t,
		find: "afwasmachine"
	}),
	microwave: e("Microwave", "Magnetron", "microwave", .5, .36, .29, "#2f3134", {
		device: r,
		wall: t,
		z: .93
	}),
	coffeemaker: e("Coffee machine", "Koffiezetapparaat", "coffee-maker", .28, .38, .36, "#2c2d30", {
		device: r,
		wall: t,
		z: .93,
		find: "espresso"
	}),
	bed: e("Double bed", "Tweepersoonsbed", "bed", 1.6, 2.1, .55, "#dcd6cc", {
		wall: t,
		find: "bed boxspring"
	}),
	singlebed: e("Single bed", "Eenpersoonsbed", "bed-single", .9, 2.05, .5, "#a9bccb", { wall: t }),
	bunkbed: e("Bunk bed", "Stapelbed", "bunk-bed", 1, 2.05, 1.65, "#c49a6c", {
		wall: t,
		open: n
	}),
	crib: e("Crib", "Ledikant", "baby-bottle-outline", .65, 1.25, .9, "#f1efe9", {
		wall: t,
		open: n,
		find: "babybed"
	}),
	nightstand: e("Nightstand", "Nachtkastje", "dresser-outline", .45, .4, .5, "#a98560", { wall: t }),
	wardrobe: e("Wardrobe with sliding doors", "Schuifdeurkast", "wardrobe-outline", 2, .62, 2.2, "#e8e5de", {
		wall: t,
		find: "kledingkast"
	}),
	dresser: e("Chest of drawers", "Ladekast", "dresser", 1, .48, .9, "#e8e5de", {
		wall: t,
		find: "commode"
	}),
	vanity: e("Dressing table", "Kaptafel", "mirror-rectangle", 1, .42, 1.35, "#e8e5de", { wall: t }),
	toilet: e("Toilet", "Toilet", "toilet", .4, .65, .42, "#f1f1ee", {
		wall: t,
		find: "wc"
	}),
	walltoilet: e("Wall-hung toilet", "Hangend toilet", "toilet", .38, .55, .42, "#f1f1ee", {
		wall: t,
		find: "wc"
	}),
	sink: e("Washbasin", "Wastafel", "faucet", .7, .48, .85, "#f1f1ee", {
		wall: t,
		find: "wasbak lavabo"
	}),
	doublesink: e("Double washbasin", "Dubbele wastafel", "faucet-variant", 1.4, .48, .85, "#f1f1ee", { wall: t }),
	fountain: e("Small washbasin", "Fonteintje", "water-pump", .36, .24, .12, "#f1f1ee", {
		wall: t,
		z: .76
	}),
	bath: e("Bath", "Bad", "bathtub", 1.7, .75, .58, "#f1f1ee", { wall: t }),
	freebath: e("Freestanding bath", "Vrijstaand bad", "bathtub-outline", 1.7, .8, .6, "#f1f1ee"),
	shower: e("Shower", "Douche", "shower", .9, .9, 2, "#cfdde2", {
		wall: t,
		open: n
	}),
	walkin: e("Walk-in shower", "Inloopdouche", "shower-head", 1.4, .9, 2.1, "#cfdde2", {
		wall: t,
		open: n,
		mirror: i
	}),
	bathmirror: e("Mirror cabinet", "Spiegelkast", "mirror", .7, .15, .7, "#c7d6de", {
		wall: t,
		z: 1.2
	}),
	towelrail: e("Towel radiator", "Handdoek­radiator", "radiator", .5, .08, 1.2, "#eceded", {
		device: o,
		wall: t,
		z: .5,
		open: n
	}),
	washer: e("Washing machine", "Wasmachine", "washing-machine", .6, .6, .85, "#eceded", {
		device: r,
		wall: t
	}),
	dryer: e("Tumble dryer", "Wasdroger", "tumble-dryer", .6, .6, .85, "#eceded", {
		device: r,
		wall: t,
		find: "droger"
	}),
	laundrybasket: e("Laundry basket", "Wasmand", "basket-outline", .4, .4, .55, "#c8a97e"),
	desk: e("Desk", "Bureau", "desk", 1.4, .7, .75, "#c4a27a", { wall: t }),
	cornerdesk: e("Corner desk", "Hoekbureau", "vector-polyline", 1.8, 1.5, .75, "#c4a27a", {
		wall: t,
		mirror: i
	}),
	officechair: e("Office chair", "Bureaustoel", "chair-rolling", .62, .62, 1.1, "#2f3136"),
	monitor: e("Computer screen", "Computerscherm", "monitor", .62, .2, .46, "#1b1c20", {
		device: [
			"switch",
			"media_player",
			"binary_sensor",
			"device_tracker"
		],
		z: .75,
		open: n,
		find: "pc monitor"
	}),
	computer: e("Computer", "Computer", "desktop-tower", .22, .46, .46, "#2a2b2e", {
		device: r,
		find: "pc game server"
	}),
	printer: e("Printer", "Printer", "printer", .45, .38, .24, "#e2e3e3", {
		device: r,
		z: .75
	}),
	filecabinet: e("Filing cabinet", "Archiefkast", "file-cabinet", .46, .6, 1.3, "#9fa4a8", { wall: t }),
	whiteboard: e("Whiteboard", "Whiteboard", "bulletin-board", 1.5, .03, 1, "#f4f5f5", {
		wall: t,
		z: .95,
		open: n
	}),
	airco: e("Air conditioner (indoor unit)", "Airco (binnenunit)", "air-conditioner", .9, .23, .3, "#f4f5f5", {
		device: ["climate"],
		wall: t,
		z: 2.05,
		open: n,
		find: "airconditioning klimaat split"
	}),
	aircofloor: e("Floor air conditioner", "Airco (vloermodel)", "air-conditioner", .75, .25, .6, "#f4f5f5", {
		device: ["climate"],
		wall: t,
		find: "airconditioning klimaat"
	}),
	mobileairco: e("Portable air conditioner", "Mobiele airco", "air-purifier", .42, .38, .78, "#e9eaea", {
		device: [
			"climate",
			"switch",
			"fan"
		],
		find: "airconditioning"
	}),
	outdoorunit: e("Outdoor unit / heat pump", "Buitenunit / warmtepomp", "heat-pump-outline", .95, .36, .8, "#dcdedd", {
		device: [
			"climate",
			"water_heater",
			"sensor",
			"switch"
		],
		wall: t,
		find: "airco buitendeel"
	}),
	radiator: e("Radiator", "Radiator", "radiator", 1.2, .1, .6, "#f1f1ee", {
		device: o,
		wall: t,
		z: .12,
		find: "verwarming tado"
	}),
	columnradiator: e("Vertical radiator", "Designradiator", "radiator-disabled", .5, .09, 1.8, "#3a3c40", {
		device: o,
		wall: t,
		z: .15,
		find: "verwarming"
	}),
	thermostat: e("Thermostat", "Thermostaat", "thermostat", .11, .03, .11, "#f4f4f2", {
		device: ["climate", "sensor"],
		wall: t,
		z: 1.5,
		open: n,
		find: "tado nest"
	}),
	boiler: e("Central heating boiler", "Cv-ketel", "water-boiler", .45, .36, .75, "#eceded", {
		device: [
			"climate",
			"water_heater",
			"binary_sensor",
			"sensor",
			"switch"
		],
		wall: t,
		z: 1.2,
		find: "verwarming"
	}),
	watertank: e("Hot water tank", "Boilervat", "storage-tank", .6, .6, 1.6, "#e6e8e8", {
		device: [
			"water_heater",
			"sensor",
			"climate",
			"switch"
		],
		find: "boiler"
	}),
	heater: e("Electric heater", "Elektrische kachel", "radiator", .55, .2, .55, "#3a3c40", {
		device: ["climate", "switch"],
		find: "straalkachel"
	}),
	fan: e("Standing fan", "Ventilator (staand)", "fan", .42, .4, 1.3, "#e9eaea", {
		device: ["fan", "switch"],
		open: n
	}),
	ceilingfan: e("Ceiling fan", "Plafondventilator", "ceiling-fan", 1.3, 1.3, .36, "#a87f56", {
		device: ["fan", "switch"],
		top: a,
		open: n
	}),
	vent: e("Ventilation valve", "Ventilatierooster", "hvac", .18, .18, .04, "#f1f1ee", {
		device: [
			"fan",
			"sensor",
			"switch"
		],
		top: a,
		open: n,
		find: "wtw mv"
	}),
	ventunit: e("Ventilation unit", "Ventilatie-unit (WTW)", "hvac", .7, .55, .8, "#dfe1e2", {
		device: [
			"fan",
			"climate",
			"sensor",
			"switch"
		],
		wall: t,
		find: "mv box"
	}),
	purifier: e("Air purifier", "Luchtreiniger", "air-purifier", .32, .32, .6, "#eceded", {
		device: [
			"fan",
			"switch",
			"humidifier"
		],
		find: "luchtbevochtiger ontvochtiger"
	}),
	device: e("Device button", "Apparaatknop", "gesture-tap-button", .3, .3, 1.3, "#4f7fb5", {
		device: r,
		open: n,
		find: "knop entiteit"
	}),
	camera: e("Camera", "Camera", "cctv", .12, .2, .12, "#e9eaea", {
		device: [
			"camera",
			"binary_sensor",
			"switch"
		],
		wall: t,
		z: 2.3,
		open: n,
		find: "beveiliging"
	}),
	doorbell: e("Doorbell", "Deurbel", "doorbell-video", .07, .03, .16, "#2a2b2e", {
		device: [
			"event",
			"binary_sensor",
			"camera",
			"button"
		],
		wall: t,
		z: 1.25,
		open: n
	}),
	smoke: e("Smoke detector", "Rookmelder", "smoke-detector", .12, .12, .04, "#f4f4f2", {
		device: ["binary_sensor", "sensor"],
		top: a,
		open: n,
		find: "co melder"
	}),
	motion: e("Motion sensor", "Bewegingssensor", "motion-sensor", .07, .06, .09, "#f4f4f2", {
		device: ["binary_sensor"],
		wall: t,
		z: 2.2,
		open: n
	}),
	alarm: e("Alarm panel", "Alarmpaneel", "shield-home-outline", .16, .03, .12, "#f4f4f2", {
		device: ["alarm_control_panel"],
		wall: t,
		z: 1.4,
		open: n
	}),
	lightswitch: e("Light switch", "Lichtschakelaar", "light-switch", .08, .02, .08, "#f6f6f4", {
		device: [
			"light",
			"switch",
			"event",
			"scene"
		],
		wall: t,
		z: 1.05,
		open: n
	}),
	socket: e("Socket", "Stopcontact", "power-socket-de", .08, .02, .08, "#f6f6f4", {
		device: ["switch", "sensor"],
		wall: t,
		z: .3,
		open: n
	}),
	accesspoint: e("Wi-Fi access point", "Wifi-accesspoint", "access-point", .2, .2, .05, "#f4f4f2", {
		device: r,
		top: a,
		open: n,
		find: "wifi router omada"
	}),
	smartspeaker: e("Smart speaker", "Slimme speaker", "speaker-wireless", .13, .13, .17, "#4a4d52", {
		device: ["media_player", "assist_satellite"],
		z: .75,
		open: n,
		find: "google home alexa"
	}),
	tablet: e("Wall tablet", "Wandtablet", "tablet-dashboard", .27, .02, .18, "#1b1c20", {
		device: r,
		wall: t,
		z: 1.35,
		open: n
	}),
	robotvacuum: e("Robot vacuum", "Robotstofzuiger", "robot-vacuum", .34, .34, .1, "#2f3136", {
		device: ["vacuum"],
		open: n
	}),
	meterbox: e("Meter cupboard", "Groepenkast", "meter-electric", .4, .16, .6, "#dfe1e2", {
		device: r,
		wall: t,
		z: 1.2,
		find: "meterkast slimme meter"
	}),
	rack: e("Server rack", "Serverkast", "server-network", .6, .6, 1.1, "#26272a", {
		device: r,
		wall: t,
		find: "nas netwerk proxmox"
	}),
	battery: e("Home battery", "Thuisaccu", "home-battery-outline", .65, .2, 1, "#f1f2f2", {
		device: ["sensor", "switch"],
		wall: t,
		z: .2
	}),
	inverter: e("Solar inverter", "Omvormer", "solar-power-variant-outline", .4, .18, .5, "#e2e3e3", {
		device: ["sensor", "switch"],
		wall: t,
		z: 1.2
	}),
	solar: e("Solar panels", "Zonnepanelen", "solar-panel-large", 3.4, 1.75, .35, "#1d2a44", {
		device: ["sensor"],
		open: n,
		find: "zonnepaneel pv"
	}),
	charger: e("Charging station", "Laadpaal", "ev-station", .25, .2, 1.3, "#2f3136", {
		device: r,
		wall: t,
		find: "auto ev laden"
	}),
	picture: e("Picture", "Schilderij", "image-frame", .9, .04, .65, "#6d8794", {
		wall: t,
		z: 1.3,
		open: n,
		find: "foto lijst"
	}),
	mirror: e("Mirror", "Spiegel", "mirror", .6, .04, 1.5, "#c7d6de", {
		wall: t,
		z: .3,
		open: n
	}),
	plant: e("Plant", "Plant", "flower", .45, .45, 1.1, "#4f7a4a", { open: n }),
	palm: e("Large plant", "Grote kamerplant", "palm-tree", .7, .7, 1.9, "#4f7a4a", {
		open: n,
		find: "palm"
	}),
	vase: e("Vase with flowers", "Vaas met bloemen", "flower-tulip", .2, .2, .45, "#b65c6a", {
		z: .75,
		open: n
	}),
	clock: e("Clock", "Klok", "clock-outline", .32, .04, .32, "#f4f4f2", {
		wall: t,
		z: 1.8,
		open: n
	}),
	shelf: e("Wall shelf", "Wandplank", "bookshelf", 1, .22, .3, "#a87f56", {
		wall: t,
		z: 1.5,
		open: n
	}),
	coatrack: e("Coat rack", "Kapstok", "hanger", 1, .25, .7, "#a87f56", {
		wall: t,
		z: 1.25,
		open: n
	}),
	shoecabinet: e("Shoe cabinet", "Schoenenkast", "shoe-sneaker", .8, .28, 1, "#e8e5de", { wall: t }),
	candles: e("Candles", "Kaarsen", "candle", .25, .2, .28, "#f0e8d8", {
		device: ["light", "switch"],
		z: .75,
		open: n
	}),
	christmastree: e("Christmas tree", "Kerstboom", "pine-tree", 1.2, 1.2, 2, "#2f5a38", {
		device: ["light", "switch"],
		open: n,
		find: "kerst"
	}),
	stairs: e("Straight stairs", "Rechte trap", "stairs", .9, 2.6, 2.5, "#b08a62", { find: "trappen" }),
	cornerstairs: e("Stairs with a turn", "Trap met kwartslag", "stairs-up", 1.9, 2.2, 2.5, "#b08a62", {
		mirror: i,
		find: "bordes kwart"
	}),
	spiral: e("Spiral stairs", "Wenteltrap", "rotate-360", 1.6, 1.6, 2.6, "#b08a62", {
		open: n,
		mirror: i,
		find: "spiltrap"
	}),
	ladder: e("Ladder", "Ladder", "ladder", .5, .9, 2.5, "#c49a6c", {
		open: n,
		find: "vlizotrap"
	}),
	railing: e("Railing", "Balustrade", "fence", 2, .06, .95, "#3a3c40", {
		open: n,
		find: "hek leuning"
	}),
	glassrailing: e("Glass railing", "Glazen balustrade", "border-outside", 2, .05, .95, "#3a3c40", { open: n }),
	column: e("Column", "Kolom", "pillar", .25, .25, 2.6, "#ece7de", { find: "pilaar" }),
	roundcolumn: e("Round column", "Ronde kolom", "pillar", .28, .28, 2.6, "#ece7de"),
	beam: e("Beam", "Balk", "minus-thick", 3, .2, .22, "#8a6a4a", {
		top: a,
		find: "plafondbalk"
	}),
	lowwall: e("Low wall", "Half muurtje", "wall", 1.5, .12, 1.1, "#ece7de"),
	glasswall: e("Glass partition", "Glazen scheidingswand", "border-all-variant", 2, .06, 2.4, "#2c2e33", {
		open: n,
		find: "stalen pui"
	}),
	ductbox: e("Shaft", "Koker", "cube-outline", .4, .4, 2.6, "#ece7de", { wall: t }),
	block: e("Block", "Blok", "cube-outline", 1, 1, 1, "#b9b4aa"),
	toybox: e("Toy box", "Speelgoedkist", "toy-brick-outline", .8, .45, .45, "#d9a24a", { wall: t }),
	changing: e("Changing table", "Commode met aankleedkussen", "baby-carriage", .9, .55, .92, "#f1efe9", {
		wall: t,
		find: "baby"
	}),
	treadmill: e("Treadmill", "Loopband", "run", .8, 1.8, 1.35, "#2f3136", { device: r }),
	exercisebike: e("Exercise bike", "Hometrainer", "bicycle", .5, 1.1, 1.2, "#2f3136", {
		device: r,
		open: n,
		find: "fiets fitness"
	}),
	weights: e("Weight bench", "Fitnessbank", "dumbbell", 1.3, 1.3, 1.1, "#2f3136", { open: n }),
	billiard: e("Pool table", "Pooltafel", "billiards-rack", 2.4, 1.35, .8, "#2f6a4a", { find: "biljart" }),
	dogbed: e("Dog bed", "Hondenmand", "dog-side", .85, .65, .2, "#a08a72"),
	cattree: e("Cat tree", "Krabpaal", "cat", .55, .5, 1.45, "#cbb594", { open: n }),
	tree: e("Tree", "Boom", "tree", 1.6, 1.6, 2.6, "#4a7244", { open: n }),
	conifer: e("Conifer", "Conifeer", "pine-tree", 1.2, 1.2, 3, "#3a5f3c", {
		open: n,
		find: "spar den"
	}),
	shrub: e("Shrub", "Struik", "sprout", .9, .9, .8, "#557a45", { open: n }),
	hedge: e("Hedge", "Heg", "grass", 3, .6, 1.2, "#3f6238"),
	flowerbed: e("Flower bed", "Bloemperk", "flower-poppy", 2, .8, .45, "#b8577a", {
		open: n,
		find: "bloemen border"
	}),
	planter: e("Planter", "Plantenbak", "pot-mix-outline", 1, .45, .75, "#6a6d72", { find: "bloembak" }),
	gardenset: e("Garden table with chairs", "Tuinset", "table-chair", 2, 2, .88, "#8f7a62", {
		open: n,
		find: "tuintafel"
	}),
	loungeset: e("Lounge sofa (garden)", "Loungebank (tuin)", "sofa-outline", 2.4, 1.7, .7, "#6d6a66", { mirror: i }),
	parasol: e("Parasol", "Parasol", "umbrella-beach-outline", 2.8, 2.8, 2.5, "#d8cdb8", { open: n }),
	lounger: e("Sun lounger", "Ligbed", "beach", .7, 1.95, .75, "#c9b79a", { open: n }),
	gardenbench: e("Garden bench", "Tuinbank", "bench-back", 1.5, .6, .85, "#8f7a62", {
		wall: t,
		open: n
	}),
	bbq: e("Barbecue", "Barbecue", "grill-outline", 1.1, .55, 1.1, "#26272a", {
		device: ["sensor", "switch"],
		find: "bbq"
	}),
	firepit: e("Fire pit", "Vuurschaal", "campfire", .8, .8, .35, "#3a3430", { device: r }),
	pool: e("Swimming pool", "Zwembad", "pool", 6, 3, .12, "#4fa8c4", {
		device: [
			"climate",
			"sensor",
			"switch"
		],
		open: n
	}),
	hottub: e("Hot tub", "Jacuzzi", "hot-tub", 2, 2, .9, "#7a5a42", {
		device: [
			"climate",
			"switch",
			"sensor"
		],
		find: "spa bubbelbad"
	}),
	pond: e("Pond", "Vijver", "waves", 2.4, 1.6, .06, "#4a7a86", { open: n }),
	trampoline: e("Trampoline", "Trampoline", "circle-outline", 3, 3, .85, "#2f3136", { open: n }),
	swing: e("Swing", "Schommel", "human-child", 2.4, 1.6, 2.1, "#b08a62", { open: n }),
	sandbox: e("Sandbox", "Zandbak", "bucket-outline", 1.5, 1.5, .25, "#d9c08c", { open: n }),
	shed: e("Shed", "Tuinhuis", "home-variant-outline", 3, 2.4, 2.4, "#8a6f55", { find: "schuur berging" }),
	greenhouse: e("Greenhouse", "Kas", "greenhouse", 2.4, 1.9, 2.2, "#9aa3a6", { open: n }),
	pergola: e("Pergola", "Overkapping", "home-roof", 4, 3, 2.5, "#4a4d52", {
		open: n,
		over: !0,
		find: "veranda terrasoverkapping"
	}),
	glassroof: e("Glass canopy", "Glazen overkapping", "home-roof", 3, 2.5, .4, "#ece6cf", {
		wall: t,
		open: n,
		over: !0,
		z: 2.1,
		find: "glasdak afdak luifel dak carport"
	}),
	glassveranda: e("Glass veranda on posts", "Glazen veranda met palen", "home-roof", 4, 3, 2.6, "#4a4d52", {
		wall: t,
		open: n,
		over: !0,
		find: "glasdak terrasoverkapping dak serre"
	}),
	fence: e("Fence", "Schutting", "fence", 3, .08, 1.8, "#8a6f55", { find: "omheining" }),
	lowfence: e("Low fence", "Laag hek", "fence", 2, .06, .9, "#e4e2dc", { open: n }),
	gate: e("Gate", "Poort", "gate", 1.1, .08, 1.8, "#6a5542", {
		device: [
			"cover",
			"binary_sensor",
			"lock"
		],
		find: "tuinpoort"
	}),
	bins: e("Bins", "Kliko's", "trash-can-outline", 1.2, .65, 1.05, "#4a4d52", {
		wall: t,
		device: r,
		find: "afval container"
	}),
	mower: e("Robot mower", "Robotmaaier", "robot-mower", .45, .6, .26, "#3a3c40", {
		device: ["lawn_mower", "vacuum"],
		open: n
	}),
	rainbarrel: e("Rain barrel", "Regenton", "barrel", .6, .6, .95, "#4f6a52", {
		device: ["sensor"],
		wall: t
	}),
	car: e("Car", "Auto", "car-side", 1.8, 4.3, 1.45, "#5f7386", { device: [
		"device_tracker",
		"sensor",
		"binary_sensor",
		"lock",
		"climate"
	] }),
	van: e("Van", "Bus / camper", "van-utility", 2, 5.4, 2.4, "#dcdedd", { find: "bestelbus" }),
	bicycle: e("Bicycle", "Fiets", "bike", .55, 1.8, 1.05, "#3f6a86", {
		device: r,
		open: n
	}),
	motorbike: e("Motorbike", "Motor / scooter", "motorbike", .7, 2, 1.1, "#8a2f2a", { open: n }),
	workbench: e("Workbench", "Werkbank", "tools", 1.8, .65, .9, "#a98560", { wall: t }),
	rackshelves: e("Storage rack", "Stellingkast", "bookshelf", 1.2, .45, 1.9, "#7d8286", {
		wall: t,
		open: n,
		find: "opbergrek magazijn"
	}),
	freezer: e("Chest freezer", "Vrieskist", "fridge-industrial-outline", 1.1, .65, .85, "#eceded", {
		device: r,
		wall: t
	})
}, c = Object.fromEntries(Object.entries(s).filter(([, e]) => e.z).map(([e, t]) => [e, t.z])), l = .06, u = .18, d = () => Math.random().toString(36).slice(2, 10), f = (e, t = .01) => Math.round(e / t) * t, p = (e) => Math.round(e * 1e3) / 1e3, m = (e) => ({
	id: d(),
	name: e,
	height: 2.6,
	rooms: [],
	openings: [],
	lamps: [],
	items: [],
	roofs: []
}), h = {
	wall: "brick",
	color: "#a98577",
	frame: "#2c2e33",
	door: "#2f4f49"
}, g = (e) => ({
	version: 1,
	north: 0,
	outside: { ...h },
	floors: [m(e)]
}), _ = (e) => !e?.floors?.some((e) => e.rooms.length), v = {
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
	frontdoor: {
		en: "(Front) door with glass",
		nl: "(Voor)deur met glas",
		icon: "mdi:door-closed-lock",
		width: 1,
		height: 2.15,
		sill: 0
	},
	doubledoor: {
		en: "Double door",
		nl: "Dubbele deur",
		icon: "mdi:door-open",
		width: 1.6,
		height: 2.1,
		sill: 0
	},
	slidingdoor: {
		en: "Sliding door",
		nl: "Schuifdeur",
		icon: "mdi:door-sliding",
		width: .95,
		height: 2.1,
		sill: 0
	},
	french: {
		en: "French doors",
		nl: "Openslaande tuindeuren",
		icon: "mdi:door-sliding-open",
		width: 1.8,
		height: 2.2,
		sill: 0
	},
	gardendoor: {
		en: "Glass garden door (single)",
		nl: "Tuindeur / keukendeur (enkel)",
		icon: "mdi:door",
		width: .95,
		height: 2.15,
		sill: 0
	},
	glassdoor: {
		en: "Sliding glass door",
		nl: "Glazen pui / schuifpui",
		icon: "mdi:window-closed",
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
}, y = {
	shutter: {
		en: "Roller shutter",
		nl: "Rolluik",
		icon: "mdi:window-shutter",
		outside: !0,
		find: "rolluiken luik"
	},
	screen: {
		en: "Screen",
		nl: "Screen (doek buiten)",
		icon: "mdi:roller-shade",
		outside: !0,
		find: "zonwering ritsscreen"
	},
	awning: {
		en: "Awning",
		nl: "Zonnescherm",
		icon: "mdi:storefront-outline",
		outside: !0,
		find: "zonwering markies uitvalscherm"
	},
	curtain: {
		en: "Curtains",
		nl: "Gordijnen",
		icon: "mdi:curtains"
	},
	sheer: {
		en: "Net curtains",
		nl: "Vitrage",
		icon: "mdi:curtains-closed",
		find: "gordijn inbetween"
	},
	blind: {
		en: "Roller blind",
		nl: "Rolgordijn",
		icon: "mdi:roller-shade-closed",
		find: "verduistering"
	},
	pleated: {
		en: "Pleated blind",
		nl: "Plisségordijn",
		icon: "mdi:blinds-horizontal",
		find: "plisse duette vouwgordijn"
	},
	venetian: {
		en: "Venetian blind",
		nl: "Jaloezie",
		icon: "mdi:blinds",
		find: "lamellen luxaflex"
	},
	vertical: {
		en: "Vertical blind",
		nl: "Verticale lamellen",
		icon: "mdi:blinds-vertical",
		find: "lamelgordijn"
	}
}, b = (e) => e === "window" || e === "glassdoor" || e === "french" || e === "gardendoor", x = (e) => e === "window" || e === "french" || e === "gardendoor" || e === "frontdoor", S = (e) => e === "door" || e === "frontdoor" || e === "doubledoor" || e === "slidingdoor", C = (e) => b(e.kind) ? [e.cover, e.cover2] : [], w = (e, t) => ["cover", "cover2"].find((n) => e[n] && !!y[e[n].kind].outside === t), T = (e, t) => {
	let n = R({
		...e,
		openings: [...e.openings, t]
	}), r = n.find((e) => e.opening === t);
	return r && n.find((e) => e !== r && e.run === r.run && Math.min(e.to, r.to) - Math.max(e.from, r.from) > .1 && Math.min(e.opening.sill + e.opening.height, t.sill + t.height) - Math.max(e.opening.sill, t.sill) > .1)?.opening;
};
function E(e, t, n) {
	let r = w(e, t) || (e.cover ? "cover2" : "cover");
	n ? e[r] = {
		...w(e, t) ? e[r] : {},
		kind: n
	} : delete e[r];
}
var D = {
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
	},
	chandelier: {
		en: "Chandelier",
		nl: "Kroonluchter",
		icon: "mdi:chandelier",
		z: 1.75,
		beam: 360,
		lumen: 1400,
		length: 0
	},
	track: {
		en: "Track with spots",
		nl: "Railverlichting",
		icon: "mdi:track-light",
		z: -.12,
		beam: 60,
		lumen: 1500,
		length: 1.8
	},
	tube: {
		en: "Tube light",
		nl: "Tl-balk",
		icon: "mdi:lightbulb-fluorescent-tube-outline",
		z: -.08,
		beam: 180,
		lumen: 2500,
		length: 1.5
	},
	updown: {
		en: "Wall lamp up and down",
		nl: "Up-downlight",
		icon: "mdi:wall-sconce-flat-variant",
		z: 1.7,
		beam: 60,
		lumen: 500,
		length: 0
	},
	bollard: {
		en: "Garden lamp",
		nl: "Tuinpaal",
		icon: "mdi:outdoor-lamp",
		z: .6,
		beam: 360,
		lumen: 300,
		length: 0
	},
	string: {
		en: "String lights",
		nl: "Lichtslinger",
		icon: "mdi:string-lights",
		z: 2.3,
		beam: 360,
		lumen: 350,
		length: 4
	},
	column: {
		en: "Column lamp (up to 6 bulbs)",
		nl: "Zuillamp (tot 6 lampen)",
		icon: "mdi:floor-lamp-torchiere-variant",
		z: 1.25,
		beam: 360,
		lumen: 1200,
		length: 0
	}
};
function O(e) {
	if (e.kind !== "column") return [e];
	let t = e.parts?.length ? e.parts : [""], n = .06, r = Math.max(e.z - n * 2, .1) / t.length;
	return t.map((i, a) => ({
		...e,
		z: e.z - n - r * (a + .5),
		lumen: e.lumen / t.length,
		entity: i || e.entity,
		parts: void 0
	}));
}
var k = (e) => [...new Set([e.entity, ...e.kind === "column" && e.parts || []].filter((e) => !!e))], A = (e, t) => e.z ?? (s[e.kind]?.top ? Math.max(t - e.h, 0) : c[e.kind] ?? 0), j = (e) => e === "strip" || e === "track" || e === "tube" || e === "string", M = {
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
}, N = (e) => e.reduce((t, [n, r], i) => {
	let [a, o] = e[(i + 1) % e.length];
	return t + n * o - a * r;
}, 0) / 2;
function P([e, t], n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function F(e) {
	let t = N(e);
	if (Math.abs(t) < 1e-6) return e[0] || [0, 0];
	let n = 0, r = 0;
	e.forEach(([t, i], a) => {
		let [o, s] = e[(a + 1) % e.length], c = t * s - o * i;
		n += (t + o) * c, r += (i + s) * c;
	});
	let i = [n / (6 * t), r / (6 * t)];
	return P(i, e) ? i : [(e[0][0] + e[1][0] + e[2][0]) / 3, (e[0][1] + e[1][1] + e[2][1]) / 3];
}
function I(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.rooms) {
		if (n.outdoor) continue;
		let e = Math.sign(N(n.points)) || 1;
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
	for (let { dir: e, offset: r, parts: i } of t.values()) {
		let t = [...new Set(i.flatMap((e) => [p(e.from), p(e.to)]))].sort((e, t) => e - t), a, o = () => {
			if (!a || a.to - a.from < .02) return;
			let t = (t) => [p(t * e[0] - r * e[1]), p(t * e[1] + r * e[0])];
			n.push({
				a: t(a.from),
				b: t(a.to),
				dir: e,
				length: a.to - a.from,
				exterior: a.exterior,
				out: [-e[1] * a.side, e[0] * a.side]
			});
		};
		for (let e = 0; e + 1 < t.length; e++) {
			let n = (t[e] + t[e + 1]) / 2, r = i.filter((e) => e.from - .005 < n && e.to + .005 > n);
			if (t[e + 1] - t[e] < .02) {
				a && r.length && (a.to = t[e + 1]);
				continue;
			}
			let s = new Set(r.map((e) => e.side)).size === 1, c = r[0]?.side ?? 1;
			r.length && a && a.to === t[e] && a.exterior === s && (!s || a.side === c) ? a.to = t[e + 1] : (o(), a = r.length ? {
				from: t[e],
				to: t[e + 1],
				exterior: s,
				side: c
			} : void 0);
		}
		o();
	}
	return n;
}
function L(e, [t, n], r = 0, i = .45) {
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
function R(e, t = I(e)) {
	return e.openings.flatMap((e) => {
		let n = L(t, [e.x, e.y], e.width);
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
function z(e, t = l) {
	let n = Math.sign(N(e)) || 1, r = e.length;
	return e.map((i, a) => {
		let o = e[(a + r - 1) % r], s = e[(a + 1) % r], c = (e, t) => {
			let r = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1;
			return [-(t[1] - e[1]) / r * n, (t[0] - e[0]) / r * n];
		}, l = c(o, i), u = c(i, s), d = 1 + l[0] * u[0] + l[1] * u[1], f = t / Math.max(d, .3);
		return [i[0] + (l[0] + u[0]) * f, i[1] + (l[1] + u[1]) * f];
	});
}
function B(e) {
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
function V(e) {
	let [t, n, r, i] = B({ rooms: e.rooms.filter((e) => !e.outdoor) }), a = r - t >= i - n;
	return {
		id: d(),
		kind: "gable",
		x: p((t + r) / 2),
		y: p((n + i) / 2),
		w: p(a ? r - t : i - n),
		d: p(a ? i - n : r - t),
		angle: a ? 0 : 90,
		pitch: 40,
		color: "#5a5d64"
	};
}
function H(e, [t, n], r = .1, i) {
	let a = e.rooms.filter((e) => e.id !== i).flatMap((e) => e.points), o = (e, t) => {
		let n = f(e, r), i = .12;
		for (let r of a) Math.abs(r[t] - e) < i && (i = Math.abs(r[t] - e), n = r[t]);
		return p(n);
	};
	return [o(t, 0), o(n, 1)];
}
var U = (e, t, n, r) => {
	let i = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1, a = (r[0] - n[0]) / i, o = (r[1] - n[1]) / i, s = (e - n[0]) * a + (t - n[1]) * o;
	return s > -.05 && s < i + .05 && Math.abs(-(e - n[0]) * o + (t - n[1]) * a) < .1;
};
function W(e, t) {
	let n = (e) => P([e.x, e.y], t.points);
	return {
		lamps: e.lamps.filter(n),
		items: e.items.filter(n),
		openings: e.openings.filter((e) => t.points.some((n, r) => U(e.x, e.y, n, t.points[(r + 1) % t.points.length])))
	};
}
function G(e, t, n, r, i) {
	let a = t.points[n], o = t.points[(n + 1) % t.points.length], s = [[...a], [...o]];
	for (let t of e.openings) U(t.x, t.y, ...s) && (t.x = p(t.x + r), t.y = p(t.y + i));
	for (let t of e.rooms) for (let e of t.points) U(e[0], e[1], ...s) && (e[0] = p(e[0] + r), e[1] = p(e[1] + i));
}
function K(e, t, n, r) {
	let [i, a] = t.points[n];
	for (let t of e.rooms) for (let e of t.points) Math.hypot(e[0] - i, e[1] - a) < .02 && (e[0] = p(r[0]), e[1] = p(r[1]));
}
function q(e) {
	let t = (t, n) => e ? n : t, n = (e, t, n, r, i, a, o = "#ece7de", s = !1) => ({
		id: d(),
		name: e,
		points: [
			[t, n],
			[t + r, n],
			[t + r, n + i],
			[t, n + i]
		],
		floor: a,
		wall: o,
		...s ? { outdoor: s } : {}
	}), r = (e, t, n, r = {}) => {
		let { width: i, height: a, sill: o } = v[e];
		return {
			id: d(),
			kind: e,
			x: t,
			y: n,
			width: i,
			height: a,
			sill: o,
			...r
		};
	}, i = (e, t, n, r = {}) => {
		let { z: i, beam: a, lumen: o, length: s } = D[e];
		return {
			id: d(),
			kind: e,
			x: t,
			y: n,
			z: i,
			beam: a,
			lumen: o,
			length: s,
			angle: 0,
			...r
		};
	}, a = (e, t, n, r = 0, i = {}) => {
		let { w: a, d: o, h: c, color: l } = s[e];
		return {
			id: d(),
			kind: e,
			x: t,
			y: n,
			w: a,
			d: o,
			h: c,
			color: l,
			angle: r,
			...i
		};
	}, o = {
		...m(t("Ground floor", "Begane grond")),
		rooms: [
			n(t("Living room", "Woonkamer"), 0, 0, 5.4, 4.6, "wood"),
			n(t("Kitchen", "Keuken"), 5.4, 0, 3.4, 4.6, "tile", "#e6e9e4"),
			n(t("Hall", "Hal"), 0, 4.6, 3.6, 2, "tile"),
			n(t("Toilet", "Toilet"), 3.6, 4.6, 1.4, 2, "tile", "#dfe7ea"),
			n(t("Office", "Werkkamer"), 5, 4.6, 3.8, 2, "wood", "#dde3dc"),
			n(t("Garden", "Tuin"), 0, -2.6, 8.8, 2.6, "grass", "#ece7de", !0)
		],
		openings: [
			r("glassdoor", 2.6, 0, {
				cover: { kind: "curtain" },
				cover2: { kind: "awning" }
			}),
			r("window", 7.1, 0, { cover: { kind: "shutter" } }),
			r("window", 0, 2.3, {
				width: 1.8,
				cover: { kind: "shutter" }
			}),
			r("gap", 5.4, 1.6, { width: 1.6 }),
			r("door", 1.4, 4.6, { open: !0 }),
			r("door", 4.3, 4.6),
			r("door", 6, 4.6),
			r("frontdoor", 1.2, 6.6, { flip: !0 }),
			r("window", 6.9, 6.6, { cover: { kind: "blind" } })
		],
		lamps: [
			...[
				1.2,
				2.7,
				4.2
			].flatMap((e) => [1.2, 3.4].map((t) => i("spot", e, t))),
			i("floor", .45, .5),
			i("pendant", 7, 2.7),
			i("strip", 7.1, 4.2, {
				length: 2.6,
				z: 1.45,
				beam: 180
			}),
			i("ceiling", 1.8, 5.6),
			i("spot", 4.3, 5.6),
			i("ceiling", 6.9, 5.6),
			i("wall", 4.4, -.2, { angle: 270 })
		],
		items: [
			a("rug", 2.5, 2.5),
			a("sofa", 2.5, 3.9, 180),
			a("coffee", 2.5, 2.6),
			a("armchair", 4.5, 2.6, 90),
			a("sideboard", 4, .35, 0, { w: 1.5 }),
			a("plant", .45, 4.1),
			a("airco", 3, 4.42, 180),
			a("table", 7, 2.7, 0, { w: 1.6 }),
			a("chair", 6.6, 2.05),
			a("chair", 7.4, 2.05),
			a("chair", 6.6, 3.35, 180),
			a("chair", 7.4, 3.35, 180),
			a("kitchen", 7.1, 4.2, 180, { w: 3 }),
			a("toilet", 4.3, 6.1, 180),
			a("table", 7.9, 5.9, 0, {
				w: 1.4,
				d: .7
			}),
			a("chair", 7.9, 5.3),
			a("cabinet", 5.4, 6.2, 180, { w: .6 }),
			a("tree", 7.8, -1.6),
			a("tree", .9, -1.8, 0, {
				w: 1.2,
				d: 1.2,
				h: 1.9
			})
		]
	};
	return o.roofs = [{
		id: d(),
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
		outside: { ...h },
		floors: [o]
	};
}
function J(e) {
	let t = e;
	if (t && Array.isArray(t.floors) && t.floors.length) return {
		version: 1,
		north: t.north || 0,
		...t.groups?.length ? { groups: t.groups } : {},
		...t.names === !1 ? { names: !1 } : {},
		outside: {
			...h,
			...t.outside
		},
		floors: t.floors.map((e) => ({
			...m(""),
			...e,
			rooms: (e.rooms || []).filter((e) => e.points?.length > 2),
			openings: e.openings || [],
			lamps: e.lamps || [],
			items: e.items || [],
			roofs: e.roofs || []
		}))
	};
}
export { W as A, k as C, L as D, G as E, E as F, H as I, I as L, J as M, V as N, d as O, f as P, s as R, j as S, K as T, T as _, B as a, S as b, F as c, C as d, m as f, b as g, M as h, A as i, R as j, v as k, y as l, q as m, u as n, O as o, g as p, N as r, x as s, l as t, w as u, z as v, D as w, _ as x, P as y };
