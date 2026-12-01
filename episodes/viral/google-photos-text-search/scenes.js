export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes, rng } = kit;
  const AC = '#FFB703';
  const R0 = rng(3); const COLS = Array.from({ length: 60 }, () => ['#5c7cfa', '#20c997', '#f783ac', '#ffa94d', '#748ffc', '#63e6be', '#e599f7', '#ffd43b'][Math.floor(R0() * 8)]);
  const bill = (x, X, Y, W, H) => { x.fillStyle = '#fffdf5'; x.fillRect(X, Y, W, H); x.fillStyle = '#222'; x.font = `800 ${W * 0.16}px Inter`; x.textAlign = 'center'; x.fillText('INVOICE', X + W / 2, Y + H * 0.2);
    x.fillStyle = '#bbb'; for (let i = 0; i < 4; i++) x.fillRect(X + W * 0.12, Y + H * (0.36 + i * 0.13), W * (0.76 - (i % 2) * 0.2), H * 0.04); };
  const screen = (x, w, h, t, mode, k = 0) => {
    x.fillStyle = '#0d0f16'; x.fillRect(0, 0, w, h); x.textBaseline = 'middle';
    const top = h * 0.16, cs = w / 4;
    if (mode !== 'grid') { x.fillStyle = '#1e2230'; x.beginPath(); x.roundRect(w * 0.06, h * 0.04, w * 0.88, h * 0.07, h * 0.035); x.fill();
      const q = mode === 'found' ? 'invoice' : 'invoice'.slice(0, Math.floor(k * 7.99)); x.fillStyle = q ? '#fff' : '#889'; x.font = `700 ${w * 0.065}px Inter`; x.textAlign = 'left';
      x.fillText(q || 'Search your photos', w * 0.13, h * 0.075); if (mode === 'type' && Math.floor(t * 3) % 2) { const tw = x.measureText(q).width; x.fillRect(w * 0.13 + tw + 2, h * 0.055, 3, h * 0.04); } }
    if (mode === 'grid' || mode === 'type') { const off = mode === 'grid' ? (t * h * 0.9) % (cs * 2) : 0;
      for (let i = 0; i < 40; i++) { const c = i % 4, r = Math.floor(i / 4); const y = top + r * cs - off; if (y > h || y < -cs) continue;
        x.fillStyle = COLS[i]; x.fillRect(c * cs + 2, y + 2, cs - 4, cs - 4); if (i === 9) bill(x, c * cs + 6, y + 6, cs - 12, cs - 12); } return; }
    if (mode === 'found') { const f = k; x.fillStyle = '#fff'; x.font = `800 ${w * 0.06}px Inter`; x.textAlign = 'left'; x.fillText('1 result', w * 0.08, h * 0.15);
      bill(x, w * 0.12, h * 0.22, w * 0.76, w * 0.95); x.strokeStyle = AC; x.lineWidth = w * 0.02; x.strokeRect(w * 0.12, h * 0.22, w * 0.76, w * 0.95);
      x.fillStyle = 'rgba(255,183,3,0.25)'; x.fillRect(w * 0.12, h * 0.22 + w * 0.95 * f, w * 0.76, w * 0.03);
      x.strokeStyle = AC; x.lineWidth = w * 0.012; x.strokeRect(w * 0.2, h * 0.22 + w * 0.06, w * 0.6, w * 0.2); }
  };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.35;
    const r = room(g, 'night', { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#141008', floorColor: '#0e0b07' });
    const s = spill(g, 5, 4, '#6a4a10', 0.45); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = new kit.THREE.Group(); g.add(ph); ph.position.set(0, 2.3, 0);
    rbox(ph, 1.2, 2.3, 0.1, 0.15, clay('#16131a'), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => screen(x, w, h, 0, 'grid'), { power: 1.05 }); ph.scr.position.z = 0.03;
    const dust = motes(g, { box: [4, 3, 2], n: 20 }); return { ph, dust };
  };
  const card = (g, kind) => panel(g, 0.8, 0.6, (x, w, h) => {
    x.fillStyle = kind === 'board' ? '#1f7a4d' : '#fffdf5'; x.beginPath(); x.roundRect(0, 0, w, h, h * 0.08); x.fill();
    x.fillStyle = kind === 'board' ? '#fff' : '#222'; x.font = `800 ${h * 0.2}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText({ shot: 'SCREENSHOT', bill: 'BILL', notice: 'NOTICE', board: 'BUS STOP' }[kind], w / 2, h * 0.3);
    x.fillStyle = kind === 'board' ? 'rgba(255,255,255,.6)' : '#bbb'; for (let i = 0; i < 2; i++) x.fillRect(w * 0.15, h * (0.55 + i * 0.16), w * (0.7 - i * 0.2), h * 0.06); }, { power: 0.9 });
  const C = (t, d, a = 7.4, b = 6.9) => { const dr = drift(t, 0.01); cam(dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), 0, 2.3, 0, 32); };
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'grid')); R.ph.rotation.y = Math.sin(t * 1.4) * 0.1; const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.3, 2.3, s); C(t, d, 8.0, 7.0); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); const q = prog(t, kit.at('വാക്ക്') - 0.4, kit.at('വാക്ക്') + 0.9); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'type', q)); C(t, d, 6.8, 6.2); } },
    b3: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.12; return R; }, update(R, t, k, d) { R.dust.set(t); const f = (t * 0.6) % 1; R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'found', f)); R.ph.rotation.y = Math.sin(t * 0.7) * 0.06; C(t, d, 6.6, 6.0); } },
    b4: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.12; R.cards = ['shot', 'bill', 'notice', 'board'].map(kd => card(g, kd)); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'found', 0.5)); R.ph.scale.setScalar(0.85);
        const P = [[-0.72, 3.4], [0.72, 3.4], [-0.72, 1.25], [0.72, 1.25]];
        R.cards.forEach((c, i) => { const s = prog(t, 0.15 + i * 0.35, 0.55 + i * 0.35, ease.back); c.position.set(P[i][0] * s, lerp(2.3, P[i][1], s), 0.6); c.scale.setScalar(Math.max(0.001, s * 0.72)); c.rotation.z = (i % 2 ? -1 : 1) * 0.08 * s; });
        C(t, d, 8.2, 7.8); } },
    b5: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.12; R.q = panel(g, 0.6, 0.6, (x, w, h) => { x.fillStyle = AC; x.beginPath(); x.arc(w / 2, h / 2, w * 0.45, 0, 7); x.fill(); x.fillStyle = '#1a1200'; x.font = `900 ${h * 0.6}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h * 0.54); }, { power: 1 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => { x.filter = 'blur(6px)'; screen(x, w, h, t, 'found', 0.5); x.filter = 'none'; }); R.q.position.set(0.55, 3.3, 0.5); R.q.scale.setScalar(Math.max(0.001, prog(t, kit.at('കിട്ടണമെന്നില്ല') - 0.3, kit.at('കിട്ടണമെന്നില്ല') + 0.2, ease.back))); C(t, d, 7.2, 6.8); } },
    b6: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.12; R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'found', 0.5)); R.ck.position.set(0.6, 3.3, 0.4); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 7.0, 7.8); } },
  };
};
