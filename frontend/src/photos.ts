// The photo frame uses what is chosen in Family Organizer: the users, the folder and the minutes. The choice of a device
// itself is kept under the same name, so one switch counts for both programs. Only plain functions here.
export const DEVICE_KEY = "family-organizer-idle-photos";
export type FrameSettings = { photo_frame_users?: string[]; photo_frame_minutes?: number; photo_folder?: string; photo_folder_name?: string };
export type FrameHass = { user?: { id?: string }; callWS<T>(message: Record<string, unknown>): Promise<T> };
type Media = { media_content_id: string; media_content_type?: string; media_class?: string; can_expand?: boolean; children?: Media[] };

/** Whether the frame starts here: what was chosen on this device, and else what is chosen for its user. */
export const frameOn = (device: string, users: unknown, userId: string) => device === "true" || (device !== "false" && !!userId && Array.isArray(users) && users.includes(userId));
export const frameMinutes = (settings: FrameSettings, idle = 0) => settings.photo_frame_minutes || idle || 5;

const isPhoto = (item: Media) => item.media_class === "image" || String(item.media_content_type || "").startsWith("image/");
/** Photos in the folder and in the folders directly in it. */
export async function listPhotos(hass: FrameHass, folder: string, deep = true): Promise<string[]> {
  const children = (await hass.callWS<Media>({ type: "media_source/browse_media", media_content_id: folder })).children || [], photos = children.filter(isPhoto).map(item => item.media_content_id);
  if (deep) for (const item of children.filter(value => value.can_expand).slice(0, 25)) photos.push(...await listPhotos(hass, item.media_content_id, false).catch(() => []));
  return photos;
}
export function shuffled<T>(items: T[], random = Math.random): T[] {
  const out = [...items]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
type Event = { title: string; start: string; end: string; all_day?: boolean };
/** What is still to come today, from the agenda sensor of Family Organizer. */
export function nextEvents(states: Record<string, { entity_id: string; attributes: Record<string, any> } | undefined>, now = Date.now()): Event[] {
  const agenda = Object.values(states).find(state => state?.entity_id.startsWith("sensor.") && Array.isArray(state.attributes.events) && "next_event" in state.attributes);
  return ((agenda?.attributes.events || []) as Event[]).filter(event => event.all_day || Date.parse(event.end) > now).sort((a, b) => Number(!!b.all_day) - Number(!!a.all_day) || a.start.localeCompare(b.start)).slice(0, 4);
}
