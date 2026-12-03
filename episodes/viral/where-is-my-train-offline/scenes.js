export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, spill, motes } = kit;
  const AC = "#FFD43B";
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bars = (x, X, Y, s, n, c) => { for (let i = 0; i < 4; i++) { x.fillStyle = i < n ? c : "#333"; x.fillRect(X + i * s * 0.32, Y - s * (0.25 + i * 0.25), s * 0.22, s * (0.25 + i * 0.25)); } };
  const ST = ["ERNAKULAM", "ALUVA", "ANGAMALY", "CHALAKUDY", "THRISSUR"];
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#1a2b4a"; x.fillRect(0, 0, w, h * 0.08); txt(x, "🚆 Train status", w * 0.06, h * 0.04, w * 0.065, "#fff", "left", 800);
    const off = (y) => { x.fillStyle = "#3a1515"; x.beginPath(); x.roundRect(w * 0.08, h * y, w * 0.84, h * 0.06, h * 0.03); x.fill(); txt(x, "✈  No internet", w * 0.5, h * (y + 0.03), w * 0.065, "#ff8a80", "center", 800); };
    const line = (pos, hl) => { const X = w * 0.2; x.strokeStyle = "#445"; x.lineWidth = w * 0.02; x.beginPath(); x.moveTo(X, h * 0.24); x.lineTo(X, h * 0.84); x.stroke();
      ST.forEach((s, i) => { const y = h * (0.26 + i * 0.145); x.fillStyle = "#889"; x.beginPath(); x.arc(X, y, w * 0.025, 0, 7); x.fill(); txt(x, s, w * 0.3, y, w * 0.06, i === Math.round(pos) && hl ? AC : "#aab", "left", 700); });
      const y = h * (0.26 + pos * 0.145); x.fillStyle = AC; x.beginPath(); x.arc(X, y, w * 0.05, 0, 7); x.fill(); txt(x, "🚆", X, y, w * 0.06, "#000", "center", 400); };
    if (mode === "q") { off(0.12); txt(x, "?", w / 2, h * 0.5, w * 0.5, "#3a4152", "center", 900); return; }
    if (mode === "tt") { txt(x, "Timetable · Offline ✓", w * 0.06, h * 0.13, w * 0.06, "#2ecc71", "left", 800); ST.forEach((s, i) => { if (k > i * 0.15) { const y = h * (0.22 + i * 0.1); x.fillStyle = "#1c1f2a"; x.fillRect(w * 0.06, y, w * 0.88, h * 0.075); txt(x, s, w * 0.1, y + h * 0.0375, w * 0.055, "#ddd"); txt(x, `${10 + i}:${i % 2 ? "15" : "40"}`, w * 0.9, y + h * 0.0375, w * 0.055, AC, "right", 800); } }); return; }
    if (mode === "tower") { off(0.12); txt(x, "📡", w / 2, h * 0.36, w * 0.25, "#fff", "center", 400); txt(x, "Tower ID", w / 2, h * 0.52, w * 0.07, "#99a", "center", 700); txt(x, "40417", w / 2, h * 0.6, w * 0.12, AC, "center", 900); bars(x, w * 0.38, h * 0.78, w * 0.25, Math.min(4, 1 + Math.floor(k * 4)), "#2ecc71"); return; }
    if (mode === "map") { off(0.12); line(lerp(0.6, 1.4, k), false); return; }
    if (mode === "here") { off(0.12); line(1.4 + 0.1 * Math.sin(t * 2), true); x.fillStyle = "rgba(255,212,59,.15)"; x.beginPath(); x.roundRect(w * 0.06, h * 0.86, w * 0.88, h * 0.1, h * 0.03); x.fill(); txt(x, "📍 Aluva – Angamaly · 8 min late", w * 0.5, h * 0.91, w * 0.052, AC, "center", 800); return; }
    if (mode === "need") { txt(x, "Other train · 16301", w * 0.5, h * 0.25, w * 0.07, "#ddd", "center", 700); txt(x, "🌐", w * 0.5, h * 0.45, w * 0.25, "#fff", "center", 400); txt(x, "Internet വേണം", w * 0.5, h * 0.62, w * 0.08, "#ff8a80", "center", 800); return; }
    if (mode === "ok") { off(0.12); line(1.4, true); txt(x, "✓", w * 0.8, h * 0.5, w * 0.25, "#2ecc71", "center", 900); } };
  const coach = (g, len, col, engine) => { const c = new kit.THREE.Group(); g.add(c);
    rbox(c, len, 0.44, 0.42, 0.07, clay(col, { roughness: 0.5 }), 0, 0.36, 0);
    box(c, len * 0.98, 0.04, 0.43, clay("#f2f2f2"), 0, 0.5, 0);
    const n = engine ? 2 : 5; for (let i = 0; i < n; i++) box(c, engine ? 0.16 : 0.13, 0.1, 0.44, glow("#ffe7a3", 1.3), (engine ? 0.25 : -len / 2 + 0.17) + i * (engine ? 0.22 : len / 5.3), 0.42, 0);
    if (engine) { sphere(c, 0.05, glow("#fff6c0", 3), len / 2 + 0.01, 0.3, 0); box(c, 0.2, 0.08, 0.43, clay("#ffd43b"), len / 2 - 0.1, 0.22, 0); }
    [-len / 2 + 0.2, len / 2 - 0.2].forEach((wx) => { const wh = cyl(c, 0.07, 0.07, 0.46, metal("#222"), wx, 0.12, 0); wh.rotation.x = Math.PI / 2; });
    return c; };
  const tower = (g, x0, z0, h) => { const T = new kit.THREE.Group(); g.add(T); T.position.set(x0, 2.85, z0);
    for (const s of [-1, 1]) { const l = cyl(T, 0.015, 0.03, h, metal("#9aa3ad"), s * 0.08, h / 2, 0); l.rotation.z = s * 0.05; }
    for (let i = 1; i < 6; i++) box(T, 0.16 - i * 0.012, 0.012, 0.02, metal("#9aa3ad"), 0, i * h / 6, 0);
    box(T, 0.06, 0.18, 0.04, clay("#e8e8e8"), 0.1, h * 0.85, 0.02); box(T, 0.06, 0.18, 0.04, clay("#e8e8e8"), -0.1, h * 0.85, 0.02);
    T.lamp = sphere(T, 0.035, glow("#ff3b30", 2), 0, h + 0.03, 0);
    T.ring = panel(T, 1.2, 1.2, (x, w, hh) => {}, { power: 1.3 }); T.ring.position.set(0, h * 0.9, 0.05); T.h = h;
    T.pulse = (t, on) => { T.ring.visible = on; if (!on) return; const p = (t * 0.9) % 1; T.ring.paint((x, w, hh) => { x.clearRect(0, 0, w, hh); for (let i = 0; i < 3; i++) { const q = (p + i / 3) % 1; x.strokeStyle = `rgba(255,212,59,${(1 - q) * 0.9})`; x.lineWidth = w * 0.02; x.beginPath(); x.arc(w / 2, hh / 2, w * 0.48 * q, 0, 7); x.stroke(); } }); };
    return T; };
  const base = (g, opt = {}) => { if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, "night", { keyPower: 55, fillPower: 1.0, wallZ: -3.6, wallColor: "#0c1422", floorColor: "#07080d" });
    const s = spill(g, 6, 3, "#1d3a66", 0.55); s.position.set(0, 3.4, r.wall.position.z + 0.05);
    const R = { dust: motes(g, { box: [4, 3, 2], n: 18 }) };
    box(g, 14, 0.5, 1.3, clay("#2b2622", { roughness: 1 }), 0, 2.6, -1.1);
    for (let i = -22; i <= 22; i++) box(g, 0.07, 0.04, 0.62, clay("#4a3b2c"), i * 0.3, 2.87, -1.1);
    for (const z of [-1.3, -0.9]) box(g, 14, 0.035, 0.035, metal("#c9ced6"), 0, 2.905, z);
    R.towers = [tower(g, -0.85, -2.3, 1.25), tower(g, 0.95, -2.6, 1.05)];
    R.train = new kit.THREE.Group(); g.add(R.train); R.train.position.set(0, 2.85, -1.1);
    coach(R.train, 1.0, "#b83227", true).position.x = 0; [1, 2, 3, 4].forEach((i) => { coach(R.train, 1.15, "#1f4e9c").position.x = -i * 1.2 - 0.07; });
    R.ph = new kit.THREE.Group(); g.add(R.ph); rbox(R.ph, 0.8, 1.56, 0.08, 0.1, clay("#16131a"), 0, 0, -0.04);
    R.ph.scr = panel(R.ph, 0.72, 1.47, (x, W, H) => {}, { power: 1.05 }); R.ph.scr.position.z = 0.02; R.ph.position.set(0, 1.3, 0.6); R.ph.scale.setScalar(1.22);
    return R; };
  const run = (R, t, from, speed) => { R.train.position.x = from + t * speed; R.train.position.y = 2.85 + Math.sin(t * 30) * 0.004; };
  const C = (t, d, a, b) => { const dr = drift(t, 0.01); cam(dr.x, 2.6 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.55, 0, 32); };
  return {
    b1: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -1.2, 1.6); R.towers.forEach((T) => T.pulse(t, false)); R.ph.scr.paint(scr("q", t)); const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(0.3, 1.3, s); C(t, d, 8.6, 7.9); } },
    b2: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -2.5, 0.9); R.towers.forEach((T) => T.pulse(t, false)); R.ph.scr.paint(scr("tt", t, prog(t, 0.2, kit.at("save") + 0.3))); C(t, d, 8.0, 7.7); } },
    b3: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -2.0, 0.7); const a = kit.at("tower"); R.towers[0].pulse(t, t > a - 0.3); R.towers[1].pulse(t, false); R.towers[0].lamp.scale.setScalar(1 + 0.5 * Math.max(0, Math.sin(t * 8))); R.ph.scr.paint(scr("tower", t, prog(t, a - 0.3, a + 0.6))); C(t, d, 8.0, 7.6); } },
    b4: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -1.0, 0.6); const a = kit.at("അറിയാം"); R.towers[0].pulse(t, t < a + 0.6); R.towers[1].pulse(t, t > a); R.ph.scr.paint(scr("map", t, prog(t, 0.2, d - 0.3))); C(t, d, 7.9, 7.5); } },
    b5: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -0.2, 0.5); R.towers.forEach((T) => T.pulse(t, true)); const a = kit.at("സ്ഥാനം"); R.ph.scr.paint(t > a - 0.3 ? scr("here", t) : scr("map", t, 1)); R.ph.rotation.y = Math.sin(t * 1.2) * 0.06; C(t, d, 7.8, 7.3); } },
    b6: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, 1.0, 1.4); R.towers.forEach((T) => T.pulse(t, false)); R.ph.scr.paint(scr("need", t)); C(t, d, 7.8, 7.5); } },
    b7: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); run(R, t, -3.0, 1.5); R.towers.forEach((T) => T.pulse(t, true)); R.ph.scr.paint(scr("ok", t)); C(t, d, 7.4, 8.2); } },
  };
};
