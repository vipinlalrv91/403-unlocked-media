export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Claude (Free)', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🎬', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('VIDEO? FREE?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'MP4 file', kind: 'none' }, (x, y, w) => { ui.icon('🎞️', x + w / 2, y + 150, 100, { t, t0: 0.1 }); ui.text('Not directly', x + w / 2, y + 310, { size: 34, weight: 800, align: 'center', color: C.red }); }); ui.text('but', 540, 900, { size: 40, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.8, title: 'Animated page', kind: 'none', glow: prog(t, ui.at('trick'), ui.at('trick') + 0.4) }, (x, y, w) => { ui.icon('✨', x + w / 2 + Math.sin(t * 5) * 20, y + 150, 100, { t, t0: 0.9 }); ui.text('Yes!', x + w / 2, y + 310, { size: 40, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Claude chat', kind: 'app' }, (x, y, w) => { ui.text(ui.typed('Make 30-second 9:16 animated', t, 0.3, 18), x + 50, y + 90, { size: 32, weight: 700 }); ui.text(ui.typed('slides as an HTML artifact', t, 1.9, 18), x + 50, y + 140, { size: 32, weight: 700 }); ui.text(ui.typed('about: How UPI works', t, 3.4, 18), x + 50, y + 190, { size: 32, weight: 700, color: AC }); ui.button(x + w - 260, y + 300, 200, 90, 'Send', { t, t0: 0.8, press: ui.at('ഉണ്ടാക്കൂ') }); }); },
    b4(ui, t, d) { ui.card(110, 600, 860, 620, { t, t0: 0, title: 'Settings > Capabilities', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'Code execution & file creation', { t, t0: 0.3, icon: '⚙️', h: 100, size: 26 }); ui.toggle(x + w - 160, y + 85, prog(t, 1.0, 1.4)); ui.card(x + 60, y + 220, w - 120, 280, { t, t0: ui.at('play') - 0.4, title: 'Artifact preview', kind: 'none' }, (cx, cy, cw) => { const p = (t * 0.8) % 1; ui.ctx.fillStyle = AC; ui.ctx.fillRect(cx + 40 + p * (cw - 160), cy + 120, 80, 80); }); }); },
    b5(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { const rec = t > ui.at('record') - 0.3; ui.ctx.fillStyle = rec && Math.sin(t * 6) > 0 ? C.red : '#5a2a2a'; ui.ctx.beginPath(); ui.ctx.arc(x + 60, y + 60, 16, 0, 6.28); ui.ctx.fill(); ui.text(rec ? 'Screen recording' : 'Full screen', x + 90, y + 62, { size: 24, weight: 800 }); const p = (t * 0.8) % 1; ui.ctx.fillStyle = AC; ui.ctx.fillRect(x + 60 + p * (w - 180), y + 360, 60, 60); ui.tag(x + 40, y + h - 120, '+ your voice', AC, { t, t0: ui.at('voice') }); }); },
    b6(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Also ask Claude', kind: 'app' }, (x, y, w) => { ['Script', 'Caption', 'Hashtags'].forEach((s, k) => ui.row(x + 40, y + 50 + k * 115, w - 80, s, { t, t0: 0.3 + k * 0.3, icon: '📝', h: 95, size: 28, right: '✓', rightColor: AC })); ui.tag(x + 40, y + 420, 'Free plan has usage limits', C.dim, { t, t0: ui.at('ഓർക്കുക') - 0.5 }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
