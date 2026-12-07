export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#20C997";
  const phone = (g) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay("#16131a"), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); }, { power: 1.05 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#08201a", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#1f8a6a", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g); ph.position.set(0, 2.3, 0); return { ph, dust: motes(g, { box: [4, 3, 2], n: 20 }) };
  };
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  const check = (g) => panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = "#2ecc71"; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 });
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const bar = (x, X, Y, W, H, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); };
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bg = (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); };
  const notif = (x, w, h, y, X, title, sub, c = "#20C997") => { x.fillStyle = "#1a1f2b"; x.beginPath(); x.roundRect(X, y, w * 0.88, h * 0.075, h * 0.02); x.fill();
    x.fillStyle = c; x.beginPath(); x.arc(X + w * 0.07, y + h * 0.0375, w * 0.035, 0, 7); x.fill(); txt(x, title, X + w * 0.13, y + h * 0.025, w * 0.045, "#fff", "left", 800); txt(x, sub, X + w * 0.13, y + h * 0.053, w * 0.038, "#9aa", "left", 600); };
  const shade = (x, w, h, t, out, back) => { txt(x, "10:24", w * 0.07, h * 0.05, w * 0.06, "#fff", "left", 800);
    notif(x, w, h, h * 0.1, w * 0.06, "Amma", "Call me when free", "#25D366"); const X = w * 0.06 + w * 1.1 * out - w * 1.1 * back * out; notif(x, w, h, h * 0.19, X, "Bank", "OTP / alert", "#4C8DF6"); notif(x, w, h, h * 0.28, w * 0.06, "Delivery", "Out for delivery", "#ff922b"); };
  const settings = (x, w, h, title, rows, hi) => { txt(x, title, w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800);
    rows.forEach((s, i) => { const y = h * (0.17 + i * 0.085); if (i === hi) { x.fillStyle = "rgba(32,201,151,.22)"; x.fillRect(0, y - h * 0.035, w, h * 0.07); } txt(x, s, w * 0.08, y, w * 0.058, i === hi ? "#fff" : "#9aa", "left", i === hi ? 800 : 600); }); };
  const toggle = (x, w, h, k) => { settings(x, w, h, "Notification history", [], -1); bar(x, w * 0.05, h * 0.14, w * 0.9, h * 0.08, "#1a1f2b"); txt(x, "Use notification history", w * 0.09, h * 0.18, w * 0.05, "#fff", "left", 700);
    bar(x, w * 0.76, h * 0.162, w * 0.15, h * 0.036, k > 0.5 ? AC : "#3a4152"); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (0.785 + 0.1 * k), h * 0.18, h * 0.016, 0, 7); x.fill(); };
  const hist = (x, w, h, k) => { toggle(x, w, h, 1); txt(x, "Recently dismissed", w * 0.07, h * 0.28, w * 0.05, AC, "left", 800);
    [["Bank", "OTP / alert", "#4C8DF6"], ["Rahul", "Photo", "#25D366"], ["YouTube", "New video", "#e5484d"], ["Offer", "50% off", "#ff922b"]].forEach(([a, b, c], i) => { const kk = Math.min(1, Math.max(0, k * 5 - i)); if (kk) notif(x, w, h, h * (0.32 + i * 0.09), lerp(w, w * 0.06, ease.out(kk)), a, b, c); }); };
  const warn = (x, w, h) => { hist(x, w, h, 1); x.fillStyle = "rgba(10,12,18,.82)"; x.fillRect(0, 0, w, h);
    bar(x, w * 0.08, h * 0.16, w * 0.84, h * 0.07, "#ffb703"); txt(x, "Only after you turn it on", w * 0.5, h * 0.195, w * 0.052, "#1a1200", "center", 800);
    bar(x, w * 0.08, h * 0.27, w * 0.84, h * 0.07, "#e5484d"); txt(x, "Last 24 hours only", w * 0.5, h * 0.305, w * 0.056, "#fff", "center", 800); };
  const P = (R, f) => R.ph.scr.paint((x, w, h) => { bg(x, w, h); f(x, w, h); });
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => shade(x, w, h, t, prog(t, 0.3, 0.8, ease.in), prog(t, at("തിരികെ", 1.2) - 0.1, at("തിരികെ", 1.2) + 0.4, ease.back)));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const hi = t < at("Notifications,", 1.2) ? -1 : (t < at("history", 2.5) - 0.2 ? 1 : 3);
      P(R, (x, w, h) => settings(x, w, h, hi < 3 ? "Settings" : "Notifications", hi < 3 ? ["Network", "Notifications", "Battery", "Display", "Apps"] : ["App notifications", "Lock screen", "Do Not Disturb", "Notification history", "Advanced"], hi)); C(t, d, 6.8, 6.2); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => toggle(x, w, h, prog(t, at("on", 0.8) - 0.15, at("on", 0.8) + 0.2, ease.out))); C(t, d, 6.4, 5.9); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => hist(x, w, h, prog(t, 0.2, d - 0.5))); C(t, d, 6.6, 6.1); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, warn); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.5, 6.0); } },
    b6: { build: base, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => settings(x, w, h, "Notifications", ["App notifications", "Lock screen", "Do Not Disturb", "Advanced settings", "  › Notification history"], t < at("ഉള്ളിൽ", 1.5) - 0.3 ? 3 : 4)); C(t, d, 6.6, 6.1); } },
    b7: { build(g) { const R = base(g); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => hist(x, w, h, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
