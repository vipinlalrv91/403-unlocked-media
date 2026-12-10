export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#4C8DF6";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#0a1530", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#2a5bd0", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const head = (x, w, h) => { txt(x, "✦ Gemini", w * 0.07, h * 0.06, w * 0.07, "#fff", "left", 800); };
  const input = (x, w, h, on, s) => { bar(x, w * 0.05, h * 0.86, w * 0.9, h * 0.09, "#1d2230"); txt(x, s || "Ask Gemini", w * 0.1, h * 0.885, w * 0.042, "#9aa3b5", "left", 600);
    bar(x, w * 0.08, h * 0.905, w * 0.3, h * 0.035, on ? AC : "#2a3040"); txt(x, "📝 Canvas", w * 0.23, h * 0.9225, w * 0.04, "#fff", "center", 800); };
  const DOC = ["# Photosynthesis", "ഇലകൾ സൂര്യപ്രകാശം", "കൊണ്ട് ആഹാരം", "ഉണ്ടാക്കുന്നു.", "CO₂ + വെള്ളം → O₂"];
  const doc = (x, w, h, k) => { head(x, w, h); x.fillStyle = "#f4f6fb"; x.beginPath(); x.roundRect(w * 0.06, h * 0.12, w * 0.88, h * 0.62, h * 0.02); x.fill();
    const n = Math.floor(k * DOC.length + 0.001); DOC.slice(0, n).forEach((s, i) => txt(x, s.replace("# ", ""), w * 0.11, h * (0.17 + i * 0.075), w * (i ? 0.05 : 0.065), i ? "#222" : AC, "left", i ? 700 : 900)); };
  const quiz = (x, w, h, k) => { head(x, w, h); txt(x, "Quiz ✏️", w * 0.07, h * 0.14, w * 0.065, AC, "left", 900); txt(x, "ആഹാരം ഉണ്ടാക്കുന്നത്?", w * 0.07, h * 0.21, w * 0.055, "#fff", "left", 800);
    ["A. വേര്", "B. ഇല", "C. പൂവ്"].forEach((s, i) => { const y = h * (0.27 + i * 0.08); const ok = i === 1 && k > 0.6; bar(x, w * 0.07, y, w * 0.86, h * 0.06, ok ? "#2ecc71" : "#1d2230"); txt(x, s + (ok ? "  ✓" : ""), w * 0.12, y + h * 0.03, w * 0.05, "#fff", "left", 800); }); };
  const create = (x, w, h, hi) => { doc(x, w, h, 1); x.fillStyle = "#151a24"; x.beginPath(); x.roundRect(w * 0.3, h * 0.42, w * 0.62, h * 0.3, h * 0.02); x.fill();
    ["Create", "📊 Slides", "🌐 Web page", "✏️ Quiz"].forEach((s, i) => { const y = h * (0.46 + i * 0.065); if (i === hi) { x.fillStyle = "rgba(76,141,246,.4)"; x.fillRect(w * 0.31, y - h * 0.028, w * 0.6, h * 0.056); }
      txt(x, s, w * 0.35, y, w * 0.05, i === 0 ? AC : i === hi ? "#fff" : "#aab", "left", i === 0 || i === hi ? 800 : 600); }); };
  const free = (x, w, h, k) => { doc(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.8)"; x.fillRect(0, 0, w, h); const s = 0.6 + 0.4 * Math.min(1, k * 3);
    x.save(); x.translate(w / 2, h * 0.3); x.scale(s, s); bar(x, -w * 0.3, -h * 0.05, w * 0.6, h * 0.1, "#2ecc71"); txt(x, "FREE ✓", 0, 0, w * 0.1, "#fff", "center", 900); x.restore();
    txt(x, "Free account-ലും", w / 2, h * 0.42, w * 0.055, "#fff", "center", 700); };
  const warn = (x, w, h) => { quiz(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ AI can be wrong", w * 0.5, h * 0.195, w * 0.06, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#2ecc71"); txt(x, "✔ Check the answers", w * 0.5, h * 0.305, w * 0.052, "#fff", "center", 800); };
  const hook = (x, w, h, k) => { head(x, w, h); const f = Math.min(1, k); x.save(); x.translate(w / 2, h * 0.32); x.scale(1, Math.abs(Math.cos(f * Math.PI)) + 0.001);
    const back = f > 0.5; bar(x, -w * 0.38, -h * 0.09, w * 0.76, h * 0.18, back ? AC : "#2a3040"); txt(x, back ? "✏️ QUIZ READY" : "Make a quiz...", 0, 0, w * 0.072, "#fff", "center", 900); x.restore(); input(x, w, h, back); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => hook(x, w, h, prog(t, at("quiz", 0.9) - 0.4, at("quiz", 0.9) + 0.2)));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { head(x, w, h); const on = t > at("Canvas", 1.5) - 0.15; bar(x, w * 0.05, h * 0.3, w * 0.9, h * 0.2, "#1d2230"); txt(x, "Explain photosynthesis", w * 0.1, h * 0.35, w * 0.055, "#fff", "left", 700);
      const sc = on ? 1 + 0.15 * Math.max(0, 1 - (t - at("Canvas", 1.5)) * 3) : 1; x.save(); x.translate(w * 0.3, h * 0.44); x.scale(sc, sc); bar(x, -w * 0.2, -h * 0.03, w * 0.4, h * 0.06, on ? AC : "#2a3040"); txt(x, "📝 Canvas", 0, 0, w * 0.055, "#fff", "center", 800); x.restore(); }); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => doc(x, w, h, prog(t, 0.2, d - 0.3))); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => t < at("quiz", 1.6) + 0.3 ? create(x, w, h, t > at("quiz", 1.6) - 0.3 ? 3 : -1) : quiz(x, w, h, prog(t, at("quiz", 1.6) + 0.3, d))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => free(x, w, h, prog(t, 0.1, d))); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => quiz(x, w, h, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
