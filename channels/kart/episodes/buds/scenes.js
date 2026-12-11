export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, glow, rbox, box, cyl, torus, sphere, sign, spill, motes, steam, O } = kit;
  const AC = "#F5BC3A", GREEN = "#0f5a40", RED = "#d6453d", TOP = 1.0;
  const at = (w, f) => { try { return kit.at(w); } catch (e) { return f; } };
  const C = (t, d, a, b, ty = 1.35) => { const dr = drift(t, 0.012); cam(dr.x, 2.4 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const room0 = (g, table) => { if (kit.bloom) kit.bloom.strength = 0.4;
    const r = room(g, "night", { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: "#0c3a2a", floorColor: "#08261c" });
    const s = spill(g, 5, 4, "#2a7a55", 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    if (table) O.table(g, { w: 3.2, d: 1.8, color: "#3a2a1c" }); return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) }; };
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #6", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const kase = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.62, 0.26, 0.42, 0.12, clay('#e9eaee', { roughness: 0.35 }), 0, 0.13, 0);
    m.led = box(m, 0.05, 0.02, 0.01, glow('#3ddc84', 1.6), 0, 0.12, 0.215); box(m, 0.6, 0.006, 0.4, clay('#c9cad0'), 0, 0.2, 0); return m; };
  const bud = (g) => { const m = new kit.THREE.Group(); g.add(m); sphere(m, 0.085, clay('#f1f2f5', { roughness: 0.3 }), 0, 0.1, 0); const st = cyl(m, 0.03, 0.025, 0.18, clay('#f1f2f5'), 0, 0.0, 0.03); st.rotation.x = 0.4;
    sphere(m, 0.045, clay('#55585f'), 0.06, 0.12, 0.03); return m; };
  const notes = (g) => [0, 1, 2].map(i => { const s = sign(g, i % 2 ? '♪' : '♫', { w: 0.3, h: 0.3, size: 0.8, color: AC, weight: 900 }); return s; });
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.c = kase(g); R.c.position.set(0, TOP, 0); R.b1 = bud(g); R.b2 = bud(g); R.b1.position.set(-0.5, TOP, 0.1); R.b2.position.set(0.5, TOP, 0.1); R.b2.rotation.y = Math.PI; };
  const bob = (R, t) => { R.b1.position.y = TOP + 0.05 * Math.sin(t * 2); R.b2.position.y = TOP + 0.05 * Math.sin(t * 2 + 1); R.c.led.visible = Math.floor(t * 2) % 2 === 0; };
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.n = notes(g); R.s = sign(g, 'MUSIC ON THE GO?', { w: 1.4, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.c.position.y = TOP + (1 - s) * 1.2; R.c.rotation.y = (1 - s) * 2.5 + Math.sin(t) * 0.2; bob(R, t);
        R.n.forEach((n, i) => { const f = ((t * 0.5 + i / 3) % 1); n.position.set(-0.6 + i * 0.6, TOP + 0.4 + f * 0.8, 0.3); n.visible = t > 0.6; });
        R.s.position.set(0, TOP + 0.95, 0.4); pop(R.s, t, at('പാട്ട്', 1.0) - 0.2); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '54H WITH CASE', { w: 1.25, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); bob(R, t); R.c.rotation.y = Math.sin(t * 0.7) * 0.4; R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('playback', 1.6) - 0.2); C(t, d, 6.6, 6.2, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R);
        R.tg = [['12.4mm DRIVERS', 1.5], ['2-MIC CALL NC', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); bob(R, t); R.b1.rotation.y = t * 0.8; R.b2.rotation.y = Math.PI - t * 0.8;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('noise', 2.4) - 0.3 : at('drivers', 1.2) - 0.3); }); C(t, d, 5.8, 5.3, 1.25); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, 'NO ANC LISTED', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'AI: ONEPLUS ONLY', { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); bob(R, t); R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, at('ഇല്ല', 1.5) - 0.3); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('ഇല്ല', 1.5) + 0.8); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { bob(R, t); R.c.rotation.y = Math.sin(t * 0.6) * 0.3; }),
  };
};
