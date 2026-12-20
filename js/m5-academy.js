// MODÜL 5 — Futhark Laboratuvarı ve Eski Norsça Akademisi
{
  const { useState, useEffect } = React;
  const { html, Icon, Tabs, Section } = SC.UI;
  const M = (SC.M = SC.M || {});

  const Copy = ({ text }) => {
    const [ok, setOk] = useState(false);
    return html`<button className="iconbtn" aria-label="Kopyala" onClick=${async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1400); } catch (_) {} }}>
      <${Icon} n=${ok ? "Check" : "Copy"} s=${15} /></button>`;
  };

  const Lab = ({ focusRune }) => {
    const [txt, setTxt] = useState("Haraldr konungr");
    const [mode, setMode] = useState("toRunes");
    const [single, setSingle] = useState(true);
    const [tbl, setTbl] = useState("elder");
    const [sel, setSel] = useState(null);
    useEffect(() => { if (focusRune) { setTbl("younger"); setSel(SC.younger.findIndex((r) => r.t === focusRune)); } }, [focusRune]);
    const outs = mode === "toRunes"
      ? [
          { l: "Elder Futhark (24 rün, y. 150–800)", v: SC.UI.toElder(txt) },
          { l: "Younger Futhark — Uzun Dal (Danimarka rünleri)", v: SC.UI.toYounger(txt, "lb", single) },
          { l: "Younger Futhark — Kısa Dal (İsveç-Norveç ‘Rök’ rünleri)", v: SC.UI.toYounger(txt, "st", single) }
        ]
      : [{ l: "Latin transliterasyon", v: SC.UI.fromRunes(txt), latin: true }];
    const rows = tbl === "elder" ? SC.elder : SC.younger;
    const cur = sel != null && rows[sel];
    const poem = cur && SC.poems[cur.poem];
    const keyboard = tbl === "elder" ? SC.elder.map((r) => r.r) : SC.younger.map((r) => r.lb);
    return html`<div className="grid xl:grid-cols-2 gap-5">
      <div className="iron rounded-lg p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="font-display text-xl text-gold">Çift yönlü dönüştürücü</h4>
          <div className="flex rounded-lg border border-gold/30 overflow-hidden text-[14px]">
            <button className=${"px-3 py-1.5 " + (mode === "toRunes" ? "bg-gold text-obsidian" : "text-parch/80")} onClick=${() => { setMode("toRunes"); setTxt("Haraldr konungr"); }}>Latin → Rün</button>
            <button className=${"px-3 py-1.5 " + (mode === "toLatin" ? "bg-gold text-obsidian" : "text-parch/80")} onClick=${() => { setMode("toLatin"); setTxt("ᚼᛅᚱᛅᛚᛏᚱ᛫ᚴᚢᚾᚢᚴᛦ"); }}>Rün → Latin</button>
          </div>
        </div>
        <label htmlFor="lab-in" className="text-[13px] text-parch/70">${mode === "toRunes" ? "Metnini yaz (Türkçe ya da Eski Norsça)" : "Rünleri yapıştır ya da aşağıdaki klavyeyi kullan"}</label>
        <textarea id="lab-in" rows="3" className=${"field w-full mt-1 " + (mode === "toLatin" ? "font-rune text-2xl" : "text-lg")} value=${txt} onInput=${(e) => setTxt(e.target.value)}></textarea>
        ${mode === "toLatin" && html`<div className="flex flex-wrap gap-1 mt-2">${[...new Set([...keyboard, "᛫"])].map((r) => html`<button key=${r} className="runekey" onClick=${() => setTxt(txt + r)}>${r}</button>`)}
          <button className="runekey !w-auto px-2 text-[13px] font-sans" onClick=${() => setTxt(txt.slice(0, -1))}>Sil</button></div>`}
        ${mode === "toRunes" && html`<label className="flex items-center gap-2 text-[14px] text-parch/80 mt-2"><input type="checkbox" checked=${single} onChange=${(e) => setSingle(e.target.checked)} className="accent-gold w-4 h-4" /> Runik yazım geleneği: Younger Futhark'ta çift harfleri tek yaz</label>`}
        <div className="space-y-3 mt-4">
          ${outs.map((o) => html`<div key=${o.l} className="rounded-lg bg-black/30 border border-white/5 p-3">
            <div className="flex items-center justify-between text-[13px] text-parch/65"><span>${o.l}</span><${Copy} text=${o.v} /></div>
            <div className=${(o.latin ? "font-mono text-xl" : "font-rune text-3xl") + " text-parch break-words leading-relaxed min-h-[2.2rem]"}>${o.v || html`<span className="text-parch/30">—</span>`}</div>
          </div>`)}
        </div>
        <p className="text-[13px] text-parch/55 mt-3">Younger Futhark'ın yalnızca 16 işareti vardır: bir rün birden çok sesi karşılar (ᚢ = u, o, ö, ü, w; ᛏ = t, d; ᚴ = k, g). Kelime aralarına ᛫ ayırıcısı konur. ‘th’ ve ‘þ’ → ᚦ.</p>
      </div>
      <div className="iron rounded-lg p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 className="font-display text-xl text-gold">Rün tablosu</h4>
          <div className="flex gap-1">
            <button className=${"pill " + (tbl === "elder" ? "pill-on" : "")} onClick=${() => { setTbl("elder"); setSel(null); }}>Elder (24)</button>
            <button className=${"pill " + (tbl === "younger" ? "pill-on" : "")} onClick=${() => { setTbl("younger"); setSel(null); }}>Younger (16)</button>
          </div>
        </div>
        <div className=${"grid gap-1.5 " + (tbl === "elder" ? "grid-cols-6 sm:grid-cols-8" : "grid-cols-4 sm:grid-cols-8")}>
          ${rows.map((r, i) => html`<button key=${i} onClick=${() => setSel(i)} className=${"runecell " + (sel === i ? "runecell-on" : "")}>
            <span className="font-rune text-3xl leading-none">${r.r || r.lb}${r.st && r.st !== r.lb ? html`<span className="text-xl opacity-60 ml-1">${r.st}</span>` : null}</span>
            <span className="text-[12px] mt-1">${r.t}</span>
          </button>`)}
        </div>
        ${cur ? html`<div className="parch p-4 mt-4">
            <div className="flex items-start gap-4">
              <div className="font-rune text-6xl text-blood leading-none">${cur.r || cur.lb}</div>
              <div className="min-w-0">
                <div className="font-serif italic text-2xl text-ink leading-tight">${cur.n}${cur.pg ? html`<span className="text-ink/55 text-lg not-italic"> · ${cur.pg}</span>` : null}</div>
                <div className="text-ink/85">Anlamı: ${cur.m}</div>
                <div className="text-ink/70 text-[14px]">Ses değeri: ${cur.ipa || cur.snd} · Transliterasyon: <b>${cur.t}</b>${cur.st ? html` · Kısa dal: <span className="font-rune text-lg">${cur.st}</span>` : null}</div>
              </div>
            </div>
            ${poem && html`<blockquote className="mt-3 border-l-4 border-blood/60 pl-3">
              <div className="text-[12px] text-ink/55">${poem.src}</div>
              <p className="font-serif italic text-lg text-ink">${poem.on}</p>
              <p className="text-ink/80">${poem.tr}</p>
            </blockquote>`}
          </div>`
        : html`<p className="text-parch/65 mt-4">Bir rüne tıkla: adı, anlamı, ses değeri ve orijinal rün şiiri kıtası açılır. Elder Futhark adları Proto-Germence yeniden kurulmuştur; İskandinav şiiri olmayan rünler için Eski İngilizce Rün Şiiri verilir.</p>`}
      </div>
    </div>`;
  };

  const Table = ({ t }) => html`<div className="overflow-x-auto my-3"><table className="w-full text-[15px] border-collapse">
    <thead><tr>${t.head.map((h) => html`<th key=${h} className="text-left font-semibold text-ink border-b-2 border-ink/25 px-2 py-1.5 whitespace-nowrap">${h}</th>`)}</tr></thead>
    <tbody>${t.rows.map((r, i) => html`<tr key=${i} className="odd:bg-ink/[.04]">${r.map((c, j) => html`<td key=${j} className=${"px-2 py-1.5 border-b border-ink/10 text-ink/90 " + (j === 0 ? "font-serif italic text-[17px]" : "")}>${c}</td>`)}</tr>`)}</tbody>
  </table></div>`;

  const Quiz = ({ lv }) => {
    const { p, mark } = SC.UI.useProg();
    const [ans, setAns] = useState({});
    const [checked, setChecked] = useState(false);
    useEffect(() => { setAns({}); setChecked(false); }, [lv.id]);
    const clean = (s) => (s || "").trim().toLocaleLowerCase("tr").normalize("NFC");
    const right = (q, i) => q.type === "mc" ? ans[i] === q.a : q.a.some((a) => clean(a) === clean(ans[i]));
    const score = lv.quiz.filter((q, i) => right(q, i)).length;
    const check = () => { setChecked(true); if (score >= 4) mark("lessons", lv.id); };
    return html`<div className="parch p-5 sm:p-6 mt-5">
      <div className="flex items-center justify-between gap-2"><h4 className="font-display text-2xl text-ink">Seviye ${lv.id} sınavı</h4>${p.lessons && p.lessons[lv.id] && html`<span className="chip !bg-fjord/15 !text-fjord"><${Icon} n="Award" s=${14} /> Tamamlandı</span>`}</div>
      <p className="text-ink/70 text-[14px]">Seviyeyi tamamlamak için 5 sorudan en az 4'ünü doğru yanıtla.</p>
      <ol className="space-y-4 mt-3">
        ${lv.quiz.map((q, i) => {
          const ok = checked && right(q, i), bad = checked && !right(q, i);
          return html`<li key=${i} className=${"rounded-lg border p-3 " + (ok ? "border-fjord/60 bg-fjord/5" : bad ? "border-blood/50 bg-blood/5" : "border-ink/15")}>
            <div className="text-ink font-medium">${i + 1}. ${q.q}</div>
            ${q.type === "mc"
              ? html`<div className="grid sm:grid-cols-2 gap-1.5 mt-2">${q.o.map((o, j) => html`<label key=${j} className=${"flex items-start gap-2 rounded px-2 py-1.5 cursor-pointer " + (ans[i] === j ? "bg-ink/10" : "hover:bg-ink/5")}>
                  <input type="radio" name=${"q" + lv.id + "-" + i} className="mt-1 accent-[#8A2B2B]" checked=${ans[i] === j} onChange=${() => { setAns({ ...ans, [i]: j }); setChecked(false); }} />
                  <span className=${"text-ink/90 " + (/[þðǫæø]/.test(o) || /\.$/.test(o) ? "font-serif text-[17px]" : "")}>${o}</span></label>`)}</div>`
              : html`<div className="mt-2 flex flex-wrap items-center gap-2"><input className="field-ink w-48" value=${ans[i] || ""} placeholder="yanıtın…" onInput=${(e) => { setAns({ ...ans, [i]: e.target.value }); setChecked(false); }} />${q.hint && html`<span className="text-[13px] text-ink/55">${q.hint}</span>`}</div>`}
            ${bad && html`<div className="text-[14px] text-blood mt-1">Doğru yanıt: ${q.type === "mc" ? q.o[q.a] : q.a[0]}</div>`}
          </li>`;
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button className="btn-ink" onClick=${check}><${Icon} n="CheckCheck" s=${16} /> Yanıtları kontrol et</button>
        ${checked && html`<span className=${"font-medium " + (score >= 4 ? "text-fjord" : "text-blood")}>${score} / ${lv.quiz.length} doğru — ${score >= 4 ? "Seviye tamamlandı!" : "Tekrar dene."}</span>`}
      </div>
    </div>`;
  };

  const Academy = () => {
    const { p } = SC.UI.useProg();
    const [lid, setLid] = useState(1);
    const lv = SC.levels.find((l) => l.id === lid);
    return html`<div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-5">
      <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2">
        ${SC.levels.map((l) => html`<button key=${l.id} onClick=${() => setLid(l.id)} className=${"text-left rounded-lg border px-3 py-2.5 min-w-[210px] lg:min-w-0 " + (l.id === lid ? "border-gold bg-gold/10" : "border-white/10 hover:border-gold/40")}>
          <div className="flex items-center justify-between"><span className="text-[12px] text-gold/80">Seviye ${l.id}</span>${p.lessons && p.lessons[l.id] && html`<${Icon} n="Award" s=${15} c="text-gold" />`}</div>
          <div className="text-parch leading-tight">${l.title}</div><div className="font-serif italic text-parch/60">${l.on}</div></button>`)}
      </nav>
      <article>
        <div className="parch p-5 sm:p-7">
          <div className="text-[12px] text-blood font-semibold">Seviye ${lv.id} / 4</div>
          <h3 className="font-display text-3xl text-ink">${lv.title}</h3>
          <div className="font-serif italic text-xl text-ink/70">${lv.on}</div>
          <p className="text-ink/90 mt-3 leading-relaxed text-[17px]">${lv.intro}</p>
          ${lv.sections.map((s) => html`<section key=${s.h} className="mt-6">
            <h4 className="font-display text-xl text-blood">${s.h}</h4>
            ${s.p && html`<p className="text-ink/90 leading-relaxed mt-1">${s.p}</p>`}
            ${s.table && html`<${Table} t=${s.table} />`}
          </section>`)}
        </div>
        <${Quiz} lv=${lv} />
      </article>
    </div>`;
  };

  const Kenning = () => {
    const { p, mark } = SC.UI.useProg();
    const K = SC.kenParts;
    const TG = { haf: "denizin", hval: "balinaların", sverd: "kılıçların", odinn: "Odin'in", freyja: "Freyja'nın", ymir: "Ymir'in", sif: "Sif'in", heimdallr: "Heimdall'ın", hrafn: "kuzgunların", ben: "yaraların" };
    const TP = { hestr: "atı", vegr: "yolu", gnyr: "gümbürtüsü", mjodr: "meyi", tar: "gözyaşı", hauss: "kafatası", blod: "kanı", haddr: "saçı", sverd: "kılıcı", verdr: "öğünü", sjor: "denizi", vidr: "ağacı", sveiti: "teri", vedr: "fırtınası" };
    const [d, setD] = useState("haf");
    const [b, setB] = useState("hestr");
    const det = K.det.find((x) => x.id === d), base = K.base.find((x) => x.id === b);
    const key = d + "+" + b, hit = K.known[key];
    useEffect(() => { if (hit) mark("kennings", key); }, [key]);
    const phrase = det.gen + " " + base.on;
    const found = Object.keys(K.known);
    return html`<div className="grid xl:grid-cols-[minmax(0,1fr)_360px] gap-5">
      <div className="iron rounded-lg p-4 sm:p-6">
        <h4 className="font-display text-xl text-gold">Kenning Atölyesi</h4>
        <p className="text-parch/75 mt-1">Bir <b className="text-parch">belirleyici</b> (genitif halinde: ‘…in’) ve bir <b className="text-parch">temel sözcük</b> seç. Skaldlar gibi kendi eğretilemeni kur ve çözümünü gör.</p>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <div>
            <div className="text-[13px] text-parch/65 mb-1">Belirleyici (genitif)</div>
            <div className="flex flex-wrap gap-1.5">${K.det.map((x) => html`<button key=${x.id} onClick=${() => setD(x.id)} className=${"kpart " + (d === x.id ? "kpart-on" : "")}><span className="font-serif italic text-lg">${x.gen}</span><span className="text-[12px] opacity-70">${x.tr}</span></button>`)}</div>
          </div>
          <div>
            <div className="text-[13px] text-parch/65 mb-1">Temel sözcük</div>
            <div className="flex flex-wrap gap-1.5">${K.base.map((x) => html`<button key=${x.id} onClick=${() => setB(x.id)} className=${"kpart " + (b === x.id ? "kpart-on" : "")}><span className="font-serif italic text-lg">${x.on}</span><span className="text-[12px] opacity-70">${x.tr}</span></button>`)}</div>
          </div>
        </div>
        <div className="parch p-5 mt-5 text-center">
          <div className="font-serif italic text-4xl text-ink">${phrase}</div>
          <div className="font-rune text-2xl text-blood/80 mt-1">${SC.UI.toYounger(phrase, "lb", true)}</div>
          <div className="text-ink/75 mt-1">Harfiyen: “${TG[d]} ${TP[b]}”</div>
          ${hit ? html`<div className="mt-3">
              <div className="text-[13px] text-ink/60">Çözüm</div>
              <div className="font-display text-3xl text-blood">${hit.r}</div>
              <div className=${"inline-flex items-center gap-1 text-[13px] mt-1 " + (hit.att ? "text-fjord" : "text-ink/60")}><${Icon} n=${hit.att ? "BookMarked" : "Lightbulb"} s=${14} /> ${hit.att ? "Kaynaklarda geçen kenning" : "Skaldik kalıba uygun yeni kenning"}</div>
              <p className="text-ink/85 mt-2 max-w-xl mx-auto">${hit.n}</p>
            </div>`
          : html`<div className="mt-3 text-ink/80 max-w-xl mx-auto">
              <div className="font-display text-xl text-ink/70">Çözülemeyen eğretileme</div>
              <p className="mt-1">${K.categories[b] || "Bu temel sözcük için yerleşik bir kalıp yok."} Belirleyiciyi değiştirerek anlamlı bir kenning kurmayı dene.</p>
            </div>`}
        </div>
      </div>
      <aside className="parch p-5 self-start">
        <div className="font-display text-xl text-ink">Kenning defteri</div>
        <p className="text-ink/70 text-[14px]">Atölyede bulunabilecek ${found.length} çözümlü birleşim var. Bulduklarını burada topla.</p>
        <ul className="mt-3 space-y-1.5">${found.map((k) => { const [dd, bb] = k.split("+"); const D = K.det.find((x) => x.id === dd), B = K.base.find((x) => x.id === bb); const got = p.kennings && p.kennings[k];
          return html`<li key=${k} className="flex items-center justify-between gap-2 text-[15px]">
            <button className="font-serif italic text-lg text-ink hover:text-blood text-left" onClick=${() => { setD(dd); setB(bb); }}>${got ? D.gen + " " + B.on : "? ? ?"}</button>
            <span className=${got ? "text-blood font-medium" : "text-ink/35"}>${got ? K.known[k].r : "bulunmadı"}</span></li>`; })}</ul>
      </aside>
    </div>`;
  };

  M.Academy = ({ focus }) => {
    const [tab, setTab] = useState("lab");
    useEffect(() => { if (focus && focus.t === "rune") setTab("lab"); }, [focus]);
    return html`<section>
      <${Section} title="Futhark Laboratuvarı ve Eski Norsça Akademisi" on="Rúnasmiðja ok skóli norrœnnar tungu" sub="Metnini rünlere dök, rün şiirlerini oku, Eski Norsçayı fonolojiden skaldik şiire dört seviyede öğren ve kendi kenningini kur." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[{ id: "lab", l: "Futhark Laboratuvarı", i: "Hammer" }, { id: "acad", l: "Akademi (4 Seviye)", i: "GraduationCap" }, { id: "ken", l: "Kenning Atölyesi", i: "Feather" }]} />
      ${tab === "lab" ? html`<${Lab} focusRune=${focus && focus.t === "rune" ? focus.id : null} />` : tab === "acad" ? html`<${Academy} />` : html`<${Kenning} />`}
    </section>`;
  };
}
