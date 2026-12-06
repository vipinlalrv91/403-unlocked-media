export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, glass, rbox, box, cyl, sign, panel, spill, motes } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40', RED = '#d6453d', TOP = 1.0;
  const scale = (g) => { const m = new kit.THREE.Group(); g.add(m);
    rbox(m, 1.0, 0.06, 1.0, 0.05, clay('#f2f3f5', { roughness: 0.5 }), 0, 0.03, 0);
    rbox(m, 0.98, 0.025, 0.98, 0.05, glass('#cfe6ff', { opacity: 0.45, roughness: 0.05 }), 0, 0.072, 0);
    [-0.4, 0.4].forEach(x => [-0.4, 0.4].forEach(z => cyl(m, 0.04, 0.04, 0.02, clay('#9aa0a8'), x, 0.0, z)));
    m.disp = panel(m, 0.34, 0.13, () => {}, { power: 1.2 }); m.disp.rotation.x = -Math.PI / 2; m.disp.position.set(0, 0.088, 0.33);
    m.show = (s, on) => m.disp.paint((x, w, h) => { x.fillStyle = on ? '#0b2a1c' : '#111418'; x.fillRect(0, 0, w, h); x.fillStyle = on ? '#7CFFB2' : '#3a4250'; x.font = `800 ${h * 0.7}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h * 0.54); });
    return m; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05); s.set(1);
    O(g); return { r, dust: motes(g, { box: [4, 3, 2], n: 22 }) };
  };
  const O = (g) => kit.O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
  // big readout sign that mirrors the scale display, so the number is readable
  const C = (t, d, a, b, ty = 1.12) => { const dr = drift(t, 0.012); cam(dr.x, 2.45 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const pop = (o, t, t0) => o.scale.setScalar(Math.max(0.001, prog(t, t0, t0 + 0.35, ease.back)));
  const S = (g, R) => { R.m = scale(g); R.m.position.set(0, TOP + 0.06, 0.05); };
  const readout = (g) => panel(g, 0.95, 0.36, () => {}, { power: 1.1 });
  const paintRO = (p, s, on) => p.paint((x, w, h) => { x.fillStyle = '#0b1a12'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.2); x.fill(); x.strokeStyle = on ? '#7CFFB2' : '#3a4250'; x.lineWidth = h * 0.05; x.stroke();
    x.fillStyle = on ? '#7CFFB2' : '#5a6270'; x.font = `800 ${h * 0.62}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h * 0.54); });
  return {
    b1: { build(g) { const R = base(g); S(g, R); R.ro = readout(g); R.x = sign(g, 'WEIGHT?', { w: 1.0, h: 0.3, size: 0.55, color: '#fff', bg: RED, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, 0, 0.45, ease.drop); R.m.position.y = TOP + 0.06 + (1 - s) * 1.0; R.m.rotation.y = (1 - s) * 2 + t * 0.2;
        const fl = ['--.-', '88.8', '?? kg', '--.-'][Math.floor(t * 6) % 4]; R.m.show(fl, true); paintRO(R.ro, fl, true); R.ro.position.set(0, TOP + 0.75, 0.3); pop(R.ro, t, 0.4);
        R.x.position.set(0, TOP + 1.3, 0.6); R.x.scale.setScalar(0.001); C(t, d, 8.2, 6.0); } },
    b2: { build(g) { const R = base(g); S(g, R); R.s = sign(g, 'WEIGHING SCALE', { w: 1.4, h: 0.3, size: 0.5, color: '#fff', bg: GREEN, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, 0.05, 0.5, ease.back); R.m.scale.setScalar(Math.max(0.001, f)); R.m.rotation.y = (1 - f) * 1.6 + Math.sin(t * 0.6) * 0.25; R.m.show('0.0', true);
        R.s.position.set(0, TOP + 1.45, 0.4); pop(R.s, t, 0.3); C(t, d, 6.2, 5.7); } },
    b3: { build(g) { const R = base(g); S(g, R); R.ro = readout(g);
        R.wt = new kit.THREE.Group(); g.add(R.wt); rbox(R.wt, 0.5, 0.4, 0.4, 0.06, clay('#7a5a3a', { roughness: 0.8 }), 0, 0.2, 0);
        R.tg = [['STEP-ON AUTO ON', 1.6], ['TEMPERED GLASS', 1.32]].map(([s, y]) => { const o = sign(g, s, { w: 1.45, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); o.userData.y = y; return o; }); return R; },
      update(R, t, k, d) { R.dust.set(t); const land = 0.5, f = prog(t, 0.1, land, ease.drop); R.wt.position.set(0, TOP + 0.15 + (1 - f) * 1.6, 0.0);
        const on = t > land; const v = on ? (62.5 * prog(t, land, land + 0.8, ease.out)).toFixed(1) : '';
        R.m.show(on ? v : '', on); paintRO(R.ro, on ? v + ' kg' : '', on); R.ro.position.set(0, TOP + 0.92, 0.35); R.ro.scale.setScalar(on ? 0.8 : 0.001); R.m.rotation.y = Math.sin(t * 0.5) * 0.15; R.wt.rotation.y = R.m.rotation.y;
        R.tg.forEach((o, i) => { o.position.set(0, TOP + o.userData.y, 0.5); pop(o, t, i ? kit.at('top') - 0.3 : 0.4); }); C(t, d, 6.2, 5.8); } },
    b4: { build(g) { const R = base(g); S(g, R); R.w = sign(g, 'WEIGHT ONLY', { w: 1.1, h: 0.28, size: 0.5, color: '#fff', bg: RED, weight: 900 });
        R.w2 = sign(g, 'NO BODY FAT %', { w: 1.2, h: 0.26, size: 0.5, color: GREEN, bg: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.show('62.5', true); R.m.rotation.y = Math.sin(t * 0.5) * 0.2;
        R.w.position.set(0, TOP + 1.5, 0.45); pop(R.w, t, 0.2); R.w2.position.set(0, TOP + 1.22, 0.45); pop(R.w2, t, kit.at('കാണിക്കില്ല') - 0.4); C(t, d, 6.7, 6.3); } },
    b5: { build(g) { const R = base(g); S(g, R); R.s = sign(g, 'LINKS IN BIO  #45', { w: 1.7, h: 0.3, size: 0.5, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.m.show('0.0', true); R.m.rotation.y = t * 0.25; R.s.position.set(0, TOP + 1.5, 0.4); pop(R.s, t, 0.1); R.ad.position.set(0, TOP + 1.26, 0.4); C(t, d, 6.4, 6.1); } },
  };
};
