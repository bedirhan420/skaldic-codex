// MODÜL 2 — Animasyonlu savaş haritası oynatıcısı (belgesel tarzı)
{
  const { useState, useEffect, useMemo, useRef, useCallback } = React;
  const { html, Icon, CharLink, XLink } = SC.UI;
  const M = (SC.M = SC.M || {});
  const SW = 1000, SH = 563, CX = SW / 2, CY = SH / 2;

  // ── Avrupa izdüşümü (m3 ile aynı Mercator) ──
  const V = SC.geo.view;
  const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const XY = (ll) => [(ll[0] - V.lon0) * V.s, (merc(V.latTop) - merc(ll[1])) * V.s * (180 / Math.PI)];
  const gpath = (pts, close) => pts.map((p, i) => (i ? "L" : "M") + XY(p).map((v) => v.toFixed(2)).join(",")).join("") + (close ? "Z" : "");
  let GEO = null;
  const geo = () => GEO || (GEO = { land: SC.geo.land.map((p) => gpath(p, true)), water: SC.geo.water.map((p) => gpath(p, true)), rivers: SC.geo.rivers.map((r) => gpath(r.p)) });

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (q) => (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2);
  const lerp = (a, b, q) => a + (b - a) * q;

  // Catmull-Rom örnekleme
  const smooth = (pts, n = 14) => {
    if (pts.length < 3) {
      const out = []; for (let i = 0; i <= n; i++) out.push([lerp(pts[0][0], pts[pts.length - 1][0], i / n), lerp(pts[0][1], pts[pts.length - 1][1], i / n)]); return out;
    }
    const P = [pts[0], ...pts, pts[pts.length - 1]], out = [];
    for (let i = 1; i < P.length - 2; i++) {
      const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  };
  const withLen = (s) => { const L = [0]; for (let i = 1; i < s.length; i++) L.push(L[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1])); return { s, L, tot: L[L.length - 1] || 1 }; };
  const along = (P, q) => {
    const d = q * P.tot; let i = 1; while (i < P.L.length - 1 && P.L[i] < d) i++;
    const a = P.s[i - 1], b = P.s[i] || a, seg = P.L[i] - P.L[i - 1] || 1, f = clamp((d - P.L[i - 1]) / seg);
    return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), dx: b[0] - a[0], dy: b[1] - a[1], i, f };
  };

  // ── Film derleme: sahne başlangıçları, birim durumları ──
  const compile = (film) => {
    const conv = (layer, p) => (layer === "strat" ? XY(p) : p);
    let t = 0, state = {}, prevCam = null;
    const scenes = film.scenes.map((sc) => {
      const layer = sc.type === "strat" ? "strat" : sc.map || "tac";
      const cam = sc.cam.ll ? (() => { const [x, y] = XY(sc.cam.ll); return { x, y, k: sc.cam.k }; })() : { ...sc.cam };
      const before = JSON.parse(JSON.stringify(state));
      const moves = {};
      for (const id in sc.units || {}) {
        const spec = sc.units[id], def = film.units[id];
        if (!def) continue;
        const ul = def.layer === "strat" ? "strat" : layer;
        if (ul !== layer) continue;
        if (spec === null) { moves[id] = null; delete state[id]; continue; }
        const o = Array.isArray(spec) ? { p: [spec[0], spec[1]], s: spec[2] } : spec;
        const prev = before[id] && before[id].layer === layer ? before[id] : null;
        const p = o.p ? conv(ul, o.p) : prev ? [prev.x, prev.y] : [0, 0];
        const start = prev ? [prev.x, prev.y] : o.from ? conv(ul, o.from) : p;
        const via = (o.via || []).map((v) => conv(ul, v));
        const pts = [start, ...via, p];
        const moving = Math.hypot(p[0] - start[0], p[1] - start[1]) > 0.5 || via.length;
        const path = moving ? withLen(smooth(pts, 10)) : null;
        const s0 = prev ? prev.s : o.s != null ? o.s : 1, s1 = o.s != null ? o.s : prev ? prev.s : 1;
        let dir = prev ? prev.dir : 1;
        if (moving) { const dx = p[0] - (via.length ? via[via.length - 1][0] : start[0]); if (Math.abs(dx) > 0.5) dir = dx < 0 ? -1 : 1; }
        moves[id] = { path, start, p, s0, s1, m: o.m || [0.08, 0.78], fresh: !prev, dir0: prev ? prev.dir : dir, dir };
        state[id] = { x: p[0], y: p[1], s: s1, dir, layer };
      }
      const arrows = (sc.arrows || []).map((a) => ({ ...a, P: withLen(smooth(a.p.map((q) => conv(layer, q)), 12)) }));
      const fx = (sc.fx || []).map((f) => ({ ...f, at: f.ll ? XY(f.ll) : f.at }));
      const out = { ...sc, layer, cam, prevCam: prevCam && prevCam.layer === layer ? prevCam : null, start: t, before, moves, arrows, fx };
      prevCam = { ...cam, layer };
      t += sc.dur;
      return out;
    });
    return { film, scenes, total: t };
  };

  // ── Çizim yardımcıları ──
  const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(clamp(v * f, 0, 255))); return "rgb(" + c.join(",") + ")"; };
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const TacMap = React.memo(({ map }) => {
    const LAND = "#d8c89f", WATER = "#7fa0ad";
    const K = { land: LAND, water: WATER, flat: "#e8dcba", marsh: "#b9bf93", void: "#171923", ice: "#dce8ee", fire: "#c95a2e", gold: "#e3cf93", green: "#a9b57e", grove: "#5f7446", light: "#ece3c0", dark: "#3b3545", stone: "#b7bcbd", deep: "#4a3f38", bark: "#6b4a2e" };
    const SK = { water: "#5e7f8c", void: "#2a2d3a", ice: "#9fb7c3", fire: "#8a3418", dark: "#211d27", grove: "#3e4e2c", bark: "#3d2a1a" };
    const els = [];
    els.push(html`<rect key="b" x="-2000" y="-2000" width="5000" height="5000" fill=${K[map.base] || LAND} />`);
    map.f.forEach((f, i) => {
      if (f.t === "area") { const fill = K[f.k] || LAND, st = SK[f.k] || "#8b7547", sw = f.k === "flat" ? 0.6 : 1.4;
        els.push(f.e ? html`<ellipse key=${i} cx=${f.e[0]} cy=${f.e[1]} rx=${f.e[2]} ry=${f.e[3]} fill=${fill} stroke=${st} strokeWidth=${sw} />` : html`<path key=${i} d=${f.d} fill=${fill} stroke=${st} strokeWidth=${sw} />`); }
      else if (f.t === "stars") { const r = rng(i * 31 + 5), dots = []; for (let k = 0; k < (f.n || 120); k++) dots.push(html`<circle key=${k} cx=${(f.b || [0, 0, 1000, 820])[0] + r() * ((f.b || [0, 0, 1000, 820])[2])} cy=${(f.b || [0, 0, 1000, 820])[1] + r() * ((f.b || [0, 0, 1000, 820])[3])} r=${0.6 + r() * 1.4} fill="#f4efe6" opacity=${0.25 + r() * 0.6} />`); els.push(html`<g key=${i}>${dots}</g>`); }
      else if (f.t === "root") els.push(html`<path key=${i} d=${f.d} fill="none" stroke="#6b4a2e" strokeWidth=${f.w || 16} strokeLinecap="round" />`);
      else if (f.t === "serpent") els.push(html`<ellipse key=${i} cx=${f.e[0]} cy=${f.e[1]} rx=${f.e[2]} ry=${f.e[3]} fill="none" stroke="#3f6b46" strokeWidth="7" strokeDasharray="22 6" opacity=".8" />`);
      else if (f.t === "rainbow") els.push(html`<g key=${i} fill="none" strokeLinecap="round" opacity=".9">${["#c8502a", "#e3c46b", "#6f9a5a", "#5d86b0"].map((c, j) => html`<path key=${j} d=${f.d} stroke=${c} strokeWidth="4" transform=${`translate(${(j - 1.5) * 3.4},${(j - 1.5) * 1.5})`} strokeDasharray=${f.broken ? "40 26" : null} />`)}</g>`);
      else if (f.t === "mtn") { const r = rng(i * 911 + 3), m = []; for (let k = 0; k < (f.n || 4); k++) { const x = f.c[0] + (r() - 0.5) * (f.w || 90), y = f.c[1] + (r() - 0.5) * 30, h = 18 + r() * 18; m.push(html`<path key=${k} d=${`M${x - h * 0.8},${y} L${x},${y - h} L${x + h * 0.8},${y} Z`} fill=${f.c2 || "#9c9a94"} stroke="#4f4c47" strokeWidth="1" />`); m.push(html`<path key=${"s" + k} d=${`M${x - h * 0.25},${y - h * 0.68} L${x},${y - h} L${x + h * 0.25},${y - h * 0.68} Z`} fill="#f2f0ea" />`); } els.push(html`<g key=${i}>${m}</g>`); }
      else if (f.t === "hall") els.push(html`<g key=${i} transform=${`translate(${f.c[0]},${f.c[1]}) scale(${f.s || 1})`}><rect x="-16" y="-7" width="32" height="14" fill="#6b4a2e" stroke="#2c1d10" /><path d="M-19,-7 L0,-18 L19,-7 Z" fill=${f.gold ? "#e3c46b" : "#8a5a2b"} stroke="#2c1d10" /><path d="M-13,-12 L-17,-20 M13,-12 L17,-20" stroke="#2c1d10" strokeWidth="1.4" /><rect x="-3" y="0" width="6" height="7" fill="#1a1410" /></g>`);
      else if (f.t === "river") els.push(html`<g key=${i}><path d=${f.d} fill="none" stroke="#5e7f8c" strokeWidth=${f.w + 3} strokeLinecap="round" /><path d=${f.d} fill="none" stroke=${WATER} strokeWidth=${f.w} strokeLinecap="round" /></g>`);
      else if (f.t === "road") els.push(html`<path key=${i} d=${f.d} fill="none" stroke="#8a6a3c" strokeWidth="2.4" strokeDasharray="7 5" opacity=".75" />`);
      else if (f.t === "hill") els.push(html`<g key=${i} fill="none" stroke="#9c8352" strokeWidth="1.2" opacity=".8">${[1, 0.68, 0.38].map((q, j) => html`<ellipse key=${j} cx=${f.c[0]} cy=${f.c[1]} rx=${f.rx * q} ry=${f.ry * q} fill=${j === 0 ? "#cdb98a" : "none"} />`)}</g>`);
      else if (f.t === "forest") { const r = rng(i * 7919 + 13), dots = []; for (let k = 0; k < f.n; k++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * f.r; dots.push(html`<circle key=${k} cx=${f.c[0] + Math.cos(a) * d} cy=${f.c[1] + Math.sin(a) * d * 0.7} r=${5 + r() * 4} fill="#7c8a52" stroke="#5d6a3a" strokeWidth=".8" />`); } els.push(html`<g key=${i} opacity=".85">${dots}</g>`); }
      else if (f.t === "town") { const r = rng(i * 104729 + 7), sq = []; for (let k = 0; k < f.n; k++) sq.push(html`<rect key=${k} x=${f.c[0] + (r() - 0.5) * 34} y=${f.c[1] + (r() - 0.5) * 22} width=${5 + r() * 4} height=${5 + r() * 3} fill="#7a6147" stroke="#4e3d2c" strokeWidth=".6" />`); els.push(html`<g key=${i}>${sq}</g>`); }
      else if (f.t === "church") els.push(html`<g key=${i} transform=${`translate(${f.c[0]},${f.c[1]})`}><rect x="-9" y="-6" width="18" height="12" fill="#efe4c8" stroke="#4e3d2c" /><path d="M-9,-6 L0,-13 L9,-6" fill="#8a2b2b" stroke="#4e3d2c" /><path d="M0,-22 V-13 M-3.5,-18.5 H3.5" stroke="#4e3d2c" strokeWidth="1.6" /></g>`);
      else if (f.t === "fort") els.push(html`<g key=${i} transform=${`translate(${f.c[0]},${f.c[1]}) rotate(${f.rot})`}><rect x=${-f.w / 2} y=${-f.h / 2} width=${f.w} height=${f.h} rx="10" fill="#cbb98e" fillOpacity=".55" stroke="#5c4a33" strokeWidth="4" strokeDasharray="70 14 120 22 90 10" /></g>`);
      else if (f.t === "bridge") els.push(html`<g key=${i} transform=${`translate(${f.c[0]},${f.c[1]}) rotate(${f.rot})`}><rect x="-20" y="-5" width="40" height="10" fill="#9a7a4e" stroke="#4e3d2c" strokeWidth="1.2" /><path d="M-14,-5 V5 M-4,-5 V5 M6,-5 V5 M16,-5 V5" stroke="#4e3d2c" strokeWidth=".8" /></g>`);
    });
    return html`<g>${els}</g>`;
  });

  const StratMap = React.memo(({ labels, k }) => {
    const G = geo();
    return html`<g>
      <rect x="-3000" y="-3000" width="8000" height="8000" fill="#7fa0ad" />
      <g stroke="#93b2bd" strokeWidth=${0.6 / k} opacity=".5">${Array.from({ length: 13 }, (_, i) => html`<path key=${i} d=${gpath([[-60 + i * 10, 28], [-60 + i * 10, 74]])} />`)}</g>
      <g fill="#d8c89f" stroke="#7d6a43" strokeWidth=${1.6 / k} strokeLinejoin="round">${G.land.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
      <g fill="#7fa0ad" stroke="#7d6a43" strokeWidth=${1.2 / k}>${G.water.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
      <g fill="none" stroke="#5e7f8c" strokeWidth=${1.6 / k} strokeLinecap="round">${G.rivers.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
    </g>`;
  });

  const unitGlyph = (def, fac, st, z, key, showLabel) => {
    const c = fac.c, dk = shade(c, 0.55), lt = shade(c, 1.35);
    const lab = showLabel && def.l ? html`<text y=${(def.t === "ship" ? 22 : 24) * z} textAnchor="middle" className="fl-unit" fontSize=${12.5 * Math.min(1.25, z)}>${def.l}</text>` : null;
    let body;
    if (def.t === "ship") {
      body = html`<g transform=${`scale(${1.35 * z * st.dir},${1.35 * z})`}>
        <path d="M-19,1 Q-11,9 0,9 Q11,9 19,1 L15,-1 L-15,-1 Z" fill="#5b3f26" stroke="#2c1d10" strokeWidth=".8" />
        <path d="M-19,1 Q-24,-5 -18,-10 M19,1 Q24,-5 18,-10" fill="none" stroke="#5b3f26" strokeWidth="2" strokeLinecap="round" />
        <path d="M0,-1 V-18" stroke="#2c1d10" strokeWidth="1.2" />
        <path d="M-9,-17 L9,-17 L8,-4 L-8,-4 Z" fill=${c} stroke=${dk} strokeWidth=".8" />
        <path d="M-3,-17 L-3,-4 M3,-17 L3,-4" stroke=${lt} strokeWidth="1.4" opacity=".8" />
        <g fill="#e9dcc0" stroke="#2c1d10" strokeWidth=".5">${[-12, -6, 0, 6, 12].map((x) => html`<circle key=${x} cx=${x} cy="1.6" r="1.9" />`)}</g>
      </g>`;
    } else if (def.t === "fig") {
      const r = 15 * z * (def.big || 1) * (0.3 + 0.7 * clamp(st.s, 0, 2));
      body = html`<g>
        <circle r=${r + 3 * z} fill="#111317" opacity=".35" />
        <circle r=${r} fill=${c} stroke=${dk} strokeWidth=${1.8 * z} />
        <circle r=${r * 0.78} fill="none" stroke=${lt} strokeWidth=${1 * z} opacity=".7" />
        <text y=${r * 0.36} textAnchor="middle" className="fl-glyph" fontSize=${r * 1.05}>${def.g || (def.l || "?")[0]}</text>
      </g>`;
      if (lab) return html`<g key=${key} transform=${`translate(${st.X.toFixed(1)},${st.Y.toFixed(1)})`} opacity=${st.op}>${body}<text y=${r + 15 * Math.min(1.2, z)} textAnchor="middle" className="fl-unit" fontSize=${12.5 * Math.min(1.2, z)}>${def.l}</text></g>`;
    } else if (def.t === "civ") {
      body = html`<g transform=${`scale(${z})`} fill=${c} stroke="#3d3a33" strokeWidth=".8">${[[-8, 2], [0, -3], [8, 2], [-3, 7], [5, 7]].slice(0, 2 + Math.round(st.s * 3)).map(([x, y], i) => html`<circle key=${i} cx=${x} cy=${y} r="4.2" />`)}</g>`;
    } else {
      const w = (24 + 34 * clamp(st.s)) * z, h = 18 * z;
      body = html`<g>
        <path d=${`M${-w / 2},${-h / 2} V${-h / 2 - 15 * z}`} stroke="#2c1d10" strokeWidth=${1.3 * z} />
        <path d=${`M${-w / 2},${-h / 2 - 15 * z} L${-w / 2 + 12 * z},${-h / 2 - 11.5 * z} L${-w / 2},${-h / 2 - 8 * z} Z`} fill=${lt} stroke=${dk} strokeWidth=".7" />
        <rect x=${-w / 2} y=${-h / 2} width=${w} height=${h} rx=${2 * z} fill=${c} stroke=${dk} strokeWidth=${1.6 * z} />
        <rect x=${-w / 2 + 2 * z} y=${-h / 2 + 2 * z} width=${w - 4 * z} height=${4 * z} fill=${lt} opacity=".55" />
        ${def.t === "cav" ? html`<path d=${`M${-w / 2},${h / 2} L${w / 2},${-h / 2}`} stroke="#f4efe6" strokeWidth=${1.6 * z} opacity=".85" />` : html`<g stroke="#f4efe6" strokeWidth=${1.3 * z} opacity=".75">${[-0.28, 0, 0.28].map((q) => html`<path key=${q} d=${`M${q * w},${-h / 2 + 7 * z} V${h / 2 - 3 * z}`} />`)}</g>`}
      </g>`;
    }
    return html`<g key=${key} transform=${`translate(${st.X.toFixed(1)},${st.Y.toFixed(1)})`} opacity=${st.op}>${body}${lab}</g>`;
  };

  const arrowEl = (a, fac, prog, S, key, z) => {
    if (prog <= 0) return null;
    const n = a.P.s.length, d = prog * a.P.tot;
    const pts = []; let i = 0;
    for (; i < n; i++) { if (a.P.L[i] > d) break; pts.push(S(a.P.s[i])); }
    const tip = along(a.P, prog), T = S([tip.x, tip.y]);
    pts.push(T);
    if (pts.length < 2) return null;
    const prev = pts[Math.max(0, pts.length - 3)], ang = Math.atan2(T[1] - prev[1], T[0] - prev[0]);
    const col = a.gold ? "#d8b24a" : fac.c, w = (a.w || 9) * Math.min(1.3, z);
    const hw = w * 1.35, hl = w * 2;
    const head = [[T[0] + Math.cos(ang) * hl * 0.6, T[1] + Math.sin(ang) * hl * 0.6], [T[0] + Math.cos(ang + 2.4) * hw, T[1] + Math.sin(ang + 2.4) * hw], [T[0] + Math.cos(ang - 2.4) * hw, T[1] + Math.sin(ang - 2.4) * hw]];
    const dstr = pts.map((p, j) => (j ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("");
    return html`<g key=${key} opacity=".88">
      <path d=${dstr} fill="none" stroke=${shade(col.startsWith("#") ? col : "#888888", 0.5)} strokeWidth=${w + 3} strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
      <path d=${dstr} fill="none" stroke=${col} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round" />
      <polygon points=${head.map((p) => p.join(",")).join(" ")} fill=${col} stroke=${shade(col, 0.5)} strokeWidth="1" />
    </g>`;
  };

  const fxEl = (f, age, now, S, key, z) => {
    if (age < 0) return null;
    const [X, Y] = S(f.at);
    if (f.t === "clash") {
      const pulse = (now * 2.2) % 1, fade = age > 3.2 ? Math.max(0.35, 1 - (age - 3.2) / 2) : 1;
      return html`<g key=${key} transform=${`translate(${X},${Y})`} opacity=${fade}>
        <circle r=${10 + pulse * 26} fill="none" stroke="#f4d27a" strokeWidth="2.5" opacity=${1 - pulse} />
        <circle r="13" fill="#1a1410" fillOpacity=".75" stroke="#f4d27a" strokeWidth="1.5" />
        <path d="M-7,-7 L7,7 M7,-7 L-7,7" stroke="#f4efe6" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-9,-3 L-3,-9 M9,-3 L3,-9" stroke="#f4d27a" strokeWidth="1.8" strokeLinecap="round" />
      </g>`;
    }
    if (f.t === "fire") {
      const fl = (o) => 0.7 + 0.3 * Math.sin(now * 9 + o);
      const sc = clamp(age / 0.8) * Math.min(1.4, 0.8 + z * 0.3);
      return html`<g key=${key} transform=${`translate(${X},${Y}) scale(${sc})`}>
        <circle cx="0" cy="-6" r=${14 * fl(1)} fill="#e0552a" opacity=".45" />
        <path d=${`M-7,4 Q-9,-8 0,${-18 * fl(2)} Q9,-8 7,4 Z`} fill="#e8752e" />
        <path d=${`M-4,4 Q-5,-4 0,${-11 * fl(3)} Q5,-4 4,4 Z`} fill="#f6c454" />
        <circle cx=${4 * Math.sin(now * 1.7)} cy=${-24 - ((now * 14) % 18)} r="4" fill="#5b5148" opacity=".35" />
      </g>`;
    }
    if (f.t === "death") {
      const sc = clamp(age / 0.4);
      return html`<g key=${key} transform=${`translate(${X},${Y})`} opacity=${sc}>
        <circle r=${12 * (0.6 + 0.4 * sc)} fill="#1a1410" stroke="#c9504f" strokeWidth="2" />
        <path d="M0,-7 V7 M-5,-2.5 H5" stroke="#f4efe6" strokeWidth="2.2" strokeLinecap="round" />
        ${f.text ? html`<g transform="translate(0,-24)"><rect x=${-f.text.length * 3.9 - 8} y="-13" width=${f.text.length * 7.8 + 16} height="20" rx="4" fill="#1a1410" fillOpacity=".86" stroke="#c9504f" /><text y="2" textAnchor="middle" className="fl-callout">${f.text}</text></g>` : null}
      </g>`;
    }
    if (f.t === "label" || f.t === "gold") {
      const sc = clamp(age / 0.5) * (f.dur ? clamp(1 - (age - f.dur) / 0.6) : 1), gold = f.t === "gold";
      return html`<g key=${key} transform=${`translate(${X},${Y - 6 * (1 - sc)})`} opacity=${sc}>
        <rect x=${-f.text.length * 4.3 - 12} y="-15" width=${f.text.length * 8.6 + 24} height="25" rx="5" fill=${gold ? "#3a2c0e" : "#1a1410"} fillOpacity=".88" stroke=${gold ? "#e3c46b" : "#c59b27"} />
        ${gold ? html`<circle cx=${-f.text.length * 4.3 - 2} cy="-2.5" r="5" fill="#e3c46b" stroke="#7a5d14" />` : null}
        <text x=${gold ? 6 : 0} y="2.5" textAnchor="middle" className="fl-callout" fontSize="14">${f.text}</text>
      </g>`;
    }
    if (f.t === "glow") {
      const sc = clamp(age / 0.8), pl = 0.85 + 0.15 * Math.sin(now * 3 + X);
      const out = f.dur ? clamp(1 - (age - f.dur) / 0.8) : 1;
      return html`<g key=${key} opacity=${sc * out} style=${{ mixBlendMode: "screen" }}>
        <circle cx=${X} cy=${Y} r=${(f.r || 40) * pl * Math.min(2, z)} fill=${f.c || "#f6d77a"} opacity=".18" />
        <circle cx=${X} cy=${Y} r=${(f.r || 40) * 0.55 * pl * Math.min(2, z)} fill=${f.c || "#f6d77a"} opacity=".3" />
        <circle cx=${X} cy=${Y} r=${(f.r || 40) * 0.22 * Math.min(2, z)} fill="#fff6d8" opacity=".55" />
      </g>`;
    }
    if (f.t === "wave") {
      const R = (f.r || 120) * Math.min(2, z);
      return html`<g key=${key} fill="none" stroke=${f.c || "#7fa0ad"}>${[0, 0.33, 0.66].map((o) => { const q = (age * 0.6 + o) % 1; return html`<circle key=${o} cx=${X} cy=${Y} r=${R * q} strokeWidth=${4 * (1 - q) + 0.5} opacity=${(1 - q) * clamp(age / 0.4)} />`; })}</g>`;
    }
    if (f.t === "ring") {
      const sc = clamp(age / 0.8);
      const out = f.dur ? clamp(1 - (age - f.dur) / 0.6) : 1;
      return html`<circle key=${key} cx=${X} cy=${Y} r=${(f.r || 60) * Math.min(2.2, z) * (0.7 + 0.3 * sc)} fill="none" stroke=${f.c || "#a8382b"} strokeWidth="4" strokeDasharray="10 7" opacity=${0.85 * sc * out} />`;
    }
    return null;
  };

  // ── Kare hesabı ──
  const frame = (C, t) => {
    const { film, scenes } = C;
    let i = scenes.findIndex((s) => t < s.start + s.dur); if (i < 0) i = scenes.length - 1;
    const sc = scenes[i], u = clamp((t - sc.start) / sc.dur);
    const qc = ease(clamp(u / 0.34));
    const cam = sc.prevCam ? { x: lerp(sc.prevCam.x, sc.cam.x, qc), y: lerp(sc.prevCam.y, sc.cam.y, qc), k: Math.exp(lerp(Math.log(sc.prevCam.k), Math.log(sc.cam.k), qc)) } : sc.cam;
    const units = [];
    const ids = new Set([...Object.keys(sc.before), ...Object.keys(sc.moves)]);
    ids.forEach((id) => {
      const def = film.units[id]; if (!def) return;
      const mv = sc.moves[id], b0 = sc.before[id], b = b0 && b0.layer === sc.layer ? b0 : null;
      if (mv === undefined) { if (b) units.push({ id, def, x: b.x, y: b.y, s: b.s, dir: b.dir, op: 1 }); return; }
      if (mv === null) { if (b) units.push({ id, def, x: b.x, y: b.y, s: b.s, dir: b.dir, op: 1 - clamp(u / 0.4) }); return; }
      const q = ease(clamp((u - mv.m[0]) / (mv.m[1] - mv.m[0])));
      let x = mv.p[0], y = mv.p[1], dir = mv.dir;
      if (mv.path) { const a = along(mv.path, q); x = a.x; y = a.y; if (Math.abs(a.dx) > 0.01 && q > 0 && q < 1) dir = a.dx < 0 ? -1 : 1; else dir = q <= 0 ? mv.dir0 : mv.dir; }
      const op = mv.fresh ? clamp((u - mv.m[0] + 0.1) / 0.14) : 1;
      units.push({ id, def, x, y, s: lerp(mv.s0, mv.s1, q), dir, op });
    });
    return { i, sc, u, cam, units };
  };

  const fmt = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const tintOf = (sc) => sc && sc.tint ? sc.tint : null;
  const Weather = ({ kind, now, op }) => {
    if (!kind || op <= 0) return null;
    const N = kind === "snow" ? 90 : 60, out = [];
    for (let i = 0; i < N; i++) {
      const a = hash(i), b = hash(i + 99), c = hash(i + 7);
      if (kind === "snow") { const y = ((b * SH + now * (22 + c * 30)) % (SH + 20)) - 10, x = (a * SW + Math.sin(now * 0.8 + i) * 14) % SW; out.push(html`<circle key=${i} cx=${x} cy=${y} r=${1.2 + c * 2.2} fill="#fff" opacity=${0.5 + c * 0.4} />`); }
      else { const y = SH - (((b * SH + now * (25 + c * 40)) % (SH + 20)) - 10), x = (a * SW + Math.sin(now * 1.3 + i) * 18) % SW; out.push(html`<circle key=${i} cx=${x} cy=${y} r=${1 + c * 2} fill=${kind === "ash" ? "#8a8580" : "#f29a45"} opacity=${0.45 + c * 0.45} />`); }
    }
    return html`<g opacity=${op} pointerEvents="none">${out}</g>`;
  };

  const Player = ({ C, onEnd, end, aside, resetKey }) => {
    const [t, setT] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [started, setStarted] = useState(false);
    const box = useRef(null);
    const tRef = useRef(0); tRef.current = t;
    const [clk, setClk] = useState(0);
    const AU = SC.Audio, NR = AU && AU.Narr;
    const [ap, setAp] = useState(() => (AU ? { ...AU.prefs } : {}));
    const narr = useRef({ i: -1, done: false }), aScene = useRef(-1);
    const sceneAt = (tt) => { let i = C.scenes.findIndex((s) => tt < s.start + s.dur); return i < 0 ? C.scenes.length - 1 : i; };
    const [noVoice, setNoVoice] = useState(false);
    useEffect(() => { setT(0); setPlaying(false); setStarted(false); narr.current = { i: -1, done: false }; aScene.current = -1; AU && AU.stop(); }, [C, resetKey]);
    useEffect(() => () => AU && AU.stop(), []);
    useEffect(() => {
      if (!playing) return;
      let last = performance.now(), raf;
      const loop = (now) => {
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        const cur = tRef.current;
        let nt = cur + dt * speed;
        const i = sceneAt(cur), sc = C.scenes[i];
        if (AU) {
          if (ap.voice && NR.available()) {
            if (narr.current.i !== i) {
              narr.current = { i, done: false };
              const pre = i === 0 ? C.film.title + ". " + (C.film.sub ? C.film.sub.replace(/·/g, ",") + ". " : "") : "";
              NR.play(C.film.id, i, pre + sc.text, speed, () => { if (narr.current.i === i) narr.current.done = true; });
            }
            const endT = sc.start + sc.dur - 0.4;
            if (!narr.current.done && nt > endT && cur <= endT + 0.001) nt = Math.max(cur, endT);
          }
          if (aScene.current !== i) { aScene.current = i; AU.scene(C, i); }
          AU.events(C, cur, nt);
        }
        setClk((c) => c + dt * speed);
        if (nt >= C.total) { setT(C.total); setPlaying(false); AU && AU.finale(); onEnd && onEnd(); return; }
        setT(nt); raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(raf);
    }, [playing, speed, C, ap.voice]);
    const play = () => {
      if (t >= C.total - 0.05) { setT(0); narr.current = { i: -1, done: false }; aScene.current = -1; }
      if (AU) { AU.start(); AU.resume(); NR.resume(); if (ap.voice && NR.supported() && !NR.available()) setNoVoice(true); }
      setStarted(true); setPlaying(true);
    };
    const pause = () => { setPlaying(false); if (AU) { AU.pause(); if (!narr.current.done && !NR.pause()) narr.current = { i: -1, done: false }; } };
    useEffect(() => { NR && NR.setRate(speed); }, [speed]);
    const toggle = () => (playing ? pause() : play());
    const seek = (v) => {
      setStarted(true); const nv = clamp(v, 0, C.total);
      if (NR && (sceneAt(nv) !== narr.current.i || !narr.current.done)) { NR.cancel(); narr.current = { i: -1, done: false }; }
      setT(nv);
    };
    const setPref = (k, v) => { AU.set(k, v); setAp({ ...AU.prefs }); if (k === "voice" && !v) narr.current = { i: sceneAt(tRef.current), done: true }; if (k === "voice" && v) { narr.current = { i: -1, done: false }; if (NR.supported() && !NR.available()) setNoVoice(true); } };
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" && e.target.type !== "range") return;
      if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
      if (e.key === "ArrowRight") { e.preventDefault(); seek(t + 5); }
      if (e.key === "ArrowLeft") { e.preventDefault(); seek(t - 5); }
    };
    const fullscreen = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await box.current.requestFullscreen(); } catch (_) {} };

    const ST = C.kind === "stage";
    const F = ST ? SC.Stage.frame(C, t) : frame(C, t), sc = F.sc, cam = F.cam, now = clk || t;
    const S = (p) => [CX + (p[0] - cam.x) * cam.k, CY + (p[1] - cam.y) * cam.k];
    const z = sc.layer === "strat" ? 1 : clamp(0.62 + 0.3 * cam.k, 0.8, 1.55);
    const prevSc = F.i > 0 ? C.scenes[F.i - 1] : null;
    const cross = prevSc && prevSc.layer !== sc.layer && F.u < 0.2 ? 1 - F.u / 0.2 : 0;
    const mapOf = (layer) => (C.film.maps && C.film.maps[layer]) || (SC.mythMaps && SC.mythMaps[layer]) || C.film.map;
    const labelsFor = (layer, cm) => {
      const Sx = (p) => [CX + (p[0] - cm.x) * cm.k, CY + (p[1] - cm.y) * cm.k];
      if (layer === "strat") return html`<g pointerEvents="none">${C.film.stratLabels.map((l, i) => { const [x, y] = Sx(XY(l.ll)); return html`<g key=${i}>${l.sea ? null : html`<circle cx=${x} cy=${y + 6} r="2.8" fill="#3b2f20" />`}<text x=${x + (l.dx || 0)} y=${y + (l.dy || 0)} textAnchor="middle" className=${l.sea ? "fl-sea" : "fl-place"} fontSize=${l.sea ? 18 : 13.5}>${l.t}</text></g>`; })}</g>`;
      const g = clamp(Math.sqrt(cm.k), 0.85, 1.3);
      return html`<g pointerEvents="none">${mapOf(layer).f.filter((f) => f.t === "label").map((f, i) => { const [x, y] = Sx(f.c); return html`<text key=${i} x=${x} y=${y} textAnchor="middle" className=${"fl-" + f.k} fontSize=${f.s * g}>${f.txt}</text>`; })}</g>`;
    };
    const mapFor = (layer, cm) => html`<g transform=${`translate(${CX} ${CY}) scale(${cm.k}) translate(${-cm.x} ${-cm.y})`}>
      ${layer === "strat" ? html`<${StratMap} k=${cm.k} />` : html`<${TacMap} map=${mapOf(layer)} />`}
    </g>
    ${labelsFor(layer, cm)}`;
    const fac = (f) => C.film.factions[f] || { c: "#888888" };
    const capOp = clamp(F.u / 0.08);
    const intro = started ? clamp(1 - (t - 0.2) / 2.6) * (t < 3 ? 1 : 0) : 1;
    const ended = t >= C.total - 0.01 && started;
    // ton ve hava geçişi
    const qT = clamp(F.u / 0.3), tc = tintOf(sc), tp = tintOf(prevSc);
    const tints = [];
    if (tp && qT < 1) tints.push(html`<rect key="tp" width=${SW} height=${SH} fill=${tp.c} opacity=${tp.a * (1 - qT)} pointerEvents="none" />`);
    if (tc) tints.push(html`<rect key="tc" width=${SW} height=${SH} fill=${tc.c} opacity=${tc.a * (tp && tp.c === tc.c ? 1 : qT)} pointerEvents="none" />`);
    const wNow = sc.weather, wPrev = prevSc && prevSc.weather;
    const showLab = C.film.labels || sc.layer === "strat" || z >= 1.05;

    return html`<div>
      <div ref=${box} tabIndex="0" onKeyDown=${onKey} className="film rounded-lg overflow-hidden bg-black outline-none focus-visible:ring-2 ring-gold">
        <div className="relative">
          <svg viewBox=${`0 0 ${SW} ${SH}`} className="block w-full h-auto select-none" role="img" aria-label=${C.film.title + (ST ? " animasyonu" : " animasyonlu harita")} onClick=${toggle}>
            <defs>
              <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity=".55" /></radialGradient>
              <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#000" opacity=".08" /><circle cx="4" cy="3.5" r=".5" fill="#fff" opacity=".06" /></pattern>
              <clipPath id="stage"><rect width=${SW} height=${SH} /></clipPath>
            </defs>
            <g clipPath="url(#stage)">
              ${ST ? SC.Stage.draw(C, t, now) : mapFor(sc.layer, cam)}
              ${!ST && cross > 0 ? html`<g opacity=${cross}>${mapFor(prevSc.layer, prevSc.cam)}</g>` : null}
              <rect width=${SW} height=${SH} fill="url(#grain)" />
              ${tints}
              ${ST ? null : html`<g opacity=${1 - cross}>
                ${sc.arrows.map((a, k) => arrowEl(a, fac(a.f), clamp((F.u - a.t0) / Math.max(0.01, a.t1 - a.t0)), S, "a" + k, z))}
                ${F.units.map((uu) => { const [X, Y] = S([uu.x, uu.y]); return unitGlyph(uu.def, fac(uu.def.f), { X, Y, s: uu.s, dir: uu.dir, op: uu.op }, z, uu.id, showLab); })}
                ${sc.fx.map((f, k) => fxEl(f, (F.u - f.t0) * sc.dur, now, S, "f" + k, z))}
              </g>`}
              <${Weather} kind=${wNow || wPrev} now=${now} op=${wNow ? (wPrev === wNow ? 1 : qT) : wPrev ? 1 - qT : 0} />
              <rect width=${SW} height=${SH} fill="url(#vig)" pointerEvents="none" />
              ${ST ? (() => { const el = F.u * sc.dur, d = F.i > 0 && el < 0.45 ? 1 - el / 0.45 : F.i < C.scenes.length - 1 && el > sc.dur - 0.3 ? (el - (sc.dur - 0.3)) / 0.3 : 0; return d > 0 ? html`<rect width=${SW} height=${SH} fill="#000" opacity=${d} pointerEvents="none" />` : null; })() : null}
              <g transform="translate(18,24)" opacity=".95">
                ${Object.entries(C.film.factions).filter(([, f]) => f.leg !== false).map(([k, f], j) => html`<g key=${k} transform=${`translate(0,${j * 22})`}><rect width="16" height="12" y="-10" rx="2" fill=${f.c} stroke=${shade(f.c, 0.55)} /><text x="24" className="fl-legend">${f.n}</text></g>`)}
              </g>
              <text x=${SW - 18} y="30" textAnchor="end" className="fl-date">${sc.date || ""}</text>
            </g>
            ${intro > 0.01 ? html`<g opacity=${intro} pointerEvents="none">
              <rect width=${SW} height=${SH} fill="#0d0f12" opacity=".72" />
              <text x=${CX} y=${CY - 30} textAnchor="middle" className="fl-title" fontSize=${C.film.title.length > 26 ? 36 : 46}>${C.film.title}</text>
              <text x=${CX} y=${CY + 14} textAnchor="middle" className="fl-sub">${C.film.sub || C.film.year}</text>
              <text x=${CX} y=${CY + 44} textAnchor="middle" className="fl-note">${C.film.note || "Kaynaklara dayalı animasyonlu canlandırma"}</text>
            </g>` : null}
          </svg>
          ${!started ? html`<button onClick=${play} className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gold/90 text-obsidian grid place-items-center shadow-2xl hover:scale-105 transition" aria-label="Oynat"><${Icon} n="Play" s=${36} /></button>` : null}
          ${started && !ended ? html`<div className=${"filmcap hidden md:block" + (ST ? " filmcap-top" : "")} style=${{ opacity: capOp }}>
            ${sc.date ? html`<div className="text-gold text-[13px]">${sc.date}</div>` : null}
            <div className="font-display text-[22px] text-parch leading-tight">${sc.title}</div>
            <p className="text-parch/90 text-[15px] leading-snug mt-1">${sc.text}</p>
          </div>` : null}
          ${ended ? html`<div className="absolute inset-0 bg-black/75 grid place-items-center p-4">
            <div className="text-center max-w-xl">
              <div className="text-gold text-[13px]">${end.kicker}</div>
              <div className="font-display text-3xl text-parch mt-1">${end.title}</div>
              <div className="flex justify-center gap-2 mt-4">
                <button className="btn-gold" onClick=${() => { setT(0); setStarted(true); setPlaying(true); }}><${Icon} n="RotateCcw" s=${16} /> Yeniden izle</button>
                ${end.onNext ? html`<button className="btn-ghost" onClick=${end.onNext}>${end.nextLabel} <${Icon} n="ChevronRight" s=${16} /></button>` : null}
              </div>
            </div>
          </div>` : null}
        </div>
        <div className="bg-[#0d0f12] px-3 pt-2 pb-3">
          <div className="relative h-6 flex items-center">
            <input type="range" min="0" max=${C.total} step="0.05" value=${t} onInput=${(e) => seek(+e.target.value)} className="filmrange w-full" aria-label="Zaman çizelgesi" />
            ${C.scenes.slice(1).map((s, k) => html`<span key=${k} className="absolute top-1/2 -translate-y-1/2 w-[3px] h-3 bg-parch/40 pointer-events-none rounded" style=${{ left: (s.start / C.total) * 100 + "%" }}></span>`)}
          </div>
          <div className="flex items-center gap-2 text-parch/80 text-[14px]">
            <button className="iconbtn !w-10 !h-10" onClick=${toggle} aria-label=${playing ? "Duraklat" : "Oynat"}><${Icon} n=${playing ? "Pause" : "Play"} s=${20} /></button>
            <button className="iconbtn !w-10 !h-10" onClick=${() => seek(F.i > 0 && F.u < 0.15 ? C.scenes[F.i - 1].start : sc.start)} aria-label="Önceki sahne"><${Icon} n="SkipBack" s=${18} /></button>
            <button className="iconbtn !w-10 !h-10" onClick=${() => seek(F.i < C.scenes.length - 1 ? C.scenes[F.i + 1].start : C.total)} aria-label="Sonraki sahne"><${Icon} n="SkipForward" s=${18} /></button>
            <span className="tabular-nums">${fmt(t)} / ${fmt(C.total)}</span>
            <span className="truncate text-parch/60 hidden sm:inline">· ${F.i + 1}/${C.scenes.length} ${sc.title}</span>
            <span className="ml-auto flex gap-1">${[0.5, 1, 1.5, 2].map((v) => html`<button key=${v} onClick=${() => setSpeed(v)} className=${"px-2 py-1 rounded text-[13px] " + (speed === v ? "bg-gold text-obsidian" : "hover:bg-white/10")}>${v}×</button>`)}</span>
            ${AU ? html`<span className="flex items-center gap-0.5 border-l border-white/10 pl-2">
              <button className=${"iconbtn !w-9 !h-9 " + (ap.music ? "text-gold" : "opacity-50")} onClick=${() => setPref("music", !ap.music)} aria-pressed=${ap.music} title=${ap.music ? "Müziği kapat" : "Müziği aç"} aria-label="Müzik"><${Icon} n="Music" s=${17} /></button>
              <button className=${"iconbtn !w-9 !h-9 " + (ap.sfx ? "text-gold" : "opacity-50")} onClick=${() => setPref("sfx", !ap.sfx)} aria-pressed=${ap.sfx} title=${ap.sfx ? "Ses efektlerini kapat" : "Ses efektlerini aç"} aria-label="Ses efektleri"><${Icon} n=${ap.sfx ? "Volume2" : "VolumeX"} s=${17} /></button>
              <button className=${"iconbtn !w-9 !h-9 " + (ap.voice && !noVoice ? "text-gold" : "opacity-50")} onClick=${() => setPref("voice", !ap.voice)} aria-pressed=${ap.voice} title=${noVoice ? "Tarayıcınızda Türkçe konuşma sesi bulunamadı" : ap.voice ? "Seslendirmeyi kapat" : "Seslendirmeyi aç"} aria-label="Seslendirme"><${Icon} n=${ap.voice ? "Mic" : "MicOff"} s=${17} /></button>
              <input type="range" min="0" max="1" step="0.05" value=${ap.vol} onInput=${(e) => setPref("vol", +e.target.value)} className="filmrange w-16 hidden sm:block" aria-label="Ses düzeyi" />
            </span>` : null}
            <button className="iconbtn !w-10 !h-10" onClick=${fullscreen} aria-label="Tam ekran"><${Icon} n="Maximize" s=${18} /></button>
          </div>
        </div>
      </div>
      <div className="md:hidden parch p-4 mt-3">
        ${sc.date ? html`<div className="text-blood text-[13px]">${sc.date}</div>` : null}
        <div className="font-display text-xl text-ink">${sc.title}</div>
        <p className="text-ink/90 mt-1">${sc.text}</p>
      </div>
      ${aside !== undefined ? html`<div className=${aside ? "grid lg:grid-cols-[minmax(0,1fr)_380px] gap-5 mt-5" : "mt-4"}>
        <div className="iron rounded-lg p-4">
          <h4 className="font-display text-lg text-gold mb-2">Sahneler ve anlatım</h4>
          <ol className="space-y-1">${C.scenes.map((s, k) => html`<li key=${k}><button onClick=${() => seek(s.start + 0.01)} className=${"w-full text-left rounded px-2 py-1.5 flex gap-3 " + (k === F.i ? "bg-gold/15 text-parch" : "text-parch/75 hover:bg-white/5")}>
            <span className="tabular-nums text-parch/50 w-10 shrink-0">${fmt(s.start)}</span>
            <span><span className="block">${s.title}${s.date ? html`<span className="text-parch/50"> · ${s.date}</span>` : null}</span>
            ${k === F.i ? html`<span className="block text-[14px] text-parch/70 mt-0.5">${s.text}</span>` : null}</span>
          </button></li>`)}</ol>
        </div>
        ${aside || null}
      </div>` : null}
    </div>`;
  };

  M.Film = ({ focusId }) => {
    const { mark } = SC.UI.useProg();
    const [fid, setFid] = useState(focusId && SC.films.some((f) => f.id === focusId) ? focusId : "stamford1066");
    const C = useMemo(() => compile(SC.films.find((f) => f.id === fid)), [fid]);
    useEffect(() => { if (focusId && SC.films.some((f) => f.id === focusId)) setFid(focusId); }, [focusId]);
    const battle = SC.battles.find((b) => b.id === C.film.battle);
    if (battle && !C.film.sub) C.film.sub = battle.date + " · " + battle.place;
    const libLink = { stamford1066: { t: "lib", id: "heimskringla", sec: "hardrada2-94" }, hafrsfjord872: { t: "lib", id: "heimskringla", sec: "harald-19" } }[C.film.id];
    const next = () => { const i = SC.films.findIndex((f) => f.id === fid); setFid(SC.films[(i + 1) % SC.films.length].id); };
    const aside = battle ? html`<aside className="parch p-5 self-start">
      <div className="text-[12px] text-blood font-semibold">Tarihsel değerlendirme</div>
      <div className="font-display text-2xl text-ink">${battle.hist.outcome}</div>
      <p className="text-ink/90 mt-2 leading-relaxed text-[15px]">${battle.hist.text}</p>
      <h5 className="h4">Belirleyici etkenler</h5>
      <div className="flex flex-wrap gap-1.5">${battle.hist.factors.map((f) => html`<span key=${f} className="chip">${f}</span>`)}</div>
      <div className="flex flex-wrap gap-2 mt-4">
        ${battle.leaders.map((id) => html`<${CharLink} key=${id} id=${id} />`)}
        <${XLink} l=${{ t: "map", id: battle.map }} />
        ${libLink ? html`<${XLink} l=${libLink} />` : null}
      </div>
      <p className="text-[12px] text-ink/55 mt-3">Birlik sayıları ve konumları kaynaklara dayalı bir canlandırmadır; Viking Çağı savaşlarının ayrıntılı düzeni çoğu zaman bilinmez.</p>
    </aside>` : null;
    return html`<div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3 snap-x">
        ${SC.films.map((f) => html`<button key=${f.id} onClick=${() => setFid(f.id)} className=${"scen snap-start " + (f.id === fid ? "scen-on" : "")}>
          <span className="font-display text-2xl">${f.year}</span><span className="text-[14px] leading-tight">${f.title}</span>
        </button>`)}
      </div>
      <${Player} C=${C} onEnd=${() => mark("sims", C.film.id)} aside=${aside}
        end=${{ kicker: "Tarihte sonuç", title: battle ? battle.hist.outcome : "", onNext: next, nextLabel: "Sonraki savaş" }} />
    </div>`;
  };

  // Edda olayları için oynatıcı (Kronoloji içinde)
  const MCACHE = {};
  M.MythFilm = ({ id, onNext }) => {
    const film = (SC.mythFilms || []).find((f) => f.id === id);
    if (!film) return null;
    const C = MCACHE[id] || (MCACHE[id] = film.cast ? SC.Stage.compile(film) : compile(film));
    const ev = SC.events.find((e) => e.id === id);
    const i = SC.events.findIndex((e) => e.id === id), nx = SC.events[i + 1];
    return html`<${Player} C=${C} aside=${null}
      end=${{ kicker: ev ? ev.phase + " · " + ev.src : "", title: film.title, onNext: nx ? () => onNext(nx.id) : null, nextLabel: nx ? "Sonraki olay: " + nx.title : "" }} />`;
  };
}
