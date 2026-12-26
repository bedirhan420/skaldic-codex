// MODÜL 2 — Edda Olayları ve Animasyonlu Savaş Haritaları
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
      <div className="min-w-0">
      ${M.MythFilm ? html`<div className="mb-5"><${M.MythFilm} key=${ev.id} id=${ev.id} onNext=${setSel} /></div>` : null}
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
      </div>
    </div>`;
  };

  M.Battles = ({ focus }) => {
    const [tab, setTab] = useState("sim");
    useEffect(() => {
      if (!focus) return;
      if (focus.t === "event") setTab("edda");
      if (focus.t === "battle") setTab("sim");
    }, [focus]);
    return html`<section>
      <${Section} title="Olaylar ve Savaşlar" on="Atburðir ok orrostur" sub="Edda şiirlerine göre evrenin yaratılışından Ragnarök'e uzanan mitolojik olaylar ve tarihsel baskınları harita üzerinde sahne sahne anlatan animasyonlu savaş belgeselleri." />
      <${Tabs} v=${tab} set=${setTab} tabs=${[{ id: "sim", l: "Animasyonlu Savaşlar", i: "Clapperboard" }, { id: "edda", l: "Edda Kronolojisi", i: "ScrollText" }]} />
      ${tab === "edda" ? html`<${Chronology} focusId=${focus && focus.t === "event" ? focus.id : null} />` : html`<${M.Film} focusId=${focus && focus.t === "battle" ? focus.id : null} />`}
    </section>`;
  };
}
