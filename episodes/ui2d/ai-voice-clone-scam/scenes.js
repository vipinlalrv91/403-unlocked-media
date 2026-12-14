export default (ui) => {
  const { C, AC, prog } = ui;
  const callScreen = (x, y, w, h, t, t0, name) => ui.phone(x, y, w, h, { t, t0 }, (bx, by, bw, bh) => {
    ui.text('Incoming call', bx + bw / 2, by + 40, { size: 26, color: C.dim, align: 'center' });
    ui.icon('👩', bx + bw / 2, by + 190, 140, { t, t0: t0 + 0.2 });
    ui.text(name, bx + bw / 2, by + 330, { size: 38, weight: 800, align: 'center' });
  });
  return {
    b1(ui, t, d) {
      const sh = Math.sin(t * 34) * 16 * (t < 2.6 ? 1 : 0);
      callScreen(110 + sh, 600, 440, 820, t, 0, 'Amma');
      ui.button(150 + sh, 1250, 360, 100, '📞  Answer', { t, t0: 0.1, press: 0.4 + (t % 0.5) });
      ui.sweep(110, 580, 860, t, (t % 0.8));
      const s = ui.at('scam') || 1.2;
      ui.card(590, 760, 400, 400, { t, t0: s - 0.2, title: 'Really?', kind: 'none', glow: prog(t, s, s + 0.4) }, (x, y, w) => { ui.icon('🤖', x + w / 2, y + 120, 110, { t, t0: s }); ui.tag(x + w / 2, y + 250, 'AI voice', C.red, { t, t0: s + 0.2, align: 'center' }); });
    },
    b2(ui, t, d) {
      ui.card(80, 640, 400, 340, { t, t0: 0, title: 'Reel / voice note', kind: 'none' }, (x, y, w) => { ui.icon('🎙️', x + w / 2, y + 110, 100, { t, t0: 0.2 }); ui.text('3 sec clip', x + w / 2, y + 240, { size: 30, align: 'center', color: C.dim }); });
      ui.link([480, 810, 600, 810], t, 0.6, 0.5);
      ui.card(600, 640, 400, 340, { t, t0: 0.9, title: 'AI voice tool', kind: 'none', glow: prog(t, 1.2, 1.6) }, (x, y, w) => { ui.icon('🤖', x + w / 2, y + 110, 100, { t, t0: 1.0 }); ui.tag(x + w / 2, y + 230, 'Copied voice', C.red, { t, t0: 1.3, align: 'center' }); });
      ui.card(140, 1060, 800, 230, { t, t0: 1.5, title: 'waveform', kind: 'term' }, (x, y, w) => { for (let i = 0; i < 36; i++) { const hgt = 20 + 60 * Math.abs(Math.sin(i * 0.7 + t * 6)); ui.ctx ? 0 : 0; ui.hl(x + 40 + i * 20, y + 110 - hgt / 2, 10, hgt, t, 1.6 + i * 0.01); } });
    },
    b3(ui, t, d) {
      callScreen(110, 600, 440, 820, t, 0, 'Amma');
      ui.card(590, 640, 400, 560, { t, t0: 0.4, title: 'Call', kind: 'app' }, (x, y, w) => {
        ['"Accident aayi!"', '"Pettennu paisa"', '"Aarodum parayalle"'].forEach((s, i) => ui.row(x + 20, y + 30 + i * 120, w - 40, s, { t, t0: 0.6 + i * 0.4, h: 96, size: 26, active: i === 1 }));
        ui.tag(x + w / 2, y + 420, 'Pressure = red flag', C.red, { t, t0: 1.9, align: 'center', size: 26 });
      });
    },
    b4(ui, t, d) {
      ui.phone(230, 590, 620, 840, { t, t0: 0 }, (x, y, w) => {
        ui.button(x + 60, y + 30, w - 120, 96, 'End call', { t, t0: 0.1, color: '#e5484d', press: 0.5 });
        ui.text('Contacts', x + 40, y + 200, { size: 32, weight: 800 });
        ui.row(x + 20, y + 250, w - 40, 'Amma (saved number)', { t, t0: 0.8, icon: '👩', h: 96, size: 28, active: t > 1.4 });
        ui.button(x + 60, y + 400, w - 120, 96, '📞  Call back', { t, t0: 1.2, press: 1.8 });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 620, 860, 600, { t, t0: 0, title: 'Family only 🔒', kind: 'app', glow: prog(t, 0.8, 1.2) }, (x, y, w) => {
        ui.text('Our code word', x + w / 2, y + 90, { size: 38, weight: 800, align: 'center' });
        ui.big(ui.typed('••••••••', t, 0.6, 10), x + w / 2, y + 240, { t, t0: 0.5, size: 110, fam: 'mono' });
        ui.text('Ask for it in any "emergency" call', x + w / 2, y + 400, { size: 30, align: 'center', color: C.dim });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 620, 860, 300, { t, t0: 0, title: 'Cyber crime helpline', kind: 'none', glow: prog(t, 0.3, 0.7) }, (x, y, w) => ui.big('1930', x + w / 2, y + 140, { t, t0: 0.2, size: 140, fam: 'mono' }));
      ui.card(140, 1010, 800, 260, { t, t0: 1.2, title: 'Online complaint', kind: 'app' }, (x, y, w) => ui.row(x + 30, y + 40, w - 60, 'cybercrime.gov.in', { t, t0: 1.4, icon: '🌐', h: 96, size: 32, active: true }));
    },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
