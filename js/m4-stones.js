// MODÜL 4 — Kaya Yazıtları (Runik Taşlar) ve El Yazması Okuyucusu
{
  const { useState, useEffect, useRef } = React;
  const { html, Icon, Tabs, Section, CharLink, XLink } = SC.UI;
  const M = (SC.M = SC.M || {});

  const Granite = ({ id, a = "#6a6863", b = "#3b3a37" }) => html`<defs>
    <linearGradient id=${id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor=${a} /><stop offset="1" stopColor=${b} /></linearGradient>
    <pattern id=${id + "p"} width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="4" r="1.1" fill="#000" opacity=".25" /><circle cx="14" cy="9" r=".8" fill="#fff" opacity=".12" /><circle cx="9" cy="17" r="1.3" fill="#000" opacity=".18" /><circle cx="19" cy="19" r=".7" fill="#fff" opacity=".1" />
    </pattern></defs>`;

  const StoneSVG = ({ s, sel, onSel, done }) => {
    const runesOf = (l) => l.worn ? "᛫ ᛫ ᛫   ᛫ ᛫" : SC.UI.stoneRunes(l.tr, s.type);
    const band = (l, i, x, y, w, h, vertical) => {
      const r = runesOf(l), on = sel === i, len = vertical ? h : w;
      const fs = Math.min(vertical ? 30 : 32, (len - 24) / Math.max(4, [...r].length * 0.62));
      const cx = x + w / 2, cy = y + h / 2;
      const txt = html`<text x=${cx} y=${cy} textAnchor="middle" dominantBaseline="central" className="font-rune"
        fontSize=${fs} fill=${l.worn ? "#cfc4b0" : "#f3e6cc"} opacity=${l.worn ? 0.45 : 1}
        transform=${vertical ? `rotate(-90 ${cx} ${cy})` : ""}
        textLength=${[...r].length > 6 ? len - 28 : null} lengthAdjust="spacingAndGlyphs">${r}</text>`;
      return html`<g key=${i} className="cursor-pointer band" onClick=${() => onSel(i)} onMouseEnter=${() => onSel(i, true)}>
        <rect x=${x} y=${y} width=${w} height=${h} rx=${Math.min(w, h) / 2} fill=${s.type === "lb" ? "#7a2f2a" : "#2b4c59"} fillOpacity=${on ? 0.9 : 0.55} stroke=${on ? "#C59B27" : "#1a1410"} strokeWidth=${on ? 3 : 1.5} />
        ${txt}
        ${done[i] && html`<circle cx=${vertical ? cx : x + w - 10} cy=${vertical ? y + 12 : y + 10} r="4" fill="#C59B27" />`}
      </g>`;
    };
    if (s.shape === "jelling2") {
      return html`<svg viewBox="0 0 520 560" className="w-full h-auto max-h-[620px]" role="img" aria-label=${s.name}>
        <${Granite} id="j2" a="#7a756b" b="#4a4640" />
        <path d="M90 60 C 160 20, 360 20, 440 70 C 490 110, 500 300, 470 440 C 450 520, 380 545, 260 545 C 140 545, 70 520, 55 430 C 35 300, 40 120, 90 60 Z" fill="url(#j2g)" stroke="#2a2622" strokeWidth="3" />
        <path d="M90 60 C 160 20, 360 20, 440 70 C 490 110, 500 300, 470 440 C 450 520, 380 545, 260 545 C 140 545, 70 520, 55 430 C 35 300, 40 120, 90 60 Z" fill="url(#j2p)" />
        <text x="260" y="98" textAnchor="middle" className="stonelab">A yüzü</text>
        ${s.lines.slice(0, 4).map((l, i) => band(l, i, 80, 112 + i * 68, 360, 54))}
        <line x1="90" y1="398" x2="430" y2="398" stroke="#2a2622" strokeDasharray="4 5" />
        <text x="260" y="420" textAnchor="middle" className="stonelab">B yüzü (büyük hayvan) · C yüzü (İsa tasviri)</text>
        ${band(s.lines[4], 4, 95, 432, 330, 44)}
        ${band(s.lines[5], 5, 95, 484, 330, 44)}
      </svg>`;
    }
    if (s.shape === "rail") {
      return html`<svg viewBox="0 0 720 300" className="w-full h-auto" role="img" aria-label=${s.name}>
        <defs><linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6e0d3" /><stop offset="1" stopColor="#b9b2a3" /></linearGradient></defs>
        <polygon points="30,110 690,80 705,170 15,205" fill="url(#mar)" stroke="#7d766a" strokeWidth="2" />
        <polygon points="15,205 705,170 705,215 15,255" fill="#9d9688" stroke="#7d766a" />
        <path d="M60 140 C 160 120, 220 170, 330 140 S 520 120, 650 130 M120 185 C 240 160, 380 190, 520 160" stroke="#a39b8b" strokeWidth="1.4" fill="none" opacity=".7" />
        <text x="360" y="62" textAnchor="middle" className="stonelab-l">Ayasofya güney galerisi — mermer korkuluk üst yüzü</text>
        ${s.lines.map((l, i) => {
          const r = l.worn ? "᛫ ᛫ ᛫   ᛫ ᛫" : SC.UI.stoneRunes(l.tr, s.type);
          const x = i === 0 ? 210 : 470, y = i === 0 ? 150 : 140, on = sel === i;
          return html`<g key=${i} className="cursor-pointer" onClick=${() => onSel(i)} onMouseEnter=${() => onSel(i, true)}>
            <rect x=${x - 120} y=${y - 34} width="240" height="60" rx="10" fill=${on ? "#C59B27" : "transparent"} fillOpacity=".18" stroke=${on ? "#C59B27" : "#7d766a"} strokeDasharray="4 4" />
            <text x=${x} y=${y + 8} textAnchor="middle" className="font-rune" fontSize="40" fill="none" stroke="#3d362e" strokeWidth=${l.worn ? 0.6 : 1.3} opacity=${l.worn ? 0.5 : 1} transform=${`skewX(-8)`}>${r}</text>
            ${done[i] && html`<circle cx=${x + 110} cy=${y - 24} r="5" fill="#C59B27" />`}
          </g>`;
        })}
      </svg>`;
    }
    const wide = s.shape === "rok";
    const VW = wide ? 460 : 420, n = s.lines.length;
    const outline = wide
      ? "M95 45 C 170 25, 300 25, 370 45 C 400 60, 410 120, 408 300 C 406 470, 400 560, 360 572 C 280 585, 170 585, 100 572 C 60 562, 52 470, 52 300 C 52 120, 60 60, 95 45 Z"
      : "M120 40 C 180 20, 260 25, 300 50 C 340 90, 350 250, 345 400 C 340 500, 320 570, 210 575 C 110 578, 80 520, 75 420 C 70 260, 70 90, 120 40 Z";
    const x0 = wide ? 88 : 108, x1 = wide ? 372 : 318, bw = Math.min(46, (x1 - x0) / n - 6), gap = (x1 - x0 - bw * n) / Math.max(1, n - 1);
    return html`<svg viewBox=${"0 0 " + VW + " 600"} className="w-full h-auto max-h-[640px]" role="img" aria-label=${s.name}>
      <${Granite} id=${s.id} a=${wide ? "#8a7f6c" : "#6e6a64"} b=${wide ? "#544b3e" : "#3f3c38"} />
      <path d=${outline} fill=${"url(#" + s.id + "g)"} stroke="#2a2622" strokeWidth="3" />
      <path d=${outline} fill=${"url(#" + s.id + "p)"} />
      ${s.lines.map((l, i) => band(l, i, x0 + i * (bw + gap), 80, bw, 460, true))}
      <text x=${VW / 2} y="566" textAnchor="middle" className="stonelab">aşağıdan yukarı okunur</text>
    </svg>`;
  };

  const Inspector = ({ focusId }) => {
    const { p, mark } = SC.UI.useProg();
    const [sid, setSid] = useState(focusId || "jelling2");
    const [line, setLine] = useState(0);
    useEffect(() => { if (focusId) setSid(focusId); }, [focusId]);
    useEffect(() => { setLine(0); }, [sid]);
    const s = SC.stones.find((x) => x.id === sid);
    const done = s.lines.map((_, i) => !!(p.stones && p.stones[s.id + ":" + i]));
    const onSel = (i, hover) => { setLine(i); mark("stones", s.id + ":" + i); };
    useEffect(() => { mark("stones", s.id + ":0"); }, [sid]);
    const l = s.lines[line];
    const runes = l.worn ? "᛫ ᛫ ᛫" : SC.UI.stoneRunes(l.tr, s.type);
    const pairs = l.worn ? [] : [...l.tr].filter((c) => c !== "(" && c !== ")").map((c) => [SC.UI.stoneRunes(c, s.type), c]);
    const nDone = done.filter(Boolean).length;
    return html`<div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        ${SC.stones.map((x) => {
          const all = x.lines.every((_, i) => p.stones && p.stones[x.id + ":" + i]);
          return html`<button key=${x.id} onClick=${() => setSid(x.id)} className=${"scen " + (x.id === sid ? "scen-on" : "")}>
            <span className="text-[13px] opacity-75">${x.sig}</span><span className="leading-tight">${x.name}</span>
            ${all && html`<span className="text-[12px] text-gold flex items-center gap-1"><${Icon} n="CheckCircle2" s=${13} /> çözüldü</span>`}
          </button>`;
        })}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] gap-5">
        <div className="iron rounded-lg p-3 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h3 className="font-display text-2xl text-gold">${s.name}</h3>
            <span className="text-parch/65 text-[14px]">${s.place} · ${s.date} · ${s.type === "lb" ? "Genç Futhark, uzun dal" : "Genç Futhark, kısa dal"}</span>
          </div>
          <${StoneSVG} s=${s} sel=${line} onSel=${onSel} done=${done} />
          <div className="flex items-center justify-between text-[13px] text-parch/65 mt-2">
            <span>Oyulmuş satırlara tıkla ya da imleci üzerlerinde gezdir.</span>
            <span>${nDone} / ${s.lines.length} satır çözüldü</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="parch p-5">
            <div className="flex items-center justify-between">
              <div className="text-[12px] text-blood font-semibold">Satır ${line + 1}${l.face ? " · " + l.face : ""}</div>
              <div className="flex gap-1">
                <button className="iconbtn-ink" aria-label="Önceki satır" disabled=${line === 0} onClick=${() => onSel(line - 1)}><${Icon} n="ChevronUp" s=${16} /></button>
                <button className="iconbtn-ink" aria-label="Sonraki satır" disabled=${line === s.lines.length - 1} onClick=${() => onSel(line + 1)}><${Icon} n="ChevronDown" s=${16} /></button>
              </div>
            </div>
            <ol className="space-y-3 mt-2">
              <li><div className="layer">1 · Genç Futhark yazımı</div><div className="font-rune text-3xl text-ink break-words leading-snug">${runes}</div></li>
              <li><div className="layer">2 · Harf harf transliterasyon</div>
                ${pairs.length ? html`<div className="flex flex-wrap gap-x-0.5 gap-y-1 mt-1">${pairs.map(([r, c], i) => c === " " ? html`<span key=${i} className="w-2"></span>` : html`<span key=${i} className="flex flex-col items-center min-w-[18px] rounded bg-ink/5 px-0.5"><span className="font-rune text-lg text-ink/85 leading-tight">${r}</span><span className="font-mono text-[13px] text-blood leading-tight">${c}</span></span>`)}</div>` : html`<div className="text-ink/60 italic">aşınmış</div>`}
                <div className="font-mono text-[14px] text-ink/80 mt-1">${l.tr}</div></li>
              <li><div className="layer">3 · Normalize Eski Norsça</div><div className="font-serif italic text-xl text-ink">${l.norm}</div></li>
              <li><div className="layer">4 · Türkçe çeviri</div><div className="text-ink text-[17px]">${l.tur}</div></li>
            </ol>
          </div>
          <div className="parch p-5">
            <div className="font-display text-lg text-ink">Taşın hikâyesi</div>
            <p className="text-ink/90 mt-1 leading-relaxed">${s.story}</p>
            <h4 className="h4">Tam metin (normalize)</h4>
            <p className="font-serif italic text-lg text-ink/90">${s.lines.map((x) => x.norm).join(" ")}</p>
            ${s.char && html`<div className="mt-3"><${CharLink} id=${s.char} /></div>`}
          </div>
        </div>
      </div>
    </div>`;
  };

  // ── El yazması okuyucu ──
  const GLOSS = Object.fromEntries(Object.entries(SC.glossRaw).map(([k, v]) => { const [w, pos, m, g] = v.split("|"); return [k, { w, pos, m, g }]; }));
  const norm = (w) => w.toLocaleLowerCase("is").replace(/[’'.,;:!?‘“”()]/g, "");

  const Reader = ({ focusId }) => {
    const [tid, setTid] = useState(focusId || "havamal");
    const [tip, setTip] = useState(null);
    const [pin, setPin] = useState(null);
    useEffect(() => { if (focusId) setTid(focusId); }, [focusId]);
    useEffect(() => { setTip(null); setPin(null); }, [tid]);
    const T = SC.texts.find((t) => t.id === tid);
    const show = (e, key) => { const r = e.currentTarget.getBoundingClientRect(); setTip({ key, x: r.left + r.width / 2, y: r.bottom, top: r.top }); };
    const words = (line, k) => line.split(/(\s+)/).map((tok, i) => {
      const key = norm(tok);
      if (!key || !GLOSS[key]) return tok;
      return html`<span key=${k + "-" + i} tabIndex="0" className=${"gw " + (pin === key ? "gw-on" : "")}
        onMouseEnter=${(e) => show(e, key)} onMouseLeave=${() => setTip(null)} onFocus=${(e) => show(e, key)} onBlur=${() => setTip(null)}
        onClick=${(e) => { setPin(key); show(e, key); }}>${tok}</span>`;
    });
    const g = tip && GLOSS[tip.key];
    const pg = pin && GLOSS[pin];
    const tipStyle = tip ? (() => { const w = 300, x = Math.max(8, Math.min(window.innerWidth - w - 8, tip.x - w / 2)); const below = tip.y + 180 < window.innerHeight; return { left: x + "px", top: (below ? tip.y + 8 : tip.top - 8) + "px", width: w + "px", transform: below ? "" : "translateY(-100%)" }; })() : null;
    return html`<div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-5">
      <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2">
        ${SC.texts.map((t) => html`<button key=${t.id} onClick=${() => setTid(t.id)} className=${"text-left rounded-lg border px-3 py-2 min-w-[200px] lg:min-w-0 " + (t.id === tid ? "border-gold bg-gold/10" : "border-white/10 hover:border-gold/40")}>
          <div className="font-serif italic text-lg text-parch leading-tight">${t.title}</div><div className="text-[13px] text-parch/60">${t.sub}</div></button>`)}
        <div className="hidden lg:block iron rounded-lg p-3 text-[13px] text-parch/75 mt-2">
          <div className="text-gold mb-1 flex items-center gap-1.5"><${Icon} n="Languages" s=${15} /> Etkileşimli sözlük</div>
          Altı noktalı kelimelerin üzerine gel ya da dokun: kök, anlam ve dilbilgisi çözümlemesi açılır. Tıklanan kelime aşağıya sabitlenir.
          ${pg && html`<div className="mt-3 border-t border-gold/20 pt-2"><div className="font-serif italic text-xl text-gold">${pin}</div><div className="text-parch">${pg.w} <span className="text-parch/60">· ${pg.pos}</span></div><div className="text-parch/90">“${pg.m}”</div>${pg.g && html`<div className="text-parch/70 mt-1">${pg.g}</div>`}</div>`}
        </div>
      </nav>
      <article>
        <div className="mb-4">
          <h3 className="font-display text-3xl text-gold">${T.title}</h3>
          <div className="text-parch/70">${T.sub} · <span className="italic">${T.ms}</span></div>
          <p className="text-parch/80 mt-2 max-w-3xl">${T.note}</p>
          ${T.id === "egils" && html`<div className="mt-2 flex flex-wrap gap-2"><${XLink} l=${{ t: "char", id: "eirik_bl" }} /><${XLink} l=${{ t: "lib", id: "egils" }} /></div>`}
          ${(T.id === "havamal" || T.id === "voluspa") && html`<div className="mt-2"><${XLink} l=${{ t: "lib", id: "edda", sec: T.id }} /></div>`}
          ${T.id === "stamford_text" && html`<div className="mt-2 flex flex-wrap gap-2"><${XLink} l=${{ t: "char", id: "harald_hr" }} /><${XLink} l=${{ t: "battle", id: "stamford1066" }} /><${XLink} l=${{ t: "lib", id: "heimskringla", sec: "hardrada2-94" }} /></div>`}
          ${T.id === "heimskringla" && html`<div className="mt-2 flex flex-wrap gap-2"><${XLink} l=${{ t: "char", id: "harald_ha" }} /><${XLink} l=${{ t: "battle", id: "hafrsfjord872" }} /><${XLink} l=${{ t: "lib", id: "heimskringla", sec: "harald-4" }} /></div>`}
        </div>
        <div className="space-y-5">
          ${T.stanzas.map((st, si) => html`<div key=${si} className="grid md:grid-cols-2 gap-0 rounded-lg overflow-hidden shadow-xl">
            <div className="vellum p-5 sm:p-6">
              <div className="text-[12px] text-blood/80 font-semibold mb-1">${T.title} ${st.ref}</div>
              <div className="font-serif text-[21px] leading-[1.55] text-[#2b1d12]">
                ${st.on.map((ln, i) => html`<div key=${i} className=${i === 0 ? "dropcap" : ""}>${words(ln, si + "-" + i)}</div>`)}
              </div>
            </div>
            <div className="parch-flat p-5 sm:p-6 border-t md:border-t-0 md:border-l border-ink/15">
              <div className="text-[12px] text-ink/55 font-semibold mb-1">Türkçe çeviri</div>
              <div className="text-[17px] leading-[1.75] text-ink">${st.tr.map((ln, i) => html`<div key=${i}>${ln}</div>`)}</div>
            </div>
          </div>`)}
        </div>
        <p className="text-[12px] text-parch/55 mt-3">Eski Norsça metinler normalize yazımla verilmiştir; Türkçe çeviriler bu kodeks için yapılmış, satır satır yakın çevirilerdir.</p>
      </article>
      ${g && html`<div className="gtip" style=${tipStyle} role="tooltip">
        <div className="flex items-baseline justify-between gap-2"><span className="font-serif italic text-xl text-gold">${tip.key}</span><span className="text-[12px] text-parch/60">${g.pos}</span></div>
        <div className="text-parch text-[14px]">Kök: <b>${g.w}</b></div>
        <div className="text-parch/90 text-[14px]">Anlam: “${g.m}”</div>
        ${g.g && html`<div className="text-parch/70 text-[13px] mt-1 leading-snug">${g.g}</div>`}
      </div>`}
    </div>`;
  };

  M.Stones = ({ focus }) => {
    const [tab, setTab] = useState("stones");
    useEffect(() => { if (!focus) return; if (focus.t === "stone") setTab("stones"); if (focus.t === "text") setTab("texts"); if (focus.t === "lib") setTab("lib"); }, [focus]);
    return html`<section>
      <${Section} title="Runik Taşlar, El Yazmaları ve Kütüphane" on="Rúnasteinar, handrit ok bókasafn" sub="Taş üzerine oyulmuş Viking Çağı sesleri, 13. yüzyıl İzlanda parşömenlerinden seçmeler ve Şiirsel Edda ile sagaların tam metinleri: her parçayı Eski Norsça, İngilizce ve Türkçe yan yana oku." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[{ id: "stones", l: "Runik Taş Müfettişi", i: "Gem" }, { id: "texts", l: "Defter Yazıları (Seçmeler)", i: "BookOpen" }, { id: "lib", l: "Kütüphane (Edda & Sagalar)", i: "Library" }]} />
      ${tab === "stones" ? html`<${Inspector} focusId=${focus && focus.t === "stone" ? focus.id : null} />` : tab === "texts" ? html`<${Reader} focusId=${focus && focus.t === "text" ? focus.id : null} />` : html`<${M.Library} focus=${focus && focus.t === "lib" ? focus : null} />`}
    </section>`;
  };
}
