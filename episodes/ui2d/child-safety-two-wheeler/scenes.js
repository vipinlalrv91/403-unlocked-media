export default (ui) => {
  const { C, AC, prog } = ui;
  return {
    b1(ui, t, d) {
      ui.sweep(90, 590, 900, t, (t % 0.7));
      ui.card(160 + Math.sin(t * 34) * 18, 640, 760, 560, { t, t0: 0, title: 'Two-wheeler', kind: 'app', glow: prog(t, 0.4, 0.9) }, (x, y, w) => {
        ui.icon('🛵', x + w / 2 + Math.sin(t * 7) * 40, y + 170, 150, { t, t0: 0.1 });
        ui.big('KIDS ON BOARD', x + w / 2, y + 380, { t, t0: 0.3, size: 76 });
      });
    },
    b2(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Below 4 years', kind: 'app' }, (x, y, w) => { ui.icon('⛑️', x + w / 2, y + 160, 130, { t, t0: 0.2 }); ui.text('Fitting crash helmet', x + w / 2, y + 330, { size: 40, weight: 800, align: 'center', color: AC }); }); },
    b3(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Safety harness', kind: 'app' }, (x, y, w) => { ui.icon('🦺', x + w / 2, y + 160, 130, { t, t0: 0.2 }); ui.text('Child strapped to the rider', x + w / 2, y + 330, { size: 36, weight: 800, align: 'center' }); }); },
    b4(ui, t, d) { ui.big('40', 540, 820, { t, t0: 0.2, size: 230, fam: 'mono' }); ui.text('km/h max', 540, 990, { size: 50, weight: 800, align: 'center', color: C.dim }); ui.tag(380, 1090, 'With a child pillion', AC, { t, t0: ui.at('കൂടരുത്') }); },
    b5(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'MoRTH, 2022', kind: 'app' }, (x, y, w) => { ui.icon('📜', x + w / 2, y + 150, 120, { t, t0: 0.2 }); ui.text('CMV Rules amendment', x + w / 2, y + 300, { size: 38, weight: 800, align: 'center' }); ui.tag(x + w / 2 - 140, y + 380, 'Check current rules', AC, { t, t0: ui.at('check') }); }); },
    b6(ui, t, d) { ui.card(160, 640, 760, 520, { t, t0: 0, title: 'Why', kind: 'app', glow: 0.5 }, (x, y, w) => { ui.icon('💚', x + w / 2 + Math.sin(t * 4) * 10, y + 170, 140, { t, t0: 0.2 }); ui.text('Your child’s safety', x + w / 2, y + 340, { size: 40, weight: 800, align: 'center', color: AC }); }); },
    b7(ui, t, d) {
      ui.card(160, 640, 760, 560, { t, t0: 0, title: '403 UNLOCKED', kind: 'app', glow: 0.6 }, (x, y, w) => {
        ui.icon('📲', x + w / 2, y + 140, 120, { t, t0: 0.2 });
        ui.text('Share with a friend', x + w / 2, y + 270, { size: 40, weight: 800, align: 'center' });
        ui.button(x + w / 2 - 170, y + 340, 340, 96, 'Follow', { t, t0: 0.6, press: 1.4 });
      });
    },
  };
};
