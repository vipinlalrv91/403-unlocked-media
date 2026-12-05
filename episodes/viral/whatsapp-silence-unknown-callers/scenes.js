export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#25D366";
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
  const ring = (x, w, h, t, name, sub, silent) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0f2a1e"); g.addColorStop(1, "#0b0f14"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    txt(x, sub, w * 0.5, h * 0.12, w * 0.055, "#9ab", "center", 600); txt(x, name, w * 0.5, h * 0.2, w * 0.085, "#fff", "center", 800);
    x.fillStyle = "#3a4250"; x.beginPath(); x.arc(w * 0.5, h * 0.38, w * 0.16, 0, 7); x.fill(); txt(x, "?", w * 0.5, h * 0.38, w * 0.15, "#cfd", "center", 800);
    if (!silent) { for (let i = 0; i < 3; i++) { const r = w * (0.2 + ((t * 1.2 + i / 3) % 1) * 0.25); x.strokeStyle = `rgba(37,211,102,${1 - ((t * 1.2 + i / 3) % 1)})`; x.lineWidth = w * 0.012; x.beginPath(); x.arc(w * 0.5, h * 0.38, r, 0, 7); x.stroke(); } }
    else { bar(x, w * 0.22, h * 0.56, w * 0.56, h * 0.065, "#2a3040"); txt(x, "🔕 Silenced", w * 0.5, h * 0.592, w * 0.062, "#fff", "center", 800); }
    if (!silent) { [["#e5484d", 0.3], ["#25D366", 0.7]].forEach(([c, xx]) => { x.fillStyle = c; x.beginPath(); x.arc(w * xx, h * 0.62, w * 0.09, 0, 7); x.fill(); }); } };
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "ring") return ring(x, w, h, t, "+91 9•••• •••21", "WhatsApp voice call", false);
    if (mode === "nav") { const rows = k < 0.5 ? ["Account", "Privacy", "Chats", "Notifications"] : ["Last seen", "Profile photo", "Groups", "Calls"]; list(x, w, h, k < 0.5 ? "Settings" : "Privacy", rows, k < 0.5 ? 1 : 3); return; }
    if (mode === "toggle") { txt(x, "Calls", w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800); x.fillStyle = "rgba(37,211,102,.12)"; x.fillRect(0, h * 0.14, w, h * 0.14);
      txt(x, "Silence unknown callers", w * 0.07, h * 0.19, w * 0.056, "#fff", "left", 700); txt(x, "Calls still show in Calls tab", w * 0.07, h * 0.235, w * 0.042, "#9ab", "left", 600);
      const on = k > 0.5; x.fillStyle = on ? AC : "#3a4250"; x.beginPath(); x.roundRect(w * 0.76, h * 0.29, w * 0.17, h * 0.045, h * 0.0225); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (on ? 0.89 : 0.8), h * 0.3125, h * 0.018, 0, 7); x.fill(); return; }
    if (mode === "silent") return ring(x, w, h, t, "+91 9•••• •••21", "Unknown number", true);
    if (mode === "tab" || mode === "warn" || mode === "end") { txt(x, "Calls", w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800);
      [["+91 9•••• •••21", "🔕 Silenced", "#e5a"], ["Amma", "Incoming", "#9ab"], ["+91 8•••• •••07", "🔕 Silenced", "#e5a"]].forEach(([n, s, c], i) => { const y = h * (0.17 + i * 0.1); if (mode === "tab" && k * 3 < i) return; x.fillStyle = "#2a3040"; x.beginPath(); x.arc(w * 0.13, y + h * 0.01, w * 0.05, 0, 7); x.fill(); txt(x, n, w * 0.24, y, w * 0.055, "#fff", "left", 700); txt(x, s, w * 0.24, y + h * 0.035, w * 0.045, c, "left", 600); });
      if (mode === "warn") { bar(x, w * 0.1, h * 0.55, w * 0.8, h * 0.065, "#ffb703"); txt(x, "New numbers also silent", w * 0.5, h * 0.582, w * 0.052, "#1a1200", "center", 800); txt(x, "Delivery · Doctor · Office", w * 0.5, h * 0.66, w * 0.05, "#ffd8a8", "center", 700); } } };
  const B = () => (g) => base(g, "#08160f", "#145a3e");
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("ring", t)); const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.z = Math.sin(t * 30) * 0.05 + (1 - s) * 0.3; R.ph.position.x = Math.sin(t * 25) * 0.03; const dr = drift(t, 0.02); cam(dr.x + Math.sin(t * 1.3) * 0.5, 2.35 + dr.y, lerp(10.5, 6.6, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("nav", t, t < kit.at("Calls") - 0.3 ? 0 : 1)); C(t, d, 7.0, 6.4); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("toggle", t, prog(t, kit.at("on") - 0.2, kit.at("on")))); C(t, d, 6.6, 6.0); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("silent", t)); C(t, d, 6.6, 6.2); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("tab", t, prog(t, 0.1, kit.at("കാണാം") + 0.3))); C(t, d, 6.4, 6.0); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("warn", t, 1)); R.ph.rotation.z = Math.sin(t * 2) * 0.02; C(t, d, 6.4, 6.0); } },
    b7: { build(g) { const R = base(g, "#08160f", "#145a3e"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("end", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
