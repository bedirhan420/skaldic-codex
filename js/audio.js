// Skaldic Codex — Ses motoru: üretken müzik, ses efektleri ve Türkçe seslendirme
// Tüm sesler Web Audio API ile anlık üretilir (kayıt/örnek dosyası yoktur). Seslendirme tarayıcının konuşma sentezini kullanır.
{
  const PREF_KEY = "skaldic-audio";
  const load = () => { try { return { music: true, sfx: true, voice: true, vol: 0.8, ...JSON.parse(localStorage.getItem(PREF_KEY) || "{}") }; } catch (_) { return { music: true, sfx: true, voice: true, vol: 0.8 }; } };
  const prefs = load();
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {} };

  let ctx = null, master, musicBus, sfxBus, ambBus, verb, verbIn, noiseBuf;
  const A = {};
  const R = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let rnd = R(7);

  const init = () => {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = prefs.vol * 1.8; master.connect(ctx.destination);
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = prefs.music ? 0.55 : 0; musicBus.connect(comp);
    sfxBus = ctx.createGain(); sfxBus.gain.value = prefs.sfx ? 0.9 : 0; sfxBus.connect(comp);
    ambBus = ctx.createGain(); ambBus.gain.value = prefs.sfx ? 0.5 : 0; ambBus.connect(comp);
    // yankı (sentetik dürtü yanıtı)
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.8, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    verb.buffer = ir;
    verbIn = ctx.createGain(); verbIn.gain.value = 0.5; verbIn.connect(verb); verb.connect(comp);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return true;
  };

  // ── temel yapı taşları ──
  const env = (g, t, a, peak, d, sus = 0, r = 0.2) => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(Math.max(sus || peak * 0.001, 0.0001), t + a + d); if (!sus) return; g.gain.exponentialRampToValueAtTime(0.0001, t + a + d + r); };
  const osc = (type, f, t, dur, peak, out, opt = {}) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(opt.to, t + (opt.toT || dur));
    if (opt.detune) o.detune.value = opt.detune;
    let node = o;
    if (opt.lp) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(opt.lp, t); if (opt.lpTo) fl.frequency.exponentialRampToValueAtTime(opt.lpTo, t + (opt.lpT || dur)); fl.Q.value = opt.q || 0.7; node.connect(fl); node = fl; }
    if (opt.vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = opt.vib[0]; lg.gain.value = opt.vib[1]; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.5); }
    node.connect(g); g.connect(out);
    if (opt.verb) { const s = ctx.createGain(); s.gain.value = opt.verb; g.connect(s); s.connect(verbIn); }
    const a = opt.a || 0.005;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a);
    if (opt.hold) g.gain.setValueAtTime(peak, t + a + opt.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + 0.05);
    return o;
  };
  const noise = (t, dur, peak, out, opt = {}) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = opt.type || "bandpass"; f.frequency.setValueAtTime(opt.f || 1000, t); f.Q.value = opt.q || 1;
    if (opt.fTo) f.frequency.exponentialRampToValueAtTime(opt.fTo, t + (opt.fT || dur));
    if (opt.fMid) { f.frequency.exponentialRampToValueAtTime(opt.fMid, t + dur * 0.4); f.frequency.exponentialRampToValueAtTime(opt.fEnd || opt.f, t + dur); }
    const g = ctx.createGain(); s.connect(f); f.connect(g); g.connect(out);
    if (opt.verb) { const v = ctx.createGain(); v.gain.value = opt.verb; g.connect(v); v.connect(verbIn); }
    const a = opt.a || 0.005;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  };

  // ── ses efektleri ──
  const SFX = {
    clash(t, v = 1) { [1, 2.76, 5.4, 8.9].forEach((m, i) => osc(i % 2 ? "square" : "triangle", 640 * m * (0.95 + rnd() * 0.1), t, 0.5 - i * 0.08, 0.06 * v / (i + 1), sfxBus, { verb: 0.3 })); noise(t, 0.12, 0.35 * v, sfxBus, { type: "highpass", f: 3000 }); },
    clash2(t, v = 1) { SFX.clash(t, v); SFX.clash(t + 0.18 + rnd() * 0.1, v * 0.7); SFX.crowd(t, 1.6, v * 0.6); },
    crowd(t, d = 1.5, v = 1) { noise(t, d, 0.12 * v, sfxBus, { f: 700, q: 0.6, a: 0.25, fMid: 1100, fEnd: 600 }); noise(t, d * 0.8, 0.06 * v, sfxBus, { f: 300, q: 0.8, a: 0.2 }); },
    hit(t, v = 1) { osc("sine", 140, t, 0.35, 0.5 * v, sfxBus, { to: 45 }); noise(t, 0.18, 0.4 * v, sfxBus, { type: "lowpass", f: 900 }); },
    thud(t, v = 1) { osc("sine", 90, t, 0.5, 0.55 * v, sfxBus, { to: 35 }); noise(t, 0.3, 0.25 * v, sfxBus, { type: "lowpass", f: 400 }); },
    whoosh(t, d = 0.45, v = 1) { noise(t, d, 0.3 * v, sfxBus, { f: 500, q: 2, a: d * 0.35, fMid: 2400, fEnd: 400 }); },
    boom(t, v = 1) { noise(t, 2.4, 0.6 * v, sfxBus, { type: "lowpass", f: 380, fTo: 80, a: 0.02, verb: 0.4 }); osc("sine", 60, t, 1.6, 0.5 * v, sfxBus, { to: 30 }); },
    thunder(t, v = 1) { noise(t, 0.15, 0.5 * v, sfxBus, { type: "highpass", f: 2000 }); SFX.boom(t + 0.05, v); },
    fire(t, d = 2.5, v = 1) { noise(t, d, 0.12 * v, sfxBus, { type: "lowpass", f: 900, a: 0.4 }); for (let i = 0; i < 14 * d; i++) { const tt = t + rnd() * d; noise(tt, 0.03, 0.25 * v * rnd(), sfxBus, { type: "highpass", f: 2500 + rnd() * 3000 }); } noise(t, 0.8, 0.2 * v, sfxBus, { f: 300, fTo: 1200, a: 0.3 }); },
    horn(t, d = 3, v = 1) { [110, 165, 220].forEach((f, i) => osc("sawtooth", f, t, d, 0.07 * v / (i + 1), sfxBus, { a: 0.35, hold: d * 0.55, lp: 400, lpTo: 1800, lpT: d * 0.4, verb: 0.6, vib: [5, 1.5] })); },
    howl(t, v = 1) { osc("sine", 320, t, 2.2, 0.16 * v, sfxBus, { a: 0.3, hold: 1, to: 620, toT: 0.8, vib: [6, 10], verb: 0.7 }); osc("sine", 640, t, 2, 0.04 * v, sfxBus, { a: 0.3, hold: 0.9, to: 1240, toT: 0.8, verb: 0.5 }); },
    growl(t, v = 1) { osc("sawtooth", 70, t, 0.9, 0.12 * v, sfxBus, { lp: 400, vib: [28, 12], a: 0.05 }); noise(t, 0.8, 0.15 * v, sfxBus, { f: 260, q: 3, a: 0.05 }); },
    clink(t, v = 1) { osc("triangle", 2400 + rnd() * 600, t, 0.25, 0.08 * v, sfxBus); osc("triangle", 3700 + rnd() * 600, t + 0.06, 0.2, 0.05 * v, sfxBus); },
    snap(t, v = 1) { SFX.clink(t, v * 1.4); noise(t, 0.08, 0.5 * v, sfxBus, { type: "highpass", f: 1800 }); SFX.clink(t + 0.12, v); SFX.thud(t + 0.05, v * 0.6); },
    coins(t, v = 1) { for (let i = 0; i < 10; i++) osc("sine", 2600 + rnd() * 2200, t + i * 0.05 + rnd() * 0.04, 0.3, 0.05 * v, sfxBus, { verb: 0.2 }); },
    chime(t, v = 1) { osc("sine", 1318, t, 1.4, 0.035 * v, sfxBus, { verb: 0.5 }); osc("sine", 1976, t + 0.05, 1.2, 0.02 * v, sfxBus, { verb: 0.5 }); },
    shimmer(t, v = 1) { [880, 1109, 1319, 1760].forEach((f, i) => osc("sine", f, t + i * 0.09, 1.6, 0.04 * v, sfxBus, { verb: 0.9 })); },
    toll(t, v = 1) { [110, 220.5, 293, 440.8].forEach((f, i) => osc("sine", f, t, 3 - i * 0.5, 0.12 * v / (i + 1), sfxBus, { verb: 0.6 })); },
    drip(t, v = 1) { osc("sine", 900, t, 0.12, 0.08 * v, sfxBus, { to: 1700, toT: 0.05, verb: 0.6 }); },
    splash(t, v = 1) { noise(t, 1.4, 0.3 * v, sfxBus, { type: "lowpass", f: 600, fTo: 2000, fT: 0.3, a: 0.15 }); },
    drumroll(t, v = 1) { for (let i = 0; i < 4; i++) { osc("sine", 110, t + i * 0.13, 0.3, 0.18 * v * (1 - i * 0.15), sfxBus, { to: 55 }); noise(t + i * 0.13, 0.08, 0.06 * v, sfxBus, { f: 250 }); } },
    magic(t, v = 1) { SFX.shimmer(t, v); noise(t, 1.2, 0.06 * v, sfxBus, { type: "highpass", f: 4000, a: 0.4, verb: 0.6 }); }
  };

  // ── ortam sesleri ──
  let ambNodes = [];
  const stopAmb = () => { ambNodes.forEach(({ s, g }) => { try { g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); s.stop(ctx.currentTime + 2); } catch (_) {} }); ambNodes = []; };
  const ambLoop = (kind) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    const cfg = { wind: ["bandpass", 500, 0.8, 0.18, 0.11, 250], sea: ["lowpass", 500, 0.7, 0.22, 0.13, 0], fire: ["lowpass", 700, 0.5, 0.1, 0.5, 0], cave: ["lowpass", 200, 0.7, 0.08, 0.05, 0], war: ["bandpass", 600, 0.5, 0.05, 0.08, 150] }[kind];
    if (!cfg) return;
    f.type = cfg[0]; f.frequency.value = cfg[1]; f.Q.value = cfg[2];
    lfo.frequency.value = cfg[4]; lg.gain.value = cfg[5] || cfg[3] * 0.6;
    lfo.connect(lg); lg.connect(cfg[5] ? f.frequency : g.gain);
    s.connect(f); f.connect(g); g.connect(ambBus);
    const t = ctx.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(cfg[3], t + 1.2);
    s.start(t, Math.random()); lfo.start(t);
    ambNodes.push({ s, g });
  };

  // ── üretken müzik ──
  const ROOT = 146.83; // D3
  const MODES = { dorian: [0, 2, 3, 5, 7, 9, 10], aeolian: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], mixolydian: [0, 2, 4, 5, 7, 9, 10] };
  const MOOD = {
    calm: { mode: "dorian", bpm: 64, drum: 0, melody: 0.35, pluck: 0.5, lp: 900, drone: 0.05 },
    myth: { mode: "dorian", bpm: 58, drum: 0, melody: 0.3, pluck: 0.15, lp: 700, drone: 0.07, flute: true },
    dark: { mode: "phrygian", bpm: 52, drum: 1, melody: 0.15, pluck: 0, lp: 500, drone: 0.08 },
    sorrow: { mode: "aeolian", bpm: 54, drum: 0, melody: 0.4, pluck: 0.1, lp: 600, drone: 0.06, flute: true },
    tension: { mode: "aeolian", bpm: 76, drum: 2, melody: 0.12, pluck: 0, lp: 700, drone: 0.07, ost: true },
    battle: { mode: "aeolian", bpm: 104, drum: 3, melody: 0.18, pluck: 0, lp: 1100, drone: 0.06, ost: true, horn: true },
    triumph: { mode: "mixolydian", bpm: 88, drum: 2, melody: 0.45, pluck: 0.2, lp: 1200, drone: 0.06, horn: true }
  };
  const freq = (mode, deg, oct = 0) => { const sc = MODES[mode], n = sc.length, o = Math.floor(deg / n); return ROOT * Math.pow(2, (sc[((deg % n) + n) % n] + 12 * (o + oct)) / 12); };
  let mood = null, step = 0, nextT = 0, timer = null, droneNodes = [], mDeg = 7;
  const startDrone = (m) => {
    droneNodes.forEach(({ o, g }) => { try { g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.8); o.stop(ctx.currentTime + 4); } catch (_) {} });
    droneNodes = [];
    const t = ctx.currentTime;
    [[ROOT / 2, 0], [ROOT / 2, 7], [ROOT * 0.75, -5]].forEach(([f, d], i) => {
      const o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o.frequency.value = f; o.detune.value = d;
      fl.type = "lowpass"; fl.frequency.value = m.lp * 0.6; fl.Q.value = 0.5;
      o.connect(fl); fl.connect(g); g.connect(musicBus);
      const v = ctx.createGain(); v.gain.value = 0.4; g.connect(v); v.connect(verbIn);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(m.drone / (i + 1), t + 2.5);
      o.start(t); droneNodes.push({ o, g });
    });
  };
  const tick = () => {
    if (!ctx || !mood) return;
    const m = MOOD[mood], spb = 60 / m.bpm / 2; // sekizlik
    while (nextT < ctx.currentTime + 0.25) {
      const t = nextT, s = step % 16;
      // davul
      if (m.drum) {
        const pat = [[], [0, 8], [0, 4, 8, 12], [0, 3, 4, 6, 8, 11, 12, 14]][m.drum];
        if (pat.includes(s)) { const acc = s % 8 === 0; osc("sine", acc ? 95 : 80, t, 0.45, acc ? 0.32 : 0.2, musicBus, { to: 42 }); noise(t, 0.12, acc ? 0.09 : 0.05, musicBus, { f: 220, q: 1.2 }); }
        if (m.drum === 3 && s % 2 === 1 && rnd() < 0.3) noise(t, 0.05, 0.03, musicBus, { type: "highpass", f: 5000 });
      }
      // ostinato (alçak teller)
      if (m.ost && s % 2 === 0) { const deg = [0, 0, 2, 0, 4, 0, 3, 2][(s / 2) % 8]; osc("sawtooth", freq(m.mode, deg, -1), t, spb * 1.6, 0.045, musicBus, { lp: 700, a: 0.01 }); }
      // lir (çekmeli)
      if (m.pluck && s % 2 === 0 && rnd() < m.pluck) { const deg = [0, 2, 4, 7][Math.floor(rnd() * 4)]; osc("triangle", freq(m.mode, deg, 1), t, 1.4, 0.06, musicBus, { lp: 2400, lpTo: 600, lpT: 0.5, verb: 0.4 }); }
      // ezgi
      if (s % 4 === 0 && rnd() < m.melody) {
        mDeg = Math.max(2, Math.min(11, mDeg + [-2, -1, -1, 1, 1, 2, 0][Math.floor(rnd() * 7)]));
        const d = spb * (2 + Math.floor(rnd() * 3) * 2);
        if (m.flute) osc("sine", freq(m.mode, mDeg, 1), t, d * 1.2, 0.07, musicBus, { a: 0.08, hold: d * 0.6, vib: [5, 3], verb: 0.8 });
        else osc("triangle", freq(m.mode, mDeg, 1), t, d * 1.1, 0.06, musicBus, { a: 0.05, hold: d * 0.5, lp: 1800, verb: 0.6 });
      }
      // boru çağrısı
      if (m.horn && s === 0 && step % 64 === 0) [0, 4, 7].forEach((deg, i) => osc("sawtooth", freq(m.mode, deg), t + i * spb * 2, spb * 2.6, 0.05, musicBus, { lp: 500, lpTo: 1500, lpT: 0.3, a: 0.08, verb: 0.6 }));
      nextT += spb; step++;
    }
  };
  const setMood = (m) => {
    if (!ctx || m === mood) return;
    mood = m; rnd = R(m.length * 97 + 13);
    startDrone(MOOD[m]);
    if (!timer) { nextT = ctx.currentTime + 0.1; timer = setInterval(tick, 90); }
  };
  const stopMusic = () => { if (timer) clearInterval(timer); timer = null; mood = null; if (ctx) droneNodes.forEach(({ o, g }) => { try { g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.5); o.stop(ctx.currentTime + 3); } catch (_) {} }); droneNodes = []; };

  // sahnenin ruh hali
  const OVERRIDE = {
    creation: { 5: "battle", 6: "myth", 7: "triumph" }, askr: { 4: "triumph" }, vanir_war: { 2: "battle", 3: "battle", 5: "calm" },
    wall: { 2: "tension", 3: "battle", 4: "battle", 5: "triumph" }, mead: { 1: "dark", 6: "battle", 7: "triumph" }, fenrir_bound: { 0: "dark", 4: "dark", 5: "sorrow" },
    baldr: { 0: "sorrow", 3: "sorrow", 4: "sorrow", 5: "dark", 6: "sorrow" }, loki_bound: { 1: "tension", 3: "tension", 4: "dark", 5: "dark" },
    fimbul: { 0: "dark", 1: "battle", 2: "tension", 3: "dark" }, ragnarok: { 0: "tension", 1: "battle", 2: "tension", 7: "dark" }, rebirth: { 5: "dark" },
    lindisfarne793: { 0: "myth", 6: "sorrow" }, stamford1066: { 0: "tension", 10: "sorrow" }, hafrsfjord872: { 5: "triumph" }, york866: { 6: "triumph" }, paris845: { 5: "triumph" }
  };
  const moodOf = (C, i) => {
    const o = OVERRIDE[C.film.id]; if (o && o[i]) return o[i];
    const sc = C.scenes[i], fx = sc.fx || [];
    const violent = fx.filter((f) => ["clash", "burst", "death"].includes(f.t)).length;
    if (violent >= 2) return "battle";
    if (sc.weather === "snow" || sc.weather === "ash") return "dark";
    if (C.kind === "stage") return "myth";
    return violent ? "battle" : sc.type === "strat" ? "tension" : "tension";
  };
  const ambOf = (C, sc) => {
    const out = [], bg = sc.bg || {};
    if (sc.weather === "snow") out.push("wind");
    if (sc.weather === "embers") out.push("fire");
    if (bg.sea || sc.type === "strat") out.push("sea");
    if (bg === undefined) return out;
    if (C.kind !== "stage" && sc.type !== "strat" && (sc.fx || []).some((f) => f.t === "clash")) out.push("war");
    if (bg.sky && bg.sky[0] === "#0d0b0a") out.push("cave");
    return out;
  };

  // ── olay → efekt eşlemesi ──
  const POSE_SFX = { strike: "whoosh", throw: "whoosh", fall: "thud", howl: "howl", blow: "hornLong", bite: "growl", gape: "growl", writhe: null, swallowed: "hit" };
  const fireFx = (f, at, C, sc) => {
    switch (f.t) {
      case "clash": return C.kind === "stage" ? SFX.clash(at) : SFX.clash2(at);
      case "burst": return SFX.hit(at), SFX.clash(at, 0.6);
      case "fire": return SFX.fire(at, 2.5);
      case "death": return SFX.toll(at, 0.8);
      case "gold": return SFX.coins(at);
      case "label": return SFX.chime(at, 0.6);
      case "wave": return f.c === "#e3c46b" ? SFX.horn(at, 3.5) : SFX.splash(at), SFX.boom(at, 0.4);
      case "ring": return SFX.drumroll(at, 0.8);
      case "glow": return SFX.magic(at, 0.7);
      case "proj": return f.kind === "spark" ? SFX.fire(at, 0.6, 0.6) : f.kind === "drop" ? SFX.drip(at) : f.kind === "orb" ? SFX.shimmer(at, 0.7) : SFX.whoosh(at, 0.4);
      case "flash": return SFX.thunder(at, 0.8);
      case "shake": return SFX.boom(at, 0.9);
      case "chain": return SFX.clink(at);
      case "drip": return SFX.drip(at);
      default: return null;
    }
  };
  const events = (C, t0, t1) => {
    if (!ctx || !prefs.sfx || t1 <= t0) return;
    const base = ctx.currentTime;
    C.scenes.forEach((sc, si) => {
      if (sc.start + sc.dur < t0 || sc.start > t1) return;
      const u0 = (t0 - sc.start) / sc.dur, u1 = (t1 - sc.start) / sc.dur;
      const hit = (u) => u > u0 && u <= u1;
      const at = (u) => base + Math.max(0, (sc.start + u * sc.dur - t0));
      (sc.fx || []).forEach((f) => {
        if (hit(f.t0)) fireFx(f, at(f.t0), C, sc);
        if (f.t === "chain" && f.tb !== undefined && hit(f.tb)) SFX.snap(at(f.tb));
        if (f.t === "drip") { const per = f.per || 0.9, age0 = (u0 - f.t0) * sc.dur, age1 = (u1 - f.t0) * sc.dur; if (age1 > 0 && Math.floor(age1 / per) > Math.floor(Math.max(0, age0) / per)) SFX.drip(base, 0.7); }
      });
      (sc.arrows || []).forEach((a) => { if (hit(a.t0)) (a.gold ? SFX.coins(at(a.t0), 0.5) : SFX.drumroll(at(a.t0), 0.5)); });
      if (sc.tracks) Object.values(sc.tracks).forEach((keys) => keys.forEach((k) => {
        if (!hit(k.t) || k.t === 0) return;
        const s = POSE_SFX[k.pose];
        if (s === "hornLong") SFX.horn(at(k.t), 4);
        else if (s) SFX[s](at(k.t), 0.8);
      }));
    });
  };

  // ── seslendirme (tarayıcı konuşma sentezi) ──
  const synth = window.speechSynthesis;
  let voice = null, voiceChecked = false;
  const pickVoice = () => {
    if (!synth) return null;
    const vs = synth.getVoices().filter((v) => /^tr/i.test(v.lang));
    voiceChecked = vs.length > 0 || voiceChecked;
    const pref = (re) => vs.find((v) => re.test(v.name));
    voice = pref(/natural|neural|online/i) || pref(/google/i) || pref(/yelda|tolga|emel|ahmet/i) || vs[0] || null;
    return voice;
  };
  if (synth) { pickVoice(); synth.addEventListener && synth.addEventListener("voiceschanged", pickVoice); }
  let narrToken = 0;
  // önceden üretilmiş yapay zekâ seslendirmesi (audio/narr/manifest.json)
  let manifest = null, el = null, mode = null;
  try { fetch("audio/narr/manifest.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).then((m) => { manifest = m && m.files ? m : null; }).catch(() => {}); } catch (_) {}
  const fileFor = (film, i) => (manifest && manifest.files[film] && manifest.files[film][String(i)]) || null;
  const Narr = {
    available: () => !!manifest || !!(synth && (voice || pickVoice())),
    supported: () => !!manifest || !!synth,
    engine: () => (manifest ? manifest.engine : synth ? "browser" : null),
    play(film, i, text, rate, onDone) {
      const f = fileFor(film, i);
      if (!f) { mode = "speech"; return Narr.speak(text, rate, onDone); }
      Narr.cancel(); mode = "file";
      const tok = narrToken;
      el = new Audio(f); el.preload = "auto";
      el.playbackRate = Math.max(0.5, Math.min(2, rate)); try { el.preservesPitch = true; } catch (_) {}
      el.volume = Math.min(1, prefs.vol + 0.2);
      const fin = () => { if (tok === narrToken) { el = null; onDone && onDone(); } };
      el.onended = fin; el.onerror = () => { if (tok !== narrToken) return; mode = "speech"; Narr.speak(text, rate, onDone); };
      const p = el.play(); if (p && p.catch) p.catch(() => fin());
    },
    setRate(r) { if (el) el.playbackRate = Math.max(0.5, Math.min(2, r)); },
    setVol(v) { if (el) el.volume = Math.min(1, v + 0.2); },
    speak(text, rate, onDone) {
      if (!synth) { onDone && onDone(); return; }
      synth.cancel();
      const tok = ++narrToken;
      if (!voice) pickVoice();
      if (!voice) { onDone && onDone(); return; }
      const parts = text.replace(/·/g, ",").match(/[^.!?;:]+[.!?;:]*/g) || [text];
      let left = parts.length;
      parts.forEach((p) => {
        const u = new SpeechSynthesisUtterance(p.trim());
        u.voice = voice; u.lang = voice.lang; u.rate = Math.max(0.6, Math.min(1.8, 1.02 * rate)); u.pitch = 0.92; u.volume = Math.min(1, prefs.vol + 0.15);
        const fin = () => { if (tok !== narrToken) return; if (--left === 0) onDone && onDone(); };
        u.onend = fin; u.onerror = fin;
        synth.speak(u);
      });
      // güvenlik: konuşma olayları gelmezse metin uzunluğuna göre bitir
      const est = (text.length / 13) / rate + 2;
      setTimeout(() => { if (tok === narrToken && left > 0) { left = 0; onDone && onDone(); } }, est * 1000 * 1.6);
    },
    // dosya kipinde kaldığı yerden sürer (true döner); tarayıcı sesinde baştan okunması gerekir (false)
    pause() { if (mode === "file" && el) { el.pause(); return true; } Narr.cancel(); return false; },
    resume() { if (mode === "file" && el && el.paused) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } },
    cancel() { narrToken++; if (el) { try { el.pause(); } catch (_) {} el = null; } if (synth) synth.cancel(); },
    speaking: () => !!(synth && (synth.speaking || synth.pending))
  };

  // ── dış API ──
  SC.Audio = {
    prefs,
    set(k, v) {
      prefs[k] = v; savePrefs();
      if (!ctx) return;
      const t = ctx.currentTime;
      if (k === "music") musicBus.gain.setTargetAtTime(v ? 0.55 : 0, t, 0.3);
      if (k === "sfx") { sfxBus.gain.setTargetAtTime(v ? 0.9 : 0, t, 0.1); ambBus.gain.setTargetAtTime(v ? 0.5 : 0, t, 0.3); }
      if (k === "vol") master.gain.setTargetAtTime(v * 1.8, t, 0.1);
      if (k === "vol") Narr.setVol(v);
      if (k === "voice" && !v) Narr.cancel();
    },
    start() { return init(); },
    scene(C, i) {
      if (!ctx) return;
      setMood(moodOf(C, i));
      stopAmb(); ambOf(C, C.scenes[i]).forEach(ambLoop);
    },
    events,
    pause() { if (!ctx) return; musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.25); ambBus.gain.setTargetAtTime(0, ctx.currentTime, 0.25); },
    resume() { if (!ctx) return; if (ctx.state === "suspended") ctx.resume(); musicBus.gain.setTargetAtTime(prefs.music ? 0.55 : 0, ctx.currentTime, 0.4); ambBus.gain.setTargetAtTime(prefs.sfx ? 0.5 : 0, ctx.currentTime, 0.4); },
    stop() { stopMusic(); if (ctx) stopAmb(); Narr.cancel(); },
    finale() { if (!ctx) return; SFX.toll(ctx.currentTime, 0.5); setTimeout(() => stopMusic(), 2500); stopAmb(); },
    Narr
  };
}
