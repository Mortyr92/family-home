import { css } from "lit";

/** The shield with the clock and the keys for the code: on the alarm page and on a locked screen. */
export const padStyles = css`
  .shield { position:relative; display:grid; place-items:center; flex:none; width:92px; height:92px; border-radius:50%; color:var(--c); background:color-mix(in srgb,var(--c) 15%,transparent); } .shield ha-icon { --mdc-icon-size:46px; } .shield b { font-size:32px; font-variant-numeric:tabular-nums; } .shield svg { position:absolute; inset:0; transform:rotate(-90deg); fill:none; stroke-width:7; } .shield circle { stroke:color-mix(in srgb,var(--c) 22%,transparent); } .shield .left { stroke:var(--c); transition:stroke-dasharray 1s linear; }
  .alarm .shield { animation:beat 1s ease-in-out infinite; } @keyframes beat { 50% { transform:scale(1.07); background:color-mix(in srgb,var(--c) 34%,transparent); } } @media(prefers-reduced-motion:reduce) { .alarm .shield { animation:none; } }
  .ask { display:grid; justify-items:center; gap:12px; margin-top:18px; } .ask p { font-weight:600; } .ask .row { margin:0; } .wrong p { color:#e5484d; } .wrong .dots { animation:shake .35s; } @keyframes shake { 25% { transform:translateX(-7px); } 75% { transform:translateX(7px); } }
  .dots { display:flex; gap:12px; min-height:16px; } .dots i { width:15px; height:15px; border:2px solid var(--muted); border-radius:50%; } .dots .full { background:var(--orange); border-color:var(--orange); } .pad { display:grid; grid-template-columns:repeat(3,72px); gap:10px; } .pad button { min-height:62px; padding:0; font-size:22px; border-radius:18px; } .code { max-width:260px; text-align:center; }
`;
