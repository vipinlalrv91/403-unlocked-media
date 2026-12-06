export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, torus, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', TOP = 1.0;
  const cooktop = (g) => { const m = new kit.THREE.Group(); g.add(m);
    rbox(m, 1.25, 0.09, 0.95, 0.03, clay('#14151a', { roughness: 0.25 }), 0, 0.045, 0);
    rbox(m, 1.18, 0.012, 0.7, 0.01, clay('#0b0c10', { roughness: 0.12 }), 0, 0.095, -0.08);
    m.coil = torus(m, 0.24, 0.012, glow('#ff6a2a', 0), 0, 0.103, -0.08); m.coil.rotation.x = Math.PI / 2;
    m.coil2 = torus(m, 0.14, 0.01, glow('#ff6a2a', 0), 0, 0.103, -0.08); m.coil2.rotation.x = Math.PI / 2;
    rbox(m, 1.18, 0.012, 0.16, 0.01, clay('#22242b'), 0, 0.096, 0.37);
    m.btn = [-0.42, -0.24, -0.06, 0.12, 0.3].map(x => { const b = cyl(m, 0.035, 0.035, 0.01, glow('#9be7ff', 0.4), x, 0.104, 0.37); return b; });
    m.set = (k) => { m.coil.material.emissiveIntensity = 2.2 * k; m.coil2.material.emissiveIntensity = 1.8 * k; };
    return m; };
  const pan = (g) => { const m = new kit.THREE.Group(); g.add(m); cyl(m, 0.3, 0.26, 0.12, metal('#c9ccd2'), 0, 0.06, 0); cyl(m, 0.27, 0.27, 0.01, clay('#2a2a2e'), 0, 0.115, 0);
    box(m, 0.36, 0.035, 0.06, clay('#1a1a1a'), 0.48, 0.1, 0); return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.12) => { const dr = drift(t, 0.012); cam(dr.x, 2.25 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const withTop = (g, R, withPan) => { R.c = cooktop(g); R.c.position.set(0, TOP + 0.06, 0); if (withPan) { R.p = pan(g); R.p.position.set(0, TOP + 0.17, -0.08); R.st = steam(g, { n: 10, x: 0, y: TOP + 0.3, z: -0.08, height: 0.7 }); } };
  return {
    b1: { build(g) { const R = base(g); R.cy = new kit.THREE.Group(); g.add(R.cy);
        cyl(R.cy, 0.26, 0.26, 0.7, clay('#c8352d', { roughness: 0.45 }), 0, 0.42, 0); sphere2(R.cy); cyl(R.cy, 0.08, 0.1, 0.12, metal('#9aa0a8'), 0, 0.86, 0); cyl(R.cy, 0.26, 0.24, 0.08, clay('#8f2620'), 0, 0.04, 0);
        R.x = sign(g, 'GAS OVER?', { w: 1.2, h: 0.3, size: 0.55, color: '#fff', bg: RED, weight: 900 }); return R;
        function sphere2(m) { kit.sphere(m, 0.26, clay('#c8352d', { roughness: 0.45 }), 0, 0.77, 0).scale.y = 0.45; } },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.cy.position.set(0, TOP + 0.06 + (1 - s) * 1.1, 0); R.cy.rotation.z = Math.sin(t * 14) * 0.12 * prog(t, 0.5, 0.8) * (1 - prog(t, 2.2, 2.6)); R.cy.rotation.y = t * 0.4;
        R.x.position.set(0, TOP + 1.2, 0.6); R.x.scale.setScalar(0.001); C(t, d, 8.2, 6.0); } },
    b2: { build(g) { const R = base(g); withTop(g, R, false); R.s = sign(g, '1600W INDUCTION', { w: 1.5, h: 0.3, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.5, ease.back); R.c.scale.setScalar(Math.max(0.001, f)); R.c.rotation.y = (1 - f) * 1.5 + Math.sin(t * 0.6) * 0.15; R.c.set(prog(t, kit.at('cooktop'), kit.at('cooktop') + 0.6));
        R.s.position.set(0, TOP + 1.45, 0.4); pop(R.s, t, 0.3); C(t, d, 6.2, 5.7); } },
    b3: { build(g) { const R = base(g); withTop(g, R, true);
        R.tg = [['8 INDIAN MENUS', 0, 1.62], ['BUILT-IN TIMER', 0, 1.34], ['SURGE PROTECTION', 0, 1.06]].map(([s, x, y]) => { const o = sign(g, s, { w: 1.35, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.set(1); R.c.rotation.y = Math.sin(t * 0.5) * 0.12; R.p.rotation.y = R.c.rotation.y; R.st.set && R.st.set(t);
        R.c.btn.forEach((b, i) => { b.material.emissiveIntensity = 0.4 + 1.6 * (Math.floor(t * 2) % 5 === i ? 1 : 0); });
        R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, [0.2, kit.at('timer') - 0.3, kit.at('surge') - 0.3][i]); }); C(t, d, 6.2, 5.8); } },
    b4: { build(g) { const R = base(g); withTop(g, R, false); R.rp = new kit.THREE.Group(); g.add(R.rp); cyl(R.rp, 0.28, 0.18, 0.22, metal('#9aa0a8'), 0, 0.11, 0);
        R.w = sign(g, 'FLAT-BASE PAN', { w: 1.15, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'CHECK WIRING', { w: 1.1, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.set(0); const f = prog(t, 0.1, 0.5, ease.drop); R.rp.position.set(0, TOP + 0.17 + (1 - f) * 1.2, -0.08); R.rp.rotation.z = Math.sin(t * 9) * 0.22 * prog(t, 0.5, 0.7);
        R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, kit.at('വേണം') - 0.4); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, kit.at('wiring') - 0.4); C(t, d, 6.7, 6.3); } },
    b5: { build(g) { const R = base(g); withTop(g, R, true); R.s = sign(g, 'LINKS IN BIO  #22', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.c.set(1); R.st.set && R.st.set(t); R.c.rotation.y = t * 0.2; R.p.rotation.y = t * 0.2; R.s.position.set(0, TOP + 1.5, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.26, 0.4); C(t, d, 6.4, 6.1); } },
  };
};
