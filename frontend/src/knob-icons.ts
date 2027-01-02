// The icons on the buttons in the 3D house. Those of the list come with Family Home; any other one is asked of Home Assistant.
import { mdiAirHumidifier, mdiBed, mdiBlinds, mdiBlindsOpen, mdiBullhorn, mdiCctv, mdiCeilingLight, mdiChandelier, mdiCoffee, mdiCurtains, mdiCurtainsClosed, mdiDeskLamp, mdiDoorClosed, mdiDoorOpen, mdiFan, mdiFloorLamp, mdiGarage, mdiGarageOpen, mdiGate, mdiGateOpen, mdiGestureTapButton, mdiHome, mdiLamp, mdiLedStripVariant, mdiLightbulb, mdiLightbulbGroup, mdiLightbulbOn, mdiLinkVariantPlus, mdiLock, mdiLockOpenVariant, mdiMovieOpen, mdiMusic, mdiOutdoorLamp, mdiPalette, mdiPineTree, mdiPlay, mdiPower, mdiPowerSocketEu, mdiRobotVacuum, mdiRollerShade, mdiRollerShadeClosed, mdiShieldHome, mdiShower, mdiSofa, mdiSpeaker, mdiStar, mdiStorefront, mdiStringLights, mdiTelevision, mdiThermostat, mdiToggleSwitch, mdiWallSconce, mdiWeatherNight, mdiWhiteBalanceSunny, mdiWindowShutter, mdiWindowShutterOpen } from "@mdi/js";

const own: Record<string, string> = {
  "mdi:lightbulb": mdiLightbulb, "mdi:lightbulb-on": mdiLightbulbOn, "mdi:lightbulb-group": mdiLightbulbGroup, "mdi:ceiling-light": mdiCeilingLight, "mdi:floor-lamp": mdiFloorLamp, "mdi:desk-lamp": mdiDeskLamp, "mdi:lamp": mdiLamp, "mdi:chandelier": mdiChandelier, "mdi:wall-sconce": mdiWallSconce, "mdi:led-strip-variant": mdiLedStripVariant, "mdi:string-lights": mdiStringLights, "mdi:outdoor-lamp": mdiOutdoorLamp,
  "mdi:window-shutter": mdiWindowShutter, "mdi:window-shutter-open": mdiWindowShutterOpen, "mdi:curtains": mdiCurtains, "mdi:curtains-closed": mdiCurtainsClosed, "mdi:blinds": mdiBlinds, "mdi:blinds-open": mdiBlindsOpen, "mdi:roller-shade": mdiRollerShade, "mdi:roller-shade-closed": mdiRollerShadeClosed, "mdi:storefront": mdiStorefront, "mdi:garage": mdiGarage, "mdi:garage-open": mdiGarageOpen, "mdi:gate": mdiGate, "mdi:gate-open": mdiGateOpen, "mdi:door-closed": mdiDoorClosed, "mdi:door-open": mdiDoorOpen,
  "mdi:power": mdiPower, "mdi:power-socket-eu": mdiPowerSocketEu, "mdi:toggle-switch": mdiToggleSwitch, "mdi:fan": mdiFan, "mdi:television": mdiTelevision, "mdi:speaker": mdiSpeaker, "mdi:music": mdiMusic, "mdi:movie-open": mdiMovieOpen, "mdi:sofa": mdiSofa, "mdi:bed": mdiBed, "mdi:coffee": mdiCoffee, "mdi:shower": mdiShower, "mdi:pine-tree": mdiPineTree,
  "mdi:weather-night": mdiWeatherNight, "mdi:white-balance-sunny": mdiWhiteBalanceSunny, "mdi:palette": mdiPalette, "mdi:star": mdiStar, "mdi:home": mdiHome, "mdi:play": mdiPlay, "mdi:thermostat": mdiThermostat, "mdi:robot-vacuum": mdiRobotVacuum, "mdi:air-humidifier": mdiAirHumidifier, "mdi:bullhorn": mdiBullhorn, "mdi:lock": mdiLock, "mdi:lock-open-variant": mdiLockOpenVariant, "mdi:shield-home": mdiShieldHome, "mdi:cctv": mdiCctv, "mdi:gesture-tap-button": mdiGestureTapButton, "mdi:link-variant-plus": mdiLinkVariantPlus,
};
/** To choose from in Build house. */
export const knobIcons = Object.keys(own).filter(name => !["mdi:link-variant-plus", "mdi:lightbulb-on", "mdi:window-shutter-open", "mdi:curtains-closed", "mdi:blinds-open", "mdi:roller-shade-closed", "mdi:garage-open", "mdi:gate-open", "mdi:door-closed", "mdi:lock-open-variant"].includes(name));

const asked = new Map<string, Promise<string | undefined>>();
/** The shape of an icon, or a promise of it: Home Assistant draws it somewhere out of sight and we take over its shape. */
export function iconPath(name: string): string | Promise<string | undefined> {
  if (own[name]) return own[name];
  let found = asked.get(name); if (found) return found;
  found = new Promise(resolve => {
    if (!customElements.get("ha-icon")) return resolve(undefined);
    const element = document.createElement("ha-icon") as HTMLElement & { icon?: string }; element.icon = name; element.style.cssText = "position:fixed;left:-99px;top:0;visibility:hidden;pointer-events:none"; element.setAttribute("aria-hidden", "true"); document.body.append(element);
    const until = Date.now() + 5000, look = () => { const path = (element.shadowRoot?.querySelector("ha-svg-icon") as (HTMLElement & { path?: string }) | null)?.path; if (path) own[name] = path; if (path || Date.now() > until) { element.remove(); asked.delete(name); resolve(path || undefined); } else setTimeout(look, 60); }; look();
  });
  asked.set(name, found); return found;
}
