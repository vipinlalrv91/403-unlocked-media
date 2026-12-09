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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #17", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const shirt = (g) => { const m = new kit.THREE.Group(); g.add(m); box(m, 1.5, 0.03, 0.9, clay('#7fb0e0', { roughness: 0.9 }), 0, 0.015, 0);
    box(m, 0.36, 0.035, 0.06, clay('#6a9cd0'), 0, 0.02, -0.42); m.wr = [];
    for (let i = 0; i < 7; i++) { const w = box(m, 0.4 + (i % 3) * 0.12, 0.025, 0.025, clay('#5a88bb'), -0.5 + i * 0.17, 0.04, -0.25 + (i % 4) * 0.15); w.rotation.y = 0.5 - (i % 3) * 0.4; m.wr.push(w); } return m; };
  const iron = (g) => { const m = new kit.THREE.Group(); g.add(m); const pl = box(m, 0.5, 0.04, 0.26, metal('#d8a83a', { roughness: 0.2 }), 0, 0.02, 0);
    rbox(m, 0.48, 0.14, 0.24, 0.06, clay('#f1f1ee'), 0.0, 0.11, 0); rbox(m, 0.3, 0.05, 0.2, 0.02, clay('#2f6fd0'), 0.02, 0.2, 0);
    [-0.12, 0.12].forEach(x => box(m, 0.04, 0.14, 0.05, clay('#2f6fd0'), x, 0.28, 0)); rbox(m, 0.34, 0.05, 0.07, 0.025, clay('#2f6fd0'), 0, 0.36, 0);
    m.dial = cyl(m, 0.045, 0.045, 0.03, clay(AC), -0.17, 0.22, 0); m.cord = cyl(m, 0.012, 0.012, 0.4, clay('#222'), 0.32, 0.25, 0); m.cord.rotation.z = -1.0; return m; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.sh = shirt(g); R.sh.position.set(0, TOP + 0.02, 0); R.ir = iron(g); R.ir.position.set(0.1, TOP + 0.06, 0.05); R.ir.rotation.y = 0.3; };
  return {
    b1: { build(g) { const R = base(g); R.sh = shirt(g); R.sh.position.set(0, TOP + 0.02, 0); R.s = sign(g, 'WRINKLES?', { w: 1.0, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.sh.position.y = TOP + 0.02 + (1 - s) * 1.2; R.sh.rotation.y = (1 - s) * 1.5;
        R.sh.wr.forEach((w, i) => w.scale.y = 1 + 0.6 * Math.sin(t * 3 + i)); R.s.position.set(0, TOP + 0.9, 0.4); pop(R.s, t, at('ചുളിഞ്ഞോ', 1.2) - 0.2); C(t, d, 8.2, 6.0, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '1000W DRY IRON', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); const g = prog(t, 0.7, d - 0.3);
        R.ir.position.set(lerp(0.55, -0.55, g), TOP + 0.06 + (1 - f) * 1.3, 0.05 + Math.sin(g * 12) * 0.1); R.ir.rotation.y = Math.PI;
        R.sh.wr.forEach(w => w.visible = w.position.x < R.ir.position.x - 0.15 ? true : !(w.position.x > R.ir.position.x)); R.sh.wr.forEach(w => { if (w.position.x > R.ir.position.x) w.visible = false; });
        R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('iron', 2.2) - 0.2); C(t, d, 6.6, 6.2, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R); R.sh.wr.forEach(w => w.visible = false);
        R.tg = [['COOL-TOUCH BODY', 1.5], ['360° SWIVEL CORD', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ir.rotation.y = 0.3 + t * 0.6; R.ir.cord.rotation.y = t * 2;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('cord', 2.2) - 0.3 : 0.3); }); C(t, d, 5.6, 5.2, 1.25); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.sh.wr.forEach(w => w.visible = false); R.w = sign(g, 'NO STEAM', { w: 0.95, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'NEEDS A SOCKET', { w: 1.25, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, at('steam', 2) - 0.3); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('socket', 3.5) - 0.3); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); R.sh.wr.forEach(w => w.visible = false); return R; }, (R, t) => { R.ir.rotation.y = 0.3 + t * 0.4; }),
  };
};
