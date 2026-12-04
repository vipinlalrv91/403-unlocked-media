export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#FF6B6B";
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
  const thread = (x, w, h, off, n) => { for (let i = 0; i < n; i++) { const y = h * (0.15 + i * 0.1) - off; if (y < h * 0.1 || y > h) continue;
      x.fillStyle = ["#ff6b6b", "#4dabf7", "#20c997", "#ffa94d", "#b57cff"][i % 5]; x.beginPath(); x.arc(w * 0.12, y + h * 0.02, w * 0.045, 0, 7); x.fill();
      bar(x, w * 0.22, y, w * 0.4, h * 0.016, "#dfe3ee"); bar(x, w * 0.22, y + h * 0.03, w * 0.66, h * 0.012, "#5b6275"); bar(x, w * 0.22, y + h * 0.05, w * 0.5, h * 0.012, "#5b6275"); } };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    txt(x, mode === "inbox" ? "Inbox" : "Re: Trip plan (23)", w * 0.07, h * 0.06, w * 0.075, "#fff", "left", 800);
    if (mode === "inbox") { for (let i = 0; i < 8; i++) { const y = h * (0.14 + i * 0.1); const hi = i === 2 && k > 0.5; x.fillStyle = hi ? "rgba(255,107,107,.2)" : "transparent"; x.fillRect(0, y - h * 0.02, w, h * 0.09);
        x.fillStyle = ["#ff6b6b", "#4dabf7", "#20c997", "#ffa94d"][i % 4]; x.beginPath(); x.arc(w * 0.12, y + h * 0.02, w * 0.045, 0, 7); x.fill(); bar(x, w * 0.22, y, w * 0.45, h * 0.016, "#dfe3ee"); bar(x, w * 0.22, y + h * 0.035, w * 0.6, h * 0.012, "#5b6275");
        if (i === 2) txt(x, "23", w * 0.86, y + h * 0.01, w * 0.055, AC, "center", 800); } return; }
    if (mode === "long") { thread(x, w, h, h * 0.8 * k, 18); x.fillStyle = "#ff6b6b"; x.font = `800 ${w * 0.06}px Inter`; txt(x, "23 replies 😵", w * 0.5, h * 0.94, w * 0.065, "#ff8a80", "center", 800); return; }
    const card = mode === "summary" || mode === "rollout" || mode === "warn" || mode === "end";
    const ch = h * 0.42 * (mode === "summary" ? k : 1);
    thread(x, w, h, -ch, 6);
    if (card) { x.fillStyle = "#1e2433"; x.beginPath(); x.roundRect(w * 0.05, h * 0.11, w * 0.9, ch, h * 0.025); x.fill(); x.strokeStyle = AC; x.lineWidth = w * 0.01; x.stroke();
      if (ch > h * 0.12) { txt(x, "✦ Summary", w * 0.1, h * 0.15, w * 0.07, AC, "left", 800);
        const pts = ["Trip on 12 Dec", "Train 7:15 AM", "Ravi books hotel", "Share ₹2,000 each"]; pts.forEach((p, i) => { const y = h * (0.22 + i * 0.075); if (y > h * 0.11 + ch - h * 0.03) return; x.fillStyle = AC; x.beginPath(); x.arc(w * 0.13, y, w * 0.018, 0, 7); x.fill(); txt(x, p, w * 0.19, y, w * 0.058, "#eef", "left", 600); }); } }
    if (mode === "rollout") { bar(x, w * 0.14, h * 0.58, w * 0.72, h * 0.06, "#ffb703"); txt(x, "Rolling out slowly", w * 0.5, h * 0.61, w * 0.06, "#1a1200", "center", 800); }
    if (mode === "warn") { bar(x, w * 0.14, h * 0.58, w * 0.72, h * 0.06, "#ffb703"); txt(x, "AI can be wrong", w * 0.5, h * 0.61, w * 0.062, "#1a1200", "center", 800); } };
  const B = () => (g) => base(g, "#1a0c10", "#5a1a24");
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("long", t, prog(t, 0, d))); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.z = (1 - s) * 0.4; C(t, d, 8.2, 7.0); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("summary", t, prog(t, kit.at("summary") - 0.2, kit.at("summary") + 0.5, ease.out))); C(t, d, 7.0, 6.4); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr(t < kit.at("തുറക്കൂ") ? "inbox" : "long", t, t < kit.at("തുറക്കൂ") ? prog(t, 0.3, kit.at("തുറക്കൂ")) : prog(t, kit.at("തുറക്കൂ"), d))); C(t, d, 6.8, 6.2); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("summary", t, prog(t, 0.1, kit.at("points") + 0.3, ease.out))); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.4, 5.9); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("rollout", t, 1)); C(t, d, 6.6, 6.2); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("warn", t, 1)); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.4, 6.0); } },
    b7: { build(g) { const R = base(g, "#1a0c10", "#5a1a24"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("end", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
