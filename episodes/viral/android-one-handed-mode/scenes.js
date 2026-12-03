export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#FF8A3D";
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
  const icons = (x, w, h, oy, sc) => { ["#ff6b6b", "#4dabf7", "#20c997", "#ffa94d", "#b57cff", "#fcc419"].forEach((c, i) => { const cx = w * (0.2 + (i % 3) * 0.3), cy = oy + h * sc * (0.12 + Math.floor(i / 3) * 0.12); x.fillStyle = c; x.beginPath(); x.roundRect(cx - w * 0.08, cy - w * 0.08, w * 0.16, w * 0.16, w * 0.04); x.fill(); }); };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "reach") { icons(x, w, h, 0, 1); x.strokeStyle = "#ff3b30"; x.lineWidth = w * 0.02; x.setLineDash([w * 0.03, w * 0.02]); x.strokeRect(w * 0.05, h * 0.03, w * 0.9, h * 0.3); x.setLineDash([]); txt(x, "Can't reach!", w * 0.5, h * 0.45, w * 0.08, "#ff8a80", "center", 800); return; }
    if (mode === "search") { txt(x, "Settings", w * 0.08, h * 0.08, w * 0.09); x.fillStyle = "#1e2230"; x.beginPath(); x.roundRect(w * 0.06, h * 0.13, w * 0.88, h * 0.06, h * 0.03); x.fill(); const q = "One-handed mode"; txt(x, q.slice(0, Math.floor(k * q.length)), w * 0.12, h * 0.16, w * 0.06, "#fff", "left", 600);
      if (k > 0.8) { x.fillStyle = "rgba(255,138,61,.18)"; x.fillRect(0, h * 0.24, w, h * 0.08); txt(x, "Use One-handed mode", w * 0.08, h * 0.28, w * 0.055, "#fff"); x.fillStyle = AC; x.beginPath(); x.roundRect(w * 0.78, h * 0.26, w * 0.15, h * 0.04, h * 0.02); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * 0.89, h * 0.28, h * 0.016, 0, 7); x.fill(); } return; }
    if (mode === "swipe" || mode === "down") { const drop = mode === "down" ? h * 0.3 * k : 0; x.fillStyle = "#151925"; x.fillRect(0, 0, w, drop); icons(x, w, h, drop, mode === "down" ? 0.6 : 1);
      if (mode === "swipe") { const y = h * (0.5 + 0.1 * k); x.fillStyle = AC; x.beginPath(); x.arc(w * 0.5, y, w * 0.06, 0, 7); x.fill(); x.strokeStyle = AC; x.lineWidth = w * 0.02; x.beginPath(); x.moveTo(w * 0.5, h * 0.45); x.lineTo(w * 0.5, y); x.stroke(); txt(x, "↓ swipe", w * 0.5, h * 0.7, w * 0.07, AC, "center", 800); } return; }
    if (mode === "samsung") { txt(x, "Settings", w * 0.08, h * 0.08, w * 0.09); ["Display", "Advanced features", "One-handed mode"].forEach((s, i) => { const y = h * (0.2 + i * 0.1); const on = i === 2 || (i === 1 && k < 0.5); x.fillStyle = on ? "rgba(255,138,61,.18)" : "transparent"; x.fillRect(0, y - h * 0.04, w, h * 0.08); txt(x, (i === 2 ? "  › " : "") + s, w * 0.08, y, w * 0.06, on ? "#fff" : "#99a"); }); } };
  return {
    b1: { build(g) { return base(g, "#1a0f08", "#5a3010"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("reach", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.3, 2.3, s); R.ph.rotation.z = Math.sin(t * 25) * 0.03 * (1 - s); C(t, d, 8.0, 7.1); } },
    b2: { build(g) { return base(g, "#1a0f08", "#5a3010"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("search", t, prog(t, 0.2, kit.at("search") + 0.3))); C(t, d, 7.0, 6.4); } },
    b3: { build(g) { return base(g, "#1a0f08", "#5a3010"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("swipe", t, (t * 1.4) % 1)); C(t, d, 6.6, 6.1); } },
    b4: { build(g) { return base(g, "#1a0f08", "#5a3010"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("down", t, prog(t, kit.at("താഴേക്ക്") - 0.3, kit.at("താഴേക്ക്") + 0.3, ease.back))); C(t, d, 6.6, 6.0); } },
    b5: { build(g) { return base(g, "#1a0f08", "#5a3010"); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("samsung", t, prog(t, 0.2, kit.at("features")))); C(t, d, 6.8, 6.4); } },
    b6: { build(g) { const R = base(g, "#1a0f08", "#5a3010"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("down", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
