// What needs attention, in words: what is going on, and what to do about it. Only plain functions here.
import type { NetworkMap } from "./network";

export type Level = "high" | "medium" | "low";
export type Issue = {
  id: string; kind: string; level: Level; group: "system" | "device" | "zigbee" | "matter" | "automation" | "script"; title: string; ignored?: boolean;
  device_id?: string | null; area?: string | null; since?: number | null; battery?: number; signal?: number; times?: number; safety?: boolean; reason?: string | null; domain?: string;
  entity_id?: string; edit?: string | null; missing?: string[]; devices?: number; base?: string; network?: string | null; translation_key?: string; placeholders?: Record<string, string> | null;
};
export type Device = { id: string; name: string; area: string | null; maker: string | null; model: string | null; integration: string[]; battery: number | null; seen: number | null; available: boolean; signal: number | null; network: string | null };
export type ZigbeeDevice = { id: string; title: string; device_id: string | null; area: string | null; router: boolean; model: string; signal: number | null; seen: number | null; available: boolean; battery: number | null };
export type Zigbee = { base: string; online: boolean | null; version: string | null; coordinator: string | null; channel: number | null; devices: ZigbeeDevice[]; map: NetworkMap | null; scanning: boolean };
export type MatterDevice = { id: string; title: string; device_id: string | null; area: string | null; available: boolean; network: "thread" | "wifi" | "ethernet" | null; role: string | null; rssi: number | null; bridge: boolean; name: string | null };
export type Report = { issues: Issue[]; devices: Device[]; zigbee: Zigbee[]; matter: { devices: MatterDevice[]; map: NetworkMap | null } | null; starting: boolean };
type Say = (en: string, nl: string) => string;

/** How long ago, in rough words. */
export function ago(at: number | null | undefined, s: Say, now = Date.now()): string {
  if (!at) return s("not heard yet", "nog niet gehoord");
  const minutes = Math.max(0, Math.round((now / 1000 - at) / 60)), hours = Math.round(minutes / 60), days = Math.round(hours / 24);
  return minutes < 2 ? s("just now", "zojuist") : minutes < 60 ? s(`${minutes} min ago`, `${minutes} min geleden`) : hours < 24 ? s(`${hours} ${hours === 1 ? "hour" : "hours"} ago`, `${hours} uur geleden`) : s(`${days} ${days === 1 ? "day" : "days"} ago`, `${days} ${days === 1 ? "dag" : "dagen"} geleden`);
}
/** What the family did not choose to ignore. */
export const active = (issues: Issue[]) => issues.filter(issue => !issue.ignored);
export const worst = (issues: Issue[]): Level | undefined => (["high", "medium", "low"] as const).find(level => issues.some(issue => issue.level === level));

