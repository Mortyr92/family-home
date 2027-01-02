// The cameras that guard along while the alarm is on. Home Assistant does the work (watch.py); this only says what it means.
import { lookOf, modeOf, type Mode } from "./alarm";
import { isGone, type State, type States } from "./devices";

export type Action = "message" | "alarm";
export type WatchSettings = { on: boolean; sources?: { entity: string; action: Action }[]; phones?: string[]; modes?: Mode[]; delay?: number };
/** A camera of Frigate, or a zone that is drawn in the picture of one. */
export type Source = { entity: string; name: string; zone: boolean; cameras: { entity: string; name: string; person?: string | null; detect?: string | null }[] };
export type WatchInfo = { sources: Source[]; phones: { id: string; name: string }[] };
export type Verdict = "ok" | "suspicious" | null;
/** Somebody who was seen, with the photos; `at` and `until` are in seconds. */
export type Sighting = { id: string; at: number; until: number; name: string; camera: string; action: Action; mode: string; alarm: boolean; photos: string[]; verdict: Verdict };

export const delays = [0, 15, 30, 60, 120];

/** What still has to be judged: first what set off the alarm, then in the order in which it happened. */
export const toJudge = (list: Sighting[]) => list.filter(item => !item.verdict).sort((a, b) => Number(b.alarm) - Number(a.alarm) || a.at - b.at);

/** "off": not used. "empty": on, but no camera is chosen. "ready": waits for the alarm. "rest": the alarm is on in a mode without cameras. */
export function guardOf(settings: WatchSettings | undefined, alarm?: State): "off" | "empty" | "ready" | "rest" | "on" {
  if (!settings?.on) return "off"; if (!settings.sources?.length) return "empty";
  const look = lookOf(alarm), mode = modeOf(alarm?.state) || modeOf(alarm?.attributes.arm_mode);
  if (look === "off" || look === "gone" || alarm?.state === "arming" || !mode) return "ready";
  return !settings.modes || settings.modes.includes(mode.id) ? "on" : "rest";
}

/** Why a camera or zone would see nobody now: Frigate is away, or looking for persons is switched off there. */
export function blindOf(states: States, source: Source): "gone" | "detect" | undefined {
  if (isGone(states, source.entity)) return "gone";
  return source.cameras.length && source.cameras.every(camera => camera.detect && states[camera.detect]?.state === "off") ? "detect" : undefined;
}

/** Where the camera saw somebody that set off the alarm that goes now. */
export const seenNow = (list: Sighting[], now = Date.now()) => list.find(item => item.alarm && !item.verdict && now / 1000 - item.until < 3600)?.name || "";
