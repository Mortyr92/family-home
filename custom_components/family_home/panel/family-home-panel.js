import { S as e, _ as t, b as n, g as r, h as i, m as a, n as o, o as s, t as c, u as l, v as u, x as d } from "./family-home-decorate-C1F9qR-Z.js";
import { L as f, M as p, a as m, j as h, x as g } from "./family-home-house-BmxO3a_8.js";
// src/look.ts
var _ = [
	{
		id: "standard",
		skin: "",
		en: "Standard",
		nl: "Standaard",
		colors: [
			"#f4ede1",
			"#fffaf2",
			"#c45013"
		]
	},
	{
		id: "aurora",
		skin: "classic",
		en: "Northern lights",
		nl: "Noorderlicht",
		colors: [
			"#17305e",
			"#0f172a",
			"#2dd4bf"
		]
	},
	{
		id: "terracotta",
		skin: "terracotta",
		en: "Terracotta",
		nl: "Terracotta",
		colors: [
			"#efe4d3",
			"#c9573e",
			"#93c19d"
		]
	},
	{
		id: "winter",
		skin: "winter",
		en: "Winter",
		nl: "Winter",
		colors: [
			"#08182a",
			"#3d5a73",
			"#5fd8ee"
		]
	},
	{
		id: "parchment",
		skin: "frieren",
		en: "Parchment",
		nl: "Perkament",
		colors: [
			"#4a6b7c",
			"#f2e8d3",
			"#b99a63"
		]
	},
	{
		id: "carbon",
		skin: "carbon",
		en: "Carbon",
		nl: "Carbon",
		colors: [
			"#131418",
			"#33353c",
			"#45bf6c"
		]
	}
], v = [
	{
		id: "auto",
		icon: "◐",
		en: "System",
		nl: "Systeem"
	},
	{
		id: "light",
		icon: "☼",
		en: "Light",
		nl: "Licht"
	},
	{
		id: "dark",
		icon: "☾",
		en: "Dark",
		nl: "Donker"
	}
], y = [
	{
		id: "left",
		icon: "◧",
		en: "Left",
		nl: "Links"
	},
	{
		id: "right",
		icon: "◨",
		en: "Right",
		nl: "Rechts"
	},
	{
		id: "top",
		icon: "⬒",
		en: "Top",
		nl: "Boven"
	},
	{
		id: "bottom",
		icon: "⬓",
		en: "Bottom",
		nl: "Onder"
	}
], b = {
	theme: "family-organizer-theme",
	palette: "family-organizer-palette",
	menu: "family-organizer-layout"
}, x = "family-organizer-sweet-home", S = "family-look-changed", C = (e) => e === "light" || e === "dark" ? e : "auto", w = (e) => _.some((t) => t.id === e) ? String(e) : "standard";
function T(e, t) {
	return y.some((t) => t.id === e) ? e : e === "sweethome" ? "top" : t === "bottom" ? "bottom" : "left";
}
function E(e, t, n) {
	let r = _.find((t) => t.id === e)?.skin || "", i = t === "dark" || t === "auto" && !!n;
	return r ? r === "winter" && !i ? {
		skin: "winter-light",
		look: "dark"
	} : {
		skin: r,
		look: i ? "dark" : "light"
	} : {
		skin: r,
		look: i ? "dark" : t === "light" ? "light" : "auto"
	};
}
function D(e, t) {
	return e === "sweethome" ? _.find((e) => e.skin && e.skin === t)?.id || "standard" : "";
}
function O() {
	try {
		return JSON.parse(localStorage.getItem(x) || "null")?.theme;
	} catch {
		return;
	}
}
function k(e = {}) {
	let t = localStorage.getItem(b.theme), n = localStorage.getItem(b.palette), r = localStorage.getItem(b.menu);
	return {
		theme: C(t || e.theme),
		palette: w(n || D(t, O()) || e.palette),
		menu: T(r || e.layout, e.overview_position)
	};
}
function A(e) {
	let t = D(localStorage.getItem(b.theme), O());
	t && !localStorage.getItem(b.palette) && localStorage.setItem(b.palette, t);
	for (let [t, n] of Object.entries(e)) localStorage.setItem(b[t], n);
	window.dispatchEvent(new CustomEvent(S));
}
function j(e) {
	let t = (t) => {
		(!t.key || Object.values(b).includes(t.key)) && e();
	};
	return window.addEventListener(S, e), window.addEventListener("storage", t), () => {
		window.removeEventListener(S, e), window.removeEventListener("storage", t);
	};
}
// src/palette-styles.ts
var M = e`
  .app { --pink:#be185d; --amber:#a16207; --violet:#6d28d9; --blue:#1d4ed8; }
  .app[data-theme=dark] { --pink:#f472b6; --amber:#fbbf24; --violet:#a78bfa; --blue:#60a5fa; }
  .app[data-skin=classic][data-theme=dark] { --bg:#060a14; --surface:#0f172a; --panel:rgba(17,24,43,.62); --row:rgba(255,255,255,.04); --text:#e7ecf6; --muted:#a0abc2; --line:rgba(255,255,255,.1); --soft:#18213a; --orange:#2dd4bf; --orange-soft:#123640; --green:#34d399; --pink:#f472b6; --amber:#fbbf24; --violet:#a78bfa; --blue:#60a5fa; --button-bg:color-mix(in srgb,#2dd4bf 18%,transparent); --button-text:#2dd4bf; --button-line:color-mix(in srgb,#2dd4bf 45%,transparent); --today:#0f766e; --sky:radial-gradient(1200px 700px at 15% -10%,#17305e 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#3b1b52 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#0d3b44 0%,transparent 60%); --clock:linear-gradient(120deg,#fff 30%,#a5b4fc 70%,#5eead4); --radius:24px; --shadow:0 20px 50px -20px rgba(0,0,0,.6); }
  .app[data-skin=classic][data-theme=light] { --bg:#eef2f7; --surface:#fff; --panel:rgba(255,255,255,.82); --row:rgba(15,23,42,.035); --text:#0f172a; --muted:#566074; --line:rgba(15,23,42,.12); --soft:#e6ebf2; --orange:#0f766e; --orange-soft:#d5f0ec; --green:#047857; --pink:#be185d; --amber:#a16207; --violet:#6d28d9; --blue:#1d4ed8; --button-bg:#0f766e; --button-text:#fff; --button-line:#0f766e; --today:#0f766e; --sky:radial-gradient(1200px 700px at 15% -10%,#dbeafe 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#ede9fe 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#ccfbf1 0%,transparent 60%); --clock:linear-gradient(120deg,#0f172a 30%,#4f46e5 70%,#0d9488); --radius:24px; --shadow:0 10px 30px -18px rgba(15,23,42,.35); }
  .app[data-skin=terracotta][data-theme=dark] { --bg:#19212d; --surface:#222c3a; --panel:#222c3a; --row:rgba(255,240,222,.045); --text:#f1e7d8; --muted:#b3ab9f; --line:rgba(255,236,214,.12); --soft:#2b3646; --orange:#93c19d; --orange-soft:#2f4440; --green:#93c19d; --pink:#e97a5c; --amber:#e6a94d; --violet:#c99bb9; --blue:#92b2cf; --button-bg:color-mix(in srgb,#93c19d 18%,transparent); --button-text:#93c19d; --button-line:color-mix(in srgb,#93c19d 45%,transparent); --today:#4c7657; --sky:radial-gradient(900px 600px at 0% -10%,rgba(201,87,62,.14),transparent 60%),radial-gradient(800px 600px at 100% 100%,rgba(95,138,105,.12),transparent 60%); --clock:linear-gradient(#fbf3e7,#fbf3e7); --radius:22px; --shadow:0 14px 30px -18px rgba(0,0,0,.75); }
  .app[data-skin=terracotta][data-theme=light] { --bg:#efe4d3; --surface:#f8f0e4; --panel:#f8f0e4; --row:rgba(92,62,40,.05); --text:#3a2d25; --muted:#6a5c51; --line:rgba(92,62,40,.16); --soft:#eee1cf; --orange:#33633f; --orange-soft:#d5e5d2; --green:#33633f; --pink:#b04330; --amber:#8f5714; --violet:#7d4d6e; --blue:#3b648a; --button-bg:#33633f; --button-text:#fff; --button-line:#33633f; --today:#33633f; --sky:radial-gradient(900px 600px at 0% -10%,rgba(201,87,62,.12),transparent 60%),radial-gradient(800px 600px at 100% 100%,rgba(95,138,105,.12),transparent 60%); --clock:linear-gradient(#2e231c,#2e231c); --radius:22px; --shadow:0 12px 26px -18px rgba(92,62,40,.45); }
  .app[data-skin=carbon][data-theme=dark] { --bg:#131418; --surface:#1c1d22; --panel:#1c1d22; --row:#232429; --text:#f4f5f7; --muted:#a0a4ad; --line:rgba(255,255,255,.075); --soft:#26282d; --orange:#45bf6c; --orange-soft:#1f3a2a; --green:#45bf6c; --pink:#f0776a; --amber:#f7a43b; --violet:#8c95f5; --blue:#4fa3d9; --button-bg:color-mix(in srgb,#45bf6c 18%,transparent); --button-text:#45bf6c; --button-line:color-mix(in srgb,#45bf6c 45%,transparent); --today:#1f7f42; --sky:linear-gradient(transparent,transparent); --clock:linear-gradient(#fff,#fff); --radius:20px; --shadow:inset 0 1px 0 rgba(255,255,255,.07),0 12px 24px -12px rgba(0,0,0,.85); }
  .app[data-skin=carbon][data-theme=light] { --bg:#e9eaed; --surface:#f6f7f9; --panel:#f6f7f9; --row:#eeeff2; --text:#1b1d22; --muted:#5f636d; --line:rgba(20,22,28,.1); --soft:#e6e8ec; --orange:#126a31; --orange-soft:#d3eadb; --green:#126a31; --pink:#b93526; --amber:#935a0b; --violet:#4f55db; --blue:#1f6296; --button-bg:#126a31; --button-text:#fff; --button-line:#126a31; --today:#126a31; --sky:linear-gradient(transparent,transparent); --clock:linear-gradient(#0e0f12,#0e0f12); --radius:20px; --shadow:inset 0 1px 0 rgba(255,255,255,.9),0 10px 22px -14px rgba(20,22,28,.4); }
  .app[data-skin=winter][data-theme=dark] { --bg:#08182a; --surface:#0f2639; --panel:rgba(22,46,70,.6); --row:rgba(190,225,255,.05); --text:#e8f2fb; --muted:#a3b9ce; --line:rgba(190,225,255,.16); --soft:#16324a; --orange:#5fd8ee; --orange-soft:#133f54; --green:#5eead4; --pink:#fb7185; --amber:#fbbf24; --violet:#b4b4fb; --blue:#7cc4fa; --button-bg:color-mix(in srgb,#5fd8ee 18%,transparent); --button-text:#5fd8ee; --button-line:color-mix(in srgb,#5fd8ee 45%,transparent); --today:#0e7490; --sky:radial-gradient(900px 520px at 50% -12%,rgba(56,189,248,.2),transparent 62%),radial-gradient(700px 520px at 100% 35%,rgba(45,212,191,.1),transparent 60%),radial-gradient(800px 620px at 0% 100%,rgba(37,78,140,.34),transparent 62%); --clock:linear-gradient(#fff,#fff); --radius:22px; --shadow:0 20px 50px -20px rgba(0,0,0,.6); }
  .app[data-skin=winter-light][data-theme=dark] { --bg:#3d5a73; --surface:#3e5b74; --panel:rgba(28,52,74,.42); --row:rgba(255,255,255,.07); --text:#fff; --muted:#dbe7f1; --line:rgba(255,255,255,.24); --soft:#486882; --orange:#a4f5f8; --orange-soft:#2f566c; --green:#7ef0b0; --pink:#ffb3be; --amber:#fde047; --violet:#dcd2ff; --blue:#cfe3ff; --button-bg:rgba(16,42,62,.42); --button-text:#a4f5f8; --button-line:color-mix(in srgb,#a4f5f8 45%,transparent); --today:#155e75; --sky:radial-gradient(520px 360px at 100% 0%,rgba(190,222,242,.2),transparent 70%),radial-gradient(700px 520px at 0% 40%,rgba(18,40,62,.35),transparent 65%),linear-gradient(180deg,#44627c 0%,#3b5870 45%,#4a6983 100%); --clock:linear-gradient(#fff,#fff); --radius:22px; --shadow:0 14px 30px -18px rgba(10,25,40,.6); }
  .app[data-skin=frieren][data-theme=dark] { --bg:#0b1429; --surface:#151e37; --panel:#151e37; --row:#1b2543; --text:#efe6d2; --muted:#b3ac9a; --line:rgba(201,170,110,.32); --soft:#1f2947; --orange:#4fd1b5; --orange-soft:#18403f; --green:#45c486; --pink:#ec8494; --amber:#e3b443; --violet:#aba4f2; --blue:#86a9e0; --button-bg:color-mix(in srgb,#4fd1b5 18%,transparent); --button-text:#4fd1b5; --button-line:color-mix(in srgb,#4fd1b5 45%,transparent); --today:#1f7a6a; --sky:radial-gradient(900px 520px at 70% -10%,rgba(74,98,160,.35),transparent 65%),radial-gradient(800px 600px at 0% 100%,rgba(30,60,90,.4),transparent 62%); --clock:linear-gradient(#f6ecd6,#f6ecd6); --radius:12px; --shadow:0 14px 24px -12px rgba(3,8,20,.75); }
  .app[data-skin=frieren][data-theme=light] { --bg:#4a6b7c; --surface:#f4ecda; --panel:#f2e8d3; --row:#f8f2e3; --text:#3a2e22; --muted:#6b5c48; --line:rgba(150,118,70,.38); --soft:#e9dcc0; --orange:#20695e; --orange-soft:#d3e2d3; --green:#2c6f49; --pink:#943343; --amber:#7f590f; --violet:#564cab; --blue:#3b5f97; --button-bg:#20695e; --button-text:#fff; --button-line:#20695e; --today:#20695e; --sky:radial-gradient(700px 420px at 95% 80%,rgba(220,235,225,.12),transparent 65%),linear-gradient(180deg,#4d7079 0,#486b77 45%,#3f6171 75%,#395b6b 100%); --clock:linear-gradient(#fffaf0,#fffaf0); --radius:12px; --shadow:0 14px 24px -12px rgba(10,22,35,.7); }
`, N = e`
  :host { display:block; min-height:100vh; font:14px/1.5 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
  * { box-sizing:border-box; }
  .app { --bg:var(--primary-background-color,#f6f0e8); --surface:var(--card-background-color,#fffaf4); --text:var(--primary-text-color,#2f2a24); --muted:var(--secondary-text-color,#71665d); --line:var(--divider-color,#e8ddd1); --soft:var(--secondary-background-color,#f4e9dd); --orange:#a54415; --orange-soft:color-mix(in srgb,var(--orange) 12%,var(--surface)); --green:#3f7654; --today:#a54415; --shadow:0 16px 48px rgba(45,28,12,.08); display:flex; position:relative; min-height:100vh; background:radial-gradient(circle at top right,rgba(232,187,146,.2),transparent 28%),var(--bg); color:var(--text); }
  .app[data-theme=light] { --bg:#f6f0e8; --surface:#fffaf4; --text:#2f2a24; --muted:#6b6057; --line:#e7dbcf; --soft:#f3e8da; }
  .app[data-theme=dark] { --bg:#161412; --surface:#201c18; --text:#f4eee7; --muted:#c5b8ab; --line:#42372f; --soft:#2c241e; --orange:#f0a15e; --orange-soft:#39271b; --green:#95d0ad; --shadow:0 16px 48px rgba(0,0,0,.28); }
  .app[data-theme=dark]:not([data-skin]) { background:var(--bg); }
  .app[data-skin] { background:var(--bg); }
  .app[data-skin]::before { content:""; position:fixed; inset:0; pointer-events:none; background:var(--sky); }
  .app>* { position:relative; }

  h1,h2,h3,p { margin:0; }
  h1,h2 { display:flex; align-items:center; gap:10px; }
  h1 { margin-bottom:16px; font-size:24px; font-weight:700; letter-spacing:-.3px; }
  h2 { font-size:17px; font-weight:600; }
  h3 { margin:20px 0 10px; font-size:13px; font-weight:600; }
  .muted { color:var(--muted); }
  ha-icon { --mdc-icon-size:20px; display:inline-grid; place-items:center; flex:none; }
  button { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:0 15px; border:1px solid var(--line); border-radius:14px; background:var(--panel,var(--surface)); color:var(--text); font:inherit; font-weight:600; cursor:pointer; transition:background .15s,border-color .15s; -webkit-tap-highlight-color:transparent; }
  button:hover { background:var(--soft); }
  button:focus-visible { outline:3px solid var(--orange); outline-offset:3px; }
  .primary { border-color:var(--button-line,var(--today)); background:var(--button-bg,var(--today)); color:var(--button-text,#fff); }
  .primary:hover { background:color-mix(in srgb,var(--today) 88%,#000); color:#fff; }

  main { flex:1; min-width:0; max-width:1400px; margin:0 auto; padding:28px 32px 40px; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr)); align-items:start; gap:18px; }
  .surface { padding:20px; border:1px solid var(--line); border-radius:var(--radius,24px); background:var(--panel,var(--surface)); color:var(--text); box-shadow:var(--shadow); }
  .surface h2+p { margin-top:12px; }
  .surface .primary { margin-top:16px; }
  .title-icon { display:grid; place-items:center; flex:none; width:36px; height:36px; border-radius:12px; color:var(--c); background:color-mix(in srgb,var(--c) 16%,transparent); }
  .status { display:flex; align-items:center; gap:7px; margin-bottom:8px; font-weight:600; color:var(--green); }

  .options { display:flex; gap:10px; }
  .options button { flex:1; flex-direction:column; gap:7px; min-width:0; padding:15px 8px; border-radius:16px; background:var(--row,var(--surface)); }
  .options button:hover { background:var(--soft); }
  .options button.active { color:var(--orange); border-color:var(--orange); background:var(--orange-soft); }
  .option-icon { font-size:25px; font-weight:400; line-height:1.3; }
  .palettes { display:grid; grid-template-columns:repeat(auto-fit,minmax(104px,1fr)); }
  .palette-colors { display:flex; padding:3px; border:1px solid var(--line); border-radius:999px; background:var(--surface); }
  .palette-colors i { width:16px; height:16px; border-radius:50%; } .palette-colors i+i { margin-left:-4px; }

  .column { display:grid; gap:18px; } .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; } .row .primary { margin:0; }
  main.full { max-width:none; height:100vh; height:100dvh; padding:0; display:flex; flex-direction:column; min-height:0; } main.full>:last-child { flex:1; min-height:0; } main[data-page=build] { padding:12px; }
  .middle { display:grid; place-items:center; height:100%; min-height:50vh; padding:20px; } .start { max-width:440px; } .start h2 { margin-top:14px; }
  .spinner { width:38px; height:38px; border:3px solid var(--line); border-top-color:var(--orange); border-radius:50%; animation:turn 1s linear infinite; } @keyframes turn { to { transform:rotate(1turn); } }
  .problem { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0 0 12px; padding:10px 14px; border:1px solid var(--pink); border-radius:14px; background:var(--surface); color:var(--text); } main.full>.problem { flex:none; margin:12px; }
  input { width:100%; min-width:0; min-height:44px; padding:0 12px; border:1px solid var(--line); border-radius:12px; background:var(--surface); color:var(--text); font:inherit; }
  .menu-list { display:grid; gap:8px; margin:16px 0 0; padding:0; list-style:none; } .menu-list li { display:flex; flex-wrap:wrap; align-items:end; gap:10px; padding:12px; border:1px solid var(--line); border-radius:16px; background:var(--row,var(--soft)); } .menu-list li>ha-icon { height:44px; width:30px; } .menu-list li.off>ha-icon,.menu-list li.off label { opacity:.5; }
  .menu-list label { flex:1 1 150px; display:grid; gap:4px; font-size:12.5px; font-weight:600; } .menu-acts { display:flex; gap:6px; } .menu-acts button { width:44px; padding:0; } button:disabled { opacity:.4; cursor:default; }

  .alarm-bar { display:flex; align-items:center; flex-wrap:wrap; gap:12px; flex:none; margin:0 0 12px; padding:12px 16px; border-radius:14px; background:#c9353b; color:#fff; font-size:15px; } .alarm-bar span { flex:1 1 160px; } .alarm-bar button { border-color:#fff; background:#fff; color:#8f1d22; } main.full>.alarm-bar { margin:12px; }
  button.alarm-on ha-icon { color:var(--green); } button.alarm-busy ha-icon { color:#e0932f; } button.alarm-alarm { color:#fff !important; background:#c9353b !important; }

  /* Menu at the left or the right */
  .sidebar { position:sticky; top:0; display:flex; flex-direction:column; gap:12px; flex:none; width:240px; height:100vh; padding:24px 18px 18px; overflow-y:auto; border-right:1px solid var(--line); background:color-mix(in srgb,var(--surface) 90%,transparent); }
  .app[data-menu=right] .sidebar { order:2; border-right:0; border-left:1px solid var(--line); }
  .brand { display:flex; align-items:center; gap:11px; padding:10px 12px; border:1px solid var(--line); border-radius:22px; background:var(--surface); font-size:18px; line-height:1.15; letter-spacing:-.4px; box-shadow:var(--shadow); }
  .brand-symbol { display:grid; place-items:center; width:46px; height:46px; border-radius:16px; background:var(--today); color:#fff; } .brand-symbol ha-icon { --mdc-icon-size:28px; }
  .side-pages { display:flex; flex-direction:column; gap:8px; padding:12px; border:1px solid var(--line); border-radius:20px; background:var(--surface); box-shadow:var(--shadow); }
  .side-pages button { justify-content:flex-start; text-align:left; line-height:1.2; gap:11px; border-color:transparent; border-radius:14px; background:transparent; color:var(--muted); }
  .side-pages button:hover { background:var(--soft); color:var(--text); }
  .side-pages button.active { color:var(--orange); background:var(--orange-soft); border-color:color-mix(in srgb,var(--orange) 18%,var(--line)); }
  .shell-button { justify-content:flex-start; border-radius:16px; background:var(--surface); color:var(--muted); }
  .space { flex:1; } .side-pages small { padding:0 4px; font-size:12px; font-weight:600; color:var(--muted); }

  /* Menu at the top: the clock and tabs */
  .app[data-menu=top] { display:block; }
  .app[data-menu=top] main { max-width:1600px; padding:0 26px 40px; }
  .app[data-menu=top]:has(main.full) { display:flex; flex-direction:column; height:100vh; height:100dvh; } .app[data-menu=top]:has(main.full) .top-header { width:100%; flex:none; padding-bottom:12px; } .app[data-menu=top]:has(main.full) .top-line { margin-bottom:12px; } .app[data-menu=top] main.full { width:100%; flex:1; min-height:0; height:auto; max-width:none; padding:0; } .app[data-menu=top] main.full[data-page=build] { padding:0 12px 12px; }
  .top-header { max-width:1600px; margin:0 auto; padding:22px 26px 18px; }
  .top-line { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:14px 20px; margin-bottom:18px; }
  .greeting { font-size:15px; font-weight:500; color:var(--muted); }
  .clock { display:flex; align-items:baseline; flex-wrap:wrap; gap:0 14px; }
  .clock time { font-size:52px; line-height:1.1; font-weight:700; letter-spacing:-2px; font-variant-numeric:tabular-nums; }
  .clock span { font-size:16px; font-weight:500; color:var(--muted); }
  .app[data-skin] .clock time { color:transparent; background:var(--clock); -webkit-background-clip:text; background-clip:text; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; }
  .chip { padding:0 15px 0 8px; border-radius:999px; font-weight:500; }
  .chip ha-icon { --mdc-icon-size:17px; width:28px; height:28px; border-radius:50%; color:var(--c,currentColor); background:color-mix(in srgb,var(--c,currentColor) 18%,transparent); }
  .chip-round { width:44px; padding:0; } .chip-round ha-icon { --mdc-icon-size:22px; background:none; } .chip-round span { display:none; }
  .tabs { display:flex; gap:4px; padding:6px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:20px; background:var(--panel,var(--surface)); box-shadow:0 12px 30px -16px rgba(0,0,0,.35); }
  .tabs button { flex:none; border:0; background:transparent; color:var(--muted); white-space:nowrap; }
  .tabs button:hover { background:var(--row,var(--soft)); }
  .tabs button.active { color:var(--orange); background:var(--orange-soft); }
  .app[data-skin=classic] .tabs button.active { color:var(--text); background:linear-gradient(135deg,rgba(99,102,241,.42),rgba(20,184,166,.3)); box-shadow:inset 0 0 0 1px rgba(255,255,255,.13); }

  /* Menu at the bottom */
  .app[data-menu=bottom] main { padding-bottom:132px; } .app[data-menu=bottom] main.full { padding-bottom:104px; }
  .app>.floating-nav { position:fixed; left:50%; bottom:calc(18px + env(safe-area-inset-bottom)); z-index:50; transform:translateX(-50%); display:flex; gap:4px; width:max-content; max-width:calc(100vw - 32px); padding:10px 14px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:999px; background:color-mix(in srgb,var(--surface) 92%,transparent); box-shadow:0 18px 42px rgba(33,23,13,.18); backdrop-filter:blur(18px); }
  .floating-nav button { flex:none; flex-direction:column; gap:4px; min-width:74px; min-height:54px; padding:8px 14px; border-color:transparent; border-radius:999px; background:transparent; font-size:11px; line-height:1.05; }
  .floating-nav ha-icon,.mobile-nav ha-icon { --mdc-icon-size:24px; }
  .floating-nav button.active { color:var(--orange); background:var(--orange-soft); }
  .app>.mobile-nav { display:none; }

  /* Parchment, light: a serif letter, and cream words on the sky with brown ones on the cards */
  .app[data-skin=frieren] :is(h1,h2,.clock time) { font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif; letter-spacing:0; }
  .app[data-skin=frieren][data-theme=light] :is(.top-line,main>h1) { --muted:#e6ebe6; --pink:#ffc2ca; --violet:#dcd7ff; color:#fffaf0; }
  .app[data-skin=frieren][data-theme=light] .chip { background:rgba(20,35,55,.45); color:#fffaf0; }

  @media(max-width:1200px) { .sidebar { width:200px; padding:24px 12px 16px; } main { padding:24px 24px 36px; } }
  @media(max-width:900px) {
    main.full[data-page=build],.app[data-menu=bottom] main.full[data-page=build] { height:auto; min-height:100dvh; padding:10px 10px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top]:has(main[data-page=build]) { height:auto; } .app[data-menu=top] main.full[data-page=build] { min-height:0; padding:0 10px 20px; }
  }
  @media(max-width:700px) {
    .sidebar,.app>.floating-nav { display:none; }
    main,.app[data-menu=bottom] main { padding:20px 14px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top] main { padding:0 14px 32px; }
    main.full:not([data-page=build]),.app[data-menu=bottom] main.full:not([data-page=build]) { padding:0 0 calc(64px + env(safe-area-inset-bottom)); } 
    .app>.mobile-nav { position:fixed; left:0; right:0; bottom:0; z-index:40; display:grid; grid-auto-flow:column; grid-auto-columns:minmax(68px,1fr); overflow-x:auto; padding:6px 4px max(6px,env(safe-area-inset-bottom)); border-top:1px solid var(--line); background:var(--surface); box-shadow:0 -3px 15px #00000014; }
    .mobile-nav button { flex-direction:column; gap:1px; min-height:50px; padding:4px 2px; border:0; border-radius:8px; background:none; color:var(--muted); font-size:11px; font-weight:500; }
    .mobile-nav button.active { color:var(--orange); background:var(--orange-soft); }
    .top-header { padding:20px 14px 14px; } .top-line { margin-bottom:14px; }
    .greeting,.clock span { font-size:14px; } .clock time { font-size:40px; letter-spacing:-1.5px; }
    .surface { padding:16px; }
    .options { gap:8px; }
  }
`, P = [
	{
		id: "away",
		bit: 2,
		icon: "mdi:shield-lock",
		en: "Away",
		nl: "Weg"
	},
	{
		id: "home",
		bit: 1,
		icon: "mdi:shield-home",
		en: "Home",
		nl: "Thuis"
	},
	{
		id: "night",
		bit: 4,
		icon: "mdi:shield-moon",
		en: "Night",
		nl: "Nacht"
	},
	{
		id: "vacation",
		bit: 32,
		icon: "mdi:shield-airplane",
		en: "Vacation",
		nl: "Vakantie"
	},
	{
		id: "custom",
		bit: 16,
		icon: "mdi:shield-half-full",
		en: "Custom",
		nl: "Aangepast"
	}
], F = (e) => P.filter((t) => (Number(e?.attributes.supported_features) || 0) & t.bit), I = (e) => P.find((t) => e?.replace(/^arm(ed)?_/, "").replace("_bypass", "") === t.id);
function L(e) {
	return !e || ["unavailable", "unknown"].includes(e.state) ? "gone" : e.state === "triggered" ? "alarm" : e.state === "arming" || e.state === "pending" ? "busy" : e.state === "disarmed" ? "off" : "on";
}
var R = (e) => ({
	off: "mdi:shield-off-outline",
	on: I(e?.state)?.icon || "mdi:shield-lock",
	busy: "mdi:shield-alert-outline",
	alarm: "mdi:alarm-light",
	gone: "mdi:shield-home-outline"
})[L(e)];
function z(e, t) {
	let n = e?.attributes || {};
	return t === "disarm" ? !!n.code_format : !!n.code_arm_required;
}
function B(e, t) {
	return Object.entries(e).filter(([, e]) => e.enabled !== !1).map(([e, n]) => ({
		id: e,
		name: l(t, e),
		type: n.type,
		open: [
			"on",
			"open",
			"unlocked"
		].includes(t[e]?.state || ""),
		gone: s(t, e),
		modes: n.modes || [],
		always: !!n.always_on
	})).sort((e, t) => Number(t.gone) - Number(e.gone) || Number(t.open) - Number(e.open) || e.name.localeCompare(t.name));
}
function V(e = []) {
	let t = [], n = "";
	for (let { s: r, a: i, lc: a, lu: o } of e) {
		if (r === n || [
			"unavailable",
			"unknown",
			"arming",
			""
		].includes(r)) continue;
		let e = !n;
		n = r, e && r === "disarmed" || t.push({
			at: (a ?? o ?? 0) * 1e3,
			state: r,
			by: i?.changed_by || void 0,
			sensors: Object.keys(i?.open_sensors || {})
		});
	}
	return t.reverse();
}
var H = class {
	constructor(e) {
		this.found = "searching", this.sensors = {}, this.busy = !1, this.total = 0, this.stops = [], this.request = 0, this.timer = 0, this.again = 0, this.seen = "", this.run = 0, this.lost = !1, this.changed = e;
	}
	get state() {
		return this.entity ? this.hass?.states[this.entity] : void 0;
	}
	update(e) {
		let t = !this.hass;
		this.hass = e, t && this.start();
		let n = this.state?.state || "";
		if (this.found === "yes") {
			if (!n || n === "unavailable") this.lost = !0;
			else if (this.lost) {
				this.lost = !1, this.start();
				return;
			}
		}
		n !== this.seen && (this.seen = n, ["arming", "pending"].includes(n) ? this.countdown() : this.until = void 0, this.busy && this.done());
	}
	async start() {
		let e = ++this.run, t = this.hass;
		if (this.halt(), t) {
			try {
				let n = await t.callWS({ type: "alarmo/entities" });
				if (e !== this.run) return;
				let r = n.find((e) => e.area_id === 0) || n[0];
				if (!r) throw Error("no alarm yet");
				this.entity = r.entity_id, this.area = r.area_id === 0 ? null : String(r.area_id), this.found = "yes", this.seen = "", await this.readSensors();
				let i = async (n, r) => {
					let i = await t.connection?.subscribeMessage(r, { type: n });
					i && (e === this.run ? this.stops.push(i) : i());
				};
				await i("alarmo_updated", (e) => this.told(e?.data)), await i("alarmo_config_updated", () => void this.readSensors()), e === this.run && this.update(this.hass);
			} catch (t) {
				if (e !== this.run) return;
				this.found = t?.code === "unknown_command" ? "no" : "wait", this.again = window.setTimeout(() => void this.start(), this.found === "no" ? 6e4 : 1e4);
			}
			this.changed();
		}
	}
	stop() {
		this.run++, this.halt(), this.hass = void 0, this.busy = !1;
	}
	halt() {
		clearTimeout(this.again), clearTimeout(this.timer);
		for (let e of this.stops) e();
		this.stops = [];
	}
	async readSensors() {
		try {
			this.sensors = await this.hass.callWS({ type: "alarmo/sensors" }), this.changed();
		} catch {}
	}
	async countdown() {
		try {
			let { delay: e, remaining: t } = await this.hass.callWS({
				type: "alarmo/countdown",
				entity_id: this.entity
			});
			this.until = t > 0 ? Date.now() + t * 1e3 : void 0, this.total = e || t, this.changed();
		} catch {}
	}
	told(e) {
		if (!e || (e.area_id ?? null) !== this.area) return;
		let t = !!e.context_id && e.context_id === this.request;
		if (e.event === "failed_to_arm") this.refuse({
			why: "open",
			mode: I(e.command)?.id,
			sensors: Object.keys(e.open_sensors || {})
		});
		else if (t) e.event === "invalid_code_provided" || e.event === "no_code_provided" ? this.refuse({
			why: "code",
			sensors: []
		}) : e.event === "command_not_allowed" ? this.refuse({
			why: "busy",
			sensors: []
		}) : (e.event === "arm" || e.event === "disarm") && this.done();
		else return;
	}
	refuse(e) {
		clearTimeout(this.timer), this.busy = !1, this.refusal = e, this.changed();
	}
	done() {
		clearTimeout(this.timer), this.busy = !1, this.refusal = void 0, this.changed();
	}
	clear() {
		this.refusal = void 0, this.changed();
	}
	async ask(e, t) {
		let n = this.request = Math.floor(Math.random() * 2 ** 30) + 1;
		this.busy = !0, this.refusal = void 0, clearTimeout(this.timer), this.changed(), this.timer = window.setTimeout(() => {
			this.busy && n === this.request && this.refuse({
				why: "silent",
				sensors: []
			});
		}, 8e3);
		try {
			await this.hass.callService("alarmo", e, {
				entity_id: this.entity,
				...e === "skip_delay" ? {} : { context_id: n },
				...t
			});
		} catch {
			n === this.request && this.refuse({
				why: "failed",
				sensors: []
			});
		}
	}
	arm(e, t = "", n = !1) {
		return this.ask("arm", {
			mode: e,
			...t ? { code: t } : {},
			...n ? { force: n } : {}
		});
	}
	disarm(e = "") {
		return this.ask("disarm", e ? { code: e } : {});
	}
	now() {
		return this.state?.state === "arming" ? this.ask("skip_delay", {}) : Promise.resolve();
	}
}, U = class extends t {
	constructor(...e) {
		super(...e), this.settings = {}, this.admin = !1, this.language = "en", this.tick = 0, this.code = "", this.now = Date.now(), this.notice = "", this.seen = "", this.clock = 0, this.reading = 0, this.used = "", this.usedAt = 0, this.key = (e) => {
			!this.asking || this.link.state?.attributes.code_format === "text" || e.ctrlKey || e.metaKey || e.altKey || (this.link.refusal = void 0, /^\d$/.test(e.key) ? this.code += e.key : e.key === "Backspace" ? this.code = this.code.slice(0, -1) : e.key === "Enter" ? (e.preventDefault(), this.enter()) : e.key === "Escape" && (this.asking = void 0));
		};
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	name(e) {
		return this.s(e.en, e.nl);
	}
	connectedCallback() {
		super.connectedCallback(), this.clock = window.setInterval(() => {
			this.now = Date.now(), this.used && this.now - this.usedAt > 6e4 && (this.used = "");
		}, 1e3), window.addEventListener("keydown", this.key), this.hasUpdated && this.link.found !== "yes" && this.link.start();
	}
	disconnectedCallback() {
		clearInterval(this.clock), clearTimeout(this.reading), window.removeEventListener("keydown", this.key), this.code = this.used = "", this.asking = void 0, super.disconnectedCallback();
	}
	willUpdate() {
		this.now = Date.now();
		let e = this.link.state, t = `${this.link.entity}/${e?.state}`;
		t !== this.seen && (this.seen = t, this.link.busy || (this.asking = void 0, this.code = this.used = ""), clearTimeout(this.reading), this.reading = window.setTimeout(() => void this.readPast(), this.past ? 1500 : 0)), this.link.refusal && this.link.refusal.why !== "code" && (this.asking = void 0, this.code = ""), this.link.refusal?.why === "code" && this.code && (this.code = "", this.used = "");
	}
	async readPast() {
		let e = this.link.entity;
		if (e && this.hass) try {
			let t = await this.hass.callWS({
				type: "history/history_during_period",
				start_time: (/* @__PURE__ */ new Date(Date.now() - 12096e5)).toISOString(),
				entity_ids: [e],
				minimal_response: !1,
				no_attributes: !1,
				significant_changes_only: !1
			});
			this.past = V(t[e]);
		} catch {
			this.past = [];
		}
	}
	act(e, t = !1) {
		z(this.link.state, e) && !this.used ? (this.link.clear(), this.code = "", this.asking = {
			action: e,
			force: t
		}, this.updateComplete.then(() => this.renderRoot.querySelector("input.code")?.focus())) : this.send(e, this.used, t);
	}
	send(e, t, n = !1) {
		this.used = t, this.usedAt = Date.now(), e === "disarm" ? this.link.disarm(t) : this.link.arm(e, t, n);
	}
	enter() {
		let e = this.asking;
		e && this.code && !this.link.busy && this.send(e.action, this.code, e.force);
	}
	keypad() {
		let e = this.asking, t = this.link.state?.attributes.code_format === "text", r = this.link.refusal?.why === "code", i = e.action === "disarm" ? this.s("Code to switch off", "Code om uit te schakelen") : this.s("Code to switch on", "Code om in te schakelen"), a = (e) => n`<button @click=${() => {
			this.link.refusal = void 0, this.code += e;
		}}>${e}</button>`;
		return n`<div class=${`ask ${r ? "wrong" : ""}`}><p role=${r ? "alert" : u}>${r ? this.s("That code is not right. Try again.", "Die code klopt niet. Probeer het opnieuw.") : i}</p>
      ${t ? n`<input class="code" type="password" autocomplete="off" aria-label=${i} .value=${this.code} @input=${(e) => {
			this.link.refusal = void 0, this.code = e.target.value;
		}} @keydown=${(e) => {
			e.key === "Enter" && this.enter();
		}}>` : n`<div class="dots" aria-label=${this.s(`${this.code.length} digits`, `${this.code.length} cijfers`)}>${Array.from({ length: Math.max(4, this.code.length) }, (e, t) => n`<i class=${t < this.code.length ? "full" : ""}></i>`)}</div>
          <div class="pad">${"123456789".split("").map(a)}<button aria-label=${this.s("Delete", "Wissen")} ?disabled=${!this.code} @click=${() => this.code = this.code.slice(0, -1)}><ha-icon icon="mdi:backspace-outline"></ha-icon></button>${a("0")}<button class="primary" aria-label="OK" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}><ha-icon icon="mdi:check"></ha-icon></button></div>`}
      <div class="row">${t ? n`<button class="primary" ?disabled=${!this.code || this.link.busy} @click=${() => this.enter()}>OK</button>` : u}<button @click=${() => {
			this.asking = void 0, this.code = "", this.link.clear();
		}}>${this.s("Cancel", "Annuleren")}</button></div></div>`;
	}
	refused() {
		let e = this.link.refusal;
		if (!e || e.why === "code") return u;
		if (e.why === "open") {
			let t = this.hass.states, r = P.find((t) => t.id === e.mode), i = e.sensors.filter((e) => s(t, e));
			return n`<div class="refused" role="alert"><strong>${this.s("Not switched on", "Niet ingeschakeld")}</strong><p>${i.length === e.sensors.length ? this.s("These cannot be reached:", "Deze zijn niet bereikbaar:") : this.s("These are still open:", "Dit staat nog open:")}</p>
        <ul>${e.sensors.map((e) => {
				let r = ![
					"off",
					"closed",
					"locked"
				].includes(t[e]?.state || "");
				return n`<li class=${r ? "" : "closed"}><ha-icon icon=${r ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}></ha-icon>${l(t, e)}</li>`;
			})}</ul>
        ${r ? n`<div class="row"><button class="primary" ?disabled=${this.link.busy} @click=${() => this.act(r.id)}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Try again", "Opnieuw proberen")}</button><button ?disabled=${this.link.busy} @click=${() => this.act(r.id, !0)}>${this.s("Switch on without these", "Inschakelen zonder deze")}</button></div><p class="muted small">${this.s("Without these: they are not guarded until the alarm has been off.", "Zonder deze: ze worden niet bewaakt tot het alarm weer uit is geweest.")}</p>` : u}</div>`;
		}
		let t = {
			busy: this.s("That is not possible right now. Switch the alarm off first.", "Dat kan nu niet. Schakel het alarm eerst uit."),
			silent: this.s("Alarmo does not answer. Look above whether the alarm is on before you leave.", "Alarmo geeft geen antwoord. Kijk hierboven of het alarm aan staat voordat je weggaat."),
			failed: this.s("No connection with Home Assistant. Nothing was changed.", "Geen verbinding met Home Assistant. Er is niets veranderd.")
		}[e.why];
		return n`<div class="refused" role="alert"><p>${t}</p></div>`;
	}
	status() {
		let e = this.link.state, t = L(e), r = this.hass.states, i = I(e?.state) || I(e?.attributes.arm_mode), a = this.link.until ? Math.max(0, Math.ceil((this.link.until - this.now) / 1e3)) : void 0, o = t === "alarm" ? this.s("Alarm!", "Alarm!") : t === "off" ? this.s("Alarm is off", "Alarm staat uit") : t === "gone" ? this.s("Alarm cannot be reached", "Alarm is niet bereikbaar") : e.state === "arming" ? this.s("Switching on", "Wordt ingeschakeld") : e.state === "pending" ? this.s("Switch off now", "Schakel nu uit") : this.s(`Alarm is on: ${i ? this.name(i) : ""}`, `Alarm staat aan: ${i ? this.name(i) : ""}`), s = Object.keys(e?.attributes.open_sensors || {}).map((e) => l(r, e)).join(", "), c = e?.last_changed, d = e?.attributes.changed_by, f = e?.attributes.bypassed_sensors || [], p = t === "alarm" || e?.state === "pending" ? s : e?.state === "arming" ? this.s(`${i ? this.name(i) : ""}: leave the house`, `${i ? this.name(i) : ""}: verlaat het huis`) : c && t !== "gone" ? `${this.s("Since", "Sinds")} ${this.time(Date.parse(c))}${d ? ` (${d})` : ""}` : "", m = F(e), h = a !== void 0 && this.link.total ? a / this.link.total : 0;
		return n`<section class=${`card state ${t}`}><div class="now"><div class="shield">${a === void 0 ? n`<ha-icon icon=${R(e)}></ha-icon>` : n`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"></circle><circle class="left" cx="50" cy="50" r="46" pathLength="1" stroke-dasharray=${`${h} 1`}></circle></svg><b role="timer">${a}</b>`}</div>
        <div role="status"><h2>${o}</h2>${p ? n`<p>${p}</p>` : u}</div></div>
      ${f.length && t !== "off" ? n`<p class="asleep"><ha-icon icon="mdi:shield-remove-outline"></ha-icon>${this.s("Not guarded:", "Niet bewaakt:")} ${f.map((e) => l(r, e)).join(", ")}</p>` : u}
      ${this.refused()}
      ${this.asking ? this.keypad() : t === "gone" ? u : n`
        ${t === "off" ? u : n`<button class="primary big off" ?disabled=${this.link.busy} @click=${() => this.act("disarm")}><ha-icon icon="mdi:shield-off-outline"></ha-icon>${e.state === "arming" ? this.s("Cancel", "Annuleren") : this.s("Switch off", "Uitschakelen")}</button>`}
        ${e.state === "arming" ? n`<button class="big" ?disabled=${this.link.busy} @click=${() => void this.link.now()}>${this.s("Switch on right away", "Nu meteen inschakelen")}</button>` : u}
        ${t === "off" ? n`<div class="modes">${m.map((e) => n`<button ?disabled=${this.link.busy} @click=${() => {
			this.used = "", this.act(e.id);
		}}><ha-icon icon=${e.icon}></ha-icon><span>${this.name(e)}</span></button>`)}</div>${m.length ? u : n`<p class="muted">${this.s("No way to switch on is set in Alarmo yet.", "In Alarmo is nog geen stand ingesteld.")}</p>`}` : u}`}</section>`;
	}
	time(e) {
		let t = new Date(e), n = t.toDateString() === new Date(this.now).toDateString();
		return t.toLocaleString(this.language, {
			...n ? {} : {
				weekday: "short",
				day: "numeric",
				month: "short"
			},
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	kind(e) {
		let t = {
			door: ["mdi:door-closed", "mdi:door-open"],
			window: ["mdi:window-closed-variant", "mdi:window-open-variant"],
			motion: ["mdi:motion-sensor-off", "mdi:motion-sensor"],
			tamper: ["mdi:shield-check-outline", "mdi:shield-alert-outline"],
			environmental: ["mdi:smoke-detector-outline", "mdi:smoke-detector-alert"]
		}[e.type] || ["mdi:checkbox-blank-circle-outline", "mdi:alert-circle-outline"], n = e.type === "motion" ? this.s("Motion", "Beweging") : e.type === "tamper" || e.type === "environmental" ? this.s("Warning", "Melding") : e.type === "door" || e.type === "window" ? this.s("Open", "Open") : this.s("Active", "Actief"), r = e.type === "door" || e.type === "window" ? this.s("Closed", "Dicht") : this.s("Quiet", "Rustig");
		return {
			icon: e.gone ? "mdi:help-circle-outline" : t[Number(e.open)],
			text: e.gone ? this.s("Cannot be reached", "Niet bereikbaar") : e.open ? n : r
		};
	}
	sensorRow(e) {
		let { icon: t, text: r } = this.kind(e), i = e.always ? this.s("Always", "Altijd") : e.modes.map((e) => I(e)).filter((e) => !!e).map((e) => this.name(e)).join(", ");
		return n`<li class=${e.gone ? "gone" : e.open ? "open" : ""}><ha-icon icon=${t}></ha-icon><span><b>${e.name}</b>${i ? n`<small class="muted">${i}</small>` : u}</span><em>${r}</em></li>`;
	}
	sensorCard() {
		let e = B(this.link.sensors, this.hass.states), t = e.filter((e) => e.gone || e.open), r = e.filter((e) => !t.includes(e)), i = e.filter((e) => e.open && !e.gone && e.type !== "motion").length;
		return n`<section class="card"><h3><ha-icon icon="mdi:window-closed-variant"></ha-icon>${this.s("Doors, windows and sensors", "Deuren, ramen en sensoren")}</h3>
      ${e.length ? n`<p class=${`sum ${i || t.some((e) => e.gone) ? "bad" : "good"}`}><ha-icon icon=${i || t.some((e) => e.gone) ? "mdi:alert-circle-outline" : "mdi:check-circle"}></ha-icon>${i ? this.s(`${i} open`, `${i} open`) : this.s("Everything is closed", "Alles is dicht")}${t.some((e) => e.gone) ? this.s(`, ${t.filter((e) => e.gone).length} cannot be reached`, `, ${t.filter((e) => e.gone).length} niet bereikbaar`) : ""}</p>
        ${t.length ? n`<ul class="sensors">${t.map((e) => this.sensorRow(e))}</ul>` : u}
        ${r.length ? n`<details><summary>${t.length ? this.s(`Show the other ${r.length}`, `Toon de andere ${r.length}`) : this.s(`Show all ${r.length}`, `Toon alle ${r.length}`)}</summary><ul class="sensors">${r.map((e) => this.sensorRow(e))}</ul></details>` : u}` : n`<p class="muted">${this.s("Alarmo guards nothing yet. Add the sensors of your doors and windows there.", "Alarmo bewaakt nog niets. Voeg daar de sensoren van je deuren en ramen toe.")}</p>${this.admin ? this.alarmoButton() : u}`}</section>`;
	}
	planCard() {
		let e = this.hass.states, t = this.link.sensors, r = (t) => s(e, t) ? "gone" : [
			"on",
			"open",
			"unlocked"
		].includes(e[t]?.state || "") ? "open" : "shut", i = (this.house?.floors || []).map((e) => {
			let n = f(e);
			return {
				floor: e,
				runs: n,
				openings: h(e, n).filter((e) => e.opening.entity),
				items: e.items.filter((e) => e.entity && t[e.entity])
			};
		}).filter(({ openings: e, items: t }) => e.length || t.length);
		return i.length ? n`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><div class="plans">${i.map(({ floor: t, runs: i, openings: a, items: o }) => {
			let s = t.rooms.filter((e) => !e.outdoor), [c, f, p, h] = m({ rooms: s });
			return n`<figure><svg viewBox=${`${c - .7} ${f - .7} ${p - c + 1.4} ${h - f + 1.4}`} role="img" aria-label=${t.name}>
      ${s.map((e) => d`<polygon points=${e.points.map((e) => e.join(",")).join(" ")}></polygon>`)}${i.map((e) => d`<line class="wall" x1=${e.a[0]} y1=${e.a[1]} x2=${e.b[0]} y2=${e.b[1]} stroke-width=${e.exterior ? .24 : .12}></line>`)}
      ${a.map(({ opening: t, x: n, y: i, run: a, from: o, to: s }) => {
				let c = Math.max((s - o) / 2, .3), f = r(t.entity);
				return d`<g class=${f}>${f === "open" ? d`<circle cx=${n} cy=${i} r="0.62"></circle>` : u}<line x1=${n - a.dir[0] * c} y1=${i - a.dir[1] * c} x2=${n + a.dir[0] * c} y2=${i + a.dir[1] * c}><title>${l(e, t.entity)}</title></line></g>`;
			})}
      ${o.map((t) => d`<g class=${r(t.entity)}><circle class="dot" cx=${t.x} cy=${t.y} r="0.2"><title>${l(e, t.entity)}</title></circle></g>`)}</svg><figcaption>${t.name}</figcaption></figure>`;
		})}</div>
      <p class="muted small legend"><i class="open"></i>${this.s("Open", "Open")}<i class="shut"></i>${this.s("Closed", "Dicht")}<i class="gone"></i>${this.s("Cannot be reached", "Niet bereikbaar")}</p></section>` : this.house && this.admin ? n`<section class="card"><h3><ha-icon icon="mdi:floor-plan"></ha-icon>${this.s("Floor plan", "Plattegrond")}</h3><p class="muted">${this.s("Link the doors and windows to their sensors in Build house. Then you see here which one is open.", "Koppel in Huis bouwen de deuren en ramen aan hun sensor. Dan zie je hier welke open staat.")}</p></section>` : u;
	}
	get cameras() {
		return this.settings.cameras || [...new Set((this.house?.floors || []).flatMap((e) => e.items).map((e) => e.entity || "").filter((e) => e.startsWith("camera.")))];
	}
	cameraCard() {
		let e = this.hass.states, t = Object.keys(e).filter((e) => e.startsWith("camera.")).sort((t, n) => l(e, t).localeCompare(l(e, n))), r = this.cameras.filter((t) => e[t]), i = this.admin && t.length;
		return !r.length && !i ? u : n`<section class="card"><h3><ha-icon icon="mdi:cctv"></ha-icon>${this.s("Cameras", "Camera's")}${i && !this.chosen ? n`<button class="round plain" title=${this.s("Choose cameras", "Camera's kiezen")} aria-label=${this.s("Choose cameras", "Camera's kiezen")} @click=${() => this.chosen = [...r]}><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : u}</h3>
      ${this.chosen ? n`<div class="choice">${t.map((t) => n`<label class="tick"><input type="checkbox" .checked=${this.chosen.includes(t)} @change=${(e) => this.chosen = e.target.checked ? [...this.chosen, t] : this.chosen.filter((e) => e !== t)}><span>${l(e, t)}<small class="muted">${t}</small></span></label>`)}</div><div class="row"><button class="primary" @click=${async () => {
			await this.save({
				...this.settings,
				cameras: this.chosen
			}) ? (this.chosen = void 0, this.notice = "") : this.notice = this.s("Saving did not work.", "Opslaan is niet gelukt.");
		}}>${this.s("Save", "Opslaan")}</button><button @click=${() => this.chosen = void 0}>${this.s("Cancel", "Annuleren")}</button></div>${this.notice ? n`<p role="alert">${this.notice}</p>` : u}` : r.length ? n`<div class="cameras">${r.map((t) => {
			let r = e[t].attributes.entity_picture, i = s(e, t);
			return n`<button class="camera" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
				bubbles: !0,
				composed: !0,
				detail: { entityId: t }
			}))}>${r && !i ? n`<img src=${`${r}${r.includes("?") ? "&" : "?"}t=${Math.floor(this.now / 1e4)}`} alt=${l(e, t)}>` : n`<ha-icon icon="mdi:cctv-off"></ha-icon>`}<span>${l(e, t)}</span></button>`;
		})}</div>` : n`<p class="muted">${this.s("No cameras chosen yet.", "Nog geen camera's gekozen.")}</p>`}</section>`;
	}
	pastCard() {
		if (!this.past?.length) return u;
		let e = this.hass.states;
		return n`<section class="card"><h3><ha-icon icon="mdi:history"></ha-icon>${this.s("What happened", "Wat is er gebeurd")}</h3><ul class="past">${this.past.slice(0, 12).map(({ at: t, state: r, by: i, sensors: a }) => {
			let o = I(r), s = a.map((t) => l(e, t)).join(", ");
			return n`<li class=${r === "triggered" ? "alarm" : ""}><ha-icon icon=${r === "triggered" ? "mdi:alarm-light" : r === "disarmed" ? "mdi:shield-off-outline" : r === "pending" ? "mdi:door-open" : o?.icon || "mdi:shield-lock"}></ha-icon><span>${r === "triggered" ? this.s("Alarm", "Alarm") : r === "disarmed" ? this.s("Switched off", "Uitgeschakeld") : r === "pending" ? this.s("Someone came in", "Iemand kwam binnen") : `${this.s("Switched on", "Ingeschakeld")}: ${o ? this.name(o) : ""}`}${s && (r === "triggered" || r === "pending") ? `: ${s}` : ""}${i ? ` (${i})` : ""}</span><time>${this.time(t)}</time></li>`;
		})}</ul></section>`;
	}
	alarmoButton() {
		return n`<button class="primary" @click=${() => {
			history.pushState(null, "", "/alarmo"), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
		}}><ha-icon icon="mdi:cog-outline"></ha-icon>${this.s("Open the settings of Alarmo", "Instellingen van Alarmo openen")}</button>`;
	}
	missing() {
		return this.link.found === "searching" ? n`<div class="middle"><p class="muted" role="status">${this.s("Looking for the alarm…", "Alarm zoeken…")}</p></div>` : this.link.found === "wait" ? n`<section class="card lone"><h2>${this.s("The alarm is not ready yet", "Het alarm is nog niet klaar")}</h2><p class="muted">${this.s("Home Assistant or Alarmo may still be starting. This page keeps trying.", "Home Assistant of Alarmo start misschien nog op. Deze pagina blijft het proberen.")}</p></section>` : n`<section class="card lone"><h2>${this.s("Alarmo is not installed yet", "Alarmo is nog niet geïnstalleerd")}</h2><p>${this.s("Alarmo is the alarm center in Home Assistant: it guards the sensors and sets off the siren. This page is how you use it.", "Alarmo is de alarmcentrale in Home Assistant: die bewaakt de sensoren en zet de sirene aan. Met deze pagina bedien je hem.")}</p>
      ${this.admin ? n`<ol><li>${this.s("Open HACS, search for Alarmo and download it.", "Open HACS, zoek naar Alarmo en download het.")}</li><li>${this.s("Restart Home Assistant.", "Start Home Assistant opnieuw op.")}</li><li>${this.s("Go to Settings > Devices & services > Add integration, and choose Alarmo.", "Ga naar Instellingen > Apparaten & diensten > Integratie toevoegen, en kies Alarmo.")}</li><li>${this.s("Open Alarmo in the sidebar and add your sensors.", "Open Alarmo in de zijbalk en voeg je sensoren toe.")}</li></ol><button class="primary" @click=${() => void this.link.start()}><ha-icon icon="mdi:refresh"></ha-icon>${this.s("Look again", "Opnieuw zoeken")}</button>` : n`<p class="muted">${this.s("An administrator of Home Assistant can install it.", "Een beheerder van Home Assistant kan het installeren.")}</p>`}</section>`;
	}
	render() {
		let e = n`<h1><span class="title"><ha-icon icon="mdi:shield-home-outline"></ha-icon></span>${this.s("Alarm", "Alarm")}</h1>`;
		return this.link.found !== "yes" || !this.hass ? n`${e}${this.missing()}` : n`${e}<div class="grid"><div>${this.status()}${this.sensorCard()}</div><div>${this.planCard()}${this.cameraCard()}${this.pastCard()}${this.admin && Object.keys(this.link.sensors).length ? n`<p class="foot">${this.alarmoButton()}</p>` : u}</div></div>`;
	}
	static {
		this.styles = [o, e`
    h1,h2 { margin:0; } h1 { display:flex; align-items:center; gap:10px; margin-bottom:16px; font-size:24px; font-weight:700; letter-spacing:-.3px; } .title { display:grid; place-items:center; width:36px; height:36px; border-radius:12px; color:var(--orange); background:var(--orange-soft); }
    .grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:18px; align-items:start; } .grid>div { display:grid; gap:18px; min-width:0; } .card { padding:20px; box-shadow:var(--shadow); background:var(--panel,var(--surface)); }
    h3 { display:flex; align-items:center; gap:9px; margin-bottom:12px; font-size:16px; } h3 .round { margin-left:auto; margin-block:-10px; } .small { font-size:12.5px; } .plain { border-color:transparent; background:transparent; }
    .lone { max-width:620px; } .lone p,.lone ol { margin:12px 0; } .lone li { margin:6px 0; }
    .state { --c:var(--muted); } .state.on { --c:var(--green); } .state.busy { --c:#e0932f; } .state.alarm { --c:#e5484d; border-color:var(--c); background:color-mix(in srgb,#e5484d 14%,var(--surface)); }
    .now { display:flex; align-items:center; gap:18px; } .now h2 { font-size:22px; line-height:1.2; } .now p { margin-top:4px; color:var(--muted); overflow-wrap:anywhere; } .alarm .now p { color:var(--text); font-weight:600; }
    .shield { position:relative; display:grid; place-items:center; flex:none; width:92px; height:92px; border-radius:50%; color:var(--c); background:color-mix(in srgb,var(--c) 15%,transparent); } .shield ha-icon { --mdc-icon-size:46px; } .shield b { font-size:32px; font-variant-numeric:tabular-nums; } .shield svg { position:absolute; inset:0; transform:rotate(-90deg); fill:none; stroke-width:7; } .shield circle { stroke:color-mix(in srgb,var(--c) 22%,transparent); } .shield .left { stroke:var(--c); transition:stroke-dasharray 1s linear; }
    .alarm .shield { animation:beat 1s ease-in-out infinite; } @keyframes beat { 50% { transform:scale(1.07); background:color-mix(in srgb,var(--c) 34%,transparent); } } @media(prefers-reduced-motion:reduce) { .alarm .shield { animation:none; } }
    .big { width:100%; min-height:58px; margin-top:16px; font-size:16px; } .big+.big { margin-top:8px; min-height:48px; font-size:14px; } .alarm .off,.busy .off { background:var(--c); border-color:var(--c); color:#fff; } .busy .off { color:#1d1204; }
    .modes { display:grid; grid-template-columns:repeat(auto-fit,minmax(92px,1fr)); gap:10px; margin-top:18px; } .modes button { flex-direction:column; min-height:92px; padding:10px 6px; font-size:15px; } .modes ha-icon { --mdc-icon-size:32px; color:var(--orange); }
    .asleep { display:flex; gap:8px; margin-top:14px; font-weight:600; } .refused { margin-top:16px; padding:14px; border:1px solid #e0932f; border-radius:16px; background:color-mix(in srgb,#e0932f 12%,transparent); } .refused p { margin-top:4px; } .refused ul { list-style:none; margin:8px 0; padding:0; display:grid; gap:5px; font-weight:600; } .refused li { display:flex; align-items:center; gap:8px; } .refused li ha-icon { color:#e0932f; } .refused .closed { opacity:.6; } .refused .closed ha-icon { color:var(--green); }
    .row { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; } .ask { display:grid; justify-items:center; gap:12px; margin-top:18px; } .ask p { font-weight:600; } .ask .row { margin:0; } .wrong p { color:#e5484d; } .wrong .dots { animation:shake .35s; } @keyframes shake { 25% { transform:translateX(-7px); } 75% { transform:translateX(7px); } }
    .dots { display:flex; gap:12px; min-height:16px; } .dots i { width:15px; height:15px; border:2px solid var(--muted); border-radius:50%; } .dots .full { background:var(--orange); border-color:var(--orange); } .pad { display:grid; grid-template-columns:repeat(3,72px); gap:10px; } .pad button { min-height:62px; padding:0; font-size:22px; border-radius:18px; } .code { max-width:260px; text-align:center; }
    .sum { display:flex; align-items:center; gap:8px; font-weight:600; } .sum.good { color:var(--green); } .sum.bad ha-icon { color:#e0932f; } ul.sensors,.past { list-style:none; margin:10px 0 0; padding:0; display:grid; gap:2px; } .sensors li,.past li { display:flex; align-items:center; gap:11px; min-height:46px; padding:4px 2px; border-top:1px solid var(--line); } .sensors span,.past span { flex:1; min-width:0; overflow-wrap:anywhere; } .sensors b { font-weight:600; } .sensors small { display:block; font-size:12px; line-height:1.3; } .sensors em { font-style:normal; font-size:13px; color:var(--muted); text-align:right; } .sensors ha-icon,.past ha-icon { color:var(--muted); } .sensors .open em,.sensors .open ha-icon { color:#e5484d; font-weight:700; } .sensors .gone em,.sensors .gone ha-icon { color:#e0932f; font-weight:700; }
    summary { padding:12px 2px 4px; cursor:pointer; font-weight:600; color:var(--orange); } .past time { font-size:12.5px; color:var(--muted); text-align:right; } .past .alarm { font-weight:700; } .past .alarm ha-icon { color:#e5484d; }
    .plans { display:flex; flex-wrap:wrap; gap:16px; justify-content:center; } figure { flex:1 1 180px; margin:0; text-align:center; } figure svg { width:100%; max-height:min(46vh,420px); } figcaption { margin-top:4px; font-size:12.5px; font-weight:600; color:var(--muted); } polygon { fill:var(--soft); } .wall { stroke:var(--text); stroke-opacity:.55; stroke-linecap:square; }
    figure g line { stroke-width:.34; stroke-linecap:round; } .shut line { stroke:var(--green); } .open line { stroke:#e5484d; } .gone line { stroke:#e0932f; } .open circle { fill:#e5484d; fill-opacity:.28; } .dot { fill-opacity:1 !important; } .shut .dot { fill:var(--green); } .gone .dot { fill:#e0932f; }
    .legend { display:flex; flex-wrap:wrap; align-items:center; gap:4px 6px; margin-top:12px; } .legend i { width:14px; height:6px; border-radius:3px; background:var(--green); } .legend i:not(:first-child) { margin-left:10px; } .legend .open { background:#e5484d; } .legend .gone { background:#e0932f; }
    .cameras { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr)); gap:10px; } .camera { position:relative; padding:0; overflow:hidden; aspect-ratio:16/9; border-radius:14px; background:#0d1017; color:#fff; } .camera img { width:100%; height:100%; object-fit:cover; } .camera span { position:absolute; left:8px; bottom:8px; padding:2px 9px; border-radius:999px; background:rgba(10,12,18,.66); font-size:12px; } .camera ha-icon { --mdc-icon-size:30px; opacity:.6; }
    .choice { display:grid; gap:2px; max-height:320px; overflow-y:auto; } .tick { display:flex; align-items:center; gap:10px; min-height:44px; font-weight:600; } .tick small { display:block; font-weight:500; overflow-wrap:anywhere; } .foot { display:flex; justify-content:flex-end; } .middle { display:grid; place-items:center; min-height:40vh; }
    @media(max-width:1000px) { .grid { grid-template-columns:1fr; } } @media(max-width:480px) { .card { padding:16px; } .shield { width:76px; height:76px; } .shield ha-icon { --mdc-icon-size:38px; } .now h2 { font-size:19px; } }
  `];
	}
};
c([i({ attribute: !1 })], U.prototype, "hass", void 0), c([i({ attribute: !1 })], U.prototype, "link", void 0), c([i({ attribute: !1 })], U.prototype, "house", void 0), c([i({ attribute: !1 })], U.prototype, "settings", void 0), c([i({ type: Boolean })], U.prototype, "admin", void 0), c([i()], U.prototype, "language", void 0), c([i({ attribute: !1 })], U.prototype, "save", void 0), c([i({ type: Number })], U.prototype, "tick", void 0), c([a()], U.prototype, "asking", void 0), c([a()], U.prototype, "code", void 0), c([a()], U.prototype, "past", void 0), c([a()], U.prototype, "now", void 0), c([a()], U.prototype, "chosen", void 0), c([a()], U.prototype, "notice", void 0), U = c([r("family-home-alarm")], U);
// src/family-home-panel.ts
var W = "family-organizer", G = [
	{
		id: "house",
		icon: "mdi:home-outline",
		en: "House",
		nl: "Huis"
	},
	{
		id: "alarm",
		icon: "mdi:shield-home-outline",
		en: "Alarm",
		nl: "Alarm"
	},
	{
		id: "settings",
		icon: "mdi:cog",
		en: "Settings",
		nl: "Instellingen"
	}
], K = [{
	id: "build",
	icon: "mdi:home-edit-outline",
	en: "Build house",
	nl: "Huis bouwen"
}, {
	id: "menu",
	icon: "mdi:format-list-bulleted",
	en: "Edit menu",
	nl: "Menu aanpassen"
}];
function q(e, t) {
	let n = [...e.filter((e) => e.path || G.some((t) => t.id === e.id))];
	return G.forEach((e, t) => {
		n.some((t) => t.id === e.id) || n.splice(t ? n.findIndex((e) => e.id === G[t - 1].id) + 1 : 0, 0, { id: e.id });
	}), n.map((e) => {
		let n = G.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function J(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var Y = class extends t {
	constructor(...e) {
		super(...e), this.look = k(), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.alarm = {}, this.alarmTick = 0, this.link = new H(() => this.alarmTick++), this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.saveHouse = async (e, t) => {
			try {
				let n = await this._hass.callWS({
					type: "family_home/save_house",
					house: e,
					...t === void 0 ? {} : { revision: t }
				});
				return this.edited = JSON.parse(JSON.stringify(e)), this.revision = n.revision, n;
			} catch (e) {
				if (e?.code === "changed") {
					let e = await this._hass.callWS({
						type: "family_home/get",
						edit: !0
					});
					return this.edited = p(e.house), this.revision = e.revision, { error: "changed" };
				}
				return console.warn("Family Home:", e), { error: "failed" };
			}
		}, this.saveAlarm = async (e) => {
			try {
				return await this._hass.callWS({
					type: "family_home/save_alarm",
					alarm: e
				}), this.alarm = e, !0;
			} catch {
				return !1;
			}
		}, this.syncLook = () => {
			this.look = k(this.defaults);
		};
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && (this.loadDefaults(), this.load()), this.isConnected && this.link.update(e), this.requestUpdate();
	}
	get hass() {
		return this._hass;
	}
	connectedCallback() {
		super.connectedCallback(), this.syncLook(), this.stopLook = j(this.syncLook), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 5e3), this._hass && (this.loadDefaults(), this.load(), this.link.update(this._hass));
	}
	disconnectedCallback() {
		this.stopLook?.(), this.link.stop(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, K.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), super.disconnectedCallback();
	}
	async load() {
		try {
			let e = await this._hass.callWS({ type: "family_home/get" }), t = p(e.house);
			JSON.stringify(t) !== JSON.stringify(this.house) && (this.house = t), this.menu = e.menu || [], this.alarm = e.alarm || {}, this.revision = e.revision, this.problem = "";
		} catch {
			this.problem = this.s("The house could not be loaded. Family Home may still be starting.", "Het huis kon niet worden geladen. Family Home start misschien nog op.");
		}
		if (this.loaded = !0, !this.unsubscribe && this.isConnected && this._hass?.connection) {
			this.unsubscribe = () => {};
			try {
				let e = await this._hass.connection.subscribeMessage(() => void this.load(), { type: "family_home/subscribe" });
				this.isConnected ? this.unsubscribe = e : e();
			} catch {
				this.unsubscribe = void 0;
			}
		}
	}
	need(e) {
		let t = e === "view" ? "family-home-view" : "family-home-builder";
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-CbRPuSw2.js") : import("./family-home-house-builder-_9mV_2gA.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return q(this.menu, this.language.startsWith("nl"));
	}
	get current() {
		return this.page || this.entries.find((e) => !e.hidden && !e.path)?.id || "settings";
	}
	async go(e) {
		if (e === "build") {
			this.ready = !1, this.page = e;
			try {
				let e = await this._hass.callWS({
					type: "family_home/get",
					edit: !0
				});
				this.edited = p(e.house), this.revision = e.revision, this.ready = !0;
			} catch {
				this.problem = this.s("The house could not be loaded.", "Het huis kon niet worden geladen.");
			}
		} else e === "menu" && (this.draft = this.entries.map(({ id: e, path: t, hidden: n }) => {
			let r = this.menu.find((t) => t.id === e);
			return {
				id: e,
				name: r?.name || "",
				icon: r?.icon || "",
				hidden: n,
				...t ? { path: t } : {}
			};
		})), this.page = e;
	}
	closeAdmin() {
		this.admin = !1, this.draft = void 0, K.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[W];
	}
	async loadDefaults() {
		if (this.hasFamily) try {
			this.defaults = await this._hass.callWS({
				type: "family_organizer/list",
				resource: "settings"
			}), this.syncLook();
		} catch {}
	}
	get language() {
		return this._hass?.locale?.language || this._hass?.language || "en";
	}
	s(e, t) {
		return this.language.startsWith("nl") ? t : e;
	}
	familyButton(e = "shell-button") {
		return this.hasFamily ? n`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => J(`/${W}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : u;
	}
	homeAssistantButton(e = "shell-button") {
		return n`<button type="button" class=${e} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: {}
		}))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButton(e, t, r, i) {
		let a = !i && this.current === e, o = e === "alarm" && this.link.found === "yes" ? this.link.state : void 0;
		return o && r === "mdi:shield-home-outline" && (r = R(o)), n`<button type="button" class=${`${a ? "active" : ""} ${o ? `alarm-${L(o)}` : ""}`} aria-current=${a ? "page" : u} title=${t} @click=${() => i ? J(i) : void this.go(e)}><ha-icon icon=${r} aria-hidden="true"></ha-icon><span>${t}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? K.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : u;
	}
	sideMenu() {
		return n`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? n`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : u}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let e = this.now.getHours(), t = this._hass?.user?.name?.split(/\s+/)[0], r = e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), i = this._hass?.locale?.time_format === "12";
		return n`<header class="top-header"><div class="top-line"><div><div class="greeting">${r}${t ? `, ${t}` : ""}</div>
        <div class="clock"><time>${this.now.toLocaleTimeString(this.language, {
			hour: "numeric",
			minute: "2-digit",
			...i ? { hour12: !0 } : { hourCycle: "h23" }
		})}</time><span>${this.now.toLocaleDateString(this.language, {
			weekday: "long",
			day: "numeric",
			month: "long"
		})}</span></div></div>
        <div class="chips">${this.familyButton("chip")}${this.homeAssistantButton("chip chip-round")}</div></div>
      <nav class="tabs" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}</nav></header>`;
	}
	bottomMenu(e) {
		return n`<nav class=${e} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: e, look: t } = E(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), r = this.look.menu;
		return n`<div class="app" data-theme=${t} data-skin=${e || u} data-menu=${r}>
      ${r === "top" ? this.topMenu() : r === "bottom" ? u : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${this.alarmBar()}${this.problem ? n`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : u}${this.renderPage()}</main>
      ${r === "bottom" ? this.bottomMenu("floating-nav") : u}${r === "top" ? u : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		switch (this.current) {
			case "house": return this.housePage();
			case "alarm": return n`<family-home-alarm .hass=${this._hass} .link=${this.link} .house=${this.house} .settings=${this.alarm} .admin=${this.isAdmin} .language=${this.language} .save=${this.saveAlarm} .tick=${this.alarmTick}></family-home-alarm>`;
			case "build": return this.isAdmin && this.ready && this.need("build") ? n`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass.states} .registry=${this._hass} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
			case "menu": return this.menuPage();
			default: return this.settings();
		}
	}
	alarmBar() {
		let e = this.link.found === "yes" ? this.link.state : void 0;
		if (this.current === "alarm" || !e || !["pending", "triggered"].includes(e.state)) return u;
		let t = Object.keys(e.attributes.open_sensors || {}).map((e) => l(this._hass.states, e)).join(", ");
		return n`<div class="alarm-bar" role="alert"><ha-icon icon="mdi:alarm-light"></ha-icon><span><b>${e.state === "triggered" ? this.s("Alarm!", "Alarm!") : this.s("Switch off the alarm now", "Schakel nu het alarm uit")}</b>${t ? ` ${t}` : ""}</span><button type="button" @click=${() => void this.go("alarm")}>${this.s("Open alarm", "Naar het alarm")}</button></div>`;
	}
	waiting() {
		return n`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`;
	}
	housePage() {
		return this.loaded ? g(this.house) ? n`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? n`<button type="button" class="primary" @click=${() => {
			this.admin = !0, this.go("build");
		}}>${this.s("Build the house", "Huis bouwen")}</button>` : u}</section></div>` : this.need("view") ? n`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-view>` : this.waiting() : this.waiting();
	}
	menuPage() {
		let e = this.draft || [], t = this.language.startsWith("nl"), r = (t, n) => this.draft = e.map((e, r) => r === t ? {
			...e,
			...n
		} : e), i = (t, n) => {
			let r = [...e], [i] = r.splice(t, 1);
			r.splice(t + n, 0, i), this.draft = r;
		}, a = (e) => e.target.value.trim(), o = e.some((e) => e.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(e.icon) || e.path !== void 0 && !/^\/(?!\/)[^\s\\]*$/.test(e.path));
		return n`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${e.map((o, s) => {
			let c = G.find((e) => e.id === o.id), l = c ? t ? c.nl : c.en : this.s("Link", "Snelkoppeling");
			return n`<li class=${o.hidden ? "off" : ""}><ha-icon icon=${o.icon || c?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${o.name || ""} placeholder=${l} @input=${(e) => r(s, { name: a(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${o.icon || ""} placeholder=${c?.icon || "mdi:link-variant"} @input=${(e) => r(s, { icon: a(e) })}></label>
          ${c ? u : n`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${o.path || ""} placeholder="/energy" @input=${(e) => r(s, { path: a(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!s} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => i(s, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${s === e.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => i(s, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${c ? n`<button type="button" ?disabled=${c.id === "settings"} aria-pressed=${!o.hidden} title=${o.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${o.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => r(s, { hidden: !o.hidden })}><ha-icon icon=${o.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : n`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = e.filter((e, t) => t !== s)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`;
		})}</ul>
      ${o ? n`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : u}
      <div class="row"><button type="button" @click=${() => this.draft = [...e, {
			id: `link-${Math.random().toString(36).slice(2, 9)}`,
			name: "",
			icon: "",
			path: ""
		}]}><ha-icon icon="mdi:link-variant-plus"></ha-icon>${this.s("Add a link", "Snelkoppeling toevoegen")}</button><button type="button" class="primary" ?disabled=${o} @click=${() => void this.saveMenu()}>${this.s("Save", "Opslaan")}</button></div></section>`;
	}
	async saveMenu() {
		let e = this.draft.map(({ id: e, name: t, icon: n, hidden: r, path: i }) => ({
			id: e,
			...t ? { name: t } : {},
			...n ? { icon: n } : {},
			...r ? { hidden: r } : {},
			...i ? { path: i } : {}
		}));
		try {
			await this._hass.callWS({
				type: "family_home/save_menu",
				menu: e
			}), this.menu = e, this.problem = "", this.page = "settings";
		} catch {
			this.problem = this.s("The menu could not be saved.", "Het menu kon niet worden opgeslagen.");
		}
	}
	icon(e, t) {
		return n`<span class="title-icon" style=${`--c:var(--${t})`}><ha-icon icon=${e} aria-hidden="true"></ha-icon></span>`;
	}
	choice(e, t, r) {
		return n`<h3>${e}</h3><div class="options" role="group" aria-label=${e}>${r.map((e) => n`<button type="button" class=${this.look[t] === e.id ? "active" : ""} aria-pressed=${this.look[t] === e.id} @click=${() => A({ [t]: e.id })}><span class="option-icon" aria-hidden="true">${e.icon}</span>${this.s(e.en, e.nl)}</button>`)}</div>`;
	}
	settings() {
		let e = this.s("Color theme", "Kleurthema");
		return n`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", v)}
          <h3>${e}</h3><div class="options palettes" role="group" aria-label=${e}>${_.map((e) => n`<button type="button" class=${this.look.palette === e.id ? "active" : ""} aria-pressed=${this.look.palette === e.id} @click=${() => A({ palette: e.id })}><span class="palette-colors" aria-hidden="true">${e.colors.map((e) => n`<i style=${`background:${e}`}></i>`)}</span>${this.s(e.en, e.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", y)}
        </section>
        <div class="column">${this.isAdmin ? n`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? n`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : n`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : u}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? n`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => J(`/${W}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : n`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [N, M];
	}
};
c([a()], Y.prototype, "look", void 0), c([a()], Y.prototype, "page", void 0), c([a()], Y.prototype, "admin", void 0), c([a()], Y.prototype, "house", void 0), c([a()], Y.prototype, "edited", void 0), c([a()], Y.prototype, "menu", void 0), c([a()], Y.prototype, "draft", void 0), c([a()], Y.prototype, "revision", void 0), c([a()], Y.prototype, "loaded", void 0), c([a()], Y.prototype, "ready", void 0), c([a()], Y.prototype, "problem", void 0), c([a()], Y.prototype, "alarm", void 0), c([a()], Y.prototype, "alarmTick", void 0), c([a()], Y.prototype, "now", void 0), Y = c([r("family-home-panel")], Y);
export { Y as FamilyHomePanel, q as menuEntries };
