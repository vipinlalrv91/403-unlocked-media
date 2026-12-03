export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#4DABF7";
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const btn = (x, X, Y, W, H, s, on, px) => { x.fillStyle = on ? AC : "#232838"; x.beginPath(); x.roundRect(X, Y, W, H, H * 0.3); x.fill(); txt(x, s, X + W / 2, Y + H / 2, px, on ? "#04182a" : "#cfd3dc", "center", 800); };
  const appIcon = (x, cx, cy, r) => { x.fillStyle = AC; x.beginPath(); x.roundRect(cx - r, cy - r, 2 * r, 2 * r, r * 0.35); x.fill(); x.strokeStyle = "#04182a"; x.lineWidth = r * 0.16; x.strokeRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.7); x.beginPath(); x.moveTo(cx, cy - r * 0.15); x.lineTo(cx, cy + r * 0.6); x.moveTo(cx - r * 0.25, cy + r * 0.35); x.lineTo(cx, cy + r * 0.6); x.lineTo(cx + r * 0.25, cy + r * 0.35); x.stroke(); };
  const wifi = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineCap = "round"; [1, 0.68, 0.36].forEach((s) => { x.lineWidth = r * 0.14; x.beginPath(); x.arc(cx, cy, r * s, -Math.PI * 0.78, -Math.PI * 0.22); x.stroke(); }); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r * 0.1, 0, 7); x.fill(); };
  const play = (x, cx, cy, r, c = "#fff") => { x.fillStyle = c; x.beginPath(); x.moveTo(cx - r * 0.4, cy - r * 0.55); x.lineTo(cx + r * 0.6, cy); x.lineTo(cx - r * 0.4, cy + r * 0.55); x.fill(); };
  const vid = (x, X, Y, W, H, t) => { const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, "#ff8a3d"); g.addColorStop(1, "#b57cff"); x.fillStyle = g; x.fillRect(X, Y, W, H); x.fillStyle = "rgba(255,255,255,.25)"; x.beginPath(); x.arc(X + W * (0.3 + 0.05 * Math.sin(t * 2)), Y + H * 0.6, H * 0.25, 0, 7); x.fill(); };

  const icon = (x, cx, cy, r) => { x.fillStyle = AC; x.beginPath(); x.roundRect(cx - r, cy - r, 2 * r, 2 * r, r * 0.35); x.fill(); play(x, cx + r * 0.08, cy, r * 0.9, "#04182a"); };
  const poster = (x, X, Y, W, H, i, badge) => { const cs = [["#ff8a3d", "#b57cff"], ["#20c997", "#4dabf7"], ["#fcc419", "#ff6b6b"], ["#b57cff", "#4dabf7"], ["#ff6b6b", "#ffa94d"], ["#4dabf7", "#20c997"]][i % 6]; const g = x.createLinearGradient(X, Y, X, Y + H); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]); x.fillStyle = g; x.beginPath(); x.roundRect(X, Y, W, H, W * 0.08); x.fill();
    if (badge === "free") { x.fillStyle = "#2ecc71"; x.fillRect(X, Y + H * 0.78, W, H * 0.22); txt(x, "FREE", X + W / 2, Y + H * 0.89, H * 0.13, "#04180c", "center", 900); }
    if (badge === "lock") { x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(X, Y, W, H); txt(x, "🔒", X + W / 2, Y + H * 0.42, H * 0.25, "#fff", "center", 900); txt(x, "PRIME", X + W / 2, Y + H * 0.75, H * 0.12, AC, "center", 900); } };
  const P = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "pay") { poster(x, w * 0.15, h * 0.15, w * 0.7, h * 0.35, 0); btn(x, w * 0.12, h * 0.58, w * 0.76, h * 0.08, "Subscribe ₹₹₹", false, w * 0.08); txt(x, "✕", w * 0.5, h * 0.78, w * 0.25, "#ff6b6b", "center", 900); return; }
    if (mode === "app") { icon(x, w / 2, h * 0.32, w * 0.2); txt(x, "Prime Video", w / 2, h * 0.48, w * 0.1, "#fff", "center", 800); x.fillStyle = "#232838"; x.fillRect(w * 0.15, h * 0.58, w * 0.7, h * 0.02); x.fillStyle = AC; x.fillRect(w * 0.15, h * 0.58, w * 0.7 * k, h * 0.02); txt(x, k < 1 ? "Installing…" : "Installed ✓", w / 2, h * 0.65, w * 0.07, k < 1 ? "#99a" : AC, "center", 700); return; }
    if (mode === "tabs") { ["Home", "Free to Me", "Movies"].forEach((s, i) => { const on = i === 1 && k > 0.5; const X = w * (0.04 + i * 0.32); btn(x, X, h * 0.06, w * 0.3, h * 0.06, s, on, w * 0.055); }); for (let i = 0; i < 4; i++) poster(x, w * (0.06 + (i % 2) * 0.46), h * (0.17 + Math.floor(i / 2) * 0.27), w * 0.42, h * 0.24, i + 1, k > 0.5 ? "free" : null); if (k > 0.5) { x.strokeStyle = AC; x.lineWidth = w * 0.02; x.beginPath(); x.roundRect(w * 0.36, h * 0.06, w * 0.3, h * 0.06, h * 0.018); x.stroke(); } return; }
    if (mode === "apk") { x.fillStyle = "#2a1215"; x.fillRect(0, 0, w, h); txt(x, "⚠", w / 2, h * 0.3, w * 0.35, "#ff6b6b", "center", 900); txt(x, "free_ott.apk", w / 2, h * 0.5, w * 0.085, "#fff", "center", 700); txt(x, "Malware risk", w / 2, h * 0.58, w * 0.08, "#ff8a80", "center", 800); txt(x, "✕", w / 2, h * 0.76, w * 0.3 * k, "#ff6b6b", "center", 900); return; }
    if (mode === "ok") { icon(x, w / 2, h * 0.3, w * 0.18); txt(x, "Free to Me", w / 2, h * 0.47, w * 0.09, AC, "center", 800); txt(x, "✓ Legal", w / 2, h * 0.6, w * 0.1, "#2ecc71", "center", 900); } };
  const TVs = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, w, h);
    if (mode === "off") { txt(x, "?", w / 2, h / 2, h * 0.5, "#3a4152", "center", 900); return; }
    if (mode === "app") { icon(x, w * 0.28, h * 0.45, h * 0.18); txt(x, "Prime Video", w * 0.43, h * 0.4, h * 0.12, "#fff", "left", 800); txt(x, "Free to Me", w * 0.43, h * 0.58, h * 0.09, k > 0.5 ? AC : "#556", "left", 700); return; }
    if (mode === "grid") { const n = Math.ceil(8 * k); for (let i = 0; i < n; i++) poster(x, w * (0.03 + (i % 4) * 0.245), h * (0.06 + Math.floor(i / 4) * 0.47), w * 0.22, h * 0.42, i, "free"); return; }
    if (mode === "mix") { for (let i = 0; i < 4; i++) poster(x, w * (0.03 + i * 0.245), h * 0.1, w * 0.22, h * 0.5, i, i === 3 && k > 0.5 ? "lock" : "free"); x.fillStyle = "#fcc419"; x.beginPath(); x.roundRect(w * 0.05, h * 0.72, w * 0.3, h * 0.17, h * 0.05); x.fill(); txt(x, "Ad · 0:" + String(15 - Math.floor(t * 2) % 15).padStart(2, "0"), w * 0.2, h * 0.805, h * 0.09, "#222", "center", 900); return; }
    if (mode === "play") { vid(x, 0, 0, w, h, t); play(x, w / 2, h / 2, h * 0.18 * (1 - k)); } };
  const phone = (g, w = 0.78, h = 1.5) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, w, h, 0.08, 0.1, clay("#16131a"), 0, 0, -0.04); ph.scr = panel(ph, w * 0.9, h * 0.94, (x, W, H) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, W, H); }, { power: 1.05 }); ph.scr.position.z = 0.02; return ph; };
  const tv = (g) => { const T = new kit.THREE.Group(); g.add(T); rbox(T, 2.0, 1.2, 0.08, 0.03, clay("#0a0a0d"), 0, 0, -0.04); T.scr = panel(T, 1.9, 1.08, (x, W, H) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, W, H); }, { power: 1.0 }); T.scr.position.z = 0.01; return T; };
  const base = (g, two) => { if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#080e1a", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#0f2a4a", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const R = { dust: motes(g, { box: [4, 3, 2], n: 20 }) };
    if (two) { R.ph = phone(g, 0.7, 1.35); R.ph.position.set(-0.55, 1.9, 0.2); R.ph2 = phone(g, 0.7, 1.35); R.ph2.position.set(0.55, 3.75, -0.2); }
    else { R.tv = tv(g); R.tv.position.set(0, 3.75, -0.6); R.ph = phone(g); R.ph.position.set(0, 1.95, 0.5); }
    R.dot = panel(g, 0.18, 0.18, (x, W, H) => { x.fillStyle = AC; x.beginPath(); x.arc(W / 2, H / 2, W * 0.45, 0, 7); x.fill(); }, { power: 1.4 }); R.dot.scale.setScalar(0.001);
    return R; };
  const C = (t, d, a = 7.6, b = 7.1) => { const dr = drift(t, 0.01); cam(dr.x, 2.5 + dr.y, 0.6 + lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.5, 0, 32); };
  const fly = (R, A, B, k) => { if (k <= 0 || k >= 1) { R.dot.scale.setScalar(0.001); return; } R.dot.scale.setScalar(1); R.dot.position.set(lerp(A.x, B.x, k), lerp(A.y, B.y, k) + Math.sin(k * Math.PI) * 0.3, lerp(A.z, B.z, k) + 0.1); };
  return {
    b1: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("pay", t)); R.tv.scr.paint(TVs("off", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(1.0, 1.95, s); R.tv.rotation.z = Math.sin(t * 3) * 0.02; C(t, d, 8.0, 7.2); } },
    b2: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const q = prog(t, 0.3, kit.at("install") + 0.6); R.ph.scr.paint(P("app", t, q)); R.tv.scr.paint(TVs("app", t, 0)); C(t, d, 7.4, 7.0); } },
    b3: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const q = prog(t, kit.at("tab") - 0.4, kit.at("tab")); R.ph.scr.paint(P("tabs", t, q)); R.tv.scr.paint(TVs("app", t, q)); C(t, d, 7.3, 6.9); } },
    b4: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("tabs", t, 1)); R.tv.scr.paint(TVs("grid", t, prog(t, 0.1, kit.at("movies")))); R.tv.position.z = lerp(-0.6, -0.3, prog(t, 0, d, ease.out)); C(t, d, 7.2, 6.8); } },
    b5: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("tabs", t, 1)); R.tv.scr.paint(TVs("mix", t, prog(t, kit.at("വേണം") - 0.3, kit.at("വേണം")))); C(t, d, 7.3, 6.9); } },
    b6: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("apk", t, prog(t, kit.at("വേണ്ട") - 0.2, kit.at("വേണ്ട") + 0.2, ease.back))); R.tv.scr.paint(TVs("off", t)); R.ph.rotation.z = Math.sin(t * 22) * 0.025 * prog(t, kit.at("വേണ്ട") - 0.1, kit.at("വേണ്ട") + 0.1) * (1 - prog(t, kit.at("വേണ്ട") + 0.5, kit.at("വേണ്ട") + 0.8)); C(t, d, 7.2, 6.8); } },
    b7: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(P("ok", t)); R.tv.scr.paint(TVs("play", t, prog(t, 0.1, 0.6))); C(t, d, 6.9, 7.6); } },
  };
};
