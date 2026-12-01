export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, glass, metal, rbox, box, cyl, sphere, panel, sign, spill, motes, O, rng } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', WATER = '#5ec8ff';
  const TOP = 1.0;
  const teeth = (g) => {
    const t = new kit.THREE.Group(); g.add(t);
    rbox(t, 2.0, 0.28, 0.5, 0.12, clay('#e88a9a', { roughness: 0.6 }), 0, 0.14, 0);
    const T = clay('#fbfbf6', { roughness: 0.3 });
    for (let i = 0; i < 5; i++) rbox(t, 0.34, 0.5, 0.36, 0.1, T, -0.8 + i * 0.4, 0.5, 0.02);
    t.food = sphere(t, 0.07, clay('#8a5a2b'), -0.2, 0.62, 0.2);
    return t;
  };
  const flosser = (g) => {
    const f = new kit.THREE.Group(); g.add(f);
    f.tank = cyl(f, 0.3, 0.3, 0.55, glass('#cfefff'), 0, 0.28, 0);
    f.water = cyl(f, 0.27, 0.27, 0.5, clay(WATER, { transparent: true, opacity: 0.75 }), 0, 0.27, 0);
    cyl(f, 0.24, 0.27, 1.0, clay('#f7f7f4', { roughness: 0.35 }), 0, 1.05, 0);
    rbox(f, 0.1, 0.3, 0.04, 0.03, clay(GREEN), 0, 1.15, 0.24);
    cyl(f, 0.08, 0.1, 0.12, clay('#dcdcd6'), 0, 1.6, 0);
    f.nozzle = cyl(f, 0.03, 0.045, 0.6, clay('#f2f2ee'), 0, 1.95, 0);
    return f;
  };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    return { dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.6, y = 2.3, x0 = 0) => { const dr = drift(t, 0.012); cam(x0 + dr.x, y + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), x0, ty, 0, 32); };
  const R7 = rng(5); const DROPS = Array.from({ length: 14 }, () => [R7(), R7(), R7()]);
  const jet = (g) => { const j = new kit.THREE.Group(); g.add(j); j.beam = cyl(j, 0.025, 0.025, 1, clay(WATER, { emissive: WATER, emissiveIntensity: 0.6 }), 0, 0, 0);
    j.drops = DROPS.map(() => sphere(j, 0.035, clay(WATER, { emissive: WATER, emissiveIntensity: 0.5 }), 0, 0, 0)); return j; };
  return {
    b1: { build(g) { const R = base(g); R.t = teeth(g); R.t.position.set(0, TOP, 0); R.warn = sign(g, '!', { w: 0.4, h: 0.4, color: '#fff', bg: '#d6453d', weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.out); R.t.position.y = TOP + (1 - s) * 0.8; R.t.rotation.y = (1 - s) * 0.5;
        const w = prog(t, kit.at('food') - 0.2, kit.at('food') + 0.2, ease.back); R.warn.position.set(-0.2, TOP + 1.05, 0.4); R.warn.scale.setScalar(Math.max(0.001, w * (1 + 0.08 * Math.sin(t * 10))));
        C(t, d, 7.0, 6.2, 1.45, 2.0); } },
    b2: { build(g) { const R = base(g); R.t = teeth(g); R.t.position.set(-0.3, TOP, 0); R.t.scale.setScalar(0.8); R.f = flosser(g); R.f.scale.setScalar(0.7); R.j = jet(g); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.5, ease.out); R.f.position.set(lerp(2.6, 1.2, s), TOP + 0.1, 0.2); R.f.rotation.z = 1.0;
        const on = prog(t, kit.at('jet') - 0.3, kit.at('jet'), ease.out); const tip = new kit.THREE.Vector3(1.2 - 1.575 * Math.sin(1.0), TOP + 0.1 + 1.575 * Math.cos(1.0), 0.2);
        const tgt = new kit.THREE.Vector3(-0.46, TOP + 0.5, 0.2); const mid = tip.clone().lerp(tgt, 0.5); const len = tip.distanceTo(tgt) * on;
        R.j.beam.scale.set(1, Math.max(0.001, len), 1); R.j.beam.position.copy(tip.clone().lerp(tgt, 0.5 * on)); R.j.beam.lookAt(tgt); R.j.beam.rotateX(Math.PI / 2); R.j.beam.visible = on > 0.02;
        R.j.drops.forEach((p, i) => { const q = (t * 1.6 + DROPS[i][0]) % 1; p.position.set(-0.46 + (DROPS[i][1] - 0.5) * 0.5 * q, TOP + 0.5 - q * 0.45, 0.25 + (DROPS[i][2] - 0.3) * 0.3); p.visible = on > 0.5; });
        const away = prog(t, kit.at('clean') - 0.6, kit.at('clean'), ease.in); R.t.food.position.set(-0.2 + away * 0.2, 0.62 - away * 0.9, 0.2 + away * 0.5); R.t.food.visible = away < 0.98;
        C(t, d, 6.8, 6.3, 1.55, 2.1, 0.3); } },
    b3: { build(g) { const R = base(g); R.f = flosser(g); R.f.position.set(0, TOP, 0); R.f.scale.setScalar(1.05);
        R.tags = [['CORDLESS', 0, 3.6, 0.95], ['4 MODES', 0.45, 2.75, 0.85], ['IPX7', -0.45, 2.15, 0.6]].map(([s, x, y, ww]) => { const m = sign(g, s, { w: ww, h: 0.24, size: 0.5, color: GREEN, bg: AC, weight: 900 }); m.userData = { x, y }; return m; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.f.rotation.y = t * 0.6; const ts = [0.1, kit.at('4') - 0.1, kit.at('IPX7') - 0.15];
        R.tags.forEach((m, i) => { m.position.set(m.userData.x, m.userData.y, 0.5); m.scale.setScalar(Math.max(0.001, prog(t, ts[i], ts[i] + 0.35, ease.back))); }); C(t, d, 7.4, 7.0, 2.25, 2.4); } },
    b4: { build(g) { const R = base(g); R.f = flosser(g); R.f.position.set(0, TOP, 0); R.f.scale.setScalar(1.0);
        R.ml = sign(g, '200 ml', { w: 0.62, h: 0.24, size: 0.55, color: '#fff', bg: GREEN, weight: 800 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const fill = prog(t, 0.1, 1.6, ease.out); R.f.water.scale.set(1, Math.max(0.02, fill), 1); R.f.water.position.y = 0.02 + 0.25 * fill;
        R.ml.position.set(0.45, TOP + 0.4, 0.6); R.ml.scale.setScalar(Math.max(0.001, prog(t, 0.6, 1.0, ease.back))); R.f.rotation.y = Math.sin(t * 0.8) * 0.3; C(t, d, 6.6, 6.1, 1.7, 2.1); } },
    b5: { build(g) { const R = base(g); R.f = flosser(g); R.f.position.set(0.55, TOP, 0); R.f.scale.setScalar(0.85);
        R.b = new kit.THREE.Group(); g.add(R.b); rbox(R.b, 0.14, 1.5, 0.12, 0.05, clay('#4dabf7'), 0, 0.75, 0); rbox(R.b, 0.18, 0.3, 0.16, 0.04, clay('#ffffff'), 0, 1.62, 0.06); R.b.position.set(-0.6, TOP, 0); R.b.rotation.z = 0.12;
        R.plus = sign(g, '+', { w: 0.4, h: 0.5, color: AC, weight: 900 }); R.doc = sign(g, 'DENTIST', { w: 0.95, h: 0.28, color: '#fff', bg: '#d6453d', weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.plus.position.set(0, TOP + 0.9, 0.4); R.plus.scale.setScalar(Math.max(0.001, prog(t, kit.at('പകരം') - 0.2, kit.at('പകരം') + 0.2, ease.back)));
        R.doc.position.set(0, TOP + 2.05, 0.4); R.doc.scale.setScalar(Math.max(0.001, prog(t, kit.at('dentist') - 0.3, kit.at('dentist') + 0.1, ease.back))); C(t, d, 6.8, 6.4, 1.8, 2.2); } },
    b6: { build(g) { const R = base(g); R.f = flosser(g); R.f.position.set(0, TOP, 0); R.f.scale.setScalar(0.65);
        R.s = sign(g, 'LINKS IN BIO  #55', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 }); R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.f.rotation.y = t * 0.5; R.s.position.set(0, TOP + 2.0, 0.4); R.s.scale.setScalar(Math.max(0.001, prog(t, 0.1, 0.5, ease.back))); R.ad.position.set(0, TOP + 1.73, 0.4); C(t, d, 6.8, 6.5, 1.8, 2.2); } },
  };
};
