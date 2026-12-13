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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #11", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.m = new kit.THREE.Group(); g.add(R.m);
    const band = torus(R.m, 0.62, 0.07, clay("#5a6f86"), 0, 0, 0); band.scale.set(1, 1.35, 0.55);
    rbox(R.m, 0.3, 0.12, 0.2, 0.04, metal("#d9b45a"), 0, -0.84, 0.02);
    for (let i = -3; i <= 3; i++) if (i) cyl(R.m, 0.025, 0.025, 0.02, clay("#1e2a36"), 0.0, i * 0.17, 0.08).rotation.x = Math.PI / 2;
    R.p1 = cyl(R.m, 0.015, 0.015, 0.34, metal("#c9ccd4"), 0, 0.84, 0); R.p1.rotation.z = Math.PI / 2;
    R.m.position.set(0, TOP + 0.8, 0.15); R.m.rotation.x = 0.2; R.m.scale.setScalar(0.8); };
  const run = (R, t) => { R.m.rotation.y = Math.sin(t * 0.6) * 0.5; };
  const tag = (g, s, w, bad) => sign(g, s, { w, h: 0.27, size: 0.5, color: bad ? "#fff" : GREEN, bg: bad ? RED : AC, weight: 900 });
  const tags = (R, t, list) => list.forEach(([o, y, t0]) => { o.position.set(0, TOP + y, 0.5); pop(o, t, t0); });
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "STRAP WORN OUT?", 1.5, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.m.position.y = TOP + 0.8 + (1 - s) * 1.2; R.m.rotation.y = (1 - s) * 3; tags(R, t, [[R.s, 0.45, at("strap", 1.0) - 0.2]]); C(t, Math.min(d, 2.6), 8.6, 6.4, 1.7); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = tag(g, "SOFT SILICONE", 1.35); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 1.2; tags(R, t, [[R.s, 2.1, at("silicone", 1.2) - 0.2]]); C(t, d, 6.8, 6.4, 1.7); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "MAGNETIC LOCK", 1.35); R.b = tag(g, "QUICK RELEASE", 1.35); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, 0.3], [R.b, 1.97, at("pins", 2.2) - 0.3]]); C(t, d, 6.8, 6.5, 1.75); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.a = tag(g, "22mm LUGS ONLY", 1.45, 1); R.b = tag(g, "CHECK YOUR WATCH", 1.6, 1); return R; },
      update(R, t, k, d) { R.dust.set(t); run(R, t); tags(R, t, [[R.a, 2.25, at("മാത്രം", 1.4) - 0.3], [R.b, 1.97, at("model", 2.4) - 0.3]]); C(t, d, 6.8, 6.5, 1.75); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => run(R, t)),
  };
};
