export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, torus, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const bucket = (g, col = '#2f7fd0') => { const m = new kit.THREE.Group(); g.add(m);
    cyl(m, 0.42, 0.34, 0.72, clay(col, { roughness: 0.55 }), 0, 0.36, 0);
    m.water = cyl(m, 0.4, 0.4, 0.02, glass('#9fd3ff', { opacity: 0.7, roughness: 0.05 }), 0, 0.62, 0);
    torus(m, 0.42, 0.025, clay(col), 0, 0.72, 0).rotation.x = Math.PI / 2; return m; };
  const rod = (g) => { const m = new kit.THREE.Group(); g.add(m);
    cyl(m, 0.06, 0.07, 0.28, clay('#1b1d22', { roughness: 0.4 }), 0, 1.02, 0);
    cyl(m, 0.025, 0.025, 0.06, metal('#c9ccd2'), 0, 0.85, 0);
    [-0.05, 0.05].forEach(x => cyl(m, 0.012, 0.012, 0.5, metal('#d8dbe0'), x, 0.58, 0));
    m.el = []; for (let i = 0; i < 5; i++) { const t = torus(m, 0.1, 0.016, metal('#d8dbe0'), 0, 0.12 + i * 0.045, 0); t.rotation.x = Math.PI / 2; m.el.push(t); }
    m.glow = []; for (let i = 0; i < 5; i++) { const t = torus(m, 0.1, 0.018, glow('#ff6a2a', 0), 0, 0.12 + i * 0.045, 0); t.rotation.x = Math.PI / 2; m.glow.push(t); }
    m.hook = torus(m, 0.07, 0.012, metal('#c9ccd2'), 0.11, 0.95, 0); m.hook.rotation.y = Math.PI / 2;
    box(m, 0.03, 0.12, 0.03, clay('#1b1d22'), -0.02, 1.2, 0);
    m.set = (k) => m.glow.forEach(t => t.material.emissiveIntensity = 1.8 * k); return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.35) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const setup = (g, R, withRod) => { R.b = bucket(g); R.b.position.set(0, TOP + 0.06, 0); if (withRod) { R.rd = rod(g); R.rd.position.set(0, TOP + 0.06, 0); R.st = steam(g, { n: 12, x: 0, y: TOP + 0.75, z: 0, height: 0.8 }); } };
  return {
    b1: { build(g) { const R = base(g); setup(g, R, false); R.fr = [-0.3, 0, 0.3].map(x => cyl(g, 0.0, 0.05, 0.18, glow('#7fd3ff', 1.6), x, TOP + 1.0, 0.3)); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.b.position.y = TOP + 0.06 + (1 - s) * 1.2; R.b.rotation.y = t * 0.3; R.b.rotation.z = Math.sin(t * 30) * 0.03 * prog(t, 0.5, 0.7);
        R.fr.forEach((f, i) => { f.scale.setScalar(Math.max(0.001, prog(t, 0.6 + i * 0.1, 0.9 + i * 0.1, ease.back))); f.rotation.z = Math.PI; f.position.y = TOP + 1.05 + Math.sin(t * 4 + i) * 0.03; }); C(t, d, 8.2, 6.0); } },
    b2: { build(g) { const R = base(g); setup(g, R, true); R.s = sign(g, '1500W ROD', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); R.rd.position.y = TOP + 0.06 + (1 - f) * 1.4; R.rd.rotation.y = (1 - f) * 2;
        const hot = prog(t, at('plug', 3) - 0.2, at('plug', 3) + 0.8); R.rd.set(hot); R.st.set && R.st.set(t * hot); R.st.visible = hot > 0.05;
        R.s.position.set(0, TOP + 1.72, 0.4); pop(R.s, t, 0.3); C(t, d, 6.6, 6.2); } },
    b3: { build(g) { const R = base(g); setup(g, R, true);
        R.tg = [['ISI CERTIFIED', 1.75], ['2-YR WARRANTY', 1.47]].map(([s, y]) => { const o = sign(g, s, { w: 1.2, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.rd.set(1); R.st.set && R.st.set(t); R.b.rotation.y = Math.sin(t * 0.5) * 0.15; R.rd.rotation.y = R.b.rotation.y;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('warranty', 2) - 0.3 : 0.3); }); C(t, d, 6.2, 5.8); } },
    b4: { build(g) { const R = base(g); setup(g, R, true); R.mb = new kit.THREE.Group(); g.add(R.mb); cyl(R.mb, 0.3, 0.26, 0.5, metal('#9aa0a8'), 0, 0.25, 0);
        R.x = new kit.THREE.Group(); g.add(R.x); [1, -1].forEach(s => { const b = box(R.x, 0.7, 0.07, 0.04, glow('#ff3b30', 1.6), 0, 0, 0); b.rotation.z = s * Math.PI / 4; });
        R.w = sign(g, 'PLASTIC ONLY', { w: 1.05, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'SWITCH OFF FIRST', { w: 1.32, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.rd.set(1); R.st.set && R.st.set(t); R.b.position.x = -0.5; R.rd.position.x = -0.5; R.st.position && (R.st.position.x = 0);
        R.mb.position.set(0.55, TOP + 0.06, 0); R.mb.scale.setScalar(Math.max(0.001, prog(t, 0.1, 0.4, ease.back))); R.x.position.set(0.55, TOP + 0.45, 0.4); R.x.scale.setScalar(Math.max(0.001, prog(t, at('അരുത്', 1.5) - 0.3, at('അരുത്', 1.5), ease.back)));
        const off = prog(t, at('switch', 3) - 0.2, at('switch', 3) + 0.3); R.rd.set(1 - off);
        R.w.position.set(0, TOP + 1.75, 0.45); pop(R.w, t, 0.2); R.w2.position.set(0, TOP + 1.47, 0.45); pop(R.w2, t, at('switch', 3) - 0.4); C(t, d, 7.2, 6.9); } },
    b5: { build(g) { const R = base(g); setup(g, R, true); R.s = sign(g, 'LINKS IN BIO  #20', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.rd.set(1); R.st.set && R.st.set(t); R.b.rotation.y = t * 0.25; R.rd.rotation.y = t * 0.25; R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } },
  };
};
