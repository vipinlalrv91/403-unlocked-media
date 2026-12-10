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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #5", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const phone = (g, c) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.34, 0.03, 0.66, 0.05, clay(c), 0, 0.015, 0); m.bar = box(m, 0.18, 0.012, 0.05, glow('#3ddc84', 1.4), 0, 0.035, 0); return m; };
  const charger = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.34, 0.34, 0.3, 0.06, clay('#f2f2f0', { roughness: 0.4 }), 0, 0.17, 0);
    box(m, 0.1, 0.035, 0.02, clay('#111'), 0, 0.23, 0.152); box(m, 0.12, 0.05, 0.02, clay('#1b3a8c'), 0, 0.12, 0.152);
    [-0.06, 0.06].forEach(x => cyl(m, 0.012, 0.012, 0.14, metal('#c9c9c9'), x, 0.17, -0.2).rotation.x = Math.PI / 2); return m; };
  const cable = (g, x) => { const c = cyl(g, 0.012, 0.012, 0.55, clay('#f4f4f4')); c.position.set(x, TOP + 0.03, 0.35); c.rotation.z = Math.PI / 2; c.rotation.y = x > 0 ? 0.5 : -0.5; return c; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.ch = charger(g); R.ch.position.set(0, TOP, -0.1); R.p1 = phone(g, '#15151a'); R.p1.position.set(-0.75, TOP, 0.25); R.p2 = phone(g, '#3a3f8f'); R.p2.position.set(0.75, TOP, 0.25);
    R.c1 = cable(g, -0.38); R.c2 = cable(g, 0.38); };
  const fill = (R, t, a) => [R.p1, R.p2].forEach((p, i) => p.bar.scale.x = Math.min(1, a + 0.4 * ((t * 0.3 + i * 0.4) % 1)));
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '2 PHONES?', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.ch.position.y = TOP + (1 - s) * 1.2; R.ch.rotation.y = (1 - s) * 3 + Math.sin(t * 1.3) * 0.3;
        [R.p1, R.p2].forEach((p, i) => { p.position.y = TOP + (1 - prog(t, 0.2 + i * 0.15, 0.6 + i * 0.15, ease.drop)) * 1.2; }); fill(R, t, 0.2);
        R.s.position.set(0, TOP + 0.9, 0.4); pop(R.s, t, at('രണ്ട്', 1.0) - 0.2); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, 'USB-C + USB-A', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); fill(R, t, 0.4); R.ch.rotation.y = Math.sin(t * 0.8) * 0.4; R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('charger', 1.6) - 0.2); C(t, d, 6.0, 5.4, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R);
        R.tg = [['COMPACT BODY', 1.5], ['BIS CERTIFIED', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.25, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); fill(R, t, 0.6); R.ch.rotation.y = 0.4 + t * 0.6;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('protection', 2.2) - 0.6 : 0.3); }); C(t, d, 5.6, 5.1, 1.25); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, '20W TOTAL', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'CHECK CABLE', { w: 1.1, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); fill(R, t, 0.5); R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, 0.4); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('നോക്കൂ', 3.5) - 0.4); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { fill(R, t, 0.7); R.ch.rotation.y = Math.sin(t * 0.6) * 0.3; }),
  };
};
