// storyflat: Kadha Petti "flat vector storybook" style (owner reference 16 Dec 2026, style only):
// soft-gradient flat shapes, blurred depth layers, round friendly characters with big eyes, slow camera push,
// soft dissolves between beats, warm vignette, word-by-word captions in the lower middle (spoken words white,
// coming words dim). Kid version: brighter, warmer, no dark/scary mood.
// Every frame is a pure function of time: window.seek(t) draws frame t. Scenes live in <project>/scenes.js:
//   export default (k) => ({ b1(k, t, d) {...}, b2 ... })    t = seconds into the beat, d = beat length.
// k.talk(t) = mouth open amount (0..1) while the beat's voice is speaking; k.at('word') = when a word starts.
const W = 1080, H = 1920;
const dsf = Number(new URLSearchParams(location.search).get('dsf') || 1);
const cv = document.getElementById('c');
cv.width = W * dsf; cv.height = H * dsf;
const mainCtx = cv.getContext('2d');
let ctx = mainCtx;
// low-res offscreen for blurred depth layers (draw small, blur a little, scale up: same look, far faster)
const LQ = 0.25; const low = document.createElement('canvas'); low.width = Math.ceil(W * LQ * dsf); low.height = Math.ceil(H * LQ * dsf); const lowCtx = low.getContext('2d');
const low2 = document.createElement('canvas'); low2.width = low.width; low2.height = low.height; const low2Ctx = low2.getContext('2d');

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  out: (x) => 1 - Math.pow(1 - x, 3),
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: (x) => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  lin: (x) => x,
};
const prog = (t, a, b, e = E.out) => e(clamp((t - a) / Math.max(1e-6, b - a)));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
function shade(hex, f) { // f<0 darker, f>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const m = (c) => Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f);
  return '#' + [m(r), m(g), m(b)].map((c) => clamp(c, 0, 255).toString(16).padStart(2, '0')).join('');
}
function vgrad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }
function ell(x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2); }
function fillE(x, y, rx, ry, col, rot = 0) { ell(x, y, rx, ry, rot); ctx.fillStyle = col; ctx.fill(); }
// soft "3D-flat" ball: gradient from light top-left to darker bottom-right
function ball(x, y, rx, ry, col, rot = 0, depth = 0.22) {
  const g = ctx.createRadialGradient(x - rx * 0.35, y - ry * 0.45, Math.min(rx, ry) * 0.1, x, y, Math.max(rx, ry) * 1.15);
  g.addColorStop(0, shade(col, depth * 0.8)); g.addColorStop(0.65, col); g.addColorStop(1, shade(col, -depth));
  ell(x, y, rx, ry, rot); ctx.fillStyle = g; ctx.fill();
}

