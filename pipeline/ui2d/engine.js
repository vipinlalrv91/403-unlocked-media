// ui2d: flat 2D "UI explainer" motion graphics for 403 UNLOCKED (dark background, kinetic top headline,
// UI cards / code / phone mockups, accent highlights, connector lines, step pill, pixel padlock mascot).
// Every frame is a pure function of time: window.seek(t) draws frame t. Scenes live in <project>/scenes.js:
//   export default (ui) => ({ b1(ui, t, d) { ...draw with ui helpers... }, b2 ... })
// t = seconds into the beat, d = beat length. ui.at('word') = when that word is spoken (seconds into the beat).
const W = 1080, H = 1920;
const dsf = Number(new URLSearchParams(location.search).get('dsf') || 1);
const cv = document.getElementById('c');
cv.width = W * dsf; cv.height = H * dsf;
const ctx = cv.getContext('2d');

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = {
  out: (x) => 1 - Math.pow(1 - x, 3),
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back: (x) => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  lin: (x) => x,
};
const prog = (t, a, b, e = E.out) => e(clamp((t - a) / Math.max(1e-6, b - a)));
const lerp = (a, b, k) => a + (b - a) * k;
const isLatin = (s) => /[A-Za-z0-9]/.test(s) && !/[ഀ-ൿ]/.test(s);
// deterministic pseudo random
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function makeUI(accent) {
  const AC = accent;
  const ui = {
    W, H, ctx, E, prog, lerp, clamp, AC,
    C: { bg: '#0a0b0d', card: '#16181b', card2: '#1d2024', line: '#2b2f35', text: '#e9edf2', dim: '#7d8590', faint: '#4a5058',
         key: '#6cb6ff', str: AC, red: '#ff6b5b', amber: '#ffb547', blue: '#6cb6ff', ok: AC },
    at: () => 0, atEnd: () => 0,
  };
  // alpha/offset/blur for an element entering at t0
  ui.enter = (t, t0, dur = 0.45) => { const k = prog(t, t0, t0 + dur); return { k, a: k, y: (1 - k) * 46, blur: (1 - k) * 10 }; };
  ui.with = (o, fn) => { // o: {a, y, x, blur, scale, cx, cy}
    if (o.a !== undefined && o.a <= 0.001) return;
    ctx.save();
    if (o.a !== undefined) ctx.globalAlpha *= o.a;
    if (o.blur > 0.3) ctx.filter = `blur(${o.blur.toFixed(1)}px)`;
    ctx.translate(o.x || 0, o.y || 0);
    if (o.scale !== undefined && o.scale !== 1) { ctx.translate(o.cx || 0, o.cy || 0); ctx.scale(o.scale, o.scale); ctx.translate(-(o.cx || 0), -(o.cy || 0)); }
    fn(); ctx.restore();
  };
  ui.font = (size, weight = 600, fam = 'Inter') => `${weight} ${size}px ${fam === 'mono' ? "'JetBrains Mono'" : "'Inter'"}, 'Noto Sans Malayalam', sans-serif`;
  ui.text = (s, x, y, o = {}) => {
    ctx.font = o.mal ? `${o.weight || 700} ${o.size || 34}px 'Inter', 'Noto Sans Malayalam', sans-serif` : ui.font(o.size || 34, o.weight || 600, o.fam);
    ctx.fillStyle = o.color || ui.C.text; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.fillText(s, x, y); return ctx.measureText(s).width;
  };
  ui.typed = (s, t, t0, cps = 22) => s.slice(0, Math.max(0, Math.floor((t - t0) * cps)));
  ui.caret = (x, y, h, t) => { if (Math.floor(t * 2.2) % 2 === 0) { ctx.fillStyle = AC; ctx.fillRect(x + 4, y - h / 2, 4, h); } };

  // Card / window. kind: 'file' | 'term' | 'app' | 'none'. light = white doc card.
  ui.card = (x, y, w, h, o, body) => {
    const e = ui.enter(o.t, o.t0 ?? 0, o.dur ?? 0.5);
    ui.with({ a: e.a, y: e.y, blur: e.blur }, () => {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
      rr(x, y, w, h, 22); ctx.fillStyle = o.light ? '#f3f4ef' : ui.C.card; ctx.fill(); ctx.restore();
      if (o.glow) { ctx.save(); ctx.shadowColor = AC; ctx.shadowBlur = 40 * o.glow; rr(x, y, w, h, 22); ctx.strokeStyle = AC; ctx.globalAlpha *= o.glow; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
      rr(x, y, w, h, 22); ctx.strokeStyle = o.light ? '#d9dbd2' : ui.C.line; ctx.lineWidth = 2; ctx.stroke();
      let top = y;
      if (o.title !== undefined) {
        ctx.save(); rr(x, y, w, h, 22); ctx.clip(); ctx.fillStyle = o.light ? '#e8eae2' : ui.C.card2; ctx.fillRect(x, y, w, 70); ctx.restore();
        ctx.fillStyle = o.light ? '#d9dbd2' : ui.C.line; ctx.fillRect(x, y + 70, w, 2);
        let tx = x + 28;
        if (o.kind === 'term') { [ui.C.red, ui.C.amber, AC].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 32 + i * 30, y + 35, 9, 0, 7); ctx.fill(); }); tx = x + 130; }
        else if (o.kind === 'app') { rr(x + 24, y + 19, 32, 32, 9); ctx.fillStyle = AC; ctx.fill(); tx = x + 72; }
        else if (o.kind !== 'none') { ctx.strokeStyle = o.light ? '#555' : '#9aa2ad'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 28, y + 20); ctx.lineTo(x + 44, y + 20); ctx.lineTo(x + 52, y + 28); ctx.lineTo(x + 52, y + 50); ctx.lineTo(x + 28, y + 50); ctx.closePath(); ctx.stroke(); tx = x + 66; }
        ui.text(o.title, tx, y + 36, { size: 28, weight: 500, fam: 'mono', color: o.light ? '#333' : '#cfd5dc' });
        top = y + 72;
      }
      if (body) { ctx.save(); rr(x, top, w, h - (top - y), 22); ctx.clip(); body(x, top, w, h - (top - y), e.k); ctx.restore(); }
    });
  };
  // Code lines: lines = [[ [text, kind], ... ], ...]; kinds: key, val, com, str, red, dim. o.reveal(i) -> alpha
  ui.code = (x, y, lines, o = {}) => {
    const lh = o.lh || 56, size = o.size || 34;
    lines.forEach((ln, i) => {
      const a = o.t === undefined ? 1 : prog(o.t, (o.t0 || 0) + i * (o.step ?? 0.18), (o.t0 || 0) + i * (o.step ?? 0.18) + 0.3);
      if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; let cx = x;
      for (const [s, k] of ln) {
        const col = { key: ui.C.key, val: ui.C.text, com: '#5c636c', str: AC, red: ui.C.red, dim: ui.C.dim, amber: ui.C.amber }[k] || ui.C.text;
        cx += ui.text(s, cx, y + i * lh, { size, weight: 500, fam: 'mono', color: col });
      }
      ctx.restore();
    });
  };
  // highlight bar wiping in (lime tint + left border)
  ui.hl = (x, y, w, h, t, t0, dur = 0.45, col = AC) => {
    const k = prog(t, t0, t0 + dur); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= 0.22; rr(x, y, w * k, h, 8); ctx.fillStyle = col; ctx.fill(); ctx.restore();
    ctx.save(); rr(x, y, w * k, h, 8); ctx.strokeStyle = col; ctx.globalAlpha *= 0.55; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    ctx.fillStyle = col; ctx.fillRect(x, y, 5, h);
  };
  // glowing sweep line moving across
  ui.sweep = (x, y, w, t, t0, dur = 0.9) => {
    const k = (t - t0) / dur; if (k < 0 || k > 1.3) return;
    const cx = x + w * k; const g = ctx.createLinearGradient(cx - 260, 0, cx + 40, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.85, AC); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.shadowColor = AC; ctx.shadowBlur = 18; ctx.fillStyle = g; ctx.globalAlpha *= clamp(1.3 - k); ctx.fillRect(Math.max(x, cx - 260), y - 2, Math.min(300, x + w - Math.max(x, cx - 260)), 4); ctx.restore();
  };
  // lime outlined chip with small square icon
  ui.chip = (x, y, s, o = {}) => {
    const t0 = o.t0 ?? 0, k = o.t === undefined ? 1 : prog(o.t, t0, t0 + 0.35, E.back);
    if (k <= 0.001) return { w: 0 };
    const size = o.size || 28; ctx.font = ui.font(size, 700, o.mono ? 'mono' : 'Inter');
    const tw = ctx.measureText(s).width, w = tw + (o.icon === false ? 40 : 76), h = size + 26;
    ui.with({ scale: k, cx: x + (o.align === 'center' ? 0 : w / 2), cy: y }, () => {
      const bx = o.align === 'center' ? x - w / 2 : x;
      ctx.save(); ctx.shadowColor = o.color || AC; ctx.shadowBlur = o.glow === false ? 0 : 22;
      rr(bx, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill ? (o.color || AC) : 'rgba(10,11,13,0.92)'; ctx.fill(); ctx.restore();
      rr(bx, y - h / 2, w, h, h / 2); ctx.strokeStyle = o.color || AC; ctx.lineWidth = 3; ctx.stroke();
      let tx = bx + 20;
      if (o.icon !== false) { rr(bx + 16, y - 14, 28, 28, 7); ctx.fillStyle = o.fill ? '#0a0b0d' : (o.color || AC); ctx.fill(); ui.text(o.icon || '', bx + 30, y + 1, { size: 18, weight: 800, align: 'center', color: o.fill ? (o.color || AC) : '#0a0b0d' }); tx = bx + 56; }
      ui.text(s, tx, y + 1, { size, weight: 700, fam: o.mono ? 'mono' : 'Inter', color: o.fill ? '#0a0b0d' : ui.C.text });
    });
    return { w };
  };
  // small status tag (e.g. Disallowed)
  ui.tag = (x, y, s, col = ui.C.dim, o = {}) => {
    const a = o.t === undefined ? 1 : prog(o.t, o.t0 || 0, (o.t0 || 0) + 0.3); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.font = ui.font(o.size || 24, 600); const w = ctx.measureText(s).width + 32;
    const bx = o.align === 'center' ? x - w / 2 : x;
    rr(bx, y - 20, w, 40, 10); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); ctx.strokeStyle = col; ctx.globalAlpha *= 0.8; ctx.lineWidth = 2; ctx.stroke();
    ctx.globalAlpha = a; ui.text(s, bx + 16, y + 1, { size: o.size || 24, weight: 600, color: col }); ctx.restore();
  };
  // cubic connector drawn progressively; returns point at current progress
  ui.link = (p, t, t0, dur = 0.7, o = {}) => {
    const [x1, y1, x2, y2] = p; const k = prog(t, t0, t0 + dur, E.inOut); if (k <= 0) return [x1, y1];
    const c1x = o.c1 ? o.c1[0] : x1, c1y = o.c1 ? o.c1[1] : lerp(y1, y2, 0.6), c2x = o.c2 ? o.c2[0] : x2, c2y = o.c2 ? o.c2[1] : lerp(y1, y2, 0.4);
    const B = (u) => { const m = 1 - u; return [m * m * m * x1 + 3 * m * m * u * c1x + 3 * m * u * u * c2x + u * u * u * x2, m * m * m * y1 + 3 * m * m * u * c1y + 3 * m * u * u * c2y + u * u * u * y2]; };
    ctx.save(); ctx.strokeStyle = o.color || AC; ctx.lineWidth = 3.5; ctx.shadowColor = o.color || AC; ctx.shadowBlur = 14; ctx.globalAlpha *= o.alpha ?? 0.9;
    ctx.beginPath(); ctx.moveTo(x1, y1); for (let i = 1; i <= 40; i++) { const [px, py] = B((i / 40) * k); ctx.lineTo(px, py); } ctx.stroke(); ctx.restore();
    const end = B(k); ctx.fillStyle = o.color || AC; ctx.beginPath(); ctx.arc(x1, y1, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(end[0], end[1], 7, 0, 7); ctx.fill();
    return end;
  };
  ui.button = (x, y, w, h, s, o = {}) => {
    const k = o.t === undefined ? 1 : prog(o.t, o.t0 || 0, (o.t0 || 0) + 0.35, E.back); if (k <= 0.001) return;
    const press = o.press !== undefined ? 1 - 0.06 * Math.sin(Math.PI * clamp((o.t - o.press) / 0.25)) : 1;
    ui.with({ scale: k * press, cx: x + w / 2, cy: y + h / 2 }, () => {
      rr(x, y, w, h, h / 2); ctx.fillStyle = o.ghost ? 'rgba(255,255,255,0.06)' : (o.color || AC); ctx.fill();
      if (o.ghost) { ctx.strokeStyle = ui.C.line; ctx.lineWidth = 2; ctx.stroke(); }
      ui.text(s, x + w / 2, y + h / 2 + 1, { size: o.size || 30, weight: 700, align: 'center', color: o.ghost ? ui.C.text : '#0a0b0d', mal: o.mal });
    });
  };
  ui.toggle = (x, y, on, o = {}) => { // on: 0..1
    rr(x, y, 96, 54, 27); ctx.fillStyle = on > 0.5 ? AC : '#3a3f46'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 27 + 42 * on, y + 27, 21, 0, 7); ctx.fill();
  };
  // pointer cursor with click ripple
  ui.cursor = (x, y, t, click) => {
    if (click !== undefined && t > click && t < click + 0.6) { const k = (t - click) / 0.6; ctx.save(); ctx.strokeStyle = AC; ctx.globalAlpha *= 1 - k; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 18 + 50 * k, 0, 7); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 46); ctx.lineTo(12, 35); ctx.lineTo(21, 54); ctx.lineTo(29, 50); ctx.lineTo(20, 32); ctx.lineTo(36, 32); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  };
  // phone frame; body(x, y, w, h) draws the screen
  ui.phone = (x, y, w, h, o, body) => {
    const e = ui.enter(o.t, o.t0 ?? 0, 0.55);
    ui.with({ a: e.a, y: e.y, blur: e.blur }, () => {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 20; rr(x, y, w, h, 60); ctx.fillStyle = '#05060a'; ctx.fill(); ctx.restore();
      rr(x, y, w, h, 60); ctx.strokeStyle = '#3a3f46'; ctx.lineWidth = 4; ctx.stroke();
      const sx = x + 18, sy = y + 18, sw = w - 36, sh = h - 36;
      ctx.save(); rr(sx, sy, sw, sh, 44); ctx.clip(); ctx.fillStyle = o.light ? '#f4f5f0' : '#111316'; ctx.fillRect(sx, sy, sw, sh);
      rr(x + w / 2 - 60, sy + 14, 120, 30, 15); ctx.fillStyle = '#000'; ctx.fill();
      if (body) body(sx, sy + 56, sw, sh - 56, e.k); ctx.restore();
    });
  };
  // list row inside a phone/card
  ui.row = (x, y, w, s, o = {}) => {
    const a = o.t === undefined ? 1 : prog(o.t, o.t0 || 0, (o.t0 || 0) + 0.3); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate((1 - a) * 30, 0);
    rr(x, y, w, o.h || 92, 18); ctx.fillStyle = o.active ? 'rgba(200,240,74,0.14)' : (o.light ? '#fff' : '#1c1f23'); ctx.fill();
    if (o.active) { ctx.strokeStyle = AC; ctx.lineWidth = 3; ctx.stroke(); }
    if (o.icon) { rr(x + 20, y + (o.h || 92) / 2 - 26, 52, 52, 14); ctx.fillStyle = o.iconBg || 'rgba(255,255,255,0.08)'; ctx.fill(); ui.text(o.icon, x + 46, y + (o.h || 92) / 2 + 2, { size: 28, align: 'center' }); }
    ui.text(s, x + (o.icon ? 92 : 26), y + (o.h || 92) / 2, { size: o.size || 30, weight: 600, color: o.color || (o.light ? '#1b1d20' : ui.C.text), mal: o.mal });
    if (o.right) ui.text(o.right, x + w - 24, y + (o.h || 92) / 2, { size: 26, weight: 600, align: 'right', color: o.rightColor || ui.C.dim });
    ctx.restore();
  };
  // big centred number / word with glow
  ui.big = (s, x, y, o = {}) => {
    const k = o.t === undefined ? 1 : prog(o.t, o.t0 || 0, (o.t0 || 0) + 0.45, E.back); if (k <= 0.001) return;
    ui.with({ scale: k, cx: x, cy: y }, () => { ctx.save(); ctx.shadowColor = o.color || AC; ctx.shadowBlur = 40; ui.text(s, x, y, { size: o.size || 200, weight: 800, align: 'center', color: o.color || AC, fam: o.fam }); ctx.restore(); });
  };
  ui.icon = (s, x, y, size = 80, o = {}) => { const k = o.t === undefined ? 1 : prog(o.t, o.t0 || 0, (o.t0 || 0) + 0.4, E.back); if (k <= 0.001) return; ui.with({ scale: k, cx: x, cy: y }, () => ui.text(s, x, y, { size, align: 'center' })); };
  return ui;
}

