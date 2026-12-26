// Skaldic Codex — kök bileşen, yönlendirme ve Skald İlerleme Durumu
{
  const { useState, useEffect, useCallback, useMemo } = React;
  const { html, Icon } = SC.UI;
  const M = SC.M;

  const MODS = [
    { id: "karakterler", l: "Karakter Kodeksi", s: "Kodeks", i: "Users", C: M.Characters, d: "Æsir, Vanir, jötnar ve cücelerle tarihsel krallar; kenningler, kaynaklar ve interaktif soyağaçları.", rune: "ᚴ" },
    { id: "savaslar", l: "Olaylar & Savaşlar", s: "Savaşlar", i: "Swords", C: M.Battles, d: "Ymir'den Ragnarök'e Edda kronolojisi ve Lindisfarne'den Stamford Köprüsü'ne harita üzerinde animasyonlu savaş anlatımları.", rune: "ᛏ" },
    { id: "haritalar", l: "Kartografya", s: "Haritalar", i: "Map", C: M.Maps, d: "Yağma rotaları, Vareg yolları, Kuzey Atlantik keşifleri ve Yggdrasil'in dokuz diyarı.", rune: "ᛘ" },
    { id: "runtaslari", l: "Taşlar & Yazmalar", s: "Yazıtlar", i: "Gem", C: M.Stones, d: "Jelling, Rök, Karlevi ve Ayasofya yazıtları; seçme el yazmaları ve Şiirsel Edda, Heimskringla'nın tamamı, Vǫlsunga ile İzlanda ve efsanevi sagalarını üç dilde sunan kütüphane.", rune: "ᚱ" },
    { id: "akademi", l: "Futhark & Akademi", s: "Akademi", i: "GraduationCap", C: M.Academy, d: "Rün dönüştürücü, rün şiirleri, dört seviyeli Eski Norsça müfredatı ve kenning atölyesi.", rune: "ᚠ" }
  ];
  const MOD_OF = { char: "karakterler", tree: "karakterler", event: "savaslar", battle: "savaslar", map: "haritalar", realm: "haritalar", stone: "runtaslari", text: "runtaslari", lib: "runtaslari", rune: "akademi" };
  const EMPTY = { chars: {}, stones: {}, sims: {}, lessons: {}, kennings: {}, lib: {} };

  const score = (p) => {
    const nStones = SC.stones.filter((s) => s.lines.every((_, i) => p.stones[s.id + ":" + i])).length;
    const nL = Object.keys(p.lessons).length, nS = Object.keys(p.sims).length;
    const nC = Object.keys(p.chars).length, nK = Object.keys(p.kennings).length;
    const totK = Object.keys(SC.kenParts.known).length;
    const pct = (nL / 4) * 35 + (nStones / SC.stones.length) * 25 + (nS / SC.battles.length) * 20 + (nC / SC.characters.length) * 10 + (nK / totK) * 10;
    const ranks = [[0, "Nýsveinn", "Çırak"], [15, "Kvæðamaðr", "Şarkıcı"], [40, "Skáld", "Şair"], [70, "Hirðskáld", "Saray şairi"], [95, "Þulr", "Bilge söz ustası"]];
    const r = ranks.filter((x) => pct >= x[0]).pop();
    return { pct, rank: r, nStones, nL, nS, nC, nK, totK };
  };

  const ProgressBar = ({ p }) => {
    const [open, setOpen] = useState(false);
    const s = score(p);
    const item = (i, l, a, b) => html`<div className="flex items-center gap-2 text-[13px]"><${Icon} n=${i} s=${15} c="text-gold" /><span className="text-parch/75">${l}</span><b className="text-parch ml-auto tabular-nums">${a}/${b}</b></div>`;
    return html`<div className="border-t border-gold/15 bg-[#0d0f12]/95">
      <button className="w-full max-w-[1320px] mx-auto px-3 sm:px-5 py-1.5 flex items-center gap-3 text-left" onClick=${() => setOpen(!open)} aria-expanded=${open}>
        <span className="text-[12px] text-parch/60 whitespace-nowrap hidden sm:inline">Skald İlerleme Durumu</span>
        <span className="font-serif italic text-gold whitespace-nowrap">${s.rank[1]}</span>
        <span className="text-[12px] text-parch/55 whitespace-nowrap hidden md:inline">(${s.rank[2]})</span>
        <span className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden min-w-[60px]"><span className="block h-full bg-gradient-to-r from-blood via-gold to-gold rounded-full transition-all duration-700" style=${{ width: Math.max(2, s.pct) + "%" }}></span></span>
        <span className="text-[13px] text-parch tabular-nums">%${Math.round(s.pct)}</span>
        <span className="hidden lg:flex items-center gap-3 text-[12px] text-parch/65">
          <span title="Dersler"><${Icon} n="GraduationCap" s=${14} /> ${s.nL}/4</span>
          <span title="Çözülen taşlar"><${Icon} n="Gem" s=${14} /> ${s.nStones}/${SC.stones.length}</span>
          <span title="İzlenen savaşlar"><${Icon} n="Swords" s=${14} /> ${s.nS}/${SC.battles.length}</span>
        </span>
        <${Icon} n=${open ? "ChevronUp" : "ChevronDown"} s=${16} c="text-parch/60" />
      </button>
      ${open && html`<div className="max-w-[1320px] mx-auto px-3 sm:px-5 pb-3 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-1.5">
        ${item("GraduationCap", "Akademi seviyeleri", s.nL, 4)}
        ${item("Gem", "Çözülen runik taşlar", s.nStones, SC.stones.length)}
        ${item("Swords", "İzlenen savaş animasyonları", s.nS, SC.battles.length)}
        ${item("Users", "İncelenen figürler", s.nC, SC.characters.length)}
        ${item("Feather", "Bulunan kenningler", s.nK, s.totK)}
        ${item("Library", "Kütüphanede açılan bölümler", Object.keys(p.lib || {}).length, SC.library.reduce((a, w) => a + w.sections.length, 0))}
        <div className="sm:col-span-2 lg:col-span-5 text-[12px] text-parch/50">Rütbeler: Nýsveinn → Kvæðamaðr → Skáld → Hirðskáld → Þulr. İlerleme bu tarayıcıda saklanır.</div>
      </div>`}
    </div>`;
  };

  const Emblem = () => html`<svg viewBox="0 0 420 480" className="w-full h-auto max-h-[460px] drop-shadow-2xl" role="img" aria-label="Runik yılan bandı oyulmuş taş">
    <defs>
      <linearGradient id="emg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d6860" /><stop offset="1" stopColor="#2f2d2a" /></linearGradient>
      <path id="snake" d="M120 400 C 40 330, 50 150, 150 90 C 230 45, 330 80, 345 170 C 360 260, 300 330, 220 330 C 150 330, 120 270, 140 220 C 160 170, 230 160, 255 205" />
    </defs>
    <path d="M110 40 C 190 10, 300 15, 350 60 C 400 110, 405 300, 380 400 C 365 455, 300 470, 210 470 C 120 470, 50 455, 38 390 C 20 290, 30 90, 110 40 Z" fill="url(#emg)" stroke="#1d1b19" strokeWidth="4" />
    <use href="#snake" fill="none" stroke="#8A2B2B" strokeWidth="38" strokeLinecap="round" opacity=".9" />
    <use href="#snake" fill="none" stroke="#1d1b19" strokeWidth="40" strokeLinecap="round" opacity=".25" strokeDasharray="1 0" />
    <use href="#snake" fill="none" stroke="#8A2B2B" strokeWidth="34" strokeLinecap="round" />
    <text className="font-rune" fontSize="21" fill="#f3e6cc" letterSpacing="2"><textPath href="#snake" startOffset="3%">ᚼᛅᚱᛅᛚᛏᚱ᛬ᚴᚢᚾᚢᚴᛦ᛬ᛒᛅᚦ᛬ᚴᛅᚢᚱᚢᛅ᛬ᚴᚢᛒᛚ᛬ᚦᛅᚢᛋᛁ᛬ᛅᚠᛏ᛬ᚴᚢᚱᛘ</textPath></text>
    <path d="M255 205 l 18 -6 l -6 18 z" fill="#C59B27" />
    <circle cx="112" cy="398" r="7" fill="#C59B27" />
    <g transform="translate(210 255)" stroke="#C59B27" strokeWidth="3" fill="none" opacity=".85">
      <path d="M0 -38 V 38 M-26 -14 L 0 -38 L 26 -14 M-20 16 L 0 38 L 20 16" />
    </g>
  </svg>`;

  const Home = ({ p }) => {
    const { go } = SC.UI.useNav();
    const s = score(p);
    return html`<div>
      <section className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-6 items-center py-4 sm:py-8">
        <div>
          <div className="font-rune text-gold/80 text-xl tracking-[.3em]">ᛋᚴᛅᛚᛏᛁᚴ ᚴᚢᛏᛁᛋ</div>
          <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.02] text-parch mt-1">Kuzey'in sesleri, tek bir kodekste</h1>
          <p className="text-parch/80 text-[18px] mt-4 max-w-xl">İskandinav mitolojisi, Viking krallıkları, animasyonlu savaş haritaları, tarihsel ve kozmolojik haritalar, runik taşlar ile el yazmaları ve Eski Norsça akademisi — birbirine çapraz referanslarla bağlı beş modül.</p>
          <blockquote className="mt-5 border-l-2 border-gold/60 pl-4 max-w-xl">
            <p className="font-serif italic text-2xl text-parch">Deyr fé, deyja frændr, deyr sjalfr it sama; en orðstírr deyr aldregi hveim er sér góðan getr.</p>
            <p className="text-parch/70 mt-1 text-[15px]">Sürü ölür, akrabalar ölür, kişinin kendisi de öyle ölür; ama şan asla ölmez, kendine iyi ad kazananın. — <button className="underline decoration-dotted hover:text-gold" onClick=${() => go({ t: "text", id: "havamal" })}>Hávamál 76</button></p>
          </blockquote>
          <div className="flex flex-wrap gap-2 mt-6">
            <button className="btn-gold" onClick=${() => go({ t: "char", id: "odin" })}><${Icon} n="BookOpen" s=${18} /> Kodeksi aç</button>
            <button className="btn-ghost" onClick=${() => go({ t: "battle", id: "stamford1066" })}><${Icon} n="Swords" s=${18} /> Stamford 1066'yı izle</button>
          </div>
        </div>
        <div className="max-w-[420px] mx-auto w-full"><${Emblem} /></div>
      </section>
      <section className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
        ${MODS.map((m, i) => html`<a key=${m.id} href=${"#" + m.id} className="modcard group">
          <div className="flex items-center justify-between"><span className="font-rune text-3xl text-gold/80">${m.rune}</span><span className="text-[12px] text-parch/45">Modül ${i + 1}</span></div>
          <div className="font-display text-xl text-parch mt-2 group-hover:text-gold">${m.l}</div>
          <p className="text-[14px] text-parch/70 mt-1">${m.d}</p>
          <span className="mt-auto pt-3 text-[13px] text-gold inline-flex items-center gap-1">Gir <${Icon} n="ArrowRight" s=${14} /></span>
        </a>`)}
      </section>
      <section className="parch p-5 sm:p-6 mt-6 grid md:grid-cols-[minmax(0,1fr)_auto] gap-4 items-center">
        <div>
          <div className="font-display text-2xl text-ink">Skald yolculuğun: <span className="font-serif italic text-blood">${s.rank[1]}</span> <span className="text-ink/60 text-lg">(${s.rank[2]})</span></div>
          <p className="text-ink/80 mt-1">Akademi seviyelerini geçtikçe, runik taşların tüm satırlarını çözdükçe, savaş animasyonlarını sonuna kadar izledikçe ve kenning defterini doldurdukça rütben yükselir.</p>
        </div>
        <div className="flex gap-4 text-center">
          ${[["Seviye", s.nL + "/4"], ["Taş", s.nStones + "/" + SC.stones.length], ["Savaş", s.nS + "/" + SC.battles.length], ["Kenning", s.nK + "/" + s.totK]].map(([a, b]) => html`<div key=${a}><div className="font-display text-3xl text-blood">${b}</div><div className="text-[13px] text-ink/60">${a}</div></div>`)}
        </div>
      </section>
    </div>`;
  };

  const App = ({ boot }) => {
    const [p, setP] = useState(() => ({ ...EMPTY, ...(boot.p || SC.UI.load() || {}) }));
    const readHash = () => { const h = location.hash.replace("#", ""); return MODS.some((m) => m.id === h) ? h : "home"; };
    const [mod, setMod] = useState(readHash);
    const [focus, setFocus] = useState(null);
    useEffect(() => { const f = () => { setMod(readHash()); }; addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
    useEffect(() => { SC.UI.save(p); try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ p })); } catch (_) {} }, [p]);
    const mark = useCallback((kind, key) => setP((o) => (o[kind] && o[kind][key] ? o : { ...o, [kind]: { ...(o[kind] || {}), [key]: true } })), []);
    const go = useCallback((l) => {
      const m = MOD_OF[l.t]; if (!m) return;
      setFocus({ ...l, n: Date.now() });
      if (location.hash.replace("#", "") !== m) location.hash = m; else setMod(m);
      setMod(m);
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20);
    }, []);
    useEffect(() => { if (mod === "home") setFocus(null); window.scrollTo(0, 0); }, [mod]);
    const nav = useMemo(() => ({ go }), [go]);
    const prog = useMemo(() => ({ p, mark }), [p, mark]);
    const cur = MODS.find((m) => m.id === mod);
    return html`<${SC.UI.Nav.Provider} value=${nav}><${SC.UI.Prog.Provider} value=${prog}>
      <header className="sticky top-0 z-40 bg-obsidian/95 backdrop-blur border-b border-gold/20">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-5 flex items-center gap-3 h-14">
          <a href="#" onClick=${(e) => { e.preventDefault(); history.pushState(null, "", location.pathname + location.search); setMod("home"); }} className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 grid place-items-center rounded-md bg-blood text-parch font-rune text-xl border border-gold/40">ᛋ</span>
            <span className="font-display text-lg sm:text-xl text-parch tracking-wide hidden xs:inline">Skaldic Codex</span>
          </a>
          <nav className="flex-1 flex gap-1 overflow-x-auto no-scrollbar justify-end">
            ${MODS.map((m) => html`<a key=${m.id} href=${"#" + m.id} className=${"navbtn " + (mod === m.id ? "navbtn-on" : "")} aria-current=${mod === m.id ? "page" : null}>
              <${Icon} n=${m.i} s=${18} /><span className="hidden lg:inline">${m.l}</span><span className="hidden sm:inline lg:hidden">${m.s}</span><span className="sr-only sm:hidden">${m.l}</span></a>`)}
          </nav>
        </div>
        <${ProgressBar} p=${p} />
      </header>
      <main className="max-w-[1320px] mx-auto px-3 sm:px-5 py-6 sm:py-8">
        ${cur ? html`<${cur.C} focus=${focus} />` : html`<${Home} p=${p} />`}
      </main>
      <footer className="border-t border-gold/15 mt-10">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-5 py-6 text-[13px] text-parch/55 grid md:grid-cols-2 gap-3">
          <p>Birincil kaynaklar: Şiirsel Edda (Codex Regius), Snorri Sturluson'un Nesir Edda'sı ve Heimskringla'sı, Anglo-Sakson Kroniği, Annales Bertiniani, İzlanda sagaları ve Samnordisk runtextdatabas imzalı runik yazıtlar (DR, Ög, Öl).</p>
          <p className="md:text-right">Eski Norsça normalize yazımla verilmiştir. Savaş animasyonlarındaki sayılar kaynaklara dayalı tahminlerdir. <span className="font-rune text-gold/70">ᚼᛅᛁᛚ᛫ᚢᛁᛋ</span></p>
        </div>
      </footer>
    <//><//>`;
  };

  const start = (data) => {
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(html`<${App} boot=${data || {}} />`);
    const l = document.getElementById("loading"); if (l) l.remove();
  };
  try {
    const hot = window.claude && window.claude.hot;
    if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
  } catch (e) { start({}); }
}
