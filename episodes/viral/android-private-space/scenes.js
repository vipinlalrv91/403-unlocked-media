export default (kit) => {
  const { O, room, cam, drift, prog, ease, lerp, clay, metal, glow, box, rbox, sphere, cyl, torus, panel, spill, motes } = kit;
  const PU = '#B57CFF';
  const COLS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#b57cff', '#ff922b', '#22b8cf', '#f06595', '#94d82d'];
  const grid = (x, w, h, t, opts = {}) => {
    x.fillStyle = '#0d0f1a'; x.fillRect(0, 0, w, h);
    const n = 9, cw = w / 3, chh = h * 0.2;
    for (let i = 0; i < n; i++) {
      const c = i % 3, r = Math.floor(i / 3); const secret = [1, 4, 8].includes(i);
      if (secret && opts.hidden) continue;
      let a = 1; if (secret && opts.fly) a = 1 - opts.fly;
      x.globalAlpha = a; x.fillStyle = COLS[i];
      const cx = c * cw + cw * 0.18, cy = h * 0.12 + r * chh * 1.25;
      x.beginPath(); x.roundRect(cx, cy, cw * 0.64, chh * 0.85, cw * 0.15); x.fill();
      if (secret && opts.glow) { x.strokeStyle = PU; x.lineWidth = w * 0.015 * (0.6 + 0.4 * Math.sin(t * 8)); x.stroke(); }
      x.globalAlpha = 1;
    }
    if (opts.vault) {
      const v = opts.vault, cx = w / 2, cy = h * 0.82, R = w * 0.16 * v;
      x.fillStyle = '#1b1430'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
      x.strokeStyle = PU; x.lineWidth = w * 0.02; x.stroke();
      x.save(); x.translate(cx, cy); x.rotate(opts.spin || 0);
      for (let k = 0; k < 4; k++) { x.rotate(Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.lineTo(R * 0.7, 0); x.stroke(); }
      x.restore();
      if (opts.locked) { x.fillStyle = PU; x.beginPath(); x.arc(cx, cy, R * 0.28, 0, 7); x.fill(); }
    }
  };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.55;
    const r = room(g, 'night', { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#0d0a18', floorColor: '#0a0812' });
    const s = spill(g, 5, 4, '#4b2a7a', 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = new kit.THREE.Group(); g.add(ph); ph.position.set(0, 2.4, 0); ph.scale.setScalar(0.8);
    rbox(ph, 1.25, 2.45, 0.12, 0.16, clay('#15131d'), 0, 0, -0.04);
    const scr = panel(ph, 1.12, 2.3, (x, w, h) => grid(x, w, h, 0), { power: 1.15 }); scr.position.z = 0.03;
    const dust = motes(g, { box: [4, 3, 2], n: 22 });
    return { ph, scr, dust };
  };
  const C = (t, k, d, far = 7.8, near = 7.3) => { const dr = drift(t, 0.01); cam(dr.x, 2.05 + dr.y, lerp(far, near, k), 0, 2.0, 0, 32); };
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => grid(x, w, h, t, { glow: t > 0.4 }));
      const p = prog(t, 0, 0.35, ease.back); R.ph.position.y = lerp(4.8, 2.4, p); R.ph.rotation.z = (1 - p) * 0.5 + Math.sin(t * 40) * 0.01 * Math.max(0, 1 - t * 2);
      const dr = drift(t, 0.01); cam(dr.x, 2.05 + dr.y, lerp(8.8, 7.6, prog(t, 0, d, ease.out)), 0, 2.0, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const v = prog(t, kit.at('രഹസ്യ') - 0.2, kit.at('രഹസ്യ') + 0.4, ease.back); R.scr.paint((x, w, h) => grid(x, w, h, t, { glow: true, vault: Math.max(0.001, v), spin: t * 0.8 })); R.ph.rotation.y = Math.sin(t * 0.7) * 0.12; C(t, k, d); } },
    b3: {
      build(g) { const R = base(g); R.bars = ['Settings', 'Security & privacy', 'Private space'].map((s, i) => { const p = panel(g, 1.6, 0.28, (x, w, h) => { x.fillStyle = i === 2 ? 'rgba(181,124,255,0.95)' : 'rgba(30,26,48,0.95)'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.4); x.fill(); x.fillStyle = '#fff'; x.font = `700 ${h * 0.48}px Inter`; x.textBaseline = 'middle'; x.fillText(s, w * 0.07, h / 2); x.fillText('›', w * 0.9, h / 2); }, { power: 0.75 }); return p; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => grid(x, w, h, t, {})); R.ph.position.x = -0.55; R.ph.scale.setScalar(0.7);
        R.bars.forEach((p, i) => { const a = prog(t, 0.2 + i * (d * 0.22), 0.5 + i * (d * 0.22), ease.back); p.scale.setScalar(Math.max(0.001, a)); p.position.set(0.5, 2.85 - i * 0.4, 0.35); p.scale.multiplyScalar(0.8); });
        C(t, k, d); } },
    b4: { build: base, update(R, t, k, d) { R.dust.set(t); const fly = prog(t, 0.3, 1.3, ease.inOut), lk = t > kit.at('lock'), hid = t > kit.at('lock') + 0.6;
      R.scr.paint((x, w, h) => grid(x, w, h, t, { fly, hidden: hid, vault: 1, locked: lk, spin: lk ? 0 : t * 2 })); C(t, k, d, 7.4, 6.8); } },
    b5: {
      build(g) { const R = base(g); R.badge = panel(g, 0.7, 0.7, (x, w, h) => { x.fillStyle = PU; x.beginPath(); x.arc(w / 2, h / 2, w * 0.46, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = `900 ${h * 0.42}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('15', w / 2, h * 0.47); x.font = `700 ${h * 0.1}px Inter`; x.fillText('ANDROID', w / 2, h * 0.75); }, { power: 0.8 }); R.badge.position.set(0.55, 3.2, 0.4); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => grid(x, w, h, t, { hidden: true, vault: 1, locked: true })); R.badge.scale.setScalar(Math.max(0.001, prog(t, kit.at('15') - 0.2, kit.at('15') + 0.3, ease.back))); R.badge.rotation.z = Math.sin(t * 2) * 0.08; C(t, k, d); } },
    b6: {
      build(g) { const R = base(g); R.ring = torus(g, 1.15, 0.02, glow(PU, 0.9), 0, 2.4, 0.1); R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.2 }); R.ck.position.set(0.55, 3.25, 0.4); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => grid(x, w, h, t, { hidden: true, vault: 1, locked: true })); R.ring.scale.setScalar(0.9 + 0.05 * Math.sin(t * 3)); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, k, d, 7.4, 8.2); } },
  };
};
