// Skaldic Codex — ortak arayüz araçları (React + htm)
{
  const { useState, useRef, useEffect, useContext, createContext, createElement } = React;
  const html = htm.bind(createElement);
  const UI = (SC.UI = {});
  UI.html = html;

  // ── Lucide ikonları (UMD: ['svg', attrs, children]) ──
  UI.Icon = ({ n, s = 18, c = "" }) => {
    const node = window.lucide && lucide.icons && lucide.icons[n];
    if (!node) return null;
    const kids = Array.isArray(node[0]) ? node : node[2] || [];
    const camel = (a) => {
      const o = {};
      for (const k in a) o[k.replace(/-([a-z])/g, (_, x) => x.toUpperCase())] = a[k];
      return o;
    };
    return createElement(
      "svg",
      { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", className: "inline-block shrink-0 " + c, "aria-hidden": true },
      kids.map((k, i) => createElement(k[0], { key: i, ...camel(k[1]) }))
    );
  };

  // ── Bağlamlar: gezinme ve ilerleme ──
  UI.Nav = createContext({ go: () => {} });
  UI.Prog = createContext({ p: {}, mark: () => {} });
  UI.useNav = () => useContext(UI.Nav);
  UI.useProg = () => useContext(UI.Prog);

  UI.charById = (id) => SC.characters.find((c) => c.id === id);

  // Çapraz referans etiketi
  UI.linkLabel = (l) => {
    switch (l.t) {
      case "tree": return { i: "GitBranch", t: l.id === "cosmo" ? "Kozmolojik soyağacı" : "Kraliyet soyağacı" };
      case "event": { const e = SC.events.find((x) => x.id === l.id); return { i: "ScrollText", t: e ? e.title : l.id }; }
      case "battle": { const b = SC.battles.find((x) => x.id === l.id); return { i: "Swords", t: b ? b.title + " (" + b.year + ")" : l.id }; }
      case "map": { const m = SC.geo.markers.find((x) => x.id === l.id); return { i: "MapPin", t: m ? m.on + " — haritada" : l.id }; }
      case "stone": { const s = SC.stones.find((x) => x.id === l.id); return { i: "Gem", t: s ? s.name : l.id }; }
      case "text": { const x = SC.texts.find((y) => y.id === l.id); return { i: "BookOpen", t: x ? x.title : l.id }; }
      case "realm": { const r = SC.realms.find((x) => x.id === l.id); return { i: "TreePine", t: r ? r.on + " (Yggdrasil)" : l.id }; }
      case "rune": return { i: "Type", t: "ᛏ Týr rünü — Futhark tablosu" };
      case "char": { const c = UI.charById(l.id); return { i: "User", t: c ? c.name : l.id }; }
      case "lib": { const w = SC.library && SC.library.find((x) => x.id === l.id); const s = w && l.sec && w.sections.find((x) => x.id === l.sec); return { i: "Library", t: (s ? s.title : w ? w.title : l.id) + " — kütüphanede" }; }
      default: return { i: "Link", t: l.id };
    }
  };

  UI.XLink = ({ l }) => {
    const { go } = UI.useNav();
    const lab = UI.linkLabel(l);
    return html`<button onClick=${() => go(l)} className="xlink">
      <${UI.Icon} n=${lab.i} s=${15} /><span>${lab.t}</span><${UI.Icon} n="ArrowUpRight" s=${13} c="opacity-60" />
    </button>`;
  };

  UI.CharLink = ({ id, children }) => {
    const { go } = UI.useNav();
    const c = UI.charById(id);
    if (!c) return children || null;
    return html`<button className="charlink" onClick=${() => go({ t: "char", id })}>${children || c.name}</button>`;
  };

  // Alt sekme çubuğu
  UI.Tabs = ({ tabs, v, set }) => html`
    <div className="flex flex-wrap gap-1 border-b border-gold/25 mb-5" role="tablist">
      ${tabs.map((t) => html`<button key=${t.id} role="tab" aria-selected=${v === t.id}
        onClick=${() => set(t.id)}
        className=${"subtab " + (v === t.id ? "subtab-on" : "")}>
        ${t.i && html`<${UI.Icon} n=${t.i} s=${16} />`}<span>${t.l}</span>
      </button>`)}
    </div>`;

  UI.Section = ({ title, on, sub, children }) => html`
    <header className="mb-6">
      <h2 className="font-display text-3xl sm:text-4xl text-gold leading-tight">${title}</h2>
      ${on && html`<div className="font-serif italic text-lg text-parch/70">${on}</div>`}
      ${sub && html`<p className="text-parch/75 max-w-3xl mt-2">${sub}</p>`}
      ${children}
    </header>`;

  // ── Yakınlaştır / kaydır SVG kabı ──
  UI.PanZoom = ({ w, h, children, minK = 0.6, maxK = 6, className = "", initial, bg }) => {
    const ref = useRef(null);
    const [t, setT] = useState(initial || { k: 1, x: 0, y: 0 });
    const drag = useRef(null);
    UI._moved = false;
    const toSvg = (dx) => { const r = ref.current.getBoundingClientRect(); return (dx * w) / r.width; };
    const zoomAt = (f, cx, cy) => setT((o) => {
      const k = Math.min(maxK, Math.max(minK, o.k * f));
      const r = k / o.k;
      return { k, x: cx - (cx - o.x) * r, y: cy - (cy - o.y) * r };
    });
    useEffect(() => {
      const el = ref.current;
      const onWheel = (e) => {
        e.preventDefault();
        const r = el.getBoundingClientRect();
        const s = w / r.width;
        zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, (e.clientX - r.left) * s, (e.clientY - r.top) * s);
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    }, [w, h]);
    const down = (e) => { if (e.button !== 0) return; drag.current = { x: e.clientX, y: e.clientY, ox: t.x, oy: t.y, m: false }; };
    const move = (e) => {
      const d = drag.current; if (!d) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.m && Math.hypot(dx, dy) > 5) { d.m = true; try { ref.current.setPointerCapture(e.pointerId); } catch (_) {} }
      if (d.m) setT((o) => ({ ...o, x: d.ox + toSvg(dx), y: d.oy + toSvg(dy) }));
    };
    const up = (e) => { const d = drag.current; drag.current = null; if (d && d.m) { UI._suppress = Date.now(); } };
    const btn = (i, f, lab) => html`<button className="pzbtn" aria-label=${lab} onClick=${f}><${UI.Icon} n=${i} s=${16} /></button>`;
    return html`<div className=${"relative pz " + className}>
      <svg ref=${ref} viewBox=${"0 0 " + w + " " + h} className="w-full h-auto block select-none touch-none cursor-grab active:cursor-grabbing"
        onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerLeave=${up} role="img">
        ${bg}
        <g transform=${"translate(" + t.x + " " + t.y + ") scale(" + t.k + ")"}>${children}</g>
      </svg>
      <div className="absolute right-2 top-2 flex flex-col gap-1">
        ${btn("Plus", () => zoomAt(1.3, w / 2, h / 2), "Yakınlaştır")}
        ${btn("Minus", () => zoomAt(1 / 1.3, w / 2, h / 2), "Uzaklaştır")}
        ${btn("Maximize2", () => setT(initial || { k: 1, x: 0, y: 0 }), "Sıfırla")}
      </div>
      <div className="absolute left-2 bottom-2 text-[12px] text-parch/55 pointer-events-none">Tekerlek / butonlarla yakınlaştır · sürükleyerek kaydır</div>
    </div>`;
  };
  // sürükleme sonrası tıklamayı yut
  UI.clickOk = () => !UI._suppress || Date.now() - UI._suppress > 250;

  UI.Bar = ({ v, max = 100, c = "bg-gold", label, right }) => html`
    <div>
      <div className="flex justify-between text-[13px] text-parch/75 mb-1"><span>${label}</span><span>${right != null ? right : Math.round(v)}</span></div>
      <div className="h-2.5 rounded-full bg-black/40 overflow-hidden border border-white/5">
        <div className=${"h-full rounded-full transition-all duration-500 " + c} style=${{ width: Math.max(0, Math.min(100, (v / max) * 100)) + "%" }}></div>
      </div>
    </div>`;

  // Gerçeklik ölçeği
  UI.Reality = ({ v }) => {
    const lab = v === 0 ? "Saf mitoloji" : v < 35 ? "Ağırlıklı efsane" : v < 70 ? "Tarih + efsane" : v < 95 ? "Büyük ölçüde tarihsel" : "Belgelenmiş tarih";
    return html`<div className="mt-1">
      <div className="flex justify-between text-[12px] uppercase-none text-ink/70"><span>Efsanevi anlatı</span><span>Tarihsel gerçeklik</span></div>
      <div className="relative h-2 rounded-full mt-1" style=${{ background: "linear-gradient(90deg,#7b5ea7,#C59B27 50%,#2B4C59)" }}>
        <div className="absolute -top-1 h-4 w-1.5 rounded bg-ink border border-parch" style=${{ left: "calc(" + v + "% - 3px)" }}></div>
      </div>
      <div className="text-[13px] mt-1 font-medium text-ink/85">${lab}</div>
    </div>`;
  };

  UI.storeKey = "skaldic-codex-v1";
  UI.load = () => { try { return JSON.parse(localStorage.getItem(UI.storeKey)) || null; } catch (_) { return null; } };
  UI.save = (p) => { try { localStorage.setItem(UI.storeKey, JSON.stringify(p)); } catch (_) {} };

  // Rün dönüştürücü motoru
  const strip = (s) => s.normalize("NFD").replace(/[\u0301\u0300\u0302\u0308\u0328]/g, "").normalize("NFC");
  UI.toElder = (txt) => {
    let s = txt.toLowerCase();
    s = s.replace(/th/g, "þ").replace(/ng/g, "ŋ").replace(/x/g, "ks");
    const map = { a: "ᚨ", á: "ᚨ", b: "ᛒ", c: "ᚲ", ç: "ᚲ", d: "ᛞ", ð: "ᛞ", e: "ᛖ", é: "ᛖ", æ: "ᛖ", f: "ᚠ", g: "ᚷ", ğ: "ᚷ", h: "ᚺ", i: "ᛁ", í: "ᛁ", ı: "ᛁ", j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", ŋ: "ᛜ", o: "ᛟ", ó: "ᛟ", ö: "ᛟ", ø: "ᛟ", ǫ: "ᛟ", p: "ᛈ", q: "ᚲ", r: "ᚱ", s: "ᛊ", ş: "ᛊ", t: "ᛏ", þ: "ᚦ", u: "ᚢ", ú: "ᚢ", ü: "ᚢ", v: "ᚹ", w: "ᚹ", y: "ᛃ", ý: "ᛁ", z: "ᛉ", " ": "᛫", ".": "᛬", ",": "᛫", "\n": "\n" };
    return [...s].map((ch) => map[ch] != null ? map[ch] : (map[strip(ch)] != null ? map[strip(ch)] : "")).join("");
  };
  const LB2ST = { "ᚬ": "ᚭ", "ᚼ": "ᚽ", "ᚾ": "ᚿ", "ᛅ": "ᛆ", "ᛋ": "ᛌ", "ᛏ": "ᛐ", "ᛒ": "ᛓ", "ᛘ": "ᛙ", "ᛦ": "ᛧ" };
  UI.toYounger = (txt, variant, single) => {
    let s = txt.toLowerCase();
    s = s.replace(/th/g, "þ").replace(/ng/g, "k").replace(/x/g, "ks");
    const map = { a: "ᛅ", á: "ᛅ", æ: "ᛅ", b: "ᛒ", p: "ᛒ", c: "ᚴ", ç: "ᚴ", g: "ᚴ", ğ: "ᚴ", k: "ᚴ", q: "ᚴ", d: "ᛏ", ð: "ᛏ", t: "ᛏ", e: "ᛁ", é: "ᛁ", i: "ᛁ", í: "ᛁ", ı: "ᛁ", j: "ᛁ", f: "ᚠ", v: "ᚠ", h: "ᚼ", l: "ᛚ", m: "ᛘ", n: "ᚾ", o: "ᚬ", ó: "ᚬ", ǫ: "ᚬ", u: "ᚢ", ú: "ᚢ", ü: "ᚢ", ö: "ᚢ", ø: "ᚢ", y: "ᚢ", ý: "ᚢ", w: "ᚢ", r: "ᚱ", ʀ: "ᛦ", s: "ᛋ", ş: "ᛋ", z: "ᛋ", þ: "ᚦ", " ": "᛫", ".": "᛬", ",": "᛫", "\n": "\n" };
    let out = [...s].map((ch) => map[ch] != null ? map[ch] : (map[strip(ch)] != null ? map[strip(ch)] : ""));
    if (single) out = out.filter((r, i) => !(i > 0 && r === out[i - 1] && r !== "᛫" && r !== "\n"));
    out = out.join("");
    if (variant === "st") out = [...out].map((r) => LB2ST[r] || r).join("");
    return out;
  };
  const REV = { "ᚠ": "f", "ᚢ": "u", "ᚦ": "þ", "ᚨ": "a", "ᚬ": "o", "ᚭ": "o", "ᚱ": "r", "ᚲ": "k", "ᚴ": "k", "ᚷ": "g", "ᚹ": "w", "ᚺ": "h", "ᚼ": "h", "ᚽ": "h", "ᚾ": "n", "ᚿ": "n", "ᛁ": "i", "ᛂ": "e", "ᛃ": "j", "ᛇ": "ï", "ᛈ": "p", "ᛉ": "z", "ᛊ": "s", "ᛋ": "s", "ᛌ": "s", "ᛏ": "t", "ᛐ": "t", "ᛒ": "b", "ᛓ": "b", "ᛖ": "e", "ᛗ": "m", "ᛘ": "m", "ᛙ": "m", "ᛚ": "l", "ᛜ": "ng", "ᛞ": "d", "ᛟ": "o", "ᛅ": "a", "ᛆ": "a", "ᛦ": "R", "ᛧ": "R", "᛫": " ", "᛬": " : ", "᛭": " + " };
  UI.fromRunes = (txt) => [...txt].map((ch) => REV[ch] != null ? REV[ch] : (/[\s\d.,!?-]/.test(ch) ? ch : "")).join("");
  UI.stoneRunes = (tr, type) => {
    const m = SC.stoneMap[type];
    return [...tr].map((ch) => m[ch] != null ? m[ch] : ch === " " ? " " : ch === "(" || ch === ")" ? "" : ch).join("");
  };
}
