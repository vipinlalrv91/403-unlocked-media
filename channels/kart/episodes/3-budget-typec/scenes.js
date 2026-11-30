export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, metal, rbox, box, cyl, sphere, torus, panel, sign, spill, motes, O } = kit;
  const AC = '#F5BC3A', GREEN = '#0f5a40';
  const TOP = 1.0;
  const charger = (g) => {
    const c = new kit.THREE.Group(); g.add(c);
    rbox(c, 0.62, 0.62, 0.36, 0.08, clay('#f4f4f2', { roughness: 0.35 }), 0, 0.31, 0);
    rbox(c, 0.16, 0.06, 0.02, 0.02, clay('#2a2a2a'), 0, 0.42, 0.185);
    c.tag = panel(c, 0.4, 0.16, (x, w, h) => { x.fillStyle = '#666'; x.font = `800 ${h * 0.7}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('25W', w / 2, h / 2); }, { power: 0.6 });
    c.tag.position.set(0, 0.22, 0.185);
    return c;
  };
  const buds = (g) => {
    const e = new kit.THREE.Group(); g.add(e);
    const m = clay('#1b1d22', { roughness: 0.4 });
    sphere(e, 0.13, m, -0.32, 0.13, 0); sphere(e, 0.13, m, 0.32, 0.13, 0);
    cyl(e, 0.035, 0.035, 0.22, m, -0.32, 0.13, 0.17).rotation.x = Math.PI / 2;
    cyl(e, 0.035, 0.035, 0.22, m, 0.32, 0.13, 0.17).rotation.x = Math.PI / 2;
    O.cable(e, [[-0.32, 0.05, 0.25], [-0.15, 0.02, 0.55], [0, 0.02, 0.7]], { r: 0.018, color: '#1b1d22' });
    O.cable(e, [[0.32, 0.05, 0.25], [0.15, 0.02, 0.55], [0, 0.02, 0.7]], { r: 0.018, color: '#1b1d22' });
    O.cable(e, [[0, 0.02, 0.7], [0, 0.02, 1.0]], { r: 0.02, color: '#1b1d22' });
    e.plug = new kit.THREE.Group(); e.add(e.plug); e.plug.position.set(0, 0.04, 1.05);
    rbox(e.plug, 0.12, 0.06, 0.18, 0.02, m, 0, 0, 0); rbox(e.plug, 0.08, 0.025, 0.1, 0.012, metal('#cfd3d8'), 0, 0, 0.12);
    return e;
  };
  const coil = (g, col = '#2b2f36') => {
    const c = new kit.THREE.Group(); g.add(c);
    for (let i = 0; i < 4; i++) { const t = torus(c, 0.26 - i * 0.012, 0.025, clay(i % 2 ? col : '#3a404a', { roughness: 0.8 }), 0, 0.03 + i * 0.045, 0); t.rotation.x = Math.PI / 2; }
    return c;
  };
  const base = (g, opts = {}) => {
    if (kit.bloom) kit.bloom.strength = 0.45;
    const r = room(g, 'night', { keyPower: 70, fillPower: 1.3, wallZ: -3.2, wallColor: '#0c3a2a', floorColor: '#08261c' });
    const s = spill(g, 5, 4, '#2a7a55', 0.5); s.position.set(0, 2.2, r.wall.position.z + 0.05);
    const table = O.table(g, { w: 3.2, d: 1.8, color: '#3a2a1c' });
    const dust = motes(g, { box: [4, 3, 2], n: 22 });
    return { table, dust };
  };
  const C = (t, d, a, b, ty = 1.35, y = 2.3) => { const dr = drift(t, 0.012); cam(dr.x, y + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, ty, 0, 32); };
  const phoneScr = (fill, q) => (x, w, h) => {
    x.fillStyle = '#0d1014'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#ddd'; x.lineWidth = w * 0.03; x.strokeRect(w * 0.3, h * 0.3, w * 0.4, h * 0.4);
    x.fillStyle = '#ddd'; x.fillRect(w * 0.42, h * 0.27, w * 0.16, h * 0.03);
    x.fillStyle = fill > 0.8 ? '#2ecc71' : AC; const fh = h * 0.38 * fill; x.fillRect(w * 0.33, h * 0.69 - fh, w * 0.34, fh);
    x.fillStyle = '#fff'; x.font = `800 ${w * 0.13}px Inter`; x.textAlign = 'center'; x.fillText(q ? '25W ?' : Math.round(fill * 100) + '%', w / 2, h * 0.84);
  };
  return {
    b1: { build(g) { const R = base(g); R.c = charger(g); R.e = buds(g); R.k = coil(g); return R; },
      update(R, t, k, d) { R.dust.set(t);
        const drop = (o, x, t0) => { const s = prog(t, t0, t0 + 0.45, ease.drop); o.position.set(x, TOP + (1 - s) * 2.5, 0); };
        drop(R.c, -0.62, 0.0); drop(R.e, 0.08, 0.25); drop(R.k, 0.66, 0.5); R.c.scale.setScalar(0.7); R.e.scale.setScalar(0.6); R.k.scale.setScalar(0.75);
        C(t, d, 7.4, 6.6, 1.25, 2.1); } },
    b2: { build(g) { const R = base(g); R.c = charger(g); R.c.position.set(-0.42, TOP, 0.2); R.c.scale.setScalar(1.0);
        R.p = O.phone(g, { paint: phoneScr(0.2) }); R.p.position.set(0.45, TOP + 0.78, 0.1); R.p.rotation.y = -0.15; R.p.scale.setScalar(0.85);
        R.glow = sign(g, '25W', { w: 0.8, h: 0.36, color: AC, weight: 900 }); R.glow.position.set(-0.42, TOP + 1.05, 0.4); return R; },
      update(R, t, k, d) { R.dust.set(t); const f = prog(t, kit.at('Super') - 0.4, d, ease.out); R.p.screen.paint(phoneScr(0.2 + 0.7 * f));
        R.glow.scale.setScalar(Math.max(0.001, prog(t, kit.at('25W') - 0.1, kit.at('25W') + 0.3, ease.back)));
        C(t, d, 6.4, 5.9, 1.55, 2.1); } },
    b3: { build(g) { const R = base(g); R.p = O.phone(g, { paint: phoneScr(0.3, true) }); R.p.position.set(-0.5, TOP + 0.85, 0.1); R.p.scale.setScalar(0.8);
        R.card = panel(g, 0.95, 0.75, (x, w, h) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.08); x.fill();
          x.font = `800 ${h * 0.115}px Inter`; x.textAlign = 'left'; x.textBaseline = 'middle';
          [['25W support?', 0.25], ['Cable in box?', 0.52], ['Check listing', 0.79]].forEach(([s, y], i) => { x.fillStyle = i < 2 ? AC : GREEN; x.beginPath(); x.arc(w * 0.1, h * y, h * 0.06, 0, 7); x.fill(); x.fillStyle = '#1a1a1a'; x.fillText(s, w * 0.2, h * y); }); }, { power: 0.9 });
        return R; },
      update(R, t, k, d) { R.dust.set(t); R.card.position.set(0.42, TOP + 1.05, 0.35); R.card.rotation.y = -0.12;
        R.card.scale.setScalar(Math.max(0.001, prog(t, kit.at('Box') - 0.3, kit.at('Box') + 0.2, ease.back)));
        R.p.rotation.z = Math.sin(t * 3) * 0.03 * (1 - k); C(t, d, 6.4, 6.0, 1.65, 2.1); } },
    b4: { build(g) { const R = base(g); R.e = buds(g); R.e.position.set(0, TOP, -0.3); R.e.scale.setScalar(1.05);
        R.jack = panel(g, 0.5, 0.5, (x, w, h) => { x.strokeStyle = '#aaa'; x.lineWidth = w * 0.06; x.beginPath(); x.arc(w / 2, h / 2, w * 0.22, 0, 7); x.stroke(); x.strokeStyle = '#ff3b30'; x.lineWidth = w * 0.09; x.beginPath(); x.moveTo(w * 0.15, h * 0.15); x.lineTo(w * 0.85, h * 0.85); x.stroke(); x.fillStyle = '#ccc'; x.font = `700 ${h * 0.13}px Inter`; x.textAlign = 'center'; x.fillText('3.5mm', w / 2, h * 0.97); }, { power: 0.9 });
        R.tc = sign(g, 'TYPE-C', { w: 1.1, h: 0.4, color: AC, weight: 900 }); return R; },
      update(R, t, k, d) { R.dust.set(t); const s = prog(t, kit.at('Type-C') - 0.2, kit.at('Type-C') + 0.3, ease.back);
        R.tc.position.set(0, TOP + 1.55, 0.3); R.tc.scale.setScalar(Math.max(0.001, s));
        R.jack.position.set(0, TOP + 0.95, 0.3); R.jack.scale.setScalar(Math.max(0.001, prog(t, kit.at('Jack') - 0.2, kit.at('Jack') + 0.2, ease.back)));
        R.e.rotation.y = Math.sin(t * 0.7) * 0.15; C(t, d, 6.2, 5.6, 1.6, 2.2); } },
    b5: { build(g) { const R = base(g); const y = TOP + 0.03;
        R.cab = O.cable(g, [[-0.8, y, 0.4], [-0.45, y, -0.1], [0, y, 0.3], [0.4, y, -0.05], [0.8, y, 0.35]], { r: 0.04, color: '#565d6b' });
        R.tag = sign(g, '1.5 m', { w: 0.9, h: 0.38, color: '#fff', bg: GREEN, weight: 800 });
        R.ends = panel(g, 1.2, 0.52, (x, w, h) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.12); x.fill();
          x.fillStyle = '#333'; x.beginPath(); x.roundRect(w * 0.12, h * 0.3, w * 0.2, h * 0.3, h * 0.03); x.fill(); x.beginPath(); x.roundRect(w * 0.64, h * 0.34, w * 0.18, h * 0.2, h * 0.1); x.fill();
          x.font = `800 ${h * 0.17}px Inter`; x.textAlign = 'center'; x.fillText('USB-A', w * 0.22, h * 0.86); x.fillText('Type-C', w * 0.73, h * 0.86); x.fillStyle = AC; x.fillText('?', w * 0.48, h * 0.5); }, { power: 0.9 });
        return R; },
      update(R, t, k, d) { R.dust.set(t); R.cab.show(prog(t, 0, kit.at('cable') + 0.3, ease.out));
        R.tag.position.set(0, TOP + 0.5, 0.5); R.tag.scale.x = 1; R.tag.scale.setScalar(Math.max(0.001, prog(t, kit.at('metre') - 0.2, kit.at('metre') + 0.2, ease.back)));
        R.ends.position.set(0, TOP + 1.25, 0.3); R.ends.scale.setScalar(Math.max(0.001, prog(t, kit.at('port') - 0.3, kit.at('port') + 0.2, ease.back)));
        C(t, d, 6.2, 5.6, 1.6, 2.4); } },
    b6: { build(g) { const R = base(g); R.c = charger(g); R.c.position.set(-0.62, TOP, 0); R.c.scale.setScalar(0.7); R.e = buds(g); R.e.position.set(0.08, TOP, -0.2); R.e.scale.setScalar(0.6); R.k = coil(g); R.k.position.set(0.66, TOP, 0); R.k.scale.setScalar(0.75);
        R.s = sign(g, 'LINKS IN BIO', { w: 1.7, h: 0.42, color: GREEN, bg: AC, weight: 900 });
        R.ad = sign(g, '#ad · Amazon affiliate', { w: 1.4, h: 0.2, color: '#e8e8e8', weight: 600 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.s.position.set(0, TOP + 1.2, 0.3); R.s.scale.setScalar(Math.max(0.001, prog(t, 0.1, 0.5, ease.back)));
        R.ad.position.set(0, TOP + 0.9, 0.3); C(t, d, 7.0, 6.6, 1.45, 2.1); } },
  };
};
