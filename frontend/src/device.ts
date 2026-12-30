// What this one device does when the alarm is on. Kept in the browser of the device, so a tablet on the wall can do something else than a phone.
import type { Mode } from "./alarm";

/** "lock": only the code can be used on this screen. Without a list of modes in every mode. */
export type OnAlarm = { action: "nothing" | "lock"; modes?: Mode[] };
const KEY = "family-home-on-alarm", CHANGED = "family-home-device-changed";

export function readOnAlarm(): OnAlarm {
  try { const value = JSON.parse(localStorage.getItem(KEY) || "null"); return { action: value?.action === "lock" ? "lock" : "nothing", ...(Array.isArray(value?.modes) ? { modes: value.modes } : {}) }; } catch { return { action: "nothing" }; }
}
export function saveOnAlarm(value: OnAlarm) { localStorage.setItem(KEY, JSON.stringify(value)); window.dispatchEvent(new CustomEvent(CHANGED)); }
export function watchOnAlarm(changed: () => void) { window.addEventListener(CHANGED, changed); window.addEventListener("storage", event => { if (!event.key || event.key === KEY) changed(); }); }
