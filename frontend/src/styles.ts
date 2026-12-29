import { css } from "lit";

// The page and its menu. Sizes and shapes are those of Family Organizer, so both feel like one program.
// `data-theme` is light or dark, `data-skin` the color theme (palette-styles.ts) and `data-menu` the place of the menu.
export const houseStyles = css`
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

  /* Menu at the left or the right */
  .sidebar { position:sticky; top:0; display:flex; flex-direction:column; gap:12px; flex:none; width:240px; height:100vh; padding:24px 18px 18px; overflow-y:auto; border-right:1px solid var(--line); background:color-mix(in srgb,var(--surface) 90%,transparent); }
  .app[data-menu=right] .sidebar { order:2; border-right:0; border-left:1px solid var(--line); }
  .brand { display:flex; align-items:center; gap:11px; padding:10px 12px; border:1px solid var(--line); border-radius:22px; background:var(--surface); font-size:18px; line-height:1.15; letter-spacing:-.4px; box-shadow:var(--shadow); }
  .brand-symbol { display:grid; place-items:center; width:46px; height:46px; border-radius:16px; background:var(--today); color:#fff; } .brand-symbol ha-icon { --mdc-icon-size:28px; }
  .side-pages { display:flex; flex-direction:column; gap:8px; padding:12px; border:1px solid var(--line); border-radius:20px; background:var(--surface); box-shadow:var(--shadow); }
  .side-pages button { justify-content:flex-start; gap:11px; border-color:transparent; border-radius:14px; background:transparent; color:var(--muted); }
  .side-pages button:hover { background:var(--soft); color:var(--text); }
  .side-pages button.active { color:var(--orange); background:var(--orange-soft); border-color:color-mix(in srgb,var(--orange) 18%,var(--line)); }
  .shell-button { justify-content:flex-start; border-radius:16px; background:var(--surface); color:var(--muted); }
  .side-pages+.shell-button { margin-top:auto; }

  /* Menu at the top: the clock and tabs */
  .app[data-menu=top] { display:block; }
  .app[data-menu=top] main { max-width:1600px; padding:0 26px 40px; }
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
  .app[data-menu=bottom] main { padding-bottom:132px; }
  .app>.floating-nav { position:fixed; left:50%; bottom:calc(18px + env(safe-area-inset-bottom)); z-index:50; transform:translateX(-50%); display:flex; gap:8px; max-width:calc(100vw - 32px); padding:10px 14px; overflow-x:auto; scrollbar-width:none; border:1px solid var(--line); border-radius:999px; background:color-mix(in srgb,var(--surface) 92%,transparent); box-shadow:0 18px 42px rgba(33,23,13,.18); backdrop-filter:blur(18px); }
  .floating-nav button { flex:none; flex-direction:column; gap:4px; min-width:74px; min-height:54px; padding:8px 14px; border-color:transparent; border-radius:999px; background:transparent; font-size:11px; line-height:1.05; }
  .floating-nav ha-icon,.mobile-nav ha-icon { --mdc-icon-size:24px; }
  .floating-nav button.active { color:var(--orange); background:var(--orange-soft); }
  .app>.mobile-nav { display:none; }

  /* Parchment, light: a serif letter, and cream words on the sky with brown ones on the cards */
  .app[data-skin=frieren] :is(h1,h2,.clock time) { font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif; letter-spacing:0; }
  .app[data-skin=frieren][data-theme=light] :is(.top-line,main>h1) { --muted:#e6ebe6; --pink:#ffc2ca; --violet:#dcd7ff; color:#fffaf0; }
  .app[data-skin=frieren][data-theme=light] .chip { background:rgba(20,35,55,.45); color:#fffaf0; }

  @media(max-width:1200px) { .sidebar { width:200px; padding:24px 12px 16px; } main { padding:24px 24px 36px; } }
  @media(max-width:700px) {
    .sidebar,.app>.floating-nav { display:none; }
    main,.app[data-menu=bottom] main { padding:20px 14px calc(110px + env(safe-area-inset-bottom)); }
    .app[data-menu=top] main { padding:0 14px 32px; }
    .app>.mobile-nav { position:fixed; left:0; right:0; bottom:0; z-index:40; display:grid; grid-auto-flow:column; grid-auto-columns:1fr; padding:6px 4px max(6px,env(safe-area-inset-bottom)); border-top:1px solid var(--line); background:var(--surface); box-shadow:0 -3px 15px #00000014; }
    .mobile-nav button { flex-direction:column; gap:1px; min-height:50px; padding:4px 2px; border:0; border-radius:8px; background:none; color:var(--muted); font-size:11px; font-weight:500; }
    .mobile-nav button.active { color:var(--orange); background:var(--orange-soft); }
    .top-header { padding:20px 14px 14px; } .top-line { margin-bottom:14px; }
    .greeting,.clock span { font-size:14px; } .clock time { font-size:40px; letter-spacing:-1.5px; }
    .surface { padding:16px; }
    .options { gap:8px; }
  }
`;
