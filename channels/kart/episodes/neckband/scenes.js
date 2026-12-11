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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #7", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const BAND = '#1c1d22';
  const neck = (g) => { const m = new kit.THREE.Group(); g.add(m); const T = torus(m, 0.55, 0.04, clay(BAND, { roughness: 0.5 }), 0, 0, 0);
    T.geometry = new kit.THREE.TorusGeometry(0.55, 0.04, 14, 60, Math.PI * 1.25); T.rotation.x = -Math.PI / 2; T.rotation.z = -Math.PI * 0.125 + Math.PI; T.position.y = 0.04;
    m.pods = [-1, 1].map(sx => { const p = rbox(m, 0.13, 0.07, 0.26, 0.03, clay(BAND), sx * 0.5, 0.04, 0.22); return p; });
    m.led = box(m, 0.03, 0.01, 0.03, glow('#4fc3f7', 1.6), 0.5, 0.08, 0.25);
    m.buds = [-1, 1].map(sx => { const b = new kit.THREE.Group(); m.add(b); cyl(b, 0.008, 0.008, 0.35, clay('#2a2b30'), 0, 0.17, 0); sphere(b, 0.06, clay(BAND), 0, 0.36, 0); sphere(b, 0.035, glow('#e0303a', 0.6), 0, 0.36, 0.05); b.position.set(sx * 0.5, 0.04, 0.36); b.rotation.x = 1.2; return b; });
    return m; };
  const drops = (g) => [0, 1, 2, 3, 4].map(() => sphere(g, 0.03, glass('#9fd8ff'), 0, 0, 0));
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.n = neck(g); R.n.position.set(0, TOP, 0); };
  const sway = (R, t) => { R.n.buds.forEach((b, i) => b.rotation.x = 1.2 + 0.15 * Math.sin(t * 2 + i)); R.n.led.visible = Math.floor(t * 2) % 2 === 0; };
  return {
    b1: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, 'BUDS FALL OUT?', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.n.position.y = TOP + (1 - s) * 1.2; R.n.rotation.y = (1 - s) * 2.5 + Math.sin(t) * 0.25; sway(R, t);
        R.s.position.set(0, TOP + 0.9, 0.4); pop(R.s, t, at('കളഞ്ഞുപോകുമോ', 1.0) - 0.2); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '60H BATTERY', { w: 1.15, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); sway(R, t); R.n.rotation.y = Math.sin(t * 0.7) * 0.4; R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('neckband', 1.6) - 0.2); C(t, d, 6.6, 6.2, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.dr = drops(g);
        R.tg = [['10 MIN = 20H', 1.5], ['IPX7', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.2, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); sway(R, t); R.n.rotation.y = Math.sin(t * 0.8) * 0.3; const T = at('IPX7', 2.4);
        R.dr.forEach((s, i) => { const f = ((t * 0.9 + i / 5) % 1); s.position.set(-0.5 + i * 0.25, TOP + 0.9 - f * 0.8, 0.1); s.visible = t > T - 0.3; });
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? T - 0.3 : 0.5); }); C(t, d, 5.8, 5.3, 1.25); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, 'NOT EARBUDS', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, '10mm DRIVERS', { w: 1.15, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); sway(R, t); R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, at('അല്ല', 1.5) - 0.3); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('അല്ല', 1.5) + 0.8); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { sway(R, t); R.n.rotation.y = Math.sin(t * 0.6) * 0.3; }),
  };
};
