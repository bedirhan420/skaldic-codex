// MODÜL 2 — Karakter canlandırma motoru (Edda olayları için çizgi film sahneleri)
// Sahne: arka plan + dekor (props) + oyuncular (actors; anahtar kareli izler) + efektler (fx) + kamera.
// Oyuncu izi: [[t, x, y, poz, {f, s, o, item, rot}], ...]  t: sahne içindeki oran (0–1)
{
  const { html } = SC.UI;
  const SW = 1000, SH = 563;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, q) => a + (b - a) * q;
  const ease = (q) => (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2);
  const rad = (d) => (d * Math.PI) / 180;
  const shade = (hex, f) => { if (!hex || hex[0] !== "#") return hex; const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(clamp(v * f, 0, 255))); return "rgb(" + c.join(",") + ")"; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const P = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("");

  // ───────────── Eşyalar (öndeki elde) ─────────────
  const ITEM = {
    spear: (c) => html`<g><path d="M0,26 L0,-78" stroke="#6b4a2e" strokeWidth="3" /><path d="M0,-78 L-4,-66 L0,-92 L4,-66 Z" fill="#d9d4c7" stroke="#55524b" strokeWidth=".8" /></g>`,
    hammer: () => html`<g><path d="M0,10 L0,-22" stroke="#5b3f26" strokeWidth="4" strokeLinecap="round" /><rect x="-12" y="-36" width="24" height="15" rx="2" fill="#8d9096" stroke="#3d3f44" strokeWidth="1.2" /><path d="M-12,-28.5 H12" stroke="#c7cbd1" strokeWidth="1.2" /></g>`,
    sword: () => html`<g><path d="M0,6 L0,-56" stroke="#d6d9de" strokeWidth="4" strokeLinecap="round" /><path d="M-8,0 H8" stroke="#6b4a2e" strokeWidth="3.5" strokeLinecap="round" /><path d="M0,0 V10" stroke="#3d2a1a" strokeWidth="3.5" /></g>`,
    flamesword: (c, now) => html`<g><path d="M0,6 L0,-70" stroke="#ffd27a" strokeWidth="6" strokeLinecap="round" opacity=".9" /><path d=${`M0,-6 Q${-9 + 3 * Math.sin(now * 13)},-40 0,${-82 - 5 * Math.sin(now * 9)} Q${9 + 3 * Math.cos(now * 11)},-40 0,-6 Z`} fill="#f08a2c" opacity=".85" /><path d="M-8,0 H8" stroke="#3d2a1a" strokeWidth="3.5" /></g>`,
    horn: () => html`<g><path d="M-2,4 C-14,-8 -12,-30 6,-40" fill="none" stroke="#e8dcc0" strokeWidth="7" strokeLinecap="round" /><path d="M-2,4 C-14,-8 -12,-30 6,-40" fill="none" stroke="#b08a2e" strokeWidth="7" strokeDasharray="2 8" /></g>`,
    bowl: () => html`<g><path d="M-14,-4 Q0,14 14,-4 Z" fill="#8a6a3c" stroke="#3d2a1a" strokeWidth="1.2" /><path d="M-14,-4 H14" stroke="#3d2a1a" strokeWidth="1.2" /></g>`,
    mistletoe: () => html`<g><path d="M0,6 L0,-40" stroke="#6f8a3c" strokeWidth="2.4" /><path d="M0,-40 L-4,-30 M0,-40 L4,-30" stroke="#6f8a3c" strokeWidth="2" /><g fill="#9fbf5a">${[-28, -18, -8].map((y) => html`<ellipse key=${y} cx=${y % 20 ? 5 : -5} cy=${y} rx="5" ry="2.6" transform=${`rotate(${y % 20 ? -30 : 30} ${y % 20 ? 5 : -5} ${y})`} />`)}</g><circle cx="2" cy="-34" r="2" fill="#f4efe6" /></g>`,
    staff: () => html`<g><path d="M0,30 L0,-70" stroke="#6b4a2e" strokeWidth="3" strokeLinecap="round" /><circle cx="0" cy="-72" r="4" fill="#c59b27" /></g>`,
    antler: () => html`<g><path d="M0,8 C-2,-10 2,-24 0,-36 M0,-18 L-9,-28 M0,-28 L8,-38" fill="none" stroke="#e3d6b8" strokeWidth="3.4" strokeLinecap="round" /></g>`,
    drill: () => html`<g><path d="M0,10 L0,-40" stroke="#8d9096" strokeWidth="4" /><path d="M-4,-30 L4,-34 M-4,-22 L4,-26 M-4,-14 L4,-18" stroke="#3d3f44" strokeWidth="1.4" /></g>`,
    net: () => html`<g><path d="M0,0 L-26,-40 L26,-40 Z" fill="none" stroke="#c9b58a" strokeWidth="1.4" /><path d="M-13,-20 H13 M-20,-30 H20 M0,0 V-40 M-8,-40 L0,0 L8,-40" stroke="#c9b58a" strokeWidth="1" /></g>`,
    ribbon: () => html`<g><path d="M0,0 C10,-10 -10,-20 4,-34 C14,-44 -6,-50 2,-60" fill="none" stroke="#f1e6c8" strokeWidth="3" opacity=".9" /></g>`,
    stone: () => html`<g><ellipse cx="0" cy="-4" rx="7" ry="6" fill="#8d8a80" stroke="#4f4c47" /></g>`,
    ring: () => html`<g><circle cx="0" cy="-6" r="7" fill="none" stroke="#e3c46b" strokeWidth="3.4" /><circle cx="0" cy="-6" r="7" fill="none" stroke="#fff2b0" strokeWidth="1" opacity=".7" /></g>`,
    goldhair: (c, now) => html`<g fill="none" stroke="#e8c04a" strokeWidth="2.4" strokeLinecap="round">${[-6, -2, 2, 6].map((x, i) => html`<path key=${i} d=${`M${x * 0.4},0 C${x},-14 ${x * 1.6 + 3 * Math.sin(now * 3 + i)},-28 ${x * 1.2},-44`} />`)}</g>`,
    scissors: () => html`<g stroke="#b9bcc2" strokeWidth="2.4" strokeLinecap="round"><path d="M-4,0 L4,-24 M4,0 L-4,-24" /><circle cx="-4" cy="3" r="3" fill="none" /><circle cx="4" cy="3" r="3" fill="none" /></g>`,
    tongs: () => html`<g stroke="#4f4c47" strokeWidth="2.6" strokeLinecap="round"><path d="M-2,6 L0,-30 M2,6 L4,-30" /><rect x="-3" y="-38" width="10" height="8" fill="#e8752e" stroke="none" /></g>`,
    leash: () => html`<g><path d="M0,0 C10,-10 -8,-20 6,-34" fill="none" stroke="#d6b56a" strokeWidth="2.6" /></g>`,
    rope: () => html`<g><path d="M0,0 L40,6" stroke="#b08a5a" strokeWidth="3" /></g>`,
    bow: () => html`<g><path d="M0,10 Q-16,-20 0,-50" fill="none" stroke="#6b4a2e" strokeWidth="3" /><path d="M0,10 L0,-50" stroke="#e9dcc0" strokeWidth="1" /></g>`,
    hornbig: () => html`<g><path d="M0,4 C24,-6 60,-14 110,-22" fill="none" stroke="#e8dcc0" strokeWidth="10" strokeLinecap="round" /><path d="M0,4 C24,-6 60,-14 110,-22" fill="none" stroke="#b08a2e" strokeWidth="10" strokeDasharray="3 12" /></g>`
  };

  // ───────────── İnsan / dev figürü ─────────────
  // yerel koordinat: ayaklar (0,0), sağa bakar; boy ≈ 130
  const armPose = (pose, age, now, ph, moving) => {
    const w = Math.sin(ph);
    switch (pose) {
      case "walk": case "run": return { F: [moving || pose === "run" ? 26 * -w : 8, 14], B: [moving || pose === "run" ? 26 * w : -6, 14] };
      case "raise": return { F: [168, 0], B: [-12, 10] };
      case "point": return { F: [96, 0], B: [-8, 10] };
      case "give": case "cast": return { F: [82, 12], B: [72, 14] };
      case "hold": return { F: [70, 34], B: [-6, 12] };
      case "strike": { const q = ease(clamp(age / 0.32)); return { F: [lerp(170, 38, q), 0], B: [lerp(-20, -40, q), 10] }; }
      case "throw": { const q = ease(clamp(age / 0.28)); return { F: [lerp(172, 70, q), 0], B: [-30, 10] }; }
      case "blow": return { F: [62, 118], B: [-8, 10] };
      case "cheer": return { F: [160, 0], B: [160, 0] };
      case "cower": return { F: [135, 60], B: [130, 60] };
      case "kneel": return { F: [64, 40], B: [40, 30] };
      case "sit": return { F: [40, 50], B: [30, 40] };
      case "weep": return { F: [120, 130], B: [118, 130] };
      case "bound": return { F: [-30, 10], B: [-36, 10] };
      case "swallowed": return { F: [150, 0], B: [150, 0] };
      case "eat": return { F: [62 + 18 * Math.sin(now * 9), 118], B: [70, 60] };
      case "drink": return { F: [80, 100], B: [70, 80] };
      case "laugh": return { F: [40 + 10 * Math.sin(now * 12), 100], B: [36, 100] };
      case "lift": return { F: [170 + 4 * Math.sin(now * 20), 0], B: [170 - 4 * Math.sin(now * 20), 0] };
      case "wrestle": return { F: [95, 30], B: [88, 40] };
      case "search": return { F: [70 + 30 * Math.sin(now * 3), 20], B: [-40, 10] };
      case "angry": return { F: [40, 110], B: [40, 110] };
      default: return { F: [8 + 2 * Math.sin(now * 1.3), 12], B: [-6, 12] };
    }
  };
  const limb = (o, a1, b, l1, l2) => {
    const e = [o[0] + Math.sin(rad(a1)) * l1, o[1] + Math.cos(rad(a1)) * l1];
    const a2 = a1 + b;
    const h = [e[0] + Math.sin(rad(a2)) * l2, e[1] + Math.cos(rad(a2)) * l2];
    return { e, h, a2 };
  };
  const Human = (a, st, now) => {
    const pose = st.pose, age = st.age, ph = st.ph, moving = st.moving;
    const skin = a.skin || "#e4bf98", tunic = a.tunic || "#7a5a3a", cloak = a.cloak, pants = a.pants || shade(tunic, 0.6), dark = "#1f1812";
    let dy = 0, legs;
    const bob = (pose === "walk" || pose === "run") && moving ? Math.abs(Math.sin(ph)) * -3 : 0;
    if (pose === "kneel" || pose === "kneel1") { dy = 26; legs = [[52, 40], [-70, 38]]; }
    else if (pose === "sit") { dy = 30; legs = [[86, 44], [80, 44]]; }
    else if ((pose === "walk" || pose === "run") && (moving || pose === "run")) { const amp = pose === "run" ? 34 : 24; legs = [[amp * Math.sin(ph), 58], [-amp * Math.sin(ph), 58]]; }
    else if (pose === "strike" || pose === "throw") legs = [[16, 59], [-18, 59]];
    else legs = [[5, 58], [-5, 58]];
    const hip = [0, -58 + dy + bob], sh = [0, -100 + dy + bob], hc = [2, -114 + dy + bob];
    const lean = pose === "cower" ? -12 : pose === "strike" ? 6 : pose === "weep" ? 10 : pose === "kneel" ? 6 : pose === "wrestle" ? 16 : pose === "laugh" ? -6 + 3 * Math.sin(now * 12) : pose === "lift" ? -4 : 0;
    const arms = armPose(pose, age, now, ph, moving);
    const aB = limb([sh[0] - 2, sh[1] + 3], arms.B[0], arms.B[1], 23, 22);
    const aF = limb([sh[0] + 2, sh[1] + 3], arms.F[0], arms.F[1], 23, 22);
    const legEl = (L, k, back) => { const ft = [hip[0] + Math.sin(rad(L[0])) * L[1], hip[1] + Math.cos(rad(L[0])) * L[1]]; return html`<g key=${k}><path d=${P([hip, ft])} stroke=${back ? shade(pants, 0.8) : pants} strokeWidth="9" strokeLinecap="round" /><ellipse cx=${ft[0] + 4} cy=${ft[1] - 1} rx="7" ry="3.6" fill=${dark} /></g>`; };
    const armEl = (A, k, back) => html`<g key=${k}><path d=${P([[sh[0] + (back ? -2 : 2), sh[1] + 3], A.e, A.h])} fill="none" stroke=${back ? shade(a.sleeve || tunic, 0.78) : a.sleeve || tunic} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx=${A.h[0]} cy=${A.h[1]} r="4" fill=${skin} /></g>`;
    const sway = Math.sin(now * 1.8 + (a.seed || 0)) * 3 + (moving ? -8 : 0);
    const hem = a.dress ? -4 : -48;
    const it = st.item !== undefined ? st.item : a.item;
    const itemEl = it && ITEM[it] && pose !== "throw" || (it && pose === "throw" && age < 0.16) ? html`<g transform=${`translate(${aF.h[0]},${aF.h[1]}) rotate(${(it === "spear" || it === "staff") && !["strike", "throw", "raise", "point", "cast"].includes(pose) ? 4 : 180 - aF.a2})`}>${ITEM[it](a, now)}</g>` : null;
    const head = [];
    // saç arkası
    if (a.hair && a.longhair) head.push(html`<path key="hl" d=${`M${hc[0] - 10},${hc[1] - 6} Q${hc[0] - 22},${hc[1] + 18} ${hc[0] - 12},${hc[1] + 30} L${hc[0] - 2},${hc[1] + 12} Z`} fill=${a.hair} />`);
    head.push(html`<circle key="h" cx=${hc[0]} cy=${hc[1]} r="12" fill=${skin} stroke=${shade(skin, 0.7)} strokeWidth=".8" />`);
    head.push(html`<path key="n" d=${`M${hc[0] + 11},${hc[1] - 1} l4,4 l-4,1`} fill=${skin} stroke=${shade(skin, 0.7)} strokeWidth=".8" />`);
    if (a.hair) head.push(html`<path key="hr" d=${`M${hc[0] - 12},${hc[1] + 2} A12,12 0 0 1 ${hc[0] + 9},${hc[1] - 8} L${hc[0] - 2},${hc[1] - 4} Z`} fill=${a.hair} />`);
    if (a.beard) head.push(html`<path key="b" d=${`M${hc[0] + 9},${hc[1] + 3} Q${hc[0] + 8},${hc[1] + (a.beard === "long" ? 30 : 18)} ${hc[0] - 2},${hc[1] + (a.beard === "long" ? 26 : 14)} Q${hc[0] - 6},${hc[1] + 8} ${hc[0] - 6},${hc[1] + 4} Z`} fill=${a.beardc || a.hair || "#8a6a4a"} />`);
    const eyeClosed = pose === "weep" || pose === "sleep" || pose === "laugh" || st.dead;
    if (a.eye === "patch") { head.push(html`<path key="ep" d=${`M${hc[0] - 10},${hc[1] - 7} L${hc[0] + 12},${hc[1] - 2}`} stroke="#1a1410" strokeWidth="1.4" />`); head.push(html`<ellipse key="e" cx=${hc[0] + 6} cy=${hc[1] - 2} rx="3.4" ry="2.6" fill="#1a1410" />`); }
    else if (a.eye === "blind") head.push(html`<path key="e" d=${`M${hc[0] + 3},${hc[1] - 2} h6`} stroke="#1a1410" strokeWidth="1.6" />`);
    else head.push(eyeClosed ? html`<path key="e" d=${`M${hc[0] + 4},${hc[1] - 2} q3,2 6,0`} stroke="#1a1410" strokeWidth="1.3" fill="none" />` : html`<circle key="e" cx=${hc[0] + 6} cy=${hc[1] - 2} r=${a.eyeglow ? 2.4 : 1.8} fill=${a.eyeglow || "#1a1410"} />`);
    if (a.hat === "wide") head.push(html`<g key="hat"><ellipse cx=${hc[0]} cy=${hc[1] - 9} rx="21" ry="4.2" fill=${a.hatc || "#3a3530"} /><path d=${`M${hc[0] - 10},${hc[1] - 10} Q${hc[0] - 4},${hc[1] - 34} ${hc[0] + 6},${hc[1] - 30} Q${hc[0] + 10},${hc[1] - 20} ${hc[0] + 10},${hc[1] - 10} Z`} fill=${a.hatc || "#3a3530"} /></g>`);
    if (a.hat === "helm") head.push(html`<g key="hat"><path d=${`M${hc[0] - 13},${hc[1] - 2} A13,13 0 0 1 ${hc[0] + 13},${hc[1] - 2} Z`} fill="#8d9096" stroke="#3d3f44" strokeWidth="1" /><path d=${`M${hc[0] + 8},${hc[1] - 4} V${hc[1] + 6}`} stroke="#8d9096" strokeWidth="3" /></g>`);
    if (a.hat === "goldhelm") head.push(html`<g key="hat"><path d=${`M${hc[0] - 13},${hc[1] - 2} A13,13 0 0 1 ${hc[0] + 13},${hc[1] - 2} Z`} fill="#d9b13a" stroke="#7a5d14" strokeWidth="1" /><path d=${`M${hc[0] - 4},${hc[1] - 14} L${hc[0] - 14},${hc[1] - 30} M${hc[0] + 4},${hc[1] - 14} L${hc[0] + 12},${hc[1] - 30}`} stroke="#e3c46b" strokeWidth="3" strokeLinecap="round" /></g>`);
    if (a.hat === "hood") head.push(html`<path key="hat" d=${`M${hc[0] - 15},${hc[1] + 10} Q${hc[0] - 18},${hc[1] - 18} ${hc[0] + 2},${hc[1] - 16} Q${hc[0] + 16},${hc[1] - 14} ${hc[0] + 12},${hc[1] - 4} L${hc[0] - 2},${hc[1] - 6} Q${hc[0] - 8},${hc[1] + 2} ${hc[0] - 6},${hc[1] + 14} Z`} fill=${a.hatc || cloak || "#3b2a40"} />`);
    if (a.hat === "crown") head.push(html`<path key="hat" d=${`M${hc[0] - 11},${hc[1] - 8} L${hc[0] - 11},${hc[1] - 18} L${hc[0] - 5},${hc[1] - 12} L${hc[0]},${hc[1] - 20} L${hc[0] + 5},${hc[1] - 12} L${hc[0] + 11},${hc[1] - 18} L${hc[0] + 11},${hc[1] - 8} Z`} fill="#d9b13a" stroke="#7a5d14" strokeWidth=".8" />`);
    if (a.hat === "flame") head.push(html`<path key="hat" d=${`M${hc[0] - 12},${hc[1] - 4} Q${hc[0] - 16},${hc[1] - 26 - 4 * Math.sin(now * 9)} ${hc[0] - 2},${hc[1] - 34} Q${hc[0] + 2},${hc[1] - 22} ${hc[0] + 6},${hc[1] - 36 - 4 * Math.cos(now * 7)} Q${hc[0] + 16},${hc[1] - 18} ${hc[0] + 12},${hc[1] - 4} Z`} fill="#f08a2c" opacity=".9" />`);
    if (st.veil || a.hat === "veil") head.push(html`<path key="veil" d=${`M${hc[0] - 15},${hc[1] + 26} Q${hc[0] - 20},${hc[1] - 22} ${hc[0] + 2},${hc[1] - 18} Q${hc[0] + 22},${hc[1] - 16} ${hc[0] + 17},${hc[1] + 24} Z`} fill="#f4efe6" opacity=".82" stroke="#d6cdb8" strokeWidth=".8" />`);
    if (a.horns) head.push(html`<path key="hn" d=${`M${hc[0] - 6},${hc[1] - 10} q-8,-10 -2,-20 M${hc[0] + 6},${hc[1] - 11} q8,-10 2,-20`} stroke="#e3d6b8" strokeWidth="3.5" fill="none" strokeLinecap="round" />`);
    if (a.tears) head.push(html`<g key="tr" fill="#9fd0e8">${[0, 1].map((k) => { const q = (now * 1.6 + k * 0.5) % 1; return html`<circle key=${k} cx=${hc[0] + 7} cy=${hc[1] + 2 + q * 16} r="1.6" opacity=${1 - q} />`; })}</g>`);
    return html`<g transform=${`rotate(${lean} 0 ${hip[1]})`}>
      ${cloak ? html`<path d=${`M${sh[0] - 11},${sh[1]} C${sh[0] - 22},${sh[1] + 25} ${sh[0] - 28 + sway},${sh[1] + 52} ${sh[0] - 30 + sway},${(a.dress ? -6 : -38) + dy} L${sh[0] + 4},${(a.dress ? -4 : -42) + dy} L${sh[0] + 6},${sh[1]} Z`} fill=${cloak} stroke=${shade(cloak, 0.6)} strokeWidth="1" />` : null}
      ${armEl(aB, "ab", true)}
      ${a.dress ? null : legEl(legs[1], "lb", true)}${a.dress ? null : legEl(legs[0], "lf", false)}
      ${a.dress ? html`<g>${legEl([legs[1][0] * 0.4, 58], "lb", true)}${legEl([legs[0][0] * 0.4, 58], "lf", false)}</g>` : null}
      <path d=${`M${sh[0] - 13},${sh[1]} L${sh[0] + 13},${sh[1]} L${hip[0] + (a.dress ? 22 : 17)},${hem + dy + bob} L${hip[0] - (a.dress ? 22 : 17)},${hem + dy + bob} Z`} fill=${tunic} stroke=${shade(tunic, 0.6)} strokeWidth="1" />
      <path d=${`M${hip[0] - 15},${hip[1] - 4} H${hip[0] + 15}`} stroke=${a.belt || "#3d2a1a"} strokeWidth="3" />
      ${a.trim ? html`<path d=${`M${hip[0] - (a.dress ? 22 : 17)},${hem + dy + bob - 2} H${hip[0] + (a.dress ? 22 : 17)}`} stroke=${a.trim} strokeWidth="3" />` : null}
      ${head}
      ${a.necklace || st.necklace ? html`<path d=${`M${sh[0] - 9},${sh[1] + 1} Q${sh[0]},${sh[1] + 14} ${sh[0] + 10},${sh[1] + 1}`} fill="none" stroke="#e3c46b" strokeWidth="3" strokeDasharray="2.5 2" />` : null}
      ${armEl(aF, "af", false)}
      ${itemEl}
    </g>`;
  };

  // ───────────── Dört ayaklılar ─────────────
  const Beast = (a, st, now) => {
    const pose = st.pose, ph = st.ph, moving = st.moving, age = st.age;
    const c = a.c || "#5a4d44", dk = shade(c, 0.6), lt = shade(c, 1.25);
    const kind = a.kind, run = pose === "run" || (moving && pose === "walk");
    const L = kind === "horse" ? 54 : kind === "cat" || kind === "goat" ? 38 : 50, by = kind === "horse" ? -62 : kind === "cow" ? -50 : kind === "goat" ? -44 : kind === "boar" ? -38 : -46;
    const lie = pose === "lie" || pose === "bound";
    const body = [0, lie ? by + 22 : by + (run ? Math.abs(Math.sin(ph)) * -4 : 0)];
    const nLegs = a.legs || 4, legs = [];
    const lh = lie ? 10 : -body[1] - 6;
    const xs = nLegs === 8 ? [36, 28, -28, -36, 32, 24, -32, -40] : [32, -32, 26, -38];
    for (let i = 0; i < nLegs; i++) {
      const back = nLegs === 8 ? i >= 4 : i >= 2;
      const ang = lie ? 80 : run ? (pose === "run" ? 34 : 24) * Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) : 0;
      const o = [xs[i], body[1] + 12];
      const ft = [o[0] + Math.sin(rad(ang)) * lh, o[1] + Math.cos(rad(ang)) * lh];
      legs.push(html`<path key=${i} d=${P([o, ft])} stroke=${back ? dk : shade(c, 0.85)} strokeWidth=${kind === "wolf" ? 8 : 9} strokeLinecap="round" />`);
    }
    const headUp = pose === "howl" ? -40 : pose === "bite" ? -8 : pose === "graze" || pose === "lick" ? 38 : 0;
    const jaw = pose === "bite" ? 18 + 12 * Math.sin(now * 10) : pose === "howl" ? 22 : pose === "gape" ? 60 : 0;
    const hx = kind === "horse" ? 62 : 56, hy = kind === "horse" ? body[1] - 34 : body[1] - 10;
    let headEl;
    if (kind === "wolf") headEl = html`<g transform=${`translate(${hx},${hy}) rotate(${headUp})`}>
        <path d="M-12,-14 L-6,-30 L2,-14 Z" fill=${dk} />
        <ellipse cx="0" cy="0" rx="16" ry="14" fill=${c} stroke=${dk} />
        <g transform=${`rotate(${-jaw * 0.35} 8 2)`}><path d="M6,-8 L36,-2 L34,4 L6,4 Z" fill=${c} stroke=${dk} /><path d="M34,-3 l4,1 l-2,4 z" fill="#1a1410" /></g>
        <g transform=${`rotate(${jaw * 0.65} 8 4)`}><path d="M6,4 L32,6 L30,11 L6,10 Z" fill=${dk} />${jaw > 5 ? html`<path d="M10,5 L28,6" stroke="#f4efe6" strokeWidth="1.6" strokeDasharray="2 2" />` : null}</g>
        <circle cx="6" cy="-5" r="2.4" fill=${a.eyeglow || "#f2d34a"} />
      </g>`;
    else if (kind === "cow") headEl = html`<g transform=${`translate(${hx},${hy}) rotate(${headUp})`}>
        <path d="M-6,-14 C-16,-26 -4,-30 -2,-22 M8,-14 C16,-28 26,-20 18,-14" stroke="#efe6d0" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="-10" y="-14" width="30" height="24" rx="10" fill=${c} stroke=${dk} />
        <ellipse cx="22" cy="4" rx="9" ry="8" fill="#e8b9a6" stroke=${dk} />
        <circle cx="6" cy="-4" r="2" fill="#1a1410" />
        ${pose === "lick" ? html`<path d=${`M28,8 q6,${6 + 4 * Math.sin(now * 8)} 2,10`} fill="#d46a7a" />` : null}
      </g>`;
    else if (kind === "cat") headEl = html`<g transform=${`translate(${hx - 6},${hy - 4}) rotate(${headUp})`}>
        <path d="M-12,-8 L-10,-24 L-2,-12 Z M4,-12 L12,-24 L13,-8 Z" fill=${c} stroke=${dk} />
        <circle cx="0" cy="0" r="15" fill=${c} stroke=${dk} />
        <circle cx="6" cy="-3" r="2.6" fill="#a8d64a" /><path d="M14,2 l12,-2 M14,5 l12,2" stroke="#e9dcc0" strokeWidth=".8" />
      </g>`;
    else if (kind === "goat") headEl = html`<g transform=${`translate(${hx},${hy - 6}) rotate(${headUp})`}>
        <path d="M-2,-10 C-14,-26 -24,-18 -18,-8" fill="none" stroke="#8a7a5a" strokeWidth="4" strokeLinecap="round" />
        <path d="M-8,-10 L22,-2 L20,8 L-6,8 Z" fill=${c} stroke=${dk} />
        <path d="M12,8 l-2,12 l6,-4 z" fill=${dk} /><circle cx="4" cy="-3" r="1.8" fill="#1a1410" />
      </g>`;
    else if (kind === "boar") headEl = html`<g transform=${`translate(${hx - 4},${hy + 4}) rotate(${headUp})`}>
        <path d="M-10,-14 L22,-4 L26,8 L-10,10 Z" fill=${c} stroke=${dk} /><ellipse cx="26" cy="2" rx="5" ry="7" fill=${shade(c, 0.8)} />
        <path d="M18,8 q6,-2 6,-10" stroke="#f4efe6" strokeWidth="2.6" fill="none" /><circle cx="6" cy="-4" r="2" fill="#1a1410" /><path d="M-6,-14 l4,-8 l4,8" fill=${dk} />
      </g>`;
    else headEl = html`<g transform=${`translate(${hx},${hy}) rotate(${headUp - 20})`}>
        <path d="M-4,-14 L-2,-26 L4,-14 Z" fill=${dk} />
        <path d="M-10,-12 Q8,-18 34,0 Q36,10 26,10 Q6,6 -10,8 Z" fill=${c} stroke=${dk} />
        <circle cx="6" cy="-4" r="2" fill="#1a1410" />
      </g>`;
    const neck = kind === "horse" ? html`<path d=${`M30,${body[1] - 6} Q44,${body[1] - 24} ${hx},${hy}`} stroke=${c} strokeWidth="18" strokeLinecap="round" fill="none" />` : null;
    const mane = kind === "horse" ? html`<path d=${`M26,${body[1] - 16} Q40,${body[1] - 38} ${hx - 6},${hy - 6}`} stroke=${a.mane || dk} strokeWidth="6" fill="none" strokeLinecap="round" />` : null;
    const tailW = Math.sin(now * 3) * 6 + (run ? 10 : 0);
    const tail = kind === "horse" ? html`<path d=${`M-50,${body[1] - 6} q-18,${10 + tailW} -14,${36}`} stroke=${a.mane || dk} strokeWidth="7" fill="none" strokeLinecap="round" />`
      : kind === "cow" ? html`<path d=${`M-48,${body[1] - 6} q-8,${10 + tailW} -6,${30}`} stroke=${dk} strokeWidth="3" fill="none" />`
      : kind === "cat" ? html`<path d=${`M-36,${body[1] - 4} q-26,${-20 + tailW} -14,${-46}`} stroke=${c} strokeWidth="8" fill="none" strokeLinecap="round" />`
      : kind === "goat" ? html`<path d=${`M-36,${body[1] - 8} l-8,-8`} stroke=${dk} strokeWidth="5" strokeLinecap="round" />`
      : kind === "boar" ? html`<path d=${`M-48,${body[1] - 4} q-8,-6 -4,-12`} stroke=${dk} strokeWidth="2.4" fill="none" />`
      : html`<path d=${`M-46,${body[1] - 6} q-24,${-10 + tailW} -38,${8}`} stroke=${c} strokeWidth="10" fill="none" strokeLinecap="round" />`;
    const spots = kind === "cow" ? html`<g fill="#d9d0bc" opacity=".8"><ellipse cx="-14" cy=${body[1] - 4} rx="10" ry="7" /><ellipse cx="18" cy=${body[1] + 4} rx="8" ry="6" /></g>` : null;
    const chains = pose === "bound" ? html`<g stroke="#c9c2ae" strokeWidth="2.4" fill="none" strokeDasharray="5 3"><path d=${`M-40,${body[1] - 10} Q0,${body[1] - 30} 40,${body[1] - 10}`} /><path d=${`M-30,${body[1] + 14} Q0,${body[1] + 4} 30,${body[1] + 14}`} /></g>` : null;
    return html`<g>
      ${tail}${legs.filter((_, i) => (nLegs === 8 ? i >= 4 : i >= 2))}
      ${neck}
      <ellipse cx=${body[0]} cy=${body[1]} rx=${L} ry=${kind === "horse" ? 20 : kind === "cow" ? 24 : 19} fill=${c} stroke=${dk} strokeWidth="1.2" />
      ${kind === "wolf" ? html`<path d=${`M-20,${body[1] - 18} Q10,${body[1] - 28} 40,${body[1] - 14}`} stroke=${lt} strokeWidth="5" fill="none" opacity=".5" />` : null}
      ${kind === "boar" ? html`<path d=${`M-40,${body[1] - 16} Q0,${body[1] - 34} 40,${body[1] - 16}`} stroke=${a.bristle || dk} strokeWidth="6" fill="none" strokeDasharray="3 2" />` : null}
      ${spots}${mane}
      ${legs.filter((_, i) => (nLegs === 8 ? i < 4 : i < 2))}
      ${headEl}${chains}
    </g>`;
  };

  // Yılan
  const Serpent = (a, st, now) => {
    const len = a.len || 360, amp = a.amp || 16, n = 40, pts = [];
    const rise = st.pose === "rise" ? 1 : st.pose === "strike" ? 1 + 0.3 * Math.sin(clamp(st.age / 0.3) * Math.PI) : 0;
    for (let i = 0; i <= n; i++) {
      const q = i / n, x = -q * len;
      const y = Math.sin(q * 9 - now * 3) * amp * (0.4 + q) - (i < 8 ? rise * (8 - i) * 9 : 0);
      pts.push([x, y]);
    }
    const d = P(pts), hd = pts[0];
    const c = a.c || "#3f6b46";
    return html`<g>
      <path d=${d} stroke=${shade(c, 0.55)} strokeWidth=${(a.w || 22) + 4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d=${d} stroke=${c} strokeWidth=${a.w || 22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d=${d} stroke=${shade(c, 1.4)} strokeWidth="3" fill="none" strokeDasharray="6 10" opacity=".6" />
      <g transform=${`translate(${hd[0] + 8},${hd[1]})`}>
        <ellipse cx="8" cy="0" rx="22" ry="14" fill=${c} stroke=${shade(c, 0.55)} strokeWidth="2" />
        <circle cx="14" cy="-5" r="3" fill="#f2d34a" />
        <path d=${`M28,2 l14,${2 + 2 * Math.sin(now * 12)} m-14,-2 l14,${-2 - 2 * Math.sin(now * 12)}`} stroke="#c9504f" strokeWidth="1.6" />
      </g>
    </g>`;
  };

  // Kuşlar ve ejderha
  const Bird = (a, st, now) => {
    const fl = st.pose === "perch" ? 0 : Math.sin(now * (a.dragon ? 5 : 9));
    const c = a.c || "#6b4a2e", dk = shade(c, 0.6);
    const wing = a.dragon
      ? html`<path d=${`M-6,-4 L-30,${-40 * fl - 20} L-14,${-22 * fl - 6} L-40,${-24 * fl - 8} L-20,${-10 * fl} L-36,${-6 * fl + 2} Z`} fill=${shade(c, 0.8)} stroke=${dk} />`
      : html`<path d=${`M-4,-4 Q-26,${-36 * fl - 6} -50,${-28 * fl - 4} Q-30,${-10 * fl} -6,4 Z`} fill=${shade(c, 0.85)} stroke=${dk} />`;
    return html`<g transform="translate(0,-60)">
      ${wing}
      ${a.dragon ? html`<path d=${`M-14,0 Q-50,${10 + 6 * Math.sin(now * 3)} -80,${-4}`} stroke=${c} strokeWidth="8" fill="none" strokeLinecap="round" />` : html`<path d="M-18,0 L-34,-6 L-34,8 Z" fill=${dk} />`}
      <ellipse cx="0" cy="0" rx="22" ry="10" fill=${c} stroke=${dk} />
      <circle cx="20" cy="-6" r=${a.dragon ? 9 : 8} fill=${a.head || c} stroke=${dk} />
      <path d=${a.dragon ? "M27,-8 L40,-4 L27,-1 Z" : "M26,-8 L36,-4 L26,-2 Z"} fill=${a.dragon ? dk : "#e3c46b"} />
      <circle cx="21" cy="-8" r="1.8" fill=${a.dragon ? "#e05a3a" : "#1a1410"} />
      ${a.carry ? html`<g transform="translate(-4,14)"><path d="M-14,0 h28 v6 h-28 z" fill="#8d8a80" opacity=".8" /></g>` : null}
      ${wing && a.dragon ? null : null}
      <g transform="scale(1,-1) translate(0,8)" opacity=".85">${wing}</g>
    </g>`;
  };
  const Fish = (a, st, now) => html`<g transform=${`translate(0,-10) rotate(${st.rot || 0})`}><path d=${`M-26,0 L-40,${-10 + 3 * Math.sin(now * 12)} L-40,${10 + 3 * Math.sin(now * 12)} Z`} fill="#9aa7ad" /><ellipse cx="0" cy="0" rx="28" ry="10" fill="#c7d0d4" stroke="#6f7b80" /><path d="M-10,-2 H18" stroke="#e8a090" strokeWidth="3" opacity=".7" /><circle cx="18" cy="-3" r="1.8" fill="#1a1410" /></g>`;
  const Disc = (a, st, now) => html`<g transform="translate(0,-40)"><circle r=${(a.r || 34) * 1.8} fill=${a.c || "#f6d77a"} opacity=".18" /><circle r=${a.r || 34} fill=${a.c || "#f6d77a"} stroke=${shade(a.c || "#f6d77a", 0.7)} strokeWidth="2" />${a.moon ? html`<circle cx="10" cy="-6" r=${(a.r || 34) * 0.85} fill="#11131a" opacity=".55" />` : null}</g>`;
  const Log = (a) => html`<g><rect x="-48" y="-18" width="96" height="18" rx="9" fill=${a.c || "#7a5a3a"} stroke="#3d2a1a" strokeWidth="1.4" /><ellipse cx="46" cy="-9" rx="6" ry="9" fill=${shade(a.c || "#7a5a3a", 1.3)} stroke="#3d2a1a" /><path d="M-30,-12 h24 M0,-6 h30" stroke="#3d2a1a" strokeWidth="1" opacity=".6" /></g>`;
  const Ship = (a, st, now) => html`<g transform=${`rotate(${Math.sin(now * 1.6) * 2})`}>
      <path d="M-90,-8 Q-50,14 0,14 Q50,14 90,-8 L80,-14 L-80,-14 Z" fill=${a.c || "#5b3f26"} stroke="#2c1d10" strokeWidth="1.4" />
      <path d="M-90,-8 Q-110,-30 -96,-46 M90,-8 Q110,-30 96,-46" stroke=${a.c || "#5b3f26"} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M0,-14 V-96" stroke="#2c1d10" strokeWidth="3" />
      <path d="M-38,-92 L38,-92 L34,-26 L-34,-26 Z" fill=${a.sail || "#a8382b"} stroke="#2c1d10" strokeWidth="1" />
      <path d="M-12,-92 V-26 M12,-92 V-26" stroke=${a.stripe || "#e9dcc0"} strokeWidth="6" opacity=".7" />
      <g fill="#e9dcc0" stroke="#2c1d10" strokeWidth=".8">${[-60, -36, -12, 12, 36, 60].map((x) => html`<circle key=${x} cx=${x} cy="-10" r="6" />`)}</g>
    </g>`;
  const DRAW = { human: Human, beast: Beast, serpent: Serpent, bird: Bird, fish: Fish, disc: Disc, log: Log, ship: Ship };

  // ───────────── Arka plan ve dekor ─────────────
  const mountains = (y, c, seed, h, n) => { const pts = [[-600, 900], [-600, y]]; for (let i = 0; i <= n; i++) { const x = -600 + (i / n) * 2400; pts.push([x, y - (hash(seed + i) * 0.8 + 0.2) * h]); pts.push([x + 1200 / n, y - hash(seed + i + 50) * h * 0.4]); } pts.push([1800, y], [1800, 900]); return html`<path d=${P(pts) + "Z"} fill=${c} />`; };
  const hills = (y, c, seed, h) => { let d = `M-600,900 L-600,${y}`; for (let i = 0; i < 12; i++) { const x0 = -600 + i * 200; d += ` Q${x0 + 100},${y - h * (0.4 + hash(seed + i))} ${x0 + 200},${y}`; } return html`<path d=${d + " L1800,900 Z"} fill=${c} />`; };
  const soft = (x, y, r, c, a = 1) => [1, 0.75, 0.5, 0.3, 0.15].map((q, i) => html`<circle key=${i} cx=${x} cy=${y} r=${r * q} fill=${c} opacity=${0.12 * a} />`);
  const Background = ({ bg, cam, now }) => {
    const el = [];
    const sky = bg.sky || ["#1a2238", "#5a6a8a"];
    el.push(html`<defs key="d"><linearGradient id=${"sky" + sky.join("")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor=${sky[0]} /><stop offset="1" stopColor=${sky[1]} /></linearGradient></defs>`);
    el.push(html`<rect key="s" width=${SW} height=${SH} fill=${`url(#sky${sky.join("")})`} />`);
    if (bg.stars) { const st = []; for (let i = 0; i < 110; i++) st.push(html`<circle key=${i} cx=${hash(i) * SW} cy=${hash(i + 300) * SH * 0.75} r=${0.5 + hash(i + 600) * 1.4} fill="#fff" opacity=${(0.3 + 0.5 * hash(i + 900)) * (0.75 + 0.25 * Math.sin(now * 2 + i))} />`); el.push(html`<g key="st">${st}</g>`); }
    if (bg.aurora) el.push(html`<g key="au" opacity=".5" style=${{ mixBlendMode: "screen" }}>${[0, 1, 2].map((k) => html`<path key=${k} d=${`M-50,${120 + k * 30} C200,${60 + 40 * Math.sin(now * 0.4 + k)} 450,${180 + 30 * Math.cos(now * 0.5 + k)} 700,${90 + k * 20} S1000,${140 + 30 * Math.sin(now * 0.3)} 1100,${100 + k * 25}`} stroke=${["#5fe0a0", "#7fd0e8", "#a98fe8"][k]} strokeWidth=${26 - k * 6} fill="none" opacity=".5" />`)}</g>`);
    if (bg.glow) el.push(html`<g key="gl">${soft(bg.glow[0], bg.glow[1], bg.glow[3] || 260, bg.glow[2], 0.5)}</g>`);
    const par = (p, inner) => html`<g transform=${`translate(${SW / 2} ${SH / 2}) scale(${1 + (cam.k - 1) * p}) translate(${-(SW / 2 + (cam.x - SW / 2) * p)} ${-(SH / 2 + (cam.y - SH / 2) * p)})`}>${inner}</g>`;
    if (bg.far) el.push(html`<g key="far">${par(0.35, bg.far.kind === "hills" ? hills(bg.far.y, bg.far.c, 3, bg.far.h || 60) : mountains(bg.far.y, bg.far.c, 7, bg.far.h || 140, 14))}</g>`);
    if (bg.mid) el.push(html`<g key="mid">${par(0.65, bg.mid.kind === "mountains" ? mountains(bg.mid.y, bg.mid.c, 11, bg.mid.h || 90, 10) : hills(bg.mid.y, bg.mid.c, 5, bg.mid.h || 50))}</g>`);
    return html`<g>${el}</g>`;
  };
  const Ground = ({ bg, now }) => {
    const el = [];
    if (bg.sea) { el.push(html`<rect key="sea" x="-600" y=${bg.sea.y} width="2400" height="900" fill=${bg.sea.c || "#3f6a7a"} />`); el.push(html`<g key="sw" stroke=${shade(bg.sea.c || "#3f6a7a", 1.4)} strokeWidth="2" opacity=".5">${Array.from({ length: 16 }, (_, i) => html`<path key=${i} d=${`M${-400 + i * 150 + ((now * 20) % 150)},${bg.sea.y + 14 + (i % 3) * 22} q15,-6 30,0`} fill="none" />`)}</g>`); }
    if (bg.ground) { const g = bg.ground; el.push(g.d ? html`<path key="g" d=${g.d} fill=${g.c} />` : html`<rect key="g" x="-600" y=${g.y} width="2400" height="900" fill=${g.c} />`); if (g.c2) el.push(html`<rect key="g2" x="-600" y=${g.y} width="2400" height="6" fill=${g.c2} opacity=".7" />`); if (g.grass) { const gr = []; for (let i = 0; i < 70; i++) { const x = -300 + hash(i + 40) * 1600, y = g.y + 8 + hash(i + 80) * 80; gr.push(html`<path key=${i} d=${`M${x},${y} l-3,-8 M${x},${y} l3,-9 M${x},${y} l0,-10`} stroke=${g.grass} strokeWidth="1.4" />`); } el.push(html`<g key="gr">${gr}</g>`); } }
    return html`<g>${el}</g>`;
  };
  const PROP = {
    yggdrasil: (p, now) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}>
        <path d="M-40,0 C-30,-120 -26,-220 -36,-320 L36,-320 C26,-220 30,-120 40,0 Z" fill="#6b4a2e" stroke="#3d2a1a" strokeWidth="2" />
        <path d="M-40,0 C-80,10 -130,20 -170,18 M40,0 C90,8 140,24 180,20 M0,0 C-6,20 -4,40 0,60" stroke="#6b4a2e" strokeWidth="14" fill="none" strokeLinecap="round" />
        <g fill=${p.c || "#4f6b3a"} stroke=${shade(p.c || "#4f6b3a", 0.7)} strokeWidth="2">${[[-170, -330, 110], [170, -330, 110], [0, -400, 140], [-90, -440, 100], [90, -440, 100], [0, -300, 120]].map(([x, y, r], i) => html`<circle key=${i} cx=${x + 3 * Math.sin(now * 0.8 + i)} cy=${y} r=${r} />`)}</g>
      </g>`,
    tree: (p, now) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}><path d="M-8,0 L-6,-60 L6,-60 L8,0 Z" fill="#5b3f26" /><g fill=${p.c || "#56703f"}>${[[-22, -70, 26], [22, -70, 26], [0, -92, 30]].map(([x, y, r], i) => html`<circle key=${i} cx=${x + 1.5 * Math.sin(now + i + p.x)} cy=${y} r=${r} />`)}</g>${p.mistletoe ? html`<g transform="translate(-26,-58)"><circle r="7" fill="#9fbf5a" /><circle cx="2" cy="-2" r="1.6" fill="#f4efe6" /></g>` : null}</g>`,
    pine: (p) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}><path d="M-3,0 V-20 H3 V0 Z" fill="#4a3220" /><path d="M0,-90 L-20,-50 L-12,-50 L-26,-20 L26,-20 L12,-50 L20,-50 Z" fill=${p.c || "#2f4a35"} />${p.snow ? html`<path d="M0,-90 L-8,-74 L8,-74 Z M-14,-50 L14,-50 L10,-44 L-10,-44 Z" fill="#f2f6f8" />` : null}</g>`,
    hall: (p) => { const w = p.w || 220, h = p.h || 70; return html`<g transform=${`translate(${p.x},${p.y})`}>
        <rect x=${-w / 2} y=${-h} width=${w} height=${h} fill=${p.wall || "#6b4a2e"} stroke="#2c1d10" strokeWidth="2" />
        <path d=${`M${-w / 2 - 14},${-h} Q0,${-h - 64} ${w / 2 + 14},${-h} Z`} fill=${p.gold ? "#d9b13a" : p.roof || "#4a3a2a"} stroke="#2c1d10" strokeWidth="2" />
        ${p.gold ? html`<path d=${`M${-w / 2},${-h - 6} Q0,${-h - 56} ${w / 2},${-h - 6}`} stroke="#f6e0a0" strokeWidth="3" fill="none" opacity=".7" />` : null}
        <path d=${`M${-w / 2 - 14},${-h} l-10,-26 l14,8 M${w / 2 + 14},${-h} l10,-26 l-14,8`} stroke="#2c1d10" strokeWidth="4" fill="none" />
        <rect x="-16" y="-44" width="32" height="44" fill="#1a1410" /><path d="M-16,-44 Q0,-58 16,-44" fill="#1a1410" />
        ${p.lit ? html`<rect x="-14" y="-42" width="28" height="42" fill="#f2b54a" opacity=".55" />` : null}
        <g fill="#3d2a1a">${[-w / 2 + 24, -w / 2 + 54, w / 2 - 54, w / 2 - 24].map((x) => html`<rect key=${x} x=${x - 8} y=${-h + 18} width="16" height="12" fill=${p.lit ? "#f2b54a" : "#1a1410"} opacity=${p.lit ? 0.7 : 1} />`)}</g>
      </g>`; },
    interior: (p, now) => html`<g>
        <rect x="-600" y="0" width="2400" height=${p.y} fill=${p.c || "#3a2a1e"} />
        <g stroke="#24190f" strokeWidth="10">${Array.from({ length: 12 }, (_, i) => html`<path key=${i} d=${`M${-300 + i * 160},0 V${p.y}`} />`)}</g>
        <path d=${`M-600,${p.y} H1800`} stroke="#24190f" strokeWidth="6" />
        <g>${(p.shields || [140, 300, 700, 860]).map((x, i) => html`<g key=${i} transform=${`translate(${x},${p.y - 200})`}><circle r="26" fill=${["#a8382b", "#2f5d8a", "#c59b27", "#4f8a4a"][i % 4]} stroke="#24190f" strokeWidth="3" /><circle r="6" fill="#8d9096" /></g>`)}</g>
      </g>`,
    table: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><rect x=${-(p.w || 300) / 2} y="-44" width=${p.w || 300} height="10" fill="#6b4a2e" stroke="#2c1d10" /><path d=${`M${-(p.w || 300) / 2 + 14},-34 V0 M${(p.w || 300) / 2 - 14},-34 V0`} stroke="#4a3220" strokeWidth="6" /><g fill="#c59b27">${Array.from({ length: Math.floor((p.w || 300) / 50) }, (_, i) => html`<path key=${i} d=${`M${-(p.w || 300) / 2 + 30 + i * 50},-44 l-4,-12 h10 l-4,12 z`} />`)}</g></g>`,
    hearth: (p, now) => html`<g transform=${`translate(${p.x},${p.y})`}><ellipse cx="0" cy="0" rx="40" ry="8" fill="#3d3a33" />${fireEl(0, -4, 1.4, now)}</g>`,
    wall: (p, now, u) => {
      const prog = p.p !== undefined ? (Array.isArray(p.p) ? lerp(p.p[0], p.p[1], clamp((u - (p.p[2] || 0)) / ((p.p[3] || 1) - (p.p[2] || 0)))) : p.p) : 1;
      const w = p.w || 600, h = p.h || 90, rows = 5, cols = Math.round(w / 40), bl = [];
      const total = rows * cols, shown = Math.floor(total * prog);
      for (let k = 0; k < shown; k++) { const r = Math.floor(k / cols), c = k % cols; if (p.broken && (c === 4 || c === 5 || c === 11) && r > 1) continue; const off = r % 2 ? 20 : 0; bl.push(html`<rect key=${k} x=${p.x + c * 40 + off - (r % 2 && c === cols - 1 ? 20 : 0)} y=${p.y - (r + 1) * (h / rows)} width="38" height=${h / rows - 2} rx="2" fill=${hash(k) > 0.5 ? "#9a948a" : "#8a847a"} stroke="#4f4c47" strokeWidth="1" />`); }
      return html`<g>${bl}${p.gate ? html`<rect x=${p.x + p.gate - 30} y=${p.y - h} width="60" height=${h} fill="#1a1410" opacity=${prog > 0.9 ? 0 : 0.0} />` : null}</g>`;
    },
    rock: (p) => html`<path d=${`M${p.x - (p.w || 60)},${p.y} L${p.x - (p.w || 60) * 0.7},${p.y - (p.h || 40)} L${p.x},${p.y - (p.h || 40) * 1.2} L${p.x + (p.w || 60) * 0.8},${p.y - (p.h || 40) * 0.7} L${p.x + (p.w || 60)},${p.y} Z`} fill=${p.c || "#6f6c66"} stroke="#3d3a35" strokeWidth="1.5" />`,
    cave: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><path d="M-260,0 L-240,-220 Q0,-320 240,-220 L260,0 Z" fill="#4a4540" /><path d="M-150,0 Q-150,-170 0,-180 Q150,-170 150,0 Z" fill="#14110f" /></g>`,
    waterfall: (p, now) => html`<g><rect x=${p.x - (p.w || 70) / 2} y=${p.y0} width=${p.w || 70} height=${p.y - p.y0} fill="#7fb0c4" /><g stroke="#e4f2f7" strokeWidth="3" opacity=".7">${Array.from({ length: 6 }, (_, i) => html`<path key=${i} d=${`M${p.x - 28 + i * 11},${p.y0 + ((now * 120 + i * 40) % (p.y - p.y0 - 30))} v28`} />`)}</g><ellipse cx=${p.x} cy=${p.y} rx=${(p.w || 70) * 0.9} ry="12" fill="#e4f2f7" opacity=".6" /></g>`,
    river: (p, now) => html`<g><path d=${p.d} fill=${p.c || "#4f7f92"} /><path d=${p.d} fill="none" stroke="#a9d0dc" strokeWidth="2" strokeDasharray="14 24" strokeDashoffset=${-now * 30} opacity=".6" /></g>`,
    cliff: (p) => html`<path d=${p.d} fill=${p.c || "#5c5852"} stroke="#3a3632" strokeWidth="2" />`,
    rainbow: (p, now) => html`<g fill="none" strokeLinecap="round" opacity=${p.o || 0.9}>${["#c8502a", "#e3c46b", "#6f9a5a", "#5d86b0", "#8a6fb0"].map((c, j) => html`<path key=${j} d=${p.d} stroke=${c} strokeWidth="9" transform=${`translate(0,${j * 8})`} strokeDasharray=${p.broken ? "70 30" : null} />`)}</g>`,
    cauldron: (p, now) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}><path d="M-34,-40 Q-38,0 0,4 Q38,0 34,-40 Z" fill="#3d3a35" stroke="#1a1814" strokeWidth="2" /><ellipse cx="0" cy="-40" rx="34" ry="8" fill=${p.c || "#c08a2a"} stroke="#1a1814" strokeWidth="2" />${[0, 1, 2].map((k) => { const q = (now * 0.5 + k / 3) % 1; return html`<circle key=${k} cx=${-10 + k * 10 + Math.sin(now + k) * 5} cy=${-48 - q * 50} r=${5 + q * 8} fill="#e8e2d4" opacity=${0.4 * (1 - q)} />`; })}</g>`,
    island: (p) => html`<path d=${`M${p.x - (p.w || 300)},${p.y} Q${p.x - (p.w || 300) * 0.5},${p.y - (p.h || 60)} ${p.x},${p.y - (p.h || 60)} Q${p.x + (p.w || 300) * 0.5},${p.y - (p.h || 60)} ${p.x + (p.w || 300)},${p.y} Z`} fill=${p.c || "#7a8a5a"} stroke="#4a5636" strokeWidth="2" />`,
    standing: (p) => html`<path d=${`M${p.x - 18},${p.y} L${p.x - 14},${p.y - (p.h || 70)} Q${p.x},${p.y - (p.h || 70) - 14} ${p.x + 14},${p.y - (p.h || 70)} L${p.x + 18},${p.y} Z`} fill="#7a766e" stroke="#3d3a35" strokeWidth="2" />`,
    pyre: (p, now, u) => html`<g transform=${`translate(${p.x},${p.y})`}><path d="M-60,0 L60,0 L50,-24 L-50,-24 Z" fill="#5b3f26" stroke="#2c1d10" /><path d="M-50,-24 L50,-24 L40,-40 L-40,-40 Z" fill="#6b4a2e" stroke="#2c1d10" />${p.fire ? fireEl(0, -40, 2.4, now) : null}</g>`,
    stones: (p, now) => html`<g transform=${`translate(${p.x},${p.y})`}>${[[-30, 0], [-10, 4], [12, -2], [34, 3], [-20, 12], [22, 12]].map(([x, y], i) => html`<g key=${i} transform=${`translate(${x},${y})`}><path d="M-5,0 L-4,-10 Q0,-16 4,-10 L5,0 Z" fill="#e3c46b" stroke="#7a5d14" /><circle cy="-14" r="3.4" fill="#e3c46b" stroke="#7a5d14" /></g>`)}</g>`,
    throne: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><rect x="-26" y="-50" width="52" height="10" fill="#6b4a2e" /><rect x="-26" y="-110" width="10" height="110" fill="#6b4a2e" /><rect x="16" y="-60" width="10" height="60" fill="#6b4a2e" /><rect x="-24" y="-40" width="6" height="40" fill="#4a3220" /></g>`,
    gate: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><rect x="-50" y="-140" width="16" height="140" fill="#2a2630" /><rect x="34" y="-140" width="16" height="140" fill="#2a2630" /><path d="M-50,-140 Q0,-180 50,-140" stroke="#2a2630" strokeWidth="14" fill="none" /><g stroke="#3d3846" strokeWidth="5">${[-22, -6, 10, 26].map((x) => html`<path key=${x} d=${`M${x},-140 V0`} />`)}</g></g>`,
    bridge: (p) => html`<g><path d=${`M${p.x0},${p.y} Q${(p.x0 + p.x1) / 2},${p.y - 60} ${p.x1},${p.y}`} stroke="#c9b58a" strokeWidth="10" fill="none" /><path d=${`M${p.x0},${p.y - 20} Q${(p.x0 + p.x1) / 2},${p.y - 80} ${p.x1},${p.y - 20}`} stroke="#e3c46b" strokeWidth="3" fill="none" /></g>`,
    forge: (p, now) => html`<g transform=${`translate(${p.x},${p.y})`}>
        <path d="M-90,0 L-90,-60 L-30,-60 L-30,0 Z" fill="#4a4540" stroke="#2a2622" strokeWidth="2" />${fireEl(-60, -60, 1.6, now)}
        <path d="M20,0 L28,-22 L60,-22 L70,-36 L-4,-36 L10,-22 L14,0 Z" fill="#3d3f44" stroke="#1a1b1e" strokeWidth="1.5" />
        <path d=${`M-30,-40 L-10,${-46 + 4 * Math.sin(now * 4)} L-10,${-26 - 4 * Math.sin(now * 4)} Z`} fill="#6b4a2e" />
      </g>`,
    curtain: (p, now) => html`<g><rect x=${p.x0} y=${p.y0} width=${p.x1 - p.x0} height=${p.y1 - p.y0} fill=${p.c || "#7a2b2b"} /><g stroke=${shade(p.c || "#7a2b2b", 0.7)} strokeWidth="3">${Array.from({ length: Math.floor((p.x1 - p.x0) / 30) }, (_, i) => html`<path key=${i} d=${`M${p.x0 + 15 + i * 30 + 2 * Math.sin(now + i)},${p.y0} V${p.y1}`} />`)}</g><path d=${`M${p.x0 - 10},${p.y0} H${p.x1 + 10}`} stroke="#4a3220" strokeWidth="8" /></g>`,
    glove: (p) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}><path d="M-180,0 L-170,-170 Q-160,-200 -120,-200 L120,-200 Q170,-200 170,-150 L180,0 Z" fill="#8a6a4a" stroke="#4a3220" strokeWidth="3" /><path d="M180,-60 Q260,-70 260,-130 Q250,-170 210,-150 L170,-120" fill="#8a6a4a" stroke="#4a3220" strokeWidth="3" /><path d="M-60,0 Q-60,-110 0,-115 Q60,-110 60,0 Z" fill="#1a1410" /><path d="M-140,-200 V-240 M-80,-200 V-245 M-20,-200 V-245 M40,-200 V-240" stroke="#8a6a4a" strokeWidth="34" strokeLinecap="round" /></g>`,
    trough: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><path d=${`M${-(p.w || 300) / 2},-30 L${(p.w || 300) / 2},-30 L${(p.w || 300) / 2 - 12},0 L${-(p.w || 300) / 2 + 12},0 Z`} fill="#6b4a2e" stroke="#2c1d10" strokeWidth="2" />${p.full !== false ? html`<g fill="#b0603a">${Array.from({ length: Math.floor((p.w || 300) / 30) }, (_, i) => html`<ellipse key=${i} cx=${-(p.w || 300) / 2 + 22 + i * 30} cy="-32" rx="12" ry="7" />`)}</g>` : null}</g>`,
    castle: (p) => html`<g transform=${`translate(${p.x},${p.y}) scale(${p.s || 1})`}><rect x="-260" y="-300" width="520" height="300" fill="#4a4e58" stroke="#22252c" strokeWidth="3" /><g fill="#4a4e58" stroke="#22252c" strokeWidth="3">${[-260, -150, -40, 70, 180].map((x) => html`<rect key=${x} x=${x} y="-330" width="80" height="34" />`)}</g><path d="M-70,0 L-70,-160 Q0,-220 70,-160 L70,0 Z" fill="#14161b" /><rect x="-300" y="-420" width="80" height="420" fill="#40444e" stroke="#22252c" strokeWidth="3" /><rect x="220" y="-420" width="80" height="420" fill="#40444e" stroke="#22252c" strokeWidth="3" /></g>`,
    bed: (p) => html`<g transform=${`translate(${p.x},${p.y})`}><rect x="-80" y="-24" width="160" height="24" fill="#6b4a2e" stroke="#2c1d10" /><rect x="-76" y="-34" width="152" height="12" rx="6" fill="#d8c8a0" /><rect x="-84" y="-50" width="10" height="50" fill="#4a3220" /></g>`,
    mound: (p) => html`<path d=${`M${p.x - (p.w || 120)},${p.y} Q${p.x},${p.y - (p.h || 70) * 2} ${p.x + (p.w || 120)},${p.y} Z`} fill=${p.c || "#5a6a3a"} stroke="#3a4424" strokeWidth="2" />`,
    flood: (p, now, u) => { const y = lerp(p.y0, p.y1, ease(clamp((u - p.t0) / (p.t1 - p.t0)))); return html`<g><rect x="-600" y=${y} width="2400" height="900" fill=${p.c || "#3f6a7a"} opacity=${p.a || 1} /><g stroke=${shade(p.c || "#3f6a7a", 1.4)} strokeWidth="2.4" fill="none" opacity=".6">${Array.from({ length: 14 }, (_, i) => html`<path key=${i} d=${`M${-300 + i * 120 + ((now * 25) % 120)},${y + 6 + (i % 3) * 14} q14,-6 28,0`} />`)}</g></g>`; },
    ice: (p) => html`<path d=${p.d} fill="#dce8ee" stroke="#9fb7c3" strokeWidth="2" />`,
    lava: (p, now) => html`<g><path d=${p.d} fill="#a8401c" /><path d=${p.d} fill="#f08a2c" opacity=${0.25 + 0.15 * Math.sin(now * 2)} transform="translate(0,14)" /></g>`
  };
  function fireEl(x, y, s, now) {
    const f = (o) => 0.75 + 0.25 * Math.sin(now * 9 + o);
    return html`<g transform=${`translate(${x},${y}) scale(${s})`}><circle cx="0" cy="-8" r=${16 * f(1)} fill="#e0552a" opacity=".35" /><path d=${`M-10,4 Q-13,-10 0,${-24 * f(2)} Q13,-10 10,4 Z`} fill="#e8752e" /><path d=${`M-5,4 Q-6,-5 0,${-14 * f(3)} Q6,-5 5,4 Z`} fill="#f6c454" /></g>`;
  }

  // ───────────── Derleme ─────────────
  const norm = (k) => { const o = k[4] || {}; return { t: k[0], x: k[1], y: k[2], pose: k[3] || "stand", f: o.f, s: o.s, o: o.o, item: o.item, rot: o.rot, dead: o.dead, tears: o.tears, veil: o.veil }; };
  const compile = (film) => {
    let t = 0;
    const scenes = film.scenes.map((sc) => {
      const tracks = {};
      for (const id in sc.actors || {}) {
        const keys = sc.actors[id].map(norm);
        let f = 1, s = 1, o = 1;
        keys.forEach((k, i) => {
          if (k.f === undefined) { const nx = keys[i + 1]; f = nx && Math.abs(nx.x - k.x) > 2 ? Math.sign(nx.x - k.x) : f; } else f = k.f;
          k.F = f; s = k.s !== undefined ? k.s : s; k.S = s; o = k.o !== undefined ? k.o : o; k.O = o;
        });
        tracks[id] = keys;
      }
      const cam0 = sc.cam ? (Array.isArray(sc.cam) ? sc.cam : sc.cam.from) : [500, 281, 1];
      const cam1 = sc.cam && !Array.isArray(sc.cam) ? sc.cam.to : cam0;
      const out = { ...sc, layer: "stage", start: t, tracks, cam0, cam1 };
      t += sc.dur;
      return out;
    });
    return { kind: "stage", film, scenes, total: t };
  };
  const actorState = (keys, u, dur) => {
    let i = 0; while (i < keys.length - 1 && keys[i + 1].t <= u) i++;
    const a = keys[i], b = keys[i + 1];
    let x = a.x, y = a.y, s = a.S, o = a.O, moving = false, f = a.F;
    if (b && u > a.t) {
      const q = clamp((u - a.t) / Math.max(0.0001, b.t - a.t));
      const qe = a.pose === "fly" || a.pose === "run" ? q : ease(q);
      x = lerp(a.x, b.x, qe); y = lerp(a.y, b.y, qe); s = lerp(a.S, b.S, q); o = lerp(a.O, b.O, q);
      moving = Math.abs(b.x - a.x) + Math.abs(b.y - a.y) > 2 && q < 1;
      if (moving && a.f === undefined && Math.abs(b.x - a.x) > 2) f = Math.sign(b.x - a.x);
    }
    if (u < keys[0].t) { x = keys[0].x; y = keys[0].y; }
    const age = Math.max(0, (u - a.t) * dur);
    return { x, y, s, o, f, pose: a.pose, age, moving, item: a.item, rot: a.rot, dead: a.dead, tears: a.tears, veil: a.veil };
  };

  // efektler
  const bubble = (x, y, text, op, key) => {
    const words = text.split(" "), lines = []; let cur = "";
    words.forEach((w) => { if ((cur + " " + w).trim().length > 26) { lines.push(cur.trim()); cur = w; } else cur += " " + w; });
    if (cur.trim()) lines.push(cur.trim());
    const w = Math.max(...lines.map((l) => l.length)) * 7.6 + 24, h = lines.length * 18 + 14;
    const bx = clamp(x - w / 2, 8, SW - w - 8), by = Math.max(bx < 560 ? 124 : 8, y - h - 18);
    return html`<g key=${key} opacity=${op}>
      <path d=${`M${bx + 8},${by} H${bx + w - 8} Q${bx + w},${by} ${bx + w},${by + 8} V${by + h - 8} Q${bx + w},${by + h} ${bx + w - 8},${by + h} H${clamp(x + 10, bx + 20, bx + w - 10)} L${x},${by + h + 14} L${clamp(x - 6, bx + 10, bx + w - 24)},${by + h} H${bx + 8} Q${bx},${by + h} ${bx},${by + h - 8} V${by + 8} Q${bx},${by} ${bx + 8},${by} Z`} fill="#f4efe6" stroke="#1a1410" strokeWidth="1.6" />
      ${lines.map((l, i) => html`<text key=${i} x=${bx + w / 2} y=${by + 21 + i * 18} textAnchor="middle" className="st-say">${l}</text>`)}
    </g>`;
  };

  const draw = (C, t, clock) => {
    let i = C.scenes.findIndex((s) => t < s.start + s.dur); if (i < 0) i = C.scenes.length - 1;
    const sc = C.scenes[i], u = clamp((t - sc.start) / sc.dur), now = clock !== undefined ? clock : t;
    const qc = ease(u);
    let cam = { x: lerp(sc.cam0[0], sc.cam1[0], qc), y: lerp(sc.cam0[1], sc.cam1[1], qc), k: lerp(sc.cam0[2], sc.cam1[2], qc) };
    (sc.fx || []).forEach((f) => { if (f.t === "shake") { const age = (u - f.t0) * sc.dur; if (age > 0 && age < (f.dur || 1)) { const a = (f.a || 8) * (1 - age / (f.dur || 1)); cam = { ...cam, x: cam.x + Math.sin(now * 60) * a, y: cam.y + Math.cos(now * 47) * a }; } } });
    const film = C.film, bg = sc.bg || {};
    const pos = {};
    const actors = Object.entries(sc.tracks).map(([id, keys]) => { const st = actorState(keys, u, sc.dur); pos[id] = st; return [id, st]; });
    const P2 = (v) => (typeof v === "string" ? (pos[v] ? [pos[v].x, pos[v].y - 110 * pos[v].s * ((film.cast[v] || {}).h || 1)] : [0, 0]) : v);
    actors.sort((a, b) => (a[1].z || 0) - (b[1].z || 0) || a[1].y - b[1].y);
    const actorEls = actors.map(([id, st]) => {
      const a = film.cast[id]; if (!a || st.o <= 0.01) return null;
      const fn = DRAW[a.type || "human"];
      const ph = st.moving ? st.x * 0.07 * (a.type === "beast" ? 0.8 : 1) : st.pose === "run" || st.pose === "walk" ? now * 8 : 0;
      const fall = st.pose === "fall" ? -88 * ease(clamp(st.age / 0.7)) : st.pose === "dead" || st.dead || st.pose === "sleep" ? -88 : st.pose === "writhe" ? -88 + 5 * Math.sin(now * 9) : st.pose === "kneel1" ? 0 : 0;
      const sc2 = st.s * (a.h || 1);
      const inner = fn(a, { ...st, ph, dead: st.dead || st.pose === "dead" || st.pose === "fall" ? true : false, tears: st.tears || a.tears }, now);
      return html`<g key=${id} opacity=${st.o} transform=${`translate(${st.x.toFixed(1)},${st.y.toFixed(1)}) scale(${(st.f * sc2).toFixed(3)},${sc2.toFixed(3)}) rotate(${fall + (st.rot || 0)})`}>
        ${a.glow ? html`<g opacity=${0.8 + 0.2 * Math.sin(now * 3)}>${soft(0, -60, 90, a.glow, 1.3)}</g>` : null}
        ${inner}
      </g>`;
    });
    const props = (sc.props || []).map((p, k) => { const fn = PROP[p.t]; return fn ? html`<g key=${"p" + k} opacity=${p.o === undefined ? 1 : Array.isArray(p.o) ? lerp(p.o[0], p.o[1], clamp((u - p.o[2]) / (p.o[3] - p.o[2]))) : p.o}>${fn(p, now, u)}</g>` : null; });
    const front = (sc.front || []).map((p, k) => { const fn = PROP[p.t]; return fn ? html`<g key=${"q" + k}>${fn(p, now, u)}</g>` : null; });
    const world = [], screen = [];
    (sc.fx || []).forEach((f, k) => {
      const age = (u - f.t0) * sc.dur; if (age < 0) return;
      const out = f.dur ? clamp(1 - (age - f.dur) / 0.5) : 1; if (out <= 0) return;
      if (f.t === "glow") { const [x, y] = P2(f.at); const sc3 = clamp(age / 0.6) * out; world.push(html`<g key=${k} opacity=${sc3} style=${{ mixBlendMode: "screen" }}>${soft(x, y, (f.r || 50) * (0.92 + 0.08 * Math.sin(now * 3)), f.c || "#f6d77a", 2.2)}<circle cx=${x} cy=${y} r=${(f.r || 50) * 0.12} fill="#fff8e0" opacity=".5" /></g>`); }
      else if (f.t === "fire") { const [x, y] = P2(f.at); world.push(html`<g key=${k} opacity=${out}>${fireEl(x, y, (f.s || 1.5) * clamp(age / 0.6), now + k)}</g>`); }
      else if (f.t === "burst") { const [x, y] = P2(f.at); const q = clamp(age / 0.5); world.push(html`<g key=${k} opacity=${(1 - q) * out} stroke=${f.c || "#fff2b0"} strokeWidth="4" strokeLinecap="round">${Array.from({ length: 10 }, (_, j) => { const an = (j / 10) * Math.PI * 2; return html`<path key=${j} d=${P([[x + Math.cos(an) * 14 * (1 + q * 2), y + Math.sin(an) * 14 * (1 + q * 2)], [x + Math.cos(an) * 30 * (1 + q * 2), y + Math.sin(an) * 30 * (1 + q * 2)]])} />`; })}</g>`); }
      else if (f.t === "wave") { const [x, y] = P2(f.at); world.push(html`<g key=${k} fill="none" stroke=${f.c || "#9fd0e8"} opacity=${out}>${[0, 0.33, 0.66].map((o) => { const q = (age * 0.7 + o) % 1; return html`<ellipse key=${o} cx=${x} cy=${y} rx=${(f.r || 200) * q} ry=${(f.r || 200) * q * (f.flat || 1)} strokeWidth=${5 * (1 - q) + 0.5} opacity=${1 - q} />`; })}</g>`); }
      else if (f.t === "proj") { const a = P2(f.from), b = P2(f.to), q = clamp((u - f.t0) / (f.t1 - f.t0)); if (q >= 1 && !f.stay) return; const x = lerp(a[0], b[0], q), y = lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * (f.arc || 0); const dx = b[0] - a[0], dy = b[1] - a[1] - Math.cos(q * Math.PI) * (f.arc || 0) * Math.PI; const an = (Math.atan2(dy, dx) * 180) / Math.PI; world.push(html`<g key=${k} transform=${`translate(${x},${y}) rotate(${an + 90})`}>${f.kind === "stone" ? ITEM.stone() : f.kind === "spark" ? html`<circle r="5" fill="#f6a040" />` : f.kind === "drop" ? html`<circle r="4" fill=${f.c || "#c9b58a"} />` : f.kind === "orb" ? html`<circle r="8" fill=${f.c || "#e3c46b"} opacity=".9" />` : ITEM[f.kind || "spear"]()}</g>`); }
      else if (f.t === "drip") { const [x, y] = P2(f.at); const per = f.per || 0.9; const q = (age % per) / per; world.push(html`<circle key=${k} cx=${x} cy=${y + q * (f.len || 60)} r="3.4" fill=${f.c || "#9fbf5a"} opacity=${out} />`); }
      else if (f.t === "chain") { const a = P2(f.from), b = P2(f.to); const br = f.tb !== undefined && u > f.tb; const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 14]; world.push(br ? html`<g key=${k} stroke=${f.c || "#c9c2ae"} strokeWidth="4" strokeDasharray="7 4" fill="none" opacity=${clamp(1 - (u - f.tb) * sc.dur / 1.2)}><path d=${P([a, [mid[0] - 30, mid[1] + 30 * clamp((u - f.tb) * sc.dur)]])} /><path d=${P([b, [mid[0] + 30, mid[1] + 30 * clamp((u - f.tb) * sc.dur)]])} /></g>` : html`<path key=${k} d=${`M${a[0]},${a[1]} Q${mid[0]},${mid[1]} ${b[0]},${b[1]}`} stroke=${f.c || "#c9c2ae"} strokeWidth="4" strokeDasharray="7 4" fill="none" opacity=${clamp(age / 0.4) * out} />`); }
      else if (f.t === "tears") { const [x, y] = P2(f.at); world.push(html`<g key=${k} fill="#9fd0e8" opacity=${out}>${[0, 1, 2, 3].map((j) => { const q = (now * 1.2 + j * 0.25) % 1; return html`<circle key=${j} cx=${x + (j - 1.5) * 8} cy=${y + q * 30} r="2" opacity=${1 - q} />`; })}</g>`); }
      else if (f.t === "say") { const [x, y] = P2(f.who); screen.push({ k, x, y, text: f.text, op: clamp(age / 0.25) * out }); }
      else if (f.t === "label") { const [x, y] = P2(f.at); screen.push({ k, x, y, label: f.text, op: clamp(age / 0.4) * out }); }
      else if (f.t === "flash") { const q = clamp(age / (f.dur || 0.6)); screen.push({ k, flash: f.c || "#fff", op: (1 - q) * (f.a || 0.8) }); }
    });
    const T = (p) => [SW / 2 + (p[0] - cam.x) * cam.k, SH / 2 + (p[1] - cam.y) * cam.k];
    const overlay = screen.map((s) => {
      if (s.flash) return html`<rect key=${"s" + s.k} width=${SW} height=${SH} fill=${s.flash} opacity=${s.op} />`;
      const [x, y] = T([s.x, s.y]);
      if (s.text) return bubble(x, y, s.text, s.op, "s" + s.k);
      return html`<g key=${"s" + s.k} opacity=${s.op}><rect x=${x - s.label.length * 4.3 - 12} y=${y - 15} width=${s.label.length * 8.6 + 24} height="25" rx="5" fill="#1a1410" fillOpacity=".86" stroke="#c59b27" /><text x=${x} y=${y + 2.5} textAnchor="middle" className="fl-callout" fontSize="14">${s.label}</text></g>`;
    });
    return html`<g>
      <${Background} bg=${bg} cam=${cam} now=${now} />
      <g transform=${`translate(${SW / 2} ${SH / 2}) scale(${cam.k}) translate(${-cam.x} ${-cam.y})`}>
        <${Ground} bg=${bg} now=${now} />
        ${props}
        ${actorEls}
        ${front}
        ${world}
      </g>
      ${overlay}
    </g>`;
  };
  const frame = (C, t) => {
    let i = C.scenes.findIndex((s) => t < s.start + s.dur); if (i < 0) i = C.scenes.length - 1;
    const sc = C.scenes[i];
    return { i, sc, u: clamp((t - sc.start) / sc.dur), cam: { x: 500, y: 281, k: 1 }, units: [] };
  };
  SC.Stage = { compile, draw, frame };
}
