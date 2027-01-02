// Everything that can be put in the house, apart from rooms, doors, windows and lamps. How it looks is in furniture.ts.

export type ItemKind = {
  en: string; nl: string; icon: string; w: number; d: number; h: number; color: string;
  /** Has a device of Home Assistant; a list says which kinds of devices fit. */
  device?: true | string[];
  /** Goes with its back against a wall. */ wall?: true;
  /** The height of its underside above the floor. */ z?: number;
  /** Hangs from the ceiling. */ top?: true;
  /** Light goes through or around it. */ open?: true;
  /** Hangs over other things. */ over?: true;
  /** Is different when mirrored. */ mirror?: true;
  /** Other words to find it by. */ find?: string;
};
const item = (en: string, nl: string, icon: string, w: number, d: number, h: number, color: string, more: Partial<ItemKind> = {}): ItemKind => ({ en, nl, icon: `mdi:${icon}`, w, d, h, color, ...more });
const wall = true as const, open = true as const, device = true as const, mirror = true as const, top = true as const;
const climate = ["climate", "water_heater", "fan", "switch"];

export const itemKinds: Record<string, ItemKind> = {
  /* Living room */
  sofa: item("Sofa", "Bank", "sofa", 2.2, 0.95, 0.8, "#7d8a94", { wall, find: "couch zitbank" }),
  cornersofa: item("Corner sofa", "Hoekbank", "sofa-outline", 2.8, 1.9, 0.8, "#7d8a94", { wall, mirror, find: "lounge chaise" }),
  armchair: item("Armchair", "Fauteuil", "sofa-single", 0.85, 0.85, 0.85, "#a4745a", { wall, find: "leunstoel" }),
  pouf: item("Pouf", "Poef", "circle-slice-8", 0.55, 0.55, 0.42, "#b98a5e", { find: "hocker" }),
  coffee: item("Coffee table", "Salontafel", "table-picnic", 1.1, 0.6, 0.4, "#8f6a48"),
  roundcoffee: item("Round coffee table", "Ronde salontafel", "circle-outline", 0.85, 0.85, 0.4, "#8f6a48"),
  sidetable: item("Side table", "Bijzettafel", "table-furniture", 0.42, 0.42, 0.52, "#8f6a48"),
  tv: item("Television", "Televisie", "television", 1.3, 0.08, 0.75, "#1b1c20", { device: ["media_player", "switch", "remote"], wall, z: 0.65, open, find: "tv scherm" }),
  tvunit: item("TV unit", "Tv-meubel", "television-classic", 1.8, 0.42, 0.45, "#8f6a48", { wall }),
  sideboard: item("Sideboard", "Dressoir", "dresser", 1.8, 0.45, 0.55, "#8f6a48", { wall }),
  bookcase: item("Bookcase", "Boekenkast", "bookshelf", 1, 0.32, 2, "#b08a62", { wall, find: "boeken" }),
  cabinet: item("Cabinet", "Kast", "wardrobe", 1.2, 0.45, 2, "#d8d2c6", { wall }),
  fireplace: item("Fireplace", "Open haard", "fireplace", 1.4, 0.42, 1.15, "#d9d4ca", { device, wall, find: "haard schouw vuur" }),
  woodstove: item("Wood stove", "Houtkachel", "stove", 0.5, 0.45, 0.95, "#2c2d30", { device, wall, find: "pelletkachel haard" }),
  piano: item("Piano", "Piano", "piano", 1.5, 0.6, 1.2, "#26231f", { wall }),
  speaker: item("Speaker", "Luidspreker", "speaker", 0.25, 0.28, 0.95, "#2a2b2e", { device: ["media_player", "switch"], wall, find: "sonos box audio" }),
  aquarium: item("Aquarium", "Aquarium", "fishbowl-outline", 0.75, 0.5, 0.7, "#4f8f4a", { wall }),
  rug: item("Rug", "Vloerkleed", "rug", 2.4, 1.6, 0.02, "#b9a58c", { open, find: "tapijt karpet" }),
  roundrug: item("Round rug", "Rond vloerkleed", "circle-opacity", 2, 2, 0.02, "#b9a58c", { open }),

  /* Dining */
  table: item("Table", "Eettafel", "table-furniture", 1.8, 0.9, 0.75, "#a87f56", { find: "tafel" }),
  oval: item("Oval table", "Ovale tafel", "ellipse-outline", 1.9, 1, 0.76, "#a87f56"),
  roundtable: item("Round table", "Ronde tafel", "circle-double", 1.2, 1.2, 0.76, "#a87f56"),
  chair: item("Chair", "Stoel", "chair-rolling", 0.45, 0.48, 0.88, "#5d5f63", { find: "eetkamerstoel" }),
  bench: item("Bench", "Eetbankje", "bench-back", 1.5, 0.38, 0.46, "#a87f56"),
  barstool: item("Bar stool", "Barkruk", "seat-outline", 0.42, 0.42, 0.95, "#5a4a3c"),
  highchair: item("High chair", "Kinderstoel", "seat", 0.46, 0.55, 0.86, "#b9b7b0"),

  /* Kitchen */
  kitchen: item("Kitchen unit", "Keukenblok", "countertop", 2.4, 0.62, 0.92, "#e4e2dc", { wall, find: "aanrecht onderkast" }),
  basecabinet: item("Base cabinet", "Onderkast", "cupboard-outline", 0.6, 0.62, 0.92, "#e4e2dc", { wall, find: "keukenkast aanrecht" }),
  cornercabinet: item("Corner unit", "Hoekkast keuken", "vector-square", 0.95, 0.95, 0.92, "#e4e2dc", { wall, mirror }),
  island: item("Kitchen island", "Kookeiland", "countertop-outline", 1.8, 0.9, 0.92, "#6f4a30"),
  upper: item("Wall cabinet", "Bovenkastje", "cupboard", 1.8, 0.35, 0.7, "#e4e2dc", { wall, z: 1.45 }),
  tallunit: item("Tall unit with ovens", "Hoge kast met oven", "toaster-oven", 0.6, 0.62, 2.1, "#e4e2dc", { device, wall, find: "magnetron oven" }),
  stove: item("Stove", "Fornuis", "stove", 0.6, 0.62, 0.92, "#c9cbcc", { device, wall, find: "kookplaat oven gas" }),
  hood: item("Extractor hood", "Afzuigkap", "kettle-steam-outline", 0.7, 0.48, 0.75, "#b5b8ba", { device: ["fan", "switch"], wall, z: 1.6, find: "wasemkap" }),
  fridge: item("Fridge", "Koelkast", "fridge", 0.62, 0.65, 1.85, "#d7dadb", { device, wall, find: "vriezer" }),
  sidebyside: item("American fridge", "Amerikaanse koelkast", "fridge-outline", 0.92, 0.72, 1.8, "#b9bdbf", { device, wall }),
  dishwasher: item("Dishwasher", "Vaatwasser", "dishwasher", 0.6, 0.62, 0.92, "#d7dadb", { device, wall, find: "afwasmachine" }),
  microwave: item("Microwave", "Magnetron", "microwave", 0.5, 0.36, 0.29, "#2f3134", { device, wall, z: 0.93 }),
  coffeemaker: item("Coffee machine", "Koffiezetapparaat", "coffee-maker", 0.28, 0.38, 0.36, "#2c2d30", { device, wall, z: 0.93, find: "espresso" }),

  /* Bedroom */
  bed: item("Double bed", "Tweepersoonsbed", "bed", 1.6, 2.1, 0.55, "#dcd6cc", { wall, find: "bed boxspring" }),
  singlebed: item("Single bed", "Eenpersoonsbed", "bed-single", 0.9, 2.05, 0.5, "#a9bccb", { wall }),
  bunkbed: item("Bunk bed", "Stapelbed", "bunk-bed", 1, 2.05, 1.65, "#c49a6c", { wall, open }),
  crib: item("Crib", "Ledikant", "baby-bottle-outline", 0.65, 1.25, 0.9, "#f1efe9", { wall, open, find: "babybed" }),
  nightstand: item("Nightstand", "Nachtkastje", "dresser-outline", 0.45, 0.4, 0.5, "#a98560", { wall }),
  wardrobe: item("Wardrobe with sliding doors", "Schuifdeurkast", "wardrobe-outline", 2, 0.62, 2.2, "#e8e5de", { wall, find: "kledingkast" }),
  dresser: item("Chest of drawers", "Ladekast", "dresser", 1, 0.48, 0.9, "#e8e5de", { wall, find: "commode" }),
  vanity: item("Dressing table", "Kaptafel", "mirror-rectangle", 1, 0.42, 1.35, "#e8e5de", { wall }),

  /* Bathroom and laundry */
  toilet: item("Toilet", "Toilet", "toilet", 0.4, 0.65, 0.42, "#f1f1ee", { wall, find: "wc" }),
  walltoilet: item("Wall-hung toilet", "Hangend toilet", "toilet", 0.38, 0.55, 0.42, "#f1f1ee", { wall, find: "wc" }),
  sink: item("Washbasin", "Wastafel", "faucet", 0.7, 0.48, 0.85, "#f1f1ee", { wall, find: "wasbak lavabo" }),
  doublesink: item("Double washbasin", "Dubbele wastafel", "faucet-variant", 1.4, 0.48, 0.85, "#f1f1ee", { wall }),
  fountain: item("Small washbasin", "Fonteintje", "water-pump", 0.36, 0.24, 0.12, "#f1f1ee", { wall, z: 0.76 }),
  bath: item("Bath", "Bad", "bathtub", 1.7, 0.75, 0.58, "#f1f1ee", { wall }),
  freebath: item("Freestanding bath", "Vrijstaand bad", "bathtub-outline", 1.7, 0.8, 0.6, "#f1f1ee"),
  shower: item("Shower", "Douche", "shower", 0.9, 0.9, 2, "#cfdde2", { wall, open }),
  walkin: item("Walk-in shower", "Inloopdouche", "shower-head", 1.4, 0.9, 2.1, "#cfdde2", { wall, open, mirror }),
  bathmirror: item("Mirror cabinet", "Spiegelkast", "mirror", 0.7, 0.15, 0.7, "#c7d6de", { wall, z: 1.2 }),
  towelrail: item("Towel radiator", "Handdoek\u00adradiator", "radiator", 0.5, 0.08, 1.2, "#eceded", { device: climate, wall, z: 0.5, open }),
  washer: item("Washing machine", "Wasmachine", "washing-machine", 0.6, 0.6, 0.85, "#eceded", { device, wall }),
  dryer: item("Tumble dryer", "Wasdroger", "tumble-dryer", 0.6, 0.6, 0.85, "#eceded", { device, wall, find: "droger" }),
  laundrybasket: item("Laundry basket", "Wasmand", "basket-outline", 0.4, 0.4, 0.55, "#c8a97e"),

  /* Office */
  desk: item("Desk", "Bureau", "desk", 1.4, 0.7, 0.75, "#c4a27a", { wall }),
  cornerdesk: item("Corner desk", "Hoekbureau", "vector-polyline", 1.8, 1.5, 0.75, "#c4a27a", { wall, mirror }),
  officechair: item("Office chair", "Bureaustoel", "chair-rolling", 0.62, 0.62, 1.1, "#2f3136"),
  monitor: item("Computer screen", "Computerscherm", "monitor", 0.62, 0.2, 0.46, "#1b1c20", { device: ["switch", "media_player", "binary_sensor", "device_tracker"], z: 0.75, open, find: "pc monitor" }),
  computer: item("Computer", "Computer", "desktop-tower", 0.22, 0.46, 0.46, "#2a2b2e", { device, find: "pc game server" }),
  printer: item("Printer", "Printer", "printer", 0.45, 0.38, 0.24, "#e2e3e3", { device, z: 0.75 }),
  filecabinet: item("Filing cabinet", "Archiefkast", "file-cabinet", 0.46, 0.6, 1.3, "#9fa4a8", { wall }),
  whiteboard: item("Whiteboard", "Whiteboard", "bulletin-board", 1.5, 0.03, 1, "#f4f5f5", { wall, z: 0.95, open }),

  /* Climate */
  airco: item("Air conditioner (indoor unit)", "Airco (binnenunit)", "air-conditioner", 0.9, 0.23, 0.3, "#f4f5f5", { device: ["climate"], wall, z: 2.05, open, find: "airconditioning klimaat split" }),
  aircofloor: item("Floor air conditioner", "Airco (vloermodel)", "air-conditioner", 0.75, 0.25, 0.6, "#f4f5f5", { device: ["climate"], wall, find: "airconditioning klimaat" }),
  mobileairco: item("Portable air conditioner", "Mobiele airco", "air-purifier", 0.42, 0.38, 0.78, "#e9eaea", { device: ["climate", "switch", "fan"], find: "airconditioning" }),
  outdoorunit: item("Outdoor unit / heat pump", "Buitenunit / warmtepomp", "heat-pump-outline", 0.95, 0.36, 0.8, "#dcdedd", { device: ["climate", "water_heater", "sensor", "switch"], wall, find: "airco buitendeel" }),
  radiator: item("Radiator", "Radiator", "radiator", 1.2, 0.1, 0.6, "#f1f1ee", { device: climate, wall, z: 0.12, find: "verwarming tado" }),
  columnradiator: item("Vertical radiator", "Designradiator", "radiator-disabled", 0.5, 0.09, 1.8, "#3a3c40", { device: climate, wall, z: 0.15, find: "verwarming" }),
  thermostat: item("Thermostat", "Thermostaat", "thermostat", 0.11, 0.03, 0.11, "#f4f4f2", { device: ["climate", "sensor"], wall, z: 1.5, open, find: "tado nest" }),
  boiler: item("Central heating boiler", "Cv-ketel", "water-boiler", 0.45, 0.36, 0.75, "#eceded", { device: ["climate", "water_heater", "binary_sensor", "sensor", "switch"], wall, z: 1.2, find: "verwarming" }),
  watertank: item("Hot water tank", "Boilervat", "storage-tank", 0.6, 0.6, 1.6, "#e6e8e8", { device: ["water_heater", "sensor", "climate", "switch"], find: "boiler" }),
  heater: item("Electric heater", "Elektrische kachel", "radiator", 0.55, 0.2, 0.55, "#3a3c40", { device: ["climate", "switch"], find: "straalkachel" }),
  fan: item("Standing fan", "Ventilator (staand)", "fan", 0.42, 0.4, 1.3, "#e9eaea", { device: ["fan", "switch"], open }),
  ceilingfan: item("Ceiling fan", "Plafondventilator", "ceiling-fan", 1.3, 1.3, 0.36, "#a87f56", { device: ["fan", "switch"], top, open }),
  vent: item("Ventilation valve", "Ventilatierooster", "hvac", 0.18, 0.18, 0.04, "#f1f1ee", { device: ["fan", "sensor", "switch"], top, open, find: "wtw mv" }),
  ventunit: item("Ventilation unit", "Ventilatie-unit (WTW)", "hvac", 0.7, 0.55, 0.8, "#dfe1e2", { device: ["fan", "climate", "sensor", "switch"], wall, find: "mv box" }),
  purifier: item("Air purifier", "Luchtreiniger", "air-purifier", 0.32, 0.32, 0.6, "#eceded", { device: ["fan", "switch", "humidifier"], find: "luchtbevochtiger ontvochtiger" }),

  /* Smart home and electricity */
  device: item("Round button", "Ronde knop", "circle-slice-8", 0.5, 0.5, 1.1, "#ffae3b", { device, open, find: "knop schakelaar apparaatknop button" }),
  tile: item("Square button", "Vierkante knop", "square-rounded", 0.5, 0.5, 1.1, "#4aa8ff", { device, open, find: "knop schakelaar tegel button" }),
  buzzer: item("Push button", "Drukknop", "gesture-tap-button", 0.5, 0.5, 1.1, "#ff7a59", { device, open, find: "knop schakelaar buzzer button" }),
  camera: item("Camera", "Camera", "cctv", 0.12, 0.2, 0.12, "#e9eaea", { device: ["camera", "binary_sensor", "switch"], wall, z: 2.3, open, find: "beveiliging" }),
  doorbell: item("Doorbell", "Deurbel", "doorbell-video", 0.07, 0.03, 0.16, "#2a2b2e", { device: ["event", "binary_sensor", "camera", "button"], wall, z: 1.25, open }),
  smoke: item("Smoke detector", "Rookmelder", "smoke-detector", 0.12, 0.12, 0.04, "#f4f4f2", { device: ["binary_sensor", "sensor"], top, open, find: "co melder" }),
  motion: item("Motion sensor", "Bewegingssensor", "motion-sensor", 0.07, 0.06, 0.09, "#f4f4f2", { device: ["binary_sensor"], wall, z: 2.2, open }),
  alarm: item("Alarm panel", "Alarmpaneel", "shield-home-outline", 0.16, 0.03, 0.12, "#f4f4f2", { device: ["alarm_control_panel"], wall, z: 1.4, open }),
  lightswitch: item("Light switch", "Lichtschakelaar", "light-switch", 0.08, 0.02, 0.08, "#f6f6f4", { device: ["light", "switch", "event", "scene"], wall, z: 1.05, open }),
  socket: item("Socket", "Stopcontact", "power-socket-de", 0.08, 0.02, 0.08, "#f6f6f4", { device: ["switch", "sensor"], wall, z: 0.3, open }),
  accesspoint: item("Wi-Fi access point", "Wifi-accesspoint", "access-point", 0.2, 0.2, 0.05, "#f4f4f2", { device, top, open, find: "wifi router omada" }),
  smartspeaker: item("Smart speaker", "Slimme speaker", "speaker-wireless", 0.13, 0.13, 0.17, "#4a4d52", { device: ["media_player", "assist_satellite"], z: 0.75, open, find: "google home alexa" }),
  tablet: item("Wall tablet", "Wandtablet", "tablet-dashboard", 0.27, 0.02, 0.18, "#1b1c20", { device, wall, z: 1.35, open }),
  robotvacuum: item("Robot vacuum", "Robotstofzuiger", "robot-vacuum", 0.34, 0.34, 0.1, "#2f3136", { device: ["vacuum"], open }),
  meterbox: item("Meter cupboard", "Groepenkast", "meter-electric", 0.4, 0.16, 0.6, "#dfe1e2", { device, wall, z: 1.2, find: "meterkast slimme meter" }),
  rack: item("Server rack", "Serverkast", "server-network", 0.6, 0.6, 1.1, "#26272a", { device, wall, find: "nas netwerk proxmox" }),
  battery: item("Home battery", "Thuisaccu", "home-battery-outline", 0.65, 0.2, 1, "#f1f2f2", { device: ["sensor", "switch"], wall, z: 0.2 }),
  inverter: item("Solar inverter", "Omvormer", "solar-power-variant-outline", 0.4, 0.18, 0.5, "#e2e3e3", { device: ["sensor", "switch"], wall, z: 1.2 }),
  solar: item("Solar panels", "Zonnepanelen", "solar-panel-large", 3.4, 1.75, 0.35, "#1d2a44", { device: ["sensor"], open, find: "zonnepaneel pv" }),
  charger: item("Charging station", "Laadpaal", "ev-station", 0.25, 0.2, 1.3, "#2f3136", { device, wall, find: "auto ev laden" }),

  /* Decoration */
  picture: item("Picture", "Schilderij", "image-frame", 0.9, 0.04, 0.65, "#6d8794", { wall, z: 1.3, open, find: "foto lijst" }),
  mirror: item("Mirror", "Spiegel", "mirror", 0.6, 0.04, 1.5, "#c7d6de", { wall, z: 0.3, open }),
  plant: item("Plant", "Plant", "flower", 0.45, 0.45, 1.1, "#4f7a4a", { open }),
  palm: item("Large plant", "Grote kamerplant", "palm-tree", 0.7, 0.7, 1.9, "#4f7a4a", { open, find: "palm" }),
  vase: item("Vase with flowers", "Vaas met bloemen", "flower-tulip", 0.2, 0.2, 0.45, "#b65c6a", { z: 0.75, open }),
  clock: item("Clock", "Klok", "clock-outline", 0.32, 0.04, 0.32, "#f4f4f2", { wall, z: 1.8, open }),
  shelf: item("Wall shelf", "Wandplank", "bookshelf", 1, 0.22, 0.3, "#a87f56", { wall, z: 1.5, open }),
  coatrack: item("Coat rack", "Kapstok", "hanger", 1, 0.25, 0.7, "#a87f56", { wall, z: 1.25, open }),
  shoecabinet: item("Shoe cabinet", "Schoenenkast", "shoe-sneaker", 0.8, 0.28, 1, "#e8e5de", { wall }),
  candles: item("Candles", "Kaarsen", "candle", 0.25, 0.2, 0.28, "#f0e8d8", { device: ["light", "switch"], z: 0.75, open }),
  christmastree: item("Christmas tree", "Kerstboom", "pine-tree", 1.2, 1.2, 2, "#2f5a38", { device: ["light", "switch"], open, find: "kerst" }),

  /* Stairs and building parts */
  stairs: item("Straight stairs", "Rechte trap", "stairs", 0.9, 2.6, 2.5, "#b08a62", { find: "trappen" }),
  cornerstairs: item("Stairs with a turn", "Trap met kwartslag", "stairs-up", 1.9, 2.2, 2.5, "#b08a62", { mirror, find: "bordes kwart" }),
  spiral: item("Spiral stairs", "Wenteltrap", "rotate-360", 1.6, 1.6, 2.6, "#b08a62", { open, mirror, find: "spiltrap" }),
  ladder: item("Ladder", "Ladder", "ladder", 0.5, 0.9, 2.5, "#c49a6c", { open, find: "vlizotrap" }),
  railing: item("Railing", "Balustrade", "fence", 2, 0.06, 0.95, "#3a3c40", { open, find: "hek leuning" }),
  glassrailing: item("Glass railing", "Glazen balustrade", "border-outside", 2, 0.05, 0.95, "#3a3c40", { open }),
  column: item("Column", "Kolom", "pillar", 0.25, 0.25, 2.6, "#ece7de", { find: "pilaar" }),
  roundcolumn: item("Round column", "Ronde kolom", "pillar", 0.28, 0.28, 2.6, "#ece7de"),
  beam: item("Beam", "Balk", "minus-thick", 3, 0.2, 0.22, "#8a6a4a", { top, find: "plafondbalk" }),
  lowwall: item("Low wall", "Half muurtje", "wall", 1.5, 0.12, 1.1, "#ece7de"),
  glasswall: item("Glass partition", "Glazen scheidingswand", "border-all-variant", 2, 0.06, 2.4, "#2c2e33", { open, find: "stalen pui" }),
  ductbox: item("Shaft", "Koker", "cube-outline", 0.4, 0.4, 2.6, "#ece7de", { wall }),
  block: item("Block", "Blok", "cube-outline", 1, 1, 1, "#b9b4aa"),

  /* Children, sport and pets */
  toybox: item("Toy box", "Speelgoedkist", "toy-brick-outline", 0.8, 0.45, 0.45, "#d9a24a", { wall }),
  changing: item("Changing table", "Commode met aankleedkussen", "baby-carriage", 0.9, 0.55, 0.92, "#f1efe9", { wall, find: "baby" }),
  treadmill: item("Treadmill", "Loopband", "run", 0.8, 1.8, 1.35, "#2f3136", { device }),
  exercisebike: item("Exercise bike", "Hometrainer", "bicycle", 0.5, 1.1, 1.2, "#2f3136", { device, open, find: "fiets fitness" }),
  weights: item("Weight bench", "Fitnessbank", "dumbbell", 1.3, 1.3, 1.1, "#2f3136", { open }),
  billiard: item("Pool table", "Pooltafel", "billiards-rack", 2.4, 1.35, 0.8, "#2f6a4a", { find: "biljart" }),
  dogbed: item("Dog bed", "Hondenmand", "dog-side", 0.85, 0.65, 0.2, "#a08a72"),
  cattree: item("Cat tree", "Krabpaal", "cat", 0.55, 0.5, 1.45, "#cbb594", { open }),

  /* Garden */
  tree: item("Tree", "Boom", "tree", 1.6, 1.6, 2.6, "#4a7244", { open }),
  conifer: item("Conifer", "Conifeer", "pine-tree", 1.2, 1.2, 3, "#3a5f3c", { open, find: "spar den" }),
  shrub: item("Shrub", "Struik", "sprout", 0.9, 0.9, 0.8, "#557a45", { open }),
  hedge: item("Hedge", "Heg", "grass", 3, 0.6, 1.2, "#3f6238"),
  flowerbed: item("Flower bed", "Bloemperk", "flower-poppy", 2, 0.8, 0.45, "#b8577a", { open, find: "bloemen border" }),
  planter: item("Planter", "Plantenbak", "pot-mix-outline", 1, 0.45, 0.75, "#6a6d72", { find: "bloembak" }),
  gardenset: item("Garden table with chairs", "Tuinset", "table-chair", 2, 2, 0.88, "#8f7a62", { open, find: "tuintafel" }),
  loungeset: item("Lounge sofa (garden)", "Loungebank (tuin)", "sofa-outline", 2.4, 1.7, 0.7, "#6d6a66", { mirror }),
  parasol: item("Parasol", "Parasol", "umbrella-beach-outline", 2.8, 2.8, 2.5, "#d8cdb8", { open }),
  lounger: item("Sun lounger", "Ligbed", "beach", 0.7, 1.95, 0.75, "#c9b79a", { open }),
  gardenbench: item("Garden bench", "Tuinbank", "bench-back", 1.5, 0.6, 0.85, "#8f7a62", { wall, open }),
  bbq: item("Barbecue", "Barbecue", "grill-outline", 1.1, 0.55, 1.1, "#26272a", { device: ["sensor", "switch"], find: "bbq" }),
  firepit: item("Fire pit", "Vuurschaal", "campfire", 0.8, 0.8, 0.35, "#3a3430", { device }),
  pool: item("Swimming pool", "Zwembad", "pool", 6, 3, 0.12, "#4fa8c4", { device: ["climate", "sensor", "switch"], open }),
  hottub: item("Hot tub", "Jacuzzi", "hot-tub", 2, 2, 0.9, "#7a5a42", { device: ["climate", "switch", "sensor"], find: "spa bubbelbad" }),
  pond: item("Pond", "Vijver", "waves", 2.4, 1.6, 0.06, "#4a7a86", { open }),
  trampoline: item("Trampoline", "Trampoline", "circle-outline", 3, 3, 0.85, "#2f3136", { open }),
  swing: item("Swing", "Schommel", "human-child", 2.4, 1.6, 2.1, "#b08a62", { open }),
  sandbox: item("Sandbox", "Zandbak", "bucket-outline", 1.5, 1.5, 0.25, "#d9c08c", { open }),
  shed: item("Shed", "Tuinhuis", "home-variant-outline", 3, 2.4, 2.4, "#8a6f55", { find: "schuur berging" }),
  greenhouse: item("Greenhouse", "Kas", "greenhouse", 2.4, 1.9, 2.2, "#9aa3a6", { open }),
  pergola: item("Pergola", "Overkapping", "home-roof", 4, 3, 2.5, "#4a4d52", { open, over: true, find: "veranda terrasoverkapping" }),
  glassroof: item("Glass canopy", "Glazen overkapping", "home-roof", 3, 2.5, 0.4, "#ece6cf", { wall, open, over: true, z: 2.1, find: "glasdak afdak luifel dak carport" }),
  glassveranda: item("Glass veranda on posts", "Glazen veranda met palen", "home-roof", 4, 3, 2.6, "#4a4d52", { wall, open, over: true, find: "glasdak terrasoverkapping dak serre" }),
  fence: item("Fence", "Schutting", "fence", 3, 0.08, 1.8, "#8a6f55", { find: "omheining" }),
  lowfence: item("Low fence", "Laag hek", "fence", 2, 0.06, 0.9, "#e4e2dc", { open }),
  gate: item("Gate", "Poort", "gate", 1.1, 0.08, 1.8, "#6a5542", { device: ["cover", "binary_sensor", "lock"], find: "tuinpoort" }),
  bins: item("Bins", "Kliko's", "trash-can-outline", 1.2, 0.65, 1.05, "#4a4d52", { wall, device, find: "afval container" }),
  mower: item("Robot mower", "Robotmaaier", "robot-mower", 0.45, 0.6, 0.26, "#3a3c40", { device: ["lawn_mower", "vacuum"], open }),
  rainbarrel: item("Rain barrel", "Regenton", "barrel", 0.6, 0.6, 0.95, "#4f6a52", { device: ["sensor"], wall }),

  /* Garage */
  car: item("Car", "Auto", "car-side", 1.8, 4.3, 1.45, "#5f7386", { device: ["device_tracker", "sensor", "binary_sensor", "lock", "climate"] }),
  van: item("Van", "Bus / camper", "van-utility", 2, 5.4, 2.4, "#dcdedd", { find: "bestelbus" }),
  bicycle: item("Bicycle", "Fiets", "bike", 0.55, 1.8, 1.05, "#3f6a86", { device, open }),
  motorbike: item("Motorbike", "Motor / scooter", "motorbike", 0.7, 2, 1.1, "#8a2f2a", { open }),
  workbench: item("Workbench", "Werkbank", "tools", 1.8, 0.65, 0.9, "#a98560", { wall }),
  rackshelves: item("Storage rack", "Stellingkast", "bookshelf", 1.2, 0.45, 1.9, "#7d8286", { wall, open, find: "opbergrek magazijn" }),
  freezer: item("Chest freezer", "Vrieskist", "fridge-industrial-outline", 1.1, 0.65, 0.85, "#eceded", { device, wall }),
};
/** Things on a wall or on something else have their underside at this height. */
export const itemHeights: Record<string, number> = Object.fromEntries(Object.entries(itemKinds).filter(([, kind]) => kind.z).map(([id, kind]) => [id, kind.z!]));

/** The buttons in the picture: they work a device with a tap. */
export const knobKinds = ["device", "tile", "buzzer"];
export const isKnob = (kind: string) => knobKinds.includes(kind);
