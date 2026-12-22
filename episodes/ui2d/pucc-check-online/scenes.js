export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Vehicle', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('💨', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('PUC EXPIRED?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'PUC certificate', kind: 'app', glow: prog(t, ui.at('നിർബന്ധം'), ui.at('നിർബന്ധം') + 0.4) }, (x, y, w) => { ui.big('REQUIRED', x + w / 2, y + 180, { t, t0: 0.3, size: 90 }); ui.text('Pollution Under Control', x + w / 2, y + 320, { size: 36, weight: 800, align: 'center' }); }); },
    b3(ui, t, d) { ui.card(110, 620, 860, 580, { t, t0: 0, title: 'Parivahan > PUC', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 60, w - 80, ui.typed('KL 00 X 0000', t, 0.3, 8), { t, t0: 0.1, icon: '🚗', h: 95, size: 30, mono: true }); ui.row(x + 40, y + 180, w - 80, 'Chassis (last 5): 12345', { t, t0: 1.2, icon: '🔢', h: 95, size: 28, mono: true }); ui.button(x + w / 2 - 150, y + 320, 300, 90, 'Search', { t, t0: 1.6, press: ui.at('നൽകൂ') }); ui.tag(x + 40, y + 460, 'Demo values', C.dim, { t, t0: 1.0 }); }); },
    b4(ui, t, d) { ui.card(110, 620, 860, 540, { t, t0: 0, title: 'PUC status', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 70, w - 80, 'Valid until', { t, t0: 0.3, icon: '📅', h: 100, size: 30, right: '15-03-2027', rightColor: AC }); ui.button(x + w / 2 - 170, y + 250, 340, 96, 'Download', { t, t0: 0.8, press: ui.at('download') }); }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'No valid PUC', kind: 'app' }, (x, y, w) => { ui.icon('🧾', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Fine: varies by state', x + w / 2, y + 300, { size: 38, weight: 800, align: 'center', color: C.red }); ui.tag(x + w / 2 - 120, y + 380, 'Check current rules', AC, { t, t0: ui.at('check') }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Before expiry', kind: 'app', glow: 0.5 }, (x, y, w) => { ui.icon('🏪', x + w / 2, y + 150, 110, { t, t0: 0.2 }); ui.text('Test at a PUC centre', x + w / 2, y + 300, { size: 38, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