export type Told = { icon: string; text: string; todo?: string; /** Page of Home Assistant that belongs to it. */ path?: string };
/** `title`: the title that Home Assistant itself gives to a repair. */
export function tell(issue: Issue, s: Say, title?: string): Told {
  const since = issue.since ? ago(issue.since, s) : "", device = issue.device_id ? `/config/devices/device/${issue.device_id}` : undefined;
  const edit = issue.edit ? `/config/${issue.domain}/edit/${issue.edit}` : undefined, flow = issue.group === "script" ? s("script", "script") : s("automation", "automatisering");
  switch (issue.kind) {
    case "battery": return { icon: "mdi:battery-alert-variant-outline", path: device, text: issue.battery ? s(`The battery is at ${Math.round(issue.battery)}%.`, `De batterij staat op ${Math.round(issue.battery)}%.`) : s("The battery is empty.", "De batterij is leeg."), todo: s("Put in a new battery.", "Doe er een nieuwe batterij in.") };
    case "unavailable": return { icon: "mdi:lan-disconnect", path: device, text: s(`No connection, since ${since}.`, `Geen verbinding, sinds ${since}.`), todo: s("Check whether it has power and is within reach.", "Kijk of er stroom op staat en of hij binnen bereik is.") };
    case "orphan": return { icon: "mdi:ghost-outline", path: device, text: s("Home Assistant still knows it, but nothing provides it any more.", "Home Assistant kent het nog, maar niets levert het meer."), todo: s("Is it gone? Then remove it from Home Assistant.", "Is het weg? Verwijder het dan uit Home Assistant.") };
    case "integration": return { icon: "mdi:puzzle-remove-outline", path: `/config/integrations/integration/${issue.domain}`, text: s("This integration does not start.", "Deze integratie start niet.") + (issue.reason ? ` ${issue.reason}` : ""), todo: s("Home Assistant keeps trying by itself. Does it stay like this? Reload the integration.", "Home Assistant probeert het zelf opnieuw. Blijft het zo? Laad de integratie opnieuw.") };
    case "login": return { icon: "mdi:account-key-outline", path: `/config/integrations/integration/${issue.domain}`, text: s("Has to sign in again.", "Moet opnieuw inloggen."), todo: s("Open the integration and sign in.", "Open de integratie en log in.") };
    case "repair": return { icon: "mdi:wrench-outline", path: "/config/repairs", text: title || s("Home Assistant reports a problem.", "Home Assistant meldt een probleem."), todo: s("Home Assistant tells what to do.", "Home Assistant vertelt wat je kunt doen.") };
    case "lost": {
      const names = issue.missing || [], shown = names.slice(0, 3).join(", "), more = names.length > 3 ? s(` and ${names.length - 3} more`, ` en nog ${names.length - 3}`) : "", devices = issue.devices || 0;
      return { icon: "mdi:link-variant-off", path: edit, text: names.length ? s(`This ${flow} uses something that is gone: ${shown}${more}.`, `${issue.group === "script" ? "Dit script" : "Deze automatisering"} gebruikt iets dat er niet meer is: ${shown}${more}.`) : s(`This ${flow} uses ${devices === 1 ? "a device" : `${devices} devices`} that ${devices === 1 ? "is" : "are"} gone.`, `${issue.group === "script" ? "Dit script" : "Deze automatisering"} gebruikt ${devices === 1 ? "een apparaat dat er niet meer is" : `${devices} apparaten die er niet meer zijn`}.`), todo: s("Open it and choose the new name or device.", "Open hem en kies de nieuwe naam of het nieuwe apparaat.") };
    }
    case "invalid": return { icon: "mdi:robot-dead-outline", path: edit, text: s(`There is a mistake in this ${flow}, so it does not run.`, `Er zit een fout in ${issue.group === "script" ? "dit script" : "deze automatisering"}, dus hij werkt niet.`), todo: s("Open it; the mistake is shown there.", "Open hem; daar staat wat er fout is.") };
    case "failed": return { icon: "mdi:robot-confused-outline", path: edit, text: s("Went wrong the last time.", "Ging de laatste keer mis.") + (issue.reason ? ` ${issue.reason}` : ""), todo: s("Open it and look at its traces.", "Open hem en bekijk de sporen.") };
    case "off": return { icon: "mdi:robot-off-outline", path: edit, text: s("This automation is switched off.", "Deze automatisering staat uit."), todo: s("On purpose? Then tap Ignore.", "Expres? Tik dan op Negeren.") };
    case "bridge": return { icon: "mdi:zigbee", text: s("Zigbee2MQTT is not running. No Zigbee device works now.", "Zigbee2MQTT draait niet. Geen enkel Zigbee-apparaat werkt nu."), todo: s("Start it again and check the Zigbee stick.", "Start het opnieuw en controleer de Zigbee-stick.") };
    case "bridge_restart": return { icon: "mdi:restart", text: s("Has to restart before new settings count.", "Moet opnieuw starten voordat nieuwe instellingen gelden.") };
    case "bridge_join": return { icon: "mdi:lock-open-variant-outline", text: s("New devices can join the network.", "Nieuwe apparaten kunnen nu meedoen."), todo: s("Not busy adding something? Then close it in Zigbee2MQTT.", "Niet bezig met toevoegen? Zet het dan dicht in Zigbee2MQTT.") };
    case "zigbee_offline": return { icon: "mdi:access-point-off", path: device, text: s("Does not answer", "Geeft geen antwoord") + (since ? s(`, last heard ${since}.`, `, laatst gehoord ${since}.`) : "."), todo: s("Check the power or the battery, and press its button once.", "Controleer de stroom of batterij, en druk één keer op de knop.") };
    case "silent": return { icon: "mdi:sleep", path: device, text: issue.since ? s(`Nothing heard since ${since}.`, `Niets meer gehoord sinds ${since}.`) : s("Nothing heard for days.", "Al dagen niets gehoord."), todo: s("The battery is often empty; else pair it again.", "Vaak is de batterij leeg; koppel hem anders opnieuw.") };
    case "interview": return { icon: "mdi:account-question-outline", path: device, text: s("Was not added completely.", "Is niet helemaal toegevoegd."), todo: s("Pair it again, close to the Zigbee stick.", "Koppel hem opnieuw, dicht bij de Zigbee-stick.") };
    case "weak": return { icon: "mdi:signal-cellular-1", path: device, text: s(`Weak connection (${issue.signal} of 255).`, `Zwakke verbinding (${issue.signal} van 255).`), todo: s("A smart plug halfway passes on the signal.", "Een slimme stekker halverwege geeft het signaal door.") };
    case "left": return { icon: "mdi:exit-run", path: device, text: s(`Left the network ${issue.times} times.`, `Is ${issue.times} keer uit het netwerk gevallen.`), todo: s("Often a weak signal or an almost empty battery.", "Vaak een zwak signaal of een bijna lege batterij.") };
    case "matter_offline": return { icon: "mdi:access-point-off", path: device, text: s("No connection", "Geen verbinding") + (since ? s(`, since ${since}.`, `, sinds ${since}.`) : "."), todo: issue.network === "thread" ? s("Check the power or battery, and whether the Thread border router is on.", "Controleer de stroom of batterij, en of de Thread-router aan staat.") : s("Check the power and the wifi there.", "Controleer de stroom en de wifi daar.") };
    case "matter_weak": return { icon: "mdi:signal-cellular-1", path: device, text: s(`Weak connection (${issue.signal} dBm).`, `Zwakke verbinding (${issue.signal} dBm).`), todo: issue.network === "wifi" ? s("An access point closer by helps.", "Een accesspoint dichterbij helpt.") : s("A Thread device on mains power halfway helps.", "Een Thread-apparaat op netstroom halverwege helpt.") };
    default: return { icon: "mdi:alert-circle-outline", path: device, text: issue.reason || issue.kind };
  }
}
