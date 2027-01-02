// src/device.ts
var e = "family-home-on-alarm", t = "family-home-device-changed";
function n() {
	try {
		let t = JSON.parse(localStorage.getItem(e) || "null");
		return {
			action: t?.action === "lock" ? "lock" : "nothing",
			...Array.isArray(t?.modes) ? { modes: t.modes } : {}
		};
	} catch {
		return { action: "nothing" };
	}
}
function r(n) {
	localStorage.setItem(e, JSON.stringify(n)), window.dispatchEvent(new CustomEvent(t));
}
function i(n) {
	window.addEventListener(t, n), window.addEventListener("storage", (t) => {
		t.key && t.key !== e || n();
	});
}
// src/lock.ts
if (!window.familyHomeGuard) {
	window.familyHomeGuard = !0;
	let e = async () => {
		if (n().action !== "lock") return;
		let { startLock: e } = await import("./family-home-alarm-lock-BqEvpI-4.js");
		e();
	};
	i(() => void e()), e();
}
export { r as n, n as t };
