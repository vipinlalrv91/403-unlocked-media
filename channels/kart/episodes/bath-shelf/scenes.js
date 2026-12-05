export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, rbox, box, cyl, sphere, sign, spill, motes } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', WZ = -1.0, SZ = WZ + 0.24;
  const COLORS = [['#f2f2f2', '#3a8fd6'], ['#ff9fb8', '#ffffff'], ['#7fd1c7', '#1b5e57'], ['#ffd36b', '#e07a2a']];
  const bottle = (g, i, s = 1) => { const m = new kit.THREE.Group(); g.add(m); const [b, c] = COLORS[i % 4];
    rbox(m, 0.16, 0.36, 0.11, 0.05, clay(b, { roughness: 0.4 }), 0, 0.18, 0);
    cyl(m, 0.035, 0.04, 0.07, clay(c, { roughness: 0.4 }), 0, 0.395, 0);
    m.scale.setScalar(s); return m; };
  const shelf = (g) => { const m = new kit.THREE.Group(); g.add(m); const al = metal('#cfd3d9', { roughness: 0.28 });
    rbox(m, 1.5, 0.03, 0.4, 0.01, al, 0, 0, 0);
    for (let i = 0; i < 11; i++) box(m, 0.025, 0.035, 0.38, metal('#aeb3ba'), -0.7 + i * 0.14, 0.02, 0);
    rbox(m, 1.5, 0.12, 0.025, 0.01, al, 0, 0.06, 0.19);
    rbox(m, 1.5, 0.28, 0.025, 0.01, al, 0, 0.13, -0.19);
    return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.3;
    const r = room(g, 'night', { keyPower: 80, fillPower: 1.4, wallZ: WZ, wallColor: '#1d5f55', floorColor: '#0b2f27' });
    const grout = clay('#103b33');
    for (let i = -6; i <= 6; i++) box(g, 0.02, 6, 0.01, grout, i * 0.5, 3, WZ + 0.006);
    for (let j = 0; j <= 10; j++) box(g, 8, 0.02, 0.01, grout, 0, j * 0.5, WZ + 0.006);
    const s = spill(g, 4, 3, '#7fe0c8', 0.35); s.position.set(0, 2.2, WZ + 0.05); s.set(1);
    return { r, dust: motes(g, { box: [3, 3, 1.5], n: 18 }) };
  };
  const C = (t, d, a, b, ty = 1.95) => { const dr = drift(t, 0.012); cam(dr.x, 2.3 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const twoShelves = (g, R, withBottles = true) => {
    R.sh = [shelf(g), shelf(g)]; R.sh[0].position.set(0, 2.28, SZ); R.sh[1].position.set(0, 1.5, SZ);
    R.bt = [];
    if (withBottles) R.sh.forEach((sh, k) => [-0.45, -0.15, 0.15, 0.45].forEach((x, i) => { const b = bottle(sh, i + k); b.position.set(x, 0.02, 0); R.bt.push(b); }));
  };
  return {
    b1: { build(g) { const R = base(g); box(g, 1.6, 0.06, 0.2, clay('#e8e4dc'), 0, 1.95, WZ + 0.1);
        R.b = [-0.5, -0.17, 0.17, 0.5].map((x, i) => { const b = bottle(g, i); b.position.set(x, 1.98, WZ + 0.1); b.userData.x = x; return b; });
        R.x = sign(g, 'NO SPACE?', { w: 1.1, h: 0.3, size: 0.55, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const t0 = kit.at('സ്ഥലം') - 0.2;
        R.b.forEach((b, i) => { const f = prog(t, t0 + i * 0.12, t0 + 0.55 + i * 0.12, ease.in); const dir = i < 2 ? -1 : 1;
          b.rotation.z = dir * 1.45 * f + Math.sin(t * 9 + i) * 0.05 * (1 - f); b.position.y = 1.98 - 1.75 * f; b.position.x = b.userData.x + dir * 0.35 * f; b.position.z = WZ + 0.1 + 0.5 * f; });
        R.x.position.set(0, 3.05, -0.2); pop(R.x, t, 0.15); C(t, d, 10.5, 6.6); } },
    b2: { build(g) { const R = base(g); twoShelves(g, R);
        R.s = sign(g, 'PACK OF 2 SHELVES', { w: 1.5, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const kk = kit.at('pack') - 0.4;
        R.sh.forEach((sh, i) => { const f = prog(t, 0.05 + i * 0.25, 0.5 + i * 0.25, ease.back); sh.scale.setScalar(Math.max(0.001, f)); sh.rotation.y = (1 - f) * 0.8; });
        R.bt.forEach((b, i) => b.scale.setScalar(Math.max(0.001, prog(t, kk + i * 0.05, kk + 0.3 + i * 0.05, ease.back))));
        R.s.position.set(0, 3.05, -0.2); pop(R.s, t, 0.3); C(t, d, 7.2, 6.6); } },
    b3: { build(g) { const R = base(g); twoShelves(g, R);
        R.tg = [['ADHESIVE  /  SCREW', 3.26], ['RUSTPROOF ALUMINIUM', 2.96]].map(([s, y]) => { const o = sign(g, s, { w: 1.6, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; });
        R.drops = [...Array(8)].map((_, i) => { const s = sphere(g, 0.025, glass('#9fd8ff', { opacity: 0.7 }), 0, 0, 0); s.userData = { x: -0.6 + i * 0.17, o: i * 0.23 }; return s; }); return R; },
      update(R, t, k, d) { R.dust.set(t);
        R.drops.forEach((s) => { const p = ((t + s.userData.o) % 1.1) / 1.1; s.position.set(s.userData.x, 3.0 - p * 2.6, SZ + 0.05); });
        R.tg.forEach((o, i) => { o.position.set(0, o.userData.y, -0.1); pop(o, t, i === 0 ? 0.2 : kit.at('തുരുമ്പ്') - 0.5); });
        C(t, d, 6.9, 6.4, 2.05); } },
    b4: { build(g) { const R = base(g); twoShelves(g, R);
        R.w = sign(g, 'TILE / GLASS ONLY', { w: 1.5, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'NO HEAVY BOTTLES', { w: 1.4, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.hb = new kit.THREE.Group(); g.add(R.hb); rbox(R.hb, 0.34, 0.62, 0.24, 0.06, clay('#6b8fd6', { roughness: 0.4 }), 0, 0.31, 0); cyl(R.hb, 0.07, 0.08, 0.1, clay('#ffffff'), 0, 0.67, 0); return R; },
      update(R, t, k, d) { R.dust.set(t); const th = kit.at('വെക്കരുത്') - 1.0;
        const f = prog(t, th, th + 0.4, ease.in); R.hb.position.set(0.0, 1.52 + 1.6 * (1 - f), SZ + 0.1); R.hb.scale.setScalar(Math.max(0.001, prog(t, th - 0.3, th)));
        const wob = Math.sin((t - th) * 30) * 0.06 * Math.max(0, 1 - (t - th - 0.4) * 1.5) * (t > th + 0.4 ? 1 : 0);
        R.sh[1].rotation.z = wob; R.hb.rotation.z = wob;
        R.w.position.set(0, 3.26, -0.1); pop(R.w, t, 0.2); R.w2.position.set(0, 2.96, -0.1); pop(R.w2, t, th + 0.3); C(t, d, 6.8, 6.4, 2.05); } },
    b5: { build(g) { const R = base(g); twoShelves(g, R);
        R.s = sign(g, 'LINKS IN BIO  #41', { w: 1.6, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.s.position.set(0, 3.26, -0.1); pop(R.s, t, 0.1); R.ad.position.set(0, 3.0, -0.1); C(t, d, 7.3, 6.9, 2.0); } },
  };
};
