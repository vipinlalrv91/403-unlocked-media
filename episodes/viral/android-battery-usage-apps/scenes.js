export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#2ECC71";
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
  const APPS = [["Videos", 0.92, "#ff6b6b"], ["Games", 0.7, "#ffa94d"], ["Chats", 0.42, "#4dabf7"], ["Camera", 0.25, "#b57cff"], ["Maps", 0.15, "#20c997"]];
  const bat = (x, w, h, lv) => { x.strokeStyle = "#ddd"; x.lineWidth = w * 0.025; x.strokeRect(w * 0.3, h * 0.17, w * 0.4, h * 0.4); x.fillStyle = "#ddd"; x.fillRect(w * 0.42, h * 0.14, w * 0.16, h * 0.03);
    x.fillStyle = lv < 0.2 ? "#ff3b30" : lv < 0.5 ? "#ffb703" : AC; const fh = h * 0.38 * lv; x.fillRect(w * 0.32, h * 0.56 - fh, w * 0.36, fh); txt(x, Math.round(lv * 100) + "%", w / 2, h * 0.63, w * 0.12, "#fff", "center", 800); };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "drain") return bat(x, w, h, Math.max(0.08, 0.9 - k * 0.82));
    if (mode === "full") return bat(x, w, h, 0.95);
    if (mode === "settings" || mode === "samsung") { txt(x, "Settings", w * 0.08, h * 0.08, w * 0.09);
      const rows = mode === "samsung" ? ["Connections", "Display", "Battery and device care", "Apps"] : ["Network", "Display", "Battery", "Apps"];
      rows.forEach((s, i) => { const y = h * (0.2 + i * 0.1); const on = i === 2; x.fillStyle = on ? "rgba(46,204,113," + (0.15 + 0.15 * Math.sin(t * 6) * (on ? 1 : 0)) + ")" : "transparent"; x.fillRect(0, y - h * 0.04, w, h * 0.08);
        x.fillStyle = on ? AC : "#556"; x.beginPath(); x.arc(w * 0.12, y, w * 0.035, 0, 7); x.fill(); txt(x, s, w * 0.21, y, w * (s.length > 14 ? 0.05 : 0.065), on ? "#fff" : "#bbb"); });
      if (mode === "settings" && k > 0.5) { x.fillStyle = "#1e2230"; x.beginPath(); x.roundRect(w * 0.15, h * 0.62, w * 0.7, h * 0.08, h * 0.04); x.fill(); txt(x, "Battery usage  ›", w * 0.5, h * 0.66, w * 0.065, AC, "center", 800); } return; }
    if (mode === "bars") { txt(x, "Battery usage", w * 0.08, h * 0.08, w * 0.08); APPS.forEach(([n, v, c], i) => { const y = h * (0.2 + i * 0.1); txt(x, n, w * 0.08, y, w * 0.06, "#ddd");
        const bw = w * 0.5 * v * Math.min(1, k * 1.5); x.fillStyle = c; if (i === 0) { x.shadowColor = c; x.shadowBlur = 12 * (0.5 + 0.5 * Math.sin(t * 6)); } x.fillRect(w * 0.42, y - h * 0.018, bw, h * 0.036); x.shadowBlur = 0; }); return; }
    if (mode === "opts") { txt(x, "Videos · Battery", w * 0.08, h * 0.08, w * 0.075); ["Unrestricted", "Optimized", "Restricted"].forEach((s, i) => { const y = h * (0.24 + i * 0.11); const sel = i === 2 ? k > 0.5 : i === 1 && k <= 0.5;
        x.strokeStyle = sel ? AC : "#667"; x.lineWidth = w * 0.012; x.beginPath(); x.arc(w * 0.13, y, w * 0.04, 0, 7); x.stroke(); if (sel) { x.fillStyle = AC; x.beginPath(); x.arc(w * 0.13, y, w * 0.022, 0, 7); x.fill(); } txt(x, s, w * 0.22, y, w * 0.07, sel ? "#fff" : "#aab"); }); } };
  return {
    b1: { build(g) { return base(g, "#0b1610", "#17502f"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("drain", t, prog(t, 0, d * 0.9))); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.3, 2.3, s); R.ph.rotation.z = Math.sin(t * 30) * 0.03 * (1 - s); C(t, d, 8.0, 7.1); } },
    b2: { build(g) { return base(g, "#0b1610", "#17502f"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("settings", t, prog(t, kit.at("usage") - 0.3, kit.at("usage")))); C(t, d, 7.0, 6.4); } },
    b3: { build(g) { return base(g, "#0b1610", "#17502f"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("bars", t, prog(t, 0, 0.9))); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.6, 6.0); } },
    b4: { build(g) { return base(g, "#0b1610", "#17502f"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("opts", t, prog(t, kit.at("Restricted") - 0.3, kit.at("Restricted")))); C(t, d, 6.6, 6.1); } },
    b5: { build(g) { return base(g, "#0b1610", "#17502f"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("samsung", t)); C(t, d, 6.8, 6.4); } },
    b6: { build(g) { const R = base(g, "#0b1610", "#17502f"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("full", t)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
