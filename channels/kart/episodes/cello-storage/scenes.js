export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, sphere, sign, spill, motes, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', TOP = 1.0;
  const FILL = ['#f3e6b0', '#e8c25a', '#c9452f', '#f7f3ea', '#8a5a33', '#6fa64a'];
  const LID = ['#2f9e6a', '#e0662f', '#3a78c9'];
  const SZ = [0.7, 0.85, 1.0];
  const jar = (g, s = 1, i = 0) => { const m = new kit.THREE.Group(); g.add(m);
    const w = 0.34, h = 0.36;
    rbox(m, w * 0.9, h * 0.82, w * 0.9, 0.03, clay(FILL[i % 6], { roughness: 0.9 }), 0, h * 0.42, 0);
    rbox(m, w, h, w, 0.04, glass('#eef6f4', { opacity: 0.38 }), 0, h / 2, 0);
    m.lid = rbox(m, w + 0.02, 0.06, w + 0.02, 0.025, clay(LID[i % 3], { roughness: 0.45 }), 0, h + 0.03, 0);
    m.scale.setScalar(s); m.userData.h = (h + 0.06) * s; return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 75, fillPower: 1.35, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.6) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  // three towers, each large / medium / small
  const towers = (g) => [-0.62, 0, 0.62].map((x, c) => [2, 1, 0].map((si, lv) => { const j = jar(g, SZ[si], c * 3 + lv); j.userData.x = x; j.userData.si = si; return j; }));
  const stackY = (tw, lv) => { let y = TOP + 0.06; for (let i = 0; i < lv; i++) y += tw[i].userData.h; return y; };
  return {
    b1: { build(g) { const R = base(g);
        R.j = [['#b8743a', 0.16, 0.42], ['#d9d0c0', 0.12, 0.3], ['#7a2f2f', 0.13, 0.5], ['#3f6f9a', 0.18, 0.26], ['#c9b23a', 0.1, 0.36], ['#5d7d3a', 0.14, 0.32]].map(([c, r, h], i) => {
          const m = new kit.THREE.Group(); g.add(m); cyl(m, r, r, h, clay(c, { roughness: 0.5 }), 0, h / 2, 0); cyl(m, r * 0.9, r * 0.9, 0.05, clay('#2a2a2a'), 0, h + 0.025, 0);
          m.userData = { x: -0.8 + i * 0.32, z: (i % 2) * 0.35 - 0.1, rz: (i % 2 ? 1 : -1) * (0.9 + i * 0.12), h }; return m; });
        R.x = sign(g, 'MESSY KITCHEN?', { w: 1.5, h: 0.3, size: 0.55, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t);
        R.j.forEach((m, i) => { const t0 = -0.15 + i * 0.12, f = prog(t, t0, t0 + 0.5, ease.in), tip = prog(t, t0 + 0.5, t0 + 0.85, ease.out);
          m.position.set(m.userData.x, TOP + 0.06 + (1 - f) * 1.6, m.userData.z); m.rotation.z = m.userData.rz * tip + (1 - f) * 3; m.rotation.y = i; });
        R.x.position.set(0, TOP + 1.55, 0.4); pop(R.x, t, kit.at('കുഴഞ്ഞോ') - 0.3); C(t, d, 10.5, 6.9); } },
    b2: { build(g) { const R = base(g); R.s = sign(g, '18-PIECE STORAGE SET', { w: 1.8, h: 0.3, size: 0.5, color: '#fff', bg: GREEN, weight: 900 });
        R.j = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const j = jar(g, SZ[2 - r] * 0.72, r * 6 + c); j.position.set(-0.85 + c * 0.34, TOP + 0.06, -0.55 + r * 0.42); R.j.push(j); } return R; },
      update(R, t, k, d) { R.dust.set(t); const kk = 0.05;
        R.j.forEach((j, i) => j.scale.setScalar(Math.max(0.001, prog(t, kk + i * 0.05, kk + 0.3 + i * 0.05, ease.back)) * SZ[2 - Math.floor(i / 6)] * 0.72));
        R.s.position.set(0, TOP + 2.05, 0.4); pop(R.s, t, 0.15); C(t, d, 7.8, 7.3); } },
    b3: { build(g) { const R = base(g); R.tw = towers(g);
        R.tg = [['3 SIZES', -0.55, 2.12], ['AIRTIGHT LID', 0.5, 2.12], ['BPA-FREE', 0, 1.82]].map(([s, x, y]) => { const o = sign(g, s, { w: x ? 0.95 : 0.85, h: 0.24, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); const ks = kit.at('stack') - 1.2;
        R.tw.forEach((tw, c) => tw.forEach((j, lv) => { const t0 = lv === 0 ? 0 : ks + (lv - 1) * 0.35 + c * 0.12, f = prog(t, t0, t0 + 0.35, ease.drop);
          j.position.set(j.userData.x, stackY(tw, lv) + (1 - f) * 1.8, 0); j.scale.setScalar(Math.max(0.001, prog(t, t0 - 0.15, t0)) * SZ[j.userData.si]);
          j.lid.position.y = 0.36 + 0.03 + 0.12 * (1 - prog(t, 0.3 + c * 0.1, 0.55 + c * 0.1, ease.in)); }));
        R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, 0.2 + i * 0.6); }); C(t, d, 7.4, 6.9, 1.65); } },
    b4: { build(g) { const R = base(g); R.m = jar(g, 1.2, 1); R.m.position.set(0, TOP + 0.06, 0);
        R.pan = new kit.THREE.Group(); g.add(R.pan); cyl(R.pan, 0.32, 0.26, 0.12, metal('#8a8f98'), 0, 0, 0); cyl(R.pan, 0.29, 0.29, 0.02, glow('#ff9a2a', 1.2), 0, 0.055, 0); box(R.pan, 0.5, 0.04, 0.06, clay('#1a1a1a'), 0.55, 0.02, 0);
        R.fl = [-0.34, -0.17, 0.17, 0.34].map(x => cyl(g, 0.0, 0.07, 0.26, glow('#4fb3ff', 2.2), x, TOP + 0.16, 0.25)); R.ring = kit.torus(g, 0.3, 0.025, glow('#ff5a2a', 1.6), 0, TOP + 0.07, 0); R.ring.rotation.x = Math.PI / 2;
        R.w = sign(g, 'NO HOT OIL', { w: 1.2, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'NO HEATING', { w: 1.2, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const tp = kit.at('എണ്ണ') - 0.5, th = kit.at('ചൂടാക്കാനോ') - 0.4;
        const pf = prog(t, 0.1, 0.5, ease.out) * (1 - prog(t, th - 0.3, th, ease.in)); R.pan.position.set(0.3, TOP + 0.82 + (1 - pf) * 2.5, 0.05); R.pan.rotation.z = 0.5 * pf; R.pan.visible = pf > 0.01;
        R.ring.scale.setScalar(Math.max(0.001, prog(t, th, th + 0.3))); R.fl.forEach((f, i) => { const s = prog(t, th, th + 0.3); f.scale.set(Math.max(0.001, s), Math.max(0.001, s * (1 + Math.sin(t * 20 + i) * 0.15)), Math.max(0.001, s)); });
        R.m.rotation.z = Math.sin(t * 25) * 0.04 * prog(t, th + 0.2, th + 0.4);
        R.w.position.set(0, TOP + 2.08, 0.4); pop(R.w, t, tp); R.w2.position.set(0, TOP + 1.76, 0.4); pop(R.w2, t, th); C(t, d, 7.0, 6.6, 1.65); } },
    b5: { build(g) { const R = base(g); R.tw = towers(g); R.tw.forEach(tw => tw.forEach((j, lv) => j.position.set(j.userData.x, stackY(tw, lv), 0)));
        R.s = sign(g, 'LINKS IN BIO  #26', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.s.position.set(0, TOP + 2.08, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.82, 0.4); C(t, d, 7.6, 7.3, 1.6); } },
  };
};
