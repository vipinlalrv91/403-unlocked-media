export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, glass, metal, rbox, box, cyl, sphere, torus, panel, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', TOP = 1.0, SC = 1.4;
  const product = (g) => { const m = new kit.THREE.Group(); g.add(m);
    const T = clay('#1fb5a8', { roughness: 0.4 });
    const b = cyl(m, 0.26, 0.26, 0.7, T, 0.05, 1.0, 0); b.rotation.z = Math.PI / 2;
    const nz = cyl(m, 0.13, 0.2, 0.3, clay('#169b90'), -0.45, 1.0, 0); nz.rotation.z = Math.PI / 2;
    const rc = cyl(m, 0.24, 0.24, 0.05, clay('#0f6f68'), 0.42, 1.0, 0); rc.rotation.z = Math.PI / 2;
    const hd = rbox(m, 0.17, 0.72, 0.17, 0.07, T, 0.15, 0.55, 0); hd.rotation.z = -0.2;
    m.air = [0, 1, 2, 3, 4].map(i => cyl(m, 0.012, 0.012, 0.35, clay('#bfefff', { emissive: '#bfefff', emissiveIntensity: 0.4 }), 0, 0, 0)); m.air.forEach(a => { a.rotation.z = Math.PI / 2; }); [b, nz, rc, hd].forEach(c => { c.position.x += 0.3; });
    m.scale.setScalar(SC * 0.8); return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    const m = product(g); m.position.set(0, TOP, 0);
    return { m, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.5) => { const dr = drift(t, 0.012); cam(dr.x, 2.3 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const FX = (R, t) => { R.m.air.forEach((a, i) => { const q = (t * 1.8 + i / 5) % 1; a.position.set(-0.4 - q * 0.8, 1.0 + (i - 2) * 0.06, 0); a.visible = t > 0.3; }); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  return {
    b1: { build(g) { const R = base(g); R.q = sign(g, '?', { w: 0.5, h: 0.6, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.5, ease.drop); R.m.position.y = TOP + (1 - s) * 2.4; R.m.rotation.y = (1 - s) * 2.2 + t * 0.3;
        R.q.position.set(0.72, TOP + 1.4, 0.45); pop(R.q, t, 0.45); FX(R, t); C(t, d, 7.6, 7.1); } },
    b2: { build(g) { const R = base(g); R.br = sign(g, 'HAVELLS', { w: 1.3, h: 0.3, size: 0.55, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.8) * 0.5; R.br.position.set(0, TOP + 1.95, 0.4); pop(R.br, t, 0.15); FX(R, t); C(t, d, 7.2, 6.8); } },
    b3: { build(g) { const R = base(g); R.tg = [['3 HEAT', -0.48, 1.95], ['COOL SHOT', 0.48, 1.6]].map(([s, x, y]) => { const o = sign(g, s, { w: 0.85, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.6; R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, 0.2 + i * d * 0.35); }); FX(R, t); C(t, d, 7.4, 7.0); } },
    b4: { build(g) { const R = base(g); R.w = sign(g, '! TAKES TIME', { w: 1.5, h: 0.32, size: 0.5, color: '#fff', bg: '#d6453d', weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.6) * 0.3; R.w.position.set(0, TOP + 1.95, 0.45); pop(R.w, t, 0.25); R.w.position.x = Math.sin(t * 30) * 0.02 * (1 - prog(t, 0.25, 0.9)); FX(R, t); C(t, d, 7.2, 6.9); } },
    b5: { build(g) { const R = base(g); R.s = sign(g, 'LINKS IN BIO  #43', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.5; R.s.position.set(0, TOP + 2.05, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.8, 0.4); FX(R, t); C(t, d, 7.6, 7.3, 1.55); } },
  };
};
