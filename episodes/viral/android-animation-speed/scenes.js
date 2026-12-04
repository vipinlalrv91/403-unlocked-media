export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#20C997";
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
  const scr = (mode, t, k = 1) => (x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h);
    if (mode === "lag") { const s = 0.3 + 0.7 * ((t * 0.35) % 1); x.fillStyle = "#1e2433"; x.beginPath(); x.roundRect(w * 0.5 - w * 0.42 * s, h * 0.45 - h * 0.3 * s, w * 0.84 * s, h * 0.6 * s, w * 0.05); x.fill();
      x.strokeStyle = "#ff8a80"; x.lineWidth = w * 0.025; x.beginPath(); x.arc(w * 0.5, h * 0.45, w * 0.1, t * 3, t * 3 + 4.5); x.stroke(); txt(x, "Loading…", w * 0.5, h * 0.82, w * 0.07, "#ff8a80", "center", 800); return; }
    if (mode === "build") { list(x, w, h, "About phone", ["Device name", "Model", "Android version", "Build number"], 3);
      const n = Math.min(7, Math.floor(k * 7.999)); for (let i = 0; i < 7; i++) { x.fillStyle = i < n ? AC : "#2a3040"; x.beginPath(); x.arc(w * (0.2 + i * 0.1), h * 0.6, w * 0.03, 0, 7); x.fill(); }
      txt(x, n + " / 7 taps", w * 0.5, h * 0.67, w * 0.06, "#cfe", "center", 700);
      if (n >= 7) { bar(x, w * 0.08, h * 0.8, w * 0.84, h * 0.07, "#2b3142"); txt(x, "You are now a developer!", w * 0.5, h * 0.835, w * 0.052, "#fff", "center", 700); } return; }
    if (mode === "dev") { list(x, w, h, "System", ["Languages", "Gestures", "Date & time", "Developer options"], k > 0.4 ? 3 : -1); if (k > 0.4) txt(x, "NEW", w * 0.84, h * 0.425, w * 0.05, AC, "center", 800); return; }
    if (mode === "scales" || mode === "warn") { txt(x, "Developer options", w * 0.07, h * 0.07, w * 0.075, "#fff", "left", 800);
      ["Window animation scale", "Transition animation scale", "Animator duration scale"].forEach((s, i) => { const y = h * (0.2 + i * 0.13); const on = mode === "warn" || k * 3 > i + 0.5;
        x.fillStyle = "rgba(32,201,151,.12)"; x.fillRect(0, y - h * 0.045, w, h * 0.1); txt(x, s, w * 0.07, y - h * 0.01, w * 0.05, "#fff", "left", 700); txt(x, on ? "0.5x" : "1x", w * 0.07, y + h * 0.03, w * 0.06, on ? AC : "#9aa", "left", 800); });
      if (mode === "warn") { bar(x, w * 0.1, h * 0.56, w * 0.8, h * 0.065, "#ffb703"); txt(x, "Only animations change", w * 0.5, h * 0.592, w * 0.052, "#1a1200", "center", 800); txt(x, "Don't touch other settings", w * 0.5, h * 0.66, w * 0.05, "#ffd8a8", "center", 700); } return; }
    if (mode === "fast" || mode === "end") { const s = mode === "end" ? 1 : Math.min(1, ((t * 1.2) % 1) * 3); x.fillStyle = "#1e2433"; x.beginPath(); x.roundRect(w * 0.5 - w * 0.42 * s, h * 0.42 - h * 0.32 * s, w * 0.84 * s, h * 0.64 * s, w * 0.05); x.fill();
      if (s > 0.9) { bar(x, w * 0.16, h * 0.2, w * 0.5, h * 0.03, "#dfe3ee"); bar(x, w * 0.16, h * 0.27, w * 0.66, h * 0.02, "#5b6275"); bar(x, w * 0.16, h * 0.32, w * 0.6, h * 0.02, "#5b6275"); }
      txt(x, "⚡ 2x feel", w * 0.5, h * 0.06, w * 0.08, AC, "center", 800); } };
  const B = () => (g) => base(g, "#08160f", "#145a3e");
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("lag", t)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.z = Math.sin(t * 22) * 0.04 * (1 - s) + (1 - s) * 0.3; R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28 + Math.sin(t * 2.2) * 0.25; R.ph.position.x = Math.sin(t * 1.7) * 0.25; const dr = drift(t, 0.02); cam(dr.x + Math.sin(t * 1.3) * 0.6, 2.35 + dr.y, lerp(10.5, 6.2, prog(t, 0, 1.6, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("build", t, prog(t, kit.at("tap") - 0.4, d - 0.3))); C(t, d, 7.0, 6.2); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("dev", t, prog(t, 0.1, kit.at("options")))); C(t, d, 6.6, 6.1); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("scales", t, prog(t, kit.at("animation") - 0.2, d - 0.2))); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.4, 5.9); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("fast", t)); R.ph.rotation.z = Math.sin(t * 3) * 0.02; C(t, d, 6.8, 6.2); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("warn", t, 1)); C(t, d, 6.4, 6.0); } },
    b7: { build(g) { const R = base(g, "#08160f", "#145a3e"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint(scr("end", t, 1)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
