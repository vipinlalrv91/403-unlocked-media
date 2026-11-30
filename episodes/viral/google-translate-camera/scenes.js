export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = '#4DD0E1';
  const board = (x, w, h, mal) => { x.fillStyle = '#1f6e43'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.08); x.fill(); x.strokeStyle = '#f5f5f5'; x.lineWidth = h * 0.04; x.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (mal) { x.font = `800 ${h * 0.22}px Noto Sans Malayalam`; x.fillText('ബസ് സ്റ്റാൻഡ്', w / 2, h * 0.38); x.font = `700 ${h * 0.15}px Noto Sans Malayalam`; x.fillText('ഇടത്തോട്ട് →', w / 2, h * 0.68); }
    else { x.font = `800 ${h * 0.24}px Inter`; x.fillText('BUS STAND', w / 2, h * 0.38); x.font = `700 ${h * 0.16}px Inter`; x.fillText('TURN LEFT →', w / 2, h * 0.68); } };
  const base = (g, look = 'night') => {
    if (kit.bloom) kit.bloom.strength = 0.5;
    const r = room(g, look, { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#0b1820', floorColor: '#0a1014' });
    const s = spill(g, 5, 4, '#1b5d6a', 0.45); s.position.set(0, 2, r.wall.position.z + 0.05);
    const bd = panel(g, 2.0, 1.0, (x, w, h) => board(x, w, h, false), { power: 0.95 }); bd.position.set(0, 3.75, -1.2); bd.scale.setScalar(0.75);
    const ph = new kit.THREE.Group(); g.add(ph); ph.position.set(0, 1.75, 0.6); ph.scale.setScalar(0.85);
    rbox(ph, 1.2, 2.3, 0.1, 0.15, clay('#14161c'), 0, 0, -0.04);
    const scr = panel(ph, 1.08, 2.16, (x, w, h) => { x.fillStyle = '#0b0d12'; x.fillRect(0, 0, w, h); }, { power: 1.15 }); scr.position.z = 0.03;
    const dust = motes(g, { box: [4, 3, 2], n: 20 });
    return { bd, ph, scr, dust };
  };
  const screen = (R, t, mal, morph = 1) => R.scr.paint((x, w, h) => { x.fillStyle = '#0b0d12'; x.fillRect(0, 0, w, h);
    x.save(); x.translate(w * 0.05, h * 0.3); board(x, w * 0.9, w * 0.45, mal && morph > 0.5); x.restore();
    x.strokeStyle = AC; x.lineWidth = w * 0.015; const c = w * 0.1;
    [[0.05, 0.25], [0.95, 0.25], [0.05, 0.62], [0.95, 0.62]].forEach(([a, b], i) => { const X = w * a, Y = h * b, sx = i % 2 ? -1 : 1, sy = i < 2 ? 1 : -1; x.beginPath(); x.moveTo(X, Y + sy * c); x.lineTo(X, Y); x.lineTo(X + sx * c, Y); x.stroke(); });
    if (mal && morph < 1) { x.fillStyle = `rgba(77,208,225,${0.6 * (1 - Math.abs(morph - 0.5) * 2)})`; x.fillRect(0, h * (0.3 + morph * 0.2), w, h * 0.02); }
    x.fillStyle = AC; x.font = `700 ${w * 0.06}px Inter`; x.textAlign = 'center'; x.fillText(mal ? 'English → മലയാളം' : 'Translate · Camera', w / 2, h * 0.88); });
  const C = (t, k, d, a = 7.6, b = 7.0, ty = 2.25) => { const dr = drift(t, 0.01); cam(dr.x, ty + 0.05 + dr.y, lerp(a, b, k), 0, ty, 0, 32); };
  return {
    b1: { build: (g) => { const R = base(g); R.ph.visible = false; return R; }, update(R, t, k, d) { R.dust.set(t);
      const sw = prog(t, 0, 0.4, ease.back); R.bd.position.y = lerp(4.6, 2.9, sw); R.bd.scale.setScalar(1); R.bd.rotation.z = Math.sin(t * 5) * 0.1 * (1 - prog(t, 0.4, 1.6));
      const dr = drift(t, 0.01); cam(dr.x, 2.6 + dr.y, lerp(6.4, 5.4, prog(t, 0, d, ease.out)), 0, 2.7, 0, 32); } },
    b2: { build: (g) => base(g), update(R, t, k, d) { R.dust.set(t); const up = prog(t, 0, 0.6, ease.out); R.ph.position.y = lerp(0.6, 1.75, up); screen(R, t, false); C(t, k, d); } },
    b3: { build: (g) => base(g), update(R, t, k, d) { R.dust.set(t); const m = prog(t, kit.at('മലയാളം') - 0.6, kit.at('മലയാളം') + 0.2); screen(R, t, true, m); R.ph.rotation.y = Math.sin(t * 0.8) * 0.08; C(t, k, d, 6.8, 6.2, 2.0); } },
    b4: { build(g) { const R = base(g); R.menu = panel(g, 0.8, 1.1, (x, w, h) => { x.fillStyle = '#fff7e6'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a3d1e'; x.font = `800 ${h * 0.1}px Inter`; x.textAlign = 'center'; x.fillText('MENU', w / 2, h * 0.15); x.font = `600 ${h * 0.065}px Inter`; ['Masala Dosa', 'Fried Rice', 'Lime Juice', 'Ice Cream'].forEach((s, i) => x.fillText(s, w / 2, h * (0.32 + i * 0.16))); }, { power: 0.85 });
        R.med = panel(g, 0.9, 0.5, (x, w, h) => { x.fillStyle = '#e8f4ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#c0392b'; x.fillRect(0, 0, w, h * 0.25); x.fillStyle = '#123'; x.font = `700 ${h * 0.16}px Inter`; x.textAlign = 'center'; x.fillText('Take after food', w / 2, h * 0.6); x.fillText('1 tablet daily', w / 2, h * 0.82); }, { power: 0.85 }); return R; },
      update(R, t, k, d) { R.dust.set(t); screen(R, t, true, 1); R.ph.position.x = 0.55; R.bd.visible = false;
        const a = prog(t, 0.1, 0.7, ease.back), b = prog(t, kit.at('label') - 0.3, kit.at('label') + 0.3, ease.back);
        R.menu.position.set(-0.7, 2.75, 0.5); R.menu.scale.setScalar(Math.max(0.001, a)); R.menu.rotation.z = 0.08;
        R.med.position.set(-0.7, 1.75, 0.9); R.med.scale.setScalar(Math.max(0.001, b)); R.med.rotation.z = -0.06; C(t, k, d, 7.2, 6.7, 2.05); } },
    b5: { build(g) { const R = base(g); R.warn = panel(g, 0.7, 0.7, (x, w, h) => { x.fillStyle = '#ffb703'; x.beginPath(); x.moveTo(w / 2, h * 0.05); x.lineTo(w * 0.95, h * 0.9); x.lineTo(w * 0.05, h * 0.9); x.closePath(); x.fill(); x.fillStyle = '#1b1b1b'; x.font = `900 ${h * 0.5}px Inter`; x.textAlign = 'center'; x.fillText('!', w / 2, h * 0.8); }, { power: 0.9 }); return R; },
      update(R, t, k, d) { R.dust.set(t); screen(R, t, true, 1); const w = prog(t, kit.at('തെറ്റാം') - 0.2, kit.at('തെറ്റാം') + 0.3, ease.back); R.warn.position.set(0.75, 3.0, 0.8); R.warn.scale.setScalar(Math.max(0.001, w)); R.warn.rotation.z = Math.sin(t * 4) * 0.08; C(t, k, d); } },
    b6: { build(g) { const R = base(g); R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 }); return R; },
      update(R, t, k, d) { R.dust.set(t); screen(R, t, true, 1); R.ck.position.set(0.65, 2.95, 0.8); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, k, d, 7.0, 7.8); } },
  };
};
