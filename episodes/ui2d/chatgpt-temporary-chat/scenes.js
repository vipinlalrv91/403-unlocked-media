export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'AI chat', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🧠', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('REMEMBERS?', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('ChatGPT', x + w / 2, y + 100, { size: 34, weight: 800, align: 'center' }); ui.row(x + 20, y + 190, w - 40, 'Temporary Chat', { t, t0: 0.3, icon: '🫥', h: 100, size: 26, right: 'ON', rightColor: AC, active: true }); ui.tag(x + 40, y + 340, 'Not in history', AC, { t, t0: ui.at('വരില്ല') }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Temporary Chat', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Creates memories', { t, t0: 0.3, icon: '🧠', h: 100, size: 30, right: '✗', rightColor: C.red }); ui.row(x + 40, y + 220, w - 80, 'Used to train models', { t, t0: 0.9, icon: '🏋️', h: 100, size: 30, right: '✗', rightColor: C.red }); }); },
    b4(ui, t, d) { ui.big('30 days', 540, 840, { t, t0: 0.2, size: 140, fam: 'mono' }); ui.tag(370, 1000, 'Copy kept for safety', C.dim, { t, t0: ui.at('safety') }); },
    b5(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.row(x + 20, y + 160, w - 40, 'Settings', { t, t0: 0.2, icon: '⚙️', h: 90, size: 26 }); ui.row(x + 20, y + 270, w - 40, 'Personalization', { t, t0: 0.6, icon: '👤', h: 90, size: 26 }); ui.row(x + 20, y + 380, w - 40, 'Memory', { t, t0: 1.0, icon: '🧠', h: 90, size: 26, right: t > ui.at('off') ? 'OFF' : 'ON', rightColor: t > ui.at('off') ? C.red : AC }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Never tell any AI', kind: 'app' }, (x, y, w) => { ['Passwords', 'OTP', 'Bank details'].forEach((s, k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.4, icon: '🚫', h: 100, size: 30 })); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
