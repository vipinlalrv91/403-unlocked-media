export default (ui) => {
  const { C, AC, prog } = ui;
  const apps = [['💬', 'Chat app'], ['🎮', 'Game launcher'], ['☁️', 'Cloud sync'], ['🛡️', 'Antivirus']];
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Windows', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🐌', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('SLOW STARTUP?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'At boot', kind: 'app' }, (x, y, w) => { apps.forEach(([i, s], k) => ui.row(x + 40, y + 50 + k * 115, w - 80, s, { t, t0: 0.2 + k * 0.25, icon: i, h: 95, size: 28, right: 'starts', rightColor: C.red })); }); },
    b3(ui, t, d) { ui.card(160, 620, 760, 600, { t, t0: 0, title: 'Settings', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, 'Apps', { t, t0: ui.at('Apps') || 0.3, icon: '📦', h: 100, size: 30 }); ui.row(x + 80, y + 190, w - 120, 'Startup', { t, t0: ui.at('Startup'), icon: '🚀', h: 100, size: 30, active: true }); }); },
    b4(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Startup', kind: 'app' }, (x, y, w) => { apps.forEach(([i, s], k) => { ui.row(x + 40, y + 50 + k * 115, w - 80, s, { t, t0: 0.2 + k * 0.2, icon: i, h: 95, size: 28 }); ui.toggle(x + w - 160, y + 75 + k * 115, k === 3 ? 1 : prog(t, ui.at('switch'), ui.at('switch') + 0.4) > 0.5 ? 0 : 1); }); }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 560, { t, t0: 0, title: 'Task Manager', kind: 'app' }, (x, y, w) => { [['Game launcher', 'High', C.red], ['Chat app', 'Medium', C.amber], ['Cloud sync', 'Low', AC]].forEach(([s, r, c], k) => ui.row(x + 40, y + 60 + k * 130, w - 80, s, { t, t0: 0.3 + k * 0.35, h: 100, size: 28, right: r, rightColor: c })); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Rule', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Not needed', { t, t0: 0.3, icon: '⛔', h: 100, size: 30, right: 'off', rightColor: C.red }); ui.row(x + 40, y + 220, w - 80, 'Antivirus', { t, t0: ui.at('on'), icon: '🛡️', h: 100, size: 30, right: 'keep on', rightColor: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
