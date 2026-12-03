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
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "long") { x.fillStyle = "#1b2030"; x.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.3); x.fillStyle = "#e33"; x.beginPath(); x.moveTo(w * 0.44, h * 0.22); x.lineTo(w * 0.58, h * 0.27); x.lineTo(w * 0.44, h * 0.32); x.fill();
      x.fillStyle = "#555"; x.fillRect(w * 0.06, h * 0.44, w * 0.88, h * 0.012); x.fillStyle = "#e33"; x.fillRect(w * 0.06, h * 0.44, w * 0.88 * 0.03 * (1 + k), h * 0.012);
      txt(x, "0:45 / 45:00", w * 0.5, h * 0.5, w * 0.08, "#fff", "center", 800); return; }
    if (mode === "share") { x.fillStyle = "#1b2030"; x.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.26); x.fillStyle = "#2a2f3a"; x.beginPath(); x.roundRect(w * 0.06, h * 0.42, w * 0.88, h * 0.24, h * 0.03); x.fill();
      txt(x, "Share", w * 0.12, h * 0.46, w * 0.07); [["Copy link", true], ["WhatsApp", false], ["More", false]].forEach(([s, on], i) => { const y = h * (0.52 + i * 0.05); x.fillStyle = on && k > 0.5 ? "rgba(77,171,247,.25)" : "transparent"; x.fillRect(w * 0.06, y - h * 0.022, w * 0.88, h * 0.044); txt(x, s, w * 0.14, y, w * 0.065, on ? "#fff" : "#99a"); }); return; }
    txt(x, "Gemini", w * 0.08, h * 0.07, w * 0.09);
    if (mode === "ask") { const q = "Summarise this video"; const s = q.slice(0, Math.floor(k * q.length));
      x.fillStyle = "#1e2230"; x.beginPath(); x.roundRect(w * 0.06, h * 0.45, w * 0.88, h * 0.16, h * 0.03); x.fill(); txt(x, "youtu.be/…", w * 0.11, h * 0.49, w * 0.06, AC, "left", 700); txt(x, s, w * 0.11, h * 0.55, w * 0.058, "#fff", "left", 600); return; }
    if (mode === "points" || mode === "warn") { x.fillStyle = "#1e2230"; x.beginPath(); x.roundRect(w * 0.06, h * 0.13, w * 0.88, h * 0.42, h * 0.03); x.fill(); txt(x, "Key points", w * 0.11, h * 0.18, w * 0.07, AC, "left", 800);
      for (let i = 0; i < 4; i++) { if (k * 4 < i) break; const y = h * (0.25 + i * 0.075); x.fillStyle = AC; x.beginPath(); x.arc(w * 0.13, y, w * 0.02, 0, 7); x.fill(); x.fillStyle = "#cfd3e0"; x.fillRect(w * 0.19, y - h * 0.008, w * (0.62 - i * 0.08), h * 0.016); }
      if (mode === "warn") { x.fillStyle = "#ffb703"; x.beginPath(); x.roundRect(w * 0.12, h * 0.58, w * 0.76, h * 0.07, h * 0.035); x.fill(); txt(x, "AI can be wrong", w * 0.5, h * 0.615, w * 0.065, "#1a1200", "center", 800); } } };
  return {
    b1: { build(g) { return base(g, "#0d1120", "#1d3a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("long", t, prog(t, 0, d))); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.3, 2.3, s); R.ph.rotation.z = (1 - s) * 0.35; C(t, d, 8.0, 7.1); } },
    b2: { build(g) { return base(g, "#0d1120", "#1d3a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("share", t, prog(t, kit.at("link") - 0.3, kit.at("link")))); C(t, d, 7.0, 6.4); } },
    b3: { build(g) { return base(g, "#0d1120", "#1d3a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("ask", t, prog(t, 0.3, kit.at("summarise") + 0.5))); C(t, d, 6.6, 6.1); } },
    b4: { build(g) { return base(g, "#0d1120", "#1d3a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("points", t, prog(t, 0.1, kit.at("points") + 0.4))); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.6, 6.0); } },
    b5: { build(g) { return base(g, "#0d1120", "#1d3a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("warn", t, 1)); C(t, d, 6.4, 6.0); } },
    b6: { build(g) { const R = base(g, "#0d1120", "#1d3a6a"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("points", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