function makeKit() {
  const k = { W, H, ctx, E, prog, lerp, clamp, rnd, shade, hexA, ell, fillE, ball, vgrad, talk: () => 0, at: () => 0 };
  k.with = (o, fn) => {
    if (o.a !== undefined && o.a <= 0.001) return;
    ctx.save();
    if (o.a !== undefined) ctx.globalAlpha *= o.a;
    if (o.blur > 0.3) ctx.filter = `blur(${o.blur.toFixed(1)}px)`;
    ctx.translate(o.x || 0, o.y || 0);
    if (o.scale !== undefined && o.scale !== 1) { ctx.translate(o.cx || 0, o.cy || 0); ctx.scale(o.scale, o.scale); ctx.translate(-(o.cx || 0), -(o.cy || 0)); }
    if (o.flip) { ctx.translate(o.cx || 0, 0); ctx.scale(-1, 1); ctx.translate(-(o.cx || 0), 0); }
    fn(); ctx.restore();
  };
  // depth layer: blur = depth of field, par = parallax amount against the slow camera drift
  k.layer = (blur, par, t, fn) => {
    const dx = Math.sin(t * 0.35) * 10 * par;
    if (blur < 2 || ctx !== mainCtx) return k.with({ blur, x: dx }, fn);
    const m = mainCtx.getTransform(), a0 = mainCtx.globalAlpha;
    lowCtx.setTransform(1, 0, 0, 1, 0, 0); lowCtx.clearRect(0, 0, low.width, low.height);
    lowCtx.setTransform(m.a * LQ, m.b * LQ, m.c * LQ, m.d * LQ, m.e * LQ, m.f * LQ); lowCtx.globalAlpha = 1; lowCtx.filter = 'none';
    ctx = lowCtx; k.ctx = lowCtx;
    try { lowCtx.translate(dx, 0); fn(); } finally { ctx = mainCtx; k.ctx = mainCtx; }
    mainCtx.save(); mainCtx.setTransform(1, 0, 0, 1, 0, 0); mainCtx.globalAlpha = a0; mainCtx.imageSmoothingQuality = 'high';
    low2Ctx.setTransform(1, 0, 0, 1, 0, 0); low2Ctx.clearRect(0, 0, low2.width, low2.height);
    low2Ctx.filter = `blur(${Math.max(0.5, blur * dsf * LQ).toFixed(2)}px)`; low2Ctx.drawImage(low, 0, 0); low2Ctx.filter = 'none';
    mainCtx.drawImage(low2, 0, 0, low2.width, low2.height, 0, 0, cv.width, cv.height); mainCtx.restore();
  };
  k.blink = (t, seed = 0) => { const p = (t + seed * 1.37) % 3.4; return p > 3.25 ? 1 - Math.abs(p - 3.325) / 0.075 : 0; };

  // ---------- scenery ----------
  k.sky = (top = '#f6d7a7', bottom = '#f9ecd2', y1 = H) => { ctx.fillStyle = vgrad(0, y1, [top, bottom]); ctx.fillRect(0, 0, W, y1); };
  k.sun = (x, y, r, col = '#fff4d6') => { const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, hexA('#fff4d6', 0.9)); g.addColorStop(0.3, hexA('#ffe7b0', 0.35)); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); fillE(x, y, r, r, col); };
  k.cloud = (x, y, s, a = 0.8) => { ctx.save(); ctx.globalAlpha *= a; [[0, 0, 70], [60, -25, 55], [115, 5, 60], [-60, 10, 45]].forEach(([dx, dy, r]) => fillE(x + dx * s, y + dy * s, r * s, r * s * 0.8, '#fffaf0')); ctx.restore(); };
  k.ground = (y, top = '#c9a77a', bottom = '#a7835a') => { ctx.fillStyle = vgrad(y, H, [top, bottom]); ctx.fillRect(0, y, W, H - y); };
  k.hills = (y, col, amp = 60, seed = 1) => { ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y - amp * (0.5 + 0.5 * Math.sin(x * 0.006 + seed) * Math.cos(x * 0.011 + seed * 2))); ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  k.palm = (x, y, h, lean = 0.1, col = '#3d5a3a', t = 0) => {
    const tx = x + h * lean, ty = y - h, sway = Math.sin(t * 0.8 + x) * 0.04;
    ctx.strokeStyle = shade(col, -0.15); ctx.lineWidth = h * 0.035; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + h * lean * 0.2, y - h * 0.5, tx, ty); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i - 3.5) * 0.42 + sway, len = h * (0.42 + 0.06 * Math.cos(i * 1.7));
      const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.55 + len * 0.35;
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * len * 0.55, ty + Math.sin(a) * len * 0.9 - len * 0.05, ex, ey);
      ctx.quadraticCurveTo(tx + Math.cos(a) * len * 0.5, ty + Math.sin(a) * len * 0.6 + len * 0.12, tx, ty);
      ctx.fillStyle = i % 2 ? col : shade(col, 0.08); ctx.fill();
    }
  };
  k.bush = (x, y, w, col = '#5f7f4e') => { for (let i = 0; i < 5; i++) ball(x - w / 2 + (i + 0.5) * w / 5, y - (i % 2 ? w * 0.08 : 0), w * 0.16, w * 0.13, i % 2 ? col : shade(col, -0.08)); };
  // big fruit tree (jamun / naaval): trunk + crown of soft balls + purple fruits
  k.tree = (x, y, s, o = {}) => {
    const col = o.col || '#4f7a45', tr = '#7a5236';
    ctx.fillStyle = vgrad(y - 520 * s, y, [shade(tr, 0.1), shade(tr, -0.15)]);
    ctx.beginPath(); ctx.moveTo(x - 45 * s, y); ctx.quadraticCurveTo(x - 25 * s, y - 260 * s, x - 30 * s, y - 520 * s); ctx.lineTo(x + 30 * s, y - 520 * s); ctx.quadraticCurveTo(x + 25 * s, y - 260 * s, x + 55 * s, y); ctx.closePath(); ctx.fill();
    // branch where a character can sit (returns its seat point)
    ctx.strokeStyle = shade(tr, -0.05); ctx.lineWidth = 26 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 430 * s); ctx.quadraticCurveTo(x - 140 * s, y - 470 * s, x - 260 * s, y - 455 * s); ctx.stroke();
    const blobs = [[0, -700, 230], [-190, -620, 170], [190, -630, 175], [-90, -820, 170], [110, -810, 165], [0, -560, 150]];
    blobs.forEach(([dx, dy, r], i) => ball(x + dx * s, y + dy * s, r * s, r * s * 0.86, i % 2 ? col : shade(col, 0.05), 0, 0.07));
    if (o.fruit !== false) for (let i = 0; i < 16; i++) { const fx = x + (rnd(i + 5) - 0.5) * 460 * s, fy = y - (560 + rnd(i + 9) * 300) * s; ball(fx, fy, 13 * s, 16 * s, '#5b2a6e'); fillE(fx - 4 * s, fy - 6 * s, 3 * s, 4 * s, 'rgba(255,255,255,0.5)'); }
    return { sitX: x - 230 * s, sitY: y - 470 * s };
  };
  k.fruit = (x, y, s = 1) => { ball(x, y, 16 * s, 20 * s, '#5b2a6e'); fillE(x - 5 * s, y - 7 * s, 4 * s, 5 * s, 'rgba(255,255,255,0.55)'); };
  // river band with soft moving ripples
  k.river = (y, h, t, top = '#7fb7b3', bottom = '#4f8f95') => {
    ctx.fillStyle = vgrad(y, y + h, [top, bottom]); ctx.fillRect(0, y, W, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const ry = y + 30 + rnd(i) * (h - 60), rx = ((rnd(i + 3) * W + t * (18 + rnd(i + 1) * 20)) % (W + 200)) - 100, rw = 40 + rnd(i + 7) * 90; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + rw, ry); ctx.stroke(); }
  };
  k.ripple = (x, y, w, t) => { ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5; for (let i = 0; i < 2; i++) { const p = ((t * 0.6 + i * 0.5) % 1); ctx.globalAlpha = 1 - p; ell(x, y, w * (0.6 + p * 0.6), w * 0.12 * (0.6 + p * 0.6)); ctx.stroke(); ctx.globalAlpha = 1; } };
  k.bank = (y, col = '#8d6e4c', grass = '#6f8f4f') => { ctx.fillStyle = vgrad(y, y + 140, [grass, col]); ctx.beginPath(); ctx.moveTo(0, y + 20); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, y + 12 * Math.sin(x * 0.02)); ctx.lineTo(W, y + 140); ctx.lineTo(0, y + 140); ctx.closePath(); ctx.fill(); };
  k.house = (x, y, s) => { // Kerala house: white walls, red tiled roof
    ctx.fillStyle = vgrad(y - 260 * s, y, ['#f4efe6', '#ddd5c6']); ctx.fillRect(x - 230 * s, y - 260 * s, 460 * s, 260 * s);
    ctx.fillStyle = vgrad(y - 420 * s, y - 250 * s, ['#b3473b', '#8e3329']); ctx.beginPath(); ctx.moveTo(x - 300 * s, y - 250 * s); ctx.lineTo(x, y - 420 * s); ctx.lineTo(x + 300 * s, y - 250 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7b5236'; ctx.fillRect(x - 55 * s, y - 190 * s, 110 * s, 190 * s);
    ctx.fillStyle = '#4f6a9a'; [-160, 110].forEach((dx) => ctx.fillRect(x + dx * s, y - 190 * s, 50 * s, 80 * s));
    ctx.fillStyle = '#a8433a'; ctx.fillRect(x - 260 * s, y, 520 * s, 26 * s);
  };
  k.birds = (t, n = 3, y = 200, speed = 220) => { ctx.strokeStyle = '#5a4636'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < n; i++) { const x = ((t * speed + i * 140 + rnd(i) * 200) % (W + 300)) - 150, yy = y + i * 50 + Math.sin(t * 3 + i) * 12, f = Math.sin(t * 14 + i * 2) * 14;
      ctx.beginPath(); ctx.moveTo(x - 26, yy - f); ctx.quadraticCurveTo(x - 10, yy - 12, x, yy); ctx.quadraticCurveTo(x + 10, yy - 12, x + 26, yy - f); ctx.stroke(); } };
  k.lotus = (x, y, s = 1) => { fillE(x, y + 8 * s, 34 * s, 10 * s, '#5f8f5a'); [-0.6, 0, 0.6].forEach((a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); fillE(0, -14 * s, 10 * s, 22 * s, '#f2a7bd'); ctx.restore(); }); };

  // ---------- characters (all face right; use k.with({flip:true, cx}) to face left) ----------
  const eye = (x, y, r, look = 0, blink = 0, mood = '') => {
    if (blink > 0.5) { ctx.strokeStyle = '#2b1d16'; ctx.lineWidth = r * 0.35; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.8, y); ctx.quadraticCurveTo(x, y + r * 0.45, x + r * 0.8, y); ctx.stroke(); return; }
    const big = mood === 'scared' ? 1.15 : 1;
    fillE(x, y, r * big, r * 1.12 * big, '#ffffff');
    fillE(x + look * r * 0.32, y + r * 0.1, r * 0.55, r * 0.62, '#2b1d16');
    fillE(x + look * r * 0.32 - r * 0.18, y - r * 0.15, r * 0.18, r * 0.2, '#ffffff');
  };
  const brow = (x, y, r, mood, side) => {
    ctx.strokeStyle = '#3a271c'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round'; ctx.beginPath();
    const tilt = mood === 'angry' || mood === 'sly' ? 0.35 * side : mood === 'scared' || mood === 'sad' ? -0.35 * side : 0;
    ctx.moveTo(x - r * 0.7, y - r * 1.55 + tilt * r); ctx.lineTo(x + r * 0.7, y - r * 1.55 - tilt * r); ctx.stroke();
  };
  const mouth = (x, y, w, open, mood) => {
    if (open > 0.08) { fillE(x, y + w * 0.12, w * 0.42, w * 0.5 * open + w * 0.08, '#6b2a22'); fillE(x, y + w * 0.12 + w * 0.32 * open, w * 0.24, w * 0.14 * open, '#e2747a'); return; }
    ctx.strokeStyle = '#4a2a1e'; ctx.lineWidth = w * 0.11; ctx.lineCap = 'round'; ctx.beginPath();
    if (mood === 'sad' || mood === 'scared') { ctx.moveTo(x - w * 0.35, y + w * 0.2); ctx.quadraticCurveTo(x, y - w * 0.05, x + w * 0.35, y + w * 0.2); }
    else if (mood === 'sly') { ctx.moveTo(x - w * 0.35, y + w * 0.05); ctx.quadraticCurveTo(x + w * 0.1, y + w * 0.25, x + w * 0.45, y - w * 0.08); }
    else { ctx.moveTo(x - w * 0.38, y); ctx.quadraticCurveTo(x, y + w * 0.38, x + w * 0.38, y); }
    ctx.stroke();
  };
  k.monkey = (x, y, s, o = {}) => { // (x,y) = bottom of body (sitting)
    const t = o.t || 0, fur = '#8a5a3c', face = '#f0c9a0', m = o.mood || 'happy', bob = Math.sin(t * 2.2) * 4 * s;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
    // tail
    ctx.strokeStyle = shade(fur, -0.1); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.bezierCurveTo(-150, -20, -150, -150, -95, -160 + Math.sin(t * 1.5) * 10); ctx.stroke();
    // body + legs
    ball(0, -95, 70, 95, fur); ball(0, -80, 42, 58, face);
    ball(-45, -12, 42, 22, shade(fur, -0.05)); ball(45, -12, 42, 22, shade(fur, -0.05));
    // arms
    const wave = o.wave ? Math.sin(t * 9) * 0.5 : 0, up = o.armsUp ? 1 : 0;
    [[-1, 0], [1, wave]].forEach(([sd, w]) => { ctx.save(); ctx.translate(sd * 58, -140); ctx.rotate(sd * (0.5 - up * 2.4) - w); ball(0, 50, 18, 55, fur); ball(0, 100, 18, 15, face); ctx.restore(); });
    if (o.hold) k.fruit(62, -62, 1.2);
    // head
    const hx = 0, hy = -250;
    ball(hx - 95, hy, 34, 34, fur); ball(hx + 95, hy, 34, 34, fur); fillE(hx - 95, hy, 18, 18, face); fillE(hx + 95, hy, 18, 18, face);
    ball(hx, hy, 100, 92, fur);
    ball(hx - 30, hy - 5, 46, 52, face); ball(hx + 30, hy - 5, 46, 52, face); ball(hx, hy + 35, 62, 42, face);
    const bl = o.blink === undefined ? k.blink(t, x) : o.blink, lk = o.look || 0, eu = m === 'idea' ? -6 : 0;
    eye(hx - 32, hy - 12 + eu, 17, lk, bl, m); eye(hx + 32, hy - 12 + eu, 17, lk, bl, m);
    if (m !== 'happy' && m !== 'idea') { brow(hx - 32, hy - 12, 17, m, -1); brow(hx + 32, hy - 12, 17, m, 1); }
    fillE(hx - 9, hy + 22, 5, 4, '#5a3a2a'); fillE(hx + 9, hy + 22, 5, 4, '#5a3a2a');
    mouth(hx, hy + 45, 46, o.mouth || 0, m);
    fillE(hx - 62, hy + 25, 14, 9, 'rgba(230,120,110,0.35)'); fillE(hx + 62, hy + 25, 14, 9, 'rgba(230,120,110,0.35)');
    ctx.restore();
  };
  k.croc = (x, y, s, o = {}) => { // (x,y) = waterline under the head. o.wife adds a flower and lashes. o.body=false for head only
    const t = o.t || 0, col = o.wife ? '#6f9a5a' : '#5d8a4c', belly = '#c9d79a', m = o.mood || 'happy', jaw = (o.mouth || 0);
    ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 5 * s); ctx.scale(s, s);
    if (o.body !== false) { // back + tail above water
      ball(-260, 5, 230, 55, shade(col, -0.05));
      for (let i = 0; i < 7; i++) { fillE(-420 + i * 55, -40, 16, 20, shade(col, -0.18)); }
      ctx.fillStyle = shade(col, -0.08); ctx.beginPath(); ctx.moveTo(-470, 0); ctx.quadraticCurveTo(-600, -10 + Math.sin(t * 2) * 15, -680, 10 + Math.sin(t * 2) * 25); ctx.quadraticCurveTo(-590, 30, -470, 35); ctx.fill();
    }
    // lower jaw (opens downward) + upper snout
    ctx.save(); ctx.translate(40, 10); ctx.rotate(jaw * 0.28);
    ball(110, 10, 150, 32, belly); if (jaw > 0.1) for (let i = 0; i < 6; i++) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(10 + i * 38, -14); ctx.lineTo(24 + i * 38, -34); ctx.lineTo(38 + i * 38, -14); ctx.fill(); }
    ctx.restore();
    if (jaw > 0.1) fillE(130, 2, 140, 22 * jaw + 4, '#7a2f2a');
    ball(0, -30, 120, 80, col);
    ctx.save(); ctx.translate(40, -10); ctx.rotate(-jaw * 0.22);
    ball(130, -10, 160, 40, col); fillE(260, -32, 9, 6, shade(col, -0.4)); fillE(230, -36, 9, 6, shade(col, -0.4));
    if (jaw > 0.1) for (let i = 0; i < 6; i++) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(20 + i * 38, 22); ctx.lineTo(34 + i * 38, 44); ctx.lineTo(48 + i * 38, 22); ctx.fill(); }
    else { ctx.strokeStyle = shade(col, -0.35); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(10, 22); ctx.quadraticCurveTo(140, m === 'sly' ? 36 : 30, 270, m === 'sly' ? 12 : 18); ctx.stroke(); }
    ctx.restore();
    // eyes on bumps
    const bl = o.blink === undefined ? k.blink(t, x + 1) : o.blink;
    [[-25, -105], [45, -110]].forEach(([ex, ey], i) => { ball(ex, ey, 42, 36, col); eye(ex + 4, ey - 4, 20, o.look || 0.3, bl, m); if (m !== 'happy') brow(ex + 4, ey - 4, 20, m, i ? 1 : -1); });
    if (o.wife) { [0, 1.25, 2.5, 3.75, 5].forEach((a) => fillE(-70 + Math.cos(a) * 20, -150 + Math.sin(a) * 20, 18, 12, '#f07fa0', a)); fillE(-70, -150, 11, 11, '#ffd25a');
      ctx.strokeStyle = '#2b1d16'; ctx.lineWidth = 4; [[-25, -105], [45, -110]].forEach(([ex, ey]) => { for (let j = -1; j <= 1; j++) { ctx.beginPath(); ctx.moveTo(ex + 4 + j * 12, ey - 26); ctx.lineTo(ex + 4 + j * 16, ey - 40); ctx.stroke(); } }); }
    ctx.restore();
  };

  k.lion = (x, y, s, o = {}) => { // (x,y) = ground under the sitting lion, faces right. o.roar = 0..1 wide roar
    const t = o.t || 0, fur = '#e0a64a', mane = '#a8622a', light = '#f6d79b', m = o.mood || 'happy', bob = Math.sin(t * 1.8) * 4 * s;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
    // tail with tuft
    ctx.strokeStyle = shade(fur, -0.08); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -40); ctx.bezierCurveTo(-190, -30, -180, -170, -150 + Math.sin(t * 1.4) * 12, -190); ctx.stroke();
    ball(-150 + Math.sin(t * 1.4) * 12, -195, 24, 30, mane);
    // body, legs, paws
    ball(-10, -120, 110, 120, fur); ball(20, -95, 58, 80, light);
    ball(-70, -18, 58, 26, shade(fur, -0.05)); ball(60, -60, 26, 70, fur); ball(110, -60, 26, 70, fur);
    ball(66, -8, 32, 18, light); ball(116, -8, 32, 18, light);
    // head
    const hx = 60, hy = -300;
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + Math.sin(t * 0.8) * 0.03; ball(hx + Math.cos(a) * 118, hy + Math.sin(a) * 112, 52, 52, i % 2 ? mane : shade(mane, 0.08)); }
    ball(hx, hy, 132, 124, mane);
    ball(hx - 72, hy - 84, 26, 26, fur); ball(hx + 72, hy - 84, 26, 26, fur);
    ball(hx, hy, 98, 94, fur);
    ball(hx, hy + 42, 56, 40, light);
    const bl = o.blink === undefined ? k.blink(t, x + 2) : o.blink;
    eye(hx - 36, hy - 18, 17, o.look || 0, bl, m); eye(hx + 36, hy - 18, 17, o.look || 0, bl, m);
    if (m !== 'happy' && m !== 'idea') { brow(hx - 36, hy - 18, 17, m, -1); brow(hx + 36, hy - 18, 17, m, 1); }
    ctx.fillStyle = '#6b3a2a'; ctx.beginPath(); ctx.moveTo(hx - 18, hy + 18); ctx.lineTo(hx + 18, hy + 18); ctx.lineTo(hx, hy + 36); ctx.closePath(); ctx.fill();
    const op = Math.max(o.mouth || 0, o.roar || 0);
    if (o.roar > 0.1) { fillE(hx, hy + 66, 34, 30 * o.roar + 6, '#6b2a22'); ctx.fillStyle = '#fff'; [-14, 14].forEach((dx) => { ctx.beginPath(); ctx.moveTo(hx + dx - 7, hy + 46); ctx.lineTo(hx + dx, hy + 60); ctx.lineTo(hx + dx + 7, hy + 46); ctx.fill(); }); }
    else mouth(hx, hy + 52, 44, op, m);
    ctx.restore();
  };
  k.rabbit = (x, y, s, o = {}) => { // (x,y) = ground, faces right. o.hop = 0..1 lifts it
    const t = o.t || 0, fur = '#e9e4dc', inner = '#f3b6c2', m = o.mood || 'happy', hop = (o.hop || 0) * 60;
    ctx.save(); ctx.translate(x, y - hop + Math.sin(t * 2.4) * 3 * s); ctx.scale(s, s);
    ball(-70, -60, 26, 26, '#ffffff');
    ball(0, -80, 78, 82, fur); ball(18, -66, 42, 52, '#ffffff');
    ball(-40, -10, 42, 20, shade(fur, -0.06)); ball(50, -12, 26, 16, '#ffffff');
    const hx = 20, hy = -200, ew = Math.sin(t * 1.7) * 0.08;
    [[-30, -0.18], [24, 0.16]].forEach(([dx, r]) => { ctx.save(); ctx.translate(hx + dx, hy - 50); ctx.rotate(r + ew + (m === 'scared' ? (dx < 0 ? -0.5 : 0.5) : 0)); ball(0, -80, 24, 84, fur); fillE(0, -78, 11, 62, inner); ctx.restore(); });
    ball(hx, hy, 72, 66, fur);
    const bl = o.blink === undefined ? k.blink(t, x + 3) : o.blink;
    eye(hx - 26, hy - 6, 15, o.look || 0, bl, m); eye(hx + 26, hy - 6, 15, o.look || 0, bl, m);
    if (m !== 'happy' && m !== 'idea') { brow(hx - 26, hy - 6, 15, m, -1); brow(hx + 26, hy - 6, 15, m, 1); }
    fillE(hx, hy + 20, 9, 7, '#e07b8c');
    mouth(hx, hy + 34, 30, o.mouth || 0, m);
    fillE(hx - 46, hy + 22, 12, 8, 'rgba(230,120,130,0.35)'); fillE(hx + 46, hy + 22, 12, 8, 'rgba(230,120,130,0.35)');
    ctx.restore();
  };
  k.well = (x, y, s, o = {}) => { // old stone well, (x,y) = ground centre. o.reflect(cx, cy) draws inside the water
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = vgrad(-200, 0, ['#a39785', '#7f7363']); ctx.beginPath(); ctx.ellipse(0, -200, 230, 60, 0, Math.PI, 0); ctx.lineTo(230, 0); ctx.ellipse(0, 0, 230, 60, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const bx = -200 + i * 80 + (r % 2) * 40, by = -160 + r * 45; ctx.strokeStyle = 'rgba(70,60,50,0.35)'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, 76, 40); }
    fillE(0, -200, 230, 60, '#8e8270'); fillE(0, -200, 190, 46, '#3d5560');
    if (o.reflect) { ctx.save(); ell(0, -200, 186, 43); ctx.clip(); ctx.globalAlpha = 0.75; o.reflect(0, -200); ctx.restore(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ell(0, -196, 120, 22); ctx.stroke();
    ctx.restore();
  };
  k.splash = (x, y, p, s = 1) => { if (p <= 0 || p >= 1) return; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * 0.25, d = p * 220 * s; fillE(x + Math.cos(a) * d, y + Math.sin(a) * d + p * p * 260 * s, 14 * s * (1 - p), 18 * s * (1 - p), '#9fd0e0'); } };

  k.tortoise = (x, y, s, o = {}) => { // (x,y) = ground under the shell, faces right. o.hang = true: hanging from a stick by the mouth (head up)
    const t = o.t || 0, shell = '#7a9a4a', skin = '#b9c97a', m = o.mood || 'happy';
    ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 3 * s); ctx.scale(s, s);
    const leg = (lx, ph) => { ctx.save(); ctx.translate(lx, -20); ctx.rotate(Math.sin(t * (o.walk ? 6 : 1.5) + ph) * (o.walk ? 0.3 : 0.08) + (o.hang ? 0.6 : 0)); ball(0, 22, 26, 34, skin); ctx.restore(); };
    leg(-80, 0); leg(70, 1.6);
    ctx.save(); ctx.translate(-150, -40); ctx.rotate(-0.4); ball(0, 0, 26, 14, skin); ctx.restore();
    const hx = o.hang ? 60 : 160, hy = o.hang ? -260 : -110;
    ctx.strokeStyle = skin; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(80, -60); ctx.quadraticCurveTo(o.hang ? 90 : 140, o.hang ? -160 : -70, hx, hy); ctx.stroke();
    ctx.fillStyle = vgrad(-190, 0, [shade(shell, 0.12), shade(shell, -0.15)]); ctx.beginPath(); ctx.ellipse(0, -30, 150, 150, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = shade(shell, -0.3); ctx.lineWidth = 6;
    [[-75, -90], [0, -125], [75, -90], [-40, -50], [40, -50]].forEach(([cx, cy]) => { ctx.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * 34, cy + Math.sin(a) * 30); } ctx.stroke(); });
    ctx.fillStyle = shade(shell, -0.2); ctx.fillRect(-155, -36, 310, 16);
    ball(hx, hy, 58, 52, skin);
    const bl = o.blink === undefined ? k.blink(t, x + 4) : o.blink;
    eye(hx + 6, hy - 14, 15, o.look || 0.3, bl, m); if (m !== 'happy' && m !== 'idea') brow(hx + 6, hy - 14, 15, m, 1);
    if (o.bite) { ctx.fillStyle = '#4a2a1e'; ctx.fillRect(hx - 10, hy + 22, 40, 6); }
    else mouth(hx + 10, hy + 24, 30, o.mouth || 0, m);
    ctx.restore();
  };
  k.swan = (x, y, s, o = {}) => { // (x,y) = body centre, faces right. o.fly = true: wings flapping
    const t = o.t || 0, flap = o.fly ? Math.sin(t * 9 + (o.ph || 0)) : 0.2, m = o.mood || 'happy';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.fly) { ctx.save(); ctx.translate(-10, -20); ctx.rotate(-0.6 - flap * 0.7); ball(-60, 0, 110, 34, '#eef1f4'); ctx.restore(); }
    ball(0, 0, 120, 66, '#ffffff'); ball(-110, -20, 40, 26, '#f4f6f8');
    if (!o.fly) ball(-10, -10, 80, 40, '#eef1f4');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(80, -20);
    if (o.fly) ctx.quadraticCurveTo(150, -40, 200, -60); else ctx.bezierCurveTo(150, -40, 90, -130, 120, -190); ctx.stroke();
    const hx = o.fly ? 210 : 130, hy = o.fly ? -70 : -200;
    ball(hx, hy, 38, 32, '#ffffff');
    ctx.fillStyle = '#f29a3a'; ctx.beginPath(); ctx.moveTo(hx + 26, hy - 8); ctx.lineTo(hx + 72, hy + 4); ctx.lineTo(hx + 26, hy + 14); ctx.closePath(); ctx.fill();
    if (o.stick) { ctx.fillStyle = '#7a5236'; }
    const bl = o.blink === undefined ? k.blink(t, x + 5) : o.blink;
    eye(hx + 4, hy - 8, 11, o.look || 0.4, bl, m);
    if (o.mouth > 0.1) fillE(hx + 46, hy + 10, 14, 6 * o.mouth, '#6b2a22');
    if (!o.fly) { ctx.save(); ctx.translate(-10, -10); ctx.rotate(flap * 0.1); ctx.restore(); }
    ctx.restore();
  };
  k.stick = (x1, y1, x2, y2, w = 16) => { ctx.strokeStyle = '#7a5236'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = w * 0.3; ctx.beginPath(); ctx.moveTo(x1, y1 - w * 0.2); ctx.lineTo(x2, y2 - w * 0.2); ctx.stroke(); };
  k.pond = (x, y, rx, ry, dry = 0, t = 0) => { // dry 0 = full blue water, 1 = cracked mud
    fillE(x, y, rx + 20, ry + 10, '#8d7a5a');
    fillE(x, y, rx, ry, dry > 0.5 ? '#b49a6a' : '#6fa9b0');
    if (dry < 0.5) { ctx.globalAlpha = 1 - dry * 2; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { const px = x - rx * 0.6 + ((i * 97 + t * 30) % (rx * 1.2)); ctx.beginPath(); ctx.moveTo(px, y - ry * 0.3 + i * 12); ctx.lineTo(px + 50, y - ry * 0.3 + i * 12); ctx.stroke(); } ctx.globalAlpha = 1; }
    else { ctx.strokeStyle = '#8c7448'; ctx.lineWidth = 5; for (let i = 0; i < 7; i++) { const a = i * 0.9, r0 = rnd(i) * rx * 0.3; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * ry / rx); ctx.lineTo(x + Math.cos(a) * rx * 0.85, y + Math.sin(a) * ry * 0.85); ctx.stroke(); } }
  };
  k.hay = (x, y, s = 1) => { ctx.fillStyle = vgrad(y - 220 * s, y, ['#f2d27a', '#d4a944']); ctx.beginPath(); ctx.moveTo(x - 220 * s, y); ctx.quadraticCurveTo(x - 200 * s, y - 230 * s, x, y - 240 * s); ctx.quadraticCurveTo(x + 200 * s, y - 230 * s, x + 220 * s, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,30,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 14; i++) { const hx = x - 170 * s + i * 25 * s; ctx.beginPath(); ctx.moveTo(hx, y - 20 * s); ctx.lineTo(hx + 12 * s, y - (120 + (i % 3) * 40) * s); ctx.stroke(); } };

  k.axe = (x, y, s = 1, kind = 'iron', rot = 0) => { // (x,y) = bottom of the handle
    const head = { iron: '#6b7079', silver: '#dfe3e8', gold: '#f2c14e' }[kind] || '#6b7079';
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -190); ctx.stroke();
    ctx.fillStyle = vgrad(-200, -120, [shade(head, 0.25), shade(head, -0.15)]);
    ctx.beginPath(); ctx.moveTo(-6, -195); ctx.lineTo(60, -215); ctx.quadraticCurveTo(80, -170, 60, -125); ctx.lineTo(-6, -145); ctx.closePath(); ctx.fill();
    if (kind !== 'iron') { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.moveTo(40, -200); ctx.lineTo(52, -205); ctx.lineTo(46, -150); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  };
  k.glow = (x, y, r, col = '#fff2b0', a = 0.8) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hexA(col.length === 7 ? col : '#fff2b0', a)); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  k.person = (x, y, s, o = {}) => { // (x,y) = feet, faces the viewer, turned slightly by o.look. o.goddess: crown, long hair, glow, upper body only when o.half
    const t = o.t || 0, skin = o.skin || '#b57a52', m = o.mood || 'happy', g = !!o.goddess, wm = !!o.woman, gl = !!o.girl; // o.woman: long hair, saree fold, bindi; o.girl: pigtails
    const top = o.top || (g ? '#e86f9a' : '#d98a3a'), lower = o.lower || (g ? '#f4c4d6' : '#f4efe4');
    ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8) * 3 * s); ctx.scale(s, s);
    if (g) k.glow(0, -330, 360, '#fff2b0', 0.55);
    if (!o.half) { // legs + mundu
      ball(-34, -40, 26, 50, shade(skin, -0.05)); ball(34, -40, 26, 50, shade(skin, -0.05));
      ctx.fillStyle = vgrad(-260, -60, [lower, shade(lower, -0.1)]); ctx.beginPath(); ctx.moveTo(-95, -250); ctx.lineTo(95, -250); ctx.lineTo(105, -70); ctx.lineTo(-105, -70); ctx.closePath(); ctx.fill();
      if (!g) { ctx.fillStyle = '#c99a3a'; ctx.fillRect(-105, -84, 210, 10); }
    }
    if (wm) ball((o.look || 0) * 10, -478, 116, 150, '#2b1d16'); // woman's hair stays behind the shoulders
    ball(0, -330, 110, 120, top); // torso
    if (o.towel) { ctx.strokeStyle = '#f4efe4'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-60, -430); ctx.quadraticCurveTo(10, -330, 70, -240); ctx.stroke(); }
    // arms (o.armsUp raises both, o.hold puts the right hand forward)
    const up = o.armsUp ? 1 : 0, ra = o.armR ?? (o.hold ? -0.9 : 0.15), la = o.armL ?? 0.15;
    [[-1, la], [1, ra]].forEach(([sd, a]) => { ctx.save(); ctx.translate(sd * 95, -410); ctx.rotate(sd * (a - up * 2.4)); ball(0, 70, 26, 80, sd < 0 || !o.sleeve ? (g ? top : skin) : top); ball(0, 150, 24, 22, skin); ctx.restore(); });
    // head
    const hx = (o.look || 0) * 10, hy = -540;
    ball(hx, hy + 70, 30, 30, skin); // neck
    if (g) { ball(hx, hy + 40, 120, 150, '#2b1d16'); } // long hair behind
    if (gl) [-1, 1].forEach((sd) => { ball(hx + sd * 118, hy + 22 + Math.sin(t * 2.4 + sd) * 4, 36, 58, '#2b1d16', sd * -0.35); fillE(hx + sd * 98, hy - 24, 15, 15, '#e8505b'); });
    if (wm) { ctx.strokeStyle = shade(top, 0.35); ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(62, -425); ctx.quadraticCurveTo(10, -330, -70, -262); ctx.stroke(); }
    ball(hx, hy, 96, 104, skin);
    ctx.fillStyle = '#2b1d16'; ctx.beginPath(); ctx.ellipse(hx, hy - 52, 96, 58, 0, Math.PI, 0); ctx.fill();
    if (!g && !wm) { ctx.beginPath(); ctx.ellipse(hx - 70, hy - 30, 26, 40, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx + 70, hy - 30, 26, 40, -0.3, 0, Math.PI * 2); ctx.fill(); }
    const bl = o.blink === undefined ? k.blink(t, x + 6) : o.blink;
    eye(hx - 34, hy + 4, 15, o.look || 0, bl, m); eye(hx + 34, hy + 4, 15, o.look || 0, bl, m);
    if (m !== 'happy' && m !== 'idea') { brow(hx - 34, hy + 4, 15, m, -1); brow(hx + 34, hy + 4, 15, m, 1); }
    fillE(hx, hy + 30, 9, 7, shade(skin, -0.2));
    if (wm) fillE(hx, hy - 34, 7, 7, '#d9342b');
    if (!g && !wm && !gl && o.mustache !== false) { ctx.fillStyle = '#2b1d16'; ctx.beginPath(); ctx.ellipse(hx - 16, hy + 46, 18, 7, 0.2, 0, Math.PI * 2); ctx.ellipse(hx + 16, hy + 46, 18, 7, -0.2, 0, Math.PI * 2); ctx.fill(); }
    mouth(hx, hy + 62, 34, o.mouth || 0, m);
    if (g) { fillE(hx, hy - 34, 7, 7, '#d9342b'); // bindi + crown
      ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.moveTo(hx - 80, hy - 70); for (let i = 0; i <= 4; i++) { ctx.lineTo(hx - 80 + i * 40, hy - (i % 2 ? 130 : 150)); ctx.lineTo(hx - 60 + i * 40, hy - 80); } ctx.lineTo(hx + 80, hy - 70); ctx.closePath(); ctx.fill();
      fillE(hx, hy - 120, 10, 10, '#d9342b'); }
    if (o.net) k.net(o.hold ? 200 : 130, o.hold ? -330 : -270, 0.9, o.netRot ?? (o.hold ? 0.5 : 0.08));
    if (o.axe) k.axe(o.hold ? 150 : 120, o.hold ? -290 : -250, 0.9, o.axe, o.axeRot ?? (o.hold ? 0.25 : 0.1));
    ctx.restore();
  };

  k.bone = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); [[-62, -15], [-62, 15], [62, -15], [62, 15]].forEach(([a, b]) => fillE(a, b + 3, 23, 20, '#d9cba8')); ctx.fillStyle = '#d9cba8'; ctx.fillRect(-60, -11, 120, 28); [[-62, -15], [-62, 15], [62, -15], [62, 15]].forEach(([a, b]) => fillE(a, b - 1, 21, 18, '#fbf3de')); ctx.fillStyle = '#fbf3de'; ctx.fillRect(-60, -14, 120, 26); ctx.restore(); };
  k.dog = (x, y, s, o = {}) => { // (x,y) = ground under the dog, side view facing right. o.bone = size of the bone in the mouth, o.walk, o.bark 0..1, o.nod (head down, radians), o.sit
    const t = o.t || 0, fur = o.fur || '#d9a05b', light = '#fbeed6', ear = o.ear || '#8a5a34', m = o.mood || 'happy', hop = o.walk ? Math.abs(Math.sin(t * 7)) * 14 : Math.sin(t * 2) * 2;
    ctx.save(); ctx.translate(x, y - hop * s); ctx.scale(s, s);
    ctx.save(); ctx.translate(-122, -130); ctx.rotate((m === 'sad' ? 0.9 : -0.5) + Math.sin(t * (m === 'sad' ? 2 : 11)) * (m === 'sad' ? 0.05 : 0.3)); ball(-34, -18, 52, 17, fur); ball(-76, -26, 18, 15, light); ctx.restore();
    const a0 = o.walk ? Math.sin(t * 7) * 0.45 : 0;
    [[-84, a0], [-50, -a0], [56, -a0], [90, a0]].forEach(([lx, a], i) => { ctx.save(); ctx.translate(lx, -74); ctx.rotate(a); ball(0, 34, 20, 46, i % 2 ? fur : shade(fur, -0.08)); ball(5, 68, 25, 13, light); ctx.restore(); });
    ball(0, -116, 134, 66, fur); ball(64, -98, 54, 48, light); ball(-50, -142, 46, 28, ear);
    ctx.save(); ctx.translate(104, -150); ctx.rotate(o.nod || 0); ctx.translate(-104, 150);
    ctx.save(); ctx.translate(98, -150); ctx.rotate(0.5); ctx.fillStyle = '#c8453c'; ctx.beginPath(); ctx.roundRect(-48, -9, 96, 20, 10); ctx.fill(); ctx.restore(); fillE(118, -122, 11, 11, '#f2c14e');
    const hx = 140, hy = -214, bk = o.bark || 0;
    ball(hx, hy, 80, 72, fur); ball(hx + 26, hy - 20, 30, 34, light);
    if (bk > 0.08) { fillE(hx + 66, hy + 40, 40, 10 + 26 * bk, '#6b2a22'); fillE(hx + 70, hy + 50 + 12 * bk, 24, 12 * bk, '#e2747a'); }
    if (o.bone) k.bone(hx + 78, hy + 46, 0.8 * o.bone, 0.06);
    ball(hx + 64, hy + 16 - bk * 8, 60, 34, light); fillE(hx + 112, hy + 2 - bk * 8, 17, 13, '#3a271c'); fillE(hx + 107, hy - 3 - bk * 8, 5, 4, 'rgba(255,255,255,0.7)');
    if (!o.bone && bk <= 0.08) mouth(hx + 74, hy + 34, 46, 0, m);
    const bl = o.blink === undefined ? k.blink(t, x + 3) : o.blink; eye(hx + 30, hy - 20, 17, o.look ?? 0.4, bl, m); if (m !== 'happy' && m !== 'idea') brow(hx + 30, hy - 20, 17, m, -1);
    ctx.save(); ctx.translate(hx - 34, hy - 44); ctx.rotate(0.25 + Math.sin(t * (o.walk ? 7 : 2)) * 0.1); ball(-10, 42, 27, 54, ear); ctx.restore();
    ctx.restore(); ctx.restore();
  };
  k.fox = (x, y, s, o = {}) => { // (x,y) = ground under the fox, side view facing right. o.jump 0..1 (stretch up), o.fall
    const t = o.t || 0, fur = o.fur || '#e07a2e', light = o.light || '#fbe7cf', dark = '#4a2a1e', m = o.mood || 'happy';
    const lift = (o.jump || 0) * 220, str = (o.jump || 0);
    ctx.save(); ctx.translate(x, y - lift + Math.sin(t * 2) * 3 * s); ctx.scale(s, s); if (o.fall) ctx.rotate(-0.5);
    // tail
    ctx.save(); ctx.translate(-120, -90); ctx.rotate(-0.6 + Math.sin(t * 2.5) * 0.15 - str * 0.5); ball(-70, 0, 90, 38, fur); ball(-140, 0, 30, 26, light); ctx.restore();
    // legs
    const legA = str ? 0.6 : Math.sin(t * (o.walk ? 8 : 0)) * 0.3;
    [[-70, legA], [-40, -legA], [60, -legA], [90, legA]].forEach(([lx, a]) => { ctx.save(); ctx.translate(lx, -70); ctx.rotate(a + (str ? (lx > 0 ? -0.7 : 0.5) : 0)); ball(0, 40, 16, 48, fur); ball(0, 84, 16, 10, dark); ctx.restore(); });
    ctx.save(); ctx.rotate(-str * 0.5); ball(0, -110, 130, 66, fur); ball(70, -95, 52, 44, light);
    // head
    const hx = 150, hy = -190;
    [[-34, 0.15], [24, -0.1]].forEach(([dx, r]) => { ctx.save(); ctx.translate(hx + dx, hy - 50); ctx.rotate(r); ctx.fillStyle = fur; ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(0, -64); ctx.lineTo(26, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(0, -40); ctx.lineTo(12, 0); ctx.closePath(); ctx.fill(); ctx.restore(); });
    ball(hx, hy, 72, 62, fur);
    ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(hx + 10, hy + 6); ctx.quadraticCurveTo(hx + 100, hy + 10, hx + 120, hy + 26); ctx.quadraticCurveTo(hx + 60, hy + 60, hx - 10, hy + 46); ctx.closePath(); ctx.fill();
    fillE(hx + 118, hy + 22, 11, 9, dark);
    const bl = o.blink === undefined ? k.blink(t, x + 7) : o.blink;
    eye(hx + 18, hy - 14, 15, o.look ?? 0.4, bl, m); if (m !== 'happy' && m !== 'idea') brow(hx + 18, hy - 14, 15, m, 1);
    if ((o.mouth || 0) > 0.08) fillE(hx + 70, hy + 40, 22, 14 * o.mouth + 3, '#6b2a22'); else { ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + 40, hy + 40); ctx.quadraticCurveTo(hx + 70, hy + (m === 'sad' || m === 'angry' ? 30 : 50), hx + 96, hy + 38); ctx.stroke(); }
    ctx.restore();
    if (o.sweat) { ctx.fillStyle = '#8fd0f0'; [[100, -300], [190, -320]].forEach(([dx, dy], i) => { const p = (t * 0.8 + i * 0.5) % 1; ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.ellipse(dx, dy + p * 60, 8, 12, 0, 0, Math.PI * 2); ctx.fill(); }); ctx.globalAlpha = 1; }
    ctx.restore();
  };
  k.vine = (x1, x2, y, t = 0, bunches = 5) => { // grape pandal: two posts, a beam, leaves and hanging purple bunches
    ctx.fillStyle = '#7a5236'; ctx.fillRect(x1 - 14, y, 28, 1300 - y); ctx.fillRect(x2 - 14, y, 28, 1300 - y);
    ctx.fillRect(x1 - 30, y - 16, x2 - x1 + 60, 26);
    for (let i = 0; i < 16; i++) { const lx = x1 + (x2 - x1) * (i / 15), ly = y - 10 + Math.sin(i * 1.7) * 18; ball(lx, ly, 46, 34, i % 2 ? '#5f8f4a' : '#6f9f55', i * 0.5, 0.08); }
    for (let b = 0; b < bunches; b++) { const bx = x1 + 60 + (x2 - x1 - 120) * (b / Math.max(1, bunches - 1)), sw = Math.sin(t * 1.5 + b) * 6;
      for (let r = 0; r < 5; r++) for (let c = 0; c <= 4 - r; c++) { const gx = bx + sw + (c - (4 - r) / 2) * 22, gy = y + 40 + r * 22; ball(gx, gy, 13, 14, '#6a2f86', 0, 0.2); fillE(gx - 4, gy - 5, 3, 4, 'rgba(255,255,255,0.5)'); } }
  };
  k.rock = (x, y, w = 160) => { ball(x, y - w * 0.25, w * 0.6, w * 0.32, '#9b9284', 0, 0.15); };

  k.egg = (x, y, s = 1, gold = true, t = 0) => { // golden egg with sparkle
    if (gold) k.glow(x, y, 90 * s, '#ffe07a', 0.5);
    ball(x, y, 34 * s, 44 * s, gold ? '#f2c14e' : '#f7f1e4', 0, 0.25);
    fillE(x - 10 * s, y - 16 * s, 8 * s, 12 * s, 'rgba(255,255,255,0.7)');
    if (gold) { const p = (t * 1.5) % 1; ctx.globalAlpha = 1 - p; ctx.fillStyle = '#fffbe0'; [[38, -40], [-40, -20]].forEach(([dx, dy]) => { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 4 * s : 12 * s * (0.6 + p); ctx.lineTo(x + dx * s + Math.cos(a) * r, y + dy * s + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); }); ctx.globalAlpha = 1; }
  };
  k.nest = (x, y, s = 1) => { ball(x, y, 130 * s, 50 * s, '#b88a4e', 0, 0.15); ctx.strokeStyle = '#8e6534'; ctx.lineWidth = 5 * s; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(x - 120 * s + i * 30 * s, y - 20 * s); ctx.quadraticCurveTo(x - 100 * s + i * 30 * s, y + 30 * s, x - 80 * s + i * 30 * s, y - 10 * s); ctx.stroke(); } };
  k.ant = (x, y, s, o = {}) => { // (x,y) = ground under the ant, side view facing right. o.walk = legs move, o.swim = paddling
    const t = o.t || 0, col = o.col || '#8a3b22', m = o.mood || 'happy', w = o.walk || o.swim ? Math.sin(t * 14) : 0;
    ctx.save(); ctx.translate(x, y + (o.swim ? Math.sin(t * 3) * 6 * s : 0)); ctx.scale(s, s);
    ctx.strokeStyle = shade(col, -0.35); ctx.lineWidth = 7; ctx.lineCap = 'round';
    [-40, 0, 40].forEach((lx, i) => { const ph = (i % 2 ? 1 : -1) * w * 14; ctx.beginPath(); ctx.moveTo(lx * 0.6, -38); ctx.lineTo(lx + ph - 6, -14); ctx.lineTo(lx + ph, 0); ctx.stroke(); });
    ball(-62, -46, 40, 32, col); ball(0, -44, 24, 20, shade(col, 0.05));
    const hx = 48, hy = -58;
    ctx.beginPath(); [[-1, -0.4], [1, 0.3]].forEach(([sd, a]) => { ctx.moveTo(hx + 4 + sd * 8, hy - 26); ctx.quadraticCurveTo(hx + 10 + sd * 20, hy - 70 + Math.sin(t * 4 + sd) * 4, hx + 34 + sd * 14, hy - 74 + a * 10); }); ctx.stroke();
    ball(hx, hy, 34, 32, shade(col, 0.08));
    const bl = o.blink === undefined ? k.blink(t, x + 8) : o.blink;
    eye(hx + 10, hy - 6, 11, o.look ?? 0.4, bl, m);
    if (m !== 'happy' && m !== 'idea') brow(hx + 10, hy - 6, 11, m, 1);
    mouth(hx + 18, hy + 14, 18, o.mouth || 0, m);
    fillE(hx - 6, hy + 10, 7, 5, 'rgba(240,140,140,0.45)');
    ctx.restore();
  };
  k.grasshopper = (x, y, s, o = {}) => { // (x,y) = ground, side view facing right. o.fiddle = plays a tiny fiddle, o.hop 0..1, o.wet = droopy, o.food = grain in hand
    const t = o.t || 0, col = o.wet ? '#8fae6a' : '#86bf45', m = o.mood || 'happy', dk = shade(col, -0.28), sh = o.wet ? Math.sin(t * 40) * 2.5 : 0;
    ctx.save(); ctx.translate(x + sh, y - (o.hop || 0) * 220 * s); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = dk; ctx.lineWidth = 11; [[-20, -10], [22, 30]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, -50); ctx.lineTo(b - 14, -22); ctx.lineTo(b, 0); ctx.stroke(); });
    ball(-70, -66, 92, 27, col, 0.16); ball(-64, -82, 88, 17, shade(col, 0.22), 0.2); ball(10, -92, 44, 48, col);
    ctx.strokeStyle = shade(col, -0.12); ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(-34, -62); ctx.lineTo(-96, -168 + (o.hop || 0) * 60); ctx.stroke(); ctx.strokeStyle = dk; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-96, -168 + (o.hop || 0) * 60); ctx.lineTo(-122, -6); ctx.lineTo(-96, 0); ctx.stroke();
    const hx = 40, hy = -160, dr = o.wet ? 34 : 0; ctx.strokeStyle = dk; ctx.lineWidth = 6; [[-10, -1], [14, 1]].forEach(([a, q]) => { ctx.beginPath(); ctx.moveTo(hx + a, hy - 40); ctx.quadraticCurveTo(hx + a - 14, hy - 120 + dr, hx + a - 66 + q * 14, hy - 124 + dr * 2 + Math.sin(t * 5 + q) * 6); ctx.stroke(); });
    ball(hx, hy, 52, 50, shade(col, 0.06));
    const bl = o.blink === undefined ? k.blink(t, 5) : o.blink; eye(hx - 4, hy - 12, 14, o.look ?? 0.4, bl, m); eye(hx + 28, hy - 12, 14, o.look ?? 0.4, bl, m);
    if (m !== 'happy') { brow(hx - 4, hy - 12, 14, m, -1); brow(hx + 28, hy - 12, 14, m, 1); }
    mouth(hx + 14, hy + 20, 26, o.mouth || 0, m); fillE(hx - 22, hy + 14, 9, 6, 'rgba(240,140,120,0.45)');
    if (o.fiddle) { const b = Math.sin(t * 11) * 22; ball(62, -92, 34, 21, '#b5642c', -0.35); ball(88, -104, 24, 17, '#b5642c', -0.35); ctx.strokeStyle = '#5a3418'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(100, -108); ctx.lineTo(150, -128); ctx.stroke(); ctx.strokeStyle = '#f5ead2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(58 + b, -150 + b * 0.3); ctx.lineTo(92 + b, -52 + b * 0.3); ctx.stroke(); ctx.strokeStyle = dk; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(20, -104); ctx.lineTo(50, -70); ctx.lineTo(90 + b, -56 + b * 0.3); ctx.stroke(); }
    else { ctx.strokeStyle = dk; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(24, -100); ctx.lineTo(60, -76); ctx.lineTo(o.food ? 86 : 74, o.food ? -98 : -52); ctx.stroke(); if (o.food) k.grain(92, -104, 0.8); }
    ctx.restore();
  };
  k.grain = (x, y, s = 1, rot = -0.4) => { ball(x, y, 40 * s, 19 * s, '#e3b64a', rot, 0.2); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#b98a2c'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(-28 * s, 2 * s); ctx.lineTo(28 * s, 2 * s); ctx.stroke(); ctx.restore(); };
  k.rain = (t, a = 0.5, n = 70) => { ctx.strokeStyle = `rgba(215,232,245,${a})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const rx = rnd(i) * (W + 200), ry = (rnd(i + 50) * H + t * (1500 + rnd(i + 9) * 500)) % (H + 100) - 50; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 12, ry + 58); ctx.stroke(); } };
  k.mouse = (x, y, s, o = {}) => { // (x,y) = ground, standing on two legs, faces right. o.col fur, o.scarf / o.hat colour, o.walk, o.run, o.food(x,y) draws in hand, o.armsUp
    const t = o.t || 0, f = o.col || '#a98a6e', lt = '#f3e3cf', m = o.mood || 'happy', w = o.walk || o.run ? Math.sin(t * (o.run ? 22 : 11)) : 0;
    ctx.save(); ctx.translate(x, y - Math.abs(w) * 10 * s); ctx.scale(s, s); if (o.run) ctx.rotate(0.14); ctx.lineCap = 'round';
    ctx.strokeStyle = '#e0a694'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.bezierCurveTo(-120, -10, -110, -100, -160, -90 + Math.sin(t * 3) * 14); ctx.stroke();
    ball(-22 + w * 20, -8, 28, 13, '#e0a694'); ball(24 - w * 20, -8, 28, 13, '#e0a694'); ball(0, -72, 58, 68, f); ball(12, -64, 36, 50, lt);
    const hx = 12, hy = -172; ball(hx - 56, hy - 54, 42, 44, f); fillE(hx - 54, hy - 52, 27, 29, '#efb5ab'); ball(hx + 44, hy - 60, 40, 42, f); fillE(hx + 45, hy - 58, 25, 27, '#efb5ab');
    ball(hx, hy, 66, 58, f); ball(hx + 40, hy + 14, 42, 30, lt); ball(hx + 80, hy + 6, 11, 10, '#e58a8a');
    ctx.strokeStyle = 'rgba(80,50,40,0.5)'; ctx.lineWidth = 3; [-8, 2, 12].forEach((q) => { ctx.beginPath(); ctx.moveTo(hx + 52, hy + 18 + q * 0.4); ctx.lineTo(hx + 104, hy + 18 + q * 1.6); ctx.stroke(); });
    const bl = o.blink === undefined ? k.blink(t, x * 0.01) : o.blink; eye(hx - 6, hy - 12, 15, o.look ?? 0.4, bl, m); eye(hx + 36, hy - 14, 15, o.look ?? 0.4, bl, m);
    if (m !== 'happy') { brow(hx - 6, hy - 12, 15, m, -1); brow(hx + 36, hy - 14, 15, m, 1); }
    mouth(hx + 40, hy + 28, 26, o.mouth || 0, m); fillE(hx - 22, hy + 16, 11, 7, 'rgba(240,120,110,0.35)');
    if (o.scarf) { ball(6, -122, 52, 15, o.scarf); ball(-30, -98, 14, 32, shade(o.scarf, -0.1), 0.3); }
    if (o.hat) { ctx.fillStyle = o.hat; ctx.beginPath(); ctx.roundRect(hx - 40, hy - 118, 76, 58, 10); ctx.fill(); ball(hx - 2, hy - 60, 66, 12, shade(o.hat, -0.12)); ctx.fillStyle = '#f2c14e'; ctx.fillRect(hx - 40, hy - 80, 76, 11); }
    ctx.strokeStyle = shade(f, -0.08); ctx.lineWidth = 20; const up = o.armsUp ? 1 : 0; ctx.beginPath(); ctx.moveTo(-36, -100); ctx.lineTo(-62 - up * 6, -66 - up * 92 + w * 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(36, -100); ctx.lineTo(74, -84 - up * 80 - w * 10); ctx.stroke(); ball(76, -84 - up * 80 - w * 10, 13, 12, '#e0a694'); if (o.food) o.food(92, -96);
    ctx.restore();
  };
  k.cat = (x, y, s, o = {}) => { // friendly round cat, (x,y) = ground, sitting, faces the viewer/right. o.col, o.sleep, o.paw 0..1, o.mouth
    const t = o.t || 0, f = o.col || '#e8a04c', dk = shade(f, -0.18), lt = '#fbeedb', m = o.mood || 'happy', br = Math.sin(t * 2) * 3;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
    ctx.strokeStyle = f; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-90, -40); ctx.bezierCurveTo(-210, -30, -190, -170, -150, -190 + Math.sin(t * 2.4) * 16); ctx.stroke();
    ball(0, -110, 112, 118 + br, f); ball(6, -92, 66, 84, lt); [[-1, 0], [1, 1]].forEach(([q]) => ball(q * 62, -20, 46, 26, f));
    const hx = 8, hy = o.sleep ? -222 + br : -268 + br; [[-1], [1]].forEach(([q]) => { ctx.fillStyle = dk; ctx.beginPath(); ctx.moveTo(hx + q * 30, hy - 72); ctx.lineTo(hx + q * 84, hy - 136); ctx.lineTo(hx + q * 100, hy - 34); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f0b2a4'; ctx.beginPath(); ctx.moveTo(hx + q * 48, hy - 72); ctx.lineTo(hx + q * 78, hy - 108); ctx.lineTo(hx + q * 88, hy - 50); ctx.closePath(); ctx.fill(); });
    ball(hx, hy, 114, 94, f); ctx.strokeStyle = dk; ctx.lineWidth = 11; [-24, 0, 24].forEach((q) => { ctx.beginPath(); ctx.moveTo(hx + q, hy - 86); ctx.lineTo(hx + q * 0.8, hy - 58); ctx.stroke(); });
    ball(hx - 22, hy + 34, 36, 28, lt); ball(hx + 22, hy + 34, 36, 28, lt); ball(hx, hy + 16, 13, 10, '#e58a8a');
    const bl = o.sleep ? 1 : o.blink === undefined ? k.blink(t, 3) : o.blink; eye(hx - 44, hy - 10, 23, o.look || 0, bl, m); eye(hx + 44, hy - 10, 23, o.look || 0, bl, m); if (!o.sleep && m !== 'happy') { brow(hx - 44, hy - 10, 23, m, -1); brow(hx + 44, hy - 10, 23, m, 1); }
    mouth(hx, hy + 40, 34, o.mouth || 0, o.sleep ? 'happy' : m); ctx.strokeStyle = 'rgba(90,60,40,0.45)'; ctx.lineWidth = 4; [-1, 1].forEach((q) => [-8, 8].forEach((e) => { ctx.beginPath(); ctx.moveTo(hx + q * 52, hy + 30 + e * 0.5); ctx.lineTo(hx + q * 126, hy + 26 + e * 1.8); ctx.stroke(); }));
    const pw = o.paw || 0; ball(-34, -30, 24, 34, lt); ctx.strokeStyle = f; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(56, -120); ctx.lineTo(56 + pw * 70, -40 - pw * 150); ctx.stroke(); ball(56 + pw * 72, -34 - pw * 158, 27, 25, lt);
    ctx.restore();
  };
  k.kappa = (x, y, s = 1) => { ball(x, y, 62 * s, 24 * s, '#8a5a3a', -0.15, 0.2); ball(x + 34 * s, y - 5 * s, 24 * s, 22 * s, '#fbf5e6', -0.15, 0.06); };
  k.cake = (x, y, s = 1) => { ctx.fillStyle = '#7a4526'; ctx.beginPath(); ctx.roundRect(x - 85 * s, y - 95 * s, 170 * s, 95 * s, 16 * s); ctx.fill(); ctx.fillStyle = '#fbf0e0'; ctx.beginPath(); ctx.roundRect(x - 85 * s, y - 104 * s, 170 * s, 38 * s, 18 * s); ctx.fill(); [-50, 0, 50].forEach((q) => ball(x + q * s, y - 112 * s, 14 * s, 14 * s, '#e0343f')); };
  k.dove = (x, y, s, o = {}) => { // (x,y) = body centre, faces right. o.fly flaps wings
    const t = o.t || 0, col = '#c9ccd6', m = o.mood || 'happy', flap = o.fly ? Math.sin(t * 10 + (o.ph || 0)) : 0;
    ctx.save(); ctx.translate(x, y + (o.fly ? 0 : Math.sin(t * 2) * 2 * s)); ctx.scale(s, s);
    ctx.fillStyle = shade(col, -0.15); ctx.beginPath(); ctx.moveTo(-60, -5); ctx.lineTo(-130, -30); ctx.lineTo(-135, 18); ctx.closePath(); ctx.fill();
    if (!o.fly) { ctx.strokeStyle = '#d9776a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-6, 40); ctx.lineTo(-10, 62); ctx.moveTo(14, 40); ctx.lineTo(12, 62); ctx.stroke(); }
    ball(0, 0, 76, 50, col); ball(28, 12, 40, 30, '#e8dfe6');
    if (o.fly) { ctx.save(); ctx.translate(-10, -10); ctx.rotate(-0.4 - flap * 0.8); ball(-40, 0, 80, 26, shade(col, 0.1)); ctx.restore(); }
    else ball(-16, -6, 52, 30, shade(col, -0.06), -0.2);
    const hx = 64, hy = -40;
    ball(hx, hy, 36, 34, shade(col, 0.06));
    ball(hx - 6, hy + 26, 26, 12, '#9fc7b4', 0, 0.1);
    ctx.fillStyle = '#e0a36a'; ctx.beginPath(); ctx.moveTo(hx + 30, hy - 2); ctx.lineTo(hx + 56, hy + 6); ctx.lineTo(hx + 30, hy + 12); ctx.closePath(); ctx.fill();
    if (o.leaf) k.leaf(hx + 62, hy + 8, 0.5, 0.4);
    const bl = o.blink === undefined ? k.blink(t, x + 9) : o.blink;
    eye(hx + 8, hy - 6, 11, o.look ?? 0.4, bl, m);
    if (m !== 'happy' && m !== 'idea') brow(hx + 8, hy - 6, 11, m, 1);
    if ((o.mouth || 0) > 0.1) fillE(hx + 38, hy + 12, 10, 5 * o.mouth, '#6b2a22');
    fillE(hx - 6, hy + 8, 9, 6, 'rgba(240,140,150,0.4)');
    ctx.restore();
  };
  k.leaf = (x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = vgrad(-40, 40, ['#8fc25a', '#5f9a3a']); ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(0, -70, 110, 0); ctx.quadraticCurveTo(0, 70, -110, 0); ctx.fill(); ctx.strokeStyle = '#4c7f2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(100, 0); ctx.stroke(); ctx.restore(); };
  k.net = (x, y, s = 1, rot = 0) => { // butterfly-style net on a pole, (x,y) = hand
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.strokeStyle = '#7a5236'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -300); ctx.stroke();
    ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 8; ell(0, -380, 80, 80); ctx.stroke();
    ctx.strokeStyle = 'rgba(240,235,220,0.85)'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 22, -380 - Math.sqrt(6400 - i * i * 484)); ctx.lineTo(i * 22, -380 + Math.sqrt(6400 - i * i * 484)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-Math.sqrt(6400 - i * i * 484), -380 + i * 22); ctx.lineTo(Math.sqrt(6400 - i * i * 484), -380 + i * 22); ctx.stroke(); }
    ctx.restore();
  };
  k.sheep = (x, y, s, o = {}) => { // (x,y) = ground, side view facing right. o.run = legs move + bounce
    const t = o.t || 0, m = o.mood || 'happy', r = o.run ? Math.sin(t * 16 + (o.ph || 0)) : 0;
    ctx.save(); ctx.translate(x, y - (o.run ? Math.abs(r) * 14 : 0)); ctx.scale(s, s);
    ctx.strokeStyle = '#4a3a34'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    [[-50, 1], [-20, -1], [30, 1], [60, -1]].forEach(([lx, sg]) => { ctx.beginPath(); ctx.moveTo(lx, -50); ctx.lineTo(lx + sg * r * 18, 0); ctx.stroke(); });
    const wool = '#f6f2ea';
    [[-60, -80, 46], [-20, -100, 52], [30, -98, 50], [62, -76, 40], [-30, -62, 44], [24, -60, 44]].forEach(([dx, dy, rr], i) => ball(dx, dy, rr, rr * 0.9, i % 2 ? wool : shade(wool, -0.04), 0, 0.12));
    const hx = 104, hy = -104;
    ball(hx - 14, hy - 26, 18, 10, '#4a3a34', -0.5);
    ball(hx, hy, 34, 40, '#5b4a44'); ball(hx - 8, hy - 34, 26, 16, wool);
    const bl = o.blink === undefined ? k.blink(t, x + 11) : o.blink;
    eye(hx + 8, hy - 6, 10, o.look ?? 0.4, bl, m);
    if (m !== 'happy' && m !== 'idea') brow(hx + 8, hy - 6, 10, m, 1);
    mouth(hx + 14, hy + 22, 16, o.mouth || 0, m);
    ctx.restore();
  };
  k.wolf = (x, y, s, o = {}) => { // friendly-cartoon grey wolf, side view facing right, no teeth. o.walk
    const t = o.t || 0, fur = '#8d96a3', light = '#d9dde3', m = o.mood || 'sly', w = o.walk ? Math.sin(t * 9) : 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.translate(-110, -110); ctx.rotate(-0.6 + Math.sin(t * 2) * 0.1); ball(-50, 0, 70, 26, fur); ball(-100, 0, 24, 18, light); ctx.restore();
    [[-70, 1], [-30, -1], [50, 1], [86, -1]].forEach(([lx, sg]) => ball(lx + sg * w * 10, -36, 18, 40, shade(fur, -0.06)));
    ball(0, -110, 120, 66, fur); ball(30, -90, 70, 40, light);
    const hx = 130, hy = -190;
    [[-30, -0.2], [12, 0.2]].forEach(([dx, r]) => { ctx.save(); ctx.translate(hx + dx, hy - 50); ctx.rotate(r); ctx.fillStyle = shade(fur, -0.1); ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(0, -50); ctx.lineTo(22, 10); ctx.closePath(); ctx.fill(); ctx.restore(); });
    ball(hx, hy, 66, 58, fur);
    ball(hx + 56, hy + 16, 46, 26, light); fillE(hx + 98, hy + 8, 12, 10, '#3a2f2a');
    const bl = o.blink === undefined ? k.blink(t, x + 12) : o.blink;
    eye(hx + 10, hy - 14, 13, o.look ?? 0.5, bl, m);
    if (m !== 'happy' && m !== 'idea') brow(hx + 10, hy - 14, 13, m, 1);
    mouth(hx + 60, hy + 30, 22, o.mouth || 0, m);
    ctx.restore();
  };
  k.vada = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ball(0, 0, 34, 30, '#c8842e', 0, 0.25); fillE(0, -2, 10, 9, '#6b4a2a'); fillE(-12, -12, 6, 4, 'rgba(255,240,200,0.6)'); ctx.restore(); };
  k.crow = (x, y, s, o = {}) => { // (x,y) = body centre, faces right. o.fly, o.food (vada in beak), o.sing (beak open), o.foot (vada under foot)
    const t = o.t || 0, col = '#3a3d47', m = o.mood || 'happy', flap = o.fly ? Math.sin(t * 10 + (o.ph || 0)) : 0;
    ctx.save(); ctx.translate(x, y + (o.fly ? 0 : Math.sin(t * 2) * 2 * s)); ctx.scale(s, s);
    ctx.fillStyle = shade(col, -0.2); ctx.beginPath(); ctx.moveTo(-60, -5); ctx.lineTo(-135, -25); ctx.lineTo(-130, 22); ctx.closePath(); ctx.fill();
    if (!o.fly) { ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-6, 40); ctx.lineTo(-10, 62); ctx.moveTo(14, 40); ctx.lineTo(12, 62); ctx.stroke(); }
    if (o.foot) k.vada(20, 52, 0.8);
    ball(0, 0, 76, 52, col); ball(26, 14, 40, 28, '#8a8f9c');
    if (o.fly) { ctx.save(); ctx.translate(-10, -10); ctx.rotate(-0.4 - flap * 0.8); ball(-40, 0, 80, 26, shade(col, 0.1)); ctx.restore(); }
    else ball(-16, -6, 54, 32, shade(col, -0.08), -0.2);
    const hx = 64, hy = -42, op = o.sing ? 0.6 + 0.4 * Math.abs(Math.sin(t * 8)) : 0;
    ball(hx, hy, 38, 36, shade(col, 0.05));
    ctx.fillStyle = '#2a2622';
    ctx.save(); ctx.translate(hx + 30, hy + 2); ctx.rotate(-op * 0.35); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(44, 2); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(hx + 30, hy + 8); ctx.rotate(op * 0.35); ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(38, 2); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.restore();
    if (o.food) k.vada(hx + 66, hy + 6, 0.7);
    const bl = o.blink === undefined ? k.blink(t, x + 13) : o.blink;
    eye(hx + 8, hy - 8, 12, o.look ?? 0.4, bl, m);
    if (m !== 'happy' && m !== 'idea') brow(hx + 8, hy - 8, 12, m, 1);
    fillE(hx - 6, hy + 10, 9, 6, 'rgba(240,140,150,0.35)');
    ctx.restore();
  };
  k.parrot = (x, y, s, o = {}) => { // green parrot, (x,y) = feet on a perch, faces right. o.mouth 0..1, o.flap raises the wings
    const t = o.t || 0, col = '#4fae4a', m = o.mood || 'happy', op = o.mouth || 0;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 3 * s); ctx.scale(s, s);
    ctx.save(); ctx.rotate(0.16); ball(-38, 58, 20, 100, '#2f8a5a'); ball(-16, 50, 15, 84, '#3f9fc0'); ctx.restore();
    ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(-16, 6); ctx.moveTo(18, -14); ctx.lineTo(18, 6); ctx.stroke();
    ball(0, -82, 64, 84, col); ball(18, -70, 40, 58, '#a5d86a');
    const f = o.flap ? 0.9 + Math.sin(t * 12) * 0.5 : 0.12; ctx.save(); ctx.translate(-26, -126); ctx.rotate(f); ball(0, 56, 30, 68, shade(col, -0.15)); ctx.restore();
    const hx = 14, hy = -188; ball(hx, hy, 60, 56, shade(col, 0.06));
    ctx.strokeStyle = '#e8505b'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(hx - 4, hy + 40, 48, 18, 0, 0.1, Math.PI - 0.1); ctx.stroke();
    ctx.fillStyle = '#b8322f'; ctx.save(); ctx.translate(hx + 48, hy + 12); ctx.rotate(op * 0.5); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(20, 2, 14, 26); ctx.quadraticCurveTo(-6, 24, -12, 8); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#e2483d'; ctx.save(); ctx.translate(hx + 46, hy - 4); ctx.rotate(-op * 0.25); ctx.beginPath(); ctx.moveTo(-8, -18); ctx.quadraticCurveTo(46, -16, 36, 32); ctx.quadraticCurveTo(22, 10, -10, 14); ctx.closePath(); ctx.fill(); ctx.restore();
    eye(hx + 14, hy - 12, 17, o.look ?? 0.3, o.blink === undefined ? k.blink(t, x + 3) : o.blink, m);
    ctx.restore();
  };
  k.sunny = (x, y, s = 1, o = {}) => { // sun character: o.warm 0..1 (bigger rays), mouth, mood, look
    const t = o.t || 0, w = o.warm || 0; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 6 * s); ctx.scale(s, s); k.glow(0, 0, 330 + 160 * w, '#ffe9a0', 0.45 + 0.35 * w);
    ctx.save(); ctx.rotate(t * 0.25); ctx.fillStyle = '#f7b733'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); const l = 186 + (i % 2) * 18 + 34 * w + Math.sin(t * 4 + i) * 5; ctx.beginPath(); ctx.moveTo(-24, -132); ctx.quadraticCurveTo(0, -l - 14, 24, -132); ctx.fill(); } ctx.restore();
    ball(0, 0, 138, 138, '#ffcf4a', 0, 0.16); fillE(-76, 34, 28, 19, 'rgba(240,120,70,0.45)'); fillE(76, 34, 28, 19, 'rgba(240,120,70,0.45)');
    const bl = k.blink(t, 3), m = o.mood || 'happy'; eye(-44, -14, 19, o.look || 0, bl, m); eye(44, -14, 19, o.look || 0, bl, m); mouth(0, 48, 56, o.mouth || 0, m); ctx.restore(); };
  k.windy = (x, y, s = 1, o = {}) => { // wind character (a cloud with a face): o.blow 0..1 puffs cheeks and sends streaks along o.dir, mouth, mood, look
    const t = o.t || 0, b = o.blow || 0; ctx.save(); ctx.translate(x + (b ? Math.sin(t * 38) * 3 * b : 0), y + Math.sin(t * 1.9) * 8 * s); ctx.scale(s, s);
    [[-150, 30, 74], [150, 26, 78], [-86, -66, 88], [70, -78, 98], [-6, 40, 130], [96, 50, 88], [-100, 56, 84]].forEach(([dx, dy, r]) => ball(dx, dy, r, r * 0.88, '#a9c3dc', 0, 0.1)); ball(0, 0, 150, 116, '#b9d0e6', 0, 0.08);
    const bl = k.blink(t, 1), m = o.mood || 'happy', c = 1 + 0.45 * b; fillE(-80, 34, 30 * c, 24 * c, 'rgba(230,130,140,0.45)'); fillE(80, 34, 30 * c, 24 * c, 'rgba(230,130,140,0.45)');
    eye(-46, -16, 19, o.look || 0, b > 0.5 ? 0.6 : bl, m); eye(46, -16, 19, o.look || 0, b > 0.5 ? 0.6 : bl, m); if (m !== 'happy') { brow(-46, -16, 19, m, -1); brow(46, -16, 19, m, 1); }
    if (b > 0.3) { fillE(0, 50, 22, 24, '#5a3a4a'); fillE(0, 54, 13, 14, '#8a5a68'); } else mouth(0, 46, 52, o.mouth || 0, m); ctx.restore();
    if (b > 0) { const a = o.dir ?? 0.9; ctx.save(); ctx.translate(x, y + 50 * s); ctx.rotate(a); ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const p = (t * 1.5 + i / 9) % 1, off = (rnd(i) - 0.5) * (120 + 460 * p); ctx.strokeStyle = `rgba(255,255,255,${0.75 * b * Math.sin(p * Math.PI)})`; ctx.lineWidth = 9; const sx = 60 + p * 900; ctx.beginPath(); ctx.moveTo(sx, off); ctx.quadraticCurveTo(sx + 70, off - 26, sx + 150, off + 4); ctx.stroke(); } ctx.restore(); } };
  k.appam = (x, y, s = 1) => { ball(x, y, 36 * s, 28 * s, '#8a4f24', 0, 0.3); fillE(x - 10 * s, y - 9 * s, 10 * s, 6 * s, 'rgba(255,220,170,0.4)'); };
  k.coins = (x, y, n = 6, s = 1) => { for (let i = 0; i < n; i++) { ball(x + (i % 3 - 1) * 40 * s, y - Math.floor(i / 3) * 14 * s, 26 * s, 10 * s, '#f2c14e', 0, 0.2); } };

  // ---------- cards ----------
  k.title = (s, sub, t, t0 = 0, y = 760) => {
    const a = prog(t, t0, t0 + 0.6);
    k.with({ a, y: (1 - a) * 30 }, () => {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let fs = 112; ctx.font = `800 ${fs}px 'Baloo Chettan 2'`; while (ctx.measureText(s).width > 940 && fs > 50) { fs -= 4; ctx.font = `800 ${fs}px 'Baloo Chettan 2'`; } ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(70,40,20,0.55)'; ctx.lineJoin = 'round'; ctx.strokeText(s, 540, y); ctx.fillStyle = '#fff6e3'; ctx.fillText(s, 540, y);
      if (sub) { ctx.font = "700 46px 'Baloo Chettan 2'"; ctx.lineWidth = 10; ctx.strokeText(sub, 540, y + 100); ctx.fillStyle = '#ffd98a'; ctx.fillText(sub, 540, y + 100); }
    });
  };
  k.panel = (x, y, w, h, t, t0, fn) => { // paper card like the reference's documents
    const a = prog(t, t0, t0 + 0.5, E.back);
    k.with({ a: clamp(a), scale: 0.85 + 0.15 * a, cx: x + w / 2, cy: y + h / 2 }, () => {
      ctx.save(); ctx.shadowColor = 'rgba(60,35,15,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
      ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fillStyle = vgrad(y, y + h, ['#fbf4e4', '#efe3c8']); ctx.fill(); ctx.restore();
      fn(x, y, w, h);
    });
  };
  k.text = (s, x, y, o = {}) => { ctx.font = `${o.weight || 800} ${o.size || 56}px ${o.fam === 'ui' ? "'Noto Sans Malayalam', 'Baloo Chettan 2', sans-serif" : "'Baloo Chettan 2'"}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.color || '#4a2e1c'; ctx.fillText(s, x, y); };
  return k;
}

