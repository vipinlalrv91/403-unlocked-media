export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#7C6CFF";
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
  const list = (x, w, h, title, rows, hi) => { txt(x, title, w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800);
    rows.forEach((s, i) => { const y = h * (0.17 + i * 0.085); if (i === hi) { x.fillStyle = "rgba(32,201,151,.2)"; x.fillRect(0, y - h * 0.035, w, h * 0.07); } txt(x, s, w * 0.08, y, w * 0.058, i === hi ? "#fff" : "#9aa", "left", i === hi ? 800 : 600); }); };
  const orb = (x, cx, cy, r, t) => { const g = x.createLinearGradient(cx - r, cy - r, cx + r, cy + r); g.addColorStop(0, "#3fa9ff"); g.addColorStop(0.5, "#7c6cff"); g.addColorStop(1, "#c86cff");
    x.strokeStyle = g; x.lineWidth = r * 0.38; x.beginPath(); x.arc(cx, cy, r * 0.8, 0, 7); x.stroke(); };
  const bub = (x, w, h, y, s, me, c) => { x.font = `700 ${w * 0.05}px Inter`; const tw = Math.min(w * 0.78, x.measureText(s).width + w * 0.08); const X = me ? w * 0.94 - tw : w * 0.06;
    bar(x, X, y, tw, h * 0.055, c || (me ? "#155e45" : "#262b36")); txt(x, s, X + w * 0.04, y + h * 0.0275, w * 0.05, "#fff", "left", 700); };
  const chats = (x, w, h, t, hi) => { txt(x, "Chats", w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800);
    ["Amma", "Office group", "Rahul", "Family 🏠"].forEach((n, i) => { const y = h * (0.17 + i * 0.085); x.fillStyle = "#2a3040"; x.beginPath(); x.arc(w * 0.13, y, w * 0.05, 0, 7); x.fill(); txt(x, n, w * 0.24, y, w * 0.056, "#dde", "left", 700); });
    const p = 1 + Math.sin(t * 5) * 0.08 * hi; orb(x, w * 0.8, h * 0.52, w * 0.09 * p, t);
    if (hi) { x.strokeStyle = `rgba(124,108,255,${0.6 * hi})`; x.lineWidth = w * 0.012; x.beginPath(); x.arc(w * 0.8, h * 0.52, w * (0.13 + 0.03 * Math.sin(t * 5)), 0, 7); x.stroke(); bar(x, w * 0.42, h * 0.585, w * 0.42, h * 0.05, "#7c6cff"); txt(x, "Meta AI", w * 0.63, h * 0.61, w * 0.055, "#fff", "center", 800); } };
  const ai = (x, w, h, t, k) => { orb(x, w * 0.12, h * 0.055, w * 0.04, t); txt(x, "Meta AI", w * 0.2, h * 0.055, w * 0.065, "#fff", "left", 800);
    const qs = ["Ayala curry recipe?", "3-day Munnar trip plan", "Leave letter in English"]; const qi = Math.min(2, Math.floor(k * 3)), kk = k * 3 - qi;
    bub(x, w, h, h * 0.13, qs[qi], true); if (kk > 0.25) { if (kk < 0.5) { txt(x, "•••", w * 0.12, h * 0.24, w * 0.08, "#9ab", "left", 800); } else { [0.78, 0.66, 0.72].forEach((ww, i) => bar(x, w * 0.06, h * (0.22 + i * 0.05), w * ww * Math.min(1, (kk - 0.5) * 3), h * 0.03, "#3a4152")); } } };
  const group = (x, w, h, t, k) => { txt(x, "Family 🏠", w * 0.07, h * 0.06, w * 0.075, "#fff", "left", 800);
    bub(x, w, h, h * 0.12, "Sunday trip എവിടെ?", false); bub(x, w, h, h * 0.2, "@Meta AI  ideas?", true, "#4b3fb8");
    if (k > 0.5) [0.7, 0.58].forEach((ww, i) => bar(x, w * 0.06, h * (0.29 + i * 0.05), w * ww * Math.min(1, (k - 0.5) * 3), h * 0.03, "#3a4152"));
    bar(x, w * 0.05, h * 0.5, w * 0.9, h * 0.06, "#1c2029"); txt(x, "@Meta AI", w * 0.1, h * 0.53, w * 0.055, "#a99cff", "left", 800); };
  const warn = (x, w, h, t) => { chats(x, w, h, t, 0); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "⚠ AI can be wrong", w * 0.5, h * 0.195, w * 0.06, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#e5484d"); txt(x, "Never share OTP / bank", w * 0.5, h * 0.305, w * 0.056, "#fff", "center", 800); };
  const upd = (x, w, h, t, k) => { txt(x, "WhatsApp", w * 0.5, h * 0.14, w * 0.09, "#fff", "center", 800); txt(x, "Update available", w * 0.5, h * 0.21, w * 0.055, "#9ab", "center", 600);
    bar(x, w * 0.2, h * 0.3, w * 0.6, h * 0.07, k > 0.95 ? "#2ecc71" : AC); txt(x, k > 0.95 ? "✓ Updated" : "Update", w * 0.5, h * 0.335, w * 0.06, "#fff", "center", 800);
    bar(x, w * 0.15, h * 0.42, w * 0.7, h * 0.02, "#2a3040"); if (k > 0) bar(x, w * 0.15, h * 0.42, w * 0.7 * k, h * 0.02, AC); };
  const B = () => (g) => base(g, "#0d0b1f", "#3a2f8a");
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); chats(x, w, h, t, prog(t, kit.at("ഉണ്ട്") - 0.2, kit.at("ഉണ്ട്") + 0.2)); });
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); chats(x, w, h, t, 1); }); C(t, d, 6.8, 6.2); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); ai(x, w, h, t, prog(t, 0, d, ease.linear || ((v) => v))); }); C(t, d, 6.6, 6.0); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); group(x, w, h, t, prog(t, 0, d)); }); C(t, d, 6.6, 6.1); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); warn(x, w, h, t); }); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.5, 6.0); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); upd(x, w, h, t, prog(t, kit.at("update") - 0.3, d - 0.2)); }); C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g, "#0d0b1f", "#3a2f8a"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); chats(x, w, h, t, 1); }); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
