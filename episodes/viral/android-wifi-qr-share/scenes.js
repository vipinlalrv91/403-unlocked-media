export default (kit) => {
  const { room, cam, drift, prog, ease, lerp, clay, rbox, panel, spill, motes, rng } = kit;
  const AC = '#4DABF7';
  const R0 = rng(7); const QR = Array.from({ length: 21 * 21 }, () => R0() > 0.5);
  const qr = (x, w, h, k) => {
    x.fillStyle = '#d9dde3'; x.fillRect(0, 0, w, h); const n = 21, c = w * 0.8 / n, o = w * 0.1;
    x.fillStyle = '#0d0f16';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const f = (i < 7 && j < 7) || (i < 7 && j > 13) || (i > 13 && j < 7);
      if (f) { const a = i % 14, b = j % 14; const ii = i < 7 ? i : i - 14, jj = j < 7 ? j : j - 14;
        const r = Math.max(Math.abs(ii - 3), Math.abs(jj - 3)); if (r === 3 || r <= 1) x.fillRect(o + j * c, o + i * c, c + 0.5, c + 0.5); continue; }
      if (QR[i * n + j] && (i * n + j) / (n * n) < k) x.fillRect(o + j * c, o + i * c, c + 0.5, c + 0.5);
    }
  };
  const screen = (x, w, h, t, mode, k = 1) => {
    x.fillStyle = '#0d0f16'; x.fillRect(0, 0, w, h);
    x.textAlign = 'left'; x.textBaseline = 'middle';
    if (mode === 'ask') { ['password?', 'WiFi password?', 'pass ethra?'].forEach((s, i) => { const a = prog(t, i * 0.25, i * 0.25 + 0.2); if (a <= 0) return;
      x.globalAlpha = a; x.fillStyle = i % 2 ? '#2a2f3a' : AC; x.beginPath(); x.roundRect(w * (i % 2 ? 0.2 : 0.1), h * (0.25 + i * 0.17), w * 0.7, h * 0.11, h * 0.04); x.fill();
      x.fillStyle = '#fff'; x.font = `700 ${w * 0.075}px Inter`; x.fillText(s, w * (i % 2 ? 0.25 : 0.15), h * (0.305 + i * 0.17)); x.globalAlpha = 1; }); return; }
    if (mode === 'list' || mode === 'share') {
      x.fillStyle = '#fff'; x.font = `800 ${w * 0.085}px Inter`; x.fillText('Wi-Fi', w * 0.1, h * 0.12);
      [['Home_WiFi', true], ['Neighbour_5G', false], ['Office', false]].forEach(([s, on], i) => { const y = h * (0.26 + i * 0.13);
        x.fillStyle = on ? 'rgba(77,171,247,.16)' : 'transparent'; x.fillRect(0, y - h * 0.055, w, h * 0.11);
        x.fillStyle = on ? AC : '#9aa'; x.beginPath(); x.arc(w * 0.13, y, w * 0.035, 0, 7); x.fill();
        x.fillStyle = '#eee'; x.font = `700 ${w * 0.065}px Inter`; x.fillText(s, w * 0.22, y);
        if (on) { const g = mode === 'list' ? 0.5 + 0.5 * Math.sin(t * 8) : 1; x.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * g})`; x.lineWidth = w * 0.015; x.beginPath(); x.arc(w * 0.85, y, w * 0.045, 0, 7); x.stroke();
          x.beginPath(); x.arc(w * 0.85, y, w * 0.015, 0, 7); x.stroke(); } });
      if (mode === 'share') { x.fillStyle = AC; x.beginPath(); x.roundRect(w * 0.2, h * 0.6, w * 0.6, h * 0.09, h * 0.045); x.fill(); x.fillStyle = '#05121e'; x.font = `800 ${w * 0.075}px Inter`; x.textAlign = 'center'; x.fillText('Share', w / 2, h * 0.645); }
      return; }
    if (mode === 'qr') { x.fillStyle = '#fff'; x.font = `800 ${w * 0.07}px Inter`; x.textAlign = 'center'; x.fillText('Scan to join', w / 2, h * 0.14);
      x.save(); x.translate(w * 0.12, h * 0.25); qr(x, w * 0.76, w * 0.76, k); x.restore();
      x.fillStyle = '#9ab'; x.font = `600 ${w * 0.055}px Inter`; x.fillText('Home_WiFi', w / 2, h * 0.72); return; }
    if (mode === 'ok') { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h * 0.4, w * 0.22, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.05; x.beginPath(); x.moveTo(w * 0.39, h * 0.4); x.lineTo(w * 0.47, h * 0.45); x.lineTo(w * 0.62, h * 0.34); x.stroke();
      x.fillStyle = '#fff'; x.font = `800 ${w * 0.08}px Inter`; x.textAlign = 'center'; x.fillText('Connected', w / 2, h * 0.64); return; }
    if (mode === 'cam') { x.fillStyle = '#1b2330'; x.fillRect(0, 0, w, h); x.strokeStyle = AC; x.lineWidth = w * 0.02; const s = w * 0.6, ox = w * 0.2, oy = h * 0.3;
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => { x.beginPath(); x.moveTo(ox + a * s, oy + b * s + (b ? -1 : 1) * s * 0.2); x.lineTo(ox + a * s, oy + b * s); x.lineTo(ox + a * s + (a ? -1 : 1) * s * 0.2, oy + b * s); x.stroke(); });
      x.fillStyle = 'rgba(77,171,247,.6)'; x.fillRect(ox, oy + s * (0.5 + 0.45 * Math.sin(t * 5)), s, h * 0.006); }
  };
  const phone = (g, mode) => { const ph = new kit.THREE.Group(); g.add(ph); rbox(ph, 1.2, 2.3, 0.1, 0.15, clay('#16131a'), 0, 0, -0.04);
    ph.scr = panel(ph, 1.08, 2.16, (x, w, h) => screen(x, w, h, 0, mode), { power: 1.15 }); ph.scr.position.z = 0.03; return ph; };
  const base = (g) => {
    if (kit.bloom) kit.bloom.strength = 0.5;
    const r = room(g, 'night', { keyPower: 60, fillPower: 1.0, wallZ: -3.2, wallColor: '#0b1420', floorColor: '#070b12' });
    const s = spill(g, 5, 4, '#16406a', 0.5); s.position.set(0, 2, r.wall.position.z + 0.05);
    const ph = phone(g, 'list'); ph.position.set(0, 2.3, 0);
    const dust = motes(g, { box: [4, 3, 2], n: 20 }); return { ph, dust };
  };
  const C = (t, d, a = 7.4, b = 6.9, x0 = 0) => { const dr = drift(t, 0.01); cam(x0 + dr.x, 2.35 + dr.y, lerp(a, b, prog(t, 0, d, ease.out)), x0, 2.3, 0, 32); };
  return {
    b1: { build: base, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'ask')); R.ph.rotation.z = Math.sin(t * 40) * 0.04 * (1 - prog(t, 0, 0.6)); const s = prog(t, 0, 0.4, ease.out); R.ph.position.y = lerp(3.4, 2.3, s); C(t, d, 8.2, 7.2); } },
    b2: { build: base, update(R, t, k, d) { R.dust.set(t); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'list')); R.ph.rotation.y = Math.sin(t * 0.7) * 0.08; C(t, d, 7.0, 6.3); } },
    b3: { build: base, update(R, t, k, d) { R.dust.set(t); const s = t > kit.at('Share') - 0.1; R.ph.scr.paint((x, w, h) => screen(x, w, h, t, s ? 'share' : 'list')); C(t, d, 6.6, 6.1); } },
    b4: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.18; R.p2 = phone(g, 'cam'); R.p2.scale.setScalar(0.75); return R; },
      update(R, t, k, d) { R.dust.set(t); const q = prog(t, kit.at('QR') - 0.3, kit.at('QR') + 0.6, ease.out); R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'qr', q));
        const s = prog(t, kit.at('camera') - 0.5, kit.at('camera'), ease.out); R.ph.position.x = lerp(0, -0.55, s); R.p2.position.set(lerp(2.4, 0.75, s), 2.15, 0.5); R.p2.rotation.y = -0.35; R.p2.scr.paint((x, w, h) => screen(x, w, h, t, 'cam')); C(t, d, 8.6, 8.2, 0.1); } },
    b5: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.18; R.p2 = phone(g, 'ok'); R.p2.scale.setScalar(0.75); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ph.position.x = -0.55; R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'qr', 1)); R.p2.position.set(0.75, 2.15, 0.5); R.p2.rotation.y = -0.35; R.p2.scr.paint((x, w, h) => screen(x, w, h, t, 'ok')); C(t, d, 8.4, 8.1, 0.1); } },
    b6: { build(g) { const R = base(g); if (kit.bloom) kit.bloom.strength = 0.18; R.p2 = phone(g, 'ok'); R.p2.scale.setScalar(0.75);
        R.ck = panel(g, 0.5, 0.5, (x, w, h) => { x.fillStyle = '#2ecc71'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.48, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = w * 0.1; x.beginPath(); x.moveTo(w * 0.28, h * 0.52); x.lineTo(w * 0.44, h * 0.68); x.lineTo(w * 0.74, h * 0.34); x.stroke(); }, { power: 1.1 }); return R; },
      update(R, t, k, d) { R.dust.set(t); R.ph.position.x = -0.55; R.ph.scr.paint((x, w, h) => screen(x, w, h, t, 'qr', 1)); R.p2.position.set(0.75, 2.15, 0.5); R.p2.rotation.y = -0.35; R.p2.scr.paint((x, w, h) => screen(x, w, h, t, 'ok'));
        R.ck.position.set(0, 3.35, 0.6); R.ck.scale.setScalar(Math.max(0.001, prog(t, 0.2, 0.6, ease.back))); C(t, d, 8.4, 8.8, 0.1); } },
  };
};
