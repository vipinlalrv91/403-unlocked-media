export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, torus, sphere, sign, spill, motes, steam, O } = kit;
  const AC = "#F5BC3A", GREEN = "#0f5a40", RED = "#d6453d", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.35) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const room0 = (g, table) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#0c3a2a", floorColor: "#08261c" });
    const s = spill(g, 5, 4, "#2a7a55", 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    if (table) O.table(g, { w: 3.2, d: 1.8, color: "#3a2a1c" }); return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #12", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const base = (g) => room0(g, true);
  const phone = (g) => { const o = new kit.THREE.Group(); g.add(o); rbox(o, 0.62, 1.2, 0.05, 0.07, clay("#15181f"), 0, 0, 0);
    o.scr = kit.panel(o, 0.56, 1.12, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1f6b4f"); gr.addColorStop(1, "#0b2b20"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#F5BC3A"; x.font = "900 60px Inter"; x.textAlign = "center"; x.fillText("▶", w / 2, h / 2 + 20); }, { power: 0.8 }); o.scr.position.z = 0.03; return o; };
  const setup = (g, R) => { R.m = new kit.THREE.Group(); g.add(R.m);
    cyl(R.m, 0.2, 0.17, 0.75, clay("#1b1e24"), 0, 0.38, 0); cyl(R.m, 0.26, 0.26, 0.12, metal("#2c3038"), 0, 0.8, 0);
    R.face = kit.panel(R.m, 0.4, 0.4, (x, w, h) => { x.fillStyle = "#14171c"; x.fillRect(0, 0, w, h); x.fillStyle = "#F5BC3A"; x.fillRect(w * 0.18, h * 0.38, w * 0.22, h * 0.14); x.fillStyle = "#4aa3ff"; x.fillRect(w * 0.58, h * 0.36, w * 0.26, h * 0.18); x.fillStyle = "#fff"; x.font = "700 40px Inter"; x.textAlign = "center"; x.fillText("C", w * 0.29, h * 0.75); x.fillText("A", w * 0.71, h * 0.75); }, { power: 0.6 });
    R.face.position.set(0, 0.87, 0); R.face.rotation.x = -Math.PI / 2;
    R.ring = torus(R.m, 0.24, 0.012, glow(AC, 1.5), 0, 0.87, 0); R.ring.rotation.x = Math.PI / 2;
    R.m.position.set(0, TOP + 0.05, 0.15); R.m.rotation.x = 0.55; R.m.scale.setScalar(1.35); };
  const run = (R, t) => { R.m.rotation.y = Math.sin(t * 0.5) * 0.4; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "LOW BATTERY?", 1.2, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.m.position.y = TOP + 0.05 + (1 - s) * 1.2; R.m.rotation.y = (1 - s) * 3; tags(R, t, [[R.s, 2.1, at("charge", 1.0) - 0.2]]); C(t, Math.min(d, 2.6), 8.4, 6.6, 1.6); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "2 PORTS · 2 PHONES", 1.75); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 1.2; tags(R, t, [[R.s, 2.1, at("port", 1.2) - 0.2]]); C(t, d, 6.7, 6.4, 1.65); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "33W TYPE-C", 1.2); R.b = tag(g, "18W USB", 1.0); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, 0.3], [R.b, 1.97, at("watt", 2.2) - 0.3]]); C(t, d, 6.7, 6.4, 1.65); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "12V SOCKET ONLY", 1.6, 1); R.b = tag(g, "CABLE IN BOX? CHECK", 1.85, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, at("മാത്രം", 1.4) - 0.3], [R.b, 1.97, at("cable", 2.4) - 0.3]]); C(t, d, 6.7, 6.4, 1.65); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => run(R, t)),
  };
};
