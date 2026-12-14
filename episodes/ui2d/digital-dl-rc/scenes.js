export default (ui) => {
  const { C, AC, prog } = ui;
  const dl = (x, y, w, t, t0, glow) => ui.card(x, y, w, 300, { t, t0, title: 'Driving Licence', kind: 'app', glow }, (bx, by, bw) => {
    ui.icon('🪪', bx + 90, by + 110, 90, { t, t0: t0 + 0.2 });
    ui.text('DL No: KL00 0000000000', bx + 170, by + 80, { size: 28, fam: 'mono' });
    ui.text('Class: LMV · MCWG', bx + 170, by + 135, { size: 28, color: C.dim });
    ui.tag(bx + 170, by + 190, 'Verified ✓', AC, { t, t0: t0 + 0.5, size: 26 });
  });
  return {
    b1(ui, t, d) {
      const sh = Math.sin(t * 34) * 18;
      ui.card(110 + sh, 620, 860, 300, { t, t0: 0, title: 'Wallet', kind: 'none' }, (x, y, w) => { ui.icon('👛', x + 200, y + 130, 120, { t, t0: 0.05 }); ui.big('✗', x + 600, y + 130, { t, t0: 0.25, size: 130, color: C.red }); });
      ui.link([540, 925, 540, 1020], t, 0.5, 0.3);
      ui.sweep(110, 600, 860, t, (t % 0.8));
      ui.phone(330, 1020 - 260 * (1 - prog(t, 0.5, 1.3)), 420, 420, { t, t0: 0.6 }, (x, y, w) => { ui.row(x + 20, y + 20, w - 40, 'DL ✓   RC ✓', { t, t0: 0.9, h: 80, size: 30, active: true }); });
      ui.button(360, 1400, 360, 90, 'Open app', { t, t0: 1.0, press: 1.2 + (t % 0.5) });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.phone(90, 600, 430, 760, { t, t0: 0 }, (x, y, w) => {
        ui.text('DigiLocker', x + w / 2, y + 20, { size: 30, weight: 800, align: 'center' });
        ui.row(x + 20, y + 80, w - 40, '🪪 Driving Licence', { t, t0: 0.3, h: 84, size: 26, active: true });
        ui.row(x + 20, y + 180, w - 40, '🚗 Vehicle RC', { t, t0: 0.5, h: 84, size: 26, active: true });
      });
      ui.phone(560, 600, 430, 760, { t, t0: 0.3 }, (x, y, w) => {
        ui.text('mParivahan', x + w / 2, y + 20, { size: 30, weight: 800, align: 'center' });
        ui.row(x + 20, y + 80, w - 40, '🪪 Virtual DL', { t, t0: 0.6, h: 84, size: 26, active: true });
        ui.row(x + 20, y + 180, w - 40, '🚗 Virtual RC', { t, t0: 0.8, h: 84, size: 26, active: true });
      });
      ui.chip(540, 1400, 'Valid', { t, t0: (ui.at('valid') || 1.6), icon: '✓', align: 'center' });
    },
    b3(ui, t, d) {
      ui.card(110, 620, 860, 560, { t, t0: 0, title: 'Advisory · 2018', kind: 'file' }, (x, y, w) => {
        ui.text('Ministry of Road Transport', x + 50, y + 80, { size: 34, weight: 800 });
        ui.text('& Highways', x + 50, y + 130, { size: 34, weight: 800 });
        ui.hl(x + 40, y + 255, w - 80, 60, t, 1.2);
        ui.code(x + 50, y + 220, [[['DigiLocker / mParivahan', 'val']], [['DL & RC = ', 'dim'], ['valid', 'str']]], { t, t0: 0.6, size: 34, lh: 60 });
      });
    },
    b4(ui, t, d) {
      ui.card(80, 620, 440, 420, { t, t0: 0, title: 'Gallery photo', kind: 'none' }, (x, y, w) => { ui.icon('🖼️', x + w / 2, y + 120, 110, { t, t0: 0.2 }); ui.big('✗', x + w / 2, y + 270, { t, t0: 0.6, size: 100, color: C.red }); });
      ui.card(560, 620, 440, 420, { t, t0: 0.4, title: 'Fetched in app', kind: 'none', glow: prog(t, 1.0, 1.4) }, (x, y, w) => { ui.icon('📲', x + w / 2, y + 120, 110, { t, t0: 0.6 }); ui.big('✓', x + w / 2, y + 270, { t, t0: 1.0, size: 100 }); });
      ui.chip(540, 1130, 'Photo / scan is not enough', { t, t0: 1.4, icon: '!', align: 'center' });
    },
    b5(ui, t, d) {
      ui.phone(230, 590, 620, 840, { t, t0: 0 }, (x, y, w) => {
        ui.row(x + 20, y + 20, w - 40, '🔍 ' + ui.typed('Driving Licence', t, 0.3, 18), { t, t0: 0.1, h: 84, size: 28, active: true });
        ui.row(x + 20, y + 130, w - 40, 'DL number: KL00 0000000000', { t, t0: 1.0, h: 84, size: 26 });
        ui.button(x + 40, y + 250, w - 80, 96, 'Get document', { t, t0: 1.4, press: (ui.at('add') || 2.0) });
        if (t > (ui.at('add') || 2.0) + 0.3) ui.row(x + 20, y + 390, w - 40, '🪪 Driving Licence  ✓ added', { t, t0: (ui.at('add') || 2.0) + 0.3, h: 84, size: 26, active: true });
      });
    },
    b6(ui, t, d) {
      dl(140, 640, 800, t, 0, 0.3);
      ui.chip(540, 1030, '+', { t, t0: 0.6, align: 'center' });
      ui.card(240, 1100, 600, 260, { t, t0: 0.8, title: 'Original card', kind: 'none', glow: prog(t, 1.2, 1.6) }, (x, y, w) => ui.icon('💳', x + w / 2, y + 110, 100, { t, t0: 1.0 }));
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
