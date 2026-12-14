export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.8));
      [['1', 'Download'], ['2', 'USB'], ['3', 'Boot'], ['4', 'Install']].forEach(([n, s], i) => {
        const x = 110 + (i % 2) * 440, y = 640 + Math.floor(i / 2) * 330;
        ui.card(x + Math.sin(t * 30 + i) * 12, y + 40 * (1 - prog(t, 0.1 + i * 0.15, 0.6 + i * 0.15)), 420, 290, { t, t0: 0.1 + i * 0.15, title: 'Step ' + n, kind: 'none', glow: prog(t, 0.5 + i * 0.15, 0.9 + i * 0.15) }, (bx, by, bw) => {
          ui.big(n, bx + bw / 2, by + 100, { t, t0: 0.2 + i * 0.15, size: 110, fam: 'mono' });
          ui.text(s, bx + bw / 2, by + 200, { size: 34, weight: 800, align: 'center' });
        });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(110, 600, 860, 290, { t, t0: 0, title: 'Backup first', kind: 'app' }, (x, y, w) => {
        ['📁 Documents', '🖼️ Photos'].forEach((s, i) => ui.row(x + 30 + i * 410, y + 40, 380, s, { t, t0: 0.2 + i * 0.2, h: 90, size: 30, right: '✓', rightColor: AC }));
        ui.text('→ external drive / cloud', x + w / 2, y + 190, { size: 30, align: 'center', color: C.dim });
      });
      const a = ui.at('download') || 1.6;
      ui.card(110, 960, 860, 400, { t, t0: a - 0.6, title: 'ubuntu.com/download', kind: 'app', glow: prog(t, a, a + 0.4) }, (x, y, w) => {
        ui.text('Ubuntu Desktop', x + 50, y + 80, { size: 40, weight: 800 });
        ui.tag(x + 50, y + 140, 'Free · LTS', AC, { t, t0: a - 0.3 });
        ui.button(x + 50, y + 220, w - 100, 96, '⬇  Download .iso', { t, t0: a - 0.3, press: a });
      });
    },
    b3(ui, t, d) {
      ui.card(80, 620, 440, 340, { t, t0: 0, title: 'ubuntu.iso', kind: 'file' }, (x, y, w) => { ui.icon('💿', x + w / 2, y + 130, 110, { t, t0: 0.2 }); });
      ui.link([520, 790, 560, 790], t, 0.5, 0.3);
      ui.card(560, 620, 440, 340, { t, t0: 0.6, title: 'USB (12 GB+)', kind: 'file' }, (x, y, w) => { ui.icon('💾', x + w / 2, y + 130, 110, { t, t0: 0.7 }); });
      ui.card(140, 1030, 800, 330, { t, t0: 1.0, title: 'Rufus / balenaEtcher', kind: 'app' }, (x, y, w) => {
        ui.text('Flash from file → Select USB', x + 40, y + 70, { size: 32, weight: 700 });
        ui.hl(x + 40, y + 140, (w - 80) * prog(t, 1.3, d - 0.2), 34, t, 1.3);
        ui.tag(x + 40, y + 220, 'USB will be erased', C.red, { t, t0: 1.8, size: 26 });
      });
    },
    b4(ui, t, d) {
      ui.card(110, 600, 860, 300, { t, t0: 0, title: 'Boot menu (F12 / F11 / Esc)', kind: 'app' }, (x, y, w) => ui.row(x + 30, y + 40, w - 60, 'USB drive', { t, t0: 0.2, icon: '💾', h: 90, size: 32, active: true }));
      ui.card(110, 960, 860, 440, { t, t0: 0.8, title: 'Ubuntu installer', kind: 'app' }, (x, y, w) => {
        ui.button(x + 60, y + 30, w - 120, 90, 'Install Ubuntu', { t, t0: 1.0, press: 1.4 });
        [['🌐', 'Language'], ['⌨️', 'Keyboard'], ['📶', 'Wi-Fi']].forEach(([i, s], k) => ui.row(x + 30 + k * 270, y + 170, 250, s, { t, t0: 1.6 + k * 0.3, icon: i, h: 90, size: 26, active: t > 1.9 + k * 0.3 }));
      });
    },
    b5(ui, t, d) {
      ui.card(110, 600, 860, 760, { t, t0: 0, title: 'Disk setup', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, 'Install alongside Windows', { t, t0: 0.2, icon: '🪟', h: 110, size: 30, active: t < (ui.at('മായ്ക്കും') || 2.5) - 0.4, right: 'keeps data', rightColor: AC });
        ui.row(x + 30, y + 180, w - 60, 'Erase disk and install', { t, t0: 0.5, icon: '⚠️', h: 110, size: 30, right: 'deletes ALL', rightColor: C.red });
        ui.tag(x + 40, y + 360, 'BitLocker on? Back up + check first', C.red, { t, t0: 1.6, size: 26 });
        ui.text('Not sure? Choose alongside.', x + 40, y + 470, { size: 32, weight: 700, color: C.dim });
      });
    },
    b6(ui, t, d) {
      ui.card(110, 600, 860, 360, { t, t0: 0, title: 'Create your account', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, 'Name: ' + ui.typed('user', t, 0.2, 10), { t, t0: 0.1, h: 90, size: 30 });
        ui.row(x + 30, y + 150, w - 60, 'Password: ' + ui.typed('••••••••', t, 0.7, 12), { t, t0: 0.4, h: 90, size: 30 });
      });
      ui.card(110, 1020, 860, 340, { t, t0: 1.2, title: 'Installing…', kind: 'none', glow: prog(t, 2.0, 2.4) }, (x, y, w) => {
        ui.hl(x + 50, y + 90, (w - 100) * prog(t, 1.3, 2.2), 40, t, 1.3);
        ui.button(x + w / 2 - 200, y + 180, 400, 96, 'Restart now', { t, t0: 2.1, press: (ui.at('restart') || 2.6) });
      });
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
