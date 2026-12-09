export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#10A37F";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#082019", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#127a5e", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const bub = (x, w, h, y, s, me, c) => { x.font = `700 ${w * 0.045}px Inter`; const tw = Math.min(w * 0.74, x.measureText(s).width + w * 0.08); const X = me ? w * 0.94 - tw : w * 0.06;
    x.fillStyle = c || (me ? "#2a3040" : "#13352b"); x.beginPath(); x.roundRect(X, y, tw, h * 0.06, h * 0.02); x.fill(); txt(x, s, X + w * 0.04, y + h * 0.03, w * 0.045, "#fff", "left", 700); };
  const head = (x, w, h) => { txt(x, "ChatGPT", w * 0.07, h * 0.06, w * 0.07, "#fff", "left", 800); };
  const input = (x, w, h, study) => { bar(x, w * 0.05, h * 0.88, w * 0.9, h * 0.065, "#1d2230"); txt(x, "+", w * 0.11, h * 0.9125, w * 0.07, "#fff", "center", 400);
    if (study) { bar(x, w * 0.17, h * 0.893, w * 0.26, h * 0.04, AC); txt(x, "📖 Study", w * 0.3, h * 0.9125, w * 0.042, "#fff", "center", 800); } else txt(x, "Ask anything", w * 0.2, h * 0.9125, w * 0.045, "#7a8294", "left", 600); };
  const menu = (x, w, h, hi) => { head(x, w, h); x.fillStyle = "#151a24"; x.beginPath(); x.roundRect(w * 0.05, h * 0.3, w * 0.62, h * 0.36, h * 0.02); x.fill();
    ["📷 Photos", "🖼 Create image", "🔎 Web search", "📖 Study", "🧠 Think"].forEach((s, i) => { const y = h * (0.34 + i * 0.065); if (i === hi) { x.fillStyle = "rgba(16,163,127,.35)"; x.fillRect(w * 0.06, y - h * 0.028, w * 0.6, h * 0.056); }
      txt(x, s, w * 0.1, y, w * 0.05, i === hi ? "#fff" : "#aab", "left", i === hi ? 800 : 600); }); input(x, w, h, false); };
  const chat = (x, w, h, k) => { head(x, w, h); bub(x, w, h, h * 0.12, "x × x = 49. x = ?", true);
    if (k > 0.15) bub(x, w, h, h * 0.21, "ഉത്തരം പറയാം, പക്ഷേ ആദ്യം...", false); if (k > 0.45) bub(x, w, h, h * 0.29, "7 × 7 എത്രയാണ്? 🤔", false, "#10A37F");
    if (k > 0.75) bub(x, w, h, h * 0.38, "49! അപ്പോൾ x = 7", true); input(x, w, h, true); };
  const quiz = (x, w, h, k) => { head(x, w, h); txt(x, "Quick check ✏️", w * 0.07, h * 0.14, w * 0.06, AC, "left", 800); txt(x, "5 × 5 = ?", w * 0.07, h * 0.21, w * 0.06, "#fff", "left", 800);
    ["A. 10", "B. 25", "C. 55"].forEach((s, i) => { const y = h * (0.27 + i * 0.08); const ok = i === 1 && k > 0.6; bar(x, w * 0.07, y, w * 0.86, h * 0.06, ok ? "#2ecc71" : "#1d2230"); txt(x, s + (ok ? "  ✓" : ""), w * 0.12, y + h * 0.03, w * 0.05, "#fff", "left", 800); });
    const st = ["1", "2", "3"]; st.forEach((s, i) => { x.fillStyle = i < 1 + Math.floor(k * 2.5) ? AC : "#2a3040"; x.beginPath(); x.arc(w * (0.35 + i * 0.15), h * 0.58, w * 0.04, 0, 7); x.fill(); txt(x, s, w * (0.35 + i * 0.15), h * 0.58, w * 0.04, "#fff", "center", 800); }); input(x, w, h, true); };
  const free = (x, w, h, k) => { chat(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.8)"; x.fillRect(0, 0, w, h); const s = 0.6 + 0.4 * Math.min(1, k * 3);
    x.save(); x.translate(w / 2, h * 0.3); x.scale(s, s); bar(x, -w * 0.3, -h * 0.05, w * 0.6, h * 0.1, "#2ecc71"); txt(x, "FREE ✓", 0, 0, w * 0.1, "#fff", "center", 900); x.restore();
    txt(x, "Free account-ലും", w / 2, h * 0.42, w * 0.055, "#fff", "center", 700); };
  const warn = (x, w, h) => { chat(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ AI can be wrong", w * 0.5, h * 0.195, w * 0.06, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#2ecc71"); txt(x, "📚 Check your textbook", w * 0.5, h * 0.305, w * 0.052, "#fff", "center", 800); };
  const hook = (x, w, h, k) => { head(x, w, h); const f = Math.min(1, k); x.save(); x.translate(w / 2, h * 0.32); x.scale(1, Math.abs(Math.cos(f * Math.PI)) + 0.001);
    const back = f > 0.5; bar(x, -w * 0.38, -h * 0.09, w * 0.76, h * 0.18, back ? AC : "#2a3040"); txt(x, back ? "🤔 Think first!" : "Answer: 7", 0, 0, w * 0.075, "#fff", "center", 900); x.restore(); input(x, w, h, back); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => hook(x, w, h, prog(t, at("പഠിപ്പിച്ച്", 0.9) - 0.4, at("പഠിപ്പിച്ച്", 0.9) + 0.2)));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => menu(x, w, h, t > at("Study", 1.5) - 0.15 ? 3 : -1)); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => chat(x, w, h, prog(t, 0.2, d - 0.2))); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => quiz(x, w, h, prog(t, 0.2, d - 0.2))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => free(x, w, h, prog(t, 0.1, d))); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => chat(x, w, h, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
