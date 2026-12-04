export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, rbox, box, cyl, sphere, torus, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', TOP = 1.0;
  const product = (g) => { const m = new kit.THREE.Group(); g.add(m);
    const B = clay('#1b1c21', { roughness: 0.45 });
    cyl(m, 0.62, 0.32, 0.26, B, 0, 0.13, 0);
    torus(m, 0.62, 0.025, B, 0, 0.34, 0).rotation.x = Math.PI / 2;
    m.appam = new kit.THREE.Group(); m.add(m.appam);
    cyl(m.appam, 0.58, 0.58, 0.03, clay('#f4e6c8', { roughness: 0.95 }), 0, 0.29, 0);
    cyl(m.appam, 0.26, 0.26, 0.05, clay('#fbf3e2', { roughness: 0.9 }), 0, 0.32, 0);
    torus(m.appam, 0.5, 0.03, clay('#d9a35a', { roughness: 0.9 }), 0, 0.31, 0).rotation.x = Math.PI / 2;
    [-1, 1].forEach(s => rbox(m, 0.22, 0.05, 0.1, 0.02, clay('#111216'), s * 0.74, 0.3, 0));
    m.lid = new kit.THREE.Group(); m.add(m.lid);
    const L = sphere(m.lid, 0.64, metal('#c9ccd2'), 0, 0, 0); L.scale.set(1, 0.32, 1);
    sphere(m.lid, 0.07, clay('#111216'), 0, 0.22, 0);
    m.st = steam(m, { x: 0, y: 0.4, z: 0, height: 0.7, power: 0.5 });
    m.scale.setScalar(1.35); return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    const m = product(g); m.position.set(0, TOP, 0);
    return { m, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const lid = (R, open) => { R.m.lid.position.set(open * 0.9, 0.36 + open * 0.55, -open * 0.2); R.m.lid.rotation.z = -open * 0.5; };
  const FX = (R, t) => { R.m.rotation.x = 0.45; R.m.st.set(t); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  return {
    b1: { build(g) { const R = base(g); R.q = sign(g, '?', { w: 0.5, h: 0.6, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.5, ease.drop); R.m.position.y = TOP + (1 - s) * 2.4; R.m.rotation.y = (1 - s) * 2.2 + t * 0.3; lid(R, 0);
        R.q.position.set(0.8, TOP + 1.45, 0.45); pop(R.q, t, 0.45); FX(R, t); C(t, d, 7.6, 7.0); } },
    b2: { build(g) { const R = base(g); R.br = sign(g, 'APPACHETTY', { w: 1.5, h: 0.3, size: 0.55, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.8) * 0.4; lid(R, 2.6 * prog(t, kit.at('lid') - 0.3, kit.at('lid') + 0.5, ease.inOut)); R.br.position.set(0, TOP + 2.0, 0.4); pop(R.br, t, 0.15); FX(R, t); C(t, d, 7.2, 6.7); } },
    b3: { build(g) { const R = base(g); R.tg = [['DEEP PAN', 0, 2.0], ['METAL SPOON OK', 0, 1.66]].map(([s, x, y]) => { const o = sign(g, s, { w: s.length > 10 ? 1.4 : 1.0, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.6; lid(R, 2.6); R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, 0.2 + i * d * 0.35); }); FX(R, t); C(t, d, 7.2, 6.8); } },
    b4: { build(g) { const R = base(g); R.w = sign(g, '1 APPAM AT A TIME', { w: 1.8, h: 0.3, size: 0.5, color: '#fff', bg: '#d6453d', weight: 900 }); R.w2 = sign(g, 'INDUCTION? CHECK', { w: 1.6, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.6) * 0.3; lid(R, 2.6); R.w.position.set(0, TOP + 2.0, 0.45); pop(R.w, t, 0.2); R.w.position.x = Math.sin(t * 30) * 0.02 * (1 - prog(t, 0.2, 0.9));
        R.w2.position.set(0, TOP + 1.65, 0.45); pop(R.w2, t, kit.at('Induction') - 0.1); FX(R, t); C(t, d, 7.4, 7.0); } },
    b5: { build(g) { const R = base(g); R.s = sign(g, 'LINKS IN BIO  #33', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.5; lid(R, 2.6 * (1 - prog(t, 0.3, 1.0, ease.inOut))); R.s.position.set(0, TOP + 2.05, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.8, 0.4); FX(R, t); C(t, d, 7.6, 7.3, 1.55); } },
  };
};
