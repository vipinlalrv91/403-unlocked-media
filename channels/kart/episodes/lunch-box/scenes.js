export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, torus, sign, spill, motes, steam, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const tin = (g) => { const m = new kit.THREE.Group(); g.add(m); cyl(m, 0.17, 0.17, 0.2, metal('#d4d7dc'), 0, 0.1, 0); cyl(m, 0.175, 0.175, 0.03, metal('#bfc3c9'), 0, 0.215, 0); return m; };
  const oval = (g) => { const m = new kit.THREE.Group(); g.add(m); const b = cyl(m, 0.17, 0.17, 0.16, clay('#f2f2ef', { roughness: 0.5 }), 0, 0.08, 0); b.scale.x = 1.5;
    const l = cyl(m, 0.175, 0.175, 0.035, clay('#2f8f5a', { roughness: 0.45 }), 0, 0.175, 0); l.scale.x = 1.5; return m; };
  const bag = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.62, 0.52, 0.42, 0.08, clay('#1f3b6b', { roughness: 0.9 }), 0, 0.26, 0);
    rbox(m, 0.64, 0.04, 0.44, 0.02, clay('#c9a227'), 0, 0.5, 0); m.h = torus(m, 0.13, 0.02, clay('#16294a'), 0, 0.56, 0); return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 72, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const C = (t, d, a, b, ty = 1.2) => { const dr = drift(t, 0.012); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const set3 = (g, R) => { R.bg = bag(g); R.bg.position.set(-0.55, TOP + 0.06, -0.2); R.c = [tin(g), tin(g), oval(g)]; };
  const place = (R, t, t0) => { const X = [0.0, 0.42, 0.25], Z = [-0.25, -0.25, 0.25]; R.c.forEach((c, i) => { const f = prog(t, t0 + i * 0.25, t0 + 0.4 + i * 0.25, ease.back); c.position.set(lerp(-0.55, X[i], f), TOP + 0.06 + Math.sin(f * Math.PI) * 0.5, lerp(-0.2, Z[i], f)); c.scale.setScalar(Math.max(0.001, f)); }); };
  return {
    b1: { build(g) { const R = base(g); R.t = tin(g); R.fr = [-0.25, 0, 0.25].map(x => cyl(g, 0.0, 0.05, 0.16, glow('#7fd3ff', 1.6), x, TOP + 0.6, 0.3)); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.t.position.set(0, TOP + 0.06 + (1 - s) * 1.2, 0); R.t.rotation.y = t * 0.4; R.t.scale.setScalar(1.6);
        R.fr.forEach((f, i) => { f.scale.setScalar(Math.max(0.001, prog(t, 0.6 + i * 0.1, 0.9 + i * 0.1, ease.back))); f.rotation.z = Math.PI; f.position.y = TOP + 0.75 + Math.sin(t * 4 + i) * 0.03; }); C(t, d, 8.0, 5.8, 1.15); } },
    b2: { build(g) { const R = base(g); set3(g, R); R.s = sign(g, '3 BOXES + BAG', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); pop(R.bg, t, 0.05); R.bg.rotation.y = 0.4; place(R, t, at('container,', 2) - 0.6); R.s.position.set(0, TOP + 1.5, 0.4); pop(R.s, t, 0.3); C(t, d, 6.3, 5.8); } },
    b3: { build(g) { const R = base(g); set3(g, R);
        R.tg = [['2 STEEL + 1 OVAL', 1.58], ['SPOON + FORK', 1.3]].map(([s, y]) => { const o = sign(g, s, { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; });
        R.sp = new kit.THREE.Group(); g.add(R.sp); box(R.sp, 0.03, 0.01, 0.3, metal('#d8dbe0'), -0.06, 0, 0); box(R.sp, 0.03, 0.01, 0.3, metal('#d8dbe0'), 0.06, 0, 0); return R; },
      update(R, t, k, d) { R.dust.set(t); R.bg.rotation.y = 0.4; place(R, 99, 0); R.c.forEach((c, i) => c.rotation.y = Math.sin(t * 0.6 + i) * 0.2);
        R.sp.position.set(0.85, TOP + 0.08, 0.1); R.sp.scale.setScalar(Math.max(0.001, prog(t, at('Spoon-ഉം', 3) - 0.2, at('Spoon-ഉം', 3) + 0.2, ease.back)));
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('Spoon-ഉം', 3) - 0.3 : 0.3); }); C(t, d, 6.2, 5.8); } },
    b4: { build(g) { const R = base(g); R.mw = new kit.THREE.Group(); g.add(R.mw); rbox(R.mw, 0.9, 0.55, 0.55, 0.04, clay('#e9e9e6', { roughness: 0.5 }), 0, 0.275, 0);
        rbox(R.mw, 0.58, 0.42, 0.02, 0.02, glass('#1a1a1a', { opacity: 0.85 }), -0.1, 0.28, 0.28); R.t = tin(g);
        R.x = new kit.THREE.Group(); g.add(R.x); [1, -1].forEach(s => { const b = box(R.x, 0.6, 0.06, 0.04, glow('#ff3b30', 1.6), 0, 0, 0); b.rotation.z = s * Math.PI / 4; });
        R.w = sign(g, 'NO MICROWAVE', { w: 1.2, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'SMALL PORTIONS', { w: 1.32, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.mw.position.set(-0.3, TOP + 0.06, -0.15); R.t.position.set(0.55, TOP + 0.06, 0.2);
        R.x.position.set(-0.3, TOP + 0.36, 0.5); R.x.scale.setScalar(Math.max(0.001, prog(t, at('വെക്കരുത്', 1.8) - 0.3, at('വെക്കരുത്', 1.8), ease.back)));
        R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, 0.2); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('portion', 3.5) - 0.4); C(t, d, 6.7, 6.3); } },
    b5: { build(g) { const R = base(g); set3(g, R); R.s = sign(g, 'LINKS IN BIO  #30', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.bg.rotation.y = 0.4 + t * 0.1; place(R, 99, 0); R.s.position.set(0, TOP + 1.5, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.26, 0.4); C(t, d, 6.4, 6.1); } },
  };
};
