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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #31", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const steel = (g) => { const m = new kit.THREE.Group(); g.add(m); box(m, 1.4, 0.03, 1.05, metal('#cfd3d8', { roughness: 0.18 }), 0, 0.015, 0);
    box(m, 1.4, 0.06, 0.03, metal('#b9bec4'), 0, -0.01, 0.53); return m; };
  const wood = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 1.3, 0.06, 0.95, 0.03, clay('#a8743f', { roughness: 0.8 }), 0, 0.03, 0);
    for (let i = 0; i < 6; i++) cyl(m, 0.08 + (i % 3) * 0.04, 0.08 + (i % 3) * 0.04, 0.005, clay('#5b3a1c'), -0.45 + i * 0.18, 0.062, -0.25 + (i % 3) * 0.22); return m; };
  const veg = (g) => { const m = new kit.THREE.Group(); g.add(m); m.t = sphere(m, 0.13, clay('#e04a36', { roughness: 0.4 }), -0.35, 0.13, 0.1);
    m.c = cyl(m, 0.07, 0.07, 0.55, clay('#3c8f3a'), 0.25, 0.07, 0.05); m.c.rotation.z = Math.PI / 2; m.o = sphere(m, 0.11, clay('#b0577a'), 0.0, 0.11, -0.25); return m; };
  const pin = (g) => { const m = new kit.THREE.Group(); g.add(m); const c = cyl(m, 0.05, 0.05, 0.8, metal('#d5d9de'), 0, 0.05, 0); c.rotation.z = Math.PI / 2; return m; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.b = steel(g); R.b.position.set(0, TOP + 0.01, 0); R.v = veg(g); R.v.position.set(0, TOP + 0.03, 0); };
  return {
    b1: { build(g) { const R = base(g); R.w = wood(g); R.w.position.set(0, TOP, 0); R.s = sign(g, 'STAINED BOARD?', { w: 1.25, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.w.position.y = TOP + (1 - s) * 1.2; R.w.rotation.y = (1 - s) * 1.5 + Math.sin(t * 1.3) * 0.3;
        R.s.position.set(0, TOP + 0.9, 0.4); pop(R.s, t, at('കറ', 1.2) - 0.2); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '304 STEEL BOARD', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); R.b.position.y = TOP + 0.01 + (1 - f) * 1.3; R.b.rotation.y = (1 - f) * 2;
        const tv = at('board', 2.5); R.v.position.y = TOP + 0.03 + (1 - prog(t, tv - 0.4, tv + 0.1, ease.drop)) * 1.4; R.v.rotation.y = Math.sin(t * 0.5) * 0.2;
        R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, tv - 0.2); C(t, d, 6.6, 6.2, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.p = pin(g);
        R.tg = [['NON-SLIP LIP EDGE', 1.5], ['FREE ROLLING PIN', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.35, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.b.rotation.y = Math.sin(t * 0.6) * 0.25; R.v.rotation.y = R.b.rotation.y; const tp = at('rolling', 2);
        R.p.position.set(0, TOP + 0.08 + (1 - prog(t, tp - 0.3, tp + 0.2, ease.drop)) * 1.3, 0.75); R.p.rotation.y = 0.1;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? tp - 0.3 : at('lip', 0.8) - 0.2); }); C(t, d, 6.2, 5.8, 1.2); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.kn = new kit.THREE.Group(); g.add(R.kn); box(R.kn, 0.5, 0.012, 0.08, metal('#e4e7ea', { roughness: 0.1 }), 0, 0, 0); box(R.kn, 0.25, 0.04, 0.06, clay('#222'), -0.36, 0, 0);
        R.w = sign(g, 'DULLS KNIVES', { w: 1.2, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.kn.position.set(0.25, TOP + 0.12 + Math.abs(Math.sin(t * 6)) * 0.15, 0.2); R.kn.rotation.y = -0.4;
        R.w.position.set(0, TOP + 1.45, 0.45); pop(R.w, t, at('മൂർച്ച', 2) - 0.3); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { R.b.rotation.y = t * 0.25; R.v.rotation.y = t * 0.25; }),
  };
};
