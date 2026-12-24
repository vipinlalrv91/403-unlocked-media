// Shared night-time house set for "രണ്ട് അമ്മ" (kids' gentle mystery): room, door, kitchen, outside, darkness.
export default (k) => {
  const { prog, rnd } = k, W = 1080, H = 1920;
  const c = () => k.ctx;
  const rain = (t, x0, y0, w, h, n = 60) => { const x = c(); x.save(); x.beginPath(); x.rect(x0, y0, w, h); x.clip(); x.strokeStyle = 'rgba(200,220,255,0.4)'; x.lineWidth = 4; for (let i = 0; i < n; i++) { const px = x0 + rnd(i) * w, py = y0 + ((rnd(i + 90) * h + t * (900 + rnd(i + 7) * 300)) % (h + 80)) - 40; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 8, py + 44); x.stroke(); } x.restore(); };
  const box = (x, y, w, h, r, col) => { c().beginPath(); c().roundRect(x, y, w, h, r); c().fillStyle = col; c().fill(); };
  const S = {
    rain, box,
    // shadow of someone standing outside, seen through the door's frosted glass
    door(x, y, t, o = {}) {
      const j = o.knock ? Math.sin(t * 70) * 7 : 0;
      box(x - 22 + j, y - 742, 384, 746, 14, '#5a3a28'); box(x + j, y - 720, 340, 720, 8, o.bright ? '#b0713f' : '#9a6238');
      box(x + 50 + j, y - 670, 240, 330, 20, '#7d93c4');
      c().save(); c().beginPath(); c().roundRect(x + 50 + j, y - 670, 240, 330, 20); c().clip();
      rain(t, x + 50, y - 670, 240, 330, 18);
      if (o.shadow !== false) { const sx = x + 170 + Math.sin(t * 1.4) * 7; k.fillE(sx, y - 480, 62, 80, '#3a4570'); k.fillE(sx, y - 345, 100, 90, '#3a4570'); }
      c().restore();
      c().strokeStyle = '#6d4327'; c().lineWidth = 12; c().beginPath(); c().moveTo(x + 170 + j, y - 670); c().lineTo(x + 170 + j, y - 340); c().moveTo(x + 50 + j, y - 505); c().lineTo(x + 290 + j, y - 505); c().stroke();
      box(x + 50 + j, y - 290, 240, 230, 14, '#8a5530'); k.ball(x + 306 + j, y - 320, 16, 16, '#e8c060');
    },
    window(x, y, t) { box(x - 18, y - 18, 296, 356, 14, '#5a3a28'); box(x, y, 260, 320, 6, '#31406e'); k.fillE(x + 190, y + 70, 32, 32, '#f4ecc8'); rain(t, x, y, 260, 320, 20); c().fillStyle = '#5a3a28'; c().fillRect(x + 122, y, 16, 320); c().fillRect(x, y + 152, 260, 16); },
    room(t, o = {}) {
      c().fillStyle = k.vgrad(0, 1200, ['#8a7fb0', '#b69ab5']); c().fillRect(0, 0, W, 1200);
      c().fillStyle = k.vgrad(1200, H, ['#9c6b50', '#6f4a3c']); c().fillRect(0, 1200, W, H - 1200);
      c().fillStyle = '#6d4a5c'; c().fillRect(0, 1186, W, 20);
      k.ell(480, 1400, 430, 80); c().fillStyle = '#b8566a'; c().fill(); k.ell(480, 1400, 360, 60); c().fillStyle = '#d88a7a'; c().fill();
      if (o.window !== false) S.window(110, 540, t);
      if (o.door !== false) S.door(690, 1200, t, o);
    },
    // kitchen doorway; o.eyes 0..1 = two friendly round eyes shining in the dark
    kitchen(t, o = {}) {
      S.room(t, { door: false, window: false });
      box(590, 410, 420, 794, [200, 200, 0, 0], '#6d4a5c'); box(620, 440, 360, 764, [180, 180, 0, 0], '#1d1b38');
      const e = o.eyes || 0; if (e > 0) { const bl = k.blink(t, 2) > 0.5 ? 0.12 : 1; [750, 850].forEach((x) => { k.glow(x, 760, 80, '#ffe9a0', 0.35 * e); k.fillE(x, 760, 30 * e, 34 * e * bl, '#fff3b8'); k.fillE(x - 6, 764, 13 * e, 16 * e * bl, '#2b1d16'); }); }
    },
    inKitchen(t) {
      c().fillStyle = k.vgrad(0, 1200, ['#8f86b4', '#c2a5b0']); c().fillRect(0, 0, W, 1250);
      c().fillStyle = k.vgrad(1200, H, ['#9c6b50', '#6f4a3c']); c().fillRect(0, 1200, W, H - 1200);
      box(60, 560, 380, 26, 8, '#7a5236'); [110, 220, 330].forEach((x, i) => { k.ball(x + 30, 520, 44, 42, ['#d98a3a', '#c0563f', '#5f8f9a'][i]); box(x, 470, 60, 14, 6, '#6b4a34'); });
      box(520, 1050, 520, 40, 10, '#7a5236'); box(550, 1090, 460, 160, 6, '#8d6344');
    },
    outside(t) {
      k.sky('#25305e', '#53639a', 1250); k.fillE(230, 330, 74, 74, '#f6efcf'); k.glow(230, 330, 230, '#f6efcf', 0.35);
      k.layer(6, 0.3, t, () => { for (let i = 0; i < 6; i++) k.palm(40 + i * 200, 1200, 420 + (i % 3) * 60, i % 2 ? 0.12 : -0.1, '#34476a', t); });
      k.ground(1230, '#4c6a5c', '#33494a');
    },
    umbrella(x, y, s) { c().save(); c().translate(x, y); c().scale(s, s); c().strokeStyle = '#4a3a34'; c().lineWidth = 12; c().beginPath(); c().moveTo(0, 0); c().lineTo(0, -470); c().stroke(); ['#e8505b', '#f4b04a', '#e8505b', '#f4b04a'].forEach((col, i) => { c().beginPath(); c().moveTo(0, -640); c().quadraticCurveTo(-260 + i * 130, -590, -260 + i * 130, -440); c().quadraticCurveTo(-195 + i * 130, -480, -130 + i * 130, -440); c().quadraticCurveTo(-130 + i * 130 + (i < 2 ? 20 : -20), -590, 0, -640); c().fillStyle = col; c().fill(); }); k.fillE(0, -646, 10, 14, '#4a3a34'); c().restore(); },
    ammu(x, y, s, o = {}) { k.person(x, y, s, { girl: true, top: '#f2b33d', lower: '#4f9fc0', skin: '#c58a5e', ...o }); },
    amma(x, y, s, o = {}) { k.person(x, y, s, { woman: true, top: '#c2447a', lower: '#d86a98', skin: '#b57a52', ...o }); },
    // soft blue darkness with a warm pool of light at (x,y)
    dark(x, y, r, a = 0.72) { const g = c().createRadialGradient(x, y, r * 0.25, x, y, r); g.addColorStop(0, 'rgba(18,20,58,0)'); g.addColorStop(1, `rgba(18,20,58,${a})`); c().fillStyle = g; c().fillRect(-200, -200, W + 400, H + 400); k.glow(x, y, r * 0.8, '#ffd98a', 0.2); },
    torch(x, y, tx, ty, r, on = 1) { if (on > 0) { const an = Math.atan2(ty - y, tx - x), nx = Math.sin(an), ny = -Math.cos(an); c().save(); c().globalAlpha *= on; const g = c().createLinearGradient(x, y, tx, ty); g.addColorStop(0, 'rgba(255,240,180,0.55)'); g.addColorStop(1, 'rgba(255,240,180,0.12)'); c().fillStyle = g; c().beginPath(); c().moveTo(x + nx * 18, y + ny * 18); c().lineTo(tx + nx * r, ty + ny * r); c().lineTo(tx - nx * r, ty - ny * r); c().lineTo(x - nx * 18, y - ny * 18); c().closePath(); c().fill(); k.glow(tx, ty, r * 1.3, '#fff2b0', 0.45); c().restore(); } c().save(); c().translate(x, y); c().rotate(Math.atan2(ty - y, tx - x)); box(-70, -16, 70, 32, 10, '#d9423a'); box(-6, -23, 26, 46, 8, '#f0d060'); c().restore(); },
    sub(t) { const at = k.at('subscribe'), sp = prog(t, at - 0.2, at + 0.3, k.E.back); k.with({ a: Math.min(1, Math.max(0, sp)), scale: sp, cx: 540, cy: 1110 }, () => { box(330, 1068, 420, 84, 42, '#d9342b'); k.text('SUBSCRIBE', 540, 1112, { size: 46, color: '#ffffff', fam: 'ui' }); }); },
    q(s, y, t, t0, size = 78) { const a = prog(t, t0, t0 + 0.5, k.E.back); k.with({ a: Math.min(1, Math.max(0, a)), scale: 0.8 + 0.2 * a, cx: 540, cy: y }, () => { const x = c(); x.font = `800 ${size}px 'Baloo Chettan 2'`; while (x.measureText(s).width > 900 && size > 40) { size -= 4; x.font = `800 ${size}px 'Baloo Chettan 2'`; } x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 18; x.strokeStyle = 'rgba(20,18,50,0.8)'; x.strokeText(s, 540, y); x.fillStyle = '#ffe08a'; x.fillText(s, 540, y); }); },
  };
  return S;
};
