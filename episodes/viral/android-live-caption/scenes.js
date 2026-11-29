export default (kit) => {
  const { O, room, cam, drift, prog, ease, lerp, clay, metal, glow, box, rbox, sphere, cyl, torus, panel, spill, motes } = kit;
  const C = '#38D6FF';
  const CAPS = ['Welcome back!', "Today's new trick...", 'Watch till the end', 'Captions are ON'];
  const vid = (x, w, h, t, opts = {}) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2b4a'); g.addColorStop(1, '#3a1f3f'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffb35c'; x.beginPath(); x.arc(w * (0.3 + 0.05 * Math.sin(t)), h * 0.32, w * 0.09, 0, 7); x.fill();
    x.fillStyle = '#2a7a5a'; x.beginPath(); x.moveTo(0, h * 0.62); x.lineTo(w * 0.35, h * 0.4); x.lineTo(w * 0.7, h * 0.62); x.fill();
    x.fillStyle = '#21684d'; x.beginPath(); x.moveTo(w * 0.4, h * 0.62); x.lineTo(w * 0.75, h * 0.36); x.lineTo(w, h * 0.62); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.moveTo(w * 0.46, h * 0.42); x.lineTo(w * 0.46, h * 0.54); x.lineTo(w * 0.56, h * 0.48); x.fill();
    if (opts.cap > 0) {
      const n = Math.min(CAPS.length, Math.floor(opts.cap * CAPS.length + 0.999)); const line = CAPS[(Math.floor(t * 0.8)) % CAPS.length];
      x.fillStyle = 'rgba(0,0,0,0.78)'; x.beginPath(); x.roundRect(w * 0.06, h * 0.7, w * 0.88, h * 0.14, h * 0.03); x.fill();
      x.fillStyle = '#ffffff'; x.font = `800 ${h * 0.085}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle';
      const s = line.slice(0, Math.max(1, Math.floor(((t * 1.5) % 1) * line.length * 1.4)));
      x.fillText(s, w / 2, h * 0.77);
    }
    if (opts.mute) { x.strokeStyle = '#ff5a5a'; x.lineWidth = w * 0.02; x.beginPath(); x.arc(w * 0.85, h * 0.12, w * 0.06, 0, 7); x.stroke(); x.beginPath(); x.moveTo(w * 0.81, h * 0.08); x.lineTo(w * 0.89, h * 0.16); x.stroke(); }
    if (opts.call) { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w * 0.15, h * 0.12, w * 0.06, 0, 7); x.fill(); }
  };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.5;
    const r = room(g, 'night', { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#0b1020', floorColor: '#0b0d16' });
    const s = spill(g, 5, 4, '#1b5d7a', 0.45); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = new kit.THREE.Group(); g.add(ph); ph.position.set(0, 1.9, 0); ph.scale.setScalar(1.05);
    rbox(ph, 2.1, 1.1, 0.1, 0.12, clay('#16161c'), 0, 0, -0.03);
    const scr = panel(ph, 1.96, 0.96, (x, w, h) => vid(x, w, h, 0), { power: 1.15 }); scr.position.z = 0.03;
    const vol = rbox(ph, 0.36, 0.05, 0.08, 0.02, metal('#9aa0a8'), 0.5, 0.58, 0);
    const dust = motes(g, { box: [4, 3, 2], n: 22 });
    return { ph, scr, vol, dust };
  };
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => vid(x, w, h, t, { mute: true }));
      const pop = prog(t, 0, 0.45, ease.back); R.ph.scale.setScalar(lerp(0.6, 1.05, pop)); R.ph.rotation.y = lerp(-0.9, -0.12, pop) + Math.sin(t) * 0.03;
      const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(9.5, 7.8, prog(t, 0, d, ease.out)), 0, 1.75, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const c = prog(t, kit.at('subtitle') - 0.3, kit.at('subtitle') + 0.3); R.scr.paint((x, w, h) => vid(x, w, h, t, { mute: true, cap: c }));
      R.ph.rotation.y = -0.1 + Math.sin(t * 0.7) * 0.05; const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(8.0, 7.5, k), 0, 1.75, 0, 32); } },
    b3: {
      build(g) { const R = base(g); R.tiles = [0, 1, 2, 3].map((i) => { const p = panel(g, 0.55, 0.55, (x, w, h) => { x.fillStyle = ['#ff5a5a', '#38D6FF', '#2ecc71', '#ffb35c'][i]; x.beginPath(); x.roundRect(0, 0, w, h, w * 0.22); x.fill(); x.fillStyle = 'rgba(0,0,0,0.75)'; x.beginPath(); x.roundRect(w * 0.1, h * 0.65, w * 0.8, h * 0.2, h * 0.05); x.fill(); x.fillStyle = '#fff'; x.fillRect(w * 0.18, h * 0.73, w * 0.5, h * 0.04); }, { power: 1.0 }); return p; }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => vid(x, w, h, t, { cap: 1, call: t > kit.at('call') }));
        R.tiles.forEach((p, i) => { const a = prog(t, 0.2 + i * 0.25, 0.6 + i * 0.25, ease.back); p.scale.setScalar(Math.max(0.001, a)); p.position.set(-0.95 + i * 0.63, 2.75 + Math.sin(t * 2 + i) * 0.03, 0.3); });
        const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(8.0, 7.5, k), 0, 1.75, 0, 32); } },
    b4: {
      build(g) { const R = base(g); R.pan = panel(g, 0.5, 1.4, (x, w, h) => { x.fillStyle = 'rgba(20,24,36,0.95)'; x.beginPath(); x.roundRect(0, 0, w, h, w * 0.3); x.fill(); x.fillStyle = '#9aa0a8'; x.fillRect(w * 0.42, h * 0.1, w * 0.16, h * 0.55); x.fillStyle = C; x.fillRect(w * 0.42, h * 0.35, w * 0.16, h * 0.3); x.strokeStyle = C; x.lineWidth = w * 0.06; x.beginPath(); x.roundRect(w * 0.22, h * 0.76, w * 0.56, h * 0.14, w * 0.06); x.stroke(); }, { power: 1.2 }); R.pan.position.set(0.55, 2.8, 0.25); R.pan.rotation.z = Math.PI / 2; return R; },
      update(R, t, k, d) { R.dust.set(t); const press = prog(t, 0.2, 0.5); R.vol.position.z = -0.03 * Math.sin(press * Math.PI);
        const slide = prog(t, 0.4, 0.9, ease.out); R.pan.position.y = lerp(3.2, 2.8, slide); R.pan.scale.setScalar(Math.max(0.001, slide));
        const on = t > kit.at('caption'); R.scr.paint((x, w, h) => vid(x, w, h, t, { cap: on ? 1 : 0 }));
        const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(8.0, 7.5, k), 0, 1.75, 0, 32); } },
    b5: {
      build(g) { const R = base(g); R.wifi = [0, 1, 2].map((i) => { const tr = torus(g, 0.12 + i * 0.12, 0.025, glow(C, 1.2), -0.6, 2.75, 0.2); tr.rotation.z = Math.PI * 0.25; tr.material.transparent = true; return tr; });
        R.badge = panel(g, 0.9, 0.32, (x, w, h) => { x.fillStyle = 'rgba(56,214,255,0.15)'; x.strokeStyle = C; x.lineWidth = h * 0.06; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, h * 0.4); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.font = `700 ${h * 0.42}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EN · HI · ...', w / 2, h / 2); }, { power: 1.1 }); R.badge.position.set(0.4, 2.75, 0.3); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => vid(x, w, h, t, { cap: 1 }));
        const fade = prog(t, 0.3, 1.4); R.wifi.forEach((tr, i) => { tr.material.opacity = 1 - fade; tr.position.y = 2.75 + fade * 0.3; });
        R.badge.scale.setScalar(Math.max(0.001, prog(t, kit.at('മാറും') - 0.2, kit.at('മാറും') + 0.3, ease.back)));
        const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(8.0, 7.5, k), 0, 1.75, 0, 32); } },
    b6: {
      build(g) { const R = base(g); R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.2 }); R.ck.position.set(0, 2.8, 0.3); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => vid(x, w, h, t, { cap: 1 })); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back)));
        const dr = drift(t, 0.01); cam(dr.x, 1.85 + dr.y, lerp(8.0, 7.5, k), 0, 1.75, 0, 32); } },
  };
};
