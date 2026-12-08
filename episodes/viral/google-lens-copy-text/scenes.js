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
  const LINES = ["Wi-Fi: Home_4G", "Password: kerala2026", "Gas booking: 1906", "Milk bill: Dec paid"];
  const paper = (x, w, h, sel, sweep, cam) => { // cam: draw as camera view with corners
    if (cam) { x.fillStyle = "#2b2a26"; x.fillRect(0, 0, w, h); }
    x.save(); x.translate(w * 0.5, h * 0.36); x.rotate(cam ? -0.04 : 0); x.fillStyle = "#f4ecd8"; x.fillRect(-w * 0.42, -h * 0.2, w * 0.84, h * 0.4);
    x.strokeStyle = "rgba(76,141,246,.25)"; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(-w * 0.4, -h * 0.15 + i * h * 0.045); x.lineTo(w * 0.4, -h * 0.15 + i * h * 0.045); x.stroke(); }
    LINES.forEach((s, i) => { const y = -h * 0.13 + i * h * 0.075; if (sel > i) { x.fillStyle = "rgba(76,141,246,.45)"; x.fillRect(-w * 0.38, y - h * 0.025, w * 0.76 * Math.min(1, sel - i), h * 0.05); }
      x.fillStyle = "#1d2a55"; x.font = `italic 700 ${w * 0.058}px Inter`; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(s, -w * 0.36, y); });
    if (sweep > 0 && sweep < 1) { x.fillStyle = "rgba(255,255,255,.55)"; x.fillRect(-w * 0.42 + w * 0.84 * sweep - w * 0.03, -h * 0.2, w * 0.06, h * 0.4); }
    x.restore();
    if (cam) { x.strokeStyle = "#fff"; x.lineWidth = w * 0.012; const c = (X, Y, sx, sy) => { x.beginPath(); x.moveTo(X, Y + sy * h * 0.04); x.lineTo(X, Y); x.lineTo(X + sx * w * 0.08, Y); x.stroke(); };
      c(w * 0.06, h * 0.13, 1, 1); c(w * 0.94, h * 0.13, -1, 1); c(w * 0.06, h * 0.59, 1, -1); c(w * 0.94, h * 0.59, -1, -1); } };
  const chips = (x, w, h, on) => { ["Translate", "Text", "Search"].forEach((s, i) => { const X = w * (0.06 + i * 0.3); bar(x, X, h * 0.6, w * 0.27, h * 0.06, i === 1 && on ? AC : "#2a3040"); txt(x, s, X + w * 0.135, h * 0.63, w * 0.048, "#fff", "center", 800); });
    x.fillStyle = "#fff"; x.beginPath(); x.arc(w * 0.5, h * 0.87, w * 0.09, 0, 7); x.fill(); };
  const lensIcon = (x, X, Y, r, c = AC) => { x.strokeStyle = c; x.lineWidth = r * 0.22; x.beginPath(); x.roundRect(X - r, Y - r, 2 * r, 2 * r, r * 0.5); x.stroke(); x.fillStyle = c; x.beginPath(); x.arc(X, Y, r * 0.38, 0, 7); x.fill(); };
  const searchbar = (x, w, h, pulse) => { txt(x, "Google", w * 0.5, h * 0.14, w * 0.12, "#fff", "center", 800); bar(x, w * 0.06, h * 0.22, w * 0.88, h * 0.065, "#1d2230"); txt(x, "Search", w * 0.12, h * 0.2525, w * 0.05, "#7a8294", "left", 600);
    const r = w * 0.032 * (1 + 0.25 * pulse); if (pulse > 0) { x.fillStyle = `rgba(76,141,246,${0.35 * pulse})`; x.beginPath(); x.arc(w * 0.85, h * 0.2525, r * 2.4, 0, 7); x.fill(); } lensIcon(x, w * 0.85, h * 0.2525, r); };
  const menu = (x, w, h, hi) => { ["Copy", "Listen", "Translate", "Search"].forEach((s, i) => { const X = w * (0.04 + i * 0.235); bar(x, X, h * 0.6, w * 0.22, h * 0.06, i === hi ? AC : "#1d2230"); txt(x, s, X + w * 0.11, h * 0.63, w * 0.043, "#fff", "center", 800); }); };
  const toast = (x, w, h, s, k) => { if (k <= 0) return; x.globalAlpha = Math.min(1, k); bar(x, w * 0.15, h * 0.68, w * 0.7, h * 0.06, "#2ecc71"); txt(x, s, w * 0.5, h * 0.71, w * 0.05, "#fff", "center", 800); x.globalAlpha = 1; };
  const waves = (x, w, h, t) => { for (let i = 0; i < 3; i++) { const r = w * (0.06 + ((t * 0.8 + i / 3) % 1) * 0.18); x.strokeStyle = `rgba(76,141,246,${1 - (r / w - 0.06) / 0.18})`; x.lineWidth = w * 0.012; x.beginPath(); x.arc(w * 0.5, h * 0.86, r, -0.9, 0.9); x.stroke(); }
    txt(x, "🔊", w * 0.42, h * 0.86, w * 0.1, "#fff", "center", 800); };
  const warn = (x, w, h) => { paper(x, w, h, 4, 0, true); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ Handwriting may be misread", w * 0.5, h * 0.195, w * 0.048, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#2ecc71"); txt(x, "Check after you paste", w * 0.5, h * 0.305, w * 0.055, "#fff", "center", 800); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { paper(x, w, h, prog(t, at("copy", 1.4) - 0.2, at("copy", 1.4) + 0.5) * 4, prog(t, 0.1, 1.1), false); });
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => searchbar(x, w, h, prog(t, at("Lens", 1.2) - 0.3, at("Lens", 1.2) + 0.2) * (0.8 + 0.2 * Math.sin(t * 8)))); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { paper(x, w, h, 0, 0, true); chips(x, w, h, t > at("Text", 1.2) - 0.1); }); C(t, d, 6.6, 6.0); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); const tc = at("Copy", 1.2); P(R, (x, w, h) => { paper(x, w, h, prog(t, 0.1, tc - 0.1) * 4, 0, true); menu(x, w, h, t > tc - 0.1 ? 0 : -1); toast(x, w, h, "✓ Copied", prog(t, tc + 0.1, tc + 0.4)); }); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { paper(x, w, h, 4, 0, true); menu(x, w, h, 1); waves(x, w, h, t); }); C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => { paper(x, w, h, 4, 0, true); toast(x, w, h, "✓ Copied", 1); }); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
