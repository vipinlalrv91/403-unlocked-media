export default (ui) => {
  const { C, AC, prog } = ui;
  const share = (ui, t) => ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
    ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
    ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
    ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
  });
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(110 + Math.sin(t * 34) * 18, 640, 860, 560, { t, t0: 0, title: 'Windows 11 · December update', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🔍', x + w / 2, y + 150, 130, { t, t0: 0.1 });
        ui.big('NEW Search', x + w / 2, y + 330, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(110, 600, 860, 760, { t, t0: 0, title: 'Search', kind: 'app' }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, '🔍 ' + ui.typed('brightness', t, 0.2, 14), { t, t0: 0.1, h: 100, size: 32, active: true });
        ui.text('Brightness', x + 50, y + 210, { size: 32, weight: 700 });
        ui.hl(x + 50, y + 260, (w - 100) * (0.35 + 0.4 * prog(t, 1.0, 2.0)) + Math.sin(t * 6) * 20, 30, t, 0.8);
        ui.row(x + 30, y + 360, w - 60, 'Bluetooth', { t, t0: 1.2, icon: '📶', h: 100, size: 32, right: '' });
        ui.toggle(x + w - 190, y + 380, prog(t, 1.8, 2.1));
        ui.tag(x + 40, y + 560, 'No need to open Settings', AC, { t, t0: 2.0 });
      });
    },
    b3(ui, t, d) {
      ui.chip(540, 580, 'Win + R', { align: 'center', size: 34, t, t0: 0 });
      ui.card(110, 680, 860, 480, { t, t0: 0.2, title: 'Run', kind: 'app', glow: prog(t, 0.6, 1.0) }, (x, y, w) => {
        ui.row(x + 30, y + 40, w - 60, ui.typed('notepad', t, 0.5, 12), { t, t0: 0.3, h: 100, size: 34, active: true });
        ui.button(x + w - 300, y + 200, 240, 90, 'OK', { t, t0: 0.6, press: 1.5 });
      });
      ui.card(110, 1220, 860, 200, { t, t0: 1.6, title: 'Settings → turn on modern Run', kind: 'none' }, (x, y, w) => ui.toggle(x + w - 190, y + 80, prog(t, 2.0, 2.3)));
    },
    b4(ui, t, d) {
      const l = prog(t, 0.6, 2.0);
      ui.card(160, 620, 760, 700, { t, t0: 0, title: 'Windows Hello', kind: 'app', glow: l }, (x, y, w) => {
        ui.icon(l > 0.5 ? '🙂' : '🌙', x + w / 2, y + 200, 160, { t, t0: 0.1 });
        ui.text('Low light → screen brightens', x + w / 2, y + 380, { size: 34, weight: 800, align: 'center' });
        ui.hl(x + 60, y + 450, (w - 120) * l, 30, t, 0.6);
      });
    },
    b5(ui, t, d) {
      ui.card(110, 620, 860, 620, { t, t0: 0, title: 'Settings › Windows Update', kind: 'app' }, (x, y, w) => {
        ui.button(x + 60, y + 60, w - 120, 100, 'Check for updates', { t, t0: 0.2, press: ui.at('check') || 1.2 });
        ui.row(x + 30, y + 230, w - 60, '2026-12 Cumulative Update', { t, t0: 1.6, icon: '⬇️', h: 100, size: 28 });
        ui.hl(x + 50, y + 380, (w - 100) * prog(t, 1.8, d - 0.2), 30, t, 1.8);
      });
    },
    b6(ui, t, d) {
      ui.card(110, 640, 860, 560, { t, t0: 0, title: 'Rollout', kind: 'none' }, (x, y, w) => {
        ['Some PCs today', 'Others later'].forEach((s, i) => ui.row(x + 30, y + 50 + i * 140, w - 60, s, { t, t0: 0.2 + i * 0.5, icon: i ? '⏳' : '✅', h: 110, size: 32 }));
        ui.tag(x + 40, y + 360, 'Gradual, not same day', AC, { t, t0: 1.2 });
      });
    },
    b7(ui, t, d) { share(ui, t); },
  };
};
