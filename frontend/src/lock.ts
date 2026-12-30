// Loaded on every page of Home Assistant, because the screen on the wall can show any of them when the alarm goes on.
// It is small: the rest only comes when this device has to lock.
import { readOnAlarm, watchOnAlarm } from "./device";

type Guard = { familyHomeGuard?: boolean };
if (!(window as Guard).familyHomeGuard) {
  (window as Guard).familyHomeGuard = true;
  const look = async () => {
    if (readOnAlarm().action !== "lock") return;
    const { startLock } = await import("./alarm-lock"); startLock();
  };
  watchOnAlarm(() => void look()); void look();
}
