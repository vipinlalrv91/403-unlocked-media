export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glow, rbox, box, cyl, sphere, sign, spill, motes, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', TOP = 1.0;
  const bulb = (g, s = 1) => { const m = new kit.THREE.Group(); g.add(m);
    m.glass = sphere(m, 0.3, clay('#f2f4f7', { roughness: 0.35, emissive: '#eaf2ff', emissiveIntensity: 0 }), 0, 0.42, 0);
    cyl(m, 0.17, 0.13, 0.18, clay('#f6f6f6', { roughness: 0.4 }), 0, 0.16, 0);
    cyl(m, 0.12, 0.12, 0.14, metal('#c9ccd2'), 0, 0.02, 0);
    [-1, 1].forEach(sx => cyl(m, 0.025, 0.025, 0.08, metal('#d7d9dd'), sx * 0.13, 0.02, 0).rotation.z = Math.PI / 2);
    m.set = (k) => { m.glass.material.emissiveIntensity = k * 1.6; };
    m.scale.setScalar(s); return m; };
  const base = (g, dark = false) => {
    if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    const halo = spill(g, 2.6, 2.6, '#eaf4ff', 0.0); halo.position.set(0, TOP + 0.8, -0.3);
    const m = bulb(g, 1.6); m.position.set(0, TOP, 0); m.rotation.x = 0;
    return { r, m, halo, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const light = (R, k) => { R.m.set(k); R.halo.set ? R.halo.set(k * 0.7) : 0; R.r.key.intensity = 25 + 45 * k; };
  const C = (t, d, a, b, ty = 1.6) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  return {
    b1: { build(g) { const R = base(g); R.x = sign(g, 'OFF', { w: 0.7, h: 0.3, size: 0.55, color: '#fff', bg: '#d6453d', weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.5, ease.drop); R.m.position.y = TOP + (1 - s) * 2.4; R.m.rotation.y = (1 - s) * 2 + t * 0.3; R.m.rotation.z = Math.sin(t * 18) * 0.08 * (1 - prog(t, 0.5, 1.2));
        light(R, (t < 1.0 && Math.sin(t * 40) > 0.3) ? 0.6 : 0); R.x.position.set(0.75, TOP + 1.55, 0.45); pop(R.x, t, kit.at('പോയോ')); C(t, d, 7.4, 6.8); } },
    b2: { build(g) { const R = base(g); R.br = sign(g, '9W LED  ·  PACK OF 10', { w: 1.9, h: 0.3, size: 0.5, color: '#fff', bg: GREEN, weight: 900 });
        R.row = []; for (let i = 0; i < 10; i++) { const b = bulb(g, 0.5); R.row.push(b); } return R; },
      update(R, t, k, d) { R.dust.set(t); light(R, prog(t, 0.1, 0.5)); R.m.rotation.y = Math.sin(t * 0.8) * 0.4; R.m.position.set(0, TOP + 0.2 * prog(t, kit.at('pack') - 0.3, kit.at('pack') + 0.3), -0.5 * prog(t, kit.at('pack') - 0.3, kit.at('pack') + 0.3));
        const kk = kit.at('pack'); R.row.forEach((b, i) => { const x = -0.8 + (i % 5) * 0.4, y = TOP + 1.25 - Math.floor(i / 5) * 0.42; b.position.set(x, y, 0.7); b.scale.setScalar(0.42 * Math.max(0.001, prog(t, kk - 0.3 + i * 0.06, kk + i * 0.06, ease.back))); b.set(prog(t, kk + 0.5, kk + 1)); });
        R.br.position.set(0, TOP + 2.0, 0.4); pop(R.br, t, 0.15); C(t, d, 7.6, 7.2); } },
    b3: { build(g) { const R = base(g); R.tg = [['COOL DAY WHITE', 0, 2.0], ['EYE COMFORT', 0, 1.66]].map(([s, x, y]) => { const o = sign(g, s, { w: 1.35, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData = { x, y }; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); light(R, 1); R.m.rotation.y = t * 0.6; R.tg.forEach((o, i) => { o.position.set(o.userData.x, TOP + o.userData.y, 0.55); pop(o, t, 0.2 + i * d * 0.35); }); C(t, d, 7.2, 6.8); } },
    b4: { build(g) { const R = base(g); R.w = sign(g, 'B22 PIN BASE', { w: 1.5, h: 0.3, size: 0.5, color: '#fff', bg: '#d6453d', weight: 900 }); R.w2 = sign(g, 'NOT WARM WHITE', { w: 1.5, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); light(R, 0.8); const f = prog(t, 0.1, 0.8, ease.inOut); R.m.rotation.x = Math.PI * 0.85 * f; R.m.position.y = TOP + 1.25 * f; R.m.rotation.y = 0;
        R.w.position.set(0, TOP + 2.05, 0.45); pop(R.w, t, 0.2); R.w2.position.set(0, TOP + 1.72, 0.45); pop(R.w2, t, kit.at('Warm') - 0.1); C(t, d, 6.6, 6.2, 1.7); } },
    b5: { build(g) { const R = base(g); R.s = sign(g, 'LINKS IN BIO  #36', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); light(R, 1); R.m.rotation.y = t * 0.5; R.s.position.set(0, TOP + 2.05, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.8, 0.4); C(t, d, 7.6, 7.3, 1.6); } },
  };
};
