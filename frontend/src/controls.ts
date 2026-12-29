import { css } from "lit";

// Buttons, fields and floating cards that the house and the configurator share. The colors come from the page around them.
export const controlStyles = css`
  :host { display:block; position:relative; color:var(--text); font:14px/1.45 Inter,"Segoe UI",system-ui,-apple-system,sans-serif; }
  * { box-sizing:border-box; }
  h2,h3,p { margin:0; }
  ha-icon { --mdc-icon-size:20px; display:inline-grid; place-items:center; flex:none; }
  button { display:inline-flex; align-items:center; justify-content:center; gap:7px; min-height:44px; padding:0 13px; border:1px solid var(--line); border-radius:14px; background:var(--surface); color:var(--text); font:inherit; font-weight:600; cursor:pointer; -webkit-tap-highlight-color:transparent; }
  button:hover:not(:disabled) { background:var(--soft); }
  button:disabled { opacity:.45; cursor:default; }
  button.active { color:var(--orange); border-color:var(--orange); background:var(--orange-soft); }
  button.round { width:44px; padding:0; }
  button:focus-visible,input:focus-visible,select:focus-visible { outline:3px solid var(--orange); outline-offset:2px; }
  .primary { border-color:var(--button-line,var(--today)); background:var(--button-bg,var(--today)); color:var(--button-text,#fff); }
  .primary:hover:not(:disabled) { background:color-mix(in srgb,var(--today) 88%,#000); color:#fff; }
  .danger { color:var(--pink); }
  .muted { color:var(--muted); }
  input,select { width:100%; min-width:0; min-height:42px; padding:0 11px; border:1px solid var(--line); border-radius:11px; background:var(--surface); color:var(--text); font:inherit; }
  input[type=color] { padding:4px; } input[type=checkbox] { width:20px; min-height:20px; height:20px; flex:none; accent-color:var(--orange); }
  input[type=range] { padding:0; border:0; background:none; accent-color:var(--orange); }
  .seg { display:inline-flex; gap:3px; padding:4px; border:1px solid var(--line); border-radius:16px; background:color-mix(in srgb,var(--surface) 90%,transparent); box-shadow:0 10px 26px -16px rgba(0,0,0,.5); }
  .seg button { min-height:40px; border-color:transparent; border-radius:12px; background:transparent; }
  .seg button.active { background:var(--orange-soft); }
  .card { padding:14px 16px; border:1px solid var(--line); border-radius:20px; background:color-mix(in srgb,var(--surface) 95%,transparent); box-shadow:0 18px 44px -18px rgba(0,0,0,.55); }
  .notice { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
  canvas { display:block; width:100%; height:100%; touch-action:none; outline:none; }
  @media(pointer:coarse) { input,select { font-size:16px; } }
`;