// ---------- captions: lower middle, current chunk, spoken words white, coming words dim ----------
function wrapWords(words, maxW) {
  const lines = [[]]; let w = 0; const sp = ctx.measureText(' ').width;
  for (const wd of words) { const ww = ctx.measureText(wd.w).width; if (lines[lines.length - 1].length && w + sp + ww > maxW) { lines.push([]); w = 0; } lines[lines.length - 1].push({ ...wd, ww }); w += (w ? sp : 0) + ww; }
  return lines;
}
function captions(t, chunks, y0) {
  const c = chunks.find((ch) => t >= ch.s - 0.05 && t < ch.e + 0.25); if (!c) return;
  ctx.save(); ctx.font = "800 58px 'Noto Sans Malayalam'"; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const lines = wrapWords(c.words, 900), sp = ctx.measureText(' ').width, lh = 84;
  const fade = prog(t, c.s - 0.05, c.s + 0.12) * (1 - prog(t, c.e + 0.05, c.e + 0.25));
  lines.forEach((ln, i) => {
    const tw = ln.reduce((a, w) => a + w.ww, 0) + sp * (ln.length - 1); let x = 540 - tw / 2; const y = y0 + i * lh - (lines.length - 1) * lh / 2;
    for (const w of ln) {
      const on = prog(t, w.s - 0.04, w.s + 0.1);
      ctx.globalAlpha = fade * (0.42 + 0.58 * on);
      ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(40,22,10,0.55)'; ctx.strokeText(w.w, x, y);
      ctx.fillStyle = on > 0.5 && w.hot ? '#ffd166' : '#ffffff'; ctx.fillText(w.w, x, y); x += w.ww + sp;
    }
  });
  ctx.restore();
}
function vignette(warm = 0.5, capY = 1410) {
  const g = ctx.createRadialGradient(540, 900, 520, 540, 960, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(40,20,5,${warm})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // caption bed: soft dark band so white text always reads
  const cy = capY; const b = ctx.createLinearGradient(0, cy - 230, 0, cy + 230); b.addColorStop(0, 'rgba(30,15,5,0)'); b.addColorStop(0.5, 'rgba(30,15,5,0.22)'); b.addColorStop(1, 'rgba(30,15,5,0)'); ctx.fillStyle = b; ctx.fillRect(0, cy - 230, W, 460);
}

async function main() {
  const [script, timing, mod] = await Promise.all([
    fetch('/p/script.json').then((r) => r.json()),
    fetch('/p/timing.json').then((r) => r.json()),
    import('/p/scenes.js'),
  ]);
  await Promise.all(["800 58px 'Noto Sans Malayalam'", "700 40px 'Noto Sans Malayalam'", "800 100px 'Baloo Chettan 2'", "700 40px 'Baloo Chettan 2'"].map((f) => document.fonts.load(f, 'നമ Aa1')));
  const k = makeKit();
  const scenes = mod.default(k);
  const beats = timing.beats;
  for (const b of beats) if (!scenes[b.id]) throw new Error(`scenes.js has no scene for beat "${b.id}"`);
  const capY = (script.style && script.style.captionY) || 1410;
  let current = beats[0];
  const find = (word, nth, key) => { const q = word.toLowerCase(); const hits = current.words.filter((w) => w.w.toLowerCase().includes(q)); if (!hits[nth]) throw new Error(`k.at("${word}"): beat ${current.id} doesn't say that. Its words: ${current.words.map((w) => w.w).join(' ')}`); return hits[nth][key] - current.start; };
  k.at = (w, n = 0) => find(w, n, 's'); k.atEnd = (w, n = 0) => find(w, n, 'e');
  // mouth flap from word timings of the current beat (open on syllable rhythm while a word is being said)
  k.talk = (lt) => { const T = current.start + lt; const w = current.words.find((x) => T >= x.s && T < x.e); if (!w) return 0; return 0.25 + 0.75 * Math.abs(Math.sin((T - w.s) * 15)); };
  const draw = (beat, local, d) => {
    ctx.save(); const z = 1 + 0.06 * prog(local, 0, d + 0.5, E.inOut); const fy = (script.style && script.style.focusY) || 900;
    ctx.translate(540, fy); ctx.scale(z, z); ctx.translate(-540, -fy);
    current = beat; scenes[beat.id](k, local, d); ctx.restore(); ctx.globalAlpha = 1; ctx.filter = 'none';
  };
  const XF = 0.4;
  window.seek = (t) => {
    const last = beats[beats.length - 1];
    const bi = t >= last.end ? beats.length - 1 : Math.max(0, beats.findIndex((b) => t >= b.start && t < b.end));
    const beat = beats[bi], d = beat.end - beat.start, local = clamp(t - beat.start, 0, d + 2);
    ctx.setTransform(dsf, 0, 0, dsf, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    ctx.fillStyle = '#f3e3c6'; ctx.fillRect(0, 0, W, H);
    const sameSet = (scenes[beat.id].cut === false);
    if (bi > 0 && local < XF && !sameSet) { // soft dissolve from the previous beat
      const pb = beats[bi - 1]; draw(pb, pb.end - pb.start + local, pb.end - pb.start);
      ctx.save(); ctx.globalAlpha = prog(local, 0, XF, E.inOut); draw(beat, local, d); ctx.restore();
    } else draw(beat, local, d);
    current = beat;
    vignette((script.style && script.style.vignette) || 0.45, capY);
    captions(t, timing.chunks, capY);
    const fin = timing.duration - t; if (fin < 0.5) { ctx.fillStyle = `rgba(20,10,4,${(1 - fin / 0.5) * 0.9})`; ctx.fillRect(0, 0, W, H); }
  };
  window.seek(0);
  window.__ready = true;
}
main().catch((e) => { window.__error = String(e.stack || e); console.error(e); });
