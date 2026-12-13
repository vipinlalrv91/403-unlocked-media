export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#FF9F43", RED = "#ff4d4f", NAVY = "#06140c", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#1c1206", floorColor: "#06080a" });
    const s = spill(g, 5, 4, "#a8661f", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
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
 b1: { tags: [["SIMS IN YOUR NAME?", 1.7, 1, 1.18, "SIM"]], paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); ["📱", "📱", "❓"].forEach((s, i) => { const k = prog(t, 0.1 + i * 0.3, 0.4 + i * 0.3, ease.back); txt(x, s, w * (0.28 + i * 0.22), h * 0.45, w * 0.14 * Math.max(0.01, k)); }); txt(x, "How many?", w / 2, h * 0.78, w * 0.08, "#ffb020", "center", 900); } },
 b2: { tags: [["SANCHAR SAATHI", 1.45, 0, 1.72, 0.3], ["GOVT · FREE", 1.15, 0, 1.44, "free"]], paint: (x, w, h, t) => { x.fillStyle = "#f4f6fa"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b3d91"; x.fillRect(0, 0, w, h * 0.16); txt(x, "sancharsaathi.gov.in", w / 2, h * 0.08, w * 0.05, "#fff", "center", 800); txt(x, "Sanchar Saathi", w / 2, h * 0.42, w * 0.09, "#0b3d91", "center", 900); txt(x, "DoT · Govt of India", w / 2, h * 0.6, w * 0.05, "#445", "center", 700); } },
 b3: { tags: [["LOGIN WITH OTP", 1.45, 0, 1.72, "OTP"]], paint: (x, w, h, t) => { x.fillStyle = "#f4f6fa"; x.fillRect(0, 0, w, h); txt(x, "Know your mobile connections", w / 2, h * 0.2, w * 0.045, "#0b3d91", "center", 900); x.fillStyle = "#fff"; x.fillRect(w * 0.15, h * 0.35, w * 0.7, h * 0.13); x.strokeStyle = "#99a"; x.strokeRect(w * 0.15, h * 0.35, w * 0.7, h * 0.13); txt(x, "98XXXXXX21", w * 0.2, h * 0.415, w * 0.05, "#223", "left", 700); const o = "• • • • • •"; txt(x, o.slice(0, Math.floor(prog(t, 0.6, 2.0) * o.length)), w / 2, h * 0.62, w * 0.07, "#0b3d91", "center", 900); txt(x, "OTP", w / 2, h * 0.78, w * 0.05, "#445", "center", 700); } },
 b4: { tags: [["ALL YOUR NUMBERS", 1.6, 0, 1.72, "numbers"]], paint: (x, w, h, t) => { x.fillStyle = "#f4f6fa"; x.fillRect(0, 0, w, h); ["98XXXXXX21 ✓", "94XXXXXX07 ✓", "70XXXXXX55 ?"].forEach((s, i) => { const k = prog(t, 0.3 + i * 0.35, 0.6 + i * 0.35); x.globalAlpha = k; x.fillStyle = i === 2 ? "#ffe5e5" : "#fff"; x.fillRect(w * 0.12, h * (0.18 + i * 0.22), w * 0.76, h * 0.17); txt(x, s, w / 2, h * (0.265 + i * 0.22), w * 0.06, i === 2 ? "#d6453d" : "#223", "center", 800); x.globalAlpha = 1; }); } },
 b5: { tags: [["NOT MY NUMBER", 1.4, 1, 1.72, "number"]], paint: (x, w, h, t) => { x.fillStyle = "#f4f6fa"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffe5e5"; x.fillRect(w * 0.12, h * 0.2, w * 0.76, h * 0.2); txt(x, "70XXXXXX55", w / 2, h * 0.3, w * 0.07, "#d6453d", "center", 900); const k = prog(t, 0.6, 1.0, ease.back); x.fillStyle = "#d6453d"; x.fillRect(w * 0.22, h * 0.55, w * 0.56 * Math.max(0.01, k), h * 0.15); if (k > 0.9) txt(x, "Not my number", w / 2, h * 0.625, w * 0.06, "#fff", "center", 900); } },
 b6: { tags: [["MAX 9 SIMS", 1.15, 0, 1.72, "9"]], paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); txt(x, "9", w / 2, h * 0.45, w * 0.3, AC, "center", 900); txt(x, "connections per person (most states)", w / 2, h * 0.78, w * 0.042, "#cfd6e4", "center", 700); } },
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
