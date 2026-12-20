// MODÜL 3 — İnteraktif Midgard ve Yggdrasil Kartografyası
{
  const { useState, useEffect, useMemo } = React;
  const { html, Icon, Tabs, Section, PanZoom, XLink, CharLink } = SC.UI;
  const M = (SC.M = SC.M || {});
  const G = SC.geo, V = G.view;
  const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  const XY = ([lon, lat]) => [(lon - V.lon0) * V.s, (merc(V.latTop) - merc(lat)) * V.s * (180 / Math.PI)];
  const W = (V.lon1 - V.lon0) * V.s, H = Math.round((merc(V.latTop) - merc(V.latBot)) * V.s * (180 / Math.PI));
  const path = (pts, close) => pts.map((p, i) => (i ? "L" : "M") + XY(p).map((v) => v.toFixed(1)).join(",")).join("") + (close ? "Z" : "");

  const MidgardMap = ({ focusId }) => {
    const [on, setOn] = useState({ raid: true, trade: true, atl: true, rivers: true });
    const [sel, setSel] = useState(focusId || null);
    useEffect(() => { if (focusId) { setSel(focusId); const m = G.markers.find((x) => x.id === focusId); if (m) setOn((o) => ({ ...o, [m.L]: true })); } }, [focusId]);
    const mk = sel && G.markers.find((m) => m.id === sel);
    const land = useMemo(() => G.land.map((p) => path(p, true)), []);
    const water = useMemo(() => G.water.map((p) => path(p, true)), []);
    const grat = [];
    for (let lon = -60; lon <= 60; lon += 10) grat.push(path([[lon, V.latBot], [lon, V.latTop]]));
    for (let lat = 30; lat <= 70; lat += 10) grat.push(path([[V.lon0, lat], [V.lon1, lat]]));
    const toggle = (k) => setOn({ ...on, [k]: !on[k] });
    return html`<div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-4">
      <div>
        <div className="flex flex-wrap gap-2 mb-3">
          ${Object.entries(G.layers).map(([k, l]) => html`<button key=${k} onClick=${() => toggle(k)} aria-pressed=${on[k]} className=${"pill " + (on[k] ? "pill-on" : "")}>
            <i className="inline-block w-3 h-3 rounded-full" style=${{ background: l.c, opacity: on[k] ? 1 : 0.35 }}></i>${l.l}</button>`)}
          <button onClick=${() => toggle("rivers")} aria-pressed=${on.rivers} className=${"pill " + (on.rivers ? "pill-on" : "")}><${Icon} n="Waves" s=${14} /> Nehirler</button>
        </div>
        <div className="iron rounded-lg overflow-hidden">
          <${PanZoom} w=${W} h=${H} maxK=${8} bg=${html`<rect width=${W} height=${H} fill="#16232a" />`}>
            <g stroke="#2B4C59" strokeWidth="0.6" opacity="0.5" fill="none">${grat.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
            <g fill="#2a2620" stroke="#6f5d3c" strokeWidth="0.9" strokeLinejoin="round">${land.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
            <g fill="#16232a" stroke="#6f5d3c" strokeWidth="0.7">${water.map((d, i) => html`<path key=${i} d=${d} />`)}</g>
            ${on.rivers && html`<g fill="none" stroke="#3f6f80" strokeWidth="1.3" strokeLinecap="round">${G.rivers.map((r) => html`<path key=${r.n} d=${path(r.p)}><title>${r.n}</title></path>`)}</g>`}
            <g className="maplab-sea">
              ${[["Atlas Okyanusu", [-35, 52]], ["Kuzey Denizi", [3, 56.5]], ["Baltık (Eystrasalt)", [19.5, 56]], ["Akdeniz (Miðjarðarhaf)", [17, 34.5]], ["Karadeniz", [34, 43.3]], ["Norveç Denizi", [-4, 66]], ["Hazar", [50.5, 42]]].map(([t, ll]) => { const [x, y] = XY(ll); return html`<text key=${t} x=${x} y=${y} textAnchor="middle">${t}</text>`; })}
            </g>
            ${on.raid && html`<path d=${path(G.danelaw)} fill="none" stroke="#e3c46b" strokeWidth="2" strokeDasharray="5 4"><title>Danelaw sınırı (Alfred–Guthrum Antlaşması)</title></path>`}
            ${G.routes.filter((r) => on[r.L]).map((r, i) => html`<path key=${i} d=${path(r.p)} fill="none" stroke=${G.layers[r.L].c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray=${r.L === "atl" ? "7 5" : ""} className="route"><title>${r.n}</title></path>`)}
            ${G.markers.filter((m) => on[m.L]).map((m) => {
              const [x, y] = XY(m.ll), s = sel === m.id;
              return html`<g key=${m.id} className="cursor-pointer" onClick=${() => SC.UI.clickOk() && setSel(m.id)}>
                <circle cx=${x} cy=${y} r=${s ? 7 : 4.5} fill=${G.layers[m.L].c} stroke="#F4EFE6" strokeWidth=${s ? 2 : 1.2} />
                <circle cx=${x} cy=${y} r="12" fill="transparent" />
                <text x=${x + (m.dx != null ? m.dx : 7)} y=${y + (m.dy != null ? m.dy : 4)} className=${"maplab " + (s ? "maplab-on" : "")}>${m.on.split(" (")[0].split(" / ")[0]}</text>
              </g>`;
            })}
          <//>
        </div>
        <p className="text-[12px] text-parch/55 mt-2">Kıyı çizgileri Mercator izdüşümünde basitleştirilmiştir. Rotalar temsilîdir; kaynaklarda geçen ana durakları birleştirir.</p>
      </div>
      <aside className="self-start lg:sticky lg:top-24">
        ${mk ? html`<div className="parch p-5">
            <div className="text-[12px] font-semibold" style=${{ color: G.layers[mk.L].c === "#C59B27" ? "#8a6b10" : G.layers[mk.L].c }}>${G.layers[mk.L].l}</div>
            <div className="font-serif italic text-3xl text-ink leading-tight">${mk.on}</div>
            <div className="font-display text-lg text-ink/80">${mk.n}</div>
            <p className="text-ink/90 mt-2 leading-relaxed">${mk.d}</p>
            ${mk.ev && html`<div className="mt-3"><${XLink} l=${mk.ev} /></div>`}
          </div>`
        : html`<div className="parch p-5 text-ink/85">
            <div className="font-display text-xl text-ink">Midgard haritası</div>
            <p className="mt-1">Üç katmanı açıp kapatabilir, işaretçilere tıklayarak şehrin Eski Norsça adını, tarihi önemini ve o bölgedeki olayı görebilirsin.</p>
            <ul className="mt-3 space-y-1.5 text-[14px]">
              <li><b className="text-blood">Yağma ve fetih:</b> Britanya, Danelaw, Frankya nehirleri, İberya ve Akdeniz.</li>
              <li><b className="text-[#8a6b10]">Vareg ticaret yolları:</b> Baltık'tan Dinyeper ve Volga üzerinden Miklagarðr ve Serkland'a.</li>
              <li><b className="text-fjord">Kuzey Atlantik:</b> İzlanda, Grönland ve Vínland.</li>
            </ul>
          </div>`}
        <div className="iron rounded-lg p-3 mt-3 max-h-[320px] overflow-y-auto">
          <div className="text-[12px] text-parch/60 mb-1">Yer adları dizini</div>
          ${Object.keys(G.layers).filter((k) => on[k]).map((k) => html`<div key=${k} className="mb-2">
            <div className="text-[12px]" style=${{ color: G.layers[k].c }}>${G.layers[k].l}</div>
            <div className="flex flex-wrap gap-1 mt-1">${G.markers.filter((m) => m.L === k).map((m) => html`<button key=${m.id} onClick=${() => setSel(m.id)} className=${"text-[13px] px-2 py-0.5 rounded border " + (sel === m.id ? "border-gold text-gold" : "border-white/10 text-parch/80 hover:border-gold/50")}>${m.on.split(" (")[0].split(" / ")[0]}</button>`)}</div>
          </div>`)}
        </div>
      </aside>
    </div>`;
  };

  // ── Yggdrasil ──
  const Yggdrasil = ({ focusId }) => {
    const [sel, setSel] = useState(focusId || "midgard");
    useEffect(() => { if (focusId) setSel(focusId); }, [focusId]);
    const realm = SC.realms.find((r) => r.id === sel);
    const yf = SC.ygg.find((y) => y.id === sel);
    const R = Object.fromEntries(SC.realms.map((r) => [r.id, r]));
    const tag = (id, x, y, label) => html`<g className="cursor-pointer" onClick=${() => setSel(id)}>
      <rect x=${x - 64} y=${y - 13} width="128" height="26" rx="13" fill=${sel === id ? "#C59B27" : "#1b1e24"} stroke="#C59B27" strokeOpacity="0.6" />
      <text x=${x} y=${y + 5} textAnchor="middle" className=${"yggtag " + (sel === id ? "fill-obsidian" : "")}>${label}</text></g>`;
    return html`<div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-4">
      <div className="iron rounded-lg overflow-hidden">
        <svg viewBox="0 0 800 640" className="w-full h-auto block" role="img" aria-label="Yggdrasil ve dokuz diyar">
          <defs>
            <radialGradient id="crown" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#3b4a33" /><stop offset="1" stopColor="#1a2018" /></radialGradient>
            <linearGradient id="bifrost" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b0413e" /><stop offset=".35" stopColor="#d8a43a" /><stop offset=".65" stopColor="#4f8a6a" /><stop offset="1" stopColor="#3d6d9a" /></linearGradient>
          </defs>
          <ellipse cx="400" cy="150" rx="330" ry="140" fill="url(#crown)" opacity="0.9" />
          <path d="M370 600 C 380 480, 360 380, 378 260 L 422 260 C 440 380, 420 480, 430 600 Z" fill="#3a2a1c" stroke="#6f5d3c" />
          <path d="M378 560 C 300 590, 200 600, 140 620 M422 560 C 500 590, 600 600, 660 620 M400 590 L 400 630" stroke="#3a2a1c" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M380 300 C 300 260, 220 200, 170 170 M420 300 C 500 260, 580 200, 640 170 M395 270 C 395 200, 400 140, 400 80" stroke="#3a2a1c" strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d=${`M${R.midgard.x - 20} ${R.midgard.y - 40} Q 250 170 ${R.asgard.x - 40} ${R.asgard.y + 30}`} stroke="url(#bifrost)" strokeWidth="7" fill="none" opacity="0.85" />
          <text x="235" y="200" className="yggsmall" transform="rotate(-38 235 200)">Bifröst</text>
          ${SC.realms.map((r) => html`<g key=${r.id} className="cursor-pointer" onClick=${() => setSel(r.id)}>
            <circle cx=${r.x} cy=${r.y} r="47" fill=${sel === r.id ? "#C59B27" : "#16191e"} stroke="#C59B27" strokeWidth=${sel === r.id ? 3 : 1.5} />
            <text x=${r.x} y=${r.y - 2} textAnchor="middle" className=${"yggn " + (sel === r.id ? "fill-obsidian" : "")}>${r.l}</text>
            <text x=${r.x} y=${r.y + 16} textAnchor="middle" className=${"yggo " + (sel === r.id ? "fill-obsidian" : "")}>${r.on.split(" / ")[0]}</text>
          </g>`)}
          ${tag("eagle", 400, 22, "Kartal · Veðrfǫlnir")}
          ${tag("stags", 610, 70, "Dört Geyik")}
          ${tag("rat", 520, 380, "Ratatoskr")}
          ${tag("urd", 130, 560, "Urðarbrunnr")}
          ${tag("mimir", 670, 560, "Mímisbrunnr")}
          ${tag("hverg", 250, 615, "Hvergelmir")}
          ${tag("nid", 550, 615, "Níðhöggr")}
        </svg>
      </div>
      <aside className="self-start lg:sticky lg:top-24">
        ${realm ? html`<div className="parch p-5">
            <div className="text-[12px] text-blood font-semibold">${realm.lvl} katman · Sakinler: ${realm.inh}</div>
            <div className="font-display text-3xl text-ink">${realm.l}</div>
            <div className="font-serif italic text-xl text-ink/75">${realm.on}</div>
            <p className="text-ink/90 mt-2 leading-relaxed">${realm.d}</p>
            <h4 className="h4">Önemli yerler</h4>
            <div className="flex flex-wrap gap-1.5">${realm.feat.map((f) => html`<span key=${f} className="chip">${f}</span>`)}</div>
            <h4 className="h4">Kaynak</h4><p className="text-[14px] text-ink/75">${realm.src}</p>
            ${realm.chars.length > 0 && html`<h4 className="h4">İlgili figürler</h4><div className="flex flex-wrap gap-2">${realm.chars.map((id) => html`<${CharLink} key=${id} id=${id} />`)}</div>`}
          </div>`
        : html`<div className="parch p-5"><div className="text-[12px] text-blood font-semibold">Dünya ağacının unsurları</div><div className="font-display text-3xl text-ink">${yf.l}</div><p className="text-ink/90 mt-2 leading-relaxed">${yf.d}</p><p className="text-[14px] text-ink/65 mt-3">Kaynak: Grímnismál 29–35; Völuspá 19–20; Gylfaginning 15–16.</p></div>`}
        <p className="text-[13px] text-parch/60 mt-3">Not: Eddalar dokuz diyarın kesin bir haritasını vermez; Völuspá 2 ‘dokuz dünya’dan söz eder. Bu yerleşim, Snorri'nin anlatısından türetilmiş yaygın bir modern yorumdur.</p>
      </aside>
    </div>`;
  };

  M.Maps = ({ focus }) => {
    const [tab, setTab] = useState("midgard");
    useEffect(() => { if (!focus) return; if (focus.t === "map") setTab("midgard"); if (focus.t === "realm") setTab("ygg"); }, [focus]);
    return html`<section>
      <${Section} title="Midgard ve Yggdrasil Kartografyası" on="Heimskringla ok askr Yggdrasils" sub="Yağma ve fetih rotaları, Vareg ticaret yolları ve Kuzey Atlantik keşiflerini gösteren katmanlı tarihsel harita ile dokuz diyarı birbirine bağlayan kozmolojik dünya ağacı." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[{ id: "midgard", l: "Midgard Haritası", i: "Map" }, { id: "ygg", l: "Yggdrasil ve Dokuz Diyar", i: "TreePine" }]} />
      ${tab === "midgard" ? html`<${MidgardMap} focusId=${focus && focus.t === "map" ? focus.id : null} />` : html`<${Yggdrasil} focusId=${focus && focus.t === "realm" ? focus.id : null} />`}
    </section>`;
  };
}
