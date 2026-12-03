export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#FFA94D";
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const btn = (x, X, Y, W, H, s, on, px) => { x.fillStyle = on ? AC : "#232838"; x.beginPath(); x.roundRect(X, Y, W, H, H * 0.3); x.fill(); txt(x, s, X + W / 2, Y + H / 2, px, on ? "#2a1606" : "#cfd3dc", "center", 800); };
  const appIcon = (x, cx, cy, r) => { x.fillStyle = AC; x.beginPath(); x.roundRect(cx - r, cy - r, 2 * r, 2 * r, r * 0.35); x.fill(); x.strokeStyle = "#2a1606"; x.lineWidth = r * 0.16; x.strokeRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.7); x.beginPath(); x.moveTo(cx, cy - r * 0.15); x.lineTo(cx, cy + r * 0.6); x.moveTo(cx - r * 0.25, cy + r * 0.35); x.lineTo(cx, cy + r * 0.6); x.lineTo(cx + r * 0.25, cy + r * 0.35); x.stroke(); };
  const wifi = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineCap = "round"; [1, 0.68, 0.36].forEach((s) => { x.lineWidth = r * 0.14; x.beginPath(); x.arc(cx, cy, r * s, -Math.PI * 0.78, -Math.PI * 0.22); x.stroke(); }); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r * 0.1, 0, 7); x.fill(); };
  const play = (x, cx, cy, r, c = "#fff") => { x.fillStyle = c; x.beginPath(); x.moveTo(cx - r * 0.4, cy - r * 0.55); x.lineTo(cx + r * 0.6, cy); x.lineTo(cx - r * 0.4, cy + r * 0.55); x.fill(); };
  const vid = (x, X, Y, W, H, t) => { const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, "#ff8a3d"); g.addColorStop(1, "#b57cff"); x.fillStyle = g; x.fillRect(X, Y, W, H); x.fillStyle = "rgba(255,255,255,.25)"; x.beginPath(); x.arc(X + W * (0.3 + 0.05 * Math.sin(t * 2)), Y + H * 0.6, H * 0.25, 0, 7); x.fill(); };

  const row = (x, w, y, h, a, b, c2) => { x.fillStyle = "#1c1f2a"; x.fillRect(w * 0.06, y, w * 0.88, h); txt(x, a, w * 0.1, y + h / 2, h * 0.38, "#ddd", "left", 700); if (b) txt(x, b, w * 0.9, y + h / 2, h * 0.38, c2 || AC, "right", 800); };
  const PH = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); x.fillStyle = "#1b2a6b"; x.fillRect(0, 0, w, h * 0.09); txt(x, "IRCTC", w * 0.08, h * 0.045, w * 0.08, "#fff", "left", 900);
    if (mode === "wl") { txt(x, "TATKAL", w / 2, h * 0.2, w * 0.1, "#fff", "center", 900); txt(x, "WL 87", w / 2, h * 0.35, w * 0.2, "#ff6b6b", "center", 900); txt(x, "😩", w / 2, h * 0.55, w * 0.2, "#fff", "center", 400); return; }
    if (mode === "aadhaar") { txt(x, "Aadhaar KYC", w * 0.08, h * 0.16, w * 0.08, "#fff", "left", 800); row(x, w, h * 0.22, h * 0.07, "Status", k > 0.5 ? "Verified ✓" : "Pending", k > 0.5 ? "#2ecc71" : "#ff6b6b"); txt(x, "OTP", w * 0.08, h * 0.38, w * 0.07, "#99a", "left", 700); [0, 1, 2, 3, 4, 5].forEach((i) => { x.fillStyle = "#1c1f2a"; x.fillRect(w * (0.08 + i * 0.145), h * 0.42, w * 0.12, h * 0.07); if (k > 0.5 + i * 0.07) txt(x, "•", w * (0.14 + i * 0.145), h * 0.455, w * 0.1, AC, "center", 900); }); return; }
    if (mode === "master") { txt(x, "Master List", w * 0.08, h * 0.16, w * 0.08, "#fff", "left", 800); ["Amma · 52 · F", "Achan · 56 · M", "Ammu · 24 · F", "Me · 27 · M"].forEach((s, i) => { if (k > i * 0.22) row(x, w, h * (0.22 + i * 0.09), h * 0.07, "👤 " + s, "✓"); }); return; }
    if (mode === "wallet") { txt(x, "IRCTC eWallet", w * 0.08, h * 0.16, w * 0.08, "#fff", "left", 800); txt(x, "₹ " + Math.round(3000 * k), w / 2, h * 0.32, w * 0.16, AC, "center", 900); btn(x, w * 0.15, h * 0.45, w * 0.7, h * 0.07, "Add money", k < 1, w * 0.07); return; }
    if (mode === "login") { txt(x, "Logged in ✓", w / 2, h * 0.2, w * 0.09, "#2ecc71", "center", 800); row(x, w, h * 0.28, h * 0.07, "From", "ERS"); row(x, w, h * 0.37, h * 0.07, "To", "MAS"); row(x, w, h * 0.46, h * 0.07, "Quota", "TATKAL"); btn(x, w * 0.15, h * 0.6, w * 0.7, h * 0.08, "Book Now", k > 0.5, w * 0.08); return; }
    if (mode === "ok") { txt(x, "You", w / 2, h * 0.2, w * 0.08, "#99a", "center", 700); txt(x, "✓", w / 2, h * 0.36, w * 0.3, "#2ecc71", "center", 900); txt(x, "Agents ✕", w / 2, h * 0.55, w * 0.09, "#ff6b6b", "center", 800); } };
  const board = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#101010"; x.fillRect(0, 0, w, h); x.fillStyle = "#1b2a6b"; x.fillRect(0, 0, w, h * 0.2); txt(x, "TATKAL", w * 0.05, h * 0.1, h * 0.12, "#fff", "left", 900);
    const L = (s, y, c = "#ffd43b", px = 0.13) => txt(x, s, w * 0.06, h * y, h * px, c, "left", 800);
    if (mode === "wl") { L("ERS → MAS  ·  TQ", 0.38); L("WAITLIST  87", 0.6, "#ff6b6b"); L("REGRET", 0.82, "#ff6b6b"); return; }
    if (mode === "steps") { ["1  Aadhaar ✓", "2  Master List ✓", "3  eWallet ✓"].forEach((s, i) => L(s, 0.36 + i * 0.22, i < Math.ceil(k * 3) ? "#2ecc71" : "#555")); return; }
    if (mode === "clock") { const sec = Math.floor(lerp(55 * 60, 60 * 60, k)); const mm = Math.floor(sec / 60), ss = sec % 60; const s = mm >= 60 ? "10:00:00" : "09:" + String(mm).padStart(2, "0") + ":" + String(ss).padStart(2, "0"); txt(x, s, w / 2, h * 0.5, h * 0.3, mm >= 60 ? "#2ecc71" : "#ffd43b", "center", 900); txt(x, "AC 10:00   ·   SL 11:00", w / 2, h * 0.82, h * 0.1, "#ddd", "center", 700); return; }
    if (mode === "agents") { L("10:00 – 10:30", 0.4); L("AGENTS   ✕", 0.62, "#ff6b6b"); L("YOU      ✓", 0.84, "#2ecc71"); return; }
    if (mode === "go") { L("ERS → MAS  ·  TQ", 0.38); L("READY ✓", 0.6, "#2ecc71"); L("BEST CHANCE ⚡", 0.82, "#ffd43b"); } };
  const phone = (g, w = 0.78, h = 1.5) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, w, h, 0.08, 0.1, clay("#16131a"), 0, 0, -0.04); ph.scr = panel(ph, w * 0.9, h * 0.94, (x, W, H) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, W, H); }, { power: 1.05 }); ph.scr.position.z = 0.02; return ph; };
  const tv = (g) => { const T = new kit.THREE.Group(); g.add(T); rbox(T, 2.0, 1.2, 0.08, 0.03, clay("#0a0a0d"), 0, 0, -0.04); T.scr = panel(T, 1.9, 1.08, (x, W, H) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, W, H); }, { power: 1.0 }); T.scr.position.z = 0.01; return T; };
  const base = (g, two) => { if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#1a1008", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#4a2a0f", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const R = { dust: motes(g, { box: [4, 3, 2], n: 20 }) };
    if (two) { R.ph = phone(g, 0.7, 1.35); R.ph.position.set(-0.55, 1.9, 0.2); R.ph2 = phone(g, 0.7, 1.35); R.ph2.position.set(0.55, 3.75, -0.2); }
    else { R.tv = tv(g); R.tv.position.set(0, 3.75, -0.6); R.ph = phone(g); R.ph.position.set(0, 1.95, 0.5); }
    R.dot = panel(g, 0.18, 0.18, (x, W, H) => { x.fillStyle = AC; x.beginPath(); x.arc(W / 2, H / 2, W * 0.45, 0, 7); x.fill(); }, { power: 1.4 }); R.dot.scale.setScalar(0.001);
    return R; };
  const C = (t, d, a = 7.6, b = 7.1) => { const dr = drift(t, 0.01); cam(dr.x, 2.5 + dr.y, 0.6 + lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.5, 0, 32); };
  const fly = (R, A, B, k) => { if (k <= 0 || k >= 1) { R.dot.scale.setScalar(0.001); return; } R.dot.scale.setScalar(1); R.dot.position.set(lerp(A.x, B.x, k), lerp(A.y, B.y, k) + Math.sin(k * Math.PI) * 0.3, lerp(A.z, B.z, k) + 0.1); };
  return {
    b1: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("wl", t)); R.tv.scr.paint(board("wl", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(1.0, 1.95, s); R.tv.scale.setScalar(Math.max(0.001, prog(t, 1.2, 1.6, ease.back))); C(t, d, 8.0, 7.2); } },
    b2: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("aadhaar", t, prog(t, kit.at("verify") - 0.4, kit.at("verify") + 1.5))); R.tv.scr.paint(board("steps", t, prog(t, kit.at("verify") - 0.2, kit.at("verify")) * 0.34)); C(t, d, 7.4, 7.0); } },
    b3: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("master", t, prog(t, 0.1, kit.at("save") + 0.3))); R.tv.scr.paint(board("steps", t, 0.34 + 0.33 * prog(t, kit.at("save") - 0.2, kit.at("save")))); C(t, d, 7.3, 6.9); } },
    b4: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("wallet", t, prog(t, 0.3, kit.at("പണം") + 0.3, ease.out))); R.tv.scr.paint(board("steps", t, 0.67 + 0.33 * prog(t, kit.at("പണം") - 0.2, kit.at("പണം")))); C(t, d, 7.3, 6.9); } },
    b5: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("login"); R.ph.scr.paint(t > a - 0.2 ? PH("login", t, prog(t, a + 0.3, a + 0.6)) : PH("wallet", t, 1)); R.tv.scr.paint(board("clock", t, prog(t, 0.2, d - 0.2))); R.tv.position.z = lerp(-0.6, -0.3, prog(t, 0, d, ease.out)); C(t, d, 7.2, 6.8); } },
    b6: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("ok", t)); R.tv.scr.paint(board("agents", t)); const a = kit.at("ഇല്ല"); R.tv.rotation.z = Math.sin(t * 22) * 0.02 * prog(t, a - 0.1, a + 0.1) * (1 - prog(t, a + 0.4, a + 0.7)); C(t, d, 7.3, 6.9); } },
    b7: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(PH("login", t, 1)); R.tv.scr.paint(board("go", t)); C(t, d, 6.9, 7.6); } },
  };
};