// ---- global layers ----
function background(t, AC) {
  ctx.fillStyle = '#0a0b0d'; ctx.fillRect(0, 0, W, H);
  const pulse = 0.85 + 0.15 * Math.sin(t * 0.9);
  let g = ctx.createRadialGradient(540, 470, 0, 540, 470, 640);
  g.addColorStop(0, hexA(AC, 0.16 * pulse)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(540, 1480, 0, 540, 1480, 700);
  g.addColorStop(0, 'rgba(50,70,140,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const x = rnd(i) * W, y = (rnd(i + 99) * H - t * (6 + rnd(i + 7) * 10)) % H; ctx.fillStyle = `rgba(255,255,255,${0.05 + rnd(i + 3) * 0.12})`; ctx.fillRect(x, y < 0 ? y + H : y, 3, 3); }
  g = ctx.createRadialGradient(540, 900, 500, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }

// kinetic headline from timing chunks: words appear as spoken (blur -> sharp), hot words in accent pill
function headline(t, chunks, AC) {
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) { const from = i === 0 ? 0 : chunks[i].s - 0.05; const until = chunks[i + 1] ? Math.max(chunks[i].e, chunks[i + 1].s - 0.05) : chunks[i].e + 0.6; if (t >= from && t < until) { idx = i; break; } }
  if (idx < 0) return;
  const words = chunks[idx].words;
  const items = words.map((w) => {
    const lat = isLatin(w.w);
    const f = lat ? (w.hot ? `800 66px 'JetBrains Mono'` : `800 70px 'Inter'`) : `900 64px 'Inter', 'Noto Sans Malayalam'`;
    ctx.font = f; return { ...w, f, wd: ctx.measureText(w.w).width + (w.hot ? 34 : 0) };
  });
  const gap = 20, maxW = 920, lines = [[]]; let lw = 0;
  for (const it of items) { if (lw + it.wd > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(it); lw += it.wd + gap; }
  const y0 = 300 - (lines.length - 1) * 46;
  lines.forEach((ln, li) => {
    const tot = ln.reduce((s, it) => s + it.wd, 0) + gap * (ln.length - 1); let x = 540 - tot / 2; const y = y0 + li * 92;
    for (const it of ln) {
      const k = prog(t, it.s - 0.06, it.s + 0.22);
      const a = 0.16 + 0.84 * k, blur = (1 - k) * 9;
      ctx.save(); ctx.globalAlpha = a; if (blur > 0.3) ctx.filter = `blur(${blur.toFixed(1)}px)`; ctx.translate(0, (1 - k) * 10);
      if (it.hot && k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.shadowColor = AC; ctx.shadowBlur = 26; rr(x, y - 46, it.wd, 90, 16); ctx.fillStyle = AC; ctx.fill(); ctx.restore(); }
      ctx.font = it.f; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = it.hot && k > 0 ? '#0a0b0d' : '#ffffff';
      ctx.fillText(it.w, x + (it.hot ? 17 : 0), y + 2); ctx.restore();
      x += it.wd + gap;
    }
  });
}
// step pill at the bottom: ✓ 01 /07 | label
function stepPill(beatIdx, total, label, local, AC) {
  if (!label) return;
  const k = prog(local, 0.05, 0.4, E.back);
  ctx.font = `600 32px 'Inter', 'Noto Sans Malayalam'`; const lw = ctx.measureText(label).width;
  const w = 250 + lw, h = 82, x = 540 - w / 2, y = 1590;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; rr(x, y, w, h, 41); ctx.fillStyle = 'rgba(28,30,34,0.92)'; ctx.fill(); ctx.restore();
  rr(x, y, w, h, 41); ctx.strokeStyle = '#2f343a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.translate(x + 46, y + 41); ctx.scale(k, k); ctx.fillStyle = AC; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
  ctx.strokeStyle = '#0a0b0d'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-3, 8); ctx.lineTo(11, -8); ctx.stroke(); ctx.restore();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.font = `800 38px 'Inter'`; ctx.fillStyle = '#fff'; const n = String(beatIdx + 1).padStart(2, '0'); ctx.fillText(n, x + 86, y + 43); const nw = ctx.measureText(n).width;
  ctx.font = `600 26px 'Inter'`; ctx.fillStyle = '#7d8590'; ctx.fillText(`/${String(total).padStart(2, '0')}`, x + 92 + nw, y + 46);
  ctx.fillStyle = '#3a3f46'; ctx.fillRect(x + 186, y + 22, 2, 38);
  ctx.font = `600 32px 'Inter', 'Noto Sans Malayalam'`; ctx.fillStyle = '#e9edf2'; ctx.fillText(label, x + 210, y + 43);
}
// pixel padlock mascot (403 UNLOCKED), hops to a new spot each beat
const LOCK = ['..XXXX..', '.X....X.', '.X....X.', '.X....X.', 'XXXXXXXX', 'XXXXXXXX', 'XX.XX.XX', 'XXXXXXXX', 'XXX..XXX', 'XXXXXXXX'];
function mascot(t, beatIdx, local, AC, spots) {
  const s = spots[beatIdx % spots.length], p = spots[(beatIdx + spots.length - 1) % spots.length];
  const k = beatIdx === 0 ? 1 : prog(local, 0, 0.5, E.inOut);
  const x = lerp(p[0], s[0], k), y = lerp(p[1], s[1], k) - Math.sin(Math.PI * k) * 120 - Math.abs(Math.sin(t * 3.2)) * 10;
  const px = 9; const open = beatIdx === spots.length - 1 || false;
  ctx.save(); ctx.translate(x - 4 * px, y - 10 * px);
  LOCK.forEach((row, r) => [...row].forEach((c, ci) => {
    if (c !== 'X') return; if (r < 4 && open) { ctx.fillStyle = '#ffffff'; ctx.fillRect(ci * px, r * px - 3 * px, px, px); return; }
    ctx.fillStyle = r < 4 ? '#d7dde4' : AC; ctx.fillRect(ci * px, r * px, px, px);
  }));
  ctx.fillStyle = '#0a0b0d'; ctx.fillRect(2 * px, 6 * px, px, px); ctx.fillRect(5 * px, 6 * px, px, px); // eyes
  ctx.restore();
}

async function main() {
  const [script, timing, mod] = await Promise.all([
    fetch('/p/script.json').then((r) => r.json()),
    fetch('/p/timing.json').then((r) => r.json()),
    import('/p/scenes.js'),
  ]);
  const AC = (script.style && script.style.accent) || '#C8F04A';
  await Promise.all(["900 64px 'Noto Sans Malayalam'", "900 64px Inter", "700 40px 'Noto Sans Malayalam'", "800 70px Inter", "600 30px Inter", "500 30px Inter", "700 30px Inter",
    "800 66px 'JetBrains Mono'", "500 30px 'JetBrains Mono'"].map((f) => document.fonts.load(f, 'നമ Aa1')));
  const ui = makeUI(AC);
  const scenes = mod.default(ui);
  const beats = timing.beats;
  const sb = Object.fromEntries((script.beats || []).map((b) => [b.id, b]));
  const spots = (script.style && script.style.mascot) || [[975, 1545], [105, 1545], [975, 1545], [105, 1545], [975, 1545], [105, 1545], [540, 1545]];
  for (const b of beats) if (!scenes[b.id]) throw new Error(`scenes.js has no scene for beat "${b.id}"`);
  let current = beats[0];
  const find = (word, nth, key) => { const q = word.toLowerCase(); const hits = current.words.filter((w) => w.w.toLowerCase().includes(q)); if (!hits[nth]) throw new Error(`ui.at("${word}"): beat ${current.id} doesn't say that. Its words: ${current.words.map((w) => w.w).join(' ')}`); return hits[nth][key] - current.start; };
  ui.at = (w, n = 0) => find(w, n, 's'); ui.atEnd = (w, n = 0) => find(w, n, 'e');
  window.seek = (t) => {
    const bi = Math.max(0, beats.findIndex((b) => t >= b.start && t < b.end)); const beat = t >= beats[beats.length - 1].end ? beats[beats.length - 1] : beats[bi];
    const idx = beats.indexOf(beat); current = beat;
    const d = beat.end - beat.start, local = clamp(t - beat.start, 0, d + 1);
    ctx.setTransform(dsf, 0, 0, dsf, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    background(t, AC);
    // gentle camera push per beat, content fades in at beat start
    ctx.save(); const z = 1 + 0.035 * prog(local, 0, d, E.inOut); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980 + (1 - prog(local, 0, 0.35)) * 18);
    ctx.globalAlpha = prog(local, 0, 0.18, E.lin);
    scenes[beat.id](ui, local, d, t);
    ctx.restore(); ctx.globalAlpha = 1; ctx.filter = 'none';
    headline(t, timing.chunks, AC);
    if (idx === 0 && script.label) { const k = 1 - prog(local, Math.min(d - 0.4, 1.8), Math.min(d - 0.1, 2.2)); ctx.save(); ctx.globalAlpha = k; ui.chip(540, 470, script.label, { align: 'center', icon: '!', size: 30, t: local, t0: 0.05 }); ctx.restore(); }
    stepPill(idx, beats.length, (sb[beat.id] && sb[beat.id].step) || '', local, AC);
    if (!(script.style && script.style.mascot === false)) mascot(t, idx, local, AC, spots);
  };
  window.seek(0);
  window.__ready = true;
}
main().catch((e) => { window.__error = String(e.stack || e); console.error(e); });
