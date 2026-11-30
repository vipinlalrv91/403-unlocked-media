export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes } = kit;
  const AC = '#FFB703';
  const ICONS = [['#ff6b6b', 'Photos'], ['#25d366', 'Chats'], ['#4dabf7', 'Bank'], ['#b57cff', 'Mail'], ['#fcc419', 'Notes'], ['#22b8cf', 'Files']];
  const home = (x, w, h, t, mode) => {
    x.fillStyle = mode === 'guest' ? '#10202a' : '#0d0f16'; x.fillRect(0, 0, w, h);
    if (mode === 'guest') { x.fillStyle = AC; x.beginPath(); x.arc(w / 2, h * 0.35, w * 0.16, 0, 7); x.fill(); x.fillStyle = '#10202a'; x.beginPath(); x.arc(w / 2, h * 0.31, w * 0.06, 0, 7); x.fill(); x.beginPath(); x.arc(w / 2, h * 0.43, w * 0.1, Math.PI, 0); x.fill();
      x.fillStyle = '#fff'; x.font = `800 ${w * 0.09}px Inter`; x.textAlign = 'center'; x.fillText('GUEST', w / 2, h * 0.58); x.font = `600 ${w * 0.05}px Inter`; x.fillStyle = '#9fb3bf'; x.fillText('Your data is hidden', w / 2, h * 0.64); return; }
    ICONS.forEach(([c, n], i) => { const cx = w * (0.22 + (i % 3) * 0.28), cy = h * (0.18 + Math.floor(i / 3) * 0.2); x.fillStyle = c;
      if (mode === 'alert' && i < 3) { x.shadowColor = '#ff3b30'; x.shadowBlur = w * 0.08 * (0.5 + 0.5 * Math.sin(t * 8)); }
      x.beginPath(); x.roundRect(cx - w * 0.1, cy - w * 0.1, w * 0.2, w * 0.2, w * 0.05); x.fill(); x.shadowBlur = 0;
      x.fillStyle = '#ddd'; x.font = `600 ${w * 0.045}px Inter`; x.textAlign = 'center'; x.fillText(n, cx, cy + w * 0.16); });
  };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.5;
    const r = room(g, 'night', { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#141008', floorColor: '#0e0b07' });
    const s = spill(g, 5, 4, '#6a4a10', 0.45); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = new kit.THREE.Group(); g.add(ph); ph.position.set(0, 2.3, 0); ph.scale.setScalar(1.0);
    rbox(ph, 1.2, 2.3, 0.1, 0.15, clay('#16131a'), 0, 0, -0.04);
    const scr = panel(ph, 1.08, 2.16, (x, w, h) => home(x, w, h, 0, 'home'), { power: 1.15 }); scr.position.z = 0.03;
    const dust = motes(g, { box: [4, 3, 2], n: 20 });
    return { ph, scr, dust };
  };
  const C = (t, k, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, k), 0, 2.3, 0, 32); };
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => home(x, w, h, t, 'home')); const s = prog(t, 0, 0.45, ease.out); R.ph.position.x = lerp(-2.2, 0, s); R.ph.rotation.z = (1 - s) * 0.6; const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(8.6, 7.4, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => home(x, w, h, t, 'alert')); R.ph.rotation.y = Math.sin(t * 0.8) * 0.08; C(t, k, d, 7.0, 6.3); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); const f = prog(t, kit.at('Guest') - 0.3, kit.at('Guest') + 0.3, ease.inOut); R.ph.rotation.y = Math.sin(f * Math.PI) * 1.4; R.scr.paint((x, w, h) => home(x, w, h, t, f > 0.5 ? 'guest' : 'home')); C(t, k, d); } },
    b4: { build(g) { const R = base(g); R.pan = panel(g, 1.0, 0.75, (x, w, h) => { x.fillStyle = 'rgba(28,30,40,0.96)'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.12); x.fill(); x.fillStyle = AC; x.beginPath(); x.arc(w * 0.5, h * 0.3, h * 0.14, 0, 7); x.fill(); x.fillStyle = '#1c1e28'; x.beginPath(); x.arc(w * 0.5, h * 0.26, h * 0.05, 0, 7); x.fill(); x.fillStyle = AC; x.beginPath(); x.roundRect(w * 0.2, h * 0.58, w * 0.6, h * 0.22, h * 0.11); x.fill(); x.fillStyle = '#1c1e28'; x.font = `800 ${h * 0.12}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('+ Add guest', w / 2, h * 0.69); }, { power: 0.9 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => home(x, w, h, t, 'home')); const s = prog(t, 0.1, 0.6, ease.out); R.pan.position.set(0, lerp(3.9, 2.85, s), 0.4); R.pan.scale.setScalar(Math.max(0.001, prog(t, kit.at('User') - 0.3, kit.at('User') + 0.2, ease.back) * 0.7 + 0.3 * s)); C(t, k, d); } },
    b5: { build: base, update(R, t, k, d) { R.dust.set(t); const f = prog(t, kit.at('മായും') - 0.6, kit.at('മായും') + 0.1); R.scr.paint((x, w, h) => { home(x, w, h, t, f < 0.5 ? 'guest' : 'home'); if (f > 0 && f < 1) { x.fillStyle = `rgba(255,183,3,${0.7 * (1 - Math.abs(f - 0.5) * 2)})`; x.fillRect(0, 0, w, h); } }); C(t, k, d); } },
    b6: { build(g) { const R = base(g); R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.scr.paint((x, w, h) => home(x, w, h, t, 'home')); R.ck.position.set(0.6, 3.25, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, k, d, 7.0, 7.8); } },
  };
};
