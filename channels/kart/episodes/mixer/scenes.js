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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #16", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const jar = (g, s) => { const m = new kit.THREE.Group(); g.add(m); cyl(m, 0.2 * s, 0.17 * s, 0.42 * s, metal('#d5d9de', { roughness: 0.25 }), 0, 0.21 * s, 0);
    cyl(m, 0.21 * s, 0.21 * s, 0.05 * s, clay('#1b1d22'), 0, 0.44 * s, 0); box(m, 0.05 * s, 0.22 * s, 0.05 * s, clay('#1b1d22'), 0.24 * s, 0.24 * s, 0); return m; };
  const mixer = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.5, 0.42, 0.45, 0.08, clay('#f2f2ee', { roughness: 0.5 }), 0, 0.21, 0);
    cyl(m, 0.07, 0.07, 0.05, clay('#1b1d22'), 0, 0.16, 0.24).rotation.x = Math.PI / 2; m.knob = box(m, 0.02, 0.08, 0.02, clay(AC), 0, 0.16, 0.27);
    m.j = jar(m, 1.15); m.j.position.y = 0.42; return m; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.m = mixer(g); R.m.position.set(0, TOP + 0.06, 0); };
  return {
    b1: { build(g) { const R = base(g); R.bowl = cyl(g, 0.38, 0.26, 0.2, clay('#c06b3a'), 0, TOP + 0.16, 0);
        R.co = [0, 1, 2, 3, 4].map(i => box(g, 0.14, 0.08, 0.1, clay('#f6f1e6'), -0.2 + i * 0.1, TOP + 0.3, (i % 2) * 0.08 - 0.04));
        R.ch = [0, 1, 2].map(i => { const c = cyl(g, 0.025, 0.012, 0.22, clay('#2fa84f'), -0.15 + i * 0.15, TOP + 0.34, 0.12); c.rotation.z = Math.PI / 2; return c; });
        R.s = sign(g, 'GRINDING?', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.bowl.position.y = TOP + 0.16 + (1 - s) * 1.2;
        R.co.forEach((c, i) => { c.position.y = TOP + 0.3 + (1 - prog(t, 0.2 + i * 0.06, 0.6 + i * 0.06, ease.drop)) * 1.4; c.rotation.y = t + i; });
        R.ch.forEach((c, i) => { c.position.y = TOP + 0.34 + (1 - prog(t, 0.5 + i * 0.08, 0.9 + i * 0.08, ease.drop)) * 1.4; });
        R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('മടിയോ', 1.2) - 0.2); C(t, d, 8.2, 6.0); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.j2 = jar(g, 0.85); R.j3 = jar(g, 0.6); R.s = sign(g, '3 STEEL JARS', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); R.m.position.y = TOP + 0.06 + (1 - f) * 1.4; R.m.rotation.y = (1 - f) * 2 + Math.sin(t * 0.6) * 0.15;
        const tj = at('jar', 2.6); R.m.j.rotation.y = t * 9 * prog(t, 0.8, 1.2) * (1 - prog(t, tj - 0.6, tj - 0.3));
        R.j2.position.set(-0.75, TOP + 0.06, 0.1); pop(R.j2, t, tj - 0.3); R.j3.position.set(0.72, TOP + 0.06, 0.1); pop(R.j3, t, tj - 0.1);
        R.s.position.set(0, TOP + 1.72, 0.4); pop(R.s, t, tj - 0.2); C(t, d, 6.8, 6.3); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.j2 = jar(g, 0.85); R.j3 = jar(g, 0.6);
        R.tg = [['1.2L · 0.8L · 0.3L', 1.75], ['1-YR WARRANTY', 1.47]].map(([s, y]) => { const o = sign(g, s, { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.5) * 0.2; R.j2.position.set(-0.75, TOP + 0.06, 0.1); R.j3.position.set(0.72, TOP + 0.06, 0.1);
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('warranty', 2.5) - 0.3 : 0.3); }); C(t, d, 6.6, 6.2); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, '500W', { w: 0.8, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'TAKES LONGER', { w: 1.2, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.j.rotation.y = t * 3; R.m.rotation.z = Math.sin(t * 40) * 0.006;
        R.w.position.set(0, TOP + 1.75, 0.45); pop(R.w, t, 0.2); R.w2.position.set(0, TOP + 1.47, 0.45); pop(R.w2, t, at('സമയം', 2.5) - 0.4); C(t, d, 6.6, 6.3); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { R.m.rotation.y = t * 0.25; }),
  };
};
