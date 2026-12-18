export default (ui) => {
  const { C, AC, prog } = ui;
  const menu = (x, y, w, h, t, hold) => { ui.text('Android', x + w / 2, y + 100, { size: 32, weight: 800, align: 'center', color: C.dim });
    ui.button(x + 60, y + 220, w - 120, 110, 'Power off', { t, t0: 0.2, press: hold }); ui.button(x + 60, y + 370, w - 120, 110, 'Restart', { t, t0: 0.4, ghost: true }); };
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.phone(270 + Math.sin(t * 34) * 18, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.icon('🐢', x + w / 2 + Math.sin(t * 6) * 50, y + 300, 160, { t, t0: 0.1 });
        ui.big('SAFE MODE', x + w / 2, y + 560, { t, t0: 0.4, size: 64 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => menu(x, y, w, h, t, ui.at('അമർത്തി'))); ui.tag(370, 1460, 'Touch and hold', AC, { t, t0: ui.at('അമർത്തി') }); },
    b3(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ui.card(x + 30, y + 220, w - 60, 360, { t, t0: 0.2, title: 'Reboot to safe mode', kind: 'none', glow: 0.5 }, (cx, cy, cw) => { ui.button(cx + cw / 2 - 90, cy + 200, 180, 90, 'OK', { t, t0: 0.5, press: ui.at('OK') }); });
      });
    },
    b4(ui, t, d) {
      ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => {
        ['📷 Camera', '📞 Phone', '🎮 Game app', '🧹 Cleaner app'].forEach((s, k) => ui.row(x + 20, y + 140 + k * 120, w - 40, s, { t, t0: 0.2 + k * 0.2, h: 100, size: 28, right: k > 1 ? 'off' : '', rightColor: C.red }));
        ui.text('Safe mode', x + w / 2, y + h - 70, { size: 30, weight: 800, align: 'center', color: AC });
      });
    },
    b5(ui, t, d) {
      ui.card(160, 640, 760, 540, { t, t0: 0, title: 'Problem gone?', kind: 'app' }, (x, y, w) => {
        ui.row(x + 40, y + 80, w - 80, 'Then an app is the cause', { t, t0: 0.3, icon: '🎯', h: 100, size: 30, active: true });
        ['New app 1', 'New app 2'].forEach((s, k) => ui.row(x + 40, y + 220 + k * 120, w - 80, s, { t, t0: 0.9 + k * 0.4, icon: '🗑️', h: 100, size: 30, right: 'remove', rightColor: C.red }));
      });
    },
    b6(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.button(x + 60, y + 300, w - 120, 110, 'Restart', { t, t0: 0.2, press: ui.at('restart') }); }); ui.tag(330, 1460, 'Steps vary by phone brand', C.dim, { t, t0: 1.6 }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
