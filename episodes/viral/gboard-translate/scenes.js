export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#F4A62A";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#2a1a06", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#b8741a", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const ML = "നാളെ വരാം", EN = "I will come tomorrow";
  const top = (x, w, h, s) => { txt(x, "Messages", w * 0.07, h * 0.06, w * 0.065, "#fff", "left", 800); bar(x, w * 0.06, h * 0.18, w * 0.88, h * 0.06, "#1d2230"); txt(x, s || "Type a message", w * 0.1, h * 0.21, w * 0.05, s ? "#fff" : "#7a8294", "left", 700); };
  const toolbar = (x, w, h, hi) => { x.fillStyle = "#171b24"; x.fillRect(0, h * 0.28, w, h * 0.07); ["😊", "GIF", "G文", "📋", "⋯"].forEach((s, i) => { const X = w * (0.12 + i * 0.19);
    if (i === 2 && hi) { x.fillStyle = AC; x.beginPath(); x.arc(X, h * 0.315, w * 0.07, 0, 7); x.fill(); } txt(x, s, X, h * 0.315, w * 0.05, "#fff", "center", 800); }); };
  const keys = (x, w, h, y0 = 0.35) => { x.fillStyle = "#11141b"; x.fillRect(0, h * y0, w, h * (0.8 - y0)); ["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((r, j) => { const n = r.length, kw = w * 0.088;
    [...r].forEach((c, i) => { const X = w / 2 + (i - (n - 1) / 2) * kw * 1.08; bar(x, X - kw / 2, h * (y0 + 0.13 + j * 0.09), kw, h * 0.07, "#262b36"); txt(x, c, X, h * (y0 + 0.165 + j * 0.09), w * 0.045, "#fff", "center", 700); }); }); };
  const tbar = (x, w, h, typed, hiLang) => { x.fillStyle = "#1a1f2b"; x.fillRect(0, h * 0.35, w, h * 0.11);
    bar(x, w * 0.05, h * 0.36, w * 0.9, h * 0.04, hiLang ? AC : "#262b36"); txt(x, "മലയാളം  →  English", w * 0.5, h * 0.38, w * 0.045, "#fff", "center", 800);
    bar(x, w * 0.05, h * 0.41, w * 0.9, h * 0.04, "#0f1218"); txt(x, typed || "Type here to translate", w * 0.09, h * 0.43, w * 0.045, typed ? "#fff" : "#7a8294", "left", 700); keys(x, w, h, 0.46); };
  const scene = (x, w, h, o) => { top(x, w, h, o.msg); toolbar(x, w, h, o.hi); if (o.tr) tbar(x, w, h, o.typed, o.lang); else keys(x, w, h); if (o.over) o.over(x, w, h); };
  const dim = (x, w, h) => { x.fillStyle = "rgba(10,12,18,.8)"; x.fillRect(0, 0, w, h); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); const T = at("English", 1.0); const f = prog(t, T - 0.4, T + 0.2);
      P(R, (x, w, h) => scene(x, w, h, { over: (x, w, h) => { x.save(); x.translate(w / 2, h * 0.11); x.scale(1, Math.abs(Math.cos(f * Math.PI)) + 0.001); const b = f > 0.5;
        bar(x, -w * 0.42, -h * 0.05, w * 0.84, h * 0.1, b ? AC : "#2a3040"); txt(x, b ? EN : ML, 0, 0, w * (b ? 0.06 : 0.075), b ? "#1a1200" : "#fff", "center", 900); x.restore(); } }));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const T = at("Translate", 1.6); P(R, (x, w, h) => scene(x, w, h, { hi: t > T - 0.15, tr: t > T + 0.3 })); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: true, tr: true, lang: Math.floor(t * 3) % 2 === 0 || t > d * 0.6 })); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); const T = at("മാറും", d * 0.75); const n = Math.floor(prog(t, 0.3, T - 0.3) * ML.length);
      const en = t > T - 0.2 ? EN.slice(0, Math.floor(prog(t, T - 0.2, T + 0.5) * EN.length)) : "";
      P(R, (x, w, h) => scene(x, w, h, { hi: true, tr: true, typed: ML.slice(0, n), msg: en })); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { scene(x, w, h, { hi: true, tr: true, typed: ML, msg: EN }); dim(x, w, h);
      ["💬 WhatsApp", "✉️ Gmail", "📝 Notes"].forEach((s, i) => { const sc = Math.max(0.001, prog(t, 0.2 + i * 0.35, 0.6 + i * 0.35, ease.back)); x.save(); x.translate(w / 2, h * (0.2 + i * 0.12)); x.scale(sc, sc);
        bar(x, -w * 0.32, -h * 0.04, w * 0.64, h * 0.08, "#262b36"); txt(x, s, 0, 0, w * 0.06, "#fff", "center", 800); x.restore(); }); }); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { scene(x, w, h, { hi: true, tr: true }); dim(x, w, h);
      bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ff6b6b"); txt(x, "✖ Password / OTP", w * 0.5, h * 0.195, w * 0.055, "#fff", "center", 800);
      bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#2ecc71"); txt(x, "✔ Normal messages", w * 0.5, h * 0.305, w * 0.052, "#fff", "center", 800); }); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => scene(x, w, h, { hi: true, tr: true, typed: ML, msg: EN })); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
