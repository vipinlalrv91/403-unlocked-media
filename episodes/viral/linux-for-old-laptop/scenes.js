export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#FFC93C", RED = "#ff4d4f", NAVY = "#06140c", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#1a1405", floorColor: "#06080a" });
    const s = spill(g, 5, 4, "#a8801f", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.6, d: 1.9, color: "#2a2f38" }); return { dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const txt = (x, s, X, Y, px, c = "#fff", al = "center", wt = 800, f = "Inter") => { x.fillStyle = c; x.font = `${wt} ${px}px ${f}`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
  const laptop = (g) => { const L = new T.Group(); g.add(L); rbox(L, 1.3, 0.05, 0.85, 0.03, metal("#5d636e"), 0, 0.025, 0);
    box(L, 1.1, 0.006, 0.45, clay("#1c1f24"), 0, 0.052, -0.08); const lid = new T.Group(); L.add(lid); lid.position.set(0, 0.05, -0.42);
    rbox(lid, 1.3, 0.85, 0.035, 0.03, metal("#5d636e"), 0, 0.425, 0); L.scr = panel(lid, 1.2, 0.75, (x, w, h) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); }, { power: 0.85 }); L.scr.position.set(0, 0.425, 0.02);
    lid.rotation.x = -0.22; L.position.set(0, TOP, 0.1); return L; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.28, size: 0.5, color: bad ? "#fff" : NAVY, bg: bad ? RED : AC, weight: 900 });
  const term = (x, w, h, lines, cur) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); x.fillStyle = "#151a20"; x.fillRect(0, 0, w, h * 0.09); [RED, "#ffb020", "#3ddc84"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(w * (0.04 + i * 0.035), h * 0.045, h * 0.018, 0, 7); x.fill(); });
    lines.forEach((l, i) => txt(x, l[0], w * 0.04, h * (0.2 + i * 0.13), w * 0.048, l[1] || AC, "left", 700, "monospace")); if (cur && Math.floor(Date.now() / 1) % 1 === 0) {} };
  const B = {
 b1: { tags: [["DON'T THROW IT!", 1.45, 1, 1.18, "laptop"]], paint: (x, w, h, t) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "⏳", w / 2, h * 0.4, w * 0.18); txt(x, "Loading... 12%", w / 2, h * 0.7, w * 0.07, RED, "center", 900); } },
 b2: { tags: [["FREE LINUX", 1.1, 0, 1.72, 0.3], ["NEW LIFE", 0.95, 0, 1.44, "ജീവൻ"]], paint: (x, w, h, t) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "🐧", w / 2, h * 0.38, w * 0.2); txt(x, "Linux Mint", w / 2, h * 0.65, w * 0.1, AC, "center", 900); txt(x, "Free · Open source", w / 2, h * 0.8, w * 0.05, "#cfd6e4"); } },
 b3: { tags: [["2 GB RAM", 0.95, 0, 1.72, 0.3], ["20 GB STORAGE", 1.3, 0, 1.44, "storage"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); txt(x, "Minimum", w / 2, h * 0.16, w * 0.06, "#cfd6e4");
     [["RAM", "2 GB", "4 GB rec."], ["Disk", "20 GB", "100 GB rec."], ["CPU", "64-bit", ""]].forEach((r, i) => { const y = h * (0.35 + i * 0.2); txt(x, r[0], w * 0.12, y, w * 0.06, "#cfd6e4", "left", 700); txt(x, r[1], w * 0.5, y, w * 0.075, AC, "center", 900); txt(x, r[2], w * 0.88, y, w * 0.045, "#8a94a6", "right", 700); }); } },
 b4: { tags: [["TRY FROM USB", 1.3, 0, 1.72, "try"]],
   build: (g, R) => { R.u = new T.Group(); g.add(R.u); rbox(R.u, 0.12, 0.05, 0.3, 0.015, clay(AC), 0, 0, 0); box(R.u, 0.08, 0.03, 0.1, metal("#c0c6d0"), 0, 0, -0.19); R.u.position.set(0.9, TOP + 0.08, 0.3); },
   upd: (R, t) => { const k = prog(t, 0.2, 0.9, ease.out); R.u.position.x = 1.6 - 0.9 * k; R.u.rotation.y = Math.PI / 2; },
   paint: (x, w, h, t) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "Live USB", w / 2, h * 0.3, w * 0.09, AC, "center", 900); txt(x, "Try without installing", w / 2, h * 0.5, w * 0.06); const k = prog(t, 0.5, 2.0); x.fillStyle = "#1c232c"; x.fillRect(w * 0.2, h * 0.68, w * 0.6, h * 0.06); x.fillStyle = AC; x.fillRect(w * 0.2, h * 0.68, w * 0.6 * k, h * 0.06); } },
 b5: { tags: [["BACKUP FIRST", 1.3, 1, 1.72, "backup"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); txt(x, "📁 Photos", w * 0.3, h * 0.35, w * 0.06, "#fff", "center"); txt(x, "📁 Docs", w * 0.3, h * 0.55, w * 0.06, "#fff", "center"); const k = prog(t, 0.4, 1.6); txt(x, "→", w * 0.55, h * 0.45, w * 0.1, AC); txt(x, "💾", w * 0.78, h * 0.45, w * 0.14 * (0.6 + 0.4 * k)); txt(x, "Backup, then install", w / 2, h * 0.82, w * 0.055, "#ffb020", "center", 900); } },
 b6: { tags: [["BROWSER · DOCS", 1.4, 0, 1.72, 0.3], ["ALL FREE", 0.95, 0, 1.44, "free"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); [["🌐", "Browser"], ["▶️", "YouTube"], ["📝", "Office"]].forEach((a, i) => { const k = prog(t, 0.2 + i * 0.35, 0.6 + i * 0.35, ease.back); const X = w * (0.2 + i * 0.3); txt(x, a[0], X, h * 0.45, w * 0.13 * Math.max(0.01, k)); txt(x, a[1], X, h * 0.68, w * 0.05, "#cfd6e4"); }); } },
 b7: { build: (g, R) => { R.ck = sign(g, "✓", { w: 0.45, h: 0.45, size: 0.8, color: "#fff", bg: "#2ecc71", weight: 900 }); }, upd: (R, t) => { R.ck.position.set(0, TOP + 1.65, 0.6); pop(R.ck, t, 0.3); },
   paint: (x, w, h) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "📲 Share", w / 2, h * 0.4, w * 0.12, AC, "center", 900); txt(x, "403 UNLOCKED", w / 2, h * 0.65, w * 0.08, "#fff", "center", 900); } },
};
  const out = {};
  for (const k in B) { const b = B[k]; out[k] = { build(g) { const R = base(g); R.l = laptop(g); R.tags = (b.tags || []).map(([s, w, bad]) => tag(g, s, w, bad)); if (b.build) b.build(g, R); return R; },
    update(R, t, kk, d) { R.dust.set(t); R.l.scr.paint((x, w, h) => b.paint(x, w, h, t, d));
      if (k === "b1") { const s = prog(t, 0, 0.45, ease.drop); R.l.position.y = TOP + (1 - s) * 1.3; R.l.rotation.y = (1 - s) * 3; }
      (b.tags || []).forEach(([s, w, bad, y, t0], i) => { R.tags[i].position.set(0, TOP + y, 0.6); pop(R.tags[i], t, typeof t0 === "string" ? at(t0, 1) - 0.25 : t0); });
      if (b.upd) b.upd(R, t, d); k === "b1" ? C(t, Math.min(d, 2.4), 8.6, 5.6, 1.45) : C(t, d, 6.0, 5.7); } }; }
  return out;
};
