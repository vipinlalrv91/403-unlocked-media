export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Vehicle insurance', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('📄', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('EXPIRED?', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'MV Act, Section 146', kind: 'app', glow: prog(t, ui.at('നിർബന്ധം'), ui.at('നിർബന്ധം') + 0.4) }, (x, y, w) => { ui.big('MANDATORY', x + w / 2, y + 180, { t, t0: 0.3, size: 80 }); ui.text('Third-party insurance', x + w / 2, y + 320, { size: 36, weight: 800, align: 'center' }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Third-party covers', kind: 'app' }, (x, y, w) => { [['🚗', "Other people's vehicles"], ['🧍', 'Injury to others']].forEach(([i, s], k) => ui.row(x + 40, y + 80 + k * 140, w - 80, s, { t, t0: 0.3 + k * 0.5, icon: i, h: 110, size: 30, right: '✓', rightColor: AC })); }); },
    b4(ui, t, d) { ui.card(60, 680, 450, 460, { t, t0: 0, title: 'Third-party', kind: 'none' }, (x, y, w) => ui.text('Others', x + w / 2, y + 200, { size: 40, weight: 800, align: 'center' })); ui.text('+', 540, 910, { size: 60, weight: 800, align: 'center', color: C.dim }); ui.card(570, 680, 450, 460, { t, t0: 0.6, title: 'Own damage', kind: 'none', glow: 0.4 }, (x, y, w) => ui.text('Your vehicle', x + w / 2, y + 200, { size: 40, weight: 800, align: 'center', color: AC })); ui.tag(330, 1200, '= Comprehensive policy', AC, { t, t0: ui.at('comprehensive') }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'No insurance', kind: 'app' }, (x, y, w) => { ui.row(x + 40, y + 80, w - 80, 'Fine', { t, t0: 0.3, icon: '💸', h: 100, size: 30, right: 'check current', rightColor: C.dim }); ui.row(x + 40, y + 220, w - 80, 'Jail up to 3 months', { t, t0: ui.at('jail'), icon: '⚖️', h: 100, size: 30, right: 'possible', rightColor: C.red }); }); },
    b6(ui, t, d) { ui.phone(270, 560, 540, 860, { t, t0: 0 }, (x, y, w, h) => { ui.text('Reminder', x + w / 2, y + 110, { size: 32, weight: 800, align: 'center' }); ui.row(x + 20, y + 200, w - 40, 'Renew vehicle insurance', { t, t0: 0.3, icon: '⏰', h: 100, size: 24, active: true }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
