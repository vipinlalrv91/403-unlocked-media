export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Used vehicle', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🚗', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('CHECK FIRST', x + w / 2, y + 380, { t, t0: 0.3, size: 80 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Parivahan', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Informational Services', { t, t0: 0.2, icon: 'ℹ️', h: 100, size: 30 }); ui.row(x + 80, y + 220, w - 120, 'Know Your Vehicle Details', { t, t0: ui.at('Details'), icon: '🔎', h: 100, size: 28, active: true }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Vehicle search', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, ui.typed('KL 00 X 0000', t, 0.3, 8), { t, t0: 0.1, icon: '🔢', h: 100, size: 34, mono: true }); ui.button(x + w / 2 - 160, y + 230, 320, 96, 'Search', { t, t0: 0.6, press: ui.at('search') }); ui.tag(x + 40, y + 380, 'Demo number', C.dim, { t, t0: 1.0 }); }); },
    b4(ui, t, d) { ui.card(160, 620, 760, 600, { t, t0: 0, title: 'Result', kind: 'app' }, (x, y, w) => { [['Registered', '2019'], ['Model', 'Hatchback'], ['Fuel', 'Petrol'], ['Insurance', 'valid till …']].forEach(([k, v], i) => ui.row(x + 40, y + 50 + i * 120, w - 80, k, { t, t0: 0.3 + i * 0.35, h: 100, size: 28, right: v, rightColor: AC })); }); },
    b5(ui, t, d) { ui.card(60, 680, 450, 440, { t, t0: 0, title: 'Seller says', kind: 'none' }, (x, y, w) => ui.text('2021 model', x + w / 2, y + 200, { size: 40, weight: 800, align: 'center' })); ui.text('vs', 540, 900, { size: 40, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 440, { t, t0: 0.6, title: 'Record says', kind: 'none', glow: 0.5 }, (x, y, w) => ui.text('2019', x + w / 2, y + 200, { size: 40, weight: 800, align: 'center', color: C.red })); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Also do', kind: 'app' }, (x, y, w) => { ui.icon('🔧', x + w / 2, y + 150, 120, { t, t0: 0.2 }); ui.text('Mechanic inspection', x + w / 2, y + 310, { size: 40, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
