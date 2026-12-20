// MODÜL 4b — Kütüphane: Şiirsel Edda ve sagalar, parça parça Eski Norsça · İngilizce · Türkçe
{
  const { useState, useEffect, useMemo, useRef } = React;
  const { html, Icon } = SC.UI;
  const M = (SC.M = SC.M || {});
  const CACHE = (SC.libCache = SC.libCache || {});
  const POS_KEY = "skaldic-lib-pos";
  const loadPos = () => { try { return JSON.parse(localStorage.getItem(POS_KEY)) || {}; } catch (_) { return {}; } };
  const savePos = (o) => { try { localStorage.setItem(POS_KEY, JSON.stringify(o)); } catch (_) {} };
  const COLS = { on: "Eski Norsça", en: "İngilizce", tr: "Türkçe" };
  const fold = (s) => (s || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ǫ/g, "o").replace(/[ðþ]/g, (c) => (c === "ð" ? "d" : "th")).replace(/æ/g, "ae").replace(/œ|ø/g, "o");

  const fetchWork = async (id, onProg) => {
    if (CACHE[id]) return CACHE[id];
    const res = await fetch("library/" + id + ".json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    let txt;
    if (res.body && res.body.getReader) {
      const rd = res.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onProg(got); }
      const all = new Uint8Array(got); let o = 0; for (const p of parts) { all.set(p, o); o += p.length; }
      txt = new TextDecoder("utf-8").decode(all);
    } else txt = await res.text();
    return (CACHE[id] = JSON.parse(txt));
  };

  const Seg = ({ s, cols, kind, hl }) => {
    const lines = (arr) => arr.map((l, i) => html`<div key=${i}>${l}</div>`);
    const show = cols.filter((c) => c !== "on" || kind === "verse");
    const cell = (c) => {
      const v = s[c];
      const base = c === "on" ? "vellum text-[#2b1d12] font-serif text-[19px] leading-[1.5]" : c === "en" ? "bg-[#1b1e24] text-parch/90 text-[16px] leading-[1.7]" : "parch-flat text-ink text-[16px] leading-[1.7]";
      return html`<div key=${c} className=${"p-4 sm:p-5 min-w-0 " + base}>
        <div className=${"text-[11px] font-semibold mb-1 " + (c === "en" ? "text-gold/70" : c === "on" ? "text-blood/80" : "text-ink/50")}>${COLS[c]}</div>
        ${v && v.length ? (s.t === "pr" || kind === "prose" ? html`<p>${v.join(" ")}</p>` : lines(v))
          : html`<p className=${"italic text-[14px] " + (c === "en" ? "text-parch/40" : "text-ink/45")}>${c === "tr" ? "Türkçe çevirisi sırada." : "Bu parça bu dilde yok."}</p>`}
      </div>`;
    };
    return html`<article id=${"seg-" + s.k} className=${"rounded-lg overflow-hidden shadow-lg border " + (hl ? "border-gold ring-2 ring-gold/50" : "border-white/5")}>
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-black/40 text-[12px] text-parch/60">
        <span>${s.t === "st" ? "Kıta " + s.n : s.t === "v" ? "Şiir · paragraf " + s.n : kind === "verse" ? "Nesir" : "Paragraf " + s.n}</span>
        ${s.tr ? html`<span className="text-gold/80 flex items-center gap-1"><${Icon} n="Languages" s=${13} /> TR</span>` : null}
      </div>
      <div className="grid" style=${{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>${show.map(cell)}</div>
      ${s.nt && s.nt.length ? html`<details className="bg-black/30 px-4 py-2 text-[14px] text-parch/75">
        <summary className="cursor-pointer text-gold/80 text-[13px]">Pettit'in notları (${s.nt.length})</summary>
        <ol className="list-decimal pl-5 mt-2 space-y-1">${s.nt.map((n, i) => html`<li key=${i}>${n}</li>`)}</ol>
      </details>` : null}
    </article>`;
  };

  M.Library = ({ focus }) => {
    const { mark } = SC.UI.useProg();
    const pos0 = useMemo(loadPos, []);
    const [wid, setWid] = useState(pos0.w || "edda");
    const meta = SC.library.find((w) => w.id === wid);
    const [sid, setSid] = useState(pos0.s && pos0.w === wid ? pos0.s : meta.sections[0].id);
    const [data, setData] = useState(CACHE[wid] || null);
    const [prog, setProg] = useState(0);
    const [err, setErr] = useState(null);
    const [cols, setCols] = useState(pos0.c || ["on", "en", "tr"]);
    const [q, setQ] = useState("");
    const [hits, setHits] = useState(null);
    const [hl, setHl] = useState(null);
    const [locked, setLocked] = useState(null);
    const top = useRef(null);

    useEffect(() => { if (focus && focus.t === "lib") { const m = SC.library.find((w) => w.id === focus.id); if (m) { setLocked(null); setWid(m.id); setSid(focus.sec || m.sections[0].id); } } }, [focus]);
    useEffect(() => {
      let live = true; setErr(null); setHits(null);
      if (CACHE[wid]) { setData(CACHE[wid]); return; }
      setData(null); setProg(0);
      fetchWork(wid, (b) => live && setProg(b)).then((d) => live && setData(d)).catch((e) => live && setErr(String(e.message || e)));
      return () => { live = false; };
    }, [wid]);
    useEffect(() => { savePos({ w: wid, s: sid, c: cols }); mark("lib", wid + ":" + sid); }, [wid, sid, cols]);

    const secIdx = meta.sections.findIndex((s) => s.id === sid);
    const sec = data && data.id === wid ? data.sections.find((s) => s.id === sid) || data.sections[0] : null;
    const go = (i) => { const s = meta.sections[i]; if (s) { setSid(s.id); setHl(null); setTimeout(() => top.current && top.current.scrollIntoView({ behavior: "smooth", block: "start" }), 30); } };
    const pickWork = (id) => { const m = SC.library.find((w) => w.id === id); setLocked(null); setWid(id); setSid(m.sections[0].id); setQ(""); setHits(null); };
    const toggle = (c) => setCols(cols.includes(c) ? (cols.length > 1 ? cols.filter((x) => x !== c) : cols) : ["on", "en", "tr"].filter((x) => x === c || cols.includes(x)));
    const search = (e) => {
      e.preventDefault(); if (!sec || q.trim().length < 2) { setHits(null); return; }
      const f = fold(q.trim()), out = [];
      for (const s of data.sections) for (const g of s.segs) {
        const hay = [g.on, g.en, g.tr].filter(Boolean).map((a) => a.join(" ")).join(" \u2016 ");
        const i = fold(hay).indexOf(f);
        if (i >= 0) { out.push({ sid: s.id, st: s.title, k: g.k, snip: hay.slice(Math.max(0, i - 60), i + 90) }); if (out.length >= 60) break; }
      }
      setHits(out);
    };
    const jump = (h) => { setSid(h.sid); setHl(h.k); setTimeout(() => { const el = document.getElementById("seg-" + h.k); el && el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80); };
    const totals = (w) => { const n = w.sections.reduce((a, s) => a + s.n, 0), t = w.sections.reduce((a, s) => a + s.tr, 0); return { n, t }; };
    const groups = meta.kind === "verse" ? [...new Set(meta.sections.map((s) => s.g))] : [null];
    const tt = totals(meta);

    return html`<div className="grid lg:grid-cols-[280px_minmax(0,1fr)] gap-5">
      <nav className="space-y-2">
        <div className="text-[12px] text-parch/55 px-1">Eserler</div>
        ${SC.library.map((w) => { const t = totals(w); return html`<button key=${w.id} onClick=${() => pickWork(w.id)} className=${"w-full text-left rounded-lg border px-3 py-2.5 " + (w.id === wid && !locked ? "border-gold bg-gold/10" : "border-white/10 hover:border-gold/40")}>
          <div className="font-serif italic text-lg text-parch leading-tight">${w.title}</div>
          <div className="text-[12px] text-parch/55">${w.on}</div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-gold" style=${{ width: Math.max(1, (t.t / t.n) * 100) + "%" }}></div></div>
          <div className="text-[11px] text-parch/50 mt-0.5">${t.n.toLocaleString("tr-TR")} parça · Türkçe ${t.t.toLocaleString("tr-TR")}</div>
        </button>`; })}
        <div className="text-[12px] text-parch/55 px-1 pt-3">Telifli çeviriler (eklenmedi)</div>
        ${SC.libraryLocked.map((w) => html`<button key=${w.id} onClick=${() => setLocked(w)} className=${"w-full text-left rounded-lg border border-dashed px-3 py-2 " + (locked && locked.id === w.id ? "border-blood bg-blood/10" : "border-white/15 hover:border-blood/50")}>
          <div className="flex items-center gap-1.5 text-parch/80"><${Icon} n="Lock" s=${13} /> <span className="font-serif italic">${w.title}</span></div>
        </button>`)}
      </nav>

      ${locked ? html`<div className="parch p-6 self-start">
          <div className="text-[12px] text-blood font-semibold flex items-center gap-1"><${Icon} n="Lock" s=${14} /> Telif nedeniyle metin eklenmedi</div>
          <h3 className="font-display text-3xl text-ink mt-1">${locked.title}</h3>
          <div className="font-serif italic text-xl text-ink/70">${locked.on}</div>
          <dl className="mt-4 space-y-3 text-ink/90">
            <div><dt className="text-[13px] text-ink/55">Yüklenen baskı</dt><dd>${locked.src}</dd></div>
            <div><dt className="text-[13px] text-ink/55">Durum</dt><dd>${locked.why}</dd></div>
            <div><dt className="text-[13px] text-ink/55">Önerilen kaynak</dt><dd>${locked.alt}</dd></div>
          </dl>
          <p className="text-[14px] text-ink/65 mt-4">Kamu malı bir baskının PDF'i yüklenirse bu eser de aynı üç sütunlu düzende eklenebilir.</p>
        </div>`
      : html`<div ref=${top} className="min-w-0 scroll-mt-28">
        <header className="mb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-3xl text-gold">${meta.title}</h3>
            <span className="text-[13px] text-parch/55">${tt.n.toLocaleString("tr-TR")} parça · Türkçe ${tt.t ? (tt.t / tt.n < 0.01 ? "%1’den az" : "%" + Math.round((tt.t / tt.n) * 100)) : "henüz yok"}</span>
          </div>
          <div className="text-parch/70 text-[14px]">${meta.src} · <span className="text-parch/55">${meta.lic}</span>${meta.url ? html` · <a className="underline decoration-dotted hover:text-gold" href=${meta.url} target="_blank" rel="noopener">kaynak</a>` : null}</div>
          <p className="text-parch/65 text-[14px] mt-1 max-w-3xl">${meta.note}</p>
        </header>

        <div className="iron rounded-lg p-3 mb-4 flex flex-col gap-3 lg:sticky lg:top-[100px] z-20">
          <div className="flex flex-wrap items-center gap-2">
            <button className="iconbtn !w-10 !h-10 border border-white/10" aria-label="Önceki bölüm" disabled=${secIdx <= 0} onClick=${() => go(secIdx - 1)}><${Icon} n="ChevronLeft" s=${18} /></button>
            <select aria-label="Bölüm seç" className="field flex-1 min-w-[180px]" value=${sid} onChange=${(e) => { setSid(e.target.value); setHl(null); }}>
              ${groups.map((g) => { const items = meta.sections.filter((s) => !g || s.g === g).map((s) => html`<option key=${s.id} value=${s.id}>${s.title}${s.tt ? " — " + s.tt : ""}${s.tr ? (s.tr >= s.n ? "  ✓ TR" : "  · TR " + s.tr + "/" + s.n) : ""}</option>`);
                return g ? html`<optgroup key=${g} label=${g}>${items}</optgroup>` : items; })}
            </select>
            <button className="iconbtn !w-10 !h-10 border border-white/10" aria-label="Sonraki bölüm" disabled=${secIdx >= meta.sections.length - 1} onClick=${() => go(secIdx + 1)}><${Icon} n="ChevronRight" s=${18} /></button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            ${meta.cols.map((c) => html`<button key=${c} onClick=${() => toggle(c)} aria-pressed=${cols.includes(c)} className=${"pill " + (cols.includes(c) ? "pill-on" : "")}>${cols.includes(c) ? html`<${Icon} n="Eye" s=${14} />` : html`<${Icon} n="EyeOff" s=${14} />`} ${COLS[c]}</button>`)}
            <form onSubmit=${search} className="flex gap-1 ml-auto min-w-[220px] flex-1 sm:flex-none">
              <input className="field flex-1" placeholder="Eserde ara (ör. Freyja, hammer, çekiç)" value=${q} onInput=${(e) => setQ(e.target.value)} />
              <button className="btn-ghost !px-3" aria-label="Ara"><${Icon} n="Search" s=${16} /></button>
            </form>
          </div>
        </div>

        ${hits && html`<div className="iron rounded-lg p-3 mb-4">
          <div className="flex justify-between text-[13px] text-parch/65 mb-2"><span>${hits.length ? hits.length + (hits.length >= 60 ? "+" : "") + " sonuç" : "Sonuç yok"}</span><button className="underline" onClick=${() => setHits(null)}>Kapat</button></div>
          <ul className="max-h-72 overflow-y-auto divide-y divide-white/5">${hits.map((h, i) => html`<li key=${i}><button className="w-full text-left py-1.5 hover:bg-white/5 px-1" onClick=${() => jump(h)}>
            <div className="text-[12px] text-gold/80">${h.st} · ${h.k}</div><div className="text-[14px] text-parch/80 truncate">…${h.snip}…</div></button></li>`)}</ul>
        </div>`}

        ${err ? html`<div className="parch p-5 text-ink">Metin yüklenemedi (${err}). Sayfayı yenilemeyi dene.</div>`
        : !sec ? html`<div className="iron rounded-lg p-8 text-center text-parch/75"><div className="font-rune text-3xl text-gold/80">ᛚᛁᛋ</div>Kodeks açılıyor… ${prog ? Math.round(prog / 1024).toLocaleString("tr-TR") + " KB" : ""}</div>`
        : html`<div>
            <h4 className="font-display text-2xl text-parch mb-1">${sec.title}</h4>
            ${sec.tt ? html`<div className="font-serif italic text-lg text-parch/70 mb-3">${sec.tt}</div>` : null}
            ${meta.kind === "prose" && cols.includes("on") ? html`<p className="text-[13px] text-parch/50 mb-3">Eski Norsça sütunu bu eser için yok; yalnızca İngilizce ve Türkçe gösteriliyor.</p>` : null}
            <div className="space-y-4">${sec.segs.map((s) => html`<${Seg} key=${s.k} s=${s} cols=${cols} kind=${meta.kind} hl=${hl === s.k} />`)}</div>
            <div className="flex justify-between mt-6">
              <button className="btn-ghost" disabled=${secIdx <= 0} onClick=${() => go(secIdx - 1)}><${Icon} n="ChevronLeft" s=${16} /> Önceki</button>
              <button className="btn-gold" disabled=${secIdx >= meta.sections.length - 1} onClick=${() => go(secIdx + 1)}>Sonraki <${Icon} n="ChevronRight" s=${16} /></button>
            </div>
          </div>`}
      </div>`}
    </div>`;
  };
}
