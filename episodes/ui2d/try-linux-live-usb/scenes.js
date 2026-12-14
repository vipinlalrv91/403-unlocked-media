export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.card(110, 620, 400, 330, { t, t0: 0, title: 'USB drive', kind: 'none' }, (x, y, w) => { ui.icon('💾', x + w / 2, y + 120, 110, { t, t0: 0.2 }); ui.tag(x + w / 2, y + 240, 'Ubuntu', AC, { t, t0: 0.4, align: 'center' }); });
      ui.link([510, 785, 570, 785], t, 0.6, 0.3);
      ui.card(570, 620, 400, 330, { t, t0: 0.7, title: 'Your PC', kind: 'none', glow: prog(t, 1.0, 1.4) }, (x, y, w) => { ui.icon('💻', x + w / 2, y + 120, 110, { t, t0: 0.9 }); ui.tag(x + w / 2, y + 240, 'No install', AC, { t, t0: 1.1, align: 'center' }); });
      ui.card(140, 1040, 800, 260, { t, t0: 1.2, title: 'ubuntu@ubuntu: ~', kind: 'term' }, (x, y) => ui.code(x + 34, y + 60, [[['$ ', 'str'], [ui.typed('echo hello linux', t, 1.4, 16), 'val']]], {}));
    },
    b2(ui, t, d) {
      ui.card(110, 600, 860, 330, { t, t0: 0, title: 'Step 1', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 30, w - 60, 'Ubuntu .iso  →  USB drive', { t, t0: 0.2, icon: '💾', h: 96, size: 32 });
        ui.row(x + 30, y + 140, w - 60, 'Plug into your PC', { t, t0: 0.5, icon: '🔌', h: 96, size: 32 });
      });
      const b = ui.at('boot') || 1.6;
      ui.card(140, 1000, 800, 320, { t, t0: b - 0.4, title: 'Starting…', kind: 'none', glow: prog(t, b, b + 0.4) }, (x, y, w) => {
        ui.text('Booting from USB', x + w / 2, y + 110, { size: 44, weight: 800, align: 'center' });
        ui.hl(x + 80, y + 180, (w - 160) * prog(t, b, b + 1.2), 30, t, b);
      });
    },
    b3(ui, t, d) {
      ui.card(110, 600, 860, 600, { t, t0: 0, title: 'Ubuntu installer', kind: 'app' }, (x, y, w) => {
        ui.text('What do you want to do?', x + w / 2, y + 80, { size: 38, weight: 800, align: 'center' });
        const a = ui.at('Try') || 0.8;
        ui.button(x + 90, y + 170, w - 180, 110, 'Try Ubuntu', { t, t0: 0.4, press: a + 0.2 });
        ui.button(x + 90, y + 320, w - 180, 110, 'Install Ubuntu', { t, t0: 0.6, ghost: true });
        ui.cursor(x + w / 2 + 120, y + 250 + 60 * (1 - prog(t, 0.4, a)), t, a + 0.2);
      });
      ui.chip(540, 1290, 'Runs from the USB', { t, t0: 1.6, icon: '✓', align: 'center' });
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 640, { t, t0: 0, title: 'Your hard disk', kind: 'app' }, (x, y, w) => {
        [['🪟', 'Windows'], ['📁', 'Documents'], ['🖼️', 'Photos']].forEach(([i, s], k) => ui.row(x + 30, y + 30 + k * 116, w - 60, s, { t, t0: 0.2 + k * 0.2, icon: i, h: 96, size: 32, right: 'untouched ✓', rightColor: AC }));
        ui.chip(x + w / 2, y + 450, 'No changes', { t, t0: 1.1, icon: '🔒', align: 'center' });
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 300, { t, t0: 0, title: 'PC starting', kind: 'none' }, (x, y, w) => {
        ui.text('Press a key for boot menu', x + w / 2, y + 120, { size: 38, weight: 800, align: 'center' });
      });
      ['F12', 'F11', 'F9', 'Esc'].forEach((k, i) => ui.button(140 + i * 205, 960, 180, 110, k, { t, t0: 0.4 + i * 0.12, ghost: i > 0, press: i === 0 ? 1.6 : undefined }));
      ui.card(140, 1130, 800, 220, { t, t0: 1.4, title: 'Boot menu', kind: 'app' }, (x, y, w) => ui.row(x + 30, y + 30, w - 60, 'USB drive', { t, t0: 1.6, icon: '💾', h: 90, size: 30, active: true }));
    },
    b6(ui, t, d) {
      ui.card(80, 620, 440, 380, { t, t0: 0, title: 'Remove USB', kind: 'none' }, (x, y, w) => { ui.icon('🔄', x + w / 2, y + 120, 110, { t, t0: 0.2 }); ui.text('Restart', x + w / 2, y + 260, { size: 34, weight: 800, align: 'center' }); });
      ui.card(560, 620, 440, 380, { t, t0: 0.4, title: 'Windows', kind: 'none', glow: prog(t, 0.8, 1.2) }, (x, y, w) => { ui.big('✓', x + w / 2, y + 120, { t, t0: 0.8, size: 130 }); ui.text('back as before', x + w / 2, y + 260, { size: 32, align: 'center' }); });
      ui.card(140, 1070, 800, 250, { t, t0: 1.4, title: 'note', kind: 'file' }, (x, y) => ui.code(x + 34, y + 60, [[['# ', 'com'], ['try-mode files are not saved', 'amber']]], { t, t0: 1.6 }));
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
