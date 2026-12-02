export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes, rng } = kit;
  const AC = "#B57CFF";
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
  const house = (x, w, h, a) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#3b4f6b"); g.addColorStop(1, "#7aa0b8"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#2f6b3a"; x.fillRect(0, h * 0.72, w, h * 0.28); x.fillStyle = "#e9d8b4"; x.fillRect(w * 0.25, h * 0.48, w * 0.5, h * 0.26);
    x.fillStyle = "#a8432f"; x.beginPath(); x.moveTo(w * 0.15, h * 0.5); x.lineTo(w * 0.5, h * 0.3); x.lineTo(w * 0.85, h * 0.5); x.fill(); x.fillStyle = "#5a3a22"; x.fillRect(w * 0.45, h * 0.6, w * 0.1, h * 0.14);
    x.fillStyle = "#1f5c2e"; x.beginPath(); x.ellipse(w * 0.12, h * 0.4, w * 0.12, h * 0.06, -0.4, 0, 7); x.fill(); x.fillRect(w * 0.1, h * 0.42, w * 0.03, h * 0.32);
    x.strokeStyle = "rgba(220,235,255,0.6)"; x.lineWidth = 2; for (let i = 0; i < 40; i++) { const rx = ((i * 37 + a * 300) % w), ry = ((i * 53 + a * 900) % h); x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 4, ry + 14); x.stroke(); } };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "blank") { x.fillStyle = "#f4f1ea"; x.fillRect(w * 0.08, h * 0.15, w * 0.84, h * 0.55); x.strokeStyle = "#999"; x.lineWidth = 3; x.beginPath(); const n = Math.floor(k * 12); for (let i = 0; i < n; i++) { x.lineTo(w * (0.2 + 0.6 * ((i * 7) % 10) / 10), h * (0.25 + 0.35 * ((i * 3) % 10) / 10)); } x.stroke(); txt(x, "?", w / 2, h * 0.82, w * 0.2, "#888", "center", 900); return; }
    txt(x, "Gemini", w * 0.08, h * 0.07, w * 0.09, "#fff");
    if (mode === "app") { txt(x, "Hello!", w * 0.5, h * 0.4, w * 0.12, AC, "center", 800); txt(x, "Ask anything", w * 0.5, h * 0.48, w * 0.06, "#99a", "center", 600); }
    if (mode === "type" || mode === "img" || mode === "wm") {
      x.fillStyle = "rgba(181,124,255,.18)"; x.beginPath(); x.roundRect(w * 0.08, h * 0.13, w * 0.5, h * 0.05, h * 0.025); x.fill(); txt(x, "Create images", w * 0.12, h * 0.155, w * 0.055, AC);
      const q = "Kerala house in rain"; const s = mode === "type" ? q.slice(0, Math.floor(k * q.length)) : q;
      x.fillStyle = "#1e2230"; x.beginPath(); x.roundRect(w * 0.06, h * 0.665, w * 0.88, h * 0.06, h * 0.03); x.fill(); txt(x, s, w * 0.11, h * 0.695, w * 0.055, "#fff", "left", 600); }
    if (mode === "img" || mode === "wm") { x.save(); x.translate(w * 0.1, h * 0.21); const iw = w * 0.8, ih = h * 0.43; x.globalAlpha = Math.min(1, k); house(x, iw, ih, t); x.globalAlpha = 1;
      if (mode === "wm") { x.fillStyle = "rgba(0,0,0,.55)"; x.beginPath(); x.roundRect(iw * 0.7, ih * 0.86, iw * 0.26, ih * 0.1, ih * 0.03); x.fill(); txt(x, "AI ✦", iw * 0.83, ih * 0.91, iw * 0.08, "#fff", "center", 800); } x.restore(); } };
  return {
    b1: { build(g) { return base(g, "#150f20", "#3a2a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("blank", t, prog(t, 0, d))); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.3, 2.3, s); R.ph.rotation.z = (1 - s) * 0.4; C(t, d, 8.0, 7.1); } },
    b2: { build(g) { return base(g, "#150f20", "#3a2a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("app", t)); R.ph.rotation.y = Math.sin(t) * 0.08; C(t, d, 7.0, 6.4); } },
    b3: { build(g) { return base(g, "#150f20", "#3a2a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("type", t, prog(t, kit.at("type") - 0.8, kit.at("type") + 0.6))); C(t, d, 6.6, 6.1); } },
    b4: { build(g) { return base(g, "#150f20", "#3a2a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("img", t, prog(t, kit.at("വീട്") - 0.3, kit.at("വീട്") + 0.6))); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.6, 6.0); } },
    b5: { build(g) { return base(g, "#150f20", "#3a2a6a"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr(t > kit.at("watermark") - 0.1 ? "wm" : "img", t, 1)); C(t, d, 6.4, 6.0); } },
    b6: { build(g) { const R = base(g, "#150f20", "#3a2a6a"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("wm", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
