export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, glass, metal, rbox, box, cyl, sphere, torus, panel, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', TOP = 1.0, SC = 1.0;
  const product = (g) => { const m = new kit.THREE.Group(); g.add(m);
    const M = clay('#7a1f2b'); rbox(m, 0.16, 0.95, 0.12, 0.05, M, 0, 0.48, 0);
    box(m, 0.86, 0.07, 0.08, M, 0, 1.9, 0); box(m, 0.86, 0.07, 0.08, M, 0, 0.98, 0); box(m, 0.07, 0.95, 0.08, M, -0.43, 1.44, 0); box(m, 0.07, 0.95, 0.08, M, 0.43, 1.44, 0);
    m.mesh = panel(m, 0.79, 0.86, (x, w, h) => { x.strokeStyle = 'rgba(210,215,220,0.85)'; x.lineWidth = 2; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 16); x.lineTo(w, i * h / 16); x.stroke(); } }, { power: 0.6 });
    m.mesh.position.set(0, 1.44, 0.02); m.led = sphere(m, 0.03, clay('#ff4d4d', { emissive: '#ff4d4d', emissiveIntensity: 1 }), 0, 0.85, 0.07);
    m.bugs = [0, 1, 2, 3].map(i => sphere(m, 0.035, clay('#111'), 0, 0, 0));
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
  const FX = (R, t) => { R.m.bugs.forEach((b, i) => { const a = t * 2.2 + i * 1.6; const z = prog(t, 1.2 + i * 0.25, 1.4 + i * 0.25); b.visible = z < 1; b.position.set(Math.cos(a) * (0.7 - 0.6 * z), 1.44 + Math.sin(a * 1.3) * 0.6 * (1 - z), 0.25); }); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  return {
    b1: { build(g) { const R = base(g); R.q = sign(g, '?', { w: 0.5, h: 0.6, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.5, ease.drop); R.m.position.y = TOP + (1 - s) * 2.4; R.m.rotation.y = (1 - s) * 2.2 + t * 0.3;
        R.q.position.set(0.72, TOP + 1.4, 0.45); pop(R.q, t, 0.45); FX(R, t); C(t, d, 7.6, 7.1); } },
    b2: { build(g) { const R = base(g); R.br = sign(g, 'WEIRD WOLF', { w: 1.3, h: 0.3, size: 0.55, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.8) * 0.5; R.br.position.set(0, TOP + 1.95, 0.4); pop(R.br, t, 0.15); FX(R, t); C(t, d, 7.2, 6.8); } },
    b3: { build(g) { const R = base(g); R.tg = [['1200 mAh', -0.48, 1.95], ['TYPE-C', 0.48, 1.6]].map(([s, x, y]) => { const o = sign(g, s, { w: 0.85, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.6; R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, 0.2 + i * d * 0.35); }); FX(R, t); C(t, d, 7.4, 7.0); } },
    b4: { build(g) { const R = base(g); R.w = sign(g, '! KEEP FROM KIDS', { w: 1.5, h: 0.32, size: 0.5, color: '#fff', bg: '#d6453d', weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = Math.sin(t * 0.6) * 0.3; R.w.position.set(0, TOP + 1.95, 0.45); pop(R.w, t, 0.25); R.w.position.x = Math.sin(t * 30) * 0.02 * (1 - prog(t, 0.25, 0.9)); FX(R, t); C(t, d, 7.2, 6.9); } },
    b5: { build(g) { const R = base(g); R.s = sign(g, 'LINKS IN BIO  #39', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.rotation.y = t * 0.5; R.s.position.set(0, TOP + 2.05, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.8, 0.4); FX(R, t); C(t, d, 7.6, 7.3, 1.55); } },
  };
};
