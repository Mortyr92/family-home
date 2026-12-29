import { a as e, c as t, i as n, n as r, o as i, t as a, u as o } from "./family-home-decorate-CNNUJrGC.js";
import { M as s, x as c } from "./family-home-house-BmxO3a_8.js";
// src/look.ts
var l = [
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
], u = [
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
], d = [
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
], f = {
	theme: "family-organizer-theme",
	palette: "family-organizer-palette",
	menu: "family-organizer-layout"
}, p = "family-organizer-sweet-home", m = "family-look-changed", h = (e) => e === "light" || e === "dark" ? e : "auto", g = (e) => l.some((t) => t.id === e) ? String(e) : "standard";
function _(e, t) {
	return d.some((t) => t.id === e) ? e : e === "sweethome" ? "top" : t === "bottom" ? "bottom" : "left";
}
function v(e, t, n) {
	let r = l.find((t) => t.id === e)?.skin || "", i = t === "dark" || t === "auto" && !!n;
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
function y(e, t) {
	return e === "sweethome" ? l.find((e) => e.skin && e.skin === t)?.id || "standard" : "";
}
function b() {
	try {
		return JSON.parse(localStorage.getItem(p) || "null")?.theme;
	} catch {
		return;
	}
}
function x(e = {}) {
	let t = localStorage.getItem(f.theme), n = localStorage.getItem(f.palette), r = localStorage.getItem(f.menu);
	return {
		theme: h(t || e.theme),
		palette: g(n || y(t, b()) || e.palette),
		menu: _(r || e.layout, e.overview_position)
	};
}
function S(e) {
	let t = y(localStorage.getItem(f.theme), b());
	t && !localStorage.getItem(f.palette) && localStorage.setItem(f.palette, t);
	for (let [t, n] of Object.entries(e)) localStorage.setItem(f[t], n);
	window.dispatchEvent(new CustomEvent(m));
}
function C(e) {
	let t = (t) => {
		(!t.key || Object.values(f).includes(t.key)) && e();
	};
	return window.addEventListener(m, e), window.addEventListener("storage", t), () => {
		window.removeEventListener(m, e), window.removeEventListener("storage", t);
	};
}
// src/palette-styles.ts
var w = o`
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
`, T = o`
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
`, E = "family-organizer", D = [{
	id: "house",
	icon: "mdi:home-outline",
	en: "House",
	nl: "Huis"
}, {
	id: "settings",
	icon: "mdi:cog",
	en: "Settings",
	nl: "Instellingen"
}], O = [{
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
function k(e, t) {
	let n = e.filter((e) => e.path || D.some((t) => t.id === e.id));
	return [...n, ...D.filter((e) => !n.some((t) => t.id === e.id))].map((e) => {
		let n = D.find((t) => t.id === e.id);
		return {
			id: e.id,
			name: e.name || (n ? t ? n.nl : n.en : e.path),
			icon: e.icon || n?.icon || "mdi:link-variant",
			path: n ? void 0 : e.path,
			hidden: !!e.hidden && e.id !== "settings"
		};
	});
}
function A(e) {
	history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
var j = class extends e {
	constructor(...e) {
		super(...e), this.look = x(), this.page = "", this.admin = !1, this.menu = [], this.revision = 0, this.loaded = !1, this.ready = !1, this.problem = "", this.now = /* @__PURE__ */ new Date(), this.defaults = {}, this.saveHouse = async (e, t) => {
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
					return this.edited = s(e.house), this.revision = e.revision, { error: "changed" };
				}
				return console.warn("Family Home:", e), { error: "failed" };
			}
		}, this.syncLook = () => {
			this.look = x(this.defaults);
		};
	}
	set hass(e) {
		let t = !this._hass;
		this._hass = e, t && (this.loadDefaults(), this.load()), this.requestUpdate();
	}
	get hass() {
		return this._hass;
	}
	connectedCallback() {
		super.connectedCallback(), this.syncLook(), this.stopLook = C(this.syncLook), this.now = /* @__PURE__ */ new Date(), this.clock = window.setInterval(() => this.now = /* @__PURE__ */ new Date(), 5e3), this._hass && (this.loadDefaults(), this.load());
	}
	disconnectedCallback() {
		this.stopLook?.(), this.unsubscribe?.(), this.unsubscribe = void 0, this.admin = !1, this.draft = void 0, O.some((e) => e.id === this.page) && (this.page = ""), window.clearInterval(this.clock), super.disconnectedCallback();
	}
	async load() {
		try {
			let e = await this._hass.callWS({ type: "family_home/get" }), t = s(e.house);
			JSON.stringify(t) !== JSON.stringify(this.house) && (this.house = t), this.menu = e.menu || [], this.revision = e.revision, this.problem = "";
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
		return customElements.get(t) ? !0 : ((e === "view" ? import("./family-home-house-view-DZ3tq_3q.js") : import("./family-home-house-builder-CiVnqot2.js")).then(() => this.requestUpdate(), () => {
			this.problem = this.s("The 3D part could not be loaded. Reload the page.", "Het 3D-deel kon niet worden geladen. Ververs de pagina.");
		}), !1);
	}
	get isAdmin() {
		return !!this._hass?.user?.is_admin;
	}
	get entries() {
		return k(this.menu, this.language.startsWith("nl"));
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
				this.edited = s(e.house), this.revision = e.revision, this.ready = !0;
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
		this.admin = !1, this.draft = void 0, O.some((e) => e.id === this.page) && (this.page = "settings");
	}
	get hasFamily() {
		return !!this._hass?.panels?.[E];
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
		return this.hasFamily ? t`<button type="button" class=${e} style="--c:var(--pink)" @click=${() => A(`/${E}`)}><ha-icon icon="mdi:account-group" aria-hidden="true"></ha-icon><span>${this.s("Family", "Gezin")}</span></button>` : i;
	}
	homeAssistantButton(e = "shell-button") {
		return t`<button type="button" class=${e} aria-label=${this.s("Open the menu of Home Assistant", "Menu van Home Assistant openen")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0,
			detail: {}
		}))}><ha-icon icon="mdi:menu" aria-hidden="true"></ha-icon><span>Home Assistant</span></button>`;
	}
	pageButton(e, n, r, a) {
		let o = !a && this.current === e;
		return t`<button type="button" class=${o ? "active" : ""} aria-current=${o ? "page" : i} title=${n} @click=${() => a ? A(a) : void this.go(e)}><ha-icon icon=${r} aria-hidden="true"></ha-icon><span>${n}</span></button>`;
	}
	pageButtons() {
		return this.entries.filter((e) => !e.hidden).map((e) => this.pageButton(e.id, e.name, e.icon, e.path));
	}
	adminButtons() {
		return this.admin ? O.map((e) => this.pageButton(e.id, this.s(e.en, e.nl), e.icon)) : i;
	}
	sideMenu() {
		return t`<aside class="sidebar"><div class="brand"><span class="brand-symbol"><ha-icon icon="mdi:home-city" aria-hidden="true"></ha-icon></span><span>Family<br><strong>Home</strong></span></div>
      <nav class="side-pages" aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}</nav>
      ${this.admin ? t`<nav class="side-pages admin" aria-label=${this.s("Management", "Beheer")}><small>${this.s("Management", "Beheer")}</small>${this.adminButtons()}</nav>` : i}<span class="space"></span>
      ${this.familyButton()}${this.homeAssistantButton()}</aside>`;
	}
	topMenu() {
		let e = this.now.getHours(), n = this._hass?.user?.name?.split(/\s+/)[0], r = e < 12 ? this.s("Good morning", "Goedemorgen") : e < 18 ? this.s("Good afternoon", "Goedemiddag") : this.s("Good evening", "Goedenavond"), i = this._hass?.locale?.time_format === "12";
		return t`<header class="top-header"><div class="top-line"><div><div class="greeting">${r}${n ? `, ${n}` : ""}</div>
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
		return t`<nav class=${e} aria-label=${this.s("Navigation", "Navigatie")}>${this.pageButtons()}${this.adminButtons()}${this.familyButton("")}${this.homeAssistantButton("")}</nav>`;
	}
	render() {
		let { skin: e, look: n } = v(this.look.palette, this.look.theme, this._hass?.themes?.darkMode), r = this.look.menu;
		return t`<div class="app" data-theme=${n} data-skin=${e || i} data-menu=${r}>
      ${r === "top" ? this.topMenu() : r === "bottom" ? i : this.sideMenu()}
      <main class=${this.current === "house" || this.current === "build" ? "full" : ""} data-page=${this.current}>${this.problem ? t`<div class="problem" role="alert"><span>${this.problem}</span><button type="button" @click=${() => void this.load()}>${this.s("Try again", "Opnieuw")}</button></div>` : i}${this.renderPage()}</main>
      ${r === "bottom" ? this.bottomMenu("floating-nav") : i}${r === "top" ? i : this.bottomMenu("mobile-nav")}
    </div>`;
	}
	renderPage() {
		switch (this.current) {
			case "house": return this.housePage();
			case "build": return this.isAdmin && this.ready && this.need("build") ? t`<family-home-builder .saved=${this.edited} .revision=${this.revision} .states=${this._hass.states} .registry=${this._hass} .language=${this.language} .save=${this.saveHouse}></family-home-builder>` : this.waiting();
			case "menu": return this.menuPage();
			default: return this.settings();
		}
	}
	waiting() {
		return t`<div class="middle"><span class="spinner" role="status" aria-label=${this.s("Loading", "Laden")}></span></div>`;
	}
	housePage() {
		return this.loaded ? c(this.house) ? t`<div class="middle"><section class="surface start"><span class="title-icon" style="--c:var(--orange)"><ha-icon icon="mdi:home-edit-outline"></ha-icon></span><h2>${this.s("There is no house yet", "Er is nog geen huis")}</h2><p class="muted">${this.isAdmin ? this.s("Build it in the 3D configurator: draw the rooms, put in the lamps and link them to your devices.", "Bouw het in de 3D-configurator: teken de kamers, zet de lampen erin en koppel ze aan je apparaten.") : this.s("An administrator of Home Assistant can build it, under Settings.", "Een beheerder van Home Assistant kan het bouwen, onder Instellingen.")}</p>${this.isAdmin ? t`<button type="button" class="primary" @click=${() => {
			this.admin = !0, this.go("build");
		}}>${this.s("Build the house", "Huis bouwen")}</button>` : i}</section></div>` : this.need("view") ? t`<family-home-view .hass=${this._hass} .house=${this.house} .language=${this.language}></family-home-view>` : this.waiting() : this.waiting();
	}
	menuPage() {
		let e = this.draft || [], n = this.language.startsWith("nl"), r = (t, n) => this.draft = e.map((e, r) => r === t ? {
			...e,
			...n
		} : e), a = (t, n) => {
			let r = [...e], [i] = r.splice(t, 1);
			r.splice(t + n, 0, i), this.draft = r;
		}, o = (e) => e.target.value.trim(), s = e.some((e) => e.icon && !/^[a-z0-9]+:[a-z0-9-]+$/.test(e.icon) || e.path !== void 0 && !/^\/(?!\/)[^\s\\]*$/.test(e.path));
		return t`<h1>${this.icon("mdi:format-list-bulleted", "blue")}${this.s("Edit menu", "Menu aanpassen")}</h1><section class="surface"><p class="muted">${this.s("This menu is the same on every device. The first page in it is the one Family Home opens with.", "Dit menu is op elk apparaat hetzelfde. De bovenste pagina is waar Family Home mee opent.")}</p>
      <ul class="menu-list">${e.map((s, c) => {
			let l = D.find((e) => e.id === s.id), u = l ? n ? l.nl : l.en : this.s("Link", "Snelkoppeling");
			return t`<li class=${s.hidden ? "off" : ""}><ha-icon icon=${s.icon || l?.icon || "mdi:link-variant"}></ha-icon>
          <label><span>${this.s("Name", "Naam")}</span><input maxlength="40" .value=${s.name || ""} placeholder=${u} @input=${(e) => r(c, { name: o(e) })}></label><label><span>${this.s("Icon", "Icoon")}</span><input maxlength="80" .value=${s.icon || ""} placeholder=${l?.icon || "mdi:link-variant"} @input=${(e) => r(c, { icon: o(e) })}></label>
          ${l ? i : t`<label><span>${this.s("Page of Home Assistant", "Pagina van Home Assistant")}</span><input maxlength="300" .value=${s.path || ""} placeholder="/energy" @input=${(e) => r(c, { path: o(e) })}></label>`}
          <span class="menu-acts"><button type="button" ?disabled=${!c} title=${this.s("Up", "Omhoog")} aria-label=${this.s("Up", "Omhoog")} @click=${() => a(c, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button><button type="button" ?disabled=${c === e.length - 1} title=${this.s("Down", "Omlaag")} aria-label=${this.s("Down", "Omlaag")} @click=${() => a(c, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          ${l ? t`<button type="button" ?disabled=${l.id === "settings"} aria-pressed=${!s.hidden} title=${s.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} aria-label=${s.hidden ? this.s("Show", "Tonen") : this.s("Hide", "Verbergen")} @click=${() => r(c, { hidden: !s.hidden })}><ha-icon icon=${s.hidden ? "mdi:eye-off-outline" : "mdi:eye-outline"}></ha-icon></button>` : t`<button type="button" title=${this.s("Delete", "Verwijderen")} aria-label=${this.s("Delete", "Verwijderen")} @click=${() => this.draft = e.filter((e, t) => t !== c)}><ha-icon icon="mdi:delete-outline"></ha-icon></button>`}</span></li>`;
		})}</ul>
      ${s ? t`<p class="muted" role="alert">${this.s("An icon looks like mdi:home, and a page starts with a slash, such as /energy.", "Een icoon ziet eruit als mdi:home, en een pagina begint met een schuine streep, zoals /energy.")}</p>` : i}
      <div class="row"><button type="button" @click=${() => this.draft = [...e, {
			id: `link-${Math.random().toString(36).slice(2, 9)}`,
			name: "",
			icon: "",
			path: ""
		}]}><ha-icon icon="mdi:link-variant-plus"></ha-icon>${this.s("Add a link", "Snelkoppeling toevoegen")}</button><button type="button" class="primary" ?disabled=${s} @click=${() => void this.saveMenu()}>${this.s("Save", "Opslaan")}</button></div></section>`;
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
	icon(e, n) {
		return t`<span class="title-icon" style=${`--c:var(--${n})`}><ha-icon icon=${e} aria-hidden="true"></ha-icon></span>`;
	}
	choice(e, n, r) {
		return t`<h3>${e}</h3><div class="options" role="group" aria-label=${e}>${r.map((e) => t`<button type="button" class=${this.look[n] === e.id ? "active" : ""} aria-pressed=${this.look[n] === e.id} @click=${() => S({ [n]: e.id })}><span class="option-icon" aria-hidden="true">${e.icon}</span>${this.s(e.en, e.nl)}</button>`)}</div>`;
	}
	settings() {
		let e = this.s("Color theme", "Kleurthema");
		return t`<h1>${this.icon("mdi:cog", "violet")}${this.s("Settings", "Instellingen")}</h1>
      <div class="cards">
        <section class="surface"><h2>${this.icon("mdi:palette-outline", "pink")}${this.s("Appearance", "Uiterlijk")}</h2><p class="muted">${this.s("Choose a look for this device.", "Kies een uiterlijk voor dit apparaat.")}</p>
          ${this.choice(this.s("Light or dark", "Licht of donker"), "theme", u)}
          <h3>${e}</h3><div class="options palettes" role="group" aria-label=${e}>${l.map((e) => t`<button type="button" class=${this.look.palette === e.id ? "active" : ""} aria-pressed=${this.look.palette === e.id} @click=${() => S({ palette: e.id })}><span class="palette-colors" aria-hidden="true">${e.colors.map((e) => t`<i style=${`background:${e}`}></i>`)}</span>${this.s(e.en, e.nl)}</button>`)}</div>
          ${this.choice(this.s("Menu", "Menu"), "menu", d)}
        </section>
        <div class="column">${this.isAdmin ? t`<section class="surface"><h2>${this.icon("mdi:shield-home-outline", "green")}${this.s("Management", "Beheer")}</h2><p class="muted">${this.s("Build the house and change the menu, for all devices. Only administrators of Home Assistant see this.", "Bouw het huis en pas het menu aan, voor alle apparaten. Alleen beheerders van Home Assistant zien dit.")}</p>
          ${this.admin ? t`<div class="row"><button type="button" class="primary" @click=${() => void this.go("build")}><ha-icon icon="mdi:home-edit-outline"></ha-icon>${this.s("Build house", "Huis bouwen")}</button><button type="button" class="primary" @click=${() => void this.go("menu")}><ha-icon icon="mdi:format-list-bulleted"></ha-icon>${this.s("Edit menu", "Menu aanpassen")}</button><button type="button" @click=${() => this.closeAdmin()}>${this.s("Close management", "Beheer sluiten")}</button></div>` : t`<button type="button" class="primary" @click=${() => this.admin = !0}>${this.s("Open management", "Beheer openen")}</button>`}</section>` : i}
        <section class="surface"><h2>${this.icon("mdi:account-group", "blue")}Family Organizer</h2>
          ${this.hasFamily ? t`<p class="status"><ha-icon icon="mdi:check-circle" aria-hidden="true"></ha-icon>${this.s("Connected", "Gekoppeld")}</p><p class="muted">${this.s("Light or dark, the color theme and the place of the menu are the same in both. Change them here or in Family Organizer.", "Licht of donker, het kleurthema en de plek van het menu zijn in beide hetzelfde. Je past ze hier aan of in Family Organizer.")}</p><button type="button" class="primary" @click=${() => A(`/${E}`)}>${this.s("Open Family Organizer", "Family Organizer openen")}</button>` : t`<p class="muted">${this.s("Not installed. Family Home works without it. Once it is there, both share the same look and get a button to each other.", "Niet geïnstalleerd. Family Home werkt ook zonder. Is het er wel, dan krijgen beide hetzelfde uiterlijk en een knop naar elkaar.")}</p>`}
        </section></div>
      </div>`;
	}
	static {
		this.styles = [T, w];
	}
};
a([r()], j.prototype, "look", void 0), a([r()], j.prototype, "page", void 0), a([r()], j.prototype, "admin", void 0), a([r()], j.prototype, "house", void 0), a([r()], j.prototype, "edited", void 0), a([r()], j.prototype, "menu", void 0), a([r()], j.prototype, "draft", void 0), a([r()], j.prototype, "revision", void 0), a([r()], j.prototype, "loaded", void 0), a([r()], j.prototype, "ready", void 0), a([r()], j.prototype, "problem", void 0), a([r()], j.prototype, "now", void 0), j = a([n("family-home-panel")], j);
export { j as FamilyHomePanel, k as menuEntries };
