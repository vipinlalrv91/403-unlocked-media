// "സാന്റയുടെ ഡിങ്കടി": original Christmas comedy song for Kadha Petti. Everything moves on the beat (E = one eighth note).
export default (k) => {
  const { prog, lerp, E, ball, fillE, shade } = k, EI = 60 / 146 / 2, W = 1080;
  const X = () => k.ctx, S = Math.sin, PI = Math.PI;
  const box = (x, y, w, h, r, col) => { X().beginPath(); X().roundRect(x, y, w, h, r); X().fillStyle = col; X().fill(); };
  const limb = (x1, y1, x2, y2, L, bend, w, col) => { // two-bone limb with a round bent joint
    let dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1; if (d > 2 * L * 0.99) { const f = 2 * L * 0.99 / d; x2 = x1 + dx * f; y2 = y1 + dy * f; dx *= f; dy *= f; d = 2 * L * 0.99; }
    const h = Math.sqrt(Math.max(0, L * L - d * d / 4)) * bend, mx = (x1 + x2) / 2 - dy / d * h, my = (y1 + y2) / 2 + dx / d * h, c = X();
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(mx, my); c.lineTo(x2, y2); c.stroke(); return [x2, y2]; };
  // ---- dance moves: phase p in beats -> body pose
  const step = (p) => { const i = Math.floor(p), f = p - i; return [i, f < 0.45 ? k.clamp(f / 0.45) ** 0.6 : 1]; };
  const seq = (list, p) => { const [i, f] = step(p), a = list[((i - 1) % list.length + list.length) % list.length], b = list[((i % list.length) + list.length) % list.length]; const o = {}; for (const q in b) o[q] = lerp(a[q], b[q], f); return o; };
  const P = (hx, hy, le, lx, ly, rx, ry, flx, fly, frx, fry) => ({ hx, hy, le, lx, ly, rx, ry, flx, fly, frx, fry });
  const MOVES = {
    pump: [P(-25, 0, -0.08, -150, -470, 120, -250, -75, 0, 70, 0), P(-25, 45, -0.08, -130, -600, 110, -230, -75, 0, 70, 0), P(25, 0, 0.08, -120, -250, 150, -470, -70, 0, 75, 0), P(25, 45, 0.08, -110, -230, 130, -600, -70, 0, 75, 0)],
    kick: [P(0, 30, 0, -170, -400, 170, -400, -80, 0, 80, 0), P(-20, 0, -0.16, -190, -470, 160, -330, -50, 0, 190, -130), P(0, 30, 0, -170, -400, 170, -400, -80, 0, 80, 0), P(20, 0, 0.16, -160, -330, 190, -470, -190, -130, 50, 0)],
    squat: [P(0, 95, 0, -170, -330, 170, -330, -130, 0, 130, 0), P(0, 20, 0, -100, -640, 100, -640, -110, 0, 110, 0), P(0, 95, 0.1, -60, -300, 180, -360, -130, 0, 130, 0), P(0, 20, 0, -150, -620, 150, -620, -110, 0, 110, 0)],
    twist: [P(-45, 25, 0.14, -180, -430, 60, -350, -90, 0, 60, -6), P(45, 25, -0.14, -60, -350, 180, -430, -60, -6, 90, 0)],
    march: [P(0, 0, 0.05, -120, -420, 120, -260, -55, -110, 55, 0), P(0, 14, 0.05, -120, -340, 120, -340, -55, 0, 55, 0), P(0, 0, 0.05, -120, -260, 120, -420, -55, 0, 55, -110), P(0, 14, 0.05, -120, -340, 120, -340, -55, 0, 55, 0)],
    sway: [P(-22, 8, -0.06, -140, -300, 140, -330, -60, 0, 60, 0), P(22, 8, 0.06, -140, -330, 140, -300, -60, 0, 60, 0)],
  };
  const hat = (x, y, s = 1, rot = 0, t = 0) => { const c = X(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = k.vgrad(-120, 0, ['#e8424a', '#c3222e']); c.beginPath(); c.moveTo(-84, 0); c.quadraticCurveTo(-60, -130, 40, -128); c.quadraticCurveTo(108, -112, 116 + S(t * 9) * 8, -34); c.quadraticCurveTo(82, -84, 84, 0); c.closePath(); c.fill(); ball(116 + S(t * 9) * 8, -22, 24, 24, '#ffffff', 0, 0.08); c.beginPath(); c.roundRect(-98, -18, 196, 42, 21); c.fillStyle = '#fbf6ee'; c.fill(); c.restore(); };
  const KIND = {
    santa: { skin: '#f0bd96', top: '#d92f3a', leg: '#c7262f', shoe: '#3a2a26', hand: '#fbf6ee' },
    amma: { skin: '#b57a52', top: '#c2447a', leg: '#d86a98', shoe: '#b57a52', skirt: '#d86a98' },
    ammu: { skin: '#c58a5e', top: '#f2b33d', leg: '#4f9fc0', shoe: '#c58a5e', skirt: '#4f9fc0', short: true },
    ammavan: { skin: '#9c6744', top: '#6fbf8f', leg: '#9c6744', shoe: '#9c6744', mundu: '#f6efe0' },
    boy: { skin: '#c58a5e', top: '#5f8fe0', leg: '#4a4f78', shoe: '#3a2a26' },
  };
  const dancer = (kind, x, y, s, t, o = {}) => { // (x,y) = floor between the feet
    const K = { ...KIND[kind], ...(o.colors || {}) }, p = t / (EI * 2) + (o.ph || 0), m = o.pose || seq(MOVES[o.move || 'pump'], p), c = X(), belly = o.belly || (kind === 'santa' ? 1 : 0);
    const bob = Math.abs(S(p * PI)) * (o.pose ? 0 : 14);
    fillE(x, y + 8 * s, 150 * s, 24 * s, 'rgba(20,12,40,0.35)');
    c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
    const hx = m.hx, hy = -205 + m.hy * 0.9 - bob, sx = hx + Math.sin(m.le) * 215, sy = hy - 200;
    [[-34, m.flx, m.fly, 1], [34, m.frx, m.fry, -1]].forEach(([q, fx, fy, b]) => { const [ex, ey] = limb(hx + q, hy, fx, fy - 20, 108, b, K.short ? 36 : 46, K.leg); ball(ex + (q < 0 ? -10 : 10), ey + 8, 36, 20, K.shoe); });
    if (K.skirt) { c.fillStyle = k.vgrad(hy - 30, hy + 165, [K.skirt, shade(K.skirt, -0.15)]); c.beginPath(); c.moveTo(hx - 62, hy - 30); c.lineTo(hx + 62, hy - 30); const w = K.short ? 118 : 125, h = K.short ? 105 : Math.min(165, -hy - 22); c.quadraticCurveTo(hx + w * 0.8, hy + h * 0.5, hx + w + m.hx * 0.5, hy + h); c.quadraticCurveTo(hx, hy + h + 24, hx - w + m.hx * 0.5, hy + h); c.closePath(); c.fill(); }
    if (K.mundu) { c.fillStyle = k.vgrad(hy - 30, hy + 110, [K.mundu, shade(K.mundu, -0.12)]); c.beginPath(); c.moveTo(hx - 66, hy - 30); c.lineTo(hx + 66, hy - 30); c.lineTo(hx + 104, hy + 92); c.lineTo(hx - 104, hy + 92); c.closePath(); c.fill(); c.fillStyle = '#c99a3a'; c.fillRect(hx - 101, hy + 80, 202, 9); }
    if (kind === 'amma') ball(sx + Math.sin(m.le) * 70, sy - 40, 106, 128, '#2b1d16', m.le);
    c.save(); c.translate(hx, hy); c.rotate(m.le); ball(0, -105, 84 + belly * 26, 122, K.top); if (belly) ball(0, -72, 92 + belly * 24, 86 + belly * 8, K.top);
    if (kind === 'santa') { box(-15, -218, 30, 190, 12, '#fbf6ee'); box(-108 - belly * 6, -44, 216 + belly * 12, 34, 12, '#3a2a26'); box(-26, -52, 52, 50, 10, '#f2c14e'); box(-14, -40, 28, 26, 5, '#3a2a26'); }
    if (kind === 'amma') { c.strokeStyle = '#eeb0c8'; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); c.moveTo(58, -190); c.quadraticCurveTo(0, -110, -62, -44); c.stroke(); }
    c.restore();
    // head
    const nx = sx + Math.sin(m.le) * 90, ny = sy - 82 + S(p * PI * 2) * 5, tilt = m.le * 1.2 + (o.tilt || 0), md = o.mood || 'happy', mo = o.mouth ?? 0, sk = K.skin;
    c.save(); c.translate(nx, ny); c.rotate(tilt);
    if (kind === 'amma') { c.fillStyle = '#2b1d16'; c.beginPath(); c.ellipse(0, -14, 106, 100, 0, PI * 0.92, PI * 0.08); c.fill(); }
    if (kind === 'ammu') [-1, 1].forEach((q) => { ball(q * 112, 20 + S(p * PI * 2) * 12, 34, 54, '#2b1d16', q * (-0.35 - S(p * PI) * 0.2)); fillE(q * 94, -24, 15, 15, '#e8505b'); });
    ball(0, 0, 92, 98, sk);
    c.fillStyle = kind === 'ammavan' ? '#6d6a70' : '#2b1d16'; if (kind !== 'santa') { c.beginPath(); c.ellipse(0, -48, 92, 56, 0, PI, 0); c.fill(); }
    const bl = k.blink(t, x * 0.01), r = 15; [-33, 33].forEach((q) => { if (bl > 0.5 || o.sleep) { c.strokeStyle = '#2b1d16'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(q - 13, 0); c.quadraticCurveTo(q, 9, q + 13, 0); c.stroke(); } else { const b = md === 'scared' ? 1.25 : 1; fillE(q, 0, r * b, 17 * b, '#fff'); fillE(q + (o.look || 0) * 5, 2, 8.5, 10, '#2b1d16'); fillE(q + (o.look || 0) * 5 - 3, -2, 3, 3.5, '#fff'); } });
    [-52, 52].forEach((q) => fillE(q, 24, 15, 10, 'rgba(240,110,110,0.35)'));
    ball(0, 20, kind === 'santa' ? 17 : 10, kind === 'santa' ? 15 : 8, shade(sk, -0.14));
    if (kind === 'santa') { [[0, 78, 84, 66], [-56, 52, 40, 44], [56, 52, 40, 44], [-30, 112, 40, 34], [30, 112, 40, 34]].forEach(([a, b, e, f]) => ball(a, b, e, f, '#fbf8f2', 0, 0.07)); fillE(-25, 38, 30, 12, '#ffffff', 0.25); fillE(25, 38, 30, 12, '#ffffff', -0.25); }
    if (kind === 'ammavan') { c.fillStyle = '#6d6a70'; c.beginPath(); c.ellipse(-20, 38, 24, 9, 0.25, 0, 7); c.ellipse(20, 38, 24, 9, -0.25, 0, 7); c.fill(); }
    if (kind === 'amma') { fillE(0, -30, 7, 7, '#d9342b'); for (let i = 0; i < 6; i++) fillE(70 + i * 7, -72 + i * 20, 11, 11, '#fff9ec'); }
    const my = kind === 'santa' ? 60 : 56; if (mo > 0.1) { fillE(0, my, 17, 8 + 15 * mo, '#6b2a22'); fillE(0, my + 8 * mo, 10, 5 * mo, '#e2747a'); } else { c.strokeStyle = '#6b2a22'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); if (md === 'scared') { c.moveTo(-14, my + 6); c.quadraticCurveTo(0, my - 7, 14, my + 6); } else { c.moveTo(-17, my - 4); c.quadraticCurveTo(0, my + 13, 17, my - 4); } c.stroke(); }
    if ((kind === 'santa' && o.hat !== false) || o.hat === true) hat(0, -58, 1, 0, t);
    if (kind === 'santa' && o.hat === false) { fillE(0, -84, 40, 16, 'rgba(255,255,255,0.35)'); [-84, 84].forEach((q) => ball(q, -20, 22, 30, '#fbf8f2', 0, 0.07)); }
    c.restore();
    [[-1, m.lx, m.ly], [1, m.rx, m.ry]].forEach(([q, ax, ay]) => { const [ex, ey] = limb(sx + q * 74, sy + 26, hx + ax, ay + m.hy * 0.7, 98, q * (ay < -400 ? 1 : -1) * 0.9, 42, kind === 'amma' || kind === 'ammavan' || kind === 'ammu' ? sk : K.top); if (kind === 'santa') ball(ex, ey, 30, 26, '#fbf6ee', 0, 0.06); ball(ex, ey, 25, 24, K.hand || sk); });
    c.restore();
  };
  const rooster = (x, y, s, t, o = {}) => { const c = X(), p = t / (EI * 2), st = o.run ? S(t * 22) : S(p * PI * 2) * 0.3; fillE(x, y + 6 * s, 90 * s, 16 * s, 'rgba(20,12,40,0.35)'); c.save(); c.translate(x, y - Math.abs(st) * 16 * s); c.scale(s * (o.flip ? -1 : 1), s);
    ['#2f7a5a', '#e0a030', '#3f7fb0', '#d9563a'].forEach((q, i) => { c.strokeStyle = q; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, -110); c.quadraticCurveTo(-150, -170 - i * 28, -168 + i * 28, -70 - i * 58); c.stroke(); });
    c.strokeStyle = '#e8a53a'; c.lineWidth = 11; [[-14, st], [18, -st]].forEach(([q, a]) => { c.beginPath(); c.moveTo(q, -50); c.lineTo(q + a * 34, 0); c.lineTo(q + a * 34 + 22, 0); c.stroke(); });
    ball(0, -100, 86, 66, '#c8642c'); ball(-20, -104, 50, 38, '#8f4020', -0.2); const pk = o.run ? S(t * 22) * 12 : 0; ball(66 + pk, -165, 40, 60, '#e08a3a', 0.3); ball(84 + pk, -212, 38, 36, '#e08a3a');
    [[62, -250, 15], [84, -260, 18], [106, -248, 14]].forEach(([a, b, r]) => ball(a + pk, b, r, r * 1.2, '#dc3038')); ball(104 + pk, -172, 12, 20, '#dc3038'); c.fillStyle = '#f2c14e'; c.beginPath(); c.moveTo(114 + pk, -224); c.lineTo(160 + pk, -208); c.lineTo(114 + pk, -196); c.closePath(); c.fill(); fillE(94 + pk, -218, 11, 12, '#fff'); fillE(97 + pk, -217, 6, 7, '#2b1d16');
    if (o.hat) hat(78 + pk, -246, 0.55, 0.05, t); c.restore(); };
  // ---- night-time Kerala yard with lights
  const COL = ['#ff6b5e', '#ffd35c', '#62d6a2', '#6bb8ff', '#ff8fd0'];
  const lights = (y, sag, t, off) => { const c = X(); c.strokeStyle = 'rgba(20,16,40,0.7)'; c.lineWidth = 4; for (let j = 0; j < 3; j++) { const x0 = j * 400 - 60; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + 200, y + sag * 2, x0 + 400, y); c.stroke(); for (let i = 1; i < 8; i++) { const u = i / 8, bx = x0 + 400 * u, by = y + sag * 4 * u * (1 - u), on = (Math.floor(t / (EI * 2)) + i + j + off) % 2; const q = COL[(i + j + off) % 5]; if (on) k.glow(bx, by + 14, 42, q, 0.5); ball(bx, by + 14, 11, 15, on ? q : shade(q, -0.35)); } } };
  const star = (x, y, r, col, t) => { const c = X(); k.glow(x, y, r * 2.4, '#ffe9a0', 0.4 + 0.15 * S(t * 5 + x)); c.save(); c.translate(x, y); c.rotate(S(t * 1.6 + x) * 0.12); for (let i = 0; i < 5; i++) { c.rotate(PI * 0.4); c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.24, -r * 0.33); c.lineTo(0, 0); c.closePath(); c.fillStyle = col; c.fill(); c.beginPath(); c.moveTo(0, -r); c.lineTo(-r * 0.24, -r * 0.33); c.lineTo(0, 0); c.closePath(); c.fillStyle = shade(col, 0.35); c.fill(); } c.restore(); };
  const yard = (t, o = {}) => {
    k.sky('#1d2560', '#6a55a0', 1180); for (let i = 0; i < 46; i++) fillE(k.rnd(i) * W, k.rnd(i + 60) * 760, 2 + k.rnd(i + 9) * 2.5, 2 + k.rnd(i + 9) * 2.5, `rgba(255,250,220,${0.4 + 0.4 * S(t * 2 + i)})`);
    k.glow(190, 330, 220, '#f6efcf', 0.35); fillE(190, 330, 66, 66, '#f8f1d2');
    k.layer(4, 0.3, t, () => { [40, 250, 860, 1050].forEach((x, i) => k.palm(x, 1130, 560 + (i % 2) * 90, i % 2 ? 0.1 : -0.1, '#2f4a6a', t)); });
    k.house(700, 1130, 1.25); // tiled house
    star(400, 700, 62, '#ff6b5e', t); star(1000, 690, 62, '#ffd35c', t); star(120, 660, 52, '#6bd0ff', t);
    lights(150, 46, t, 0); lights(270, 40, t, 1);
    X().fillStyle = k.vgrad(1110, 1920, ['#b86a4e', '#6f3f45']); X().fillRect(0, 1110, W, 810);
    k.bush(60, 1130, 220, '#3f7a5c'); k.bush(1030, 1130, 200, '#3f7a5c');
    if (o.crowd !== false) k.with({ a: 0.97 }, () => { const kinds = ['boy', 'amma', 'ammavan', 'ammu', 'boy', 'amma', 'ammavan', 'ammu']; kinds.forEach((q, i) => dancer(q, 70 + i * 134, 1190 + (i % 2) * 34, 0.36, t, { move: ['pump', 'twist', 'sway', 'squat'][i % 4], ph: i % 2, hat: i % 3 === 0, mouth: 0.4 * Math.abs(S(t * 9 + i)), colors: i > 3 ? { top: COL[i % 5] } : {} })); });
    k.glow(540, 1400, 620, '#ffc48a', 0.18);
  };
  const plate = (x, y, s, what) => k.with({ x, y }, () => k.with({ scale: s }, () => { fillE(0, 14, 150, 34, '#c9c3d6'); fillE(0, 6, 150, 32, '#f7f3ea');
    if (what === 'cake') { box(-80, -90, 160, 92, 18, '#7a4526'); box(-80, -98, 160, 36, 18, '#fbf0e0'); [-46, 0, 46].forEach((q) => ball(q, -106, 13, 13, '#e0343f')); }
    if (what === 'puttu') { [0, 1, 2].forEach((i) => { box(-100 + i * 62, -72, 56, 76, 14, '#fbf7ec'); fillE(-72 + i * 62, -72, 28, 9, '#e6ddc8'); }); [[96, -14], [116, -4], [88, 4], [106, -26]].forEach(([a, b]) => ball(a, b, 15, 13, '#8a4a22')); } }));
  const sing = (t) => k.talk(t);
  const conf = (t) => { for (let i = 0; i < 40; i++) { const x = k.rnd(i + 3) * W + S(t * 2 + i) * 20, y = ((k.rnd(i + 40) * 1500 + t * (190 + k.rnd(i) * 150)) % 1500); X().save(); X().translate(x, y); X().rotate(t * 4 + i); X().fillStyle = COL[i % 5]; X().fillRect(-8, -5, 16, 10); X().restore(); } };
  const party = (t, mv, o = {}) => { yard(t); dancer('ammavan', 180, 1370, 0.72, t, { move: mv[1], ph: 1, mouth: sing(t) }); dancer('amma', 900, 1370, 0.72, t, { move: mv[2], mouth: sing(t) }); dancer('ammu', 330, 1450, 0.62, t, { move: mv[0], ph: 1, mouth: sing(t) }); dancer('boy', 770, 1450, 0.62, t, { move: mv[1], hat: true, mouth: sing(t) }); if (o.santa !== false) dancer('santa', 540, 1440, 1.0, t, { move: mv[0], mouth: sing(t) }); };
  return {
    b0(k, t) { const pull = 1 - prog(t, 0, 1.5, E.inOut); k.with({ scale: 1 + 0.9 * pull, cx: 540, cy: 900 }, () => { yard(t); dancer('santa', 540, 1430, 1.08, t, { move: 'pump', mouth: 0.6 * Math.abs(S(t * 8)) }); }); k.title('സാന്റയുടെ ഡിങ്കടി', 'Christmas comedy song', t, -1, 420); },
    b1(k, t) { yard(t); dancer('santa', 540, 1430, 1.12, t, { move: 'pump', mouth: sing(t) }); },
    b2(k, t, d) { yard(t); dancer('santa', 540 + S(t * PI / (EI * 8)) * 190, 1430, 1.12, t, { move: 'twist', mouth: sing(t) }); dancer('ammu', 170, 1460, 0.62, t, { move: 'squat' }); },
    b3(k, t) { yard(t); const no = S(t * PI / (EI * 2) * 1) * 0.16, a = prog(t, 0, 0.35, E.back), sw = t > EI * 6; dancer('amma', 850, 1420, 0.95, t, { flip: true, pose: P(0, 0, 0.05, -150, -330, 170, -330, -55, 0, 55, 0), look: 0.6 }); k.with({ a: Math.min(1, a) }, () => { plate(655, 1130, 0.8, sw ? 'cookie' : 'cake'); if (sw) [-40, 10, 55].forEach((q) => { ball(655 + q, 1112 - (q === 10 ? 20 : 0), 30, 24, '#c98a4a'); fillE(648 + q, 1108 - (q === 10 ? 20 : 0), 5, 5, '#5a3218'); fillE(664 + q, 1114 - (q === 10 ? 20 : 0), 5, 5, '#5a3218'); }); }); dancer('santa', 310, 1430, 1.08, t, { move: 'sway', tilt: no, mouth: sing(t), look: 0.8 }); },
    b4(k, t) { yard(t); const a = prog(t, 0.05, 0.4, E.back), y = 640 + S(t * PI / (EI * 2)) * 14; dancer('santa', 540, 1430, 1.12, t, { move: 'squat', mouth: sing(t) }); k.with({ a: Math.min(1, a), scale: a, cx: 540, cy: y }, () => { k.glow(540, y - 20, 260, '#ffe9a0', 0.6); plate(540, y, 1.45, 'puttu'); }); dancer('ammavan', 150, 1450, 0.7, t, { move: 'pump' }); dancer('ammu', 930, 1460, 0.62, t, { move: 'pump', ph: 1 }); },
    b5(k, t) { party(t, ['squat', 'pump', 'twist']); },
    b6(k, t, d) { yard(t); const go = prog(t, 0, d, E.lin), x = lerp(300, 1240, go), run = P(0, 10 + S(t * 24) * 10, 0.22, -110 + S(t * 24) * 60, -330, 150 - S(t * 24) * 60, -390, -80 * S(t * 24), -50 * Math.max(0, S(t * 24)), 80 * S(t * 24), -50 * Math.max(0, -S(t * 24))); rooster(x - 330, 1430, 1.0, t, { run: true }); dancer('santa', x, 1430, 1.05, t, { pose: run, mood: 'scared', mouth: 0.8, hat: go < 0.45, look: -0.8 }); const h = prog(t, d * 0.45, d * 0.8); if (h > 0) hat(lerp(700, 420, h), 760 - S(h * PI) * 300 + h * 480, 1, h * 7, t); dancer('ammu', 910, 1480, 0.6, t, { move: 'pump', mouth: 0.6 }); },
    b7(k, t, d) { yard(t); const b = 1 + 1.7 * prog(t, d * 0.3, d * 0.75, E.back), dr = t < d * 0.45; dancer('santa', 540, 1430, 1.12, t, { pose: P(0, 0, dr ? -0.12 : S(t * 7) * 0.05, dr ? -30 : -130, dr ? -480 : -250, dr ? 60 : 130, dr ? -470 : -250, -75, 0, 75, 0), belly: b, mouth: dr ? 0 : sing(t) }); if (dr) { ball(556, 905, 74, 58, '#c7cbd6'); fillE(556, 868, 66, 20, '#f0d9a0'); } dancer('amma', 170, 1450, 0.72, t, { move: 'sway' }); for (let i = 0; i < 4; i++) { const x = 850 + (i % 2) * 90, y = 1380 - Math.floor(i / 2) * 60; ball(x, y, 48, 36, '#c7cbd6'); fillE(x, y - 22, 42, 12, '#7d8296'); } },
    b8(k, t, d) { yard(t); const br = S(t * 3.4); ball(520, 1330, 310, 190 + br * 8, '#b5793f', 0, 0.2); ball(800, 1235, 70, 46, '#c08a4c', -0.5); limb(735, 1225, 790, 1290, 60, 0.2, 16, '#d9342b'); [[150, 1400, '#d9342b'], [885, 1385, '#3f9f6a']].forEach(([a, b, q]) => { box(a, b, 110, 90, 10, q); box(a + 45, b, 20, 90, 2, '#ffe08a'); box(a - 6, b - 12, 122, 26, 8, shade(q, 0.12)); }); k.with({ x: 0 }, () => { X().save(); X().translate(330, 1130); X().rotate(PI / 2 * 0.86); dancer('santa', 0, 60, 0.92, 0, { pose: P(0, 0, 0, -120, -230, 110, -300, -50, 0, 50, 0), belly: 2.4 + br * 0.2, sleep: true, mouth: 0.25 + 0.25 * br }); X().restore(); }); [0, 1, 2].forEach((i) => { const p = (t * 0.55 + i / 3) % 1; k.with({ a: S(p * PI) }, () => k.text('Z', 820 + p * 120, 980 - p * 300, { size: 70 + p * 70, color: '#fff3c0' })); }); dancer('ammu', 120, 1330, 0.6, t, { move: 'sway', mouth: sing(t), look: 1 }); k.parrot(900, 1480, 0.8, { t, look: -1 }); k.stick(820, 1486, 980, 1486, 18); },
    b9(k, t) { party(t, ['kick', 'squat', 'pump']); conf(t); },
    b10(k, t, d) { const x = lerp(1180, -260, prog(t, 0, d, E.lin)); party(t, ['march', 'twist', 'kick'], { santa: false }); const run = P(0, 10, 0.22, -110 + S(t * 24) * 60, -330, 150 - S(t * 24) * 60, -390, -80 * S(t * 24), -50 * Math.max(0, S(t * 24)), 80 * S(t * 24), -50 * Math.max(0, -S(t * 24))); dancer('santa', x, 1500, 1.05, t, { flip: true, pose: run, mood: 'scared', mouth: 0.8, hat: false, look: -0.8 }); rooster(x + 350, 1500, 1.05, t, { run: true, flip: true, hat: true }); conf(t); },
    end(k, t) { party(t, ['pump', 'pump', 'sway']); rooster(960, 1530, 0.7, t, { hat: true, flip: true }); k.stick(50, 1190, 210, 1190, 18); k.parrot(120, 1184, 0.75, { t, flap: true, mouth: sing(t) }); conf(t); k.title('Happy Christmas!', 'കഥപ്പെട്ടി', t, -0.2, 480); const at = k.at('സബ്സ്ക്രൈബ്'), sp = prog(t, at - 0.2, at + 0.3, E.back); k.with({ a: Math.min(1, Math.max(0, sp)), scale: sp, cx: 540, cy: 700 }, () => { box(310, 652, 460, 96, 48, '#d9342b'); k.text('SUBSCRIBE', 540, 702, { size: 52, color: '#ffffff', fam: 'ui' }); }); },
  };
};
