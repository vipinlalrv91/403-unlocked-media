export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#B57CFF";
  const txt = (x, s, X, Y, px, c = "#fff", al = "left", wt = 700) => { x.fillStyle = c; x.font = `${wt} ${px}px Inter`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const btn = (x, X, Y, W, H, s, on, px) => { x.fillStyle = on ? AC : "#232838"; x.beginPath(); x.roundRect(X, Y, W, H, H * 0.3); x.fill(); txt(x, s, X + W / 2, Y + H / 2, px, on ? "#1a0d2a" : "#cfd3dc", "center", 800); };
  const appIcon = (x, cx, cy, r) => { x.fillStyle = AC; x.beginPath(); x.roundRect(cx - r, cy - r, 2 * r, 2 * r, r * 0.35); x.fill(); x.strokeStyle = "#1a0d2a"; x.lineWidth = r * 0.16; x.strokeRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.7); x.beginPath(); x.moveTo(cx, cy - r * 0.15); x.lineTo(cx, cy + r * 0.6); x.moveTo(cx - r * 0.25, cy + r * 0.35); x.lineTo(cx, cy + r * 0.6); x.lineTo(cx + r * 0.25, cy + r * 0.35); x.stroke(); };
  const wifi = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineCap = "round"; [1, 0.68, 0.36].forEach((s) => { x.lineWidth = r * 0.14; x.beginPath(); x.arc(cx, cy, r * s, -Math.PI * 0.78, -Math.PI * 0.22); x.stroke(); }); x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r * 0.1, 0, 7); x.fill(); };
  const play = (x, cx, cy, r, c = "#fff") => { x.fillStyle = c; x.beginPath(); x.moveTo(cx - r * 0.4, cy - r * 0.55); x.lineTo(cx + r * 0.6, cy); x.lineTo(cx - r * 0.4, cy + r * 0.55); x.fill(); };
  const vid = (x, X, Y, W, H, t) => { const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, "#ff8a3d"); g.addColorStop(1, "#b57cff"); x.fillStyle = g; x.fillRect(X, Y, W, H); x.fillStyle = "rgba(255,255,255,.25)"; x.beginPath(); x.arc(X + W * (0.3 + 0.05 * Math.sin(t * 2)), Y + H * 0.6, H * 0.25, 0, 7); x.fill(); };

  const fig = (x, cx, by, s, c, a = 1) => { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.arc(cx, by - s * 0.82, s * 0.13, 0, 7); x.fill(); x.beginPath(); x.roundRect(cx - s * 0.13, by - s * 0.66, s * 0.26, s * 0.42, s * 0.1); x.fill(); x.fillRect(cx - s * 0.11, by - s * 0.3, s * 0.08, s * 0.3); x.fillRect(cx + s * 0.03, by - s * 0.3, s * 0.08, s * 0.3); x.globalAlpha = 1; };
  const scene = (x, X, Y, W, H, fx, t, k = 1) => { x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
    const neon = fx === "neon" && k > 0.5;
    const g = x.createLinearGradient(0, Y, 0, Y + H); if (neon) { g.addColorStop(0, "#0a0420"); g.addColorStop(1, "#1a0630"); } else { g.addColorStop(0, "#7cc7ff"); g.addColorStop(1, "#ffd9a8"); } x.fillStyle = g; x.fillRect(X, Y, W, H);
    if (!neon) { x.fillStyle = "#ffcf5a"; x.beginPath(); x.arc(X + W * 0.78, Y + H * 0.28, H * 0.12, 0, 7); x.fill(); }
    x.fillStyle = neon ? "transparent" : "#3f8f5a"; x.strokeStyle = "#ff3df0"; x.lineWidth = H * 0.02; x.beginPath(); x.moveTo(X, Y + H * 0.8); x.quadraticCurveTo(X + W * 0.3, Y + H * 0.55, X + W * 0.6, Y + H * 0.75); x.quadraticCurveTo(X + W * 0.85, Y + H * 0.62, X + W, Y + H * 0.72); x.lineTo(X + W, Y + H); x.lineTo(X, Y + H); x.closePath(); if (neon) { x.shadowColor = "#ff3df0"; x.shadowBlur = H * 0.08; x.stroke(); x.shadowBlur = 0; } else x.fill();
    const fx0 = X + W * 0.5, by = Y + H * 0.92, s = H * 0.62;
    if (fx === "ghost") [0.12, 0.2, 0.28].forEach((d, i) => fig(x, fx0 - W * d * 1.3 * k, by, s, "#e8f0ff", 0.35 + 0.12 * (2 - i)));
    if (neon) { x.shadowColor = "#3df5ff"; x.shadowBlur = H * 0.1; fig(x, fx0, by, s, "#3df5ff"); x.shadowBlur = 0; } else fig(x, fx0, by, s, "#2b2238");
    if (fx === "polaroid" && k > 0.5) { x.fillStyle = "rgba(255,200,140,.25)"; x.fillRect(X, Y, W, H); for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`; x.fillRect(X + Math.random() * W, Y + Math.random() * H, 2, 2); } }
    x.restore(); };
  const big = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, w, h);
    if (mode === "photo" || mode === "ghost" || mode === "neon") { scene(x, 0, 0, w, h, mode, t, k); return; }
    if (mode === "spotify") { if (k < 0.5) { scene(x, 0, 0, w, h, "", t); return; } x.fillStyle = "#121212"; x.fillRect(0, 0, w, h); scene(x, w * 0.05, h * 0.1, h * 0.8, h * 0.8, "", t); const X = w * 0.05 + h * 0.86; txt(x, "Now Playing", X, h * 0.2, h * 0.07, "#9aa", "left", 600); txt(x, "My Photo", X, h * 0.35, h * 0.12, "#fff", "left", 900); txt(x, "You", X, h * 0.48, h * 0.08, "#bbb", "left", 600); x.fillStyle = "#444"; x.fillRect(X, h * 0.62, w * 0.42, h * 0.02); x.fillStyle = "#1ed760"; x.fillRect(X, h * 0.62, w * 0.42 * ((t * 0.08) % 1), h * 0.02); x.fillStyle = "#fff"; x.beginPath(); x.arc(X + w * 0.21, h * 0.8, h * 0.09, 0, 7); x.fill(); play(x, X + w * 0.212, h * 0.8, h * 0.08, "#121212"); txt(x, "⏮", X + w * 0.09, h * 0.8, h * 0.09, "#fff", "center", 700); txt(x, "⏭", X + w * 0.33, h * 0.8, h * 0.09, "#fff", "center", 700); return; }
    if (mode === "polaroid") { if (k < 0.5) { scene(x, 0, 0, w, h, "", t); return; } x.fillStyle = "#2a2230"; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.rotate(-0.05); x.fillStyle = "#f7f3ea"; x.fillRect(-h * 0.42, -h * 0.46, h * 0.84, h * 0.94); scene(x, -h * 0.37, -h * 0.41, h * 0.74, h * 0.68, "polaroid", t, 1); txt(x, "Dec 2026", 0, h * 0.37, h * 0.07, "#555", "center", 600); x.restore(); return; }
    if (mode === "multi") { ["", "ghost", "neon", "polaroid"].forEach((m, i) => scene(x, w * (0.02 + (i % 2) * 0.49), h * (0.03 + Math.floor(i / 2) * 0.49), w * 0.47, h * 0.45, m, t, 1)); } };
  const chat = (code, t, k = 1, note) => (x, w, h) => { x.fillStyle = "#14141a"; x.fillRect(0, 0, w, h); txt(x, "ChatGPT", w * 0.5, h * 0.05, w * 0.08, "#fff", "center", 800);
    scene(x, w * 0.4, h * 0.12, w * 0.52, h * 0.22, "", t);
    if (code) { const s = code.slice(0, Math.max(1, Math.ceil(k * 1.6 * code.length))); x.fillStyle = "#2f2f3a"; x.beginPath(); x.roundRect(w * 0.3, h * 0.37, w * 0.62, h * 0.07, h * 0.03); x.fill(); txt(x, s, w * 0.88, h * 0.405, w * 0.08, AC, "right", 800); }
    if (note) { x.fillStyle = "#2f2f3a"; x.beginPath(); x.roundRect(w * 0.08, h * 0.47, w * 0.84, h * 0.14, h * 0.03); x.fill(); txt(x, "/ghostwalk", w * 0.14, h * 0.505, w * 0.07, AC, "left", 800); txt(x, "+ ഞാൻ നടക്കുന്നതുപോലെ", w * 0.14, h * 0.57, w * 0.055, "#ddd", "left", 600); }
    else if (code && k > 0.6) { txt(x, "✨ Image ready", w * 0.1, h * 0.52, w * 0.07, "#ccc", "left", 600); }
    x.fillStyle = "#23232c"; x.beginPath(); x.roundRect(w * 0.05, h * 0.88, w * 0.9, h * 0.07, h * 0.035); x.fill(); txt(x, "+  Message", w * 0.12, h * 0.915, w * 0.06, "#778", "left", 600); };
  const phone = (g, w = 0.78, h = 1.5) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, w, h, 0.08, 0.1, clay("#16131a"), 0, 0, -0.04); ph.scr = panel(ph, w * 0.9, h * 0.94, (x, W, H) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, W, H); }, { power: 1.05 }); ph.scr.position.z = 0.02; return ph; };
  const tv = (g) => { const T = new kit.THREE.Group(); g.add(T); rbox(T, 2.0, 1.2, 0.04, 0.03, clay("#f3f0ea"), 0, 0, -0.04); T.scr = panel(T, 1.9, 1.08, (x, W, H) => { x.fillStyle = "#0b0d14"; x.fillRect(0, 0, W, H); }, { power: 1.0 }); T.scr.position.z = 0.01; return T; };
  const base = (g, two) => { if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, "night", { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: "#0f0a1a", floorColor: "#07080d" });
    const s = spill(g, 5, 4, "#2a1450", 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const R = { dust: motes(g, { box: [4, 3, 2], n: 20 }) };
    if (two) { R.ph = phone(g, 0.7, 1.35); R.ph.position.set(-0.55, 1.9, 0.2); R.ph2 = phone(g, 0.7, 1.35); R.ph2.position.set(0.55, 3.75, -0.2); }
    else { R.tv = tv(g); R.tv.position.set(0, 3.75, -0.6); R.ph = phone(g); R.ph.position.set(0, 1.95, 0.5); }
    R.dot = panel(g, 0.18, 0.18, (x, W, H) => { x.fillStyle = AC; x.beginPath(); x.arc(W / 2, H / 2, W * 0.45, 0, 7); x.fill(); }, { power: 1.4 }); R.dot.scale.setScalar(0.001);
    return R; };
  const C = (t, d, a = 7.6, b = 7.1) => { const dr = drift(t, 0.01); cam(dr.x, 2.5 + dr.y, 0.6 + lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.5, 0, 32); };
  const fly = (R, A, B, k) => { if (k <= 0 || k >= 1) { R.dot.scale.setScalar(0.001); return; } R.dot.scale.setScalar(1); R.dot.position.set(lerp(A.x, B.x, k), lerp(A.y, B.y, k) + Math.sin(k * Math.PI) * 0.3, lerp(A.z, B.z, k) + 0.1); };
  return {
    b1: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("code"); R.ph.scr.paint(chat("/????", t, 1)); R.tv.scr.paint(big("multi", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(1.0, 1.95, s); R.tv.scale.setScalar(Math.max(0.001, prog(t, Math.max(a - 0.3, 1.3), Math.max(a + 0.2, 1.8), ease.back))); C(t, d, 8.0, 7.2); } },
    b2: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("player"); R.ph.scr.paint(chat("/spotify", t, prog(t, 0.6, a))); R.tv.scr.paint(big("spotify", t, prog(t, a - 0.2, a))); C(t, d, 7.4, 7.0); } },
    b3: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("ghost"); R.ph.scr.paint(chat("/ghostwalk", t, prog(t, 0.1, a))); R.tv.scr.paint(big("ghost", t, prog(t, a - 0.4, a + 0.4, ease.out))); C(t, d, 7.3, 6.9); } },
    b4: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("photo"); R.ph.scr.paint(chat("/polaroid", t, prog(t, 0.1, a))); R.tv.scr.paint(big("polaroid", t, prog(t, a - 0.2, a))); C(t, d, 7.3, 6.9); } },
    b5: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); const a = kit.at("neon"); R.ph.scr.paint(chat("/neon", t, prog(t, 0.1, a))); R.tv.scr.paint(big("neon", t, prog(t, a - 0.3, a))); C(t, d, 7.2, 6.8); } },
    b6: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(chat("", t, 1, true)); R.tv.scr.paint(big("ghost", t, 1)); C(t, d, 7.3, 6.9); } },
    b7: { build(g) { return base(g); }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(chat("/neon", t, 1)); R.tv.scr.paint(big("multi", t)); C(t, d, 6.9, 7.6); } },
  };
};
