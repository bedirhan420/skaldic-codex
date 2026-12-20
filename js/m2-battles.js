// MODÜL 2 — Edda Olayları ve Taktik Savaş / Yağma Simülasyonları
{
  const { useState, useEffect, useRef } = React;
  const { html, Icon, Tabs, Section, Bar, CharLink } = SC.UI;
  const M = (SC.M = SC.M || {});

  // ── Edda kronolojisi ──
  const Chronology = ({ focusId }) => {
    const [sel, setSel] = useState(focusId || "creation");
    const [step, setStep] = useState(0);
    useEffect(() => { if (focusId) setSel(focusId); }, [focusId]);
    useEffect(() => { setStep(0); }, [sel]);
    const ev = SC.events.find((e) => e.id === sel);
    const phases = [...new Set(SC.events.map((e) => e.phase))];
    return html`<div className="grid lg:grid-cols-[300px_minmax(0,1fr)] gap-5">
      <nav className="relative">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gold/30"></div>
        ${phases.map((ph) => html`<div key=${ph} className="mb-2">
          <div className="text-[12px] tracking-wide text-gold/80 pl-10 py-1">${ph}</div>
          ${SC.events.filter((e) => e.phase === ph).map((e) => html`<button key=${e.id} onClick=${() => setSel(e.id)}
            className=${"relative flex items-start gap-3 w-full text-left py-1.5 pr-2 rounded hover:bg-white/5 " + (e.id === sel ? "bg-white/5" : "")}>
            <span className=${"relative z-10 mt-0.5 w-[31px] h-[31px] shrink-0 grid place-items-center rounded-full border text-[13px] font-display " + (e.id === sel ? "bg-gold text-obsidian border-gold" : "bg-obsidian border-gold/40 text-gold")}>${e.n}</span>
            <span><span className="block text-parch leading-snug">${e.title}</span><span className="block font-serif italic text-parch/60">${e.on}</span></span>
          </button>`)}
        </div>`)}
      </nav>
      <article className="parch p-5 sm:p-7">
        <div className="text-[12px] text-blood font-semibold">${ev.phase} · Kaynak: ${ev.src}</div>
        <h3 className="font-display text-3xl text-ink leading-tight mt-1">${ev.title}</h3>
        <div className="font-serif italic text-xl text-ink/75 mb-3">${ev.on}</div>
        <p className="text-ink/90 leading-relaxed text-[17px]">${ev.text}</p>
        ${ev.steps && html`<div className="mt-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="font-display text-lg text-ink">Völuspá'ya göre Ragnarök akışı</div>
            <div className="text-[13px] text-ink/60">Adım ${step + 1} / ${ev.steps.length}</div>
          </div>
          <div className="flex gap-1 mb-3">${ev.steps.map((s, i) => html`<button key=${i} aria-label=${"Adım " + (i + 1)} onClick=${() => setStep(i)} className=${"h-2 flex-1 rounded-full " + (i <= step ? "bg-blood" : "bg-ink/15")}></button>`)}</div>
          <div className="rounded-lg border border-ink/15 bg-white/40 p-4 min-h-[150px]">
            <div className="font-display text-xl text-blood">${step + 1}. ${ev.steps[step].t}</div>
            <p className="text-ink/90 mt-1 leading-relaxed">${ev.steps[step].d}</p>
            <div className="flex flex-wrap gap-2 mt-3">${ev.steps[step].c.map((id) => html`<${CharLink} key=${id} id=${id} />`)}</div>
          </div>
          <div className="flex justify-between mt-3">
            <button className="btn-ghost-ink" disabled=${step === 0} onClick=${() => setStep(step - 1)}><${Icon} n="ChevronLeft" s=${16} /> Önceki</button>
            <button className="btn-ink" disabled=${step === ev.steps.length - 1} onClick=${() => setStep(step + 1)}>Sonraki <${Icon} n="ChevronRight" s=${16} /></button>
          </div>
        </div>`}
        ${ev.quote && html`<blockquote className="mt-5 border-l-4 border-blood/70 pl-4">
          <p className="font-serif italic text-xl text-ink leading-snug">${ev.quote.on}</p>
          <p className="text-ink/75 mt-1">${ev.quote.tr}</p>
          <cite className="text-[13px] text-ink/55 not-italic">— ${ev.quote.ref}</cite>
        </blockquote>`}
        ${ev.chars.length > 0 && html`<div className="mt-5"><div className="text-[13px] text-ink/60 mb-1">İlgili figürler</div><div className="flex flex-wrap gap-2">${ev.chars.map((id) => html`<${CharLink} key=${id} id=${id} />`)}</div></div>`}
      </article>
    </div>`;
  };

  // ── Simülasyon motoru ──
  const sumMen = (m) => m.huskarl + m.bondi + m.berserkr + m.bow;
  const LOOT = { lindisfarne793: 70, paris845: 2200 };

  const initState = (sc, setup) => ({
    men: { ...setup.men }, start: sumMen(setup.men), form: setup.form, appr: setup.appr,
    mor: 78, fat: 0, emen: sc.enemy.men, estart: sc.enemy.men, eq: sc.enemy.q, emor: sc.enemy.morale,
    sur: setup.appr === "drakkar" ? (sc.coastal ? 0.2 : 0.05) : 0, lost: 0, loot: 0, ransom: 0, flags: {}, log: [], ratios: [], phase: 0, done: false
  });

  const resolve = (st0, sc, opt) => {
    const st = JSON.parse(JSON.stringify(st0));
    const ph = sc.phases[st.phase], e = opt.e, U = SC.units, F = SC.formations[st.form];
    const entry = { phase: ph.name, choice: opt.l, notes: [] };
    // takviyeler
    const add = (a, why) => { const tot = st.emen + a.men; st.eq = (st.eq * st.emen + a.q * a.men) / tot; st.emen = tot; st.emor = Math.max(st.emor, a.morale * 0.9); entry.notes.push(why); };
    if (ph.enemyAdd && (!ph.enemyAdd.if || st.flags[ph.enemyAdd.if] || e[ph.enemyAdd.if])) add(ph.enemyAdd, "Düşman takviyesi geldi: " + ph.enemyAdd.men + " savaşçı.");
    if (opt.enemyAdd) add(opt.enemyAdd, "Düşman takviyesi geldi: " + opt.enemyAdd.men + " savaşçı.");
    if (e.stay) st.flags.stay = true;
    if (e.reinforce) { st.flags.reinforce = true; entry.notes.push("Haberci Riccall'a doğru yola çıktı."); }
    if (sc.id === "stamford1066" && st.phase === 1 && st.flags.reinforce) { st.flags.armor = true; entry.notes.push("Riccall'dan atlılarla gönderilen zincir zırhlar yetişti; hirð zırhlarını kuşanıyor."); }
    if (sc.id === "stamford1066" && st.phase === 2) {
      st.men.bondi += 1800; st.fat = Math.min(100, st.fat + 20);
      entry.notes.push("Eysteinn orri 1.800 adamla geldi; koşmaktan bitkinler, bir kısmı zırhını yolda atmış (Orrahríð).");
    }
    if (e.ransom) {
      st.ransom = e.ransom; st.done = true; st.flags.ransom = true;
      entry.notes.push("Kel Charles " + e.ransom.toLocaleString("tr-TR") + " livre gümüş ödedi. Filo Seine'den aşağı çekiliyor.");
      st.log.push(entry); return st;
    }
    if (e.end && !e.atk) {
      st.done = true; if (e.retreat) st.flags.retreat = true;
      entry.notes.push(e.retreat ? "Kalan savaşçılar gemilere çekildi." : "Gelgit kapanmadan gemilere dönüldü; ganimet güvende.");
      st.log.push(entry); return st;
    }
    // güç hesabı
    let atk = 0, def = 0; const tot = sumMen(st.men);
    for (const k in st.men) { atk += st.men[k] * U[k].atk; def += st.men[k] * U[k].def; }
    const berz = tot ? st.men.berserkr / tot : 0;
    let fa = F.atk;
    if (st.form === "svinfylking" && berz > 0.04) fa += 0.15;
    if (st.form === "strandhogg") fa *= sc.enemy.prep < 0.3 ? 1.3 : 0.85;
    const armor = sc.noArmor && !st.flags.armor ? 0.65 : 1;
    const sur = st.sur + (e.sur || 0);
    const morF = (0.5 + st.mor / 200) * (1 - st.fat / 250);
    const Pa = atk * fa * (1 + (e.atk || 0)) * morF * (1 + sur);
    const Pd = def * F.def * (1 + (e.def || 0)) * armor * morF;
    const P = 0.6 * Pa + 0.4 * Pd;
    const D = Math.max(0.3, (def / Math.max(1, tot)) * F.def * (1 + (e.def || 0)) * armor);
    const eEff = st.emen * (e.emenFrac || 1);
    const E = 1.3 * eEff * st.eq * (0.5 + st.emor / 200) * (1 + sc.enemy.prep * 0.3 * Math.max(0, 1 - sur));
    const rnd = 0.8 + Math.random() * 0.4;
    const ratio = (P * rnd) / (P * rnd + E);
    st.ratios.push(ratio);
    const inten = sc.kind === "raid" ? 0.13 : 0.2;
    let pl = Math.min(tot - 1, Math.round(((tot * inten * (1 - ratio) * 1.25) / D) * (eEff / Math.max(eEff, tot * 0.5))));
    let el = Math.min(st.emen, Math.round(eEff * inten * ratio * 1.5));
    // kayıpları dağıt
    const wts = { huskarl: 0.7, bondi: 1, berserkr: 1.6, bow: 0.6 };
    let wsum = 0; for (const k in st.men) wsum += st.men[k] * wts[k];
    let left = pl;
    for (const k in st.men) { const l = Math.min(st.men[k], Math.round((pl * st.men[k] * wts[k]) / Math.max(1, wsum))); st.men[k] -= l; left -= l; }
    st.emen -= el; st.lost += pl;
    st.mor = Math.max(0, Math.min(100, st.mor + (e.mor || 0) - (1 - ratio) * 34 + ratio * 6));
    st.emor = Math.max(0, Math.min(100, st.emor - ratio * 32 - (e.emor || 0) * 0.7 + (1 - ratio) * 8));
    st.fat = Math.max(0, Math.min(100, st.fat + 12 * F.fat * (1 + berz) + (e.fat || 0)));
    if (e.loot && LOOT[sc.id]) st.loot += Math.round(LOOT[sc.id] * e.loot * ratio * (st.form === "strandhogg" ? 1.4 : 1) * (0.9 + Math.random() * 0.2));
    if (e.disease) { const d = Math.round(sumMen(st.men) * 0.06); st.men.bondi = Math.max(0, st.men.bondi - d); st.mor = Math.max(0, st.mor - 8); entry.notes.push("Kampta salgın: " + d + " savaşçı hastalıktan öldü."); }
    if (e.terror) entry.notes.push("Esirlerin karşı kıyıda idamı Frank saflarında paniğe yol açtı.");
    if (e.kingRisk && ratio < 0.55 && Math.random() < 0.6) { st.mor = Math.max(0, st.mor - 40); st.flags.kingDead = true; entry.notes.push("Harald Hardrada boğazından okla vuruldu! Ordu liderini kaybetti."); }
    if (e.slaves) entry.notes.push("Esirler gemilere yüklendi — Dublin ve Hedeby köle pazarlarının malı.");
    st.sur = sur * 0.35;
    entry.ratio = ratio; entry.pl = pl; entry.el = el;
    entry.notes.unshift(ratio > 0.6 ? "Üstünlük sende: düşman hattı sarsıldı." : ratio > 0.45 ? "Çarpışma dengede; iki taraf da ağır darbe aldı." : "Düşman üstün geldi; saflarında gedikler açıldı.");
    st.log.push(entry);
    if (st.mor <= 5 || st.emor <= 5 || sumMen(st.men) < st.start * 0.12) st.done = true;
    if (st.phase >= sc.phases.length - 1) st.done = true;
    if (!st.done) st.phase += 1;
    return st;
  };

  const outcome = (st, sc) => {
    const avg = st.ratios.length ? st.ratios.reduce((a, b) => a + b, 0) / st.ratios.length : 0.5;
    if (st.flags.ransom) return { k: "ransom", l: "Fidye ile çekilme" };
    if (st.flags.retreat) return { k: "loss", l: "Geri çekilme (yenilgi)" };
    if (sc.kind === "raid" && st.loot > 0 && st.mor > 20 && avg > 0.42) return { k: "win", l: "Başarılı baskın" };
    if (st.flags.kingDead || st.mor <= 18 || st.mor < st.emor - 15 || avg < 0.44) return { k: "loss", l: "Yenilgi" };
    if (st.emor <= 22 || (st.emor < st.mor - 15 && avg > 0.5)) return { k: "win", l: "Zafer" };
    return { k: "draw", l: "Belirsiz sonuç" };
  };

  const insights = (st, sc, setup) => {
    const out = [], tot = setup.men.huskarl + setup.men.bondi + setup.men.berserkr + setup.men.bow;
    if (setup.form === "strandhogg" && sc.enemy.prep >= 0.5) out.push("Dağınık kıyı baskını düzeni hazırlıklı bir orduya karşı kanatlarını savunmasız bıraktı. Strandhǫgg, Lindisfarne gibi savunmasız hedefler içindir.");
    if (setup.form === "strandhogg" && sc.enemy.prep < 0.3) out.push("Hızlı, dağınık baskın düzeni savunmasız hedefe karşı ideal seçimdi: ganimet toplama hızı arttı.");
    if (setup.form === "skjaldborg" && sc.kind !== "raid") out.push("Kalkan duvarı kayıplarını sınırladı. Tarihte de skjaldborg, disiplin bozulmadıkça kırılması çok zor bir düzendi.");
    if (setup.form === "svinfylking" && setup.men.berserkr / tot > 0.04) out.push("Domuz burnu kamasının ucundaki berserkir, düşman hattını yarmak için ek şok etkisi yarattı.");
    if (setup.men.berserkr / tot > 0.08 && st.fat > 60) out.push("Berserkir saldırı gücünü artırdı ama ordunun yorgunluğunu hızlandırdı; uzun çarpışmalarda bu bir zaaftır.");
    if (sc.noArmor && !st.flags.armor) out.push("Zırhsız savaşmak savunmayı yaklaşık üçte bir oranında düşürdü — 1066'da Norveç yenilgisinin başlıca nedeni buydu.");
    if (sc.noArmor && st.flags.armor) out.push("Erken gönderilen haberci sayesinde zırhlar savaşa yetişti: tarihte bunun için zaman yoktu.");
    if (setup.appr === "drakkar" && sc.coastal) out.push("Drakkar çıkarması sürpriz üstünlük sağladı: sığ su çekimi, gemilerin doğrudan kumsala inmesine izin veriyordu.");
    if (st.flags.stay) out.push("Ganimet için fazla kalmak, Bamburgh'dan gelen atlı birlikle çarpışma riskini doğurdu.");
    if (st.flags.ransom) out.push("Fidyeyi kabul etmek, kayıp vermeden büyük kazanç sağladı ve Frank krallarını gelecekte de ödeme yapmaya alıştırdı.");
    if (st.flags.kingDead) out.push("Kralın ön safta savaşması moral verdi; ama düşmesi ordunun çözülmesine yol açtı — Stamford'da olduğu gibi.");
    if (!out.length) out.push("Seçimlerin düşmanın hazırlık düzeyiyle dengeli biçimde örtüştü; sonucu belirleyen moral ve yorgunluk farkı oldu.");
    return out;
  };

  const Setup = ({ sc, onStart }) => {
    const def = { huskarl: Math.round(sc.max.huskarl * 0.6), berserkr: Math.round(sc.max.berserkr * 0.5), bow: Math.round(sc.max.bow * 0.4) };
    def.bondi = Math.max(0, sc.cap - def.huskarl - def.berserkr - def.bow);
    const [men, setMen] = useState(def);
    const [form, setForm] = useState(sc.kind === "raid" ? "strandhogg" : "skjaldborg");
    const [appr, setAppr] = useState(sc.coastal ? "drakkar" : "land");
    const tot = sumMen(men);
    const setU = (k, v) => {
      v = Math.max(0, Math.round(v));
      const others = tot - men[k];
      const lim = k === "bondi" ? sc.cap - others : Math.min(sc.max[k], sc.cap - others);
      setMen({ ...men, [k]: Math.min(v, lim) });
    };
    const step = sc.cap >= 1000 ? 50 : 5;
    return html`<div className="grid xl:grid-cols-2 gap-5">
      <div className="iron rounded-lg p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display text-xl text-gold">Ordu bileşimi</h4>
          <span className=${"text-[14px] " + (tot > sc.cap ? "text-red-400" : "text-parch/80")}>${tot.toLocaleString("tr-TR")} / ${sc.cap.toLocaleString("tr-TR")} savaşçı</span>
        </div>
        ${Object.entries(SC.units).map(([k, u]) => html`<div key=${k} className="mb-4">
          <div className="flex justify-between items-baseline gap-2">
            <label htmlFor=${"u-" + k} className="text-parch"><span className="font-serif italic text-lg text-gold">${u.on}</span> <span className="text-parch/70 text-[14px]">· ${u.l}</span></label>
            <span className="text-parch tabular-nums">${men[k].toLocaleString("tr-TR")}</span>
          </div>
          <input id=${"u-" + k} type="range" min="0" step=${step} max=${k === "bondi" ? sc.cap : sc.max[k]} value=${men[k]} onInput=${(e) => setU(k, +e.target.value)} className="w-full accent-gold" />
          <div className="text-[13px] text-parch/60 leading-snug">${u.d} <span className="text-parch/45">Saldırı ×${u.atk} · Savunma ×${u.def}${k !== "bondi" ? " · Azami " + sc.max[k] : ""}</span></div>
        </div>`)}
      </div>
      <div className="flex flex-col gap-4">
        <div className="iron rounded-lg p-4 sm:p-5">
          <h4 className="font-display text-xl text-gold mb-2">Savaş formasyonu</h4>
          <div className="grid gap-2">
            ${Object.entries(SC.formations).map(([k, f]) => html`<button key=${k} onClick=${() => setForm(k)} className=${"optcard " + (form === k ? "optcard-on" : "")}>
              <div className="flex items-baseline gap-2"><span className="font-serif italic text-xl text-gold">${f.l}</span><span className="text-parch/80">— ${f.tr}</span></div>
              <div className="text-[13px] text-parch/65 mt-0.5">${f.d}</div>
            </button>`)}
          </div>
        </div>
        <div className="iron rounded-lg p-4 sm:p-5">
          <h4 className="font-display text-xl text-gold mb-2">Yaklaşma</h4>
          <div className="grid sm:grid-cols-2 gap-2">
            <button disabled=${!sc.coastal} onClick=${() => setAppr("drakkar")} className=${"optcard disabled:opacity-40 " + (appr === "drakkar" ? "optcard-on" : "")}>
              <div className="flex items-center gap-2 text-gold"><${Icon} n="Sailboat" s=${18} /> <span className="font-serif italic text-lg">Drakkar çıkarması</span></div>
              <div className="text-[13px] text-parch/65">Sığ su çekimli uzun gemilerle kıyıya ya da nehir kenarına ani iniş. ${sc.coastal ? "Sürpriz +%20." : "Bu senaryoda kullanılamaz."}</div>
            </button>
            <button onClick=${() => setAppr("land")} className=${"optcard " + (appr === "land" ? "optcard-on" : "")}>
              <div className="flex items-center gap-2 text-gold"><${Icon} n="Footprints" s=${18} /> <span className="font-serif italic text-lg">Kara yürüyüşü</span></div>
              <div className="text-[13px] text-parch/65">Atlarla ya da yaya düzenli ilerleme; sürpriz yok, düzen korunur.</div>
            </button>
          </div>
        </div>
        <button className="btn-gold text-lg py-3" disabled=${tot < 10} onClick=${() => onStart({ men, form, appr })}><${Icon} n="Swords" s=${20} /> Simülasyonu başlat</button>
      </div>
    </div>`;
  };

  const Simulator = ({ focusId }) => {
    const { mark } = SC.UI.useProg();
    const [sid, setSid] = useState(focusId || "lindisfarne793");
    const [setup, setSetup] = useState(null);
    const [st, setSt] = useState(null);
    useEffect(() => { if (focusId) { setSid(focusId); setSetup(null); setSt(null); } }, [focusId]);
    const sc = SC.battles.find((b) => b.id === sid);
    const start = (s) => { setSetup(s); setSt(initState(sc, s)); };
    const choose = (opt) => { const n = resolve(st, sc, opt); setSt(n); if (n.done) mark("sims", sc.id); };
    const reset = () => { setSetup(null); setSt(null); };
    const res = st && st.done ? outcome(st, sc) : null;
    const tot = st ? sumMen(st.men) : 0;
    return html`<div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 snap-x">
        ${SC.battles.map((b) => html`<button key=${b.id} onClick=${() => { setSid(b.id); reset(); }} className=${"scen snap-start " + (b.id === sid ? "scen-on" : "")}>
          <span className="font-display text-2xl">${b.year}</span><span className="text-[14px] leading-tight">${b.title}</span>
        </button>`)}
      </div>
      <div className="parch p-5 sm:p-6 mb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-3xl text-ink">${sc.title} <span className="font-serif italic text-ink/70 text-2xl">· ${sc.on}</span></h3>
          <div className="text-ink/70 text-[14px]">${sc.date} · ${sc.place}</div>
        </div>
        <p className="text-ink/90 mt-2 leading-relaxed">${sc.intro}</p>
        <div className="flex flex-wrap gap-2 mt-3 items-center">
          ${sc.leaders.map((id) => html`<${CharLink} key=${id} id=${id} />`)}
          <${SC.UI.XLink} l=${{ t: "map", id: sc.map }} />
          <span className="chip">Düşman: ${sc.enemy.name} (~${sc.enemy.men.toLocaleString("tr-TR")})</span>
        </div>
        ${sc.id === "york866" || sc.id === "hafrsfjord872" ? html`<p className="text-[12px] text-ink/55 mt-2">Ordu büyüklükleri kaynaklarda verilmez; simülasyondaki sayılar modern tahminlere dayalı varsayımlardır.</p>` : html`<p className="text-[12px] text-ink/55 mt-2">Birlik sayıları ve çarpanlar, kaynaklara dayalı tahminlerle kurulmuş bir oyun modelidir.</p>`}
      </div>
      ${!st ? html`<${Setup} key=${sid} sc=${sc} onStart=${start} />`
      : html`<div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-5">
        <div>
          ${!st.done ? (() => { const ph = sc.phases[st.phase]; return html`<div className="iron rounded-lg p-4 sm:p-5">
            <div className="flex items-center gap-2 text-gold/80 text-[13px] mb-1">Evre ${st.phase + 1} / ${sc.phases.length}</div>
            <h4 className="font-display text-2xl text-gold">${ph.name}</h4>
            <p className="text-parch/80 mb-3">${ph.d}</p>
            <div className="grid gap-2">
              ${ph.opts.map((o, i) => html`<button key=${i} onClick=${() => choose(o)} className="optcard">
                <div className="text-parch text-[17px]">${o.l}</div>
                <div className="text-[13px] text-parch/65">${o.d}</div>
              </button>`)}
            </div>
          </div>`; })()
          : html`<div className="parch p-5 sm:p-6">
            <div className="text-[12px] text-blood font-semibold">Analiz ekranı</div>
            <h4 className="font-display text-3xl text-ink">Senin sonucun: ${res.l}</h4>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="rounded-lg border border-ink/15 bg-white/40 p-4">
                <div className="text-[13px] text-ink/60">Senin komutanlığın</div>
                <div className="font-display text-xl text-ink">${res.l}</div>
                <ul className="text-[14px] text-ink/85 mt-2 space-y-0.5">
                  <li>Kayıplar: ${st.lost.toLocaleString("tr-TR")} savaşçı (başlangıç: ${st.start.toLocaleString("tr-TR")})</li>
                  <li>Düşman kayıpları: ${(st.estart - st.emen > 0 ? st.estart - st.emen : 0).toLocaleString("tr-TR")}</li>
                  <li>Son moral: ${Math.round(st.mor)} · Yorgunluk: ${Math.round(st.fat)}</li>
                  ${st.loot > 0 && html`<li>Ganimet: ~${st.loot.toLocaleString("tr-TR")} ${sc.id === "paris845" ? "livre değerinde" : "mark gümüş değerinde"} mal</li>`}
                  ${st.ransom > 0 && html`<li>Fidye: ${st.ransom.toLocaleString("tr-TR")} livre gümüş</li>`}
                </ul>
              </div>
              <div className="rounded-lg border border-blood/30 bg-blood/5 p-4">
                <div className="text-[13px] text-ink/60">Tarihte</div>
                <div className="font-display text-xl text-blood">${sc.hist.outcome}</div>
                <div className=${"mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium " + (res.k === sc.hist.result ? "text-fjord" : "text-blood")}>
                  <${Icon} n=${res.k === sc.hist.result ? "CheckCircle2" : "GitCompare"} s=${16} />
                  ${res.k === sc.hist.result ? "Sonucun tarihle örtüşüyor" : "Alternatif bir tarih yazdın"}
                </div>
              </div>
            </div>
            <h5 className="h4">Taktik değerlendirme</h5>
            <ul className="list-disc pl-5 text-ink/90 space-y-1">${insights(st, sc, setup).map((t, i) => html`<li key=${i}>${t}</li>`)}</ul>
            <h5 className="h4">Tarihsel anlatı</h5>
            <p className="text-ink/90 leading-relaxed">${sc.hist.text}</p>
            <h5 className="h4">Tarihte belirleyici etkenler</h5>
            <div className="flex flex-wrap gap-1.5">${sc.hist.factors.map((f) => html`<span key=${f} className="chip">${f}</span>`)}</div>
            <div className="flex flex-wrap gap-2 mt-5">
              <button className="btn-ink" onClick=${() => setSt(initState(sc, setup))}><${Icon} n="RotateCcw" s=${16} /> Aynı orduyla tekrar</button>
              <button className="btn-ghost-ink" onClick=${reset}><${Icon} n="Settings2" s=${16} /> Orduyu yeniden kur</button>
            </div>
          </div>`}
          ${st.log.length > 0 && html`<div className="mt-4 iron rounded-lg p-4">
            <h5 className="font-display text-lg text-gold mb-2">Savaş günlüğü</h5>
            <ol className="space-y-3">${st.log.map((l, i) => html`<li key=${i} className="border-l-2 border-gold/40 pl-3">
              <div className="text-parch"><span className="text-gold">${l.phase}:</span> ${l.choice}</div>
              ${l.ratio != null && html`<div className="text-[13px] text-parch/60">Üstünlük oranı %${Math.round(l.ratio * 100)} · Kayıpların ${l.pl} · Düşman kaybı ${l.el}</div>`}
              ${l.notes.map((n, j) => html`<div key=${j} className="text-[14px] text-parch/80">${n}</div>`)}
            </li>`)}</ol>
          </div>`}
        </div>
        <aside className="iron rounded-lg p-4 self-start lg:sticky lg:top-24 space-y-3">
          <h5 className="font-display text-lg text-gold">Durum</h5>
          <${Bar} label="Senin savaşçıların" v=${tot} max=${st.start} c="bg-fjordl" right=${tot.toLocaleString("tr-TR")} />
          <${Bar} label="Moral" v=${st.mor} c="bg-gold" />
          <${Bar} label="Yorgunluk" v=${st.fat} c="bg-orange-700" />
          <div className="h-px bg-gold/15 my-1"></div>
          <${Bar} label=${"Düşman: " + sc.enemy.name} v=${st.emen} max=${Math.max(st.estart, st.emen)} c="bg-blood" right=${st.emen.toLocaleString("tr-TR")} />
          <${Bar} label="Düşman morali" v=${st.emor} c="bg-blood" />
          <div className="text-[13px] text-parch/65 pt-1">${SC.formations[st.form].l} · ${st.appr === "drakkar" ? "Drakkar çıkarması" : "Kara yürüyüşü"}${sc.noArmor ? (st.flags.armor ? " · zırhlı" : " · zırhsız") : ""}</div>
          <div className="grid grid-cols-2 gap-1 text-[13px] text-parch/75">${Object.entries(st.men).map(([k, v]) => html`<span key=${k}>${SC.units[k].l}: <b className="text-parch">${v}</b></span>`)}</div>
          ${!st.done && html`<button className="btn-ghost w-full" onClick=${reset}>Senaryoyu baştan kur</button>`}
        </aside>
      </div>`}
    </div>`;
  };

  SC.sim = { initState, resolve, outcome };
  M.Battles = ({ focus }) => {
    const [tab, setTab] = useState("sim");
    useEffect(() => {
      if (!focus) return;
      if (focus.t === "event") setTab("edda");
      if (focus.t === "battle") setTab("sim");
    }, [focus]);
    return html`<section>
      <${Section} title="Olaylar ve Savaşlar" on="Atburðir ok orrostur" sub="Edda şiirlerine göre evrenin yaratılışından Ragnarök'e uzanan mitolojik kronoloji ve tarihsel baskınları aşama aşama yeniden oynayabileceğin taktik simülatör." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[{ id: "sim", l: "Savaş & Yağma Simülatörü", i: "Swords" }, { id: "edda", l: "Edda Kronolojisi", i: "ScrollText" }]} />
      ${tab === "edda" ? html`<${Chronology} focusId=${focus && focus.t === "event" ? focus.id : null} />` : html`<${Simulator} focusId=${focus && focus.t === "battle" ? focus.id : null} />`}
    </section>`;
  };
}
