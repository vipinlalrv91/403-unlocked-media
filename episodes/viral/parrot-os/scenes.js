export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, panel, sign, spill, motes, O } = kit;
  const T = kit.THREE, AC = "#4FD1E8", RED = "#ff4d4f", NAVY = "#06140c", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.5 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const base = (g) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#06161c", floorColor: "#06080a" });
    const s = spill(g, 5, 4, "#1f7f99", 0.55); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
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
 b1: { tags: [["PARROT OS?", 1.1, 0, 1.18, "Parrot"]], paint: (x, w, h, t) => term(x, w, h, [["$ uname -a", "#cfe"], ["Linux parrot", "#9fb"], ["$ cat edition.txt", "#cfe"], ["Home · Security", AC]].slice(0, 1 + Math.floor(t * 2.5))) },
 b2: { tags: [["FREE LINUX", 1.1, 0, 1.72, 0.3], ["PRIVACY FOCUS", 1.35, 0, 1.44, "privacy"]], paint: (x, w, h, t) => { x.fillStyle = "#05070a"; x.fillRect(0, 0, w, h); txt(x, "🐧", w / 2, h * 0.38, w * 0.2); txt(x, "Parrot OS", w / 2, h * 0.65, w * 0.1, AC, "center", 900); txt(x, "Debian-based · Free", w / 2, h * 0.8, w * 0.05, "#cfd6e4"); } },
 b3: { tags: [["HOME EDITION", 1.3, 0, 1.72, "Home"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); txt(x, "🏠 Home", w / 2, h * 0.22, w * 0.09, AC, "center", 900); ["Browser", "Office", "Coding"].forEach((s, i) => { const k = prog(t, 0.3 + i * 0.35, 0.7 + i * 0.35, ease.back); txt(x, "✓ " + s, w / 2, h * (0.45 + i * 0.15), w * 0.065 * Math.max(0.01, k), "#fff", "center", 800); }); } },
 b4: { tags: [["SECURITY EDITION", 1.55, 0, 1.72, 0.3], ["FOR PROFESSIONALS", 1.65, 0, 1.44, "professionals"]],
   build: (g, R) => { R.sh = new T.Group(); g.add(R.sh); cyl(R.sh, 0.26, 0.26, 0.06, clay(AC), 0, 0, 0).rotation.x = Math.PI / 2; R.sh.position.set(0.75, TOP + 0.45, 0.4); },
   upd: (R, t) => { R.sh.rotation.y = t; R.sh.scale.setScalar(Math.max(0.001, prog(t, 0.6, 1.0, ease.back))); },
   paint: (x, w, h, t) => term(x, w, h, [["# authorised lab only", "#cfe"], ["testing own network ...", "#9fb"], ["write report → fix ✓", AC]].slice(0, 1 + Math.floor(t * 1.4))) },
 b5: { tags: [["IT ACT: CRIME", 1.35, 1, 1.72, 0.3], ["JAIL POSSIBLE", 1.35, 1, 1.44, "ജയിൽ"]],
   paint: (x, w, h, t) => { x.fillStyle = "#1a0505"; x.fillRect(0, 0, w, h); txt(x, "🔒", w / 2, h * 0.35, w * 0.18); txt(x, "NO PERMISSION", w / 2, h * 0.62, w * 0.09, RED, "center", 900); txt(x, "= NO ACCESS", w / 2, h * 0.78, w * 0.07, "#fff", "center", 900); } },
 b6: { tags: [["TRY IN A VM", 1.15, 0, 1.72, "virtual"]],
   paint: (x, w, h, t) => { x.fillStyle = "#0b0f14"; x.fillRect(0, 0, w, h); x.strokeStyle = AC; x.lineWidth = w * 0.01; x.strokeRect(w * 0.15, h * 0.2, w * 0.7, h * 0.6); txt(x, "VM", w * 0.2, h * 0.27, w * 0.05, AC, "left", 900); const k = prog(t, 0.3, 1.5); x.save(); x.beginPath(); x.rect(w * 0.15, h * 0.2, w * 0.7 * k, h * 0.6); x.clip(); x.fillStyle = "#061016"; x.fillRect(w * 0.15, h * 0.2, w * 0.7, h * 0.6); txt(x, "Home edition ✓", w / 2, h * 0.5, w * 0.07, AC, "center", 900); x.restore(); } },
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
