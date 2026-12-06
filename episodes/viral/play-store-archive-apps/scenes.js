export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = "#FF922B";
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
  const COLS = ["#e5484d", "#3fa9ff", "#2ecc71", "#ffb703", "#a06cff", "#ff6bb5", "#20c997", "#ff922b", "#5c7cfa"];
  const icon = (x, X, Y, s, c, dim, cloud) => { x.globalAlpha = dim ? 0.35 : 1; x.fillStyle = c; x.beginPath(); x.roundRect(X - s / 2, Y - s / 2, s, s, s * 0.28); x.fill(); x.globalAlpha = 1;
    if (cloud) { x.fillStyle = "#fff"; x.beginPath(); x.arc(X + s * 0.28, Y + s * 0.3, s * 0.2, 0, 7); x.fill(); txt(x, "☁", X + s * 0.28, Y + s * 0.31, s * 0.26, "#334", "center", 800); } };
  const grid = (x, w, h, arch, tapK) => { for (let i = 0; i < 9; i++) { const X = w * (0.2 + (i % 3) * 0.3), Y = h * (0.12 + Math.floor(i / 3) * 0.13); const a = arch.includes(i) && !(i === 4 && tapK >= 1);
      icon(x, X, Y, w * 0.18, COLS[i], a, a); if (i === 4 && tapK > 0 && tapK < 1) { x.strokeStyle = AC; x.lineWidth = w * 0.015; x.beginPath(); x.arc(X, Y, w * 0.13, -1.57, -1.57 + 6.28 * tapK); x.stroke(); } } };
  const storage = (x, w, h, t, k) => { txt(x, "Storage", w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800); const pct = 0.6 + 0.38 * k;
    bar(x, w * 0.07, h * 0.15, w * 0.86, h * 0.04, "#2a3040"); bar(x, w * 0.07, h * 0.15, w * 0.86 * pct, h * 0.04, pct > 0.9 ? "#e5484d" : AC);
    txt(x, `${Math.round(pct * 100)}% used`, w * 0.07, h * 0.23, w * 0.06, pct > 0.9 ? "#ff8a8a" : "#dde", "left", 800);
    if (k > 0.8) { bar(x, w * 0.1, h * 0.32, w * 0.8, h * 0.065, "#e5484d"); txt(x, "Storage full", w * 0.5, h * 0.352, w * 0.06, "#fff", "center", 800); } };
  const one = (x, w, h, t, k) => { icon(x, w * 0.5, h * 0.24, w * 0.34, COLS[1], k > 0.5, k > 0.5); txt(x, k > 0.5 ? "Archived" : "Big app · 1.2 GB", w * 0.5, h * 0.4, w * 0.06, "#fff", "center", 800);
    if (k > 0.5) { txt(x, "App removed · data kept", w * 0.5, h * 0.46, w * 0.05, "#ffc078", "center", 700); } };
  const B = () => (g) => base(g, "#1a1006", "#7a4a1a");
  const P = (R, fn) => R.ph.scr.paint((x, w, h) => { x.fillStyle = "#0d0f16"; x.fillRect(0, 0, w, h); fn(x, w, h); });
  return {
    b1: { build: B(), update(R, t, k, d) { R.dust.set(t); const kf = prog(t, 0.1, kit.at("full") + 0.1); P(R, (x, w, h) => storage(x, w, h, t, kf));
      const s = prog(t, 0, 0.45, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); R.ph.rotation.y = (1 - prog(t, 0, 0.9, ease.out)) * 6.28; R.ph.position.x = kf > 0.8 ? Math.sin(t * 40) * 0.03 : 0;
      const dr = drift(t, 0.02); cam(dr.x, 2.35 + dr.y, lerp(10.5, 6.4, prog(t, 0, 1.4, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: B(), update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => one(x, w, h, t, prog(t, kit.at("archive") - 0.3, kit.at("archive")))); C(t, d, 6.8, 6.2); } },
    b3: { build: B(), update(R, t, k, d) { R.dust.set(t); const s = t < kit.at("Settings") - 0.2 ? 0 : t < kit.at("General") - 0.3 ? 1 : 2;
      P(R, (x, w, h) => { const L = [["Play Store", ["Manage apps", "Payments", "Settings", "Help"], s >= 1 ? 2 : -1], ["Settings", ["General", "Network", "About"], 0]][s >= 2 ? 1 : 0]; list(x, w, h, L[0], L[1], s === 0 ? -1 : L[2]); }); C(t, d, 6.6, 6.0); } },
    b4: { build: B(), update(R, t, k, d) { R.dust.set(t); const on = prog(t, kit.at("on") - 0.2, kit.at("on")) > 0.5;
      P(R, (x, w, h) => { txt(x, "General", w * 0.07, h * 0.07, w * 0.085, "#fff", "left", 800); x.fillStyle = "rgba(255,146,43,.12)"; x.fillRect(0, h * 0.14, w, h * 0.14);
        txt(x, "Automatically archive apps", w * 0.07, h * 0.19, w * 0.052, "#fff", "left", 700); txt(x, "When storage is low", w * 0.07, h * 0.235, w * 0.042, "#9ab", "left", 600);
        x.fillStyle = on ? AC : "#3a4250"; x.beginPath(); x.roundRect(w * 0.76, h * 0.29, w * 0.17, h * 0.045, h * 0.0225); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * (on ? 0.89 : 0.8), h * 0.3125, h * 0.018, 0, 7); x.fill(); }); C(t, d, 6.6, 6.0); } },
    b5: { build: B(), update(R, t, k, d) { R.dust.set(t); const n = Math.floor(prog(t, 0.6, d * 0.6) * 3.99); const arch = [1, 4, 7].slice(0, n);
      P(R, (x, w, h) => { grid(x, w, h, arch, 0); if (t > kit.at("data") - 0.2) { bar(x, w * 0.12, h * 0.5, w * 0.76, h * 0.065, "#2ecc71"); txt(x, "✓ Your data is kept", w * 0.5, h * 0.532, w * 0.055, "#fff", "center", 800); } }); C(t, d, 6.6, 6.1); } },
    b6: { build: B(), update(R, t, k, d) { R.dust.set(t); const tk = prog(t, kit.at("tap"), kit.at("tap") + 1.4);
      P(R, (x, w, h) => { grid(x, w, h, [1, 4, 7], tk); if (tk > 0 && tk < 1) txt(x, "Downloading…", w * 0.5, h * 0.5, w * 0.055, "#ffc078", "center", 800); if (tk >= 1) txt(x, "Restored ✓", w * 0.5, h * 0.5, w * 0.06, "#8ce99a", "center", 800); }); C(t, d, 6.5, 6.0); } },
    b7: { build(g) { const R = base(g, "#1a1006", "#7a4a1a"); R.ck = check(g); return R; }, update(R, t, k, d) { R.dust.set(t); P(R, (x, w, h) => grid(x, w, h, [7], 0)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
