export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#4C8DF6";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#0b1426", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#2a5fb0", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const logo = (x, w, h) => { const cs = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"]; x.font = `800 ${w * 0.12}px Inter`; x.textBaseline = "middle"; x.textAlign = "left";
    const s = "Google"; let X = w * 0.5 - x.measureText(s).width / 2; [...s].forEach((c, i) => { x.fillStyle = cs[i]; x.fillText(c, X, h * 0.14); X += x.measureText(c).width; }); };
  const search = (x, w, h, q, chip) => { logo(x, w, h); bar(x, w * 0.06, h * 0.22, w * 0.88, h * 0.065, "#1d2230"); txt(x, q, w * 0.12, h * 0.2525, w * 0.05, q ? "#fff" : "#7a8294", "left", 600);
    if (chip > 0) { const c = Math.min(1, chip); x.globalAlpha = c; bar(x, w * 0.5, h * 0.31, w * 0.44, h * 0.06, AC); txt(x, "✦ AI Mode", w * 0.72, h * 0.34, w * 0.055, "#fff", "center", 800); x.globalAlpha = 1;
      x.strokeStyle = `rgba(76,141,246,${0.5 * c})`; x.lineWidth = w * 0.01; x.beginPath(); x.roundRect(w * 0.48, h * 0.30, w * 0.48, h * 0.08, h * 0.04); x.stroke(); } };
  const answer = (x, w, h, k) => { txt(x, "✦ AI Mode", w * 0.07, h * 0.06, w * 0.065, AC, "left", 800);
    bar(x, w * 0.06, h * 0.11, w * 0.88, h * 0.075, "#1d2230"); txt(x, "മൂന്നാർ 2 ദിവസം trip plan?", w * 0.1, h * 0.1475, w * 0.05, "#fff", "left", 700);
    [0.84, 0.76, 0.8, 0.6, 0.7].forEach((ww, i) => { const kk = Math.min(1, Math.max(0, k * 6 - i)); if (kk > 0) bar(x, w * 0.06, h * (0.23 + i * 0.05), w * ww * kk, h * 0.028, "#3a4152"); }); };
  const links = (x, w, h, k) => { answer(x, w, h, 1); ["keralatourism.org", "travel guide", "map"].forEach((s, i) => { const kk = Math.min(1, Math.max(0, k * 4 - i)); if (!kk) return;
    const X = lerp(w, w * 0.06, ease.out(kk)); x.fillStyle = "#18233a"; x.beginPath(); x.roundRect(X, h * (0.5 + i * 0.085), w * 0.88, h * 0.07, h * 0.015); x.fill();
    x.fillStyle = AC; x.fillRect(X, h * (0.5 + i * 0.085), w * 0.015, h * 0.07); txt(x, "🔗 " + s, X + w * 0.06, h * (0.535 + i * 0.085), w * 0.05, "#cfe0ff", "left", 700); }); };
  const warn = (x, w, h) => { answer(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ AI can be wrong", w * 0.5, h * 0.195, w * 0.06, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#e5484d"); txt(x, "Health / money: double-check", w * 0.5, h * 0.305, w * 0.05, "#fff", "center", 800); };
  const upd = (x, w, h, k) => { logo(x, w, h); txt(x, "Google app", w * 0.5, h * 0.22, w * 0.06, "#9ab", "center", 600);
    bar(x, w * 0.2, h * 0.3, w * 0.6, h * 0.07, k > 0.95 ? "#2ecc71" : AC); txt(x, k > 0.95 ? "✓ Updated" : "Update", w * 0.5, h * 0.335, w * 0.06, "#fff", "center", 800);
    bar(x, w * 0.15, h * 0.42, w * 0.7, h * 0.02, "#2a3040"); if (k > 0) bar(x, w * 0.15, h * 0.42, w * 0.7 * k, h * 0.02, AC); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); const q = "മലയാളത്തിൽ ചോദിക്കൂ".slice(0, Math.floor(prog(t, 0.4, 1.6) * 19)); P(R, (x, w, h) => search(x, w, h, q, 0));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => search(x, w, h, "", prog(t, at("AI", 0.6) - 0.2, at("AI", 0.6) + 0.3) * (1 + 0.06 * Math.sin(t * 6)))); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => answer(x, w, h, prog(t, 0.6, d - 0.3))); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => links(x, w, h, prog(t, 0.2, d - 0.4))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => upd(x, w, h, prog(t, at("update", 1) - 0.3, d - 0.2))); C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => search(x, w, h, "", 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
