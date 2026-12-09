export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#ff922b";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#241406", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#a8581a", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const settings = (x, w, h, title, rows, hi) => { txt(x, title, w * 0.07, h * 0.07, w * 0.07, "#fff", "left", 800);
    rows.forEach((s, i) => { const y = h * (0.17 + i * 0.085); if (i === hi) { x.fillStyle = "rgba(255,146,43,.25)"; x.fillRect(0, y - h * 0.035, w, h * 0.07); } txt(x, s, w * 0.08, y, w * 0.056, i === hi ? "#fff" : "#9aa", "left", i === hi ? 800 : 600); }); };
  const tog = (x, w, h, y, k) => { bar(x, w * 0.76, y - h * 0.018, w * 0.15, h * 0.036, k > 0.5 ? "#2ecc71" : "#3a4152"); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (0.785 + 0.1 * k), y, h * 0.016, 0, 7); x.fill(); };
  const meter = (x, w, h, k) => { txt(x, "Mobile data", w * 0.5, h * 0.12, w * 0.065, "#fff", "center", 800); const left = Math.max(0.04, 1 - k * 0.96);
    x.lineWidth = w * 0.07; x.strokeStyle = "#2a3040"; x.beginPath(); x.arc(w / 2, h * 0.33, w * 0.28, 0, 7); x.stroke();
    x.strokeStyle = left < 0.25 ? "#e5484d" : AC; x.beginPath(); x.arc(w / 2, h * 0.33, w * 0.28, -Math.PI / 2, -Math.PI / 2 + 6.283 * left); x.stroke();
    txt(x, (1.5 * left).toFixed(1) + " GB", w / 2, h * 0.32, w * 0.09, "#fff", "center", 900); txt(x, "left today", w / 2, h * 0.37, w * 0.045, "#9aa", "center", 600);
    ["▶ Video app", "☁ Backup", "🛒 Shopping"].forEach((s, i) => { const kk = Math.min(1, Math.max(0, k * 3 - i)); if (kk) { bar(x, w * 0.08, h * (0.5 + i * 0.08), w * 0.84, h * 0.06, "#1d2230"); txt(x, s + "  ↓ background", w * 0.13, h * (0.53 + i * 0.08), w * 0.045, "#ffb6a0", "left", 700); } }); };
  const saver = (x, w, h, k) => { txt(x, "Data Saver", w * 0.07, h * 0.07, w * 0.075, "#fff", "left", 800); bar(x, w * 0.05, h * 0.14, w * 0.9, h * 0.08, "#1d2230"); txt(x, "Use Data Saver", w * 0.09, h * 0.18, w * 0.052, "#fff", "left", 700); tog(x, w, h, h * 0.18, k);
    ["▶ Video app", "☁ Backup", "🛒 Shopping"].forEach((s, i) => { const y = h * (0.3 + i * 0.08); bar(x, w * 0.08, y, w * 0.84, h * 0.06, "#1d2230"); txt(x, s, w * 0.13, y + h * 0.03, w * 0.045, "#fff", "left", 700); if (k > 0.5) txt(x, "⛔ paused", w * 0.88, y + h * 0.03, w * 0.042, "#ff8a7a", "right", 800); }); };
  const unres = (x, w, h, k) => { txt(x, "Unrestricted data", w * 0.07, h * 0.07, w * 0.07, "#fff", "left", 800);
    [["WhatsApp", "#25D366", 1], ["Maps", "#4C8DF6", 0], ["Games", "#e5484d", 0], ["Bank app", "#ffb703", 0]].forEach(([s, c, on], i) => { const y = h * (0.17 + i * 0.09);
      bar(x, w * 0.05, y - h * 0.035, w * 0.9, h * 0.07, "#1d2230"); x.fillStyle = c; x.beginPath(); x.arc(w * 0.12, y, w * 0.035, 0, 7); x.fill(); txt(x, s, w * 0.2, y, w * 0.05, "#fff", "left", 700); tog(x, w, h, y, on ? k : 0); }); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => meter(x, w, h, prog(t, 0.1, d)));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const hi = t < at("Network", 1.0) - 0.1 ? -1 : (t < at("Data", 2.2) - 0.2 ? 0 : 9);
      P(R, (x, w, h) => hi < 9 ? settings(x, w, h, "Settings", ["Network & internet", "Display", "Battery", "Apps"], hi) : settings(x, w, h, "Network & internet", ["Wi-Fi", "SIMs", "Data Saver", "Hotspot"], 2)); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => saver(x, w, h, prog(t, at("on", 0.7) - 0.1, at("on", 0.7) + 0.25, ease.out))); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => unres(x, w, h, prog(t, at("Unrestricted", 1.5) - 0.1, at("Unrestricted", 1.5) + 0.3, ease.out))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => settings(x, w, h, "Connections", ["Wi-Fi", "Bluetooth", "Data usage", "  › Data saver"], t < at("ഉള്ളിൽ", 1.5) - 0.3 ? 2 : 3)); C(t, d, 6.6, 6.1); } },
    b6: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => saver(x, w, h, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
