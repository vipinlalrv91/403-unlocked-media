export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#4FC3F7", RED = "#ff4d4f", NAVY = "#06140c", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#071624", floorColor: "#06080a" });
    const s = spill(g, 5, 4, "#1f6fa8", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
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
 b1: { tags: [["BATTERY HEALTH?", 1.45, 0, 1.18, "ആരോഗ്യം"]], build: (g, R) => { R.bt = new T.Group(); g.add(R.bt); rbox(R.bt, 0.3, 0.55, 0.12, 0.04, clay("#e8ecf2"), 0, 0, 0); box(R.bt, 0.12, 0.06, 0.08, clay("#e8ecf2"), 0, 0.3, 0); R.fill = box(R.bt, 0.22, 0.45, 0.13, glow("#ffb020", 1.2), 0, -0.0, 0); R.bt.position.set(0.75, TOP + 0.5, 0.45); },
   upd: (R, t) => { const k = 0.35 + 0.3 * Math.abs(Math.sin(t)); R.fill.scale.y = k; R.fill.position.y = -0.225 * (1 - k); R.bt.rotation.y = Math.sin(t) * 0.4; },
   paint: (x, w, h, t) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "🔋 ?", w / 2, h * 0.45, w * 0.2); txt(x, "Battery health", w / 2, h * 0.75, w * 0.07, AC); } },
 b2: { tags: [["ONE COMMAND", 1.2, 0, 1.72, "മതി"]], paint: (x, w, h, t) => term(x, w, h, [["C:\\> _", "#fff"]]) },
 b3: { tags: [["RUN AS ADMIN", 1.25, 0, 1.72, 0.3], ["TYPE: powercfg", 1.45, 0, 1.44, "type"]],
   paint: (x, w, h, t, d) => { const c = "powercfg /batteryreport"; const T0 = at("type", 2.5) - 0.8; const n = Math.floor(prog(t, T0, T0 + 1.2) * c.length);
     term(x, w, h, [["Administrator: Command Prompt", "#8a93a6"], ["C:\\WINDOWS\\system32> " + c.slice(0, n), "#fff"]]); } },
 b4: { tags: [["battery-report.html", 1.75, 0, 1.72, "file"]], paint: (x, w, h, t) => term(x, w, h, [["C:\\> powercfg /batteryreport", "#fff"], ["Battery life report saved to", "#cfd6e4"], ["...\\battery-report.html", AC]].slice(0, 1 + Math.floor(t * 2))) },
 b5: { tags: [["COMPARE CAPACITY", 1.6, 0, 1.72, "നോക്കൂ"]],
   paint: (x, w, h, t) => { x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h); txt(x, "Battery report", w * 0.06, h * 0.1, w * 0.06, "#1a2230", "left", 900);
     const k = prog(t, 0.4, 1.6); [["DESIGN CAPACITY", 1, "#4a90d9", "50,000 mWh"], ["FULL CHARGE CAPACITY", 0.78, RED, "39,000 mWh"]].forEach(([a, f, c, v], i) => { const Y = h * (0.3 + i * 0.27);
       txt(x, a, w * 0.06, Y, w * 0.045, "#3a4250", "left", 800); x.fillStyle = "#dde2ea"; x.fillRect(w * 0.06, Y + h * 0.05, w * 0.88, h * 0.08); x.fillStyle = c; x.fillRect(w * 0.06, Y + h * 0.05, w * 0.88 * f * k, h * 0.08); txt(x, v, w * 0.92, Y, w * 0.045, "#1a2230", "right", 900); });
     if (t > 1.8) txt(x, "≈ 78% health", w / 2, h * 0.9, w * 0.07, RED, "center", 900); } },
 b6: { tags: [["CYCLE COUNT", 1.25, 0, 1.72, 0.3], ["NOT IN SETTINGS", 1.5, 1, 1.44, "കിട്ടില്ല"]],
   paint: (x, w, h, t) => { x.fillStyle = "#f4f6f9"; x.fillRect(0, 0, w, h); txt(x, "CYCLE COUNT", w / 2, h * 0.3, w * 0.07, "#3a4250", "center", 900); txt(x, String(Math.floor(prog(t, 0.2, 1.4) * 412)), w / 2, h * 0.55, w * 0.18, "#1a2230", "center", 900); txt(x, "(if your laptop reports it)", w / 2, h * 0.78, w * 0.045, "#6a7280"); } },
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
