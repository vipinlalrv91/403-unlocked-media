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
  const linkB = (build, upd) => ({ build(g) { const R = build(g); R.s = sign(g, "LINKS IN BIO  #4", { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
      R.ad = sign(g, "#ad · Amazon affiliate", { w: 1.4, h: 0.2, color: "#e8e8e8", weight: 600 }); return R; },
    update(R, t, k, d) { R.dust.set(t); upd(R, t); R.s.position.set(0, TOP + 1.78, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.55, 0.4); C(t, d, 7.0, 6.7); } });
  const phone = (g, low) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.36, 0.03, 0.7, 0.05, clay('#15151a'), 0, 0.015, 0);
    m.bar = box(m, 0.2, 0.012, 0.06, glow(low ? RED : '#3ddc84', 1.4), 0, 0.035, 0); m.tip = box(m, 0.02, 0.012, 0.03, clay('#888'), 0.11, 0.035, 0); return m; };
  const bank = (g) => { const m = new kit.THREE.Group(); g.add(m); rbox(m, 0.42, 0.1, 0.8, 0.05, clay('#2b2d33', { roughness: 0.5 }), 0, 0.05, 0);
    m.leds = [0, 1, 2, 3].map(i => box(m, 0.03, 0.012, 0.03, glow('#4fc3f7', 1.5), -0.08 + i * 0.055, 0.105, 0.3)); box(m, 0.1, 0.03, 0.02, clay('#111'), 0, 0.05, 0.405); return m; };
  const cable = (g, len) => { const c = cyl(g, 0.012, 0.012, len, clay('#f4f4f4')); c.rotation.z = Math.PI / 2; return c; };
  const base = (g) => room0(g, true);
  const setup = (g, R) => { R.pb = bank(g); R.pb.position.set(-0.45, TOP, 0); R.ph = phone(g, false); R.ph.position.set(0.5, TOP, 0); R.cb = cable(g, 0.6); R.cb.position.set(0.02, TOP + 0.03, 0.1); };
  const leds = (R, t) => R.pb.leds.forEach((l, i) => l.visible = (Math.floor(t * 3) % 5) > i);
  return {
    b1: { build(g) { const R = base(g); R.ph = phone(g, true); R.ph.position.set(0, TOP, 0); R.s = sign(g, 'LOW BATTERY?', { w: 1.2, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.ph.position.y = TOP + (1 - s) * 1.2; R.ph.rotation.y = (1 - s) * 2 + Math.sin(t * 1.3) * 0.3;
        R.ph.bar.scale.x = 0.25 + 0.1 * Math.sin(t * 8); R.s.position.set(0, TOP + 0.9, 0.4); pop(R.s, t, at('ചാർജ്', 1.0) - 0.2); C(t, Math.min(d, 2.6), 8.6, 5.6, 1.2); } },
    b2: { build(g) { const R = base(g); setup(g, R); R.s = sign(g, '20000mAh', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.55, ease.drop); R.pb.position.y = TOP + (1 - f) * 1.3; R.pb.rotation.y = (1 - f) * 2; leds(R, t);
        R.ph.bar.scale.x = lerp(0.3, 1, prog(t, 0.8, d)); R.s.position.set(0, TOP + 1.42, 0.4); pop(R.s, t, at('power', 1.6) - 0.2); C(t, d, 6.6, 6.2, 1.2); } },
    b3: { build(g) { const R = base(g); setup(g, R);
        R.tg = [['33W TYPE-C', 1.5], ['12-LAYER SAFETY', 1.22]].map(([s, y]) => { const o = sign(g, s, { w: 1.3, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); leds(R, t); R.pb.rotation.y = Math.sin(t * 0.8) * 0.3; R.ph.bar.scale.x = 0.5 + 0.5 * prog(t, 0, d);
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? at('protection', 2.4) - 0.3 : at('fast', 1.2) - 0.3); }); C(t, d, 5.8, 5.3, 1.25); } },
    b4: { build(g) { const R = base(g); setup(g, R); R.w = sign(g, 'NOT POCKET SIZE', { w: 1.3, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'CHECK WEIGHT', { w: 1.15, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); leds(R, t); R.pb.rotation.z = Math.sin(t * 2) * 0.05; R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, 0.4); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, at('ഭാരം', 2.5) - 0.3); C(t, d, 6.2, 5.9, 1.2); } },
    b5: linkB((g) => { const R = base(g); setup(g, R); return R; }, (R, t) => { leds(R, t); R.pb.rotation.y = Math.sin(t * 0.6) * 0.3; }),
  };
};
