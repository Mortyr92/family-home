// What the configurator offers, by category. Every entry is a tool: tap it and then the place where it should come.
import { coverKinds, lampKinds, openingKinds, type CoverKind, type LampKind, type OpeningKind } from "./house";
import { itemKinds } from "./items";

export type PlaceTool = { type: "opening"; kind: OpeningKind } | { type: "cover"; kind: CoverKind } | { type: "lamp"; kind: LampKind } | { type: "item"; kind: string };
export type Entry = { tool: PlaceTool; en: string; nl: string; icon: string; find?: string };
export type Category = { id: string; en: string; nl: string; icon: string; entries: Entry[] };

const items = (names: string): Entry[] => names.split(" ").map(kind => ({ tool: { type: "item", kind }, ...pick(itemKinds[kind]) }));
const pick = ({ en, nl, icon, find }: { en: string; nl: string; icon: string; find?: string }) => ({ en, nl, icon, find });

export const categories: Category[] = [
  { id: "openings", en: "Doors & windows", nl: "Deuren & ramen", icon: "mdi:door", entries: Object.entries(openingKinds).map(([kind, value]) => ({ tool: { type: "opening", kind: kind as OpeningKind }, ...pick(value) })) },
  { id: "covers", en: "Shutters & shading", nl: "Rolluiken & zonwering", icon: "mdi:window-shutter", entries: Object.entries(coverKinds).map(([kind, value]) => ({ tool: { type: "cover", kind: kind as CoverKind }, ...pick(value) })) },
  { id: "lamps", en: "Lamps", nl: "Lampen", icon: "mdi:lightbulb-outline", entries: Object.entries(lampKinds).map(([kind, value]) => ({ tool: { type: "lamp", kind: kind as LampKind }, ...pick(value) })) },
  { id: "knobs", en: "Buttons", nl: "Knoppen", icon: "mdi:gesture-tap-button", entries: items("device tile buzzer") },
  { id: "climate", en: "Climate & ventilation", nl: "Airco & verwarming", icon: "mdi:air-conditioner", entries: items("airco aircofloor mobileairco outdoorunit radiator columnradiator towelrail thermostat heater boiler watertank woodstove fireplace fan ceilingfan ventunit vent purifier") },
  { id: "smart", en: "Smart home & power", nl: "Slim huis & elektra", icon: "mdi:home-automation", entries: items("camera doorbell motion smoke alarm thermostat lightswitch socket tablet smartspeaker speaker accesspoint rack robotvacuum meterbox solar inverter battery charger") },
  { id: "living", en: "Living room", nl: "Woonkamer", icon: "mdi:sofa-outline", entries: items("sofa cornersofa armchair pouf coffee roundcoffee sidetable tv tvunit sideboard bookcase cabinet fireplace woodstove piano speaker aquarium rug roundrug") },
  { id: "kitchen", en: "Kitchen & dining", nl: "Keuken & eethoek", icon: "mdi:silverware-fork-knife", entries: items("table roundtable oval chair bench barstool highchair kitchen basecabinet cornercabinet island upper tallunit stove hood fridge sidebyside dishwasher microwave coffeemaker") },
  { id: "bedroom", en: "Bedroom", nl: "Slaapkamer", icon: "mdi:bed-outline", entries: items("bed singlebed bunkbed crib nightstand wardrobe cabinet dresser vanity changing") },
  { id: "bathroom", en: "Bathroom & laundry", nl: "Badkamer & was", icon: "mdi:shower", entries: items("toilet walltoilet fountain sink doublesink bathmirror bath freebath shower walkin towelrail washer dryer laundrybasket") },
  { id: "office", en: "Office", nl: "Werkkamer", icon: "mdi:desk", entries: items("desk cornerdesk officechair monitor computer printer filecabinet bookcase whiteboard") },
  { id: "decoration", en: "Decoration", nl: "Decoratie", icon: "mdi:flower-outline", entries: items("picture mirror clock shelf plant palm vase candles rug roundrug coatrack shoecabinet christmastree") },
  { id: "building", en: "Stairs & building parts", nl: "Trappen & bouwdelen", icon: "mdi:stairs", entries: items("stairs cornerstairs spiral ladder railing glassrailing column roundcolumn beam lowwall glasswall ductbox block") },
  { id: "hobby", en: "Children, sport & pets", nl: "Kind, sport & dier", icon: "mdi:teddy-bear", entries: items("crib changing bunkbed highchair toybox treadmill exercisebike weights billiard dogbed cattree") },
  { id: "garden", en: "Garden", nl: "Tuin", icon: "mdi:tree-outline", entries: items("tree conifer shrub hedge flowerbed planter gardenset loungeset gardenbench lounger parasol pergola glassroof glassveranda bbq firepit pool hottub pond trampoline swing sandbox shed greenhouse fence lowfence gate mower rainbarrel bins") },
  { id: "garage", en: "Garage & storage", nl: "Garage & berging", icon: "mdi:garage-variant", entries: items("car van charger bicycle motorbike workbench rackshelves freezer washer dryer boiler bins") },
];

/** Everything whose name, in either language, has all the words; each thing once. */
export function findEntries(words: string): Entry[] {
  const parts = words.toLowerCase().split(/\s+/).filter(Boolean), seen = new Set<string>();
  if (!parts.length) return [];
  return categories.flatMap(category => category.entries.map(entry => ({ entry, text: `${entry.en} ${entry.nl} ${entry.find || ""} ${category.en} ${category.nl}`.toLowerCase().replace(/\u00ad/g, ""), name: `${entry.en} ${entry.nl} ${entry.find || ""}`.toLowerCase().replace(/\u00ad/g, "") })))
    .filter(({ text }) => parts.every(part => text.includes(part))).sort((a, b) => Number(!parts.every(p => a.name.includes(p))) - Number(!parts.every(p => b.name.includes(p))))
    .map(({ entry }) => entry).filter(({ tool }) => { const key = `${tool.type}/${tool.kind}`; return !seen.has(key) && !!seen.add(key); });
}
