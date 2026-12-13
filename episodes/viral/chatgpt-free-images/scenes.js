export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#7BE0C3", RED = "#ff4d4f", NAVY = "#06140c", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#071814", floorColor: "#06080a" });
    const s = spill(g, 5, 4, "#1f8a72", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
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
 b1: { tags: [["FREE AI IMAGES", 1.4, 0, 1.18, "images"]], paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); const k = prog(t, 0.1, 1.2); const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#ff9a3c"); g.addColorStop(1, "#7b4dff"); x.globalAlpha = k; x.fillStyle = g; x.fillRect(w * 0.25, h * 0.12, w * 0.5, h * 0.62); x.globalAlpha = 1; txt(x, "🖼️", w / 2, h * 0.43, w * 0.15); txt(x, "ChatGPT", w / 2, h * 0.88, w * 0.06, AC, "center", 900); } },
 b2: { tags: [["FREE ACCOUNT", 1.25, 0, 1.72, 0.3], ["JUST TYPE", 1.0, 0, 1.44, "type"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c232c"; x.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.14); const s = "Create an image of..."; txt(x, s.slice(0, Math.floor(prog(t, 0.2, 1.8) * s.length)), w * 0.12, h * 0.79, w * 0.05, "#fff", "left", 600); txt(x, "Ask anything", w / 2, h * 0.35, w * 0.08, "#cfd6e4", "center", 800); } },
 b3: { tags: [["DESCRIBE IT", 1.15, 0, 1.72, "എഴുതൂ"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c232c"; x.fillRect(w * 0.3, h * 0.08, w * 0.62, h * 0.16); txt(x, "Tea shop in rain, poster", w * 0.61, h * 0.16, w * 0.042, "#fff", "center", 600);
     const k = prog(t, 0.8, 2.0); const g = x.createLinearGradient(0, h * 0.3, 0, h * 0.95); g.addColorStop(0, "#1b3a5c"); g.addColorStop(1, "#ff9a3c"); x.globalAlpha = k; x.fillStyle = g; x.fillRect(w * 0.08, h * 0.32, w * 0.5, h * 0.6); txt(x, "☕🌧️", w * 0.33, h * 0.62, w * 0.12); x.globalAlpha = 1; } },
 b4: { tags: [["EDIT YOUR PHOTO", 1.5, 0, 1.72, "edit"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); const k = prog(t, 0.5, 1.6); x.fillStyle = "#3a4250"; x.fillRect(w * 0.1, h * 0.2, w * 0.35, h * 0.55); txt(x, "🏞️", w * 0.275, h * 0.47, w * 0.12); txt(x, "→", w / 2, h * 0.47, w * 0.09, AC); const g = x.createLinearGradient(0, h * 0.2, 0, h * 0.75); g.addColorStop(0, "#ff7eb3"); g.addColorStop(1, "#7b4dff"); x.globalAlpha = k; x.fillStyle = g; x.fillRect(w * 0.55, h * 0.2, w * 0.35, h * 0.55); txt(x, "🏞️", w * 0.725, h * 0.47, w * 0.12); x.globalAlpha = 1; txt(x, "New background", w / 2, h * 0.87, w * 0.055, "#cfd6e4"); } },
 b5: { tags: [["DAILY LIMIT", 1.1, 1, 1.72, "limit"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); txt(x, "⏳", w / 2, h * 0.35, w * 0.16); txt(x, "Limit reached", w / 2, h * 0.6, w * 0.08, "#ffb020", "center", 900); txt(x, "Try again later", w / 2, h * 0.76, w * 0.055, "#cfd6e4"); } },
 b6: { tags: [["NO FAKE PHOTOS", 1.45, 1, 1.72, "fake"]],
   paint: (x, w, h, t) => { x.fillStyle = "#1a0505"; x.fillRect(0, 0, w, h); txt(x, "🚫", w / 2, h * 0.36, w * 0.17); txt(x, "Others' photos", w / 2, h * 0.62, w * 0.07, "#fff", "center", 900); txt(x, "need permission", w / 2, h * 0.78, w * 0.07, RED, "center", 900); } },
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
