export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#20C997";
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const btn = (x, X, Y, W, H, s, on, px) => { x.fillStyle = on ? AC : "#232838"; x.beginPath(); x.roundRect(X, Y, W, H, H * 0.3); x.fill(); txt(x, s, X + W / 2, Y + H / 2, px, on ? "#062018" : "#cfd3dc", "center", 800); };
  const appIcon = (x, cx, cy, r) => { x.fillStyle = AC; x.beginPath(); x.roundRect(cx - r, cy - r, 2 * r, 2 * r, r * 0.35); x.fill(); x.strokeStyle = "#062018"; x.lineWidth = r * 0.16; x.strokeRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.7); x.beginPath(); x.moveTo(cx, cy - r * 0.15); x.lineTo(cx, cy + r * 0.6); x.moveTo(cx - r * 0.25, cy + r * 0.35); x.lineTo(cx, cy + r * 0.6); x.lineTo(cx + r * 0.25, cy + r * 0.35); x.stroke(); };
  const wifi = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineCap = "round"; [1, 0.68, 0.36].forEach((s) => { x.lineWidth = r * 0.14; x.beginPath(); x.arc(cx, cy, r * s, -Math.PI * 0.78, -Math.PI * 0.22); x.stroke(); }); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r * 0.1, 0, 7); x.fill(); };
  const play = (x, cx, cy, r, c = "#fff") => { x.fillStyle = c; x.beginPath(); x.moveTo(cx - r * 0.4, cy - r * 0.55); x.lineTo(cx + r * 0.6, cy); x.lineTo(cx - r * 0.4, cy + r * 0.55); x.fill(); };
  const vid = (x, X, Y, W, H, t) => { const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, "#ff8a3d"); g.addColorStop(1, "#b57cff"); x.fillStyle = g; x.fillRect(X, Y, W, H); x.fillStyle = "rgba(255,255,255,.25)"; x.beginPath(); x.arc(X + W * (0.3 + 0.05 * Math.sin(t * 2)), Y + H * 0.6, H * 0.25, 0, 7); x.fill(); };
  // phone screen
  const P = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "video") { vid(x, 0, h * 0.3, w, h * 0.32, t); play(x, w / 2, h * 0.46, w * 0.12); return; }
    if (mode === "app") { appIcon(x, w / 2, h * 0.32, w * 0.2); txt(x, "Send files", w / 2, h * 0.47, w * 0.09, "#fff", "center", 800); txt(x, "to TV", w / 2, h * 0.53, w * 0.09, "#fff", "center", 800); x.fillStyle = "#232838"; x.fillRect(w * 0.15, h * 0.62, w * 0.7, h * 0.02); x.fillStyle = AC; x.fillRect(w * 0.15, h * 0.62, w * 0.7 * k, h * 0.02); txt(x, k < 1 ? "Installing…" : "Installed ✓", w / 2, h * 0.68, w * 0.07, k < 1 ? "#99a" : AC, "center", 700); return; }
    if (mode === "home") { appIcon(x, w / 2, h * 0.2, w * 0.13); btn(x, w * 0.12, h * 0.4, w * 0.76, h * 0.09, "Send", k > 0.5, w * 0.1); btn(x, w * 0.12, h * 0.54, w * 0.76, h * 0.09, "Receive", false, w * 0.1); wifi(x, w / 2, h * 0.84, w * 0.13, AC); return; }
    if (mode === "pick") { txt(x, "Select video", w * 0.08, h * 0.07, w * 0.08); for (let i = 0; i < 6; i++) { const X = w * (0.06 + (i % 2) * 0.46), Y = h * (0.13 + Math.floor(i / 2) * 0.15), W = w * 0.42, H = h * 0.13; vid(x, X, Y, W, H, t + i); if (i === 0 && k > 0.2) { x.strokeStyle = AC; x.lineWidth = w * 0.025; x.strokeRect(X, Y, W, H); } }
      if (k > 0.45) { x.fillStyle = "#1a1f2c"; x.fillRect(0, h * 0.6, w, h * 0.4); txt(x, "Choose device", w * 0.08, h * 0.65, w * 0.075); ["Living Room TV", "Amma's phone"].forEach((s, i) => { const on = i === 0 && k > 0.7; x.fillStyle = on ? "rgba(32,201,151,.25)" : "transparent"; x.fillRect(0, h * (0.7 + i * 0.09), w, h * 0.08); txt(x, (i === 0 ? "📺 " : "📱 ") + s, w * 0.08, h * (0.74 + i * 0.09), w * 0.07, on ? "#fff" : "#99a"); }); } return; }
    if (mode === "sent") { vid(x, w * 0.1, h * 0.25, w * 0.8, h * 0.2, t); txt(x, "Sending…", w / 2, h * 0.52, w * 0.08, "#fff", "center", 700); x.fillStyle = "#232838"; x.fillRect(w * 0.12, h * 0.58, w * 0.76, h * 0.02); x.fillStyle = AC; x.fillRect(w * 0.12, h * 0.58, w * 0.76 * k, h * 0.02); return; }
    if (mode === "recv") { appIcon(x, w / 2, h * 0.2, w * 0.13); btn(x, w * 0.12, h * 0.4, w * 0.76, h * 0.09, "Send", false, w * 0.1); btn(x, w * 0.12, h * 0.54, w * 0.76, h * 0.09, "Receive", true, w * 0.1); txt(x, k < 1 ? "Receiving…" : "Received ✓", w / 2, h * 0.75, w * 0.08, AC, "center", 800); return; } };
  // tv screen
  const TVs = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, w, h);
    if (mode === "off") { txt(x, "?", w / 2, h / 2, h * 0.5, "#3a4152", "center", 900); return; }
    if (mode === "app") { appIcon(x, w * 0.3, h * 0.45, h * 0.18); txt(x, "Send files to TV", w * 0.45, h * 0.4, h * 0.1, "#fff", "left", 800); x.fillStyle = "#232838"; x.fillRect(w * 0.45, h * 0.55, w * 0.4, h * 0.035); x.fillStyle = AC; x.fillRect(w * 0.45, h * 0.55, w * 0.4 * k, h * 0.035); return; }
    if (mode === "wifi") { wifi(x, w / 2, h * 0.68, h * 0.42, k > 0.3 ? AC : "#3a4152"); txt(x, "Same WiFi", w / 2, h * 0.86, h * 0.1, "#fff", "center", 800); return; }
    if (mode === "home") { btn(x, w * 0.1, h * 0.3, w * 0.36, h * 0.3, "Send", false, h * 0.11); btn(x, w * 0.54, h * 0.3, w * 0.36, h * 0.3, "Receive", k > 0.5, h * 0.11); if (k > 0.5) { txt(x, "Waiting for files" + ".".repeat(1 + Math.floor(t * 3) % 3), w / 2, h * 0.8, h * 0.09, "#99a", "center", 600); } return; }
    if (mode === "recv") { txt(x, k < 1 ? "Receiving…" : "Received ✓", w / 2, h * 0.3, h * 0.12, AC, "center", 800); x.fillStyle = "#232838"; x.fillRect(w * 0.15, h * 0.5, w * 0.7, h * 0.05); x.fillStyle = AC; x.fillRect(w * 0.15, h * 0.5, w * 0.7 * k, h * 0.05); return; }
    if (mode === "play") { vid(x, 0, 0, w, h, t); play(x, w / 2, h / 2, h * 0.18 * (1 - k)); } };
  const phone = (g, w = 0.78, h = 1.5) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, w, h, 0.08, 0.1, clay("#16131a"), 0, 0, -0.04); ph.scr = panel(ph, w * 0.9, h * 0.94, (x, W, H) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, W, H); }, { power: 1.05 }); ph.scr.position.z = 0.02; return ph; };
  const tv = (g) => { const T = new kit.THREE.Group(); g.add(T); rbox(T, 2.0, 1.2, 0.08, 0.03, clay("#0a0a0d"), 0, 0, -0.04); T.scr = panel(T, 1.9, 1.08, (x, W, H) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, W, H); }, { power: 1.0 }); T.scr.position.z = 0.01; return T; };
  const base = (g, two) => { if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#08141a", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#0f4a3a", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const R = { dust: motes(g, { box: [4, 3, 2], n: 20 }) };
    if (two) { R.ph = phone(g, 0.7, 1.35); R.ph.position.set(-0.55, 1.9, 0.2); R.ph2 = phone(g, 0.7, 1.35); R.ph2.position.set(0.55, 3.75, -0.2); }
    else { R.tv = tv(g); R.tv.position.set(0, 3.75, -0.6); R.ph = phone(g); R.ph.position.set(0, 1.95, 0.5); }
    R.dot = panel(g, 0.18, 0.18, (x, W, H) => { x.fillStyle = AC; x.beginPath(); x.arc(W / 2, H / 2, W * 0.45, 0, 7); x.fill(); }, { power: 1.4 }); R.dot.scale.setScalar(0.001);
    return R; };
  const C = (t, d, a = 7.6, b = 7.1) => { const dr = drift(t, 0.01); cam(dr.x, 2.5 + dr.y, 0.6 + lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.5, 0, 32); };
  const fly = (R, A, B, k) => { if (k <= 0 || k >= 1) { R.dot.scale.setScalar(0.001); return; } R.dot.scale.setScalar(1); R.dot.position.set(lerp(A.x, B.x, k), lerp(A.y, B.y, k) + Math.sin(k * Math.PI) * 0.3, lerp(A.z, B.z, k) + 0.1); };
  return {
    b1: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("video", t)); R.tv.scr.paint(TVs("off", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(1.0, 1.95, s); C(t, d, 8.0, 7.3); } },
    b2: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const q = prog(t, 0.3, kit.at("install") + 0.6); R.ph.scr.paint(P("app", t, q)); R.tv.scr.paint(TVs("app", t, q)); C(t, d, 7.4, 7.0); } },
    b3: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("home", t, 0)); R.tv.scr.paint(TVs("wifi", t, prog(t, kit.at("WiFi") - 0.4, kit.at("WiFi")))); C(t, d, 7.3, 6.9); } },
    b4: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("home", t, 0)); R.tv.scr.paint(TVs("home", t, prog(t, kit.at("Receive") - 0.2, kit.at("Receive")))); R.tv.position.z = lerp(-0.6, -0.3, prog(t, 0, d, ease.out)); C(t, d, 7.2, 6.8); } },
    b5: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("തിരഞ്ഞെടുക്കൂ"); const q = prog(t, 0.1, a + 0.2); const f = prog(t, a + 0.1, a + 0.8); R.ph.scr.paint(f > 0 ? P("sent", t, f) : P("pick", t, q)); R.tv.scr.paint(f > 0 ? TVs("recv", t, f) : TVs("home", t, 1)); fly(R, R.ph.position, R.tv.position, f); C(t, d, 7.3, 6.9); } },
    b6: { build(g) { return base(g, true); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("അയക്കാം"); const f = prog(t, a - 0.6, a + 0.3); R.ph.scr.paint(f > 0 ? P("sent", t, f) : P("pick", t, 1)); R.ph2.scr.paint(P("recv", t, f)); fly(R, R.ph.position, R.ph2.position, f); C(t, d, 7.4, 7.0); } },
    b7: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("recv", t, 1)); R.tv.scr.paint(TVs("play", t, prog(t, 0.1, 0.6))); C(t, d, 6.9, 7.6); } },
  };
};
