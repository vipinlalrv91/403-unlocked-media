export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#4DABF7";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g, wall, spillc) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: wall, floorColor: "#07080d" });
    const s = spill(g, 5, 4, spillc, 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const list = (x, w, h, title, rows, hi) => { txt(x, title, w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800);
    rows.forEach((s, i) => { const y = h * (0.17 + i * 0.085); if (i === hi) { x.fillStyle = "rgba(32,201,151,.2)"; x.fillRect(0, y - h * 0.035, w, h * 0.07); } txt(x, s, w * 0.08, y, w * 0.058, i === hi ? "#fff" : "#9aa", "left", i === hi ? 800 : 600); }); };
  const vf = (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2c4a3a"); g.addColorStop(1, "#15241c"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#7a4b2a"; x.beginPath(); x.moveTo(w * 0.36, h * 0.62); x.lineTo(w * 0.64, h * 0.62); x.lineTo(w * 0.6, h * 0.78); x.lineTo(w * 0.4, h * 0.78); x.fill();
    [[0.5, 0.42, 0], [0.38, 0.48, -0.6], [0.62, 0.48, 0.6], [0.44, 0.34, -0.3], [0.56, 0.35, 0.3]].forEach(([lx, ly, r]) => { x.save(); x.translate(w * lx, h * ly); x.rotate(r); x.fillStyle = "#3fbf6a"; x.beginPath(); x.ellipse(0, 0, w * 0.08, w * 0.13, 0, 0, 7); x.fill(); x.restore(); });
    x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = w * 0.01; const c = [[0.12, 0.2], [0.88, 0.2], [0.12, 0.8], [0.88, 0.8]]; c.forEach(([a, b]) => { x.beginPath(); x.moveTo(w * a, h * b + (b < 0.5 ? h * 0.05 : -h * 0.05)); x.lineTo(w * a, h * b); x.lineTo(w * a + (a < 0.5 ? w * 0.1 : -w * 0.1), h * b); x.stroke(); }); };
  const wave = (x, w, h, t, y) => { for (let i = 0; i < 9; i++) { const a = 0.3 + 0.7 * Math.abs(Math.sin(t * 6 + i * 0.8)); bar(x, w * (0.2 + i * 0.07), h * y - h * 0.04 * a, w * 0.035, h * 0.08 * a, AC); } };
  const bub = (x, w, h, s, y, c, tc = "#fff") => { x.font = `700 ${w * 0.058}px Inter`; const tw = Math.min(w * 0.84, x.measureText(s).width + w * 0.1); x.fillStyle = c; x.beginPath(); x.roundRect(w * 0.5 - tw / 2, h * y - h * 0.035, tw, h * 0.07, h * 0.035); x.fill(); txt(x, s, w * 0.5, h * y, w * 0.058, tc, "center", 700); };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "live") { txt(x, "Gemini Live", w * 0.5, h * 0.12, w * 0.085, "#fff", "center", 800); const r = w * (0.22 + 0.03 * Math.sin(t * 4)); const g = x.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, r * 1.6); g.addColorStop(0, "rgba(77,171,247,.9)"); g.addColorStop(1, "rgba(77,171,247,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); wave(x, w, h, t, 0.72); return; }
    if (mode === "btn") { txt(x, "Gemini Live", w * 0.5, h * 0.12, w * 0.085, "#fff", "center", 800); wave(x, w, h, t, 0.45); ["📷", "🖥", "✕"].forEach((s, i) => { const cx = w * (0.28 + i * 0.22), on = i === 0 && k > 0.5; x.fillStyle = on ? AC : "#2a3040"; x.beginPath(); x.arc(cx, h * 0.64, w * (on ? 0.085 : 0.07), 0, 7); x.fill(); txt(x, s, cx, h * 0.64, w * 0.07, "#fff", "center"); }); return; }
    vf(x, w, h);
    if (mode === "ask") bub(x, w, h, "ഈ ചെടി ഏതാ?", 0.12 + 0.0 * k, "rgba(20,24,34,.85)");
    if (mode === "ans" || mode === "free" || mode === "warn" || mode === "end") { bub(x, w, h, "ഈ ചെടി ഏതാ?", 0.1, "rgba(20,24,34,.85)"); if (k > 0.2) bub(x, w, h, "Money plant (Pothos) 🌿", 0.19, AC, "#06223a"); wave(x, w, h, t, 0.9); }
    if (mode === "free") { bar(x, w * 0.2, h * 0.66, w * 0.6, h * 0.07, "#ffd43b"); txt(x, "FREE · Android", w * 0.5, h * 0.695, w * 0.065, "#1a1200", "center", 800); }
    if (mode === "warn") { bar(x, w * 0.14, h * 0.66, w * 0.72, h * 0.07, "#ffb703"); txt(x, "AI can be wrong", w * 0.5, h * 0.695, w * 0.062, "#1a1200", "center", 800); } };
  const B = () => (g) => base(g, "#0b1524", "#1d3a6a");
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("live", t)); const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; R.ph.rotation.z = (1 - s) * 0.3; const dr = drift(t, 0.02); cam(dr.x + Math.sin(t * 1.3) * 0.5, 2.35 + dr.y, lerp(10.5, 6.6, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("btn", t, prog(t, kit.at("camera") - 0.2, kit.at("camera") + 0.2))); C(t, d, 7.0, 6.4); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("ask", t, 1)); R.ph.rotation.y = Math.sin(t * 0.9) * 0.12; C(t, d, 6.8, 6.2); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("ans", t, prog(t, 0.1, kit.at("മറുപടി")))); C(t, d, 6.4, 5.9); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("free", t, 1)); C(t, d, 6.6, 6.2); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("warn", t, 1)); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.4, 6.0); } },
    b7: { build(g) { const R = base(g, "#0b1524", "#1d3a6a"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("end", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
