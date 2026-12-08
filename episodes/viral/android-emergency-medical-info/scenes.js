export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#e5484d";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#22090c", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#a02a33", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const settings = (x, w, h, title, rows, hi) => { txt(x, title, w * 0.07, h * 0.07, w * 0.075, "#fff", "left", 800);
    rows.forEach((s, i) => { const y = h * (0.17 + i * 0.085); if (i === hi) { x.fillStyle = "rgba(229,72,77,.25)"; x.fillRect(0, y - h * 0.035, w, h * 0.07); } txt(x, s, w * 0.08, y, w * 0.056, i === hi ? "#fff" : "#9aa", "left", i === hi ? 800 : 600); }); };
  const lock = (x, w, h, glow) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1b2340"); g.addColorStop(1, "#3a1530"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    txt(x, "10:24", w * 0.5, h * 0.2, w * 0.2, "#fff", "center", 300); txt(x, "🔒", w * 0.5, h * 0.08, w * 0.08, "#fff", "center", 400);
    if (glow > 0) { x.fillStyle = `rgba(229,72,77,${0.35 * glow})`; x.beginPath(); x.arc(w * 0.5, h * 0.88, w * 0.2 * (1 + 0.15 * glow), 0, 7); x.fill(); }
    bar(x, w * 0.25, h * 0.85, w * 0.5, h * 0.06, AC); txt(x, "✱ Emergency", w * 0.5, h * 0.88, w * 0.055, "#fff", "center", 800); };
  const FIELDS = [["Blood type", "O+"], ["Allergies", "Penicillin"], ["Medications", "BP tablet"], ["Name", "Ravi"]];
  const form = (x, w, h, k) => { txt(x, "Medical information", w * 0.07, h * 0.07, w * 0.07, "#fff", "left", 800);
    FIELDS.forEach(([a, b], i) => { const y = h * (0.15 + i * 0.1); bar(x, w * 0.05, y, w * 0.9, h * 0.08, "#1a1f2b"); txt(x, a, w * 0.09, y + h * 0.025, w * 0.04, "#9aa", "left", 600);
      const n = Math.floor(Math.min(1, Math.max(0, k * 4 - i)) * b.length); txt(x, b.slice(0, n), w * 0.09, y + h * 0.057, w * 0.055, "#fff", "left", 800); }); };
  const contacts = (x, w, h, k) => { txt(x, "Emergency contacts", w * 0.07, h * 0.07, w * 0.07, "#fff", "left", 800);
    [["Amma", "98•••• 1234", "#25D366"], ["Achan", "94•••• 5678", "#4C8DF6"]].forEach(([a, b, c], i) => { const kk = Math.min(1, Math.max(0, k * 3 - i)); if (!kk) return; const X = lerp(w, w * 0.05, ease.out(kk)), y = h * (0.15 + i * 0.11);
      bar(x, X, y, w * 0.9, h * 0.09, "#1a1f2b"); x.fillStyle = c; x.beginPath(); x.arc(X + w * 0.1, y + h * 0.045, w * 0.05, 0, 7); x.fill(); txt(x, a, X + w * 0.2, y + h * 0.03, w * 0.055, "#fff", "left", 800); txt(x, b, X + w * 0.2, y + h * 0.065, w * 0.042, "#9aa", "left", 600); });
    bar(x, w * 0.05, h * 0.39, w * 0.9, h * 0.07, "#2a1418"); txt(x, "+ Add contact", w * 0.5, h * 0.425, w * 0.05, AC, "center", 800); };
  const toggle = (x, w, h, k) => { txt(x, "Safety & emergency", w * 0.07, h * 0.07, w * 0.07, "#fff", "left", 800); bar(x, w * 0.05, h * 0.14, w * 0.9, h * 0.08, "#1a1f2b"); txt(x, "Show on lock screen", w * 0.09, h * 0.18, w * 0.05, "#fff", "left", 700);
    bar(x, w * 0.76, h * 0.162, w * 0.15, h * 0.036, k > 0.5 ? "#2ecc71" : "#3a4152"); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (0.785 + 0.1 * k), h * 0.18, h * 0.016, 0, 7); x.fill(); };
  const card = (x, w, h, k, warnK) => { lock(x, w, h, 0); x.fillStyle = "rgba(10,12,18,.8)"; x.fillRect(0, 0, w, h); const y = lerp(h, h * 0.1, ease.out(Math.min(1, k)));
    x.fillStyle = "#f6f7fb"; x.beginPath(); x.roundRect(w * 0.06, y, w * 0.88, h * 0.4, w * 0.05); x.fill(); txt(x, "Emergency information", w * 0.5, y + h * 0.04, w * 0.055, AC, "center", 800);
    FIELDS.slice(0, 3).forEach(([a, b], i) => { txt(x, a, w * 0.12, y + h * (0.1 + i * 0.06), w * 0.042, "#666", "left", 600); txt(x, b, w * 0.88, y + h * (0.1 + i * 0.06), w * 0.05, "#111", "right", 800); });
    txt(x, "📞 Amma", w * 0.12, y + h * 0.3, w * 0.05, "#111", "left", 800);
    if (warnK > 0) { x.globalAlpha = Math.min(1, warnK); bar(x, w * 0.08, h * 0.58, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ Anyone can see this", w * 0.5, h * 0.615, w * 0.055, "#1a1200", "center", 800); x.globalAlpha = 1; } };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => lock(x, w, h, prog(t, 0.3, 0.9) * (0.7 + 0.3 * Math.sin(t * 7))));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => settings(x, w, h, "Settings", ["Network", "Display", "Battery", "Safety & emergency", "Apps"], t < at("Safety", 1.0) - 0.15 ? -1 : 3)); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => form(x, w, h, prog(t, 0.4, d - 0.3))); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => contacts(x, w, h, prog(t, 0.3, d - 0.4))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); const tt = at("കാണിക്കാനുള്ള", 1.0); P(R, (x, w, h) => toggle(x, w, h, prog(t, tt + 0.2, tt + 0.55, ease.out))); C(t, d, 6.4, 5.9); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); const tw = at("കാണാം,", 1.6); P(R, (x, w, h) => card(x, w, h, prog(t, 0.2, 0.8), prog(t, tw - 0.1, tw + 0.3))); C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => card(x, w, h, 1, 0)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
