// MODÜL 1 — Karakter Kodeksi ve İnteraktif Soyağaçları
{
  const { useState, useEffect, useMemo, useRef } = React;
  const { html, Icon, Tabs, XLink, Reality, PanZoom, Section } = SC.UI;
  const M = (SC.M = SC.M || {});

  const KCOL = { god: "#C59B27", jotunn: "#5E7F8C", monster: "#8A2B2B", beast: "#7A5A3A", vanir: "#6F8A4E" };
  const RLAB = { leg: "Efsanevi", semi: "Yarı-efsanevi", hist: "Belgelenmiş" };
  const NCOL = { sw: "#D49A1E", dk: "#3E9C8A", no: "#C9504F", rus: "#B04FBF", nor: "#4A6FB5", as: "#8C8C8C", fr: "#B07F2A" };
  const NLAB = { sw: "İsveç", dk: "Danimarka", no: "Norveç", rus: "Rus", nor: "Norman", as: "Anglo-Sakson", fr: "Frizya" };

  const CharDetail = ({ c, compact }) => {
    const { mark } = SC.UI.useProg();
    useEffect(() => { if (c) mark("chars", c.id); }, [c && c.id]);
    if (!c) return html`<div className="parch p-6 text-ink/80">
      <div className="font-display text-xl text-ink mb-2">Bir figür seç</div>
      <p>Soldaki kartlardan birine tıkla. Her kartta Eski Norsça ad, unvanlar, kenningler, birincil kaynaklar ve tarihsel gerçeklik analizi yer alır. Çapraz bağlantılar seni soyağacına, savaş simülasyonuna, runik taşa ya da el yazmasına götürür.</p>
    </div>`;
    return html`<article className="parch p-5 sm:p-6" id="char-detail">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[12px] tracking-wide text-blood font-semibold">${c.cat} · ${c.status}</div>
          <h3 className="font-display text-3xl text-ink leading-tight">${c.name}</h3>
          <div className="font-serif italic text-xl text-ink/80">${c.on}</div>
        </div>
        <div className="font-rune text-3xl sm:text-4xl text-blood/80 leading-none shrink-0 max-w-[40%] overflow-hidden whitespace-nowrap" aria-hidden="true">${[...SC.UI.toYounger(c.on.split(/[ /]/)[0], "lb", true)].slice(0, 7).join("")}</div>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3 text-[14px]">
        <dt className="text-ink/60">Dönem</dt><dd className="text-ink">${c.period}</dd>
        <dt className="text-ink/60">Hanedan / Soy</dt><dd className="text-ink">${c.dynasty}</dd>
      </dl>
      <${Reality} v=${c.real} />
      <h4 className="h4">Unvanlar</h4>
      <div className="flex flex-wrap gap-1.5">${c.titles.map((t) => html`<span key=${t} className="chip">${t}</span>`)}</div>
      <h4 className="h4">Kenningler <span className="font-normal text-ink/60 text-[13px]">(şiirsel eğretilemeler)</span></h4>
      <ul className="space-y-1.5">${c.kennings.map((k) => html`<li key=${k.on} className="flex gap-2"><span className="font-serif italic text-lg text-blood shrink-0">${k.on}</span><span className="text-ink/80 text-[15px] pt-0.5">— ${k.tr}</span></li>`)}</ul>
      ${!compact && html`<h4 className="h4">Anlatı</h4><p className="text-ink/90 leading-relaxed">${c.bio}</p>`}
      <h4 className="h4">Tarihsel gerçeklik ve efsanevi anlatı</h4>
      <p className="text-ink/90 leading-relaxed">${c.analysis}</p>
      <h4 className="h4">Birincil kaynaklar</h4>
      <div className="flex flex-wrap gap-1.5">${c.sources.map((s) => html`<span key=${s} className="chip chip-src"><${Icon} n="BookMarked" s=${13} /> ${s}</span>`)}</div>
      ${c.links.length > 0 && html`<h4 className="h4">Çapraz referanslar</h4><div className="flex flex-wrap gap-2">${c.links.map((l, i) => html`<${XLink} key=${i} l=${l} />`)}</div>`}
    </article>`;
  };
  M.CharDetail = CharDetail;

  const Filters = ({ list, f, setF }) => {
    const opts = (fn) => [...new Set(list.flatMap(fn))].sort((a, b) => a.localeCompare(b, "tr"));
    const sel = (k, lab, arr) => html`<label className="flex flex-col gap-1 text-[13px] text-parch/70 min-w-0">
      <span>${lab}</span>
      <select className="field" value=${f[k]} onChange=${(e) => setF({ ...f, [k]: e.target.value })}>
        <option value="">Tümü</option>${arr.map((o) => html`<option key=${o} value=${o}>${o}</option>`)}
      </select></label>`;
    return html`<div className="grid grid-cols-2 lg:grid-cols-5 gap-2 mb-4">
      <label className="flex flex-col gap-1 text-[13px] text-parch/70 col-span-2 lg:col-span-1">
        <span>Ara</span>
        <input className="field" placeholder="ad, kenning, kaynak…" value=${f.q} onInput=${(e) => setF({ ...f, q: e.target.value })} />
      </label>
      ${sel("period", "Dönem", opts((c) => [c.period]))}
      ${sel("dyn", "Hanedan / Klan", opts((c) => [c.dynasty]))}
      ${sel("src", "Kaynak eser", opts((c) => c.sources.map((s) => s.replace(/\s[\dIVX,–\- ()]+$/, "").replace(/ \(.*/, ""))))}
      ${sel("status", "Statü / Tür", opts((c) => [c.cat]))}
    </div>`;
  };

  const Card = ({ c, on, onPick, seen }) => html`<button onClick=${() => onPick(c.id)}
    className=${"ccard text-left " + (on ? "ccard-on" : "")}>
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] tracking-wide text-gold/90">${c.cat}</span>
      ${seen && html`<${Icon} n="Check" s=${14} c="text-gold/70" />`}
    </div>
    <div className="font-display text-lg text-parch leading-tight mt-0.5">${c.name}</div>
    <div className="font-serif italic text-parch/70">${c.on}</div>
    <div className="text-[12px] text-parch/55 mt-1 truncate">${c.period}</div>
  </button>`;

  // ── Soyağacı ──
  const TreeView = ({ treeId, setTree, focusNode, onPickChar }) => {
    const T = SC.trees[treeId];
    const [sel, setSel] = useState(focusNode || null);
    useEffect(() => { setSel(focusNode || null); }, [focusNode, treeId]);
    const N = useMemo(() => Object.fromEntries(T.nodes.map((n) => [n.id, n])), [treeId]);
    const nw = treeId === "royal" ? 114 : 100, nh = treeId === "royal" ? 44 : 48;
    const selNode = sel && N[sel];
    const related = useMemo(() => {
      if (!sel) return new Set();
      const s = new Set([sel]);
      T.edges.forEach((e) => { if (e.a === sel) s.add(e.b); if (e.b === sel) s.add(e.a); });
      return s;
    }, [sel, treeId]);
    const edge = (e, i) => {
      const a = N[e.a], b = N[e.b];
      const hot = sel && (e.a === sel || e.b === sel);
      const op = sel ? (hot ? 1 : 0.18) : 0.85;
      let d, col = "#C59B27", dash = "", w = 1.6, lab = null;
      if (e.t === "m" || e.t === "x" || e.t === "a") {
        const left = a.x < b.x ? a : b, right = a.x < b.x ? b : a;
        if (Math.abs(a.y - b.y) < 5) d = `M${left.x + nw / 2},${left.y} L${right.x - nw / 2},${right.y}`;
        else { const mx = (a.x + b.x) / 2; d = `M${a.x},${a.y + (b.y > a.y ? nh / 2 : -nh / 2)} C${a.x},${(a.y + b.y) / 2} ${b.x},${(a.y + b.y) / 2} ${b.x},${b.y + (b.y > a.y ? -nh / 2 : nh / 2)}`; }
        col = e.t === "m" ? "#B5473F" : e.t === "a" ? "#E0B94F" : "#8A2B2B"; dash = e.t === "m" ? "2 4" : e.t === "a" ? "1 5" : "6 5"; w = 2;
      } else {
        const up = a.y <= b.y ? a : b, dn = a.y <= b.y ? b : a;
        const y1 = up.y + nh / 2, y2 = dn.y - nh / 2, my = (y1 + y2) / 2;
        d = `M${up.x},${y1} C${up.x},${my} ${dn.x},${my} ${dn.x},${y2}`;
        if (e.t === "d") { dash = "7 5"; col = "#9C8AC4"; }
        if (e.t === "note") { dash = "1 5"; col = "#8FA9B2"; w = 2; }
      }
      if (e.n && (hot || e.t === "note")) {
        const lx = (a.x + b.x) / 2, ly = (a.y + b.y) / 2;
        lab = html`<text x=${lx} y=${ly - 4} textAnchor="middle" className="treelab">${e.n}</text>`;
      }
      return html`<g key=${i} opacity=${op}><path d=${d} fill="none" stroke=${col} strokeWidth=${w} strokeDasharray=${dash} />${lab}</g>`;
    };
    const node = (n) => {
      const col = treeId === "royal" ? NCOL[n.nat] : KCOL[n.k];
      const on = sel === n.id, dim = sel && !related.has(n.id);
      const fit = (t, px) => (t.length * px > nw - 12 ? nw - 12 : null);
      return html`<g key=${n.id} transform=${`translate(${n.x - nw / 2},${n.y - nh / 2})`} opacity=${dim ? 0.35 : 1}
        className="cursor-pointer" onClick=${() => { if (SC.UI.clickOk()) setSel(n.id); }}>
        <rect width=${nw} height=${nh} rx="6" fill="#1b1e24" stroke=${col} strokeWidth=${on ? 3 : 1.5} strokeDasharray=${treeId === "royal" && n.r === "leg" ? "5 3" : ""} />
        <rect width="5" height=${nh} rx="2" fill=${col} />
        <text x=${nw / 2 + 2} y=${treeId === "royal" ? 18 : 20} textAnchor="middle" className="treen" textLength=${fit(n.l, 7.4)} lengthAdjust="spacingAndGlyphs">${n.l}</text>
        <text x=${nw / 2 + 2} y=${treeId === "royal" ? 33 : 36} textAnchor="middle" className="treeo" textLength=${fit(n.on, 6.2)} lengthAdjust="spacingAndGlyphs">${n.on}</text>
        ${n.char && html`<circle cx=${nw - 7} cy="7" r="3" fill=${col} />`}
      </g>`;
    };
    const legend = treeId === "royal"
      ? Object.entries(NCOL).map(([k, c]) => [NLAB[k], c])
      : [["Æsir / tanrı", KCOL.god], ["Jötunn", KCOL.jotunn], ["Vanir", KCOL.vanir], ["Canavar", KCOL.monster], ["Hayvan", KCOL.beast]];
    const selChar = selNode && selNode.char && SC.UI.charById(selNode.char);
    return html`<div>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        ${Object.entries(SC.trees).map(([k, t]) => html`<button key=${k} onClick=${() => setTree(k)} className=${"pill " + (k === treeId ? "pill-on" : "")}>${t.title}</button>`)}
      </div>
      <p className="text-parch/70 mb-3 max-w-3xl">${T.sub}. Bir düğüme tıkla: bağlı akrabaları vurgulanır, ilişki notları görünür.</p>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-4">
        <div className="iron rounded-lg overflow-hidden">
          <${PanZoom} key=${treeId} w=${T.w + 40} h=${T.h} initial=${{ k: 1, x: 20, y: 0 }}>
            <rect x="-2000" y="-2000" width="6000" height="6000" fill="transparent" onClick=${() => SC.UI.clickOk() && setSel(null)} />
            ${T.edges.map(edge)}
            ${T.nodes.map(node)}
          <//>
          <div className="flex flex-wrap gap-x-4 gap-y-1 px-3 py-2 text-[12px] text-parch/70 border-t border-gold/15">
            ${legend.map(([l, c]) => html`<span key=${l} className="flex items-center gap-1.5"><i className="inline-block w-3 h-3 rounded-sm" style=${{ background: c }}></i>${l}</span>`)}
            <span className="flex items-center gap-1.5"><svg width="26" height="8"><path d="M0 4h26" stroke="#B5473F" strokeWidth="2" strokeDasharray="2 4"/></svg>evlilik</span>
            <span className="flex items-center gap-1.5"><svg width="26" height="8"><path d="M0 4h26" stroke="#9C8AC4" strokeWidth="2" strokeDasharray="7 5"/></svg>saga / tartışmalı soy</span>
            ${treeId === "royal" ? html`<span className="flex items-center gap-1.5"><svg width="26" height="8"><path d="M0 4h26" stroke="#8A2B2B" strokeWidth="2" strokeDasharray="6 5"/></svg>taht çatışması</span><span className="flex items-center gap-1.5"><svg width="22" height="12"><rect x="1" y="1" width="20" height="10" rx="2" fill="none" stroke="#bbb" strokeDasharray="4 2"/></svg>efsanevi figür</span>`
              : html`<span className="flex items-center gap-1.5"><svg width="26" height="8"><path d="M0 4h26" stroke="#E0B94F" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round"/></svg>ilişki (evlilik dışı)</span>`}
          </div>
        </div>
        <aside>
          ${selNode ? html`<div className="parch p-4">
              <div className="text-[12px] text-blood font-semibold">${treeId === "royal" ? NLAB[selNode.nat] + " · " + RLAB[selNode.r] : "Düğüm"}</div>
              <div className="font-display text-2xl text-ink">${selNode.l}</div>
              <div className="font-serif italic text-lg text-ink/75">${selNode.on}</div>
              <h4 className="h4">Bağlantılar</h4>
              <ul className="text-[14px] text-ink/85 space-y-1">
                ${T.edges.filter((e) => e.a === sel || e.b === sel).map((e, i) => {
                  const o = N[e.a === sel ? e.b : e.a];
                  const rel = e.t === "m" ? "evlilik" : e.t === "a" ? "ilişki" : e.t === "x" ? "çatışma" : e.t === "note" ? "köken" : (e.a === sel ? (N[e.a].y < N[e.b].y ? "çocuğu" : "ebeveyni") : (N[e.a].y < N[e.b].y ? "ebeveyni" : "çocuğu"));
                  return html`<li key=${i}><button className="underline decoration-dotted hover:text-blood" onClick=${() => setSel(o.id)}>${o.l}</button> <span className="text-ink/55">— ${rel}${e.n ? " · " + e.n : ""}</span></li>`;
                })}
              </ul>
              ${selChar ? html`<button className="btn-gold mt-4 w-full" onClick=${() => onPickChar(selChar.id)}><${Icon} n="IdCard" s=${16} /> ${selChar.name} kartını aç</button>` : html`<p className="text-[13px] text-ink/60 mt-3">Bu figürün ayrı bir kodeks kartı yok.</p>`}
            </div>`
          : html`<div className="parch p-4 text-ink/80"><div className="font-display text-xl text-ink">Soyağacı gezgini</div><p className="mt-1">Düğüm üzerindeki küçük nokta, o figürün kodekste tam bir karakter kartı olduğunu gösterir. Mor kesikli çizgiler, yalnızca geç sagalarda geçen, birkaç kuşağı atlayan ya da kaynaklar arasında çelişen soy bağlarıdır. Kraliyet ağacında renkler hanedanın ülkesini, kesikli çerçeve ise efsanevi figürü gösterir.</p></div>`}
        </aside>
      </div>
    </div>`;
  };

  M.Characters = ({ focus }) => {
    const { p } = SC.UI.useProg();
    const [tab, setTab] = useState("myth");
    const [pick, setPick] = useState(null);
    const [tree, setTree] = useState("cosmo");
    const [tnode, setTnode] = useState(null);
    const empty = { q: "", period: "", dyn: "", src: "", status: "" };
    const [f, setF] = useState(empty);
    const detailRef = useRef(null);
    useEffect(() => {
      if (!focus) return;
      if (focus.t === "char") { const c = SC.UI.charById(focus.id); if (c) { setTab(c.group); setPick(c.id); setF(empty); } }
      if (focus.t === "tree") { setTab("tree"); setTree(focus.id); setTnode(focus.node || null); }
    }, [focus]);
    useEffect(() => { setF(empty); }, [tab]);
    const list = SC.characters.filter((c) => c.group === tab);
    const shown = list.filter((c) => {
      const q = f.q.trim().toLocaleLowerCase("tr");
      if (q && !(c.name + " " + c.on + " " + c.kennings.map((k) => k.on + " " + k.tr).join(" ") + " " + c.sources.join(" ")).toLocaleLowerCase("tr").includes(q)) return false;
      if (f.period && c.period !== f.period) return false;
      if (f.dyn && c.dynasty !== f.dyn) return false;
      if (f.status && c.cat !== f.status) return false;
      if (f.src && !c.sources.some((s) => s.startsWith(f.src))) return false;
      return true;
    });
    const picked = pick && SC.UI.charById(pick);
    const choose = (id) => {
      setPick(id);
      if (window.innerWidth < 1024) setTimeout(() => detailRef.current && detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    };
    const openFromTree = (id) => { const c = SC.UI.charById(id); setTab(c.group); setPick(id); };
    return html`<section>
      <${Section} title="Karakter Kodeksi" on="Goð, jǫtnar ok konungar" sub="Tanrılar, devler, cüceler ve canavarlar ile Viking Çağı'nın tarihsel ve efsanevi hükümdarları. Her kart birincil kaynaklara dayanır ve efsane ile tarih arasındaki çizgiyi tartışır." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[
        { id: "myth", l: "Mitolojik Figürler", i: "Sparkles" },
        { id: "hist", l: "Tarihsel & Efsanevi Krallar", i: "Crown" },
        { id: "tree", l: "Soyağacı Gezgini", i: "GitBranch" }
      ]} />
      ${tab === "tree"
        ? html`<${TreeView} treeId=${tree} setTree=${(t) => { setTree(t); setTnode(null); }} focusNode=${tnode} onPickChar=${openFromTree} />`
        : html`<div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] gap-5">
            <div>
              <${Filters} list=${list} f=${f} setF=${setF} />
              <div className="text-[13px] text-parch/60 mb-2">${shown.length} / ${list.length} figür${tab === "myth" ? " · Æsir, Vanir, Jötnar, Dvergar ve canavarlar" : " · Ragnarssynir, Knýtlingar, Ynglingar, Munsö ve kâşifler"}</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                ${shown.map((c) => html`<${Card} key=${c.id} c=${c} on=${c.id === pick} onPick=${choose} seen=${p.chars && p.chars[c.id]} />`)}
              </div>
              ${shown.length === 0 && html`<div className="text-parch/70 p-6 text-center">Bu filtrelerle eşleşen figür yok. <button className="underline" onClick=${() => setF(empty)}>Filtreleri temizle</button></div>`}
            </div>
            <div ref=${detailRef} className="lg:sticky lg:top-24 self-start max-h-none lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto rounded-lg scroll-mt-24">
              <${CharDetail} c=${picked && picked.group === tab ? picked : null} />
            </div>
          </div>`}
    </section>`;
  };
}
